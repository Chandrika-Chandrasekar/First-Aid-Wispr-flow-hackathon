import React, { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  HelpCircle,
  Loader2,
  Mic,
  MicOff,
  Pause,
  PhoneCall,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Square,
  Volume2,
  VolumeX,
  WifiOff,
  X,
} from 'lucide-react';
import { DASHBOARD_STRINGS } from '../data/dashboardStrings';
import { SUPPORTED_LANGUAGES } from '../data/languages';
import { getProtocolImage } from '../data/protocolImages';
import { getProtocolById } from '../data/protocols';
import { UI_STRINGS } from '../data/uiStrings';
import { EmergencyToolsPanel } from './EmergencyToolsPanel';
import type {
  ClinicalReviewStatus,
  EmergencyClassificationResult,
  LanguageCode,
  ProtocolId,
  TriageContext,
} from '../types/emergency';

interface VoiceAssistantScreenProps {
  language: LanguageCode;
  isOnline: boolean;
  protocolId: ProtocolId;
  stepIndex: number;
  triageContext: TriageContext;
  recognizedText: string;
  classification: EmergencyClassificationResult | null;
  fallbackNotice: string | null;
  micStatus: 'idle' | 'requesting_permission' | 'listening' | 'transcribing' | 'error';
  micError: string | null;
  interimTranscript: string;
  ttsStatus: 'idle' | 'loading' | 'speaking' | 'paused';
  ttsWarning: string | null;
  speechRate: number;
  largeTextMode: boolean;
  reviewStatus: ClinicalReviewStatus;
  onSelectLanguage: (lang: LanguageCode) => void;
  onStartVoiceCapture: () => void;
  onStopVoiceCapture: () => void;
  onSubmitVoiceCommand: (text: string) => void;
  onDismissMicError?: () => void;
  onPlayFullGuide: () => void;
  onSpeakStepAt: (idx: number) => void;
  onRepeatStep: () => void;
  onExplainAgain: () => void;
  onSpeakSlower: () => void;
  onPauseOrResume: () => void;
  onStopSpeaking: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onAnswerFollowUp: (field: keyof TriageContext, value: string, branchTo?: ProtocolId) => void;
  onOpenEmergencyCall: () => void;
  onGoToHospitals: () => void;
  onGoToRespondersWithCategory: (protocolId: ProtocolId) => void;
  onSwitchProtocol: (protocolId: ProtocolId) => void;
}

