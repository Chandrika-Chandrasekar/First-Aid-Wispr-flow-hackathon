# PranaVoice — Multilingual Voice-First Emergency First-Aid Companion (India)

PranaVoice is a responsive, voice-first emergency first-aid assistance prototype designed for India. It guides callers step-by-step in **English**, **Kannada (ಕನ್ನಡ)**, and **Hindi (हिन्दी)** using medically structured first-aid protocols while connecting them to **112 / 108** emergency services, real nearby hospital directories, offline protocols, and a verified responder network.

---

## Hackathon Round 2 Deliverables

- **Idea Pitch Deck (PDF):** [`pitch-deck/pitch_deck.pdf`](./pitch-deck/pitch_deck.pdf) (29 landscape slides, 585 KB, 100% text-searchable, covering Problem/Solution, TAM/SAM/SOM, Third-Party Dependencies [voice providers, models, APIs] with Cost/Availability Risks, and Go-To-Market Plan; see also [`pitch-deck/README.md`](./pitch-deck/README.md))
- **170-Second Demo Video & Script:** [`demo/pranavoice-demo.mp4`](./demo/pranavoice-demo.mp4) (with burned-in captions, clean raw copy [`demo/pranavoice-demo-raw.mp4`](./demo/pranavoice-demo-raw.mp4), SRT/VTT captions, and voiceover narration script [`demo/voiceover-script.md`](./demo/voiceover-script.md))
- **Docker Compose One-Command Run:** `docker compose up --build` (starts production on `http://localhost:3000` with zero `.env` or API keys required)

---

## Key Features Implemented

1. **Voice-First Multilingual Interface (English, Kannada, Hindi)**
   - Large `"Tell me what happened."` microphone trigger with explicit microphone permission checks (`navigator.mediaDevices.getUserMedia` + Web Speech API).
   - Automatic script detection (`kn`, `hi`, `en`) plus explicit language switcher.
   - Strict non-substitution guarantee: if Kannada or Hindi TTS voice output is unavailable on the device, PranaVoice displays a clear warning and preserves the Kannada/Hindi written guidance without silently switching to English.
   - Large text input and visual quick-tap emergency cards for users who cannot speak.

2. **Server-Side Gemini AI Classification + Deterministic Safety Rule**
   - `POST /api/ai/classify` uses `@google/genai` (`gemini-4-hydrogen`) on the Express server with strict JSON schema validation.
   - **Critical Medical Safety Rule:** Gemini only classifies the user's description into one of the approved protocol IDs and extracts triage signals (`isConscious`, `isBreathingNormally`, `hasSevereBleeding`, `patientAgeGroup`). Gemini never generates medical treatment instructions.
   - Automatic offline rule-based classifier (`src/services/offlineClassifier.ts`) when offline or if Gemini credentials are unavailable.

3. **Detailed First-Aid Protocol Database (16 Categories + General Escalation)**
   - Covers: Severe Bleeding, Burns & Scalds, Adult Choking, Child & Infant Choking, Suspected Cardiac Arrest & CPR (Adult/Child/Infant), Unconscious but Breathing, Seizures, Fractures, Suspected Spinal Injuries, Snakebite, Poisoning, Severe Allergic Reactions, Breathing Difficulties, Road Accidents, Heart Attack, and Stroke.
   - Includes immediate danger warnings, step-by-step spoken instructions, exact actions, positioning & precautions, what NOT to do, branching follow-up questions, age differences, and honest clinical review status (`requires_clinical_review` by default until signed off by a medical reviewer).

4. **Interactive Voice Commands & Fallback Controls**
   - Supports spoken commands and tactile buttons: `Repeat`, `Explain Again`, `Speak More Slowly`, `Next Step`, `Previous Step`, `Pause/Resume`, `Stop Speaking`, `Call Ambulance`, `Find Hospital`, `Change Language`, and `Yes/No/Adult/Child/Infant` answers.

5. **Offline Emergency Mode & PWA (`vite-plugin-pwa`)**
   - All 16 localized protocols (plus clarification protocol), offline rule-based classification, and personal emergency contacts (`localStorage`) work without internet connectivity or API keys.
   - Clear UI boundary between offline-ready features and internet-required services.

6. **India Emergency Services (`112`, `108`, `1033`)**
   - Explicit confirmation modal before opening the device phone dialer (`tel:112`, `tel:108`). Never silently places calls or fabricates dispatch/arrival times.

