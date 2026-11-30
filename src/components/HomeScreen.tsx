import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Building2,
  HelpCircle,
  Loader2,
  Mic,
  MicOff,
  PhoneCall,
  Send,
  Shield,
  Sparkles,
  Users,
  VolumeX,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { DASHBOARD_STRINGS } from '../data/dashboardStrings';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { getProtocolImage } from '../data/protocolImages';
import { PRIMARY_PROTOCOLS } from '../data/protocols';
import { UI_STRINGS } from '../data/uiStrings';
import type { LanguageCode, ProtocolId } from '../types/emergency';
import type { AppScreen } from './NavigationShell';

interface HomeScreenProps {
  language: LanguageCode;
  isOnline: boolean;
  geminiConfigured?: boolean | null;
  micStatus: 'idle' | 'requesting_permission' | 'listening' | 'transcribing' | 'error';
  micError: string | null;
  interimTranscript: string;
  isAnalyzing: boolean;
  speechRecognitionSupported: boolean;
  ttsWarning?: string | null;
  nonEmergencyNotice?: { query: string; message: string } | null;
  onDismissNonEmergency?: () => void;
  onDismissMicError?: () => void;
  onSelectLanguage: (lang: LanguageCode) => void;
  onStartVoiceCapture: () => void;
  onStopVoiceCapture: () => void;
  onSubmitDescription: (text: string) => void;
  onSelectProtocolDirectly: (id: ProtocolId) => void;
  onOpenEmergencyCall: () => void;
  onNavigate: (screen: AppScreen) => void;
}

