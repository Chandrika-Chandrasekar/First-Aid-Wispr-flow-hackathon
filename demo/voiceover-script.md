# PranaVoice 170-Second Demo Video — Transcription & Voiceover Script

Total duration: **170 seconds (02:50)** at `1280×720 @ 30fps`, with synced English voiceover (`en-IN-NeerjaNeural` AAC 192 kbps).

## Files in `demo/`
- `pranavoice-demo.mp4` — 170-second demo video with high-contrast burned-in captions and synced voiceover narration.
- `pranavoice-demo-raw.mp4` — Clean 170-second demo video without burned-in captions, with synced voiceover narration.
- `voiceover.mp3` — Standalone 170-second voiceover narration track synced to the SRT timeline.
- `transcript.srt` — SubRip subtitle file synced to the 170-second timeline.
- `transcript.vtt` — WebVTT subtitle file synced to the 170-second timeline.
- `transcript.txt` — Plain-text timestamped transcript.
- `voiceover-script.md` — Narration guide below covering the animated opening story, implemented concepts, and future roadmap.

## Timestamped Voiceover Script (00:00 – 02:50)

### 1. Cold Open 1 — Emergency Situation & Traffic Delay (00:00 – 00:07)
> "In a sudden emergency on a busy street, every second matters—long before an ambulance clears traffic."

### 2. Cold Open 2 — Bystander Opens PranaVoice (00:07 – 00:14)
> "Instead of panicking, a bystander opens PranaVoice with zero login, taps once to speak, and gets instant visual CPR coaching."

### 3. Cold Open 3 — Meet PranaVoice (00:14 – 00:20)
> "Meet PranaVoice: calm, offline-resilient, multilingual first-aid guidance built to protect the golden hour."

### 4. Title — PranaVoice Overview (00:20 – 00:28)
> "Welcome to PranaVoice, a voice-first multilingual emergency first-aid companion built for India’s golden hour."

### 5. Implemented — Zero-Login Voice-First Home (00:28 – 00:38)
> "It opens straight to a large voice trigger with zero login wall, and runs locally with Docker Compose even without API keys."

### 6. Concept 1 — Safety-First Hybrid AI & Negation Rules (00:38 – 00:52)
> "Concept one: safety-first triage. When told the patient is not bleeding but has chest pain, negation rules skip bleeding and match Heart Attack—AI never invents medical steps."

### 7. Concept 1 — Structured Protocol & What NOT to Do (00:52 – 01:03)
> "Each protocol displays calm spoken instructions, exact step-by-step actions, precautions, and highlighted What NOT to do safety warnings."

### 8. Concept 2 — Native Kannada, Hindi & Non-Substitution (01:03 – 01:18)
> "Concept two: true multilingual support across English, Kannada, and Hindi—keeping native scripts intact and never substituting English speech silently."

### 9. Concept 3 — Triage Branching & 112 / 108 Dialer Modal (01:18 – 01:33)
> "Concept three: dynamic safety branching. Answering No to normal breathing jumps straight to CPR, while 112 and 108 calls always require explicit confirmation."

### 10. Concept 4 — Resilient OpenStreetMap & Offline Hospital Fallback (01:33 – 01:48)
> "Concept four: resilient hospital discovery. Without a Google Maps key, PranaVoice falls back to OpenStreetMap—and offline to a 6-city trauma directory and cached lookup."

### 11. Concept 5 — Offline PWA Guides, CPR Video Coach & Burn Timer (01:48 – 02:01)
> "Concept five: offline PWA readiness. All 16 guides, an animated CPR video coach with 100–120 BPM beat, 20-minute burn timer, 6-city hospitals, and contacts work offline."

### 12. Concept 6a — Verified Responders & Transparent Diagnostics (02:01 – 02:09)
> "Verified Responders coordinate credentialed volunteers, while Settings transparently report voice readiness and API key status."

### 13. Concept 6b — Privacy Isolation, API Security & Zero-Key Architecture (02:09 – 02:17)
> "Concept six: Firestore isolates responder PII, Express rate-limits and verifies API origins, Vite splits bundles warning-free, and Docker Compose runs with zero keys."

### 14. Future Vision Part 1 — Regional Languages & Live ER Telemetry (02:17 – 02:31)
> "Aiming for the future: first, scaling our modular registry to Tamil, Telugu, Malayalam, Bengali, and Marathi alongside formal Red Cross review and live hospital ER bed feeds."

### 15. Future Vision Part 2 — Edge Offline Speech, Duplex Voice & Live Dispatch (02:31 – 02:43)
> "Second, bringing on-device Indic speech models to dead zones, continuous duplex barge-in voice coaching, and instant SMS or push dispatch to nearby responders."

### 16. Closing — Every Second Matters (02:43 – 02:50)
> "PranaVoice: calm, structured, multilingual emergency guidance when every second matters. Run it anywhere with docker compose up."

## Combine Your Recorded Voiceover Audio

Once you record your narration (`voiceover.mp3` or `voiceover.wav`), merge it with the silent video:

```bash
ffmpeg -i demo/pranavoice-demo.mp4 -i voiceover.mp3 -c:v copy -c:a aac -b:a 192k -shortest demo/pranavoice-demo-final.mp4
```