7. **Nearby Hospital Discovery (`/api/hospitals/nearby`)**
   - Explains why location is needed before requesting browser GPS (`navigator.geolocation`).
   - Supports manual Indian city/area search (`/api/location/geocode`) and quick Indian city presets if GPS is denied.
   - Uses Google Places API (New) when `GOOGLE_MAPS_API_KEY` is configured on the server, or OpenStreetMap Overpass API as a real open directory fallback. Never invents hospitals, ER status, or bed availability.

8. **Verified Emergency Responder Network & Admin Dashboard (Firebase Auth + Firestore)**
   - Role-restricted responder registration for Registered Doctors, Registered Nurses, Qualified Paramedics, and Certified First-Aid Responders.
   - PII isolation: phone numbers and qualification summaries are stored in `/responders/{responderId}/private/credentials`, readable only by the owning responder and verified administrators.
   - Protected Admin Dashboard for approving, rejecting, or suspending responders, seeding clearly labelled `[TEST]` demo requests, and tracking protocol clinical review statuses.

---

## Architecture Overview

- `server.ts` — Express server (port `3000`) providing `/api/health`, `/api/ai/classify`, `/api/hospitals/nearby`, `/api/location/geocode`, and Vite middleware / static serving.
- `src/data/protocols*.ts` — Structured trilingual (`en`, `kn`, `hi`) first-aid protocols and extensible language registry (`src/data/languages.ts`).
- `src/services/voice/` — Modular `SpeechRecognitionAdapter`, `SpeechSynthesisAdapter`, and `voiceCommandParser`.
- `src/services/triageService.ts` & `src/services/offlineClassifier.ts` — Hybrid Gemini NLU + offline keyword triage engine.
- `src/services/firebaseClient.ts` & `src/services/responderService.ts` — Firebase Auth + Firestore integration backed by `firestore.rules` and `firebase-blueprint.json`.

---

## API Documentation

- `GET /api/health` — Returns `{ ok, geminiConfigured, googlePlacesConfigured, hospitalDirectoryFallback }`.
- `POST /api/ai/classify` — Body `{ transcript: string, language: 'en' | 'kn' | 'hi' }`. Returns validated `{ protocolId, confidence, detectedLanguage, source, needsClarification, clarifyingQuestion, extractedContext }`.
- `GET /api/hospitals/nearby?lat=<lat>&lng=<lng>&radius=<meters>` — Returns `{ provider: 'google_places' | 'openstreetmap', hospitals: HospitalResult[] }`.
- `GET /api/location/geocode?q=<query>` — Searches Indian addresses/cities via OpenStreetMap Nominatim.

---

## Environment Variables

All environment variables are optional. The app starts cleanly **without a `.env` file** and **without any secret keys** (showing a clear "key not set" notice while keeping local first-aid triage, device voice, and OpenStreetMap hospitals active).

See `.env.example` for optional placeholders:
- `GEMINI_API_KEY` — Optional; enables online Gemini AI triage, multilingual cloud transcription, and Gemini TTS.
- `GOOGLE_MAPS_API_KEY` — Optional server-side Google Places API (New) key; falls back to OpenStreetMap Overpass/Nominatim/Photon when omitted.
- `APP_URL` — Optional application URL (defaults to `http://localhost:3000`).
- `PORT` — Optional HTTP server port (defaults to `3000`).

---

## Installation & Running

### Option 1: Docker Compose (Recommended — One Command)
Starts the production build on port `3000` with no `.env` file or secret keys required:

```bash
docker compose up --build
```

