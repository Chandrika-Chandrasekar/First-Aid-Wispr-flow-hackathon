# PranaVoice 150-Second Demo Video — Transcription & Voiceover Script

Total duration: **150 seconds (02:30)** at `1280×720 @ 30fps`, silent video ready for your voiceover recording.

## Files in `demo/`
- `pranavoice-demo.mp4` — 150-second demo video with high-contrast burned-in captions (no audio track).
- `pranavoice-demo-raw.mp4` — Clean 150-second demo video without burned-in captions.
- `transcript.srt` — SubRip subtitle file synced to the 150-second timeline.
- `transcript.vtt` — WebVTT subtitle file synced to the 150-second timeline.
- `transcript.txt` — Plain-text timestamped transcript.
- `voiceover-script.md` — Narration guide below covering implemented concepts + future roadmap.

## Timestamped Voiceover Script (00:00 – 02:30)

### 1. Title — PranaVoice Overview (00:00 – 00:08)
> "Welcome to PranaVoice, a voice-first multilingual emergency first-aid companion built for India’s golden hour."

### 2. Implemented — Zero-Login Voice-First Home (00:08 – 00:18)
> "It opens straight to a large voice trigger with zero login wall, and runs locally with Docker Compose even without API keys."

### 3. Concept 1 — Safety-First Hybrid AI & Negation Rules (00:18 – 00:32)
> "Concept one: safety-first triage. When told the patient is not bleeding but has chest pain, negation rules skip bleeding and match Heart Attack—AI never invents medical steps."

### 4. Concept 1 — Structured Protocol & What NOT to Do (00:32 – 00:43)
> "Each protocol displays calm spoken instructions, exact step-by-step actions, precautions, and highlighted What NOT to do safety warnings."

### 5. Concept 2 — Native Kannada, Hindi & Non-Substitution (00:43 – 00:58)
> "Concept two: true multilingual support across English, Kannada, and Hindi—keeping native scripts intact and never substituting English speech silently."

### 6. Concept 3 — Triage Branching & 112 / 108 Dialer Modal (00:58 – 01:13)
> "Concept three: dynamic safety branching. Answering No to normal breathing jumps straight to CPR, while 112 and 108 calls always require explicit confirmation."

### 7. Concept 4 — Resilient OpenStreetMap & Offline Hospital Fallback (01:13 – 01:28)
> "Concept four: resilient hospital discovery. Without a Google Maps key, PranaVoice falls back to OpenStreetMap—and offline to a 6-city trauma directory and cached lookup."

### 8. Concept 5 — Offline PWA Guides, CPR Video Coach & Burn Timer (01:28 – 01:41)
> "Concept five: offline PWA readiness. All 16 guides, an animated CPR video coach with 100–120 BPM beat, 20-minute burn timer, 6-city hospitals, and contacts work offline."

### 9. Concept 6a — Verified Responders & Transparent Diagnostics (01:41 – 01:49)
> "Verified Responders coordinate credentialed volunteers, while Settings transparently report voice readiness and API key status."

### 10. Concept 6b — Privacy Isolation, API Security & Zero-Key Architecture (01:49 – 01:57)
> "Concept six: Firestore isolates responder PII, Express rate-limits and verifies API origins, Vite splits bundles warning-free, and Docker Compose runs with zero keys."

### 11. Future Vision Part 1 — Regional Languages & Live ER Telemetry (01:57 – 02:11)
> "Aiming for the future: first, scaling our modular registry to Tamil, Telugu, Malayalam, Bengali, and Marathi alongside formal Red Cross review and live hospital ER bed feeds."

### 12. Future Vision Part 2 — Edge Offline Speech, Duplex Voice & Live Dispatch (02:11 – 02:23)
> "Second, bringing on-device Indic speech models to dead zones, continuous duplex barge-in voice coaching, and instant SMS or push dispatch to nearby responders."

### 13. Closing — Every Second Matters (02:23 – 02:30)
> "PranaVoice: calm, structured, multilingual emergency guidance when every second matters. Run it anywhere with docker compose up."

## Combine Your Recorded Voiceover Audio

Once you record your narration (`voiceover.mp3` or `voiceover.wav`), merge it with the silent video:

```bash
ffmpeg -i demo/pranavoice-demo.mp4 -i voiceover.mp3 -c:v copy -c:a aac -b:a 192k -shortest demo/pranavoice-demo-final.mp4
```
