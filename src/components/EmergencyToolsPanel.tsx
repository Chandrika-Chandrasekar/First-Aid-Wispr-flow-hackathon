import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Droplets,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { LanguageCode, PatientAgeGroup, ProtocolId } from '../types/emergency';
import { CprVisualCoach } from './CprVisualCoach';

interface EmergencyToolsPanelProps {
  protocolId: ProtocolId;
  language: LanguageCode;
  patientAgeGroup?: PatientAgeGroup;
}

const CPR_LABELS: Record<
  LanguageCode,
  {
    title: string;
    subtitle: string;
    startBtn: string;
    stopBtn: string;
    resetBtn: string;
    muteBtn: string;
    unmuteBtn: string;
    bpmLabel: string;
    compressionsLabel: string;
    cyclesLabel: string;
    breathCue: string;
    pushHardFast: string;
  }
> = {
  en: {
    title: 'CPR Compression Metronome',
    subtitle: 'Offline chest-compression beat (100–120 BPM target). Push hard & fast in the center of the chest.',
    startBtn: 'Start CPR Beat',
    stopBtn: 'Stop Beat',
    resetBtn: 'Reset Count',
    muteBtn: 'Mute Tone',
    unmuteBtn: 'Unmute Tone',
    bpmLabel: 'Rate',
    compressionsLabel: 'Compressions (30 cycle)',
    cyclesLabel: 'Completed 30-cycles',
    breathCue: '30 compressions reached — give 2 rescue breaths if trained, or continue uninterrupted hands-only compressions.',
    pushHardFast: 'PUSH',
  },
  kn: {
    title: 'ಸಿಪಿಆರ್ (CPR) ಎದೆ ಒತ್ತುವ ಮೆಟ್ರೋನೋಮ್',
    subtitle: 'ಆಫ್‌ಲೈನ್ ಎದೆ ಒತ್ತುವ ತಾಳ (ನಿಮಿಷಕ್ಕೆ 100–120 ಬಾರಿ). ಎದೆಯ ಮಧ್ಯಭಾಗದಲ್ಲಿ ಬಲವಾಗಿ ಮತ್ತು ವೇಗವಾಗಿ ಒತ್ತಿರಿ.',
    startBtn: 'ತಾಳ ಪ್ರಾರಂಭಿಸಿ',
    stopBtn: 'ನಿಲ್ಲಿಸಿ',
    resetBtn: 'ಮರುಹೊಂದಿಸಿ',
    muteBtn: 'ಶಬ್ದ ನಿಲ್ಲಿಸಿ',
    unmuteBtn: 'ಶಬ್ದ ಆನ್ ಮಾಡಿ',
    bpmLabel: 'ವೇಗ',
    compressionsLabel: 'ಒತ್ತುವಿಕೆಗಳು (30 ಸುತ್ತು)',
    cyclesLabel: 'ಪೂರ್ಣಗೊಂಡ 30-ಸುತ್ತುಗಳು',
    breathCue: '30 ಒತ್ತುವಿಕೆ ಪೂರ್ಣಗೊಂಡಿದೆ — ತರಬೇತಿ ಇದ್ದರೆ 2 ಉಸಿರು ನೀಡಿ, ಇಲ್ಲದಿದ್ದರೆ ನಿರಂತರವಾಗಿ ಎದೆ ಒತ್ತುವುದನ್ನು ಮುಂದುವರಿಸಿ.',
    pushHardFast: 'ಒತ್ತಿ',
  },
  hi: {
    title: 'सीपीआर (CPR) चेस्ट कम्प्रेशन मेट्रोनोम',
    subtitle: 'ऑफ़लाइन दबाव ताल (100–120 BPM लक्ष्य)। छाती के बीचों-बीच ज़ोर से और तेज़ दबाएं।',
    startBtn: 'ताल शुरू करें',
    stopBtn: 'रोकें',
    resetBtn: 'रीसेट करें',
    muteBtn: 'आवाज़ बंद',
    unmuteBtn: 'आवाज़ चालू',
    bpmLabel: 'गति',
    compressionsLabel: 'दबाव गिनती (30 चक्र)',
    cyclesLabel: 'पूरे हुए 30-चक्र',
    breathCue: '30 दबाव पूरे हुए — प्रशिक्षित हों तो 2 रेस्क्यू ब्रीथ दें, अन्यथा बिना रुके छाती दबाना जारी रखें।',
    pushHardFast: 'दबाएं',
  },
};

