import type { LanguageCode } from '../types/emergency';

export interface UIStrings {
  appName: string;
  tagline: string;
  tellMeWhatHappened: string;
  tapToSpeak: string;
  listeningNow: string;
  stopListening: string;
  orTypeDescription: string;
  typePlaceholder: string;
  analyzeSituation: string;
  emergencySos: string;
  call112Title: string;
  call108Title: string;
  callConfirmNotice: string;
  confirmCallButton: string;
  cancelButton: string;
  nearbyHospitals: string;
  firstAidGuides: string;
  verifiedResponders: string;
  emergencyContacts: string;
  settings: string;
  adminDashboard: string;
  home: string;
  voiceAssistant: string;
  onlineLabel: string;
  offlineLabel: string;
  offlineCapabilitiesTitle: string;
  availableOfflineLabel: string;
  requiresInternetLabel: string;
  repeatStep: string;
  explainAgain: string;
  nextStep: string;
  previousStep: string;
  speakSlower: string;
  pauseSpeech: string;
  resumeSpeech: string;
  stopSpeaking: string;
  whatNotToDo: string;
  dangerWarnings: string;
  exactActions: string;
  precautionsLabel: string;
  whenToSeekHelp: string;
  stepOf: string;
  yesLabel: string;
  noLabel: string;
  notSureLabel: string;
  adultLabel: string;
  childLabel: string;
  infantLabel: string;
  noDiagnosisNotice: string;
  clinicalReviewRequiredLabel: string;
  medicallyReviewedLabel: string;
  quickScenariosTitle: string;
}

