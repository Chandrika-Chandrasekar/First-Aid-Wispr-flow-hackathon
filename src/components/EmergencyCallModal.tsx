import React from 'react';
import { PhoneCall, ShieldAlert, X } from 'lucide-react';
import { DASHBOARD_STRINGS } from '../data/dashboardStrings';
import { UI_STRINGS } from '../data/uiStrings';
import type { LanguageCode, PersonalEmergencyContact } from '../types/emergency';

interface EmergencyCallModalProps {
  isOpen: boolean;
  language: LanguageCode;
  contacts: PersonalEmergencyContact[];
  onClose: () => void;
}

export const EmergencyCallModal: React.FC<EmergencyCallModalProps> = ({
  isOpen,
  language,
  contacts,
  onClose,
}) => {
  if (!isOpen) return null;
  const t = UI_STRINGS[language];
  const d = DASHBOARD_STRINGS[language].modal;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-call-modal-title"
    >
      <div className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-red-50 text-red-700 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 id="emergency-call-modal-title" className="text-xl font-bold text-slate-900">
                {t.emergencySos}
              </h2>
              <p className="text-xs text-slate-600">{d.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cancelButton}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-950 leading-relaxed">
          {t.callConfirmNotice}
        </div>

        <div className="space-y-3">
          <a
            href="tel:112"
            className="flex items-center justify-between w-full min-h-[60px] px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-base transition-colors"
          >
            <span className="flex items-center gap-3">
              <PhoneCall className="w-5 h-5 shrink-0" />
              <span>{t.call112Title}</span>
            </span>
            <span className="font-mono tabular-nums text-lg">112</span>
          </a>

          <a
            href="tel:108"
            className="flex items-center justify-between w-full min-h-[60px] px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-base transition-colors"
          >
            <span className="flex items-center gap-3">
              <PhoneCall className="w-5 h-5 shrink-0" />
              <span>{t.call108Title}</span>
            </span>
            <span className="font-mono tabular-nums text-lg">108</span>
          </a>

          <a
            href="tel:1033"
            className="flex items-center justify-between w-full min-h-[52px] px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl font-semibold text-sm transition-colors"
          >
            <span>{d.highwayTitle}</span>
            <span className="font-mono tabular-nums text-base">1033</span>
          </a>
        </div>

        {contacts.length > 0 && (
          <div className="pt-2 border-t border-slate-200 space-y-2.5">
            <h3 className="text-sm font-semibold text-slate-700">
              {t.emergencyContacts} {d.savedOfflineTag}
            </h3>
            <div className="space-y-2">
              {contacts.map((contact) => (
                <a
                  key={contact.id}
                  href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                  className="flex items-center justify-between min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-900"
                >
                  <div>
                    <p className="text-sm font-semibold">{contact.name}</p>
                    <p className="text-xs text-slate-500">
                      {contact.relation || d.defaultRelation}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-teal-800 tabular-nums">
                    {contact.phone}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[48px] py-2.5 px-4 rounded-xl border border-slate-300 text-slate-800 font-semibold text-sm hover:bg-slate-100"
        >
          {t.cancelButton}
        </button>
      </div>
    </div>
  );
};