const BURN_LABELS: Record<
  LanguageCode,
  {
    title: string;
    subtitle: string;
    startBtn: string;
    pauseBtn: string;
    resetBtn: string;
    remainingLabel: string;
    doneNotice: string;
    reminder: string;
  }
> = {
  en: {
    title: '20-Minute Cool Water Timer',
    subtitle: 'Hold the burn gently under cool (not ice-cold) running water for a full 20 minutes.',
    startBtn: 'Start 20-Min Timer',
    pauseBtn: 'Pause Timer',
    resetBtn: 'Reset 20:00',
    remainingLabel: 'Cooling time remaining',
    doneNotice: '20 minutes complete! Gently cover the burn with clean cling film or a sterile non-fluffy cloth and seek medical care.',
    reminder: 'Do NOT apply ice, butter, toothpaste, oil, or turmeric.',
  },
  kn: {
    title: '20 ನಿಮಿಷಗಳ ತಂಪು ನೀರಿನ ಟೈಮರ್',
    subtitle: 'ಸುಟ್ಟ ಭಾಗವನ್ನು ಕನಿಷ್ಠ 20 ನಿಮಿಷಗಳ ಕಾಲ ತಂಪಾದ (ಐಸ್ ಅಲ್ಲದ) ಹರಿಯುವ ನೀರಿನ ಕೆಳಗೆ ಇರಿಸಿ.',
    startBtn: '20 ನಿಮಿಷ ಪ್ರಾರಂಭಿಸಿ',
    pauseBtn: 'ವಿರಾಮ',
    resetBtn: '20:00 ಮರುಹೊಂದಿಸಿ',
    remainingLabel: 'ಉಳಿದ ತಂಪಾಗಿಸುವ ಸಮಯ',
    doneNotice: '20 ನಿಮಿಷ ಪೂರ್ಣಗೊಂಡಿದೆ! ಸುಟ್ಟ ಜಾಗವನ್ನು ಶುದ್ಧ ಕ್ಲಿಂಗ್ ಫಿಲ್ಮ್ ಅಥವಾ ಸ್ವಚ್ಛ ಬಟ್ಟೆಯಿಂದ ಮೃದುವಾಗಿ ಮುಚ್ಚಿ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    reminder: 'ಐಸ್, ಬೆಣ್ಣೆ, ಟೂತ್‌ಪೇಸ್ಟ್, ಎಣ್ಣೆ ಅಥವಾ ಅರಿಶಿನ ಹಚ್ಚಬೇಡಿ.',
  },
  hi: {
    title: '20 मिनट ठंडा पानी टाइमर',
    subtitle: 'जले हुए हिस्से को पूरे 20 मिनट तक ठंडे (बर्फ़ीले नहीं) बहते पानी के नीचे रखें।',
    startBtn: '20 मिनट शुरू करें',
    pauseBtn: 'रोकें',
    resetBtn: '20:00 रीसेट',
    remainingLabel: 'बचा हुआ ठंडा करने का समय',
    doneNotice: '20 मिनट पूरे हुए! जले हिस्से को साफ क्लिंग फिल्म या रोएंदार-रहित साफ कपड़े से हल्के से ढकें और डॉक्टर को दिखाएं।',
    reminder: 'बर्फ़, मक्खन, टूथपेस्ट, तेल या हल्दी बिल्कुल न लगाएं।',
  },
};

const BURN_DURATION_SEC = 20 * 60;

function playAudioTone(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  freqHz: number,
  durationSec: number,
  gainPeak = 0.28,
): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freqHz, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  } catch {
    // Ignore audio context errors on restricted browsers; visual pulse still works
  }
}

