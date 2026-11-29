# PranaVoice Demo Video — Transcription & Voiceover Script

Total duration: ~64 seconds (1280×720 @ 30fps, silent video ready for your voiceover audio).

## Files in `demo/`
- `pranavoice-demo.mp4` — Main demo video with burned-in transcription subtitles (no audio track).
- `pranavoice-demo-raw.mp4` — Clean demo video without burned-in subtitles (if you prefer adding captions in your editor).
- `transcript.srt` — Standard SubRip subtitle file.
- `transcript.vtt` — WebVTT subtitle file.
- `voiceover-script.md` — Timestamped narration script below.

## Timestamped Voiceover Transcription

### 1. Voice-First Home Screen (00:00 – 00:06)
> "Welcome to PranaVoice, a voice-first multilingual emergency first-aid companion for India. It opens straight to the main screen with zero login wall and runs even without API keys."

### 2. Deterministic Emergency Triage (00:06 – 00:11)
> "Users can speak or type what happened. Without a Gemini key, local deterministic rules instantly match the Severe Bleeding protocol."

### 2. Guided Steps & Safety Warnings (00:11 – 00:18)
> "Each protocol shows step-by-step exact actions, precautions, and clear What NOT to do safety warnings."

### 3. Kannada Language Support (00:18 – 00:23)
> "With one tap or voice command, the entire interface and every medical step switches to Kannada."

### 3. Hindi Language Support (00:23 – 00:28)
> "And switches seamlessly into Hindi, keeping native scripts intact without ever substituting English."

### 4. Safety Triage Branching (00:28 – 00:34)
> "Follow-up triage questions adapt safely: answering No to normal breathing immediately branches into Cardiac Arrest and CPR guidance."

### 4. 112 / 108 Dialer Confirmation (00:34 – 00:37)
> "Emergency 112 and 108 calling always shows an explicit confirmation modal before opening the device dialer."

### 5. OpenStreetMap Hospital Fallback (00:37 – 00:42)
> "Nearby Hospitals works even without a Google Maps key by automatically falling back to OpenStreetMap."

### 5. Interactive Map & Ranked Hospitals (00:42 – 00:48)
> "Interactive map pins and ranked hospital cards show distances, phone numbers, and Google Maps directions."

### 6. Offline First-Aid Guides (00:48 – 00:52)
> "All 16 first-aid protocols are cached offline via PWA support for zero-connectivity emergencies."

### 6. Helplines & Local Contacts (00:52 – 00:56)
> "National Indian helplines and personal emergency contacts are stored locally on the user’s device."

### 7. Diagnostics & Docker Compose Ready (00:56 – 01:04)
> "Settings transparently report voice diagnostics and key-not-set status, while PranaVoice runs out of the box with Docker Compose."

## How to Add Your Recorded Voiceover Audio

Once you record your narration (`voiceover.mp3` or `voiceover.wav`), combine it with the video in one command:

```bash
ffmpeg -i demo/pranavoice-demo.mp4 -i voiceover.mp3 -c:v copy -c:a aac -b:a 192k -shortest demo/pranavoice-demo-final.mp4
```
