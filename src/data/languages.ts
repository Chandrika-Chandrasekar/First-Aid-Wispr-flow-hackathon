import type { LanguageCode } from '../types/emergency';

export interface LanguageConfig {
  code: LanguageCode;
  name: string;
  nativeName: string;
  speechRecognitionLang: string;
  speechSynthesisLangs: string[];
  ttsUnavailableWarning: string;
  samplePrompt: string;
}

export const SUPPORTED_LANGUAGES: Record<LanguageCode, LanguageConfig> = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    speechRecognitionLang: 'en-IN',
    speechSynthesisLangs: ['en-IN', 'en-GB', 'en-US', 'en'],
    ttsUnavailableWarning:
      'English voice output is unavailable on this device. The English instructions are displayed below. Please follow the written instructions.',
    samplePrompt: 'Someone has met with an accident. They are bleeding.',
  },
  kn: {
    code: 'kn',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    speechRecognitionLang: 'kn-IN',
    speechSynthesisLangs: ['kn-IN', 'kn'],
    ttsUnavailableWarning:
      'Kannada voice output is unavailable on this device. The Kannada instructions are displayed below. Please follow the written instructions. The application will not silently switch to English.',
    samplePrompt: 'ಯಾರಿಗೋ ಅಪಘಾತವಾಗಿದೆ, ತೀವ್ರವಾಗಿ ರಕ್ತಸ್ರಾವವಾಗುತ್ತಿದೆ.',
  },
  hi: {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    speechRecognitionLang: 'hi-IN',
    speechSynthesisLangs: ['hi-IN', 'hi'],
    ttsUnavailableWarning:
      'Hindi voice output is unavailable on this device. The Hindi instructions are displayed below. Please follow the written instructions. The application will not silently switch to English.',
    samplePrompt: 'किसी का एक्सीडेंट हो गया है और बहुत खून बह रहा है।',
  },
};

export const PLANNED_INDIAN_LANGUAGES = [
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
];
