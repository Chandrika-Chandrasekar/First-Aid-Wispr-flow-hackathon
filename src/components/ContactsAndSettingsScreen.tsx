import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  LogOut,
  PhoneCall,
  Plus,
  Shield,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DASHBOARD_STRINGS } from '../data/dashboardStrings';
import { PLANNED_INDIAN_LANGUAGES, SUPPORTED_LANGUAGES } from '../data/languages';
import { UI_STRINGS } from '../data/uiStrings';
import { speechSynthesisAdapter } from '../services/voice/speechSynthesisAdapter';
import { speechRecognitionAdapter } from '../services/voice/speechRecognitionAdapter';
import { PWAInstallButton } from './PWAInstallButton';
import type { LanguageCode, PersonalEmergencyContact } from '../types/emergency';

interface ContactsScreenProps {
  language: LanguageCode;
  contacts: PersonalEmergencyContact[];
  onAddContact: (contact: Omit<PersonalEmergencyContact, 'id'>) => void;
  onRemoveContact: (id: string) => void;
}

export const EmergencyContactsScreen: React.FC<ContactsScreenProps> = ({
  language,
  contacts,
  onAddContact,
  onRemoveContact,
}) => {
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [phone, setPhone] = useState('');
  const t = UI_STRINGS[language];
  const d = DASHBOARD_STRINGS[language].contacts;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    onAddContact({
      name: name.trim(),
      relation: relation.trim() || 'Family / Trusted Contact',
      phone: phone.trim(),
    });
    setName('');
    setRelation('');
    setPhone('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">{t.emergencyContacts}</h1>
        <p className="text-sm text-slate-600">{d.subtitle}</p>
      </div>

      {/* National Helplines */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { num: '112', title: d.helpline112Title, note: d.helpline112Note },
          { num: '108', title: d.helpline108Title, note: d.helpline108Note },
          { num: '1033', title: d.helpline1033Title, note: d.helpline1033Note },
          { num: '1098', title: d.helpline1098Title, note: d.helpline1098Note },
        ].map((line) => (
          <a
            key={line.num}
            href={`tel:${line.num}`}
            className="bg-white border border-slate-200 hover:border-red-300 rounded-2xl p-4 flex items-center justify-between gap-3 transition-colors"
          >
            <div>
              <p className="text-sm font-bold text-slate-900">{line.title}</p>
              <p className="text-xs text-slate-500">{line.note}</p>
            </div>
            <span className="font-mono tabular-nums text-lg font-extrabold text-red-700">
              {line.num}
            </span>
          </a>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Add Contact Form */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <h2 className="text-base font-bold text-slate-900">{d.addTitle}</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {d.nameLabel}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ramesh (Son)"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {d.relationLabel}
              </label>
              <input
                type="text"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder="Family Doctor / Neighbour / Daughter"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {d.phoneLabel}
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm font-mono"
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>{d.saveBtn}</span>
            </button>
          </form>
        </section>

        {/* Saved Contacts List */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            {d.savedTitle} ({contacts.length})
          </h2>
          {contacts.length === 0 ? (
            <p className="text-sm text-slate-600">{d.noneSaved}</p>
          ) : (
            <div className="space-y-2.5">
              {contacts.map((c) => (
                <div
                  key={c.id}
                  className="border border-slate-200 rounded-xl p-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{c.name}</p>
                    <p className="text-xs text-slate-500">
                      {c.relation} · <span className="font-mono tabular-nums">{c.phone}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>{d.callBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onRemoveContact(c.id)}
                      aria-label={`Remove ${c.name}`}
                      className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 text-slate-600 hover:text-red-700 hover:bg-red-50 flex items-center justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

interface SettingsScreenProps {
  language: LanguageCode;
  isOnline: boolean;
  geminiConfigured?: boolean | null;
  googlePlacesConfigured?: boolean;
  speechRate: number;
  autoSpeak: boolean;
  largeTextMode: boolean;
  user: User | null;
  onSelectLanguage: (lang: LanguageCode) => void;
  onChangeSpeechRate: (rate: number) => void;
  onToggleAutoSpeak: (val: boolean) => void;
  onToggleLargeText: (val: boolean) => void;
  onSignOut: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  language,
  isOnline,
  geminiConfigured,
  googlePlacesConfigured,
  speechRate,
  autoSpeak,
  largeTextMode,
  user,
  onSelectLanguage,
  onChangeSpeechRate,
  onToggleAutoSpeak,
  onToggleLargeText,
  onSignOut,
}) => {
  const t = UI_STRINGS[language];
  const d = DASHBOARD_STRINGS[language].settings;
  const sttSupported = speechRecognitionAdapter.isSupported();
  const ttsSupported = speechSynthesisAdapter.isSupported();

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">{t.settings}</h1>
        <p className="text-sm text-slate-600">{d.subtitle}</p>
      </div>

      {/* Language & Speech Controls */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
        <div className="space-y-2">
          <h2 className="text-base font-bold text-slate-900">{d.preferredLangTitle}</h2>
          <div className="flex flex-wrap gap-2">
            {(['en', 'kn', 'hi'] as LanguageCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onSelectLanguage(code)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold border ${
                  language === code
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-800 border-slate-300'
                }`}
              >
                {SUPPORTED_LANGUAGES[code].nativeName} ({SUPPORTED_LANGUAGES[code].name})
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500">
            {d.futureLangNote}{' '}
            {PLANNED_INDIAN_LANGUAGES.map((l) => `${l.name} (${l.nativeName})`).join(' · ')}
          </p>
        </div>

        <div className="space-y-2 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label htmlFor="speech-rate-range" className="text-sm font-bold text-slate-900">
              {d.voiceSpeedLabel}
            </label>
            <span className="font-mono text-sm font-bold text-teal-800 tabular-nums">
              {speechRate.toFixed(2)}x
            </span>
          </div>
          <input
            id="speech-rate-range"
            type="range"
            min={0.65}
            max={1.2}
            step={0.05}
            value={speechRate}
            onChange={(e) => onChangeSpeechRate(Number(e.target.value))}
            className="w-full accent-teal-700"
          />
          <div className="flex justify-between text-xs text-slate-500">
            <span>{d.slowerLabel}</span>
            <span>{d.defaultLabel}</span>
            <span>{d.fasterLabel}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100">
          <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 cursor-pointer">
            <div>
              <p className="text-sm font-bold text-slate-900">{d.autoSpeakTitle}</p>
              <p className="text-xs text-slate-500">{d.autoSpeakSub}</p>
            </div>
            <input
              type="checkbox"
              checked={autoSpeak}
              onChange={(e) => onToggleAutoSpeak(e.target.checked)}
              className="w-5 h-5 accent-teal-700"
            />
          </label>

          <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 cursor-pointer">
            <div>
              <p className="text-sm font-bold text-slate-900">{d.largeTextTitle}</p>
              <p className="text-xs text-slate-500">{d.largeTextSub}</p>
            </div>
            <input
              type="checkbox"
              checked={largeTextMode}
              onChange={(e) => onToggleLargeText(e.target.checked)}
              className="w-5 h-5 accent-teal-700"
            />
          </label>
        </div>
      </section>

      {/* Device Voice & Offline Capabilities Check */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
        <h2 className="text-base font-bold text-slate-900">{d.diagnosticsTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <p className="font-bold text-slate-900">{d.sttTitle}</p>
            <p className="text-slate-700">
              {sttSupported ? d.sttSupportedText : d.sttUnsupportedText}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <p className="font-bold text-slate-900">{d.ttsTitle}</p>
            <ul className="space-y-1 text-slate-700">
              {(['en', 'kn', 'hi'] as LanguageCode[]).map((code) => {
                const ok = ttsSupported && speechSynthesisAdapter.hasVoiceForLanguage(code, isOnline);
                const statusLabel = isOnline
                  ? d.voiceReadyOnline
                  : ok
                    ? d.voiceReadyDevice
                    : d.voiceUnavailableOffline;
                return (
                  <li key={code} className="flex items-center gap-1.5">
                    {ok ? (
                      <Volume2 className="w-3.5 h-3.5 text-teal-700" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5 text-amber-700" />
                    )}
                    <span>
                      {SUPPORTED_LANGUAGES[code].nativeName}: {statusLabel}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 sm:col-span-2">
            <p className="font-bold text-slate-900">
              {language === 'kn'
                ? 'ಐಚ್ಛಿಕ ಕ್ಲೌಡ್ API ಕೀಗಳು'
                : language === 'hi'
                  ? 'वैकल्पिक क्लाउड API कुंजियाँ'
                  : 'Optional Cloud API Keys'}
            </p>
            <p className="text-slate-700">
              GEMINI_API_KEY:{' '}
              {geminiConfigured === true
                ? language === 'kn'
                  ? 'ಸಿದ್ಧವಾಗಿದೆ'
                  : language === 'hi'
                    ? 'कॉन्फ़िगर किया गया'
                    : 'Configured'
                : geminiConfigured === false
                  ? language === 'kn'
                    ? 'ಕೀ ಸೆಟ್ ಆಗಿಲ್ಲ (ಸ್ಥಳೀಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ನಿಯಮಗಳು ಮತ್ತು ಸಾಧನದ ಧ್ವನಿ ಸಕ್ರಿಯವಾಗಿವೆ)'
                    : language === 'hi'
                      ? 'कुंजी सेट नहीं है (स्थानीय प्राथमिक चिकित्सा नियम और डिवाइस वॉइस सक्रिय हैं)'
                      : 'Key not set (using local first-aid rules & device speech)'
                  : language === 'kn'
                    ? 'ಸರ್ವರ್ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸುತ್ತಿದೆ…'
                    : language === 'hi'
                      ? 'सर्वर स्थिति जाँची जा रही है…'
                      : 'Checking server status...'}
            </p>
            <p className="text-slate-700">
              GOOGLE_MAPS_API_KEY:{' '}
              {googlePlacesConfigured
                ? language === 'kn'
                  ? 'ಸಿದ್ಧವಾಗಿದೆ'
                  : language === 'hi'
                    ? 'कॉन्फ़िगर किया गया'
                    : 'Configured'
                : language === 'kn'
                  ? 'ಕೀ ಸೆಟ್ ಆಗಿಲ್ಲ (OpenStreetMap ಆಸ್ಪತ್ರೆ ಪಟ್ಟಿ ಬಳಸಲಾಗುತ್ತಿದೆ)'
                  : language === 'hi'
                    ? 'कुंजी सेट नहीं है (OpenStreetMap अस्पताल निर्देशिका सक्रिय है)'
                    : 'Key not set (using OpenStreetMap hospital directory)'}
            </p>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-600">{d.installPromptLabel}</span>
          <PWAInstallButton />
        </div>
      </section>

      {/* Privacy & Account */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Shield className="w-5 h-5 text-teal-700" />
          <span>{d.privacyTitle}</span>
        </h2>
        <ul className="text-xs text-slate-700 space-y-1.5 list-disc pl-5 leading-relaxed">
          <li>{d.privacyBullet1}</li>
          <li>{d.privacyBullet2}</li>
          <li>{d.privacyBullet3}</li>
        </ul>

        {user && (
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <span className="text-xs text-slate-700">
              {d.signedInAs} <strong>{user.email}</strong>
            </span>
            <button
              type="button"
              onClick={onSignOut}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{d.signOutBtn}</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
