import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Mic,
  Search,
  Volume2,
  WifiOff,
} from 'lucide-react';
import { DASHBOARD_STRINGS } from '../data/dashboardStrings';
import { getProtocolImage } from '../data/protocolImages';
import { PRIMARY_PROTOCOLS, getProtocolById } from '../data/protocols';
import { UI_STRINGS } from '../data/uiStrings';
import { EmergencyToolsPanel } from './EmergencyToolsPanel';
import type {
  ClinicalReviewStatus,
  LanguageCode,
  ProtocolId,
  ProtocolReviewRecord,
} from '../types/emergency';

interface FirstAidScreenProps {
  language: LanguageCode;
  isOnline: boolean;
  protocolReviews: Partial<Record<ProtocolId, ProtocolReviewRecord>>;
  ttsWarning: string | null;
  onSpeakText: (text: string) => void;
  onOpenVoiceGuide: (protocolId: ProtocolId) => void;
}

export const FirstAidScreen: React.FC<FirstAidScreenProps> = ({
  language,
  isOnline,
  protocolReviews,
  ttsWarning,
  onSpeakText,
  onOpenVoiceGuide,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<ProtocolId | null>(null);
  const t = UI_STRINGS[language];
  const d = DASHBOARD_STRINGS[language].firstAid;

  const filteredProtocols = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRIMARY_PROTOCOLS;
    return PRIMARY_PROTOCOLS.filter((p) => {
      const textPool = [
        p.title.en,
        p.title.kn,
        p.title.hi,
        p.shortSummary[language],
        ...p.keywords.en,
        ...p.keywords.kn,
        ...p.keywords.hi,
      ]
        .join(' ')
        .toLowerCase();
      return textPool.includes(q);
    });
  }, [searchQuery, language]);

  const getReviewStatus = (id: ProtocolId, fallback: ClinicalReviewStatus): ClinicalReviewStatus => {
    return protocolReviews[id]?.reviewStatus || fallback;
  };

  if (selectedId) {
    const protocol = getProtocolById(selectedId);
    const reviewStatus = getReviewStatus(protocol.id, protocol.defaultReviewStatus);

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{d.all14Protocols}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenVoiceGuide(protocol.id)}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold flex items-center gap-2"
          >
            <Mic className="w-4 h-4" />
            <span>{d.startVoiceGuide}</span>
          </button>
        </div>

        {ttsWarning && (
          <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-sm text-amber-950 font-semibold">
            {ttsWarning}
          </div>
        )}

        <article className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-slate-200 pb-5">
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-bold text-red-800 uppercase">
                  {protocol.code} · {protocol.severity}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {reviewStatus === 'medically_reviewed'
                    ? t.medicallyReviewedLabel
                    : t.clinicalReviewRequiredLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{d.availableOfflineTag}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {protocol.title[language]}
              </h1>
              <p className="text-base text-slate-700 leading-relaxed">
                {protocol.shortSummary[language]}
              </p>
            </div>
            <div className="w-full md:w-64 aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-50 shrink-0">
              <img
                src={getProtocolImage(protocol.id)}
                alt={protocol.title[language]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Danger Warnings */}
          <section className="bg-red-50 border border-red-200 rounded-xl p-4 space-y-2">
            <h2 className="text-sm font-bold text-red-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              <span>{t.dangerWarnings}</span>
            </h2>
            <ul className="space-y-1.5 text-sm text-red-950 list-disc pl-5">
              {protocol.immediateDangerWarnings[language].map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Interactive CPR Visual Coach + Metronome / Burn Cooling Timer */}
          <EmergencyToolsPanel protocolId={protocol.id} language={language} />

          {/* Step-by-Step Instructions with Audio Playback */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900">{d.stepByStepTitle}</h2>
            {protocol.steps.map((step) => (
              <div key={step.id} className="border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-mono font-bold text-teal-800">
                      {t.stepOf} {step.stepNumber}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">{step.title[language]}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSpeakText(step.spokenInstruction[language])}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold flex items-center gap-1.5 shrink-0"
                  >
                    <Volume2 className="w-4 h-4 text-teal-800" />
                    <span>{d.listenBtn}</span>
                  </button>
                </div>

                <p className="text-base text-slate-900 leading-relaxed">
                  {step.spokenInstruction[language]}
                </p>

                <ul className="space-y-1.5">
                  {step.exactActions[language].map((act, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg">
                  <strong>{t.precautionsLabel}: </strong>
                  {step.precautions[language]}
                </p>
              </div>
            ))}
          </section>

          {/* What NOT to do */}
          <section className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
            <h2 className="text-base font-bold text-amber-950">{t.whatNotToDo}</h2>
            <ul className="space-y-1.5 text-sm text-amber-950 list-disc pl-5">
              {protocol.doNotDo[language].map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Age Considerations, Emergency Criteria & Sources */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700 pt-2 border-t border-slate-200">
            <div>
              <h3 className="font-bold text-slate-900 mb-1">{d.adultsVsChildren}</h3>
              <p className="leading-relaxed">{protocol.ageConsiderations[language]}</p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">{t.whenToSeekHelp}</h3>
              <p className="leading-relaxed">{protocol.whenToSeekEmergency[language]}</p>
            </div>
            <div className="md:col-span-2 text-xs text-slate-500">
              <strong>{d.referenceSources}: </strong>
              {protocol.sources.join(' · ')}
            </div>
          </section>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{t.firstAidGuides}</h1>
          <p className="text-sm text-slate-600">{d.subtitle}</p>
        </div>
        <div className="text-xs font-semibold text-teal-800 flex items-center gap-1.5">
          {!isOnline && <WifiOff className="w-4 h-4" />}
          <span>{d.availableOfflineCount}</span>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={d.searchPlaceholder}
          className="w-full min-h-[48px] pl-11 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-base text-slate-900"
        />
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProtocols.map((p) => {
          const reviewStatus = getReviewStatus(p.id, p.defaultReviewStatus);
          return (
            <div
              key={p.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="w-full aspect-[4/3] bg-slate-50 border-b border-slate-100 overflow-hidden">
                  <img
                    src={getProtocolImage(p.id)}
                    alt={p.title[language]}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 pb-3 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                    <span
                      className={`font-bold uppercase ${
                        p.severity === 'critical' ? 'text-red-700' : 'text-amber-800'
                      }`}
                    >
                      {p.code} · {p.severity}
                    </span>
                    <span>
                      {reviewStatus === 'medically_reviewed' ? d.reviewedTag : d.reviewPendingTag}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">{p.title[language]}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {p.shortSummary[language]}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className="flex-1 min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-900 text-xs font-bold"
                >
                  {d.readGuideBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenVoiceGuide(p.id)}
                  className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{d.voiceGuideBtn}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
