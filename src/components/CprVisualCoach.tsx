import React, { useEffect, useRef, useState } from 'react';
import { Eye, Hand, Pause, Play, RotateCcw } from 'lucide-react';
import type { LanguageCode, PatientAgeGroup } from '../types/emergency';

export type CprAgeMode = 'adult' | 'child' | 'infant';

interface CprVisualCoachProps {
  language: LanguageCode;
  bpm: 100 | 110 | 120;
  isRunning: boolean;
  compressionCount: number;
  initialAgeGroup?: PatientAgeGroup;
  onTogglePlay: () => void;
  onReset: () => void;
}

type CoachScene = 'placement' | 'compress' | 'recoil' | 'cycle30';

const COACH_COPY: Record<
  LanguageCode,
  {
    headerLabel: string;
    playCoach: string;
    pauseCoach: string;
    resetCoach: string;
    ageModes: Record<CprAgeMode, { label: string; hands: string; depth: string }>;
    scenes: Record<CoachScene, { label: string; caption: string }>;
    pushDownCue: string;
    recoilCue: string;
    pausedCue: string;
    breathPhaseCue: string;
    depthGaugeLabel: string;
    chestCenterLabel: string;
    brainFlowLabel: string;
  }
> = {
  en: {
    headerLabel: 'Interactive Visual CPR Coach (Works Offline)',
    playCoach: 'Play Visual Coach',
    pauseCoach: 'Pause',
    resetCoach: 'Reset',
    ageModes: {
      adult: {
        label: 'Adult (2 Hands)',
        hands: 'Heel of 2 interlocked hands on center of chest',
        depth: '5–6 cm depth',
      },
      child: {
        label: 'Child 1–12 yrs (1 Hand)',
        hands: 'Heel of 1 hand on center of chest',
        depth: '~5 cm (1/3 chest)',
      },
      infant: {
        label: 'Infant <1 yr (2 Fingers)',
        hands: '2 fingers just below the nipple line',
        depth: '~4 cm (1/3 chest)',
      },
    },
    scenes: {
      placement: {
        label: '1. Hand Position',
        caption: 'Kneel beside the person on a firm flat surface. Lock elbows straight over the center of the chest.',
      },
      compress: {
        label: '2. Push Depth',
        caption: 'Push straight down hard & fast using your upper body weight to reach the target depth zone.',
      },
      recoil: {
        label: '3. Full Recoil',
        caption: 'Lift weight completely off the chest between pushes so the heart refills with blood.',
      },
      cycle30: {
        label: '4. 30:2 Cycle',
        caption: 'After 30 compressions: give 2 rescue breaths (1s each) if trained, or continue hands-only CPR.',
      },
    },
    pushDownCue: 'PUSH DOWN',
    recoilCue: 'FULL RECOIL',
    pausedCue: 'READY TO COACH',
    breathPhaseCue: '30 REACHED · 2 BREATHS OR KEEP PUSHING',
    depthGaugeLabel: 'DEPTH',
    chestCenterLabel: 'Center of chest',
    brainFlowLabel: 'Blood to brain',
  },
  kn: {
    headerLabel: 'ಸಂವಾದಾತ್ಮಕ ಸಿಪಿಆರ್ (CPR) ದೃಶ್ಯ ತರಬೇತಿ (ಆಫ್‌ಲೈನ್)',
    playCoach: 'ದೃಶ್ಯ ತರಬೇತಿ ಪ್ರಾರಂಭಿಸಿ',
    pauseCoach: 'ವಿರಾಮ',
    resetCoach: 'ಮರುಹೊಂದಿಸಿ',
    ageModes: {
      adult: {
        label: 'ವಯಸ್ಕರು (2 ಕೈ)',
        hands: 'ಎದೆಯ ಮಧ್ಯಭಾಗದಲ್ಲಿ ಎರಡು ಕೈಗಳನ್ನು ಜೋಡಿಸಿ ಇರಿಸಿ',
        depth: '5–6 ಸೆಂ.ಮೀ ಆಳ',
      },
      child: {
        label: 'ಮಗು 1–12 ವರ್ಷ (1 ಕೈ)',
        hands: 'ಎದೆಯ ಮಧ್ಯಭಾಗದಲ್ಲಿ ಒಂದು ಕೈಯ ಹಿಮ್ಮಡಿ ಇರಿಸಿ',
        depth: '~5 ಸೆಂ.ಮೀ (1/3 ಭಾಗ)',
      },
      infant: {
        label: 'ಶಿಶು <1 ವರ್ಷ (2 ಬೆರಳು)',
        hands: 'ಸ್ತನತೊಟ್ಟು ರೇಖೆಯ ಸ್ವಲ್ಪ ಕೆಳಗೆ 2 ಬೆರಳು ಇರಿಸಿ',
        depth: '~4 ಸೆಂ.ಮೀ (1/3 ಭಾಗ)',
      },
    },
    scenes: {
      placement: {
        label: '1. ಕೈಯ ಸ್ಥಾನ',
        caption: 'ಗಟ್ಟಿಯಾದ ಸಮತಟ್ಟಾದ ನೆಲದ ಮೇಲೆ ಪಕ್ಕದಲ್ಲಿ ಮಂಡಿಯೂರಿ, ಮೊಣಕೈಗಳನ್ನು ನೇರವಾಗಿ ಇರಿಸಿ.',
      },
      compress: {
        label: '2. ಒತ್ತುವ ಆಳ',
        caption: 'ದೇಹದ ತೂಕ ಬಳಸಿ ನಿಗದಿತ ಆಳದವರೆಗೆ ನೇರವಾಗಿ ಮತ್ತು ವೇಗವಾಗಿ ಎದೆ ಒತ್ತಿರಿ.',
      },
      recoil: {
        label: '3. ಸಂಪೂರ್ಣ ಮೇಲೇಳುವಿಕೆ',
        caption: 'ಪ್ರತಿ ಒತ್ತುವಿಕೆಯ ನಡುವೆ ಎದೆಯು ಪೂರ್ತಿ ಮೇಲಕ್ಕೆ ಬರಲು ಬಿಡಿ (ಹೃದಯ ತುಂಬಲು).',
      },
      cycle30: {
        label: '4. 30:2 ಸುತ್ತು',
        caption: '30 ಒತ್ತುವಿಕೆಯ ನಂತರ: ತರಬೇತಿ ಇದ್ದರೆ 2 ಉಸಿರು ನೀಡಿ, ಇಲ್ಲದಿದ್ದರೆ ನಿರಂತರ ಒತ್ತಿರಿ.',
      },
    },
    pushDownCue: 'ಕೆಳಗೆ ಒತ್ತಿ',
    recoilCue: 'ಪೂರ್ತಿ ಬಿಡಿ',
    pausedCue: 'ತರಬೇತಿಗೆ ಸಿದ್ಧ',
    breathPhaseCue: '30 ಪೂರ್ಣ · 2 ಉಸಿರು ಅಥವಾ ಒತ್ತಿರಿ',
    depthGaugeLabel: 'ಆಳ',
    chestCenterLabel: 'ಎದೆಯ ಮಧ್ಯಭಾಗ',
    brainFlowLabel: 'ಮೆದುಳಿಗೆ ರಕ್ತಪರಿಚಲನೆ',
  },
  hi: {
    headerLabel: 'इंटरैक्टिव सीपीआर (CPR) विज़ुअल कोच (ऑफ़लाइन)',
    playCoach: 'विज़ुअल कोच चलाएं',
    pauseCoach: 'रोकें',
    resetCoach: 'रीसेट',
    ageModes: {
      adult: {
        label: 'वयस्क (2 हाथ)',
        hands: 'छाती के बीचों-बीच दोनों हाथों की हथेली लॉक करें',
        depth: '5–6 सेमी गहराई',
      },
      child: {
        label: 'बच्चा 1–12 वर्ष (1 हाथ)',
        hands: 'छाती के बीच में एक हाथ की हथेली रखें',
        depth: '~5 सेमी (1/3 छाती)',
      },
      infant: {
        label: 'शिशु <1 वर्ष (2 उंगलियां)',
        hands: 'निप्पल लाइन के ठीक नीचे 2 उंगलियां रखें',
        depth: '~4 सेमी (1/3 छाती)',
      },
    },
    scenes: {
      placement: {
        label: '1. हाथ की स्थिति',
        caption: 'व्यक्ति के बगल में सख्त समतल सतह पर घुटनों के बल बैठें, कोहनियां सीधी रखें।',
      },
      compress: {
        label: '2. दबाव की गहराई',
        caption: 'शरीर के ऊपरी भार से लक्ष्य गहराई तक सीधे और तेज़ी से नीचे दबाएं।',
      },
      recoil: {
        label: '3. पूरा ऊपर उठने दें',
        caption: 'हर दबाव के बाद छाती को पूरी तरह ऊपर उठने दें ताकि हृदय में रक्त भर सके।',
      },
      cycle30: {
        label: '4. 30:2 चक्र',
        caption: '30 दबाव के बाद: प्रशिक्षित हों तो 2 सांस दें, वरना लगातार छाती दबाना जारी रखें।',
      },
    },
    pushDownCue: 'नीचे दबाएं',
    recoilCue: 'पूरा छोड़ें',
    pausedCue: 'कोचिंग तैयार',
    breathPhaseCue: '30 पूरे · 2 सांस या दबाना जारी रखें',
    depthGaugeLabel: 'गहराई',
    chestCenterLabel: 'छाती का केंद्र',
    brainFlowLabel: 'मस्तिष्क रक्त प्रवाह',
  },
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export const CprVisualCoach: React.FC<CprVisualCoachProps> = ({
  language,
  bpm,
  isRunning,
  compressionCount,
  initialAgeGroup,
  onTogglePlay,
  onReset,
}) => {
  const [ageMode, setAgeMode] = useState<CprAgeMode>(() =>
    initialAgeGroup === 'child' || initialAgeGroup === 'infant' ? initialAgeGroup : 'adult',
  );
  const [activeScene, setActiveScene] = useState<CoachScene>('compress');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cycleStartMsRef = useRef<number>(performance.now());
  const prefersReducedMotionRef = useRef(false);

  // Sync ageMode if triage follow-up changes patientAgeGroup
  useEffect(() => {
    if (initialAgeGroup === 'adult' || initialAgeGroup === 'child' || initialAgeGroup === 'infant') {
      setAgeMode(initialAgeGroup);
    }
  }, [initialAgeGroup]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      prefersReducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  }, []);

  useEffect(() => {
    if (isRunning) {
      cycleStartMsRef.current = performance.now();
    }
  }, [isRunning, bpm]);

  const copy = COACH_COPY[language];
  const ageInfo = copy.ageModes[ageMode];
  const inCycleCount = compressionCount === 0 ? 0 : ((compressionCount - 1) % 30) + 1;
  const atCycleEnd = compressionCount > 0 && compressionCount % 30 === 0;

  // Determine active instructional caption based on state or manual scene focus
  const currentCaption = atCycleEnd
    ? copy.scenes.cycle30.caption
    : copy.scenes[activeScene].caption;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const renderFrame = (nowMs: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssWidth = canvas.clientWidth || 640;
      const cssHeight = canvas.clientHeight || 360;
      const targetW = Math.round(cssWidth * dpr);
      const targetH = Math.round(cssHeight * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const W = cssWidth;
      const H = cssHeight;

      // Compression cycle phase (0 = top recoil, 1 = peak compression depth)
      const periodMs = 60000 / bpm;
      let phase = 0; // 0..1
      let pushingDown = true;

      if (isRunning && !prefersReducedMotionRef.current) {
        const elapsed = (nowMs - cycleStartMsRef.current) % periodMs;
        const norm = elapsed / periodMs; // 0..1
        // Smooth asymmetric compression waveform: firm push down (0..0.48), full crisp recoil (0.48..1.0)
        if (norm < 0.48) {
          const t = norm / 0.48;
          phase = 0.5 - 0.5 * Math.cos(Math.PI * t);
          pushingDown = true;
        } else {
          const t = (norm - 0.48) / 0.52;
          phase = 0.5 + 0.5 * Math.cos(Math.PI * t);
          pushingDown = false;
        }
      } else if (activeScene === 'compress') {
        phase = 0.85;
        pushingDown = true;
      } else if (activeScene === 'recoil') {
        phase = 0.0;
        pushingDown = false;
      } else {
        phase = 0.12;
        pushingDown = true;
      }

      // 1. Background Clinical Slate Canvas
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, '#0F172A');
      bgGrad.addColorStop(1, '#111827');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Subtle reference grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.lineWidth = 1;
      const gridStep = Math.max(28, Math.round(W / 20));
      for (let gx = gridStep; gx < W; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (let gy = gridStep; gy < H; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      // Responsive scaling metrics
      const s = Math.min(W / 640, H / 360);
      const groundY = H * 0.76;
      const bodyCenterX = W * 0.43;

      // Compression displacement in pixels (scaled by age mode)
      const maxDepressPx = (ageMode === 'adult' ? 24 : ageMode === 'child' ? 19 : 14) * s;
      const depress = phase * maxDepressPx;

      // Firm surface floor line
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.5 * s;
      ctx.beginPath();
      ctx.moveTo(W * 0.08, groundY);
      ctx.lineTo(W * 0.78, groundY);
      ctx.stroke();

      // Patient silhouette dimensions by age mode
      const bodyScale = ageMode === 'adult' ? 1 : ageMode === 'child' ? 0.82 : 0.62;
      const headR = 23 * bodyScale * s;
      const headX = bodyCenterX - 132 * bodyScale * s;
      const headY = groundY - headR - 3 * s;

      // Head tilted slightly back (open airway posture, more pronounced during cycle30 rescue cue)
      const tiltOffset = activeScene === 'cycle30' || atCycleEnd ? -5 * s : 0;
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2 * s;
      ctx.beginPath();
      ctx.arc(headX, headY + tiltOffset, headR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Patient neck/airway tube indicator
      ctx.strokeStyle = atCycleEnd ? '#2DD4BF' : 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 4 * bodyScale * s;
      ctx.beginPath();
      ctx.moveTo(headX + headR * 0.7, headY + tiltOffset + 4 * s);
      ctx.lineTo(bodyCenterX - 82 * bodyScale * s, groundY - 26 * bodyScale * s);
      ctx.stroke();

      // Patient torso (back fixed on ground; chest wall compresses downward by `depress`)
      const torsoLeft = bodyCenterX - 95 * bodyScale * s;
      const torsoRight = bodyCenterX + 125 * bodyScale * s;
      const chestTopBase = groundY - 68 * bodyScale * s;
      const chestTopCurrent = chestTopBase + depress;

      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2 * s;
      ctx.beginPath();
      ctx.moveTo(torsoLeft, groundY - 4 * s);
      ctx.lineTo(torsoRight, groundY - 4 * s);
      ctx.quadraticCurveTo(
        torsoRight + 14 * s,
        groundY - 34 * bodyScale * s,
        torsoRight - 10 * s,
        chestTopBase + depress * 0.45 + 14 * bodyScale * s,
      );
      // Chest contour dipping smoothly under compression point
      ctx.quadraticCurveTo(
        bodyCenterX,
        chestTopCurrent - 10 * bodyScale * s,
        torsoLeft + 12 * s,
        chestTopBase + depress * 0.3 + 12 * bodyScale * s,
      );
      ctx.quadraticCurveTo(torsoLeft - 8 * s, groundY - 22 * bodyScale * s, torsoLeft, groundY - 4 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Dashed reference line showing uncompressed chest height (full recoil target)
      ctx.save();
      ctx.setLineDash([4 * s, 4 * s]);
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.45)';
      ctx.lineWidth = 1.4 * s;
      ctx.beginPath();
      ctx.moveTo(bodyCenterX - 58 * bodyScale * s, chestTopBase - 4 * bodyScale * s);
      ctx.lineTo(bodyCenterX + 58 * bodyScale * s, chestTopBase - 4 * bodyScale * s);
      ctx.stroke();
      ctx.restore();

      // Anatomical Heart inside chest cavity (compresses when chest depresses, expands on recoil)
      const heartX = bodyCenterX - 6 * bodyScale * s;
      const heartY = groundY - 34 * bodyScale * s + depress * 0.45;
      const heartSquashY = Math.max(0.55, 1 - phase * 0.38);
      const heartExpandX = 1 + phase * 0.18;

      ctx.save();
      ctx.translate(heartX, heartY);
      ctx.scale(heartExpandX, heartSquashY);
      ctx.fillStyle = pushingDown && phase > 0.3 ? '#EF4444' : '#DC2626';
      ctx.strokeStyle = '#FCA5A5';
      ctx.lineWidth = 1.6 * s;
      ctx.beginPath();
      const hr = 15 * bodyScale * s;
      ctx.ellipse(0, 0, hr * 1.15, hr, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Carotid blood flow arrows toward brain during compression push
      if (phase > 0.28) {
        const flowAlpha = Math.min(1, phase * 1.1);
        ctx.strokeStyle = `rgba(248, 113, 113, ${flowAlpha})`;
        ctx.fillStyle = `rgba(248, 113, 113, ${flowAlpha})`;
        ctx.lineWidth = 2.4 * s;
        const flowStart = heartX - 24 * bodyScale * s;
        const flowEnd = headX + headR + 12 * s;
        const flowY = groundY - 32 * bodyScale * s;
        ctx.beginPath();
        ctx.moveTo(flowStart, flowY);
        ctx.lineTo(flowEnd, flowY);
        ctx.stroke();
        // Arrowhead pointing to brain
        ctx.beginPath();
        ctx.moveTo(flowEnd - 6 * s, flowY);
        ctx.lineTo(flowEnd + 4 * s, flowY - 4.5 * s);
        ctx.lineTo(flowEnd + 4 * s, flowY + 4.5 * s);
        ctx.closePath();
        ctx.fill();

        ctx.font = `600 ${Math.round(10.5 * s)}px sans-serif`;
        ctx.fillStyle = `rgba(254, 202, 202, ${flowAlpha})`;
        ctx.textAlign = 'center';
        ctx.fillText(copy.brainFlowLabel, (flowStart + flowEnd) / 2, flowY - 9 * s);
      }

      // Compression Target Crosshair on Sternum Center
      const contactX = bodyCenterX + 4 * bodyScale * s;
      const contactY = chestTopCurrent - 1 * s;

      // Rescuer Arms / Hands / Fingers (moves cleanly with contactY)
      ctx.save();
      if (ageMode === 'infant') {
        // Two vertical fingers pressing center of infant chest
        const fingerGap = 5 * s;
        ctx.strokeStyle = '#FDBA74';
        ctx.fillStyle = '#FB923C';
        ctx.lineWidth = 2 * s;
        for (const offset of [-fingerGap, fingerGap]) {
          drawRoundedRect(ctx, contactX + offset - 4 * s, contactY - 58 * s, 8 * s, 58 * s, 4 * s);
          ctx.fill();
          ctx.stroke();
        }
        // Forearm above fingers
        drawRoundedRect(ctx, contactX - 14 * s, contactY - 95 * s, 28 * s, 42 * s, 8 * s);
        ctx.fillStyle = '#0F766E';
        ctx.strokeStyle = '#5EEAD4';
        ctx.fill();
        ctx.stroke();
      } else {
        // Vertical locked straight arms + heel of hand(s) on center of chest
        const heelW = (ageMode === 'adult' ? 38 : 30) * s;
        const heelH = 14 * s;
        // Bottom hand heel
        drawRoundedRect(ctx, contactX - heelW / 2, contactY - heelH, heelW, heelH, 6 * s);
        ctx.fillStyle = '#FB923C';
        ctx.strokeStyle = '#FDBA74';
        ctx.lineWidth = 2 * s;
        ctx.fill();
        ctx.stroke();

        // Second interlocked hand on top for Adult
        if (ageMode === 'adult') {
          drawRoundedRect(ctx, contactX - heelW / 2 - 2 * s, contactY - heelH * 1.9, heelW + 4 * s, heelH, 6 * s);
          ctx.fillStyle = '#EA580C';
          ctx.strokeStyle = '#FED7AA';
          ctx.fill();
          ctx.stroke();
        }

        // Straight locked arms extending vertically upward
        const armTopY = Math.max(36 * s, contactY - 122 * s);
        const armBottomY = contactY - (ageMode === 'adult' ? 24 * s : 13 * s);
        ctx.fillStyle = '#0F766E';
        ctx.strokeStyle = '#5EEAD4';
        ctx.lineWidth = 2 * s;
        drawRoundedRect(ctx, contactX - 14 * s, armTopY, 28 * s, armBottomY - armTopY, 8 * s);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Dynamic Force Vector Arrow next to arms
      const arrowX = contactX + 36 * s;
      const arrowTop = contactY - 62 * s;
      const arrowBot = contactY - 14 * s;
      ctx.strokeStyle = pushingDown ? '#F87171' : '#2DD4BF';
      ctx.fillStyle = pushingDown ? '#F87171' : '#2DD4BF';
      ctx.lineWidth = 3 * s;
      ctx.beginPath();
      ctx.moveTo(arrowX, arrowTop);
      ctx.lineTo(arrowX, arrowBot);
      ctx.stroke();
      ctx.beginPath();
      if (pushingDown) {
        ctx.moveTo(arrowX, arrowBot + 6 * s);
        ctx.lineTo(arrowX - 6 * s, arrowBot - 4 * s);
        ctx.lineTo(arrowX + 6 * s, arrowBot - 4 * s);
      } else {
        ctx.moveTo(arrowX, arrowTop - 6 * s);
        ctx.lineTo(arrowX - 6 * s, arrowTop + 4 * s);
        ctx.lineTo(arrowX + 6 * s, arrowTop + 4 * s);
      }
      ctx.closePath();
      ctx.fill();

      // 2. Right-Side Compression Depth & Recoil Meter
      const meterX = W * 0.84;
      const meterY = H * 0.22;
      const meterW = 24 * s;
      const meterH = H * 0.48;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5 * s;
      drawRoundedRect(ctx, meterX, meterY, meterW, meterH, 8 * s);
      ctx.fill();
      ctx.stroke();

      // Target depth band (75%–95% down the meter)
      const bandTop = meterY + meterH * 0.72;
      const bandH = meterH * 0.24;
      ctx.fillStyle = 'rgba(20, 184, 166, 0.28)';
      ctx.fillRect(meterX + 2, bandTop, meterW - 4, bandH);

      // Active depth fill bar from top down
      const fillH = Math.max(4, phase * (meterH - 6));
      ctx.fillStyle = phase >= 0.72 ? '#14B8A6' : '#EF4444';
      drawRoundedRect(ctx, meterX + 3, meterY + 3, meterW - 6, fillH, 5 * s);
      ctx.fill();

      ctx.font = `700 ${Math.round(10 * s)}px monospace`;
      ctx.fillStyle = '#94A3B8';
      ctx.textAlign = 'center';
      ctx.fillText(copy.depthGaugeLabel, meterX + meterW / 2, meterY - 10 * s);

      ctx.font = `700 ${Math.round(11 * s)}px monospace`;
      ctx.fillStyle = '#5EEAD4';
      ctx.fillText(ageInfo.depth.split(' ')[0], meterX + meterW / 2, meterY + meterH + 16 * s);

      // 3. Top Header Scrim Overlay (Phase + BPM, zero hue-only signaling)
      ctx.font = `700 ${Math.round(12 * s)}px monospace`;
      ctx.textAlign = 'left';
      const phaseLabel = atCycleEnd
        ? copy.breathPhaseCue
        : !isRunning
          ? copy.pausedCue
          : pushingDown
            ? `↓ ${copy.pushDownCue}`
            : `↑ ${copy.recoilCue}`;
      ctx.fillStyle = atCycleEnd
        ? '#FBBF24'
        : !isRunning
          ? '#CBD5E1'
          : pushingDown
            ? '#FCA5A5'
            : '#5EEAD4';
      ctx.fillText(phaseLabel, W * 0.04, H * 0.09);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#E2E8F0';
      ctx.fillText(`${bpm} BPM · ${ageInfo.depth}`, W * 0.96, H * 0.09);

      // 4. Bottom Video Contrast Scrim & 30-Compression Progress Bar
      const scrimH = H * 0.19;
      const scrimGrad = ctx.createLinearGradient(0, H - scrimH, 0, H);
      scrimGrad.addColorStop(0, 'rgba(2, 6, 23, 0)');
      scrimGrad.addColorStop(0.45, 'rgba(2, 6, 23, 0.85)');
      scrimGrad.addColorStop(1, 'rgba(2, 6, 23, 0.96)');
      ctx.fillStyle = scrimGrad;
      ctx.fillRect(0, H - scrimH, W, scrimH);

      // Hand placement summary text on bottom scrim
      ctx.textAlign = 'left';
      ctx.font = `600 ${Math.round(12 * s)}px sans-serif`;
      ctx.fillStyle = '#F8FAFC';
      ctx.fillText(ageInfo.hands, W * 0.04, H - 18 * s);

      // 30-compression scrubber bar along bottom edge of video stage
      const trackY = H - 6 * s;
      ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.fillRect(0, trackY, W, 6 * s);
      const cycleProgress = inCycleCount / 30;
      ctx.fillStyle = atCycleEnd ? '#F59E0B' : '#EF4444';
      ctx.fillRect(0, trackY, W * cycleProgress, 6 * s);

      ctx.restore();

      if (isRunning && !prefersReducedMotionRef.current) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [bpm, isRunning, ageMode, activeScene, inCycleCount, atCycleEnd, copy, ageInfo]);

  return (
    <div className="space-y-3.5">
      {/* Header Row & Age-Specific Technique Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
          <Eye className="w-4 h-4 text-red-700 shrink-0" />
          <span>{copy.headerLabel}</span>
        </div>

        <div
          role="group"
          aria-label="Patient age technique mode"
          className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto"
        >
          {(['adult', 'child', 'infant'] as CprAgeMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setAgeMode(mode)}
              className={`min-h-[36px] px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                ageMode === mode
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-200/70'
              }`}
            >
              {copy.ageModes[mode].label}
            </button>
          ))}
        </div>
      </div>

      {/* Synchronized Animated CPR Video Stage */}
      <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
        <canvas
          ref={canvasRef}
          aria-label={`${copy.headerLabel}: ${ageInfo.hands}, ${ageInfo.depth}`}
          className="w-full h-full block"
        />

        {/* Quick Play/Pause Overlay Button in Bottom-Right of Video Stage */}
        <div className="absolute bottom-3.5 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={onTogglePlay}
            className="min-h-[40px] px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm whitespace-nowrap shrink-0"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? copy.pauseCoach : copy.playCoach}</span>
          </button>
          <button
            type="button"
            onClick={onReset}
            aria-label={copy.resetCoach}
            className="min-h-[40px] min-w-[40px] px-2.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-100 text-xs font-semibold flex items-center justify-center"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Video Scene Cues + Live Caption */}
      <div className="space-y-2.5 pt-1">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {(['placement', 'compress', 'recoil', 'cycle30'] as CoachScene[]).map((scene) => (
            <button
              key={scene}
              type="button"
              onClick={() => setActiveScene(scene)}
              className={`min-h-[40px] px-2.5 py-1.5 rounded-lg text-xs font-semibold text-left transition-colors flex items-center gap-1.5 ${
                activeScene === scene
                  ? 'bg-red-50 text-red-900 border border-red-300'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              <Hand className="w-3.5 h-3.5 shrink-0 opacity-75" />
              <span className="truncate">{copy.scenes[scene].label}</span>
            </button>
          ))}
        </div>

        <p className="text-sm text-slate-800 font-medium leading-relaxed bg-slate-50 px-3.5 py-2.5 rounded-xl">
          {currentCaption}
        </p>
      </div>
    </div>
  );
};