export const VoiceAssistantScreen: React.FC<VoiceAssistantScreenProps> = ({
  language,
  isOnline,
  protocolId,
  stepIndex,
  triageContext,
  recognizedText,
  classification,
  fallbackNotice,
  micStatus,
  micError,
  interimTranscript,
  ttsStatus,
  ttsWarning,
  speechRate,
  largeTextMode,
  reviewStatus,
  onSelectLanguage,
  onStartVoiceCapture,
  onStopVoiceCapture,
  onSubmitVoiceCommand,
  onDismissMicError,
  onPlayFullGuide,
  onSpeakStepAt,
  onRepeatStep,
  onExplainAgain,
  onSpeakSlower,
  onPauseOrResume,
  onStopSpeaking,
  onPrevStep,
  onNextStep,
  onAnswerFollowUp,
  onOpenEmergencyCall,
  onGoToHospitals,
  onGoToRespondersWithCategory,
  onSwitchProtocol,
}) => {
  const [showAllSafetyNotes, setShowAllSafetyNotes] = useState(false);
  const [commandInput, setCommandInput] = useState('');
  const t = UI_STRINGS[language];
  const d = DASHBOARD_STRINGS[language].voice;
  const protocol = getProtocolById(protocolId);
  const steps = protocol.steps;
  const activeStepIdx = Math.min(stepIndex, steps.length - 1);

  return (
    <div className="space-y-5">
      {/* Top Emergency Banner + 112 Call CTA */}
      <section
        className={`rounded-2xl border p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
          protocol.severity === 'critical'
            ? 'bg-red-50 border-red-200'
            : 'bg-amber-50 border-amber-200'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-28 sm:w-32 aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-white shrink-0">
            <img
              src={getProtocolImage(protocol.id)}
              alt={protocol.title[language]}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-700">
              <span className="font-bold uppercase tracking-wide text-red-800">
                {d.severityLabel}: {protocol.severity === 'critical' ? d.criticalPriority : d.urgentPriority}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {reviewStatus === 'medically_reviewed'
                  ? t.medicallyReviewedLabel
                  : t.clinicalReviewRequiredLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {d.lastReviewed}: {protocol.lastReviewedDate}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {protocol.title[language]}
            </h1>
            <p className="text-sm text-slate-800 font-medium">{protocol.shortSummary[language]}</p>
            <p className="text-xs text-slate-600">{t.noDiagnosisNotice}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenEmergencyCall}
            className="min-h-[52px] px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-base flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <PhoneCall className="w-5 h-5" />
            <span>112 / 108</span>
          </button>
          <button
            type="button"
            onClick={onGoToHospitals}
            className="min-h-[52px] px-4 py-3 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 font-semibold text-sm flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Building2 className="w-4 h-4 text-teal-800" />
            <span>{t.nearbyHospitals}</span>
          </button>
        </div>
      </section>

      {/* Strict Non-Substitution Language TTS Fallback Warning */}
      {ttsWarning && (
        <div
          role="alert"
          className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-start gap-3 text-sm text-amber-950"
        >
          <VolumeX className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">{ttsWarning}</p>
          </div>
        </div>
      )}

      {/* Recognized Speech & Classification Transparency */}
      {(recognizedText || classification || fallbackNotice) && (
        <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              {classification?.source === 'gemini' ? d.understoodGemini : d.matchedOffline}
            </span>
            <div className="flex items-center gap-1.5">
              {(['en', 'kn', 'hi'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onSelectLanguage(code)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                    language === code
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {SUPPORTED_LANGUAGES[code].nativeName}
                </button>
              ))}
            </div>
          </div>

          {recognizedText && (
            <p className="text-sm text-slate-800">
              <span className="font-semibold text-slate-600">{d.heardLabel} </span>“{recognizedText}”
            </p>
          )}
          {classification?.secondaryProtocolIds && classification.secondaryProtocolIds.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-slate-600">{d.alsoDetectedLabel}</span>
              {classification.secondaryProtocolIds.map((secId) => {
                const secProtocol = getProtocolById(secId);
                return (
                  <button
                    key={secId}
                    type="button"
                    onClick={() => onSwitchProtocol(secId)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-900"
                  >
                    {secProtocol.title[language]}
                  </button>
                );
              })}
            </div>
          )}
          {fallbackNotice && <p className="text-xs text-amber-800 font-medium">{fallbackNotice}</p>}
          {classification?.isNonEmergency && classification.clarifyingQuestion ? (
            <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 text-sm text-amber-950 flex items-start gap-2.5">
              <HelpCircle className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="font-bold text-xs uppercase tracking-wide text-amber-900">
                  {language === 'kn' ? 'ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಅಲ್ಲ' : language === 'hi' ? 'आपात स्थिति नहीं' : 'Not a Medical Emergency'}
                </p>
                <p className="leading-relaxed text-slate-800 font-medium">
                  {classification.clarifyingQuestion}
                </p>
              </div>
            </div>
          ) : classification?.needsClarification && classification.clarifyingQuestion ? (
            <div className="bg-teal-50 border border-teal-200 rounded-xl p-3 text-sm text-teal-950 font-medium">
              {classification.clarifyingQuestion}
            </div>
          ) : null}
        </section>
      )}

      {/* Main Two-Column Complete Guide & Interactive Voice Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Complete Step-by-Step Guide + What NOT to Do (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Voice Guide Controls & Progress */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  {d.whatToDoTitle}
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">{d.allStepsShownNote}</p>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-600 font-mono">
                {ttsStatus === 'loading' && (
                  <span className="text-teal-700 font-sans font-semibold inline-flex items-center gap-1">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    {d.preparingVoice}
                  </span>
                )}
                <span className="font-bold text-teal-800 tabular-nums">
                  {t.stepOf} {activeStepIdx + 1} / {steps.length}
                </span>
                <span>
                  {d.voiceSpeed}: {speechRate.toFixed(2)}x
                </span>
              </div>
            </div>

            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-700 transition-all duration-200"
                style={{ width: `${((activeStepIdx + 1) / steps.length) * 100}%` }}
              />
            </div>

            {/* Audio Playback Controls */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <button
                type="button"
                onClick={onPlayFullGuide}
                className="col-span-2 sm:col-span-2 min-h-[46px] px-3 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold flex items-center justify-center gap-1.5"
              >
                <Volume2 className="w-4 h-4 shrink-0" />
                <span className="truncate">{d.playFullGuide}</span>
              </button>

              <button
                type="button"
                onClick={onRepeatStep}
                className="min-h-[46px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span className="truncate">{t.repeatStep}</span>
              </button>

              <button
                type="button"
                onClick={onSpeakSlower}
                className="min-h-[46px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5"
              >
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span className="truncate">{t.speakSlower}</span>
              </button>

              {ttsStatus === 'speaking' || ttsStatus === 'paused' ? (
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={onPauseOrResume}
                    className="flex-1 min-h-[46px] px-2 rounded-xl border border-slate-300 text-slate-900 text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    {ttsStatus === 'paused' ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                    <span>{ttsStatus === 'paused' ? t.resumeSpeech : t.pauseSpeech}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onStopSpeaking}
                    aria-label={t.stopSpeaking}
                    className="min-h-[46px] min-w-[44px] rounded-xl border border-red-200 text-red-700 hover:bg-red-50 flex items-center justify-center"
                  >
                    <Square className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onExplainAgain}
                  className="min-h-[46px] px-3 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5"
                >
                  <Volume2 className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t.explainAgain}</span>
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={onPrevStep}
                disabled={activeStepIdx === 0}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 disabled:opacity-40 text-slate-900 text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t.previousStep}</span>
              </button>

              <button
                type="button"
                onClick={onNextStep}
                disabled={activeStepIdx >= steps.length - 1}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <span>{t.nextStep}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <EmergencyToolsPanel
            protocolId={protocol.id}
            language={language}
            patientAgeGroup={triageContext.patientAgeGroup}
          />

          {/* All Steps Rendered Completely in Order */}
          <div className="space-y-4">
            {steps.map((step, idx) => {
              const isActive = idx === activeStepIdx;
              const conditionalNote =
                step.conditionalNote &&
                ((step.conditionalNote.condition === 'embeddedObject' &&
                  triageContext.embeddedObject === 'yes') ||
                  (step.conditionalNote.condition === 'soakedThrough' &&
                    triageContext.soakedThrough === 'yes'))
                  ? step.conditionalNote.text[language]
                  : null;
              const ageVariant =
                step.ageVariants && triageContext.patientAgeGroup !== 'unknown'
                  ? step.ageVariants[triageContext.patientAgeGroup][language]
                  : null;

              return (
                <article
                  key={step.id}
                  className={`bg-white rounded-2xl p-5 sm:p-6 space-y-4 border transition-colors ${
                    isActive
                      ? 'border-teal-600 ring-2 ring-teal-600/15'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-extrabold font-mono ${
                            isActive
                              ? 'bg-teal-700 text-white'
                              : 'bg-slate-100 text-slate-800'
                          }`}
                        >
                          {t.stepOf} {step.stepNumber} / {steps.length}
                        </span>
                        {isActive && (
                          <span className="text-xs font-bold text-teal-800">
                            {d.currentlySpeaking}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                        {step.title[language]}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSpeakStepAt(idx)}
                      className="min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold flex items-center gap-1.5 shrink-0"
                    >
                      <Volume2 className="w-4 h-4 text-teal-800" />
                      <span>{d.listenThisStep}</span>
                    </button>
                  </div>

                  <p
                    className={`leading-relaxed text-slate-900 font-medium ${
                      largeTextMode ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                    }`}
                  >
                    {step.spokenInstruction[language]}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.detailedExplanation[language]}
                  </p>

                  {conditionalNote && (
                    <div className="bg-red-50 border border-red-300 rounded-xl p-3.5 text-sm font-semibold text-red-950 flex items-start gap-2.5">
                      <AlertOctagon className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                      <span>{conditionalNote}</span>
                    </div>
                  )}

                  {ageVariant && (
                    <div className="bg-teal-50 border border-teal-200 rounded-xl p-3.5 text-sm font-semibold text-teal-950">
                      {ageVariant}
                    </div>
                  )}

                  {/* Exact Actions for This Step */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                      {t.exactActions}
                    </h4>
                    <ul className="space-y-1.5">
                      {step.exactActions[language].map((action, aIdx) => (
                        <li
                          key={aIdx}
                          className={`flex items-start gap-2.5 text-slate-800 ${
                            largeTextMode ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
                          }`}
                        >
                          <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Step Precautions */}
                  <div className="text-xs sm:text-sm text-slate-700 bg-amber-50/70 border border-amber-200 rounded-xl p-3">
                    <span className="font-bold text-amber-950">{t.precautionsLabel}: </span>
                    {step.precautions[language]}
                  </div>
                </article>
              );
            })}
          </div>

          {/* What NOT to do & Danger Warnings (Always Prominently Shown) */}
          <div className="bg-white border-2 border-red-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-extrabold text-red-800 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <span>{t.whatNotToDo}</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowAllSafetyNotes((prev) => !prev)}
                className="text-xs font-semibold text-teal-800 hover:underline shrink-0"
              >
                {showAllSafetyNotes ? d.hideFullReference : d.showFullWarnings}
              </button>
            </div>

            <ul className="space-y-2.5 text-sm sm:text-base text-slate-900">
              {protocol.doNotDo[language].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 bg-red-50/60 border border-red-100 rounded-xl p-3">
                  <span className="font-extrabold text-red-700 shrink-0" aria-hidden="true">✕</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 border-t border-slate-200 space-y-3 text-sm text-slate-800">
              <div>
                <p className="font-bold text-red-900 mb-1.5">{t.dangerWarnings}</p>
                <ul className="list-disc pl-5 space-y-1 text-slate-700">
                  {protocol.immediateDangerWarnings[language].map((w, idx) => (
                    <li key={idx}>{w}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                <p className="font-bold text-slate-900 mb-1">{t.whenToSeekHelp}</p>
                <p className="text-slate-700">{protocol.whenToSeekEmergency[language]}</p>
              </div>
            </div>

            {showAllSafetyNotes && (
              <div className="pt-3 border-t border-slate-200 space-y-3 text-xs text-slate-700">
                <div>
                  <p className="font-bold text-slate-900 mb-1">{d.ageConsiderations}</p>
                  <p>{protocol.ageConsiderations[language]}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900 mb-1">{d.referenceSources}</p>
                  <p>{protocol.sources.join(' · ')}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Interactive Voice Reply & Follow-Up Questions (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Voice Reply Microphone & Offline Command Controls */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-base font-bold text-slate-900">{d.voiceReplyTitle}</h3>
            <p className="text-xs text-slate-600">{d.voiceCommandsHint}</p>

            {!isOnline && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-xs text-amber-950 flex items-start gap-2">
                <WifiOff className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                <span>
                  {language === 'kn'
                    ? 'ಆಫ್‌ಲೈನ್ ಮೋಡ್: ಸಾಧನದ ಮೈಕ್ ಲಭ್ಯವಿಲ್ಲದಿದ್ದರೆ, ಕೆಳಗೆ ಆದೇಶ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ತ್ವರಿತ ಬಟನ್ ಒತ್ತಿರಿ — ಎಲ್ಲಾ ಆದೇಶಗಳು 100% ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ.'
                    : language === 'hi'
                      ? 'ऑफ़लाइन मोड: यदि डिवाइस माइक उपलब्ध न हो, तो नीचे कमांड टाइप करें या त्वरित बटन दबाएँ — सभी कमांड 100% ऑफ़लाइन काम करते हैं।'
                      : 'Offline mode: On-device mic is tried first. If browser voice requires internet, type or tap any quick command below — all commands run 100% offline.'}
                </span>
              </div>
            )}

            {micStatus === 'listening' ? (
              <button
                type="button"
                onClick={onStopVoiceCapture}
                className="w-full min-h-[68px] rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold flex items-center justify-center gap-2.5"
              >
                <MicOff className="w-6 h-6 animate-pulse" />
                <span>{t.stopListening}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onStartVoiceCapture}
                disabled={micStatus === 'transcribing' || micStatus === 'requesting_permission'}
                className="w-full min-h-[68px] rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-500 text-white font-bold flex items-center justify-center gap-2.5"
              >
                {micStatus === 'transcribing' || micStatus === 'requesting_permission' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>{d.transcribingBtn}</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-6 h-6" />
                    <span>{d.speakAnswerBtn}</span>
                  </>
                )}
              </button>
            )}

            {interimTranscript && (
              <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                {interimTranscript}
              </p>
            )}

            {micError && (
              <div
                role="alert"
                className="text-xs text-red-900 bg-red-50 border border-red-200 rounded-xl p-3 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{micError}</span>
                  </div>
                  {onDismissMicError && (
                    <button
                      type="button"
                      onClick={onDismissMicError}
                      aria-label="Dismiss error"
                      className="text-red-500 hover:text-red-800 p-0.5 rounded"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onStartVoiceCapture}
                    className="px-2.5 py-1 rounded-lg bg-white border border-red-300 text-red-900 font-semibold hover:bg-red-100 transition-colors"
                  >
                    {language === 'kn' ? 'ಮೈಕ್ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' : language === 'hi' ? 'माइक फिर आज़माएँ' : 'Retry Mic'}
                  </button>
                </div>
              </div>
            )}

            {/* Offline-Ready Typed Command / Reply Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const clean = commandInput.trim();
                if (!clean) return;
                setCommandInput('');
                onDismissMicError?.();
                onSubmitVoiceCommand(clean);
              }}
              className="flex gap-2 pt-1"
            >
              <input
                type="text"
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                placeholder={
                  language === 'kn'
                    ? 'ಆದೇಶ ಟೈಪ್ ಮಾಡಿ (ಉದಾ: repeat, next step, ಹೌದು)...'
                    : language === 'hi'
                      ? 'कमांड टाइप करें (जैसे: repeat, next step, हाँ)...'
                      : 'Type command or reply (yes, repeat, next step)…'
                }
                className="flex-1 min-h-[42px] px-3 py-1.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 bg-white"
              />
              <button
                type="submit"
                disabled={!commandInput.trim()}
                aria-label="Run command"
                className="min-h-[42px] px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white text-xs font-bold flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {/* One-Tap Quick Offline Voice Command Buttons */}
            <div className="space-y-1.5 pt-1 border-t border-slate-100">
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                {language === 'kn'
                  ? 'ತ್ವರಿತ ಆಫ್‌ಲೈನ್ ಆದೇಶಗಳು'
                  : language === 'hi'
                    ? 'त्वरित ऑफ़लाइन कमांड'
                    : 'Quick Offline Commands'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  {
                    label: language === 'kn' ? 'ಹೌದು' : language === 'hi' ? 'हाँ' : 'Yes',
                    command: language === 'kn' ? 'ಹೌದು' : language === 'hi' ? 'हाँ' : 'yes',
                  },
                  {
                    label: language === 'kn' ? 'ಇಲ್ಲ' : language === 'hi' ? 'नहीं' : 'No',
                    command: language === 'kn' ? 'ಇಲ್ಲ' : language === 'hi' ? 'नहीं' : 'no',
                  },
                  {
                    label: language === 'kn' ? 'ಮಗು' : language === 'hi' ? 'बच्चा' : 'Child',
                    command: language === 'kn' ? 'ಮಗು' : language === 'hi' ? 'बच्चा' : 'child',
                  },
                  {
                    label: t.repeatStep,
                    command: 'repeat',
                  },
                  {
                    label: t.nextStep,
                    command: 'next step',
                  },
                  {
                    label: t.speakSlower,
                    command: 'speak slower',
                  },
                  {
                    label: t.stopSpeaking,
                    command: 'stop speaking',
                  },
                ].map((chip) => (
                  <button
                    key={chip.command}
                    type="button"
                    onClick={() => {
                      onDismissMicError?.();
                      onSubmitVoiceCommand(chip.command);
                    }}
                    className="min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 transition-colors"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Essential Follow-Up Questions */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h3 className="text-base font-bold text-slate-900">{d.triageCheckTitle}</h3>
            {protocol.followUpQuestions.map((fq) => {
              const currentValue = triageContext[fq.field];
              return (
                <div key={fq.id} className="space-y-2 pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">
                  <p className="text-sm font-semibold text-slate-900">{fq.question[language]}</p>
                  <div className="flex flex-wrap gap-2">
                    {fq.quickOptions.map((opt) => {
                      const selected = currentValue === opt.value;
                      const branchTarget =
                        opt.value === 'no'
                          ? fq.ifNoBranchToProtocol
                          : opt.value === 'yes'
                            ? fq.ifYesBranchToProtocol
                            : undefined;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => onAnswerFollowUp(fq.field, opt.value, branchTarget)}
                          className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                            selected
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {opt.label[language]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>

          {/* Supplementary Verified Responder Alert Trigger */}
          <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <ShieldCheck className="w-5 h-5 text-teal-700" />
              <span>{t.verifiedResponders}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{d.responderSupplementNote}</p>
            <button
              type="button"
              onClick={() => onGoToRespondersWithCategory(protocol.id)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border border-teal-700 text-teal-800 hover:bg-teal-50 text-sm font-bold transition-colors"
            >
              {d.openResponderCoord}
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};
