import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { EmergencyCallModal } from './components/EmergencyCallModal';
import { HomeScreen } from './components/HomeScreen';
import { NavigationShell } from './components/NavigationShell';
import type { AppScreen } from './components/NavigationShell';

const VoiceAssistantScreen = lazy(() =>
  import('./components/VoiceAssistantScreen').then((m) => ({ default: m.VoiceAssistantScreen })),
);
const AdminDashboardScreen = lazy(() =>
  import('./components/AdminDashboardScreen').then((m) => ({ default: m.AdminDashboardScreen })),
);
const EmergencyContactsScreen = lazy(() =>
  import('./components/ContactsAndSettingsScreen').then((m) => ({
    default: m.EmergencyContactsScreen,
  })),
);
const SettingsScreen = lazy(() =>
  import('./components/ContactsAndSettingsScreen').then((m) => ({ default: m.SettingsScreen })),
);
const FirstAidScreen = lazy(() =>
  import('./components/FirstAidScreen').then((m) => ({ default: m.FirstAidScreen })),
);
const HospitalsScreen = lazy(() =>
  import('./components/HospitalsScreen').then((m) => ({ default: m.HospitalsScreen })),
);
const RespondersScreen = lazy(() =>
  import('./components/RespondersScreen').then((m) => ({ default: m.RespondersScreen })),
);
import { DASHBOARD_STRINGS } from './data/dashboardStrings';
import { getProtocolById } from './data/protocols';
import { UI_STRINGS } from './data/uiStrings';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import {
  loadEmergencyContacts,
  saveEmergencyContacts,
} from './services/contactsStorage';
import {
  auth,
  googleProvider,
  isBootstrappedAdminEmail,
  testFirestoreConnection,
} from './services/firebaseClient';
import {
  subscribeAllEmergencyRequestsAdmin,
  subscribeAllRespondersAdmin,
  subscribeMyEmergencyRequests,
  subscribeMyResponderProfiles,
  subscribeProtocolReviews,
  subscribeTestEmergencyRequests,
  subscribeVerifiedResponders,
} from './services/responderService';
import { detectScriptLanguage } from './services/offlineClassifier';
import { classifyEmergency } from './services/triageService';
import { speechRecognitionAdapter } from './services/voice/speechRecognitionAdapter';
import { speechSynthesisAdapter } from './services/voice/speechSynthesisAdapter';
import { parseVoiceCommand } from './services/voice/voiceCommandParser';
import type {
  EmergencyClassificationResult,
  EmergencyRequestItem,
  LanguageCode,
  PersonalEmergencyContact,
  ProtocolId,
  ProtocolReviewRecord,
  ResponderProfile,
  TriageContext,
} from './types/emergency';

const INITIAL_TRIAGE_CONTEXT: TriageContext = {
  sceneSafe: 'unknown',
  isConscious: 'unknown',
  isBreathingNormally: 'unknown',
  hasSevereBleeding: 'unknown',
  patientAgeGroup: 'unknown',
  embeddedObject: 'unknown',
  soakedThrough: 'unknown',
};