export const EmergencyToolsPanel: React.FC<EmergencyToolsPanelProps> = ({
  protocolId,
  language,
  patientAgeGroup,
}) => {
  // CPR Metronome State
  const [cprRunning, setCprRunning] = useState(false);
  const [cprBpm, setCprBpm] = useState<100 | 110 | 120>(110);
  const [cprMuted, setCprMuted] = useState(false);
  const [cprBeatActive, setCprBeatActive] = useState(false);
  const [cprCount, setCprCount] = useState(0);

  // Burn Timer State
  const [burnRunning, setBurnRunning] = useState(false);
  const [burnRemainingSec, setBurnRemainingSec] = useState(BURN_DURATION_SEC);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const cprMutedRef = useRef(cprMuted);
  cprMutedRef.current = cprMuted;

  // Reset tools when switching protocol
  useEffect(() => {
    setCprRunning(false);
    setCprBeatActive(false);
    setBurnRunning(false);
  }, [protocolId]);

  // Cleanup AudioContext on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  // CPR Metronome interval
  useEffect(() => {
    if (!cprRunning || protocolId !== 'cardiac_arrest_cpr') return;

    const triggerBeat = () => {
      setCprBeatActive(true);
      setCprCount((prev) => prev + 1);
      if (!cprMutedRef.current) {
        playAudioTone(audioCtxRef, 780, 0.065, 0.3);
      }
      window.setTimeout(() => setCprBeatActive(false), 140);
    };

    triggerBeat();
    const intervalMs = Math.round(60000 / cprBpm);
    const id = window.setInterval(triggerBeat, intervalMs);
    return () => window.clearInterval(id);
  }, [cprRunning, cprBpm, protocolId]);

  // Burn 20-minute countdown interval
  useEffect(() => {
    if (!burnRunning || protocolId !== 'burns_scalds') return;
    const id = window.setInterval(() => {
      setBurnRemainingSec((prev) => {
        if (prev <= 1) {
          setBurnRunning(false);
          playAudioTone(audioCtxRef, 880, 0.35, 0.25);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [burnRunning, protocolId]);

  if (protocolId !== 'cardiac_arrest_cpr' && protocolId !== 'burns_scalds') {
    return null;
  }

  if (protocolId === 'cardiac_arrest_cpr') {
    const l = CPR_LABELS[language];
    const inCycleCount = cprCount === 0 ? 0 : ((cprCount - 1) % 30) + 1;
    const completedCycles = Math.floor(cprCount / 30);
    const atCycleEnd = cprCount > 0 && cprCount % 30 === 0;

    return (
      <section
        aria-label={l.title}
        className="bg-white border-2 border-red-300 rounded-2xl p-5 space-y-4 shadow-xs"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-extrabold text-red-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-red-600 shrink-0" />
              <span>{l.title}</span>
            </h3>
            <p className="text-xs text-slate-600">{l.subtitle}</p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs font-semibold text-slate-500 mr-1">{l.bpmLabel}:</span>
            {([100, 110, 120] as const).map((bpm) => (
              <button
                key={bpm}
                type="button"
                onClick={() => setCprBpm(bpm)}
                className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-bold font-mono transition-colors ${
                  cprBpm === bpm
                    ? 'bg-red-600 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
              >
                {bpm}
              </button>
            ))}
          </div>
        </div>

        <CprVisualCoach
          language={language}
          bpm={cprBpm}
          isRunning={cprRunning}
          compressionCount={cprCount}
          initialAgeGroup={patientAgeGroup}
          onTogglePlay={() => setCprRunning((prev) => !prev)}
          onReset={() => {
            setCprRunning(false);
            setCprCount(0);
            setCprBeatActive(false);
          }}
        />

        <div className="border-t border-slate-200 pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-red-50/70 rounded-xl p-4">
          {/* Visual Pulse Circle */}
          <div className="sm:col-span-4 flex items-center gap-3.5">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center font-extrabold text-xs tracking-wide transition-transform duration-100 shrink-0 border-2 ${
                cprBeatActive
                  ? 'scale-110 bg-red-600 text-white border-red-700 shadow-md'
                  : 'scale-100 bg-white text-red-800 border-red-300'
              }`}
            >
              {l.pushHardFast}
            </div>
            <div>
              <div className="text-2xl font-extrabold font-mono tabular-nums text-slate-900">
                {inCycleCount} / 30
              </div>
              <div className="text-xs text-slate-600">{l.compressionsLabel}</div>
              <div className="text-[11px] font-semibold text-red-800 mt-0.5 tabular-nums">
                {l.cyclesLabel}: {completedCycles}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="sm:col-span-8 flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setCprRunning((prev) => !prev)}
              className={`min-h-[46px] px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors ${
                cprRunning
                  ? 'bg-slate-900 hover:bg-slate-800 text-white'
                  : 'bg-red-600 hover:bg-red-700 text-white'
              }`}
            >
              {cprRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{cprRunning ? l.stopBtn : l.startBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setCprMuted((prev) => !prev)}
              className="min-h-[46px] px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-1.5"
            >
              {cprMuted ? <VolumeX className="w-4 h-4 text-red-700" /> : <Volume2 className="w-4 h-4 text-teal-700" />}
              <span>{cprMuted ? l.unmuteBtn : l.muteBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setCprCount(0);
                setCprBeatActive(false);
              }}
              className="min-h-[46px] px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{l.resetBtn}</span>
            </button>
          </div>
          </div>
        </div>

        {atCycleEnd && (
          <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 text-xs sm:text-sm font-semibold text-amber-950">
            {l.breathCue}
          </div>
        )}
      </section>
    );
  }

  // Burn 20-Minute Cooling Timer
  const bl = BURN_LABELS[language];
  const mins = String(Math.floor(burnRemainingSec / 60)).padStart(2, '0');
  const secs = String(burnRemainingSec % 60).padStart(2, '0');
  const pctElapsed = Math.round(((BURN_DURATION_SEC - burnRemainingSec) / BURN_DURATION_SEC) * 100);

  return (
    <section
      aria-label={bl.title}
      className="bg-white border-2 border-teal-300 rounded-2xl p-5 space-y-4 shadow-xs"
    >
      <div className="space-y-1">
        <h3 className="text-base sm:text-lg font-extrabold text-teal-950 flex items-center gap-2">
          <Droplets className="w-5 h-5 text-teal-700 shrink-0" />
          <span>{bl.title}</span>
        </h3>
        <p className="text-xs text-slate-600">{bl.subtitle}</p>
      </div>

      <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-3xl font-extrabold font-mono tabular-nums text-teal-950">
              {mins}:{secs}
            </div>
            <div className="text-xs text-teal-800 font-medium">{bl.remainingLabel}</div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (burnRemainingSec === 0) setBurnRemainingSec(BURN_DURATION_SEC);
                setBurnRunning((prev) => !prev);
              }}
              className={`min-h-[46px] px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors ${
                burnRunning
                  ? 'bg-slate-900 hover:bg-slate-800 text-white'
                  : 'bg-teal-700 hover:bg-teal-800 text-white'
              }`}
            >
              {burnRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{burnRunning ? bl.pauseBtn : bl.startBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setBurnRunning(false);
                setBurnRemainingSec(BURN_DURATION_SEC);
              }}
              className="min-h-[46px] px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{bl.resetBtn}</span>
            </button>
          </div>
        </div>

        <div className="w-full h-2 bg-teal-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-teal-700 transition-all duration-500"
            style={{ width: `${pctElapsed}%` }}
          />
        </div>

        <p className="text-xs font-semibold text-red-800">{bl.reminder}</p>
      </div>

      {burnRemainingSec === 0 && (
        <div className="bg-teal-50 border border-teal-300 rounded-xl p-3.5 text-xs sm:text-sm font-semibold text-teal-950">
          {bl.doneNotice}
        </div>
      )}
    </section>
  );
};