const QUICK_SCENARIO_IDS: ProtocolId[] = [
  'severe_bleeding',
  'heart_attack',
  'stroke',
  'cardiac_arrest_cpr',
  'burns_scalds',
  'unconscious_breathing',
  'adult_choking',
  'snakebite',
  'seizures',
  'road_accidents',
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  language,
  isOnline,
  geminiConfigured,
  micStatus,
  micError,
  interimTranscript,
  isAnalyzing,
  speechRecognitionSupported,
  ttsWarning,
  nonEmergencyNotice,
  onDismissNonEmergency,
  onDismissMicError,
  onSelectLanguage,
  onStartVoiceCapture,
  onStopVoiceCapture,
  onSubmitDescription,
  onSelectProtocolDirectly,
  onOpenEmergencyCall,
  onNavigate,
}) => {
  const [typedInput, setTypedInput] = useState('');
  const t = UI_STRINGS[language];
  const d = DASHBOARD_STRINGS[language].home;
  const langCfg = SUPPORTED_LANGUAGES[language];

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedInput.trim()) return;
    onDismissMicError?.();
    onSubmitDescription(typedInput.trim());
  };

  const quickProtocols = QUICK_SCENARIO_IDS.map((id) =>
    PRIMARY_PROTOCOLS.find((p) => p.id === id),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const isBusy =
    isAnalyzing || micStatus === 'requesting_permission' || micStatus === 'transcribing';

  return (
    <div className="space-y-6">
      {/* Language Bar & Safety Reminder */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.tellMeWhatHappened}
          </h1>
          <p className="text-sm text-slate-600 mt-1">{t.noDiagnosisNotice}</p>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl shrink-0" role="group" aria-label="Language selection">
          {(['en', 'kn', 'hi'] as LanguageCode[]).map((code) => {
            const active = language === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => onSelectLanguage(code)}
                className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                {SUPPORTED_LANGUAGES[code].nativeName}
              </button>
            );
          })}
        </div>
      </section>

      {/* Primary Two-Column Desktop Split: Dominant Voice Focal Anchor + Quick Emergency Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left / Primary Voice Anchor (7 cols) */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-600">
              <span>{t.tagline}</span>
              <span className="text-teal-800 font-semibold">
                {langCfg.nativeName} · {langCfg.speechRecognitionLang}
              </span>
            </div>

            {/* Giant Accessible Microphone CTA */}
            {micStatus === 'listening' ? (
              <button
                type="button"
                onClick={onStopVoiceCapture}
                className="w-full min-h-[120px] rounded-2xl bg-red-600 hover:bg-red-700 text-white p-6 flex flex-col items-center justify-center gap-3 transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center animate-pulse">
                  <MicOff className="w-8 h-8" />
                </div>
                <span className="text-xl font-bold">{t.listeningNow}</span>
                <span className="text-xs font-medium text-red-100">{t.stopListening}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onStartVoiceCapture}
                disabled={isBusy}
                className="w-full min-h-[120px] rounded-2xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-500 text-white p-6 flex flex-col items-center justify-center gap-3 transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center">
                  {isBusy ? (
                    <Loader2 className="w-8 h-8 animate-spin" />
                  ) : (
                    <Mic className="w-8 h-8" />
                  )}
                </div>
                <span className="text-xl font-bold">
                  {micStatus === 'requesting_permission'
                    ? d.requestingMic
                    : micStatus === 'transcribing'
                      ? d.transcribingVoice
                      : isAnalyzing
                        ? d.matchingProtocol
                        : t.tapToSpeak}
                </span>
                <span className="text-xs text-teal-100 text-center">
                  “{langCfg.samplePrompt}”
                </span>
              </button>
            )}

            {/* Smooth Non-Emergency Guidance Notice */}
            {nonEmergencyNotice && (
              <div
                role="region"
                aria-label="Non-emergency notice"
                className="bg-amber-50/90 border-2 border-amber-300 rounded-2xl p-4 sm:p-5 text-slate-800 space-y-3 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-200 text-amber-900 uppercase tracking-wide">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>
                        {language === 'kn'
                          ? 'ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಅಲ್ಲ'
                          : language === 'hi'
                            ? 'आपात स्थिति नहीं'
                            : 'Not a Medical Emergency'}
                      </span>
                    </span>
                    {nonEmergencyNotice.query && (
                      <span className="text-xs font-semibold text-slate-600 bg-white/90 px-2.5 py-0.5 rounded-lg border border-slate-200">
                        “{nonEmergencyNotice.query}”
                      </span>
                    )}
                  </div>
                  {onDismissNonEmergency && (
                    <button
                      type="button"
                      onClick={onDismissNonEmergency}
                      aria-label="Dismiss notice"
                      className="text-slate-400 hover:text-slate-700 min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg hover:bg-amber-100 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-slate-900 font-medium">
                  {nonEmergencyNotice.message}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={onStartVoiceCapture}
                    className="min-h-[42px] px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Mic className="w-4 h-4" />
                    <span>
                      {language === 'kn'
                        ? 'ಮತ್ತೆ ತುರ್ತು ಮಾತನಾಡಿ'
                        : language === 'hi'
                          ? 'फिर से आपात स्थिति बोलें'
                          : 'Speak Emergency Again'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('first_aid')}
                    className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-slate-700" />
                    <span>{t.firstAidGuides}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenEmergencyCall}
                    className="min-h-[42px] px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>112 / 108</span>
                  </button>
                </div>
              </div>
            )}

            {interimTranscript && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-800">
                <span className="text-xs font-semibold text-slate-500 block mb-1">
                  {d.hearingLabel}
                </span>
                {interimTranscript}
              </div>
            )}

            {!speechRecognitionSupported && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-sm text-amber-950 flex items-start gap-2.5">
                <AlertTriangle className="w-5 h-5 shrink-0 text-amber-700 mt-0.5" />
                <span>{d.micUnsupportedNotice}</span>
              </div>
            )}

            {ttsWarning && (
              <div
                role="alert"
                className="bg-amber-50 border border-amber-300 rounded-xl p-3.5 text-sm text-amber-950 flex items-start gap-2.5"
              >
                <VolumeX className="w-5 h-5 shrink-0 text-amber-800 mt-0.5" />
                <span className="font-medium leading-relaxed">{ttsWarning}</span>
              </div>
            )}

            {micError && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 rounded-xl p-3.5 text-sm text-red-900 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 shrink-0 text-red-700 mt-0.5" />
                    <span className="leading-relaxed">{micError}</span>
                  </div>
                  {onDismissMicError && (
                    <button
                      type="button"
                      onClick={onDismissMicError}
                      aria-label="Dismiss voice error"
                      className="text-red-500 hover:text-red-800 min-h-[28px] min-w-[28px] flex items-center justify-center rounded-lg hover:bg-red-100 transition-colors shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 pl-7">
                  <button
                    type="button"
                    onClick={onStartVoiceCapture}
                    className="px-3 py-1.5 rounded-lg bg-white border border-red-300 text-red-900 text-xs font-bold hover:bg-red-100 transition-colors flex items-center gap-1.5"
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>
                      {language === 'kn' ? 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' : language === 'hi' ? 'फिर कोशिश करें' : 'Retry Mic'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => document.getElementById('emergency-text-input')?.focus()}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
                  >
                    {language === 'kn' ? 'ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ' : language === 'hi' ? 'नीचे टाइप करें' : 'Type Offline Below'}
                  </button>
                </div>
              </div>
            )}

            {isOnline && geminiConfigured === false && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-700 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700 mt-0.5" />
                <span>
                  Gemini API key not set — local first-aid rules, offline guides, OpenStreetMap hospitals, and device voice remain active.
                </span>
              </div>
            )}
          </div>

          {/* Text Input Fallback */}
          <form onSubmit={handleTextSubmit} className="space-y-2.5 pt-2 border-t border-slate-200">
            <label htmlFor="emergency-text-input" className="block text-sm font-semibold text-slate-700">
              {t.orTypeDescription}
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="emergency-text-input"
                type="text"
                value={typedInput}
                onChange={(e) => {
                  setTypedInput(e.target.value);
                  if (micError) onDismissMicError?.();
                }}
                placeholder={t.typePlaceholder}
                className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 text-base text-slate-900 bg-white"
              />
              <button
                type="submit"
                disabled={isAnalyzing || !typedInput.trim()}
                className="min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white text-sm font-bold flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>{t.analyzeSituation}</span>
              </button>
            </div>
          </form>
        </section>

        {/* Right / Immediate Actions & Connection Boundary (5 cols) */}
        <section className="lg:col-span-5 flex flex-col gap-4">
          <button
            type="button"
            onClick={onOpenEmergencyCall}
            className="w-full min-h-[76px] p-5 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-left flex items-center justify-between gap-4 transition-colors"
          >
            <div>
              <p className="text-lg font-extrabold">{t.emergencySos}</p>
              <p className="text-xs text-red-100 mt-0.5">{d.dialerHint}</p>
            </div>
            <PhoneCall className="w-7 h-7 shrink-0" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('hospitals')}
              className="min-h-[64px] p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 text-left flex items-center justify-between gap-3 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-base font-bold text-slate-900">{t.nearbyHospitals}</p>
                  <p className="text-xs text-slate-600">{d.hospitalsSub}</p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('first_aid')}
              className="min-h-[64px] p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 text-left flex items-center justify-between gap-3 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-base font-bold text-slate-900">{t.firstAidGuides}</p>
                  <p className="text-xs text-slate-600">{d.firstAidSub}</p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contacts')}
              className="min-h-[64px] p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 text-left flex items-center justify-between gap-3 transition-colors sm:col-span-2 lg:col-span-1"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-base font-bold text-slate-900">{t.emergencyContacts}</p>
                  <p className="text-xs text-slate-600">{d.contactsSub}</p>
                </div>
              </div>
            </button>
          </div>

          {/* Honest Offline / Online Boundary Box */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2 text-xs text-slate-700">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              {isOnline ? (
                <Wifi className="w-4 h-4 text-teal-700" />
              ) : (
                <WifiOff className="w-4 h-4 text-amber-700" />
              )}
              <span>{t.offlineCapabilitiesTitle}</span>
            </div>
            <p className="leading-relaxed">{t.availableOfflineLabel}</p>
            <p className="leading-relaxed text-slate-600">{t.requiresInternetLabel}</p>
          </div>

          {/* Future Enhancements */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1.5 text-xs text-slate-700 mt-auto">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <Sparkles className="w-4 h-4 text-teal-700 shrink-0" />
              <span>{d.futureEnhancementsTitle}</span>
            </div>
            <p className="leading-relaxed text-slate-600">{d.futureEnhancementsText}</p>
          </div>
        </section>
      </div>

      {/* Quick Visual Emergency Taps */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900">{t.quickScenariosTitle}</h2>
          <button
            type="button"
            onClick={() => onNavigate('first_aid')}
            className="text-sm font-semibold text-teal-800 hover:underline whitespace-nowrap shrink-0"
          >
            {d.viewAll14}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {quickProtocols.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectProtocolDirectly(p.id)}
              className="rounded-2xl bg-white border border-slate-200 hover:border-slate-400 text-left flex flex-col overflow-hidden transition-colors"
            >
              <div className="w-full aspect-[4/3] bg-slate-50 border-b border-slate-100 overflow-hidden">
                <img
                  src={getProtocolImage(p.id)}
                  alt={p.title[language]}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3.5 flex flex-col justify-between gap-1.5 flex-1">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wide ${
                    p.severity === 'critical' ? 'text-red-700' : 'text-amber-800'
                  }`}
                >
                  {p.severity === 'critical' ? d.criticalPriority : d.urgentCare}
                </span>
                <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                  {p.title[language]}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Privacy & Responder Footer Note */}
      <section className="bg-slate-100 border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700">
        <div className="flex items-start gap-2.5">
          <Shield className="w-4 h-4 text-teal-800 shrink-0 mt-0.5" />
          <span>{d.privacyFooter}</span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('responders')}
          className="text-teal-800 font-semibold hover:underline whitespace-nowrap shrink-0 text-left"
        >
          {t.verifiedResponders}
        </button>
      </section>
    </div>
  );
};