export default function App() {
  const isOnline = useOnlineStatus();
  const [activeScreen, setActiveScreen] = useState<AppScreen>('home');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [speechRate, setSpeechRate] = useState(0.92);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [largeTextMode, setLargeTextMode] = useState(false);

  // Voice & Emergency State
  const [protocolId, setProtocolId] = useState<ProtocolId>('severe_bleeding');
  const [stepIndex, setStepIndex] = useState(0);
  const [triageContext, setTriageContext] = useState<TriageContext>(INITIAL_TRIAGE_CONTEXT);
  const [recognizedText, setRecognizedText] = useState('');
  const [classification, setClassification] = useState<EmergencyClassificationResult | null>(null);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const [nonEmergencyNotice, setNonEmergencyNotice] = useState<{ query: string; message: string } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const lastVoiceAnalysisRef = useRef<{ text: string; at: number } | null>(null);
  const analyzingRef = useRef(false);
  const guidePlaySeqRef = useRef(0);

  // Speech Recognition & TTS State
  const [micStatus, setMicStatus] = useState<
    'idle' | 'requesting_permission' | 'listening' | 'transcribing' | 'error'
  >('idle');
  const [micError, setMicError] = useState<string | null>(null);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [ttsStatus, setTtsStatus] = useState<'idle' | 'loading' | 'speaking' | 'paused'>('idle');
  const [ttsWarning, setTtsWarning] = useState<string | null>(null);

  // Emergency Modal & Contacts
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [contacts, setContacts] = useState<PersonalEmergencyContact[]>(() =>
    loadEmergencyContacts(),
  );

  // Runtime Capabilities & Auth / Firestore State
  const [geminiConfigured, setGeminiConfigured] = useState<boolean | null>(null);
  const [googlePlacesConfigured, setGooglePlacesConfigured] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [verifiedResponders, setVerifiedResponders] = useState<ResponderProfile[]>([]);
  const [myResponderProfiles, setMyResponderProfiles] = useState<ResponderProfile[]>([]);
  const [testRequests, setTestRequests] = useState<EmergencyRequestItem[]>([]);
  const [myRequests, setMyRequests] = useState<EmergencyRequestItem[]>([]);
  const [allRespondersAdmin, setAllRespondersAdmin] = useState<ResponderProfile[]>([]);
  const [allRequestsAdmin, setAllRequestsAdmin] = useState<EmergencyRequestItem[]>([]);
  const [protocolReviews, setProtocolReviews] = useState<
    Partial<Record<ProtocolId, ProtocolReviewRecord>>
  >({});

  const isAdminUser = Boolean(
    user?.emailVerified && isBootstrappedAdminEmail(user?.email),
  );

  // Sync HTML lang attribute and title across the dashboard whenever language changes
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${UI_STRINGS[language].appName} — ${UI_STRINGS[language].tagline}`;
  }, [language]);

  // Check Firestore connectivity on boot and server health when online
  useEffect(() => {
    if (!isOnline) return;
    void testFirestoreConnection();
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { geminiConfigured?: boolean; googlePlacesConfigured?: boolean } | null) => {
        if (data) {
          setGeminiConfigured(Boolean(data.geminiConfigured));
          setGooglePlacesConfigured(Boolean(data.googlePlacesConfigured));
        }
      })
      .catch(() => {
        // Ignore offline/network health check errors
      });
  }, [isOnline]);

  // Firebase Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Firestore public-read protocolReviews listener
  useEffect(() => {
    if (!isOnline) return;
    const unsub = subscribeProtocolReviews(setProtocolReviews, () => {
      // Keep default review status if offline/unavailable
    });
    return () => unsub();
  }, [isOnline]);

  // Authenticated Firestore listeners
  useEffect(() => {
    if (!authReady || !user || !isOnline) {
      setVerifiedResponders([]);
      setMyResponderProfiles([]);
      setTestRequests([]);
      setMyRequests([]);
      setAllRespondersAdmin([]);
      setAllRequestsAdmin([]);
      return;
    }

    const logSubError = (label: string) => (err: Error) => {
      console.warn(`Firestore listener (${label}):`, err.message);
    };

    const unsubs = [
      subscribeVerifiedResponders(setVerifiedResponders, logSubError('verifiedResponders')),
      subscribeMyResponderProfiles(user.uid, setMyResponderProfiles, logSubError('myResponders')),
      subscribeTestEmergencyRequests(setTestRequests, logSubError('testRequests')),
      subscribeMyEmergencyRequests(user.uid, setMyRequests, logSubError('myRequests')),
    ];

    if (user.emailVerified && isBootstrappedAdminEmail(user.email)) {
      unsubs.push(subscribeAllRespondersAdmin(setAllRespondersAdmin, logSubError('adminResponders')));
      unsubs.push(subscribeAllEmergencyRequestsAdmin(setAllRequestsAdmin, logSubError('adminRequests')));
    }

    return () => {
      unsubs.forEach((u) => u());
    };
  }, [authReady, user, isOnline]);

  const speakMessage = useCallback(
    async (text: string, lang: LanguageCode, rateOverride?: number) => {
      setTtsWarning(null);
      const res = await speechSynthesisAdapter.speak(text, lang, {
        rate: rateOverride ?? speechRate,
        isOnline,
        geminiConfigured: geminiConfigured ?? undefined,
        onLoading: (loading) => {
          if (loading) setTtsStatus('loading');
        },
        onStart: () => setTtsStatus('speaking'),
        onEnd: () => setTtsStatus('idle'),
        onError: () => setTtsStatus('idle'),
        onUnavailable: (warning) => setTtsWarning(warning),
      });
      if (!res.voiceAvailable && res.warningMessage) {
        setTtsWarning(res.warningMessage);
        setTtsStatus('idle');
      } else if (!res.started) {
        setTtsStatus('idle');
      }
    },
    [speechRate, isOnline, geminiConfigured],
  );

  const speakMessageAsync = useCallback(
    (text: string, lang: LanguageCode, rateOverride?: number): Promise<boolean> => {
      setTtsWarning(null);
      return new Promise((resolve) => {
        let settled = false;
        const finish = (ok: boolean) => {
          if (settled) return;
          settled = true;
          resolve(ok);
        };

        void speechSynthesisAdapter
          .speak(text, lang, {
            rate: rateOverride ?? speechRate,
            isOnline,
            geminiConfigured: geminiConfigured ?? undefined,
            onLoading: (loading) => {
              if (loading) setTtsStatus('loading');
            },
            onStart: () => setTtsStatus('speaking'),
            onEnd: () => {
              setTtsStatus('idle');
              finish(true);
            },
            onError: () => {
              setTtsStatus('idle');
              finish(false);
            },
            onUnavailable: (warning) => setTtsWarning(warning),
          })
          .then((res) => {
            if (!res.voiceAvailable && res.warningMessage) {
              setTtsWarning(res.warningMessage);
              setTtsStatus('idle');
              finish(false);
            } else if (!res.started) {
              setTtsStatus('idle');
              finish(false);
            }
          })
          .catch(() => {
            setTtsStatus('idle');
            finish(false);
          });
      });
    },
    [speechRate, isOnline, geminiConfigured],
  );

  // Quietly cache active protocol steps in IndexedDB while online so Kannada/Hindi/English audio also works offline
  useEffect(() => {
    if (activeScreen !== 'voice' || !isOnline || !geminiConfigured) return;
    if (language !== 'kn' && language !== 'hi' && speechSynthesisAdapter.hasNativeVoiceForLanguage(language)) {
      return;
    }
    const timer = window.setTimeout(() => {
      const p = getProtocolById(protocolId);
      const ui = UI_STRINGS[language];
      const dv = DASHBOARD_STRINGS[language].voice;
      const texts: string[] = [];
      p.steps.forEach((step, idx) => {
        const stepText = `${ui.stepOf} ${step.stepNumber}: ${step.title[language]}. ${step.spokenInstruction[language]}`;
        texts.push(stepText);
        if (idx === 0) {
          texts.push(`${p.title[language]}. ${dv.emergencyGuideIntro} ${stepText}`);
        }
      });
      p.doNotDo[language].forEach((rule, dIdx) => {
        texts.push(dIdx === 0 ? `${dv.doNotDoIntroVoice} ${rule}` : rule);
      });
      void speechSynthesisAdapter.prefetchTexts?.(texts, language, geminiConfigured);
    }, 2500);
    return () => window.clearTimeout(timer);
  }, [activeScreen, isOnline, geminiConfigured, protocolId, language]);

  const speakCurrentStep = useCallback(
    (pid: ProtocolId, idx: number, lang: LanguageCode, rateOverride?: number) => {
      guidePlaySeqRef.current += 1;
      const p = getProtocolById(pid);
      const step = p.steps[Math.min(idx, p.steps.length - 1)];
      const stepLabel = UI_STRINGS[lang].stepOf;
      const message = `${stepLabel} ${step.stepNumber}: ${step.title[lang]}. ${step.spokenInstruction[lang]}`;
      void speakMessage(message, lang, rateOverride);
    },
    [speakMessage],
  );

  const speakFullProtocolGuide = useCallback(
    async (pid: ProtocolId, lang: LanguageCode, startIdx = 0, rateOverride?: number) => {
      const mySeq = ++guidePlaySeqRef.current;
      const p = getProtocolById(pid);
      const ui = UI_STRINGS[lang];
      const dv = DASHBOARD_STRINGS[lang].voice;

      for (let i = startIdx; i < p.steps.length; i += 1) {
        if (guidePlaySeqRef.current !== mySeq) return;
        setStepIndex(i);
        const step = p.steps[i];
        const intro = i === 0 ? `${p.title[lang]}. ${dv.emergencyGuideIntro} ` : '';
        const text = `${intro}${ui.stepOf} ${step.stepNumber}: ${step.title[lang]}. ${step.spokenInstruction[lang]}`;
        const ok = await speakMessageAsync(text, lang, rateOverride);
        if (!ok || guidePlaySeqRef.current !== mySeq) return;
      }

      if (guidePlaySeqRef.current !== mySeq) return;
      for (let dIdx = 0; dIdx < p.doNotDo[lang].length; dIdx += 1) {
        if (guidePlaySeqRef.current !== mySeq) return;
        const ruleText =
          dIdx === 0
            ? `${dv.doNotDoIntroVoice} ${p.doNotDo[lang][dIdx]}`
            : p.doNotDo[lang][dIdx];
        const ok = await speakMessageAsync(ruleText, lang, rateOverride);
        if (!ok || guidePlaySeqRef.current !== mySeq) return;
      }
    },
    [speakMessageAsync],
  );

  const handleSelectLanguage = (nextLang: LanguageCode) => {
    guidePlaySeqRef.current += 1;
    speechSynthesisAdapter.stop();
    setTtsStatus('idle');
    setTtsWarning(null);
    setLanguage(nextLang);
    if (activeScreen === 'voice' && autoSpeak) {
      void speakFullProtocolGuide(protocolId, nextLang, stepIndex);
    }
  };

  const handleAnalyzeEmergency = async (
    transcript: string,
    hintedLanguage?: LanguageCode,
    fromVoice = false,
  ) => {
    const clean = transcript.trim();
    if (!clean) return;

    if (fromVoice) {
      const normalizedKey = clean.toLowerCase();
      const now = Date.now();
      if (
        analyzingRef.current ||
        (lastVoiceAnalysisRef.current &&
          lastVoiceAnalysisRef.current.text === normalizedKey &&
          now - lastVoiceAnalysisRef.current.at < 2000)
      ) {
        return;
      }
      lastVoiceAnalysisRef.current = { text: normalizedKey, at: now };
    }

    const cmd = parseVoiceCommand(clean);
    if (cmd === 'switch_kn') {
      handleSelectLanguage('kn');
      return;
    }
    if (cmd === 'switch_hi') {
      handleSelectLanguage('hi');
      return;
    }
    if (cmd === 'switch_en') {
      handleSelectLanguage('en');
      return;
    }
    if (cmd === 'call_ambulance') {
      setCallModalOpen(true);
      return;
    }
    if (cmd === 'find_hospital') {
      setActiveScreen('hospitals');
      return;
    }

    const instantDetectedLang = hintedLanguage || detectScriptLanguage(clean, language);
    if (instantDetectedLang !== language) {
      setLanguage(instantDetectedLang);
    }

    setRecognizedText(clean);
    analyzingRef.current = true;
    setIsAnalyzing(true);
    setFallbackNotice(null);

    try {
      const { result, fallbackNotice: notice } = await classifyEmergency(
        clean,
        instantDetectedLang,
        isOnline,
        geminiConfigured,
      );

      // Update entire dashboard language immediately to the language detected by classification / speech.
      // Preserve explicit Kannada/Hindi audio hint when transcript was romanized without English-only clues.
      const hasExplicitEnglishMedicalWords =
        /\b(bleeding|blood|burn|burned|choking|accident|chest|heart|stroke|breathing|breathe|unconscious|fainted|seizure|fits|snake|poison|overdose|fracture|broken|allergy|swelling|collapsed)\b/i.test(
          clean,
        );
      const activeLang: LanguageCode =
        (hintedLanguage === 'kn' || hintedLanguage === 'hi') &&
        result.detectedLanguage === 'en' &&
        !hasExplicitEnglishMedicalWords
          ? hintedLanguage
          : result.detectedLanguage || instantDetectedLang;

      setLanguage(activeLang);
      setClassification({
        ...result,
        detectedLanguage: activeLang,
      });
      setFallbackNotice(notice || null);

      if (result.isNonEmergency) {
        const politeMsg =
          result.clarifyingQuestion ||
          (activeLang === 'kn'
            ? `“${clean}” ಯಾವುದೇ ವೈದ್ಯಕೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಂತೆ ಕಾಣಿಸುತ್ತಿಲ್ಲ. ಪ್ರಾಣವಾಯ್ಸ್ ತುರ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಸಹಾಯಕವಾಗಿದೆ. ಯಾರಿಗಾದರೂ ಗಾಯ ಅಥವಾ ಅನಾರೋಗ್ಯವಿದ್ದರೆ ದಯವಿಟ್ಟು ಏನಾಯಿತು ಎಂದು ತಿಳಿಸಿ ಅಥವಾ ಕೆಳಗಿನ ಆಯ್ಕೆಗಳನ್ನು ಬಳಸಿ.`
            : activeLang === 'hi'
              ? `“${clean}” कोई चिकित्सीय आपात स्थिति नहीं लगती। प्राणवॉयस एक आपातकालीन प्राथमिक चिकित्सा सहायक है। यदि कोई घायल या संकट में है, तो कृपया स्थिति बताएं या नीचे दी गई श्रेणियों में से चुनें।`
              : `“${clean}” does not appear to be a medical emergency. PranaVoice is an emergency first-aid assistant. If someone needs urgent first aid or is injured, please describe the condition or tap a category below.`);

        setNonEmergencyNotice({
          query: clean,
          message: politeMsg,
        });

        if (fromVoice || autoSpeak) {
          const spokenPolite =
            activeLang === 'kn'
              ? 'ಯಾವುದೇ ವೈದ್ಯಕೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಕಂಡುಬಂದಿಲ್ಲ. ಪ್ರಥಮ ಚಿಕಿತ್ಸೆಗಾಗಿ ಗಾಯ ಅಥವಾ ಸಮಸ್ಯೆಯನ್ನು ತಿಳಿಸಿ.'
              : activeLang === 'hi'
                ? 'कोई चिकित्सीय आपात स्थिति नहीं मिली। प्राथमिक चिकित्सा के लिए कृपया चोट या समस्या बताएं।'
                : 'I did not detect a medical emergency. Please describe an injury or health emergency, or tap a category below.';
          void speakMessage(spokenPolite, activeLang);
        }

        // If user was on home screen, stay on home screen and display the friendly non-emergency advice!
        if (activeScreen === 'home') {
          return;
        }
      } else {
        setNonEmergencyNotice(null);
      }

      setProtocolId(result.protocolId);
      setStepIndex(0);
      setTriageContext({
        ...INITIAL_TRIAGE_CONTEXT,
        ...result.extractedContext,
      });
      setActiveScreen('voice');

      if (autoSpeak && !result.isNonEmergency) {
        void speakFullProtocolGuide(result.protocolId, activeLang, 0);
      }
    } finally {
      analyzingRef.current = false;
      setIsAnalyzing(false);
    }
  };

  const handleSelectProtocolDirectly = (pid: ProtocolId) => {
    setNonEmergencyNotice(null);
    setProtocolId(pid);
    setStepIndex(0);
    setTriageContext(INITIAL_TRIAGE_CONTEXT);
    setClassification(null);
    setFallbackNotice(null);
    setRecognizedText('');
    setActiveScreen('voice');
    if (autoSpeak) {
      void speakFullProtocolGuide(pid, language, 0);
    }
  };

  const handleAnswerFollowUp = (
    field: keyof TriageContext,
    value: string,
    branchTo?: ProtocolId,
    langOverride?: LanguageCode,
  ) => {
    const targetLang = langOverride || language;
    setTriageContext((prev) => ({ ...prev, [field]: value }));
    if (branchTo && branchTo !== protocolId) {
      setProtocolId(branchTo);
      setStepIndex(0);
      if (autoSpeak) {
        void speakFullProtocolGuide(branchTo, targetLang, 0);
      }
    }
  };

  const handleVoiceReplyOrCommand = async (
    transcript: string,
    detectedLanguage?: LanguageCode,
  ) => {
    setMicError(null);
    setInterimTranscript('');
    const cmd = parseVoiceCommand(transcript);
    const protocol = getProtocolById(protocolId);

    // Switch entire dashboard immediately if another language was detected in speech or script
    const inferredLang = detectedLanguage || detectScriptLanguage(transcript, language);
    let targetLang = language;
    if (inferredLang !== language) {
      targetLang = inferredLang;
      setLanguage(inferredLang);
    }

    switch (cmd) {
      case 'switch_en':
        handleSelectLanguage('en');
        return;
      case 'switch_kn':
        handleSelectLanguage('kn');
        return;
      case 'switch_hi':
        handleSelectLanguage('hi');
        return;
      case 'stop_speaking':
        guidePlaySeqRef.current += 1;
        speechSynthesisAdapter.stop();
        setTtsStatus('idle');
        return;
      case 'repeat':
        speakCurrentStep(protocolId, stepIndex, targetLang);
        return;
      case 'explain_again': {
        guidePlaySeqRef.current += 1;
        const s = protocol.steps[Math.min(stepIndex, protocol.steps.length - 1)];
        void speakMessage(
          `${s.spokenInstruction[targetLang]} ${s.detailedExplanation[targetLang]}`,
          targetLang,
        );
        return;
      }
      case 'speak_slower': {
        const slower = Math.max(0.65, Number((speechRate - 0.15).toFixed(2)));
        setSpeechRate(slower);
        speakCurrentStep(protocolId, stepIndex, targetLang, slower);
        return;
      }
      case 'next_step': {
        const nextIdx = Math.min(stepIndex + 1, protocol.steps.length - 1);
        setStepIndex(nextIdx);
        speakCurrentStep(protocolId, nextIdx, targetLang);
        return;
      }
      case 'previous_step': {
        const prevIdx = Math.max(stepIndex - 1, 0);
        setStepIndex(prevIdx);
        speakCurrentStep(protocolId, prevIdx, targetLang);
        return;
      }
      case 'call_ambulance':
        setCallModalOpen(true);
        return;
      case 'find_hospital':
        setActiveScreen('hospitals');
        return;
      case 'change_language': {
        const order: LanguageCode[] = ['en', 'kn', 'hi'];
        const next = order[(order.indexOf(targetLang) + 1) % order.length];
        handleSelectLanguage(next);
        return;
      }
      case 'need_help':
        setCallModalOpen(true);
        return;
      case 'answer_yes':
      case 'answer_no': {
        const firstQ = protocol.followUpQuestions[0];
        if (firstQ) {
          const val = cmd === 'answer_yes' ? 'yes' : 'no';
          const branch =
            val === 'no' ? firstQ.ifNoBranchToProtocol : firstQ.ifYesBranchToProtocol;
          handleAnswerFollowUp(firstQ.field, val, branch, targetLang);
        }
        return;
      }
      case 'answer_adult':
      case 'answer_child':
      case 'answer_infant': {
        const ageVal =
          cmd === 'answer_infant' ? 'infant' : cmd === 'answer_child' ? 'child' : 'adult';
        handleAnswerFollowUp('patientAgeGroup', ageVal, undefined, targetLang);
        return;
      }
      default:
        await handleAnalyzeEmergency(transcript, detectedLanguage || targetLang, true);
    }
  };

  const startVoiceCapture = (mode: 'home' | 'voice') => {
    setNonEmergencyNotice(null);
    setMicError(null);
    setInterimTranscript('');
    guidePlaySeqRef.current += 1;
    speechSynthesisAdapter.stop();
    setTtsStatus('idle');

    void speechRecognitionAdapter.start(
      language,
      {
        onInterimResult: (text) => {
          setInterimTranscript(text);
          if (/[\u0C80-\u0CFF]/.test(text) && language !== 'kn') {
            setLanguage('kn');
          } else if (/[\u0900-\u097F]/.test(text) && language !== 'hi') {
            setLanguage('hi');
          }
        },
        onFinalResult: (finalText, detectedLang) => {
          setInterimTranscript('');
          if (mode === 'voice') {
            void handleVoiceReplyOrCommand(finalText, detectedLang);
          } else {
            void handleAnalyzeEmergency(finalText, detectedLang, true);
          }
        },
        onError: (code, message) => {
          if (code !== 'aborted') {
            setMicError(message);
          }
        },
        onStatusChange: (st) => setMicStatus(st),
      },
      { autoDetectLanguage: true, isOnline, geminiConfigured: geminiConfigured ?? undefined },
    );
  };

  const stopVoiceCapture = () => {
    speechRecognitionAdapter.stop();
    setMicStatus('idle');
  };

  const handleSignInGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      // Popup closed or blocked
    }
  };

  const handleAddContact = (contact: Omit<PersonalEmergencyContact, 'id'>) => {
    const next = [
      ...contacts,
      { ...contact, id: `c_${Date.now()}_${Math.random().toString(36).slice(2, 6)}` },
    ];
    setContacts(next);
    saveEmergencyContacts(next);
  };

  const handleRemoveContact = (id: string) => {
    const next = contacts.filter((c) => c.id !== id);
    setContacts(next);
    saveEmergencyContacts(next);
  };

  const activeProtocol = getProtocolById(protocolId);
  const activeReviewStatus =
    protocolReviews[activeProtocol.id]?.reviewStatus || activeProtocol.defaultReviewStatus;

  return (
    <NavigationShell
      activeScreen={activeScreen}
      language={language}
      isOnline={isOnline}
      isAdminUser={isAdminUser}
      onNavigate={(screen) => {
        setActiveScreen(screen);
        setMicError(null);
      }}
      onOpenEmergencyCall={() => setCallModalOpen(true)}
    >
      {activeScreen === 'home' && (
        <HomeScreen
          language={language}
          isOnline={isOnline}
          geminiConfigured={geminiConfigured}
          micStatus={micStatus}
          micError={micError}
          interimTranscript={interimTranscript}
          isAnalyzing={isAnalyzing}
          speechRecognitionSupported={speechRecognitionAdapter.isSupported()}
          ttsWarning={ttsWarning}
          nonEmergencyNotice={nonEmergencyNotice}
          onDismissNonEmergency={() => setNonEmergencyNotice(null)}
          onDismissMicError={() => setMicError(null)}
          onSelectLanguage={handleSelectLanguage}
          onStartVoiceCapture={() => startVoiceCapture('home')}
          onStopVoiceCapture={stopVoiceCapture}
          onSubmitDescription={(txt) => void handleAnalyzeEmergency(txt)}
          onSelectProtocolDirectly={handleSelectProtocolDirectly}
          onOpenEmergencyCall={() => setCallModalOpen(true)}
          onNavigate={setActiveScreen}
        />
      )}

      <Suspense
        fallback={
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm font-semibold text-slate-600">
            Loading…
          </div>
        }
      >
        {activeScreen === 'voice' && (
          <VoiceAssistantScreen
            language={language}
            isOnline={isOnline}
            protocolId={protocolId}
            stepIndex={stepIndex}
            triageContext={triageContext}
            recognizedText={recognizedText}
            classification={classification}
            fallbackNotice={fallbackNotice}
            micStatus={micStatus}
            micError={micError}
            interimTranscript={interimTranscript}
            ttsStatus={ttsStatus}
            ttsWarning={ttsWarning}
            speechRate={speechRate}
            largeTextMode={largeTextMode}
            reviewStatus={activeReviewStatus}
            onSelectLanguage={handleSelectLanguage}
            onStartVoiceCapture={() => startVoiceCapture('voice')}
            onStopVoiceCapture={stopVoiceCapture}
            onSubmitVoiceCommand={(txt) => void handleVoiceReplyOrCommand(txt, language)}
            onDismissMicError={() => setMicError(null)}
            onPlayFullGuide={() => {
              void speakFullProtocolGuide(protocolId, language, 0);
            }}
            onSpeakStepAt={(idx) => {
              setStepIndex(idx);
              speakCurrentStep(protocolId, idx, language);
            }}
            onRepeatStep={() => speakCurrentStep(protocolId, stepIndex, language)}
            onExplainAgain={() => {
              guidePlaySeqRef.current += 1;
              const s = activeProtocol.steps[Math.min(stepIndex, activeProtocol.steps.length - 1)];
              void speakMessage(
                `${s.spokenInstruction[language]} ${s.detailedExplanation[language]}`,
                language,
              );
            }}
            onSpeakSlower={() => {
              const slower = Math.max(0.65, Number((speechRate - 0.15).toFixed(2)));
              setSpeechRate(slower);
              speakCurrentStep(protocolId, stepIndex, language, slower);
            }}
            onPauseOrResume={() => {
              if (ttsStatus === 'paused') {
                speechSynthesisAdapter.resume();
                setTtsStatus('speaking');
              } else {
                speechSynthesisAdapter.pause();
                setTtsStatus('paused');
              }
            }}
            onStopSpeaking={() => {
              guidePlaySeqRef.current += 1;
              speechSynthesisAdapter.stop();
              setTtsStatus('idle');
            }}
            onPrevStep={() => {
              const prevIdx = Math.max(stepIndex - 1, 0);
              setStepIndex(prevIdx);
              if (autoSpeak) speakCurrentStep(protocolId, prevIdx, language);
            }}
            onNextStep={() => {
              const nextIdx = Math.min(stepIndex + 1, activeProtocol.steps.length - 1);
              setStepIndex(nextIdx);
              if (autoSpeak) speakCurrentStep(protocolId, nextIdx, language);
            }}
            onAnswerFollowUp={(field, val, branch) => handleAnswerFollowUp(field, val, branch)}
            onOpenEmergencyCall={() => setCallModalOpen(true)}
            onGoToHospitals={() => setActiveScreen('hospitals')}
            onGoToRespondersWithCategory={(pid) => {
              setProtocolId(pid);
              setActiveScreen('responders');
            }}
            onSwitchProtocol={(pid) => {
              setProtocolId(pid);
              setStepIndex(0);
              if (autoSpeak) void speakFullProtocolGuide(pid, language, 0);
            }}
          />
        )}

        {activeScreen === 'first_aid' && (
          <FirstAidScreen
            language={language}
            isOnline={isOnline}
            protocolReviews={protocolReviews}
            ttsWarning={ttsWarning}
            onSpeakText={(txt) => void speakMessage(txt, language)}
            onOpenVoiceGuide={handleSelectProtocolDirectly}
          />
        )}

        {activeScreen === 'hospitals' && (
          <HospitalsScreen
            language={language}
            isOnline={isOnline}
            googlePlacesConfigured={googlePlacesConfigured}
          />
        )}

        {activeScreen === 'responders' && (
          <RespondersScreen
            language={language}
            user={user}
            isOnline={isOnline}
            initialEmergencyCategory={protocolId}
            verifiedResponders={verifiedResponders}
            myProfiles={myResponderProfiles}
            testRequests={testRequests}
            myRequests={myRequests}
            onSignInGoogle={handleSignInGoogle}
          />
        )}

        {activeScreen === 'contacts' && (
          <EmergencyContactsScreen
            language={language}
            contacts={contacts}
            onAddContact={handleAddContact}
            onRemoveContact={handleRemoveContact}
          />
        )}

        {activeScreen === 'settings' && (
          <SettingsScreen
            language={language}
            isOnline={isOnline}
            geminiConfigured={geminiConfigured}
            googlePlacesConfigured={googlePlacesConfigured}
            speechRate={speechRate}
            autoSpeak={autoSpeak}
            largeTextMode={largeTextMode}
            user={user}
            onSelectLanguage={handleSelectLanguage}
            onChangeSpeechRate={setSpeechRate}
            onToggleAutoSpeak={setAutoSpeak}
            onToggleLargeText={setLargeTextMode}
            onSignOut={() => signOut(auth)}
          />
        )}

        {activeScreen === 'admin' && (
          <AdminDashboardScreen
            language={language}
            user={user}
            isAdminUser={isAdminUser}
            allResponders={allRespondersAdmin}
            allRequests={allRequestsAdmin}
            protocolReviews={protocolReviews}
            onSignInGoogle={handleSignInGoogle}
          />
        )}
      </Suspense>

      <EmergencyCallModal
        isOpen={callModalOpen}
        language={language}
        contacts={contacts}
        onClose={() => setCallModalOpen(false)}
      />
    </NavigationShell>
  );
}
