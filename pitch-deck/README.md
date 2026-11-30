# PranaVoice — Round 2 Hackathon Idea & Pitch Deck

**Pitch Deck PDF Deliverable:** [`pitch_deck.pdf`](./pitch_deck.pdf) (also mirrored as [`PranaVoice_Pitch_Deck.pdf`](./PranaVoice_Pitch_Deck.pdf))  
**Format:** A4 Landscape Presentation Deck (15 Slides, 502 KB, 100% Text-Searchable, Compliant with ≤ 30 pages and ≤ 10 MB constraints)

---

## Pitch Deck Table of Contents

- [Slide 1: Cover — PranaVoice Overview](#slide-1-cover--pranavoice-overview)
- [Slide 2: Executive Summary & The Golden Hour Dilemma](#slide-2-executive-summary--the-golden-hour-dilemma)
- [Slide 3: Problem Statement — Critical Gaps in India's Pre-Hospital Care](#slide-3-problem-statement--critical-gaps-in-indias-pre-hospital-care)
- [Slide 4: The Solution — PranaVoice Architectural Innovation](#slide-4-the-solution--pranavoice-architectural-innovation)
- [Slide 5: Technical Innovations & Medical Safety Guardrails](#slide-5-technical-innovations--medical-safety-guardrails)
- [Slide 6: Multilingual Architecture — Kannada, Hindi & Indic Dialects](#slide-6-multilingual-architecture--kannada-hindi--indic-dialects)
- [Slide 7: Addressable Market — TAM, SAM, SOM & User Personas](#slide-7-addressable-market--tam-sam-som--user-personas)
- [Slide 8: Technical Stack & Third-Party Dependencies](#slide-8-technical-stack--third-party-dependencies)
- [Slide 9: Dependency Cost Projections & Risk Mitigation Matrix](#slide-9-dependency-cost-projections--risk-mitigation-matrix)
- [Slide 10: Fail-Safe Resilience Matrix — Worst-Case Engineering](#slide-10-fail-safe-resilience-matrix--worst-case-engineering)
- [Slide 11: Go-to-Market (GTM) Strategy — 4-Phase National Rollout](#slide-11-go-to-market-gtm-strategy--4-phase-national-rollout)
- [Slide 12: Ecosystem Integration & Good Samaritan Legal Protection](#slide-12-ecosystem-integration--good-samaritan-legal-protection)
- [Slide 13: Business Model & Sustainability Plan](#slide-13-business-model--sustainability-plan)
- [Slide 14: Future Roadmap — Towards Autonomous Indic First-Aid Intelligence](#slide-14-future-roadmap--towards-autonomous-indic-first-aid-intelligence)
- [Slide 15: Conclusion & Hackathon Submission Readiness](#slide-15-conclusion--hackathon-submission-readiness)

---

### Slide 1: Cover — PranaVoice Overview
- **Title:** PranaVoice — Voice-First Multilingual Emergency First-Aid Companion
- **Theme:** Healthcare & Assistive AI (Round 2 Idea Deck)
- **Tagline:** Empowering panic-stricken bystanders across India with instantaneous, hands-free medical triage in Kannada, Hindi, and English during the critical Golden Hour.
- **Pillars:** Zero-Login Voice Access · Medical Safety Guardrails (Zero AI Hallucination) · Indic Vernacular Parity · Docker Compose Ready.

### Slide 2: Executive Summary & The Golden Hour Dilemma
- **The Problem:** In severe trauma and cardiac arrest, survival decreases by 7–10% for every minute of delay.
- **India's Reality:** Average ambulance transit time ranges from 15 to 45 minutes due to dense urban traffic and rural road infrastructure.
- **Bystanders are First Responders:** Over 80% of pre-hospital trauma deaths in India occur before an ambulance arrives.
- **The PranaVoice Solution:** Instantaneous, hands-free voice coaching in native languages, converting panicked bystanders into effective lifesavers.

### Slide 3: Problem Statement — Critical Gaps in India's Pre-Hospital Care
1. **Cognitive Paralysis & Harmful Folk Remedies:** Bystanders panic or apply dangerous folk practices (toothpaste/oil on burns, unpadded tourniquets, giving water to unconscious people).
2. **Vernacular Linguistic Divide:** Over 90% of first-aid resources exist in complex English medical jargon, inaccessible to non-English speakers.
3. **Fragile Cloud Dependencies & Login Walls:** Existing digital health tools require high-speed 5G, OTP logins, and app store downloads—failing in highway blind spots and emergency dead zones.
4. **Unregulated Generative AI Hallucinations:** Generic conversational chatbots invent dosages and unproven treatments in life-and-death crises.

### Slide 4: The Solution — PranaVoice Architectural Innovation
- **Voice-First Simplicity:** Large accessible microphone trigger, direct text search fallback, and 10 visual emergency cards.
- **Deterministic Clinical Catalog:** 17 medically structured protocols (Severe Bleeding, Cardiac Arrest & CPR, Choking, Burns, Seizures, Snakebite, Poisoning, Stroke, Heart Attack) adapted from WHO and Indian Red Cross guidelines.
- **Integrated Emergency Ecosystem:** Explicit confirmation modal for 112/108 calling, OpenStreetMap hospital discovery with routing, and verified responder volunteer coordination.

### Slide 5: Technical Innovations & Medical Safety Guardrails
- **Constrained NLU Pipeline:** Google Gemini is used **strictly as an intent classifier** emitting validated JSON schema protocol IDs—Gemini never invents medical treatment text.
- **Deterministic Negation Engine:** Regex pre-sanitization strips negated symptom phrases (e.g., "Patient is *not bleeding*, but has chest pain" routes to Heart Attack, never Severe Bleeding).
- **Dynamic Situational Branching:** Answering "No" to normal breathing in the Unconscious protocol branches immediately to Cardiac Arrest & CPR.
- **Strict Non-Substitution Voice Guarantee:** If Kannada or Hindi TTS is unavailable offline, the app alerts the user and displays written native script; it **never silently substitutes English speech**.

### Slide 6: Multilingual Architecture — Kannada, Hindi & Indic Dialects
- **English (`en-IN`):** Calm, non-clinical phrasing with dual-speed audio pacing (0.92x and 0.75x).
- **Kannada (`kn-IN`):** Complete regional parity in authentic Kannada script (ಕನ್ನಡ), handling spoken Kanglish colloquialisms ("rakta baruttide", "usiru kattide").
- **Hindi (`hi-IN`):** Native Devanagari script (हिन्दी), resilient to Hinglish idioms ("khoon beh raha hai", "behosh ho gaya").
- **Extensible Registry:** Modular `languages.ts` architecture designed for rapid scaling to Tamil, Telugu, Malayalam, Bengali, Marathi, and Gujarati.

### Slide 7: Addressable Market — TAM, SAM, SOM & User Personas
- **TAM:** 1.42 Billion Indian population; 750M+ smartphone users; 200M+ motorized vehicles.
- **SAM:** 350 Million vernacular-speaking smartphone users regularly commuting on highways or caring for vulnerable household members.
- **SOM:** 15 Million active users over 3 years via partnerships with state 108 EMS fleets, rideshare/delivery driver federations, and highway toll networks.
- **Key Personas:** Highway commuters, elderly household caregivers, commercial delivery/rideshare drivers, and rural ASHA healthcare workers.

### Slide 8: Technical Stack & Third-Party Dependencies
- **Google Gemini API (`@google/genai`):** Emergency intent classification, multimodal Indic transcription, multilingual TTS. (Fallback: Deterministic offline regex classifier + Web Speech API).
- **Browser Web Speech API:** Client-side zero-latency speech recognition and device TTS playback. (Fallback: Visual emergency cards + text input).
- **Google Places API (New):** High-fidelity hospital and trauma center search. (Fallback: Free OpenStreetMap Overpass/Nominatim/Photon directory).
- **OpenStreetMap & Leaflet:** Open geographic hospital search and interactive map pins with pre-loaded city presets.
- **Firebase Firestore & Auth:** Role-based verified responder portal and PII credential isolation. (Fallback: Core triage works with 0 logins).

### Slide 9: Dependency Cost Projections & Risk Mitigation Matrix
- **Gemini API:** Upstream 429/503 or cellular disconnection mitigated by pre-flight health checks and local regex triage executing at $0 cost.
- **Device Speech APIs:** Fragmented OEM voice packs mitigated by server-side Gemini TTS fallback and explicit non-substitution UI warnings.
- **Google Places API:** High per-request costs mitigated by OpenStreetMap Overpass/Nominatim default fallback and 3-minute in-memory caching.
- **Firebase Firestore:** Free tier limits mitigated by isolating responder credentials into private subcollections while keeping citizen first-aid 100% database-free.

### Slide 10: Fail-Safe Resilience Matrix — Worst-Case Engineering
- **Zero Internet:** Complete PWA cache with 17 offline protocols, local keyword classifier, and native dialer.
- **Zero API Keys Configured:** Clean startup with "Key not set" UI notices; OpenStreetMap hospital lookup and local triage fully active.
- **GPS Denied:** Quick-tap city presets (Bengaluru, Mysuru, Mumbai, Delhi, Chennai, Hyderabad) + manual area search.
- **High Ambient Noise:** Single-tap visual emergency cards and high-contrast text input.
- **Unintelligible Speech:** Routes to Unclear Emergency protocol with structured clarifying triage questions.
- **Pocket-Dialing Protection:** Mandatory confirmation modal prevents accidental calls to 112/108.

### Slide 11: Go-to-Market (GTM) Strategy — 4-Phase National Rollout
- **Phase 1 (Months 1–6):** Pilot across Bengaluru–Mysuru highway transit corridors with Bangalore Traffic Police and highway toll QR codes.
- **Phase 2 (Months 7–12):** B2G integration with state 108 ambulance dispatch centers (automated SMS link dispatch while ambulances transit).
- **Phase 3 (Months 13–24):** Enterprise gig economy partnerships (Zomato, Swiggy, Uber, Ola) onboarding 2M+ delivery drivers as trained first responders.
- **Phase 4 (Months 25–36):** National Health Stack (ABHA) integration and offline kits for 1M+ rural ASHA community health workers.

### Slide 12: Ecosystem Integration & Good Samaritan Legal Protection
- **Good Samaritan Law (Section 134A Motor Vehicles Act):** In-app education affirming that bystanders assisting victims are legally immune from civil or criminal liability.
- **No Identity Tracking:** Citizens can render first aid anonymously without police harassment or hospital deposit demands.
- **EMS Symbiosis:** Acts as a pre-arrival bridge that stabilizes patients during the 15–30 minute ambulance transit window.

### Slide 13: Business Model & Financial Sustainability
- **100% Free Public Citizen Triage:** Universal free access with zero ads or paywalls for emergency protocols.
- **B2G Revenue:** Software licensing to state 108/112 command centers and real-time trauma incident heatmaps for disaster authorities.
- **B2B Enterprise Subscriptions:** Workplace safety compliance licenses for manufacturing plants and gig delivery platforms.
- **Near-Zero Marginal Cost:** Client-side compute ensures cloud costs remain under $150/month per 1M emergency incidents (< ₹0.02 per intervention).

### Slide 14: Future Roadmap — Autonomous Indic Edge AI & Live Telemetry
- **Q1–Q2 2027:** On-device Indic speech recognition (Indic-Whisper via WebAssembly/WebGPU) for 100% offline natural voice input.
- **Q3–Q4 2027:** Real-time audible CPR metronome (100–120 BPM) with computer-vision chest compression depth guidance.
- **2028 Horizon:** Live hospital ICU bed/trauma telemetry via ABDM and drone-delivered AED / first-aid kit dispatch coordination.

### Slide 15: Conclusion & Hackathon Submission Readiness
- **100% Compliant Deliverables:** Public GitHub repo, 150-second video demo with voiceover script, and complete idea pitch deck PDF.
- **Single-Command Docker Run:** Evaluators can run `docker compose up --build` with zero `.env` files or API keys required.
- **Final Mission:** Transforming every smartphone in India into a calm, bilingual, lifesaving paramedic companion.