export const UI_STRINGS: Record<LanguageCode, UIStrings> = {
  en: {
    appName: 'PranaVoice',
    tagline: 'Voice-First Emergency First-Aid Companion',
    tellMeWhatHappened: 'Tell me what happened.',
    tapToSpeak: 'Tap Microphone to Speak',
    listeningNow: 'Listening… Speak clearly now',
    stopListening: 'Stop Listening',
    orTypeDescription: 'Or type / tap a common emergency below',
    typePlaceholder: 'Example: Someone fell and is bleeding heavily…',
    analyzeSituation: 'Get First-Aid Steps',
    emergencySos: 'Emergency SOS (112 / 108)',
    call112Title: 'Call 112 (National Emergency)',
    call108Title: 'Call 108 (Ambulance Service)',
    callConfirmNotice:
      'Your device phone dialer will open with this number. You must press the call button in your dialer to place the call. PranaVoice cannot confirm ambulance dispatch or provide arrival times.',
    confirmCallButton: 'Open Phone Dialer',
    cancelButton: 'Cancel',
    nearbyHospitals: 'Nearby Hospitals',
    firstAidGuides: 'First Aid Guides',
    verifiedResponders: 'Verified Responders',
    emergencyContacts: 'Emergency Contacts',
    settings: 'Settings',
    adminDashboard: 'Admin',
    home: 'Home',
    voiceAssistant: 'Voice Assistant',
    onlineLabel: 'Online · AI & Live Directory Ready',
    offlineLabel: 'Offline Mode · Local Protocols Active',
    offlineCapabilitiesTitle: 'Connection & Offline Boundaries',
    availableOfflineLabel:
      'Available Offline: All 15 stored first-aid protocols, offline rule matching, saved emergency contacts.',
    requiresInternetLabel:
      'Requires Internet: Gemini AI understanding, live hospital search, verified responder network.',
    repeatStep: 'Repeat',
    explainAgain: 'Explain Again',
    nextStep: 'Next Step',
    previousStep: 'Previous Step',
    speakSlower: 'Speak Slower',
    pauseSpeech: 'Pause',
    resumeSpeech: 'Resume',
    stopSpeaking: 'Stop Voice',
    whatNotToDo: 'What You Must NOT Do',
    dangerWarnings: 'Immediate Danger Warnings',
    exactActions: 'Exact Actions Now',
    precautionsLabel: 'Positioning & Precautions',
    whenToSeekHelp: 'When to Call 112 / 108 Immediately',
    stepOf: 'Step',
    yesLabel: 'Yes',
    noLabel: 'No',
    notSureLabel: 'Not Sure',
    adultLabel: 'Adult',
    childLabel: 'Child (1–12 yrs)',
    infantLabel: 'Infant (<1 yr)',
    noDiagnosisNotice:
      'First-aid guidance only — not a medical diagnosis. Always prioritize calling 112 or 108 in serious emergencies.',
    clinicalReviewRequiredLabel: 'Requires local clinical review before clinical deployment',
    medicallyReviewedLabel: 'Medically reviewed',
    quickScenariosTitle: 'Quick Emergency Taps (If You Cannot Speak)',
  },
  kn: {
    appName: 'ಪ್ರಾಣವಾಯ್ಸ್ (PranaVoice)',
    tagline: 'ಧ್ವನಿ-ಆಧಾರಿತ ತುರ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಸಹಾಯಕ',
    tellMeWhatHappened: 'ಏನಾಯಿತು ಎಂದು ಹೇಳಿ.',
    tapToSpeak: 'ಮಾತನಾಡಲು ಮೈಕ್ರೊಫೋನ್ ಒತ್ತಿರಿ',
    listeningNow: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ… ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ',
    stopListening: 'ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
    orTypeDescription: 'ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ / ತುರ್ತು ಪರಿಸ್ಥಿತಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ',
    typePlaceholder: 'ಉದಾಹರಣೆ: ಯಾರೋ ಬಿದ್ದಿದ್ದಾರೆ ಮತ್ತು ತೀವ್ರ ರಕ್ತಸ್ರಾವವಾಗುತ್ತಿದೆ…',
    analyzeSituation: 'ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಹಂತಗಳನ್ನು ಪಡೆಯಿರಿ',
    emergencySos: 'ತುರ್ತು SOS ಕರೆ (112 / 108)',
    call112Title: '112 ಗೆ ಕರೆ ಮಾಡಿ (ರಾಷ್ಟ್ರೀಯ ತುರ್ತು ಸೇವೆ)',
    call108Title: '108 ಗೆ ಕರೆ ಮಾಡಿ (ಆಂಬ್ಯುಲೆನ್ಸ್ ಸೇವೆ)',
    callConfirmNotice:
      'ನಿಮ್ಮ ಫೋನ್ ಡಯಲರ್ ಈ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ತೆರೆಯುತ್ತದೆ. ಕರೆ ಮಾಡಲು ನೀವೇ ಡಯಲರ್‌ನಲ್ಲಿ ಕರೆ ಬಟನ್ ಒತ್ತಬೇಕು. ಪ್ರಾಣವಾಯ್ಸ್ ಆಂಬ್ಯುಲೆನ್ಸ್ ರವಾನೆ ಅಥವಾ ಬರುವ ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    confirmCallButton: 'ಫೋನ್ ಡಯಲರ್ ತೆರೆಯಿರಿ',
    cancelButton: 'ರದ್ದುಮಾಡಿ',
    nearbyHospitals: 'ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳು',
    firstAidGuides: 'ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ',
    verifiedResponders: 'ಪರಿಶೀಲಿಸಿದ ಸಹಾಯಕರು',
    emergencyContacts: 'ತುರ್ತು ಸಂಪರ್ಕಗಳು',
    settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    adminDashboard: 'ನಿರ್ವಾಹಕರು',
    home: 'ಮುಖಪುಟ',
    voiceAssistant: 'ಧ್ವನಿ ಸಹಾಯಕ',
    onlineLabel: 'ಆನ್‌ಲೈನ್ · AI ಮತ್ತು ಆಸ್ಪತ್ರೆ ಹುಡುಕಾಟ ಲಭ್ಯ',
    offlineLabel: 'ಆಫ್‌ಲೈನ್ · ಸ್ಥಳೀಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಲಭ್ಯ',
    offlineCapabilitiesTitle: 'ಇಂಟರ್ನೆಟ್ ಮತ್ತು ಆಫ್‌ಲೈನ್ ವಿವರ',
    availableOfflineLabel:
      'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯ: ಎಲ್ಲಾ ಸಂಗ್ರಹಿಸಿದ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕ್ರಮಗಳು, ಆಫ್‌ಲೈನ್ ನಿಯಮ ಹುಡುಕಾಟ, ಉಳಿಸಿದ ತುರ್ತು ಸಂಪರ್ಕಗಳು.',
    requiresInternetLabel:
      'ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯ: ಜೆಮಿನಿ AI ತಿಳುವಳಿಕೆ, ನೇರ ಆಸ್ಪತ್ರೆ ಹುಡುಕಾಟ, ಪರಿಶೀಲಿಸಿದ ಸಹಾಯಕರ ಜಾಲ.',
    repeatStep: 'ಮತ್ತೆ ಹೇಳಿ',
    explainAgain: 'ವಿವರಿಸಿ ಹೇಳಿ',
    nextStep: 'ಮುಂದಿನ ಹಂತ',
    previousStep: 'ಹಿಂದಿನ ಹಂತ',
    speakSlower: 'ನಿಧಾನವಾಗಿ ಹೇಳಿ',
    pauseSpeech: 'ವಿರಾಮ',
    resumeSpeech: 'ಮುಂದುವರಿಸಿ',
    stopSpeaking: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
    whatNotToDo: 'ನೀವು ಏನು ಮಾಡಬಾರದು',
    dangerWarnings: 'ತಕ್ಷಣದ ಅಪಾಯದ ಎಚ್ಚರಿಕೆಗಳು',
    exactActions: 'ಈಗಲೇ ಮಾಡಬೇಕಾದ ಕ್ರಮಗಳು',
    precautionsLabel: 'ಸ್ಥಾನ ಮತ್ತು ಮುನ್ನೆಚ್ಚರಿಕೆಗಳು',
    whenToSeekHelp: '112 / 108 ಗೆ ತಕ್ಷಣ ಯಾವಾಗ ಕರೆ ಮಾಡಬೇಕು',
    stepOf: 'ಹಂತ',
    yesLabel: 'ಹೌದು',
    noLabel: 'ಇಲ್ಲ',
    notSureLabel: 'ಖಚಿತವಿಲ್ಲ',
    adultLabel: 'ವಯಸ್ಕರು',
    childLabel: 'ಮಗು (1–12 ವರ್ಷ)',
    infantLabel: 'ಶಿಶು (<1 ವರ್ಷ)',
    noDiagnosisNotice:
      'ಇದು ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ — ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ. ಗಂಭೀರ ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
    clinicalReviewRequiredLabel: 'ಸ್ಥಳೀಯ ವೈದ್ಯಕೀಯ ತಜ್ಞರ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ',
    medicallyReviewedLabel: 'ವೈದ್ಯಕೀಯವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
    quickScenariosTitle: 'ಮಾತನಾಡಲು ಸಾಧ್ಯವಾಗದಿದ್ದರೆ ತ್ವರಿತ ಆಯ್ಕೆಗಳು',
  },
  hi: {
    appName: 'प्राणवॉयस (PranaVoice)',
    tagline: 'आवाज़-आधारित आपातकालीन प्राथमिक चिकित्सा सहायक',
    tellMeWhatHappened: 'बताइए क्या हुआ है।',
    tapToSpeak: 'बोलने के लिए माइक्रोफ़ोन दबाएं',
    listeningNow: 'सुन रहा हूँ… कृपया स्पष्ट बोलें',
    stopListening: 'सुनना बंद करें',
    orTypeDescription: 'या नीचे लिखें / आम आपात स्थिति चुनें',
    typePlaceholder: 'उदाहरण: कोई गिर गया है और बहुत खून बह रहा है…',
    analyzeSituation: 'प्राथमिक चिकित्सा चरण देखें',
    emergencySos: 'आपातकालीन SOS (112 / 108)',
    call112Title: '112 पर कॉल करें (राष्ट्रीय आपातकालीन सेवा)',
    call108Title: '108 पर कॉल करें (एम्बुलेंस सेवा)',
    callConfirmNotice:
      'इस नंबर के साथ आपके फ़ोन का डायलर खुलेगा। कॉल करने के लिए आपको डायलर में कॉल बटन स्वयं दबाना होगा। प्राणवॉयस एम्बुलेंस भेजने या पहुंचने के समय की पुष्टि नहीं कर सकता।',
    confirmCallButton: 'फ़ोन डायलर खोलें',
    cancelButton: 'रद्द करें',
    nearbyHospitals: 'नज़दीकी अस्पताल',
    firstAidGuides: 'प्राथमिक चिकित्सा',
    verifiedResponders: 'सत्यापित मददगार',
    emergencyContacts: 'आपातकालीन संपर्क',
    settings: 'सेटिंग्स',
    adminDashboard: 'एडमिन',
    home: 'होम',
    voiceAssistant: 'वॉइस असिस्टेंट',
    onlineLabel: 'ऑनलाइन · AI और अस्पताल खोज उपलब्ध',
    offlineLabel: 'ऑफ़लाइन · स्थानीय प्राथमिक चिकित्सा उपलब्ध',
    offlineCapabilitiesTitle: 'इंटरनेट और ऑफ़लाइन स्थिति',
    availableOfflineLabel:
      'ऑफ़लाइन उपलब्ध: सभी सहेजे गए प्राथमिक चिकित्सा प्रोटोकॉल, ऑफ़लाइन नियम पहचान, सहेजे गए संपर्क।',
    requiresInternetLabel:
      'इंटरनेट आवश्यक: जेमिनी AI समझ, लाइव अस्पताल खोज, सत्यापित मददगार नेटवर्क।',
    repeatStep: 'दोहराएं',
    explainAgain: 'फिर समझाएं',
    nextStep: 'अगला कदम',
    previousStep: 'पिछला कदम',
    speakSlower: 'धीरे बोलें',
    pauseSpeech: 'रोकें',
    resumeSpeech: 'जारी रखें',
    stopSpeaking: 'आवाज़ बंद करें',
    whatNotToDo: 'क्या बिल्कुल न करें',
    dangerWarnings: 'तत्काल खतरे की चेतावनियाँ',
    exactActions: 'अभी करने योग्य कदम',
    precautionsLabel: 'स्थिति और सावधानियाँ',
    whenToSeekHelp: '112 / 108 पर तुरंत कब कॉल करें',
    stepOf: 'चरण',
    yesLabel: 'हाँ',
    noLabel: 'नहीं',
    notSureLabel: 'पता नहीं',
    adultLabel: 'वयस्क',
    childLabel: 'बच्चा (1–12 वर्ष)',
    infantLabel: 'शिशु (<1 वर्ष)',
    noDiagnosisNotice:
      'यह केवल प्राथमिक चिकित्सा मार्गदर्शन है — चिकित्सीय निदान नहीं। गंभीर आपात स्थिति में हमेशा 112 या 108 पर कॉल करें।',
    clinicalReviewRequiredLabel: 'स्थानीय चिकित्सकीय समीक्षा आवश्यक है',
    medicallyReviewedLabel: 'चिकित्सकीय रूप से समीक्षित',
    quickScenariosTitle: 'यदि आप बोल नहीं सकते तो त्वरित विकल्प चुनें',
  },
};