Then open [http://localhost:3000](http://localhost:3000).

### Option 2: Running Locally with Node.js

```bash
npm install
npm run dev
```

For a local production build:
```bash
npm run build
NODE_ENV=production npx tsx server.ts
```

---

## Medical Protocol Source References

- WHO Basic Emergency Care: Approach to the acutely ill and injured
- IFRC / Indian Red Cross First Aid Guidelines
- NHS First Aid Guidance
- Ministry of Health & Family Welfare (MoHFW) India Standard Treatment Guidelines (Snakebite) & Good Samaritan Guidelines

> **Clinical Review Notice:** All prototype protocols default to `requires_clinical_review` until reviewed and signed off by qualified local medical professionals in the Admin Dashboard.

---

## Testing Guide (End-to-End Demo Scenarios)

1. **Demo 1 (Severe Bleeding):** Tap Speak or type `"Someone has met with an accident. They are bleeding heavily."` -> Verify Severe Bleeding steps, direct pressure guidance, embedded-object/soaked-through check, and 112/108 dialer confirmation.
2. **Demo 2 (Burns):** Report `"Hot oil fell on my hand"` -> Verify 20-minute cool running water guidance and "What NOT to do" (no ice, butter, toothpaste, oil).
3. **Demo 3 (Unconscious):** Report `"My father collapsed and is unconscious"` -> Answer "Is he breathing normally?" (`No` branches to CPR; `Yes` stays on Recovery Position).
4. **Demo 4 (Kannada Voice):** Select ಕನ್ನಡ (`kn`) -> Speak or enter Kannada emergency text -> Verify Kannada guidance and explicit non-English fallback notice if device lacks Kannada TTS voice.
5. **Demo 5 (Hospital Discovery):** Open Nearby Hospitals -> Grant location or pick/search a city (e.g., Bengaluru) -> Inspect real returned hospitals and Google Maps navigation links.
6. **Demo 6 (Verified Responder):** Sign in with Google -> Submit a responder application -> Sign in as Admin -> Approve responder & seed `[TEST]` request -> Accept `[TEST]` request in Responder Portal.
7. **Demo 7 (Offline First Aid):** Enable browser DevTools Offline mode -> Open First Aid Guides & Emergency Contacts -> Verify all 16 protocols, offline keyword matching, and saved contacts continue working.

---

## Third-Party Dependencies, Cost & Availability Risks

| Dependency | Purpose | Fallback Without Key / Offline | Cost & Availability Risks |
| :--- | :--- | :--- | :--- |
| **Google Gemini API** (`@google/genai`: `gemini-4-hydrogen`, `gemini-3.1-flash-lite`, `gemini-3.5-transcribe`, `gemini-3.8-flash-lite-tts`) | Optional server-side emergency intent classification, Kannada/Hindi/English audio transcription, and multilingual TTS | **Automatic fallback**: deterministic offline keyword/negation triage (`offlineClassifier.ts`), browser Web Speech API (`SpeechRecognition` / `SpeechSynthesis`), and explicit `"Gemini API key not set"` UI notice | Paid API beyond free tier; subject to rate limits (`429`), transient `503` outages, and network latency in low-connectivity areas |
| **Browser Web Speech API** (`SpeechRecognition` & `SpeechSynthesis`) | Client-side voice capture and device TTS playback | Text emergency input + quick-tap visual emergency cards + complete written step-by-step protocols | Browser-dependent (best in Chromium/Android/macOS); some browsers route recognition through vendor servers; Kannada/Hindi device TTS packs may not be pre-installed |
| **Google Places API (New)** (`GOOGLE_MAPS_API_KEY`, optional) | Optional higher-completeness hospital lookup | **Automatic fallback**: OpenStreetMap Overpass API, Nominatim, and Photon with an explicit `"Google Maps key not set — using OpenStreetMap"` notice | Usage-based billing beyond free monthly credit; requires server-side API key |
| **OpenStreetMap (Overpass / Nominatim / Photon / Leaflet tiles)** | Free open hospital discovery, Indian area geocoding, and interactive map rendering | Manual Indian city presets and `tel:112` / `tel:108` dialing remain available | Community-maintained public mirrors can experience rate-limiting or incomplete rural clinic metadata |
| **Firebase Auth & Cloud Firestore** (`firebase-applet-config.json`) | Optional Verified Responder Portal, `[TEST]` coordination workflow, and Admin clinical review tracking | Core voice assistant, all 17 offline protocols, `112`/`108` calling, nearby hospitals, and local emergency contacts work **without signing in** (no login wall) | Free Spark tier has daily read/write quotas; requires internet connectivity for responder sync |

---

## Known Limitations

- **Browser Speech APIs:** Web Speech API (`SpeechRecognition`) availability varies across browsers (best on Chromium/Android/macOS) and typically requires internet connectivity on browser implementations; text input and quick visual emergency buttons provide reliable fallbacks.
- **Device TTS Voices:** Kannada (`kn-IN`) and Hindi (`hi-IN`) voices depend on OS/browser TTS packs; when absent, PranaVoice warns the user and keeps written instructions in the selected language.
- **Emergency Dispatch & Responder Push:** Dialing `112`/`108` opens the device dialer (user must confirm the call); responder alerts are Firestore-backed `[TEST]` workflows rather than live SMS/push dispatch.
- **Hospital Emergency Room Verification:** Directory results do not verify live ER beds, ICU capacity, or 24x7 trauma specialist availability.

