import os
import re
import shutil
import subprocess

HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>PranaVoice — 29-Page Idea Pitch Deck</title>
<style>
  @page {
    size: 297mm 210mm;
    margin: 0;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  body {
    font-family: 'Noto Sans', 'Liberation Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: #0f172a;
    color: #0f172a;
    font-size: 11.5pt;
    line-height: 1.4;
  }

  .slide {
    width: 297mm;
    height: 210mm;
    break-after: page;
    page-break-after: always;
    break-inside: avoid;
    page-break-inside: avoid;
    position: relative;
    padding: 13mm 18mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    background: #ffffff;
  }

  .slide:last-child {
    break-after: auto;
    page-break-after: auto;
  }

  .slide.cover {
    background: linear-gradient(135deg, #0b1329 0%, #0f172a 60%, #1e1b4b 100%);
    color: #f8fafc;
  }

  .slide.closing {
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #134e4a 100%);
    color: #f8fafc;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 2px solid #e2e8f0;
    padding-bottom: 3mm;
    margin-bottom: 3.5mm;
  }
  .slide.cover .header, .slide.closing .header {
    border-bottom: 2px solid rgba(255, 255, 255, 0.16);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 3mm;
    font-size: 12pt;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: #0f172a;
  }
  .slide.cover .brand, .slide.closing .brand { color: #ffffff; }

  .brand-badge {
    background: #dc2626;
    color: #ffffff;
    font-size: 8.5pt;
    font-weight: 800;
    padding: 1.2mm 3.2mm;
    border-radius: 3mm;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  .category-tag {
    font-size: 8.5pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 1.2mm 3.5mm;
    border-radius: 3mm;
    background: #f1f5f9;
    color: #475569;
    border: 1px solid #cbd5e1;
  }
  .slide.cover .category-tag, .slide.closing .category-tag {
    background: rgba(255, 255, 255, 0.1);
    color: #cbd5e1;
    border-color: rgba(255, 255, 255, 0.22);
  }

  h1.slide-title {
    font-size: 21pt;
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.025em;
    color: #0f172a;
    margin-bottom: 1.5mm;
  }
  .slide.cover h1.slide-title {
    font-size: 31pt;
    color: #ffffff;
    line-height: 1.1;
    margin-bottom: 3.5mm;
  }
  .slide.closing h1.slide-title {
    font-size: 26pt;
    color: #ffffff;
  }

  p.slide-subtitle {
    font-size: 11.5pt;
    color: #475569;
    line-height: 1.35;
    margin-bottom: 3.5mm;
  }
  .slide.cover p.slide-subtitle, .slide.closing p.slide-subtitle {
    color: #cbd5e1;
  }

  .content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5mm;
  }
  .grid-3 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 4.5mm;
  }
  .grid-4 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: 4mm;
  }

  .card {
    background: #f8fafc;
    border: 1.5px solid #e2e8f0;
    border-radius: 3.5mm;
    padding: 4mm 4.5mm;
    display: flex;
    flex-direction: column;
    gap: 1.6mm;
  }
  .card.highlight {
    background: #f0fdfa;
    border-color: #99f6e4;
  }
  .card.accent {
    background: #fef2f2;
    border-color: #fecaca;
  }
  .card.warn {
    background: #fffbeb;
    border-color: #fde68a;
  }
  .slide.cover .card, .slide.closing .card {
    background: rgba(30, 41, 59, 0.78);
    border-color: rgba(255, 255, 255, 0.16);
    color: #f8fafc;
  }

  .card-kicker {
    font-size: 8pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #0f766e;
  }
  .card.accent .card-kicker { color: #b91c1c; }
  .card.warn .card-kicker { color: #b45309; }
  .slide.cover .card-kicker, .slide.closing .card-kicker { color: #2dd4bf; }

  .card h3 {
    font-size: 12pt;
    font-weight: 800;
    color: #0f172a;
    line-height: 1.22;
  }
  .slide.cover .card h3, .slide.closing .card h3 { color: #ffffff; }

  .card p, .card li {
    font-size: 9.8pt;
    color: #334155;
    line-height: 1.38;
  }
  .slide.cover .card p, .slide.closing .card p { color: #cbd5e1; }

  ul.bullets {
    list-style: none;
    padding: 0;
  }
  ul.bullets li {
    position: relative;
    padding-left: 4.5mm;
    margin-bottom: 1.6mm;
    font-size: 9.8pt;
    color: #334155;
    line-height: 1.38;
  }
  ul.bullets li::before {
    content: "■";
    position: absolute;
    left: 0;
    color: #0f766e;
    font-size: 7pt;
    top: 0.6mm;
  }
  .card.accent ul.bullets li::before { color: #dc2626; }
  .card.warn ul.bullets li::before { color: #d97706; }
  .slide.cover ul.bullets li::before, .slide.closing ul.bullets li::before { color: #2dd4bf; }
  .slide.cover ul.bullets li, .slide.closing ul.bullets li { color: #cbd5e1; }

  table.deck-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 9pt;
    line-height: 1.32;
  }
  table.deck-table th {
    background: #0f172a;
    color: #ffffff;
    font-weight: 700;
    text-align: left;
    padding: 2.2mm 3mm;
    border: 1px solid #0f172a;
  }
  table.deck-table td {
    padding: 2.2mm 3mm;
    border: 1px solid #cbd5e1;
    color: #1e293b;
    vertical-align: top;
  }
  table.deck-table tr:nth-child(even) td {
    background: #f8fafc;
  }

  code {
    font-family: 'JetBrains Mono', 'DejaVu Sans Mono', ui-monospace, monospace;
    font-size: 8.5pt;
    background: rgba(15, 23, 42, 0.06);
    padding: 0.3mm 1.2mm;
    border-radius: 1mm;
  }
  .slide.closing code, .slide.cover code {
    background: rgba(255, 255, 255, 0.14);
    color: #99f6e4;
  }

  .metric-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 3.5mm;
    border-radius: 3mm;
    background: #f1f5f9;
    border: 1px solid #cbd5e1;
  }
  .metric-val {
    font-size: 21pt;
    font-weight: 800;
    color: #0f766e;
    line-height: 1.1;
  }
  .metric-val.red { color: #dc2626; }
  .metric-label {
    font-size: 8pt;
    font-weight: 700;
    text-transform: uppercase;
    color: #64748b;
    margin-top: 1mm;
  }

  .flow-row {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 3mm;
    margin-top: 3mm;
  }
  .flow-step {
    background: #f8fafc;
    border: 1.5px solid #99f6e4;
    border-radius: 3mm;
    padding: 3.5mm;
  }
  .flow-num {
    font-size: 8pt;
    font-weight: 800;
    color: #0f766e;
    text-transform: uppercase;
    margin-bottom: 1mm;
  }

  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1.5px solid #e2e8f0;
    padding-top: 2.5mm;
    font-size: 8.5pt;
    color: #64748b;
    font-weight: 600;
  }
  .slide.cover .footer, .slide.closing .footer {
    border-top-color: rgba(255, 255, 255, 0.16);
    color: #94a3b8;
  }
</style>
</head>
<body>

<!-- SLIDE 1: COVER -->
<div class="slide cover">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Round 2 Idea Deck</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Healthcare &amp; Assistive AI · India</span>
  </div>
  <div class="content">
    <span class="card-kicker" style="font-size: 11pt; margin-bottom: 2mm;">Emergency First-Aid Innovation for India’s Golden Hour</span>
    <h1 class="slide-title">PranaVoice — Voice-First Multilingual Emergency Companion</h1>
    <p class="slide-subtitle" style="font-size: 13.5pt; max-width: 245mm;">
      Empowering panic-stricken bystanders across India with instantaneous, hands-free medical triage in English, Kannada, and Hindi during the Golden Hour—engineered with deterministic safety guardrails, offline PWA resilience, OpenStreetMap fallbacks, and zero-key Docker deployment.
    </p>
    <div class="grid-4" style="margin-top: 4mm;">
      <div class="card">
        <span class="card-kicker">1. Voice-First Access</span>
        <h3>Zero-Login Wall</h3>
        <p>Opens directly to a large voice trigger, text search, and 10 visual emergency cards with zero authentication friction.</p>
      </div>
      <div class="card">
        <span class="card-kicker">2. Clinical Safety</span>
        <h3>Classification-Only AI</h3>
        <p>Gemini maps speech strictly to audited protocol IDs and negation signals—never inventing dosages or medical advice.</p>
      </div>
      <div class="card">
        <span class="card-kicker">3. Indic Vernaculars</span>
        <h3>Non-Substitution Audio</h3>
        <p>Native English, Kannada, and Hindi text and voice coaching with transparent alerts when local TTS packs are absent.</p>
      </div>
      <div class="card">
        <span class="card-kicker">4. Zero-Key Resilience</span>
        <h3>Offline PWA &amp; Docker</h3>
        <p>All 16+ emergency guides, 110 BPM CPR coach, 20-min burn timer, and 6-city hospital fallbacks work offline.</p>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Pitch Deck · Comprehensive 29-Page Submission</span>
    <span>Page 1 of 29</span>
  </div>
</div>

<!-- SLIDE 2: EXECUTIVE SUMMARY -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Executive Summary</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 1 · Problem &amp; Opportunity</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Closing India’s Pre-Hospital Golden Hour Gap</h1>
    <p class="slide-subtitle">
      In cardiac arrest, severe hemorrhage, and choking, irreversible brain injury begins within 4–6 minutes. Before an ambulance clears traffic, bystanders are the decisive first responders.
    </p>
    <div class="grid-4" style="margin-bottom: 4mm;">
      <div class="metric-box">
        <span class="metric-val red">15–45 min</span>
        <span class="metric-label">Avg. Ambulance Arrival ETA</span>
      </div>
      <div class="metric-box">
        <span class="metric-val red">150,000+</span>
        <span class="metric-label">Annual Road Fatalities</span>
      </div>
      <div class="metric-box">
        <span class="metric-val">7–10%</span>
        <span class="metric-label">Survival Drop Per Minute</span>
      </div>
      <div class="metric-box">
        <span class="metric-val">80%+</span>
        <span class="metric-label">Preventable Pre-Hospital Loss</span>
      </div>
    </div>
    <div class="grid-2">
      <div class="card accent">
        <span class="card-kicker">The Pre-Hospital Problem</span>
        <h3>Why Bystanders Freeze or Cause Harm</h3>
        <ul class="bullets">
          <li><strong>EMS Gridlock:</strong> Dense urban traffic and highway bottlenecks routinely delay 108/112 ambulances well past the 8–10 minute Golden Hour.</li>
          <li><strong>Panic &amp; Harmful Myths:</strong> Untrained witnesses apply toothpaste to burns, pour water into unconscious throats, or leave bleeding limbs unpressured.</li>
          <li><strong>English &amp; Login Barriers:</strong> 90%+ of digital first-aid resources force English reading, complex forms, or OTP logins during active emergencies.</li>
        </ul>
      </div>
      <div class="card highlight">
        <span class="card-kicker">The PranaVoice Solution</span>
        <h3>Deterministic, Vernacular Voice Guidance</h3>
        <ul class="bullets">
          <li><strong>Instant Spoken Triage:</strong> Bystanders speak naturally in Kannada, Hindi, or English (or tap a card) to reach verified life-saving instructions in under 3 seconds.</li>
          <li><strong>Audited Action Steps:</strong> Calm voice coaching, exact hand placement, animated 100–120 BPM CPR video coach, burn timer, and "What NOT to Do" warnings.</li>
          <li><strong>Connected Lifelines:</strong> Confirmation-gated 112/108 dialing, Google Places + OpenStreetMap hospital routing, and verified responder dispatch.</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 1: Problem &amp; Solution</span>
    <span>Page 2 of 29</span>
  </div>
</div>

<!-- SLIDE 3: PROBLEM DEEP DIVE PART 1 -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Problem Analysis</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 1 · Physical &amp; Cognitive Barriers</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Why Pre-Hospital Care Fails at the Accident Scene</h1>
    <p class="slide-subtitle">
      Medical protocols already exist inside textbooks—the failure is real-time delivery under adrenaline, traffic delay, and vernacular illiteracy.
    </p>
    <div class="grid-2">
      <div class="card accent">
        <span class="card-kicker">Barrier 1 · Ambulance Delay Physics</span>
        <h3>Traffic Congestion &amp; Rural Distance</h3>
        <ul class="bullets">
          <li>In Bengaluru, Mumbai, and Delhi peak hours, ambulance transit stretches to 25–45 minutes for trauma within 5 km.</li>
          <li>Along National Highways and Tier-3 districts, nearest trauma centers sit 30–60 km away without pre-arrival stabilization.</li>
          <li>Every minute without CPR or hemorrhage compression cuts survival odds exponentially.</li>
        </ul>
      </div>
      <div class="card accent">
        <span class="card-kicker">Barrier 2 · Cognitive Overload &amp; Panic</span>
        <h3>Bystanders Cannot Parse Dense Text</h3>
        <ul class="bullets">
          <li>Witnessing heavy bleeding or seizures triggers acute stress response and tunnel vision, making small multi-page manuals unreadable.</li>
          <li>Both hands are often occupied pressing a wound or positioning a victim, making hands-free audio pacing essential.</li>
          <li>Calm, paced voice commands reduce panic and drive immediate correct physical action.</li>
        </ul>
      </div>
      <div class="card accent">
        <span class="card-kicker">Barrier 3 · Harmful Traditional Myths</span>
        <h3>Well-Intended Errors Turn Injuries Fatal</h3>
        <ul class="bullets">
          <li>Giving water to an unconscious or choking patient triggers fatal aspiration pneumonia or airway blockage.</li>
          <li>Shaking or restraining seizure victims, placing spoons in mouths, or applying ice/oil/toothpaste to burns worsens tissue damage.</li>
          <li>Moving suspected spinal crash victims without stabilization causes irreversible paralysis.</li>
        </ul>
      </div>
      <div class="card accent">
        <span class="card-kicker">Barrier 4 · Bystander Legal Hesitation</span>
        <h3>Fear of Police &amp; Hospital Liability</h3>
        <ul class="bullets">
          <li>Despite India’s 2016 Supreme Court Good Samaritan guidelines, witnesses still hesitate due to fear of interrogation or admission deposits.</li>
          <li>Clear reassurance of legal protection alongside anonymous, login-free guidance dramatically increases willingness to intervene.</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 1: Problem Deep Dive</span>
    <span>Page 3 of 29</span>
  </div>
</div>

<!-- SLIDE 4: PROBLEM DEEP DIVE PART 2 -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Problem Analysis</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 1 · Digital &amp; AI Gaps</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Why Existing Apps &amp; Generic AI Chatbots Fail</h1>
    <p class="slide-subtitle">
      Existing digital tools fail either because they demand connectivity and sign-in, exclude vernacular speakers, or risk clinical hallucinations.
    </p>
    <div class="grid-2">
      <div class="card">
        <span class="card-kicker">Failure 1 · Linguistic Exclusion</span>
        <h3>English-Only Interfaces Leave 1.2B Citizens Behind</h3>
        <ul class="bullets">
          <li>Commercial first-aid portals use Western terminology ("anaphylaxis", "recovery position", "abdominal thrusts") unreadable to regional commuters.</li>
          <li>Even translated apps frequently fall back silently to English voice prompts when regional speech packs are missing, confusing users mid-crisis.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Failure 2 · Login Walls &amp; Network Fragility</span>
        <h3>Cloud-Only Tools Break in Dead Zones</h3>
        <ul class="bullets">
          <li>Apps gating access behind OTP SMS logins waste 60–120 crucial seconds or fail when SIM reception is weak.</li>
          <li>Highway tunnels, basement parking, and disaster congestion drop cellular data right when guidance is needed most.</li>
        </ul>
      </div>
      <div class="card warn">
        <span class="card-kicker">Failure 3 · Unconstrained Generative AI</span>
        <h3>Freeform LLM Responses Are Clinically Unsafe</h3>
        <ul class="bullets">
          <li>Open-ended chatbots can hallucinate medication dosages, suggest unverified home remedies, or omit lethal contraindications.</li>
          <li>Inconsistent wording across retries makes clinical audit and medical board sign-off impossible.</li>
        </ul>
      </div>
      <div class="card warn">
        <span class="card-kicker">Failure 4 · Keyword Classifier False Positives</span>
        <h3>Negated Symptoms Misroute Critical Care</h3>
        <ul class="bullets">
          <li>Naive keyword matching hears "patient is <em>not bleeding</em>, has chest pain" and triggers Severe Bleeding instead of Heart Attack.</li>
          <li>Wrong protocol routing wastes Golden Hour minutes and instructs irrelevant actions.</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 1: Technical Problem Framing</span>
    <span>Page 4 of 29</span>
  </div>
</div>

<!-- SLIDE 5: THE SOLUTION END-TO-END FLOW -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">The Solution</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 1 · Product Architecture</span>
  </div>
  <div class="content">
    <h1 class="slide-title">PranaVoice End-to-End Golden Hour Response Flow</h1>
    <p class="slide-subtitle">
      Five deterministic stages moving a panicked witness from spoken symptom description to calm, structured intervention and hospital transfer.
    </p>
    <div class="flow-row">
      <div class="flow-step">
        <div class="flow-num">Step 1 · Capture</div>
        <h3 style="font-size: 11pt; margin-bottom: 1.5mm;">Speak or Tap</h3>
        <p style="font-size: 9.2pt;">Zero-login home opens straight to large microphone button, text fallback, and 10 visual quick cards in EN/KN/HI.</p>
      </div>
      <div class="flow-step">
        <div class="flow-num">Step 2 · Classify</div>
        <h3 style="font-size: 11pt; margin-bottom: 1.5mm;">Hybrid Triage</h3>
        <p style="font-size: 9.2pt;">Negation rules + Gemini intent schema (or 2ms offline keyword rules) map input strictly to an approved protocol ID.</p>
      </div>
      <div class="flow-step">
        <div class="flow-num">Step 3 · Branch</div>
        <h3 style="font-size: 11pt; margin-bottom: 1.5mm;">Safety Checks</h3>
        <p style="font-size: 9.2pt;">Prompts breathing/consciousness/age checks; switches dynamically (e.g., Not Breathing immediately routes to CPR).</p>
      </div>
      <div class="flow-step">
        <div class="flow-num">Step 4 · Coach</div>
        <h3 style="font-size: 11pt; margin-bottom: 1.5mm;">Voice &amp; Timers</h3>
        <p style="font-size: 9.2pt;">Reads steps calmly with Repeat/Slower voice commands, animated 100–120 BPM CPR coach, 20-min burn timer, and What NOT to Do alerts.</p>
      </div>
      <div class="flow-step">
        <div class="flow-num">Step 5 · Transfer</div>
        <h3 style="font-size: 11pt; margin-bottom: 1.5mm;">EMS &amp; Hospitals</h3>
        <p style="font-size: 9.2pt;">Confirmation-gated 112/108 dialing, OpenStreetMap/Places hospital routing, offline 6-city trauma directory, and responder alert.</p>
      </div>
    </div>
    <div class="grid-3" style="margin-top: 5mm;">
      <div class="card highlight">
        <span class="card-kicker">Zero Login Barrier</span>
        <h3>Ready in &lt; 3 Seconds</h3>
        <p>First-aid triage, voice commands, hospital lookup, and local emergency contacts require zero sign-in or user profile setup.</p>
      </div>
      <div class="card highlight">
        <span class="card-kicker">Hands-Free Voice Control</span>
        <h3>Spoken Navigation</h3>
        <p>Bystanders control playback hands-free via "Repeat", "Speak More Slowly", "Next Step", "Previous Step", "Call Ambulance", and "Find Hospital".</p>
      </div>
      <div class="card highlight">
        <span class="card-kicker">Interactive Visual Tools</span>
        <h3>Real-Time Pacing</h3>
        <p>Built-in animated CPR compression visual coach (100–120 BPM), 20-minute burn cooling countdown timer, and age-group toggles (Adult/Child/Infant).</p>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 1: Solution Architecture</span>
    <span>Page 5 of 29</span>
  </div>
</div>

<!-- SLIDE 6: SAFETY-FIRST AI & NEGATION GUARDRAILS -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Safety Engineering</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 1 · Zero-Hallucination Design</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Safety-First Hybrid AI: Classification Only &amp; Negation Rules</h1>
    <p class="slide-subtitle">
      PranaVoice harnesses LLM natural language understanding for messy vernacular speech while strictly prohibiting AI-generated medical advice.
    </p>
    <div class="grid-2">
      <div class="card highlight">
        <span class="card-kicker">Guardrail 1 · Schema-Constrained NLU</span>
        <h3>Gemini Classifies Only—Never Writes Steps</h3>
        <ul class="bullets">
          <li><code>POST /api/ai/classify</code> invokes <code>@google/genai</code> (<code>gemini-4-hydrogen</code>) with strict JSON schema validation.</li>
          <li>Output is restricted strictly to: <code>protocolId</code> (one of 17 approved IDs), triage flags (<code>isConscious</code>, <code>isBreathingNormally</code>, <code>hasSevereBleeding</code>, <code>patientAgeGroup</code>), and confidence score.</li>
          <li>All displayed and spoken treatment instructions are fetched exclusively from static, clinically structured local files (<code>src/data/protocols*.ts</code>).</li>
        </ul>
      </div>
      <div class="card highlight">
        <span class="card-kicker">Guardrail 2 · Regex Negation Pre-Sanitizer</span>
        <h3>Negation-Safe Symptom Routing</h3>
        <ul class="bullets">
          <li>Strips negated phrases ("not bleeding", "no bleeding", "rakta illa", "khoon nahi") before keyword scoring runs.</li>
          <li>Example verified in unit tests: <em>"Patient is not bleeding, has severe chest pain and sweating"</em> skips Severe Bleeding and accurately routes to <strong>Heart Attack</strong>.</li>
          <li>Unknown or non-medical phrases (e.g., celebrity names or gibberish) cleanly route to <code>unclear_emergency</code> with safe clarification prompts.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Guardrail 3 · Dynamic Clinical Branching</span>
        <h3>Condition-Aware Escalation</h3>
        <ul class="bullets">
          <li>Unconscious protocol explicitly verifies normal breathing; answering "No" automatically branches into <strong>Cardiac Arrest &amp; CPR</strong>.</li>
          <li>Age group switches ("Adult", "Child", "Infant") adapt compression ratios, choking thrusts, and rescue-breath guidance immediately.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Guardrail 4 · Honest Governance &amp; Disclaimers</span>
        <h3>Transparent Clinical Status</h3>
        <ul class="bullets">
          <li>Every protocol tracks <code>clinicalReviewStatus</code> (honestly flagged <code>requires_clinical_review</code> until certified by medical faculty).</li>
          <li>Persistent emergency medical disclaimer reminds users PranaVoice is first-aid guidance, not a medical diagnosis, alongside 112/108 buttons.</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 1: Clinical Safety Architecture</span>
    <span>Page 6 of 29</span>
  </div>
</div>

<!-- SLIDE 7: 16+ STRUCTURED PROTOCOLS CATALOG -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Clinical Catalog</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 1 · Structured Protocols</span>
  </div>
  <div class="content">
    <h1 class="slide-title">16 Life-Safety Protocols + General Escalation Engine</h1>
    <p class="slide-subtitle">
      Every protocol includes calm spoken text, exact numbered actions, precautions, age adaptations, and bold "What NOT to Do" warnings across EN, KN, and HI.
    </p>
    <table class="deck-table">
      <thead>
        <tr>
          <th style="width: 24%;">Category Group</th>
          <th style="width: 38%;">Covered Emergency Protocols</th>
          <th style="width: 38%;">Key Interactive Aid &amp; "What NOT to Do" Highlight</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Cardiac &amp; Airway</strong></td>
          <td>Cardiac Arrest &amp; CPR (Adult/Child/Infant), Heart Attack, Adult Choking, Child &amp; Infant Choking, Breathing Difficulties</td>
          <td>Animated 100–120 BPM CPR visual coach + dynamic breathing check. Warns against giving food/water or blind finger sweeps.</td>
        </tr>
        <tr>
          <td><strong>Trauma &amp; Hemorrhage</strong></td>
          <td>Severe Bleeding, Road Accidents, Suspected Spinal Injuries, Fractures &amp; Dislocations</td>
          <td>Direct firm pressure coaching + scene traffic safety. Warns against moving spinal victims or applying unverified tight tourniquets.</td>
        </tr>
        <tr>
          <td><strong>Neurological &amp; Consciousness</strong></td>
          <td>Unconscious (Breathing), Stroke (FAST check), Seizures / Fits</td>
          <td>Recovery position placement + seizure timing alert. Warns against placing objects/spoons in mouth or restraining convulsions.</td>
        </tr>
        <tr>
          <td><strong>Environmental &amp; Toxicology</strong></td>
          <td>Burns &amp; Scalds, Snakebite, Poisoning, Severe Allergic Reactions (Anaphylaxis)</td>
          <td>Interactive 20-minute cool running water burn timer. Warns against toothpaste/oil on burns, cutting snakebites, or inducing vomiting.</td>
        </tr>
        <tr>
          <td><strong>Clarification Fallback</strong></td>
          <td>Unclear Emergency / Non-Medical Query Escalation</td>
          <td>Gracefully handles panic fragments or unrelated voice queries with 3 calm yes/no triage checks (Conscious? Breathing? Bleeding?).</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 1: Protocol Coverage</span>
    <span>Page 7 of 29</span>
  </div>
</div>

<!-- SLIDE 8: MULTILINGUAL & NON-SUBSTITUTION ARCHITECTURE -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Multilingual Core</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 1 · Vernacular Parity</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Trilingual Parity &amp; Strict Non-Substitution Guarantee</h1>
    <p class="slide-subtitle">
      Designed from first principles for English, Kannada (ಕನ್ನಡ), and Hindi (हिन्दी), with zero silent fallback to English audio.
    </p>
    <div class="grid-3">
      <div class="card">
        <span class="card-kicker">English · en-IN</span>
        <h3>Pan-India Urban Standard</h3>
        <ul class="bullets">
          <li>Supports Indian-English trauma idioms ("bike crash", "fits", "breathlessness", "heavy bleeding").</li>
          <li>Calm pacing controls: standard <code>0.92x</code> speed and slow clarity <code>0.75x</code> mode.</li>
          <li>Offline Web Speech synthesis + cached IndexedDB audio replay.</li>
        </ul>
      </div>
      <div class="card highlight">
        <span class="card-kicker">Kannada · kn-IN (ಕನ್ನಡ)</span>
        <h3>Full Native Script &amp; Kanglish</h3>
        <ul class="bullets">
          <li>100% of protocol headings, warnings, buttons, and spoken scripts authored in natural Kannada.</li>
          <li>Understands spoken Kannada and Romanized Kanglish ("rakta", "benki", "usiru", "edenoovu").</li>
          <li>Server-side Gemini TTS (<code>gemini-3.8-flash-lite-tts</code>) caches natural Kannada audio locally for repeat/offline use.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Hindi · hi-IN (हिन्दी)</span>
        <h3>Broadest National Reach</h3>
        <ul class="bullets">
          <li>Full Devanagari localization across triage cards, hospital finder, and responder alerts.</li>
          <li>Matches Hindi &amp; Hinglish emergency speech ("khoon beh raha", "saans nahi aa rahi", "jal gaya").</li>
          <li>Phonetic hospital address clarity for urban and highway responders.</li>
        </ul>
      </div>
    </div>
    <div class="card warn" style="margin-top: 4mm;">
      <span class="card-kicker">Critical Safety Invariant · Non-Substitution Rule</span>
      <h3>Never Silently Substitute English Audio for Indic Languages</h3>
      <p>If a smartphone is offline and lacks local Kannada or Hindi speech synthesis voices, PranaVoice refuses to play English audio over Kannada/Hindi UI. Instead, it displays a localized warning banner keeping the native script intact so bystanders are never confused by mismatched audio.</p>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 1: Multilingual Design</span>
    <span>Page 8 of 29</span>
  </div>
</div>

<!-- SLIDE 9: ADDRESSABLE MARKET OVERVIEW (TAM / SAM / SOM) -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Addressable Market</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 2 · Market Sizing</span>
  </div>
  <div class="content">
    <h1 class="slide-title">India Addressable Market Sizing: TAM, SAM &amp; SOM</h1>
    <p class="slide-subtitle">
      Massive pre-hospital protection demand fueled by 750M+ smartphones, 200M+ registered vehicles, and vernacular digital adoption.
    </p>
    <div class="grid-3" style="margin-bottom: 4.5mm;">
      <div class="metric-box">
        <span class="metric-val">1.42 Billion</span>
        <span class="metric-label">TAM · Total Indian Citizens</span>
      </div>
      <div class="metric-box">
        <span class="metric-val">350 Million</span>
        <span class="metric-label">SAM · Vernacular Commuters &amp; Caregivers</span>
      </div>
      <div class="metric-box">
        <span class="metric-val">15 Million</span>
        <span class="metric-label">SOM · 36-Month Target Active Users</span>
      </div>
    </div>
    <div class="grid-3">
      <div class="card">
        <span class="card-kicker">TAM · Total Addressable Market</span>
        <h3>1.42B Citizens (₹4,200 Cr Ecosystem Value)</h3>
        <ul class="bullets">
          <li>All Indian residents exposed to domestic, cardiac, burn, snakebite, or traffic trauma.</li>
          <li>750M+ smartphone subscribers and 350M+ daily road commuters across highways and metros.</li>
          <li>Over 30M annual emergency EMS calls and trauma admissions nationwide.</li>
        </ul>
      </div>
      <div class="card highlight">
        <span class="card-kicker">SAM · Serviceable Available Market</span>
        <h3>350M Vernacular Mobile Users (₹1,150 Cr)</h3>
        <ul class="bullets">
          <li>Smartphone owners in Tier 1, 2, and 3 cities speaking English, Hindi, or regional Indic languages.</li>
          <li>Includes daily two-wheeler/car commuters, gig drivers, parents, elder caregivers, and ASHA workers.</li>
          <li>Browser PWA footprint removes Play Store download friction on budget Android handsets.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">SOM · Serviceable Obtainable Market</span>
        <h3>15M Active Users in 3 Years (₹85–120 Cr ARR)</h3>
        <ul class="bullets">
          <li>4.3% penetration of SAM via State 108 EMS SMS dispatch links, highway toll QR codes, and delivery/cab fleet mandates.</li>
          <li>Initial focus on Karnataka (Bengaluru/Mysuru) and top 6 metro emergency corridors before pan-India expansion.</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 2: Addressable Market</span>
    <span>Page 9 of 29</span>
  </div>
</div>

<!-- SLIDE 10: MARKET VALUATION & UNIT IMPACT -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Market Economics</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 2 · Demand Drivers &amp; Sizing</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Bottom-Up Commercial &amp; Public Health Market Valuation</h1>
    <p class="slide-subtitle">
      Quantifying addressable B2G, B2B fleet, and healthcare provider spend across India’s emergency response ecosystem.
    </p>
    <table class="deck-table">
      <thead>
        <tr>
          <th style="width: 24%;">Customer Segment</th>
          <th style="width: 22%;">Addressable Base (India)</th>
          <th style="width: 24%;">Annual Contract / Unit Value</th>
          <th style="width: 30%;">Serviceable Market Potential (SAM)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>State 108 / 112 EMS Authorities (B2G)</strong></td>
          <td>28 States + 8 Union Territories (~18,000 ambulances)</td>
          <td>₹1.2 Cr – ₹2.5 Cr per state command integration &amp; SMS pre-arrival license</td>
          <td><strong>₹45–70 Cr / year</strong> across public EMS command centers</td>
        </tr>
        <tr>
          <td><strong>Gig Delivery &amp; Mobility Fleets (B2B)</strong></td>
          <td>5.5M+ active delivery riders &amp; commercial cab drivers</td>
          <td>₹120 – ₹240 per active rider / year (EHS safety &amp; responder training)</td>
          <td><strong>₹80–130 Cr / year</strong> in commercial mobility safety</td>
        </tr>
        <tr>
          <td><strong>Industrial &amp; Construction EHS (B2B)</strong></td>
          <td>250,000+ factories, warehouses &amp; logistics hubs</td>
          <td>₹25,000 – ₹1.5 Lakh per facility / year (localized emergency kiosks)</td>
          <td><strong>₹600+ Cr / year</strong> mandatory workplace compliance market</td>
        </tr>
        <tr>
          <td><strong>Private Hospital Networks</strong></td>
          <td>4,000+ NABH/trauma-capable private hospitals</td>
          <td>₹1.8 Lakh – ₹4.0 Lakh per hospital group / year (verified ER routing)</td>
          <td><strong>₹120+ Cr / year</strong> verified emergency directory &amp; telemetry</td>
        </tr>
      </tbody>
    </table>
    <div class="grid-2" style="margin-top: 4mm;">
      <div class="card highlight">
        <span class="card-kicker">Macro Tailwinds</span>
        <h3>Digital Public Infrastructure Alignment</h3>
        <p>Rapid adoption of 112 ERSS unified emergency dialing, Ayushman Bharat Digital Mission (ABDM), and corporate ESG road-safety mandates accelerate institutional procurement.</p>
      </div>
      <div class="card">
        <span class="card-kicker">Public Health ROI</span>
        <h3>Socio-Economic Burden Reduction</h3>
        <p>Road trauma costs India ~3% of GDP annually. Cutting bystander response time by 5 minutes meaningfully lowers ICU hospitalization duration and long-term disability.</p>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 2: Market Economics</span>
    <span>Page 10 of 29</span>
  </div>
</div>

<!-- SLIDE 11: TARGET PERSONAS & USE CASES -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Target Personas</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 2 · User Segments</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Four High-Frequency User Personas in India</h1>
    <p class="slide-subtitle">
      Every interface decision—zero login, large voice mic, visual quick cards, and vernacular audio—maps directly to real bystander contexts.
    </p>
    <div class="grid-2">
      <div class="card">
        <span class="card-kicker">Persona 1 · Highway &amp; Metro Commuters</span>
        <h3>Two-Wheeler &amp; Car Witnesses (180M+)</h3>
        <ul class="bullets">
          <li><strong>Context:</strong> First on scene at road collisions, fractures, or heavy bleeding in highway blind spots.</li>
          <li><strong>Need:</strong> Immediate bleeding pressure instructions, spinal immobilization warnings, and 1033/112 dialing + nearest trauma hospital pin.</li>
        </ul>
      </div>
      <div class="card highlight">
        <span class="card-kicker">Persona 2 · Homemakers &amp; Caregivers</span>
        <h3>Vernacular Family Protectors (120M+)</h3>
        <ul class="bullets">
          <li><strong>Context:</strong> Kitchen scalds/burns, toddler choking, elderly cardiac chest pain, or diabetic/seizure episodes at home.</li>
          <li><strong>Need:</strong> Natural Kannada/Hindi voice guidance, 20-minute burn cooling timer, and infant vs. adult choking distinction.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Persona 3 · Gig-Economy Drivers</span>
        <h3>Mobile First Responders (5.5M+)</h3>
        <ul class="bullets">
          <li><strong>Context:</strong> Delivery riders (Swiggy, Zomato, Blinkit) and cab drivers continuously covering urban streets.</li>
          <li><strong>Need:</strong> One-tap browser PWA shortcut requiring negligible phone storage, offline survival, and Good Samaritan reassurance.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Persona 4 · Community Health &amp; Cadets</span>
        <h3>ASHA Workers, NSS/NCC &amp; Volunteers (3M+)</h3>
        <ul class="bullets">
          <li><strong>Context:</strong> Semi-urban and rural health responders dealing with snakebites, poisoning, or heat/breathing distress.</li>
          <li><strong>Need:</strong> Structured checklists offline plus Verified Responder credentialing portal for coordinated care.</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 2: Target User Personas</span>
    <span>Page 11 of 29</span>
  </div>
</div>

<!-- SLIDE 12: COMPETITIVE LANDSCAPE -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Competitive Landscape</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 2 · Market Differentiation</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Competitive Differentiation Across Emergency Alternatives</h1>
    <p class="slide-subtitle">
      PranaVoice bridges the critical gap between passive reading manuals, dial-only emergency apps, and hallucination-prone AI chatbots.
    </p>
    <table class="deck-table">
      <thead>
        <tr>
          <th style="width: 24%;">Capability Dimension</th>
          <th style="width: 20%;">PranaVoice</th>
          <th style="width: 19%;">Generic AI Chatbots</th>
          <th style="width: 19%;">Static First-Aid Apps</th>
          <th style="width: 18%;">112 / Dialer Apps</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Zero Login / Instant Access</strong></td>
          <td><strong>Yes (0 seconds)</strong></td>
          <td>Often requires account</td>
          <td>Usually yes</td>
          <td>Registration / KYC often</td>
        </tr>
        <tr>
          <td><strong>Voice-First Hands-Free Flow</strong></td>
          <td><strong>Yes + Voice Commands</strong></td>
          <td>Text-heavy / chat UI</td>
          <td>No (manual reading)</td>
          <td>No pre-arrival triage</td>
        </tr>
        <tr>
          <td><strong>Zero Medical Hallucination</strong></td>
          <td><strong>Yes (Classification-Only)</strong></td>
          <td>No (unconstrained text)</td>
          <td>Yes (static text)</td>
          <td>N/A</td>
        </tr>
        <tr>
          <td><strong>Kannada &amp; Hindi Parity + Guard</strong></td>
          <td><strong>Yes (Non-Substitution)</strong></td>
          <td>English bias / mixed</td>
          <td>Mostly English-only</td>
          <td>Basic IVR / English UI</td>
        </tr>
        <tr>
          <td><strong>100% Offline PWA Protocols</strong></td>
          <td><strong>Yes (16+ guides + CPR)</strong></td>
          <td>Fails completely offline</td>
          <td>Partial (no triage)</td>
          <td>Voice call only</td>
        </tr>
        <tr>
          <td><strong>Zero-Key Hospital Fallback</strong></td>
          <td><strong>Places + OSM + 6 Cities</strong></td>
          <td>No live routing</td>
          <td>No hospital directory</td>
          <td>Dispatch internal only</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 2: Competitive Positioning</span>
    <span>Page 12 of 29</span>
  </div>
</div>

<!-- SLIDE 13: GEOGRAPHIC PRIORITY & LAUNCH CORRIDORS -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Geographic Strategy</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 2 · Launch Footprint</span>
  </div>
  <div class="content">
    <h1 class="slide-title">6-City Launch Footprint &amp; High-Risk Highway Corridors</h1>
    <p class="slide-subtitle">
      Built-in 6-city trauma coordinates and offline emergency presets align directly with India’s highest-density urban and highway corridors.
    </p>
    <div class="grid-3">
      <div class="card highlight">
        <span class="card-kicker">Beachhead Hub · Phase 1</span>
        <h3>Bengaluru &amp; Mysuru Corridor</h3>
        <ul class="bullets">
          <li><strong>Languages:</strong> Kannada + English + Hindi trilingual density.</li>
          <li><strong>Corridors:</strong> Bengaluru–Mysuru Expressway, Outer Ring Road, NH-44 &amp; NH-75.</li>
          <li><strong>Partners:</strong> Local traffic wardens, medical colleges, and highway toll operators.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Metro Expansion · Phase 2</span>
        <h3>Mumbai, Delhi NCR &amp; Hyderabad</h3>
        <ul class="bullets">
          <li><strong>Languages:</strong> Hindi + English (with modular Marathi/Telugu pipeline ready).</li>
          <li><strong>Context:</strong> High-density commuter arterials, industrial zones, and Mumbai–Pune Expressway.</li>
          <li><strong>Presets:</strong> Pre-configured offline trauma directories cached directly in PWA.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Southern Hub · Phase 2–3</span>
        <h3>Chennai &amp; Industrial Corridors</h3>
        <ul class="bullets">
          <li><strong>Context:</strong> Major manufacturing belts, port logistics routes, and NH-48 transit.</li>
          <li><strong>Scaling:</strong> Modular <code>src/data/languages.ts</code> registry adds Tamil, Telugu, Malayalam, Bengali, and Marathi cleanly.</li>
        </ul>
      </div>
    </div>
    <div class="card" style="margin-top: 4mm;">
      <span class="card-kicker">Offline Resilience Advantage Across Geographies</span>
      <h3>GPS-Denied &amp; Dead-Zone Continuity</h3>
      <p>Across all 6 launch cities, if GPS permissions are denied or cellular signal drops, bystanders select their city preset or search manually via OpenStreetMap Nominatim/Photon—falling back seamlessly to locally cached trauma centers.</p>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 2: Geographic Launch Strategy</span>
    <span>Page 13 of 29</span>
  </div>
</div>

<!-- SLIDE 14: THIRD-PARTY DEPENDENCY INVENTORY -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Dependencies Overview</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 3 · Voice, Models &amp; APIs</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Complete Third-Party Dependencies Inventory</h1>
    <p class="slide-subtitle">
      Every external voice provider, AI model, geolocation API, and cloud backend dependency has a deterministic fallback path.
    </p>
    <table class="deck-table">
      <thead>
        <tr>
          <th style="width: 21%;">Category &amp; Provider</th>
          <th style="width: 23%;">Model / API Endpoint</th>
          <th style="width: 28%;">Primary Role in PranaVoice</th>
          <th style="width: 28%;">Built-In Fallback / Independence</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>AI Models</strong><br>Google Gemini API</td>
          <td><code>gemini-4-hydrogen</code><br><code>gemini-3.1-flash-lite</code></td>
          <td>Server-side NLU intent classification and audio transcription via <code>@google/genai</code>.</td>
          <td>Local regex negation + keyword engine (<code>offlineClassifier.ts</code>) runs in 2ms with $0 cost.</td>
        </tr>
        <tr>
          <td><strong>Voice Provider (Cloud)</strong><br>Gemini Speech TTS</td>
          <td><code>gemini-3.8-flash-lite-tts</code></td>
          <td>High-clarity Kannada, Hindi, and English narration when device lacks local Indic voices.</td>
          <td>IndexedDB persistent audio cache + pre-fetch; strict non-substitution alert offline.</td>
        </tr>
        <tr>
          <td><strong>Voice Provider (Device)</strong><br>Browser Web Speech</td>
          <td><code>SpeechRecognition</code><br><code>SpeechSynthesis</code></td>
          <td>Zero-latency offline/on-device spoken commands and audio instruction playback.</td>
          <td>Large text search bar, 10 visual quick cards, and bold step-by-step written text.</td>
        </tr>
        <tr>
          <td><strong>Hospital API (Optional)</strong><br>Google Places (New)</td>
          <td><code>places:searchNearby</code><br>(Server proxy)</td>
          <td>Enriched nearby trauma facilities, phone numbers, and distance ranking.</td>
          <td>Zero-key OpenStreetMap Overpass API + Nominatim/Photon + 6-city offline directory.</td>
        </tr>
        <tr>
          <td><strong>Backend &amp; Identity</strong><br>Firebase Auth &amp; DB</td>
          <td>Cloud Firestore v13<br>Firebase Google Auth</td>
          <td>Verified responder credential storage, admin approval, and test alerts.</td>
          <td>Core emergency triage &amp; personal ICE contacts use zero Firestore/Auth calls.</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 3: Third-Party Dependency Inventory</span>
    <span>Page 14 of 29</span>
  </div>
</div>

<!-- SLIDE 15: VOICE PROVIDERS RISK & MITIGATION -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Voice Providers Risk</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 3 · Speech Providers &amp; Audio</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Voice Providers: Availability, Device &amp; Cost Risks</h1>
    <p class="slide-subtitle">
      Resolving Android OEM voice fragmentation, offline TTS failures, Chromium audio bugs, and cloud TTS latency spikes.
    </p>
    <div class="grid-2">
      <div class="card accent">
        <span class="card-kicker">Risk 1 · Browser &amp; OEM Fragmentation</span>
        <h3>Missing Indic Voice Packs &amp; Safari Limits</h3>
        <ul class="bullets">
          <li><strong>Risk:</strong> Budget Android devices and iOS Safari frequently ship without pre-installed Kannada (<code>kn-IN</code>) or Hindi (<code>hi-IN</code>) offline TTS voices, or lack Web Speech Recognition.</li>
          <li><strong>Risk:</strong> Chromium’s <code>speechSynthesis.cancel()</code> followed synchronously by <code>speak()</code> can silently drop audio; long utterances can be garbage-collected mid-sentence.</li>
          <li><strong>Mitigation:</strong> Engineered a 60ms post-cancel delay, global utterance retention array, voice readiness probe (`waitForVoices`), and 1.8s unavailability watchdog.</li>
        </ul>
      </div>
      <div class="card warn">
        <span class="card-kicker">Risk 2 · Cloud TTS Cost &amp; Connectivity</span>
        <h3>Latency &amp; Bandwidth Under Disaster Load</h3>
        <ul class="bullets">
          <li><strong>Risk:</strong> Synthesizing identical CPR or bleeding instructions via cloud TTS on every emergency wastes API budget and fails in highway dead zones.</li>
          <li><strong>Mitigation:</strong> Implemented persistent IndexedDB audio caching + background prefetch of critical protocol audio tracks while online, eliminating repeat TTS API calls.</li>
          <li><strong>Safety Invariant:</strong> If both cloud and device Indic TTS are unavailable offline, PranaVoice never plays English audio silently—it shows a localized warning with native script steps.</li>
        </ul>
      </div>
    </div>
    <div class="card highlight" style="margin-top: 4mm;">
      <span class="card-kicker">Availability &amp; Cost Profile</span>
      <h3>Voice Provider Cost Control</h3>
      <p>Device Web Speech API costs <strong>$0</strong>. Cloud Gemini TTS is invoked only as a cache-warming / missing-voice layer, reducing repeat synthesis volume by 85–95% across recurring bystander sessions.</p>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 3: Voice Provider Risk Analysis</span>
    <span>Page 15 of 29</span>
  </div>
</div>

<!-- SLIDE 16: AI MODELS COST & AVAILABILITY RISKS -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">AI Model Risks</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 3 · Gemini Models &amp; Fallbacks</span>
  </div>
  <div class="content">
    <h1 class="slide-title">AI Models: Token Cost Scaling &amp; Outage Mitigation</h1>
    <p class="slide-subtitle">
      Eliminating single-point-of-failure reliance on cloud LLMs via pre-flight checks and deterministic client-side classification.
    </p>
    <table class="deck-table">
      <thead>
        <tr>
          <th style="width: 22%;">AI Risk Category</th>
          <th style="width: 34%;">Failure or Cost Exposure</th>
          <th style="width: 44%;">PranaVoice Architectural Mitigation</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>API Rate Limits (429) &amp; Outages (503)</strong></td>
          <td>Disaster spikes or regional GCP incidents could throttle <code>/api/ai/classify</code> right when callers need triage.</td>
          <td>Pre-flight <code>/api/health</code> status check + 4-second abort timeout automatically falls back to local <code>offlineClassifier.ts</code> in &lt;2ms with identical protocol cards.</td>
        </tr>
        <tr>
          <td><strong>Unconfigured / Missing API Key</strong></td>
          <td>Evaluators, NGOs, or air-gapped hospitals running self-hosted Docker without <code>GEMINI_API_KEY</code>.</td>
          <td>Server starts cleanly with zero keys; UI displays honest diagnostic badge and switches seamlessly to local classification and Web Speech.</td>
        </tr>
        <tr>
          <td><strong>Token &amp; Audio Upload Costs</strong></td>
          <td>Unbounded chat history or multi-turn voice blobs inflate token expenditure at 1M+ incidents/month.</td>
          <td>Stateless single-turn classification prompt (~350 input tokens, ~80 output JSON tokens); quick-tap cards &amp; clear commands bypass AI completely ($0).</td>
        </tr>
        <tr>
          <td><strong>Clinical Prompt Drift / Model Deprecation</strong></td>
          <td>Upstream LLM weight updates changing tone or inventing unsafe medical advice.</td>
          <td>Strict server-side JSON enum validation constrains output strictly to approved <code>protocolId</code>s; clinical text never leaves static audited files.</td>
        </tr>
      </tbody>
    </table>
    <div class="grid-3" style="margin-top: 4mm;">
      <div class="metric-box">
        <span class="metric-val">&lt; 2 ms</span>
        <span class="metric-label">Offline Classifier Latency</span>
      </div>
      <div class="metric-box">
        <span class="metric-val">~430 tokens</span>
        <span class="metric-label">Max Per Cloud Triage Call</span>
      </div>
      <div class="metric-box">
        <span class="metric-val">$0.00</span>
        <span class="metric-label">Quick Card &amp; Offline Cost</span>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 3: AI Model Risk Modeling</span>
    <span>Page 16 of 29</span>
  </div>
</div>

<!-- SLIDE 17: GEOSPATIAL & HOSPITAL API RISKS -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Geospatial APIs</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 3 · Maps &amp; Hospital Discovery</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Hospital API Risks: Google Places Cost vs. OpenStreetMap</h1>
    <p class="slide-subtitle">
      Avoiding prohibitive Google Maps billing spikes through optional activation, multi-provider open fallbacks, and offline trauma presets.
    </p>
    <div class="grid-2">
      <div class="card accent">
        <span class="card-kicker">Commercial API Cost &amp; Quota Risks</span>
        <h3>Google Places API (New) Exposure</h3>
        <ul class="bullets">
          <li><strong>Pricing Risk:</strong> Place Search + Details calls cost $17–$32 per 1,000 requests after monthly free-tier credits ($200) are exhausted.</li>
          <li><strong>Spike Risk:</strong> Disaster traffic surges or repeated GPS refreshes could trigger sudden bill overruns on public-health deployments.</li>
          <li><strong>Key Lock-in:</strong> Requiring Maps keys breaks zero-config Docker evaluation.</li>
        </ul>
      </div>
      <div class="card highlight">
        <span class="card-kicker">Engineered Fallback Architecture</span>
        <h3>Zero-Key OpenStreetMap + Offline Cache</h3>
        <ul class="bullets">
          <li><strong>Optional Enhancement:</strong> <code>GOOGLE_MAPS_API_KEY</code> is strictly optional. Without it, <code>/api/hospitals/nearby</code> uses Overpass API + Nominatim/Photon at $0 cost.</li>
          <li><strong>Rate-Limit Shield:</strong> Server caches geospatial lookup buckets in memory for 3 minutes and validates coordinates/origins via Express guards.</li>
          <li><strong>Offline Guarantee:</strong> Last successful lookup is cached locally alongside a pre-bundled 6-city trauma center directory.</li>
        </ul>
      </div>
    </div>
    <div class="card warn" style="margin-top: 4mm;">
      <span class="card-kicker">OpenStreetMap Availability Risk &amp; Mitigation</span>
      <h3>Handling Public Overpass Throttling</h3>
      <p>Public Overpass mirrors enforce per-IP concurrency limits. PranaVoice mitigates this via radius query bounding, 3-minute coordinate-rounded response caching, dual Nominatim + Photon geocoder fallbacks, and instant client-side offline trauma presets when all upstream APIs time out.</p>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 3: Geospatial Dependency Risks</span>
    <span>Page 17 of 29</span>
  </div>
</div>

<!-- SLIDE 18: DATABASE, AUTH & SECURITY RISKS -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Cloud &amp; Security</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 3 · Firebase &amp; Express API</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Firebase Firestore, Auth &amp; Backend Abuse Mitigation</h1>
    <p class="slide-subtitle">
      Isolating public citizen triage from database dependencies while hardening responder PII and API routes against abuse.
    </p>
    <div class="grid-2">
      <div class="card">
        <span class="card-kicker">Database Cost &amp; Quota Protection</span>
        <h3>Zero DB Calls on Emergency Triage Path</h3>
        <ul class="bullets">
          <li><strong>Risk:</strong> Firestore Spark limits (50K reads / 20K writes daily) or viral bystander traffic causing Blaze billing spikes.</li>
          <li><strong>Mitigation:</strong> Core first-aid triage, voice commands, and personal ICE contacts require <strong>zero Firestore reads or writes</strong>.</li>
          <li><strong>Connection Guard:</strong> Client skips Firestore connection probes completely when <code>!navigator.onLine</code>, preventing offline console/network churn.</li>
        </ul>
      </div>
      <div class="card highlight">
        <span class="card-kicker">PII Isolation &amp; Role Security</span>
        <h3>Strict <code>firestore.rules</code> Partitioning</h3>
        <ul class="bullets">
          <li><strong>Risk:</strong> Exposing volunteer doctors’ or paramedics’ phone numbers and medical licenses in public responder queries.</li>
          <li><strong>Mitigation:</strong> Sensitive responder details live strictly inside <code>/responders/{id}/private/credentials</code>, readable only by the owner and verified administrators.</li>
          <li><strong>Backend Hardening:</strong> Express API routes enforce per-IP rate limiting, strict payload size bounds, and origin verification.</li>
        </ul>
      </div>
    </div>
    <div class="card" style="margin-top: 4mm;">
      <span class="card-kicker">Dependency Decoupling</span>
      <h3>Independent Single-Container Deployment</h3>
      <p>Even if Firebase project quotas are paused or credentials are absent in a standalone municipal deployment, public voice triage, protocols, hospital routing, and 112/108 dialing continue operating at 100% capability inside a single Docker container.</p>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 3: Cloud &amp; Security Dependencies</span>
    <span>Page 18 of 29</span>
  </div>
</div>

<!-- SLIDE 19: WORST-CASE RESILIENCE & SLA MATRIX -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">System Resilience</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 3 · Failure Mode Guarantees</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Worst-Case Operational Resilience Matrix</h1>
    <p class="slide-subtitle">
      Verified graceful degradation across six real-world failure conditions encountered at Indian emergency scenes.
    </p>
    <div class="grid-3">
      <div class="card highlight">
        <span class="card-kicker">Scenario 1 · 0 Bars / Dead Zone</span>
        <h3>Total Internet Blackout</h3>
        <p>Service Worker PWA caches app shell, all 16+ trilingual guides, CPR video coach, burn timer, 6-city hospitals, ICE contacts, and IndexedDB voice tracks.</p>
      </div>
      <div class="card highlight">
        <span class="card-kicker">Scenario 2 · Zero Keys</span>
        <h3>Air-Gapped / Docker Local</h3>
        <p>Runs via <code>docker compose up</code> with no <code>.env</code> keys. Local classifier, Web Speech, OpenStreetMap hospitals, and transparent Settings status work immediately.</p>
      </div>
      <div class="card">
        <span class="card-kicker">Scenario 3 · GPS Denied</span>
        <h3>Location Blocked by OS</h3>
        <p>Explains location benefit clearly, then offers one-tap 6-city presets (Bengaluru, Mysuru, Mumbai, Delhi, Chennai, Hyderabad) and manual area search.</p>
      </div>
      <div class="card">
        <span class="card-kicker">Scenario 4 · Traffic Roar</span>
        <h3>Noisy Street / Voice Failure</h3>
        <p>10 large visual emergency cards and large-contrast text input allow instant one-tap protocol launch without needing clean microphone audio.</p>
      </div>
      <div class="card">
        <span class="card-kicker">Scenario 5 · Panic Fragments</span>
        <h3>Ambiguous / Non-Medical Input</h3>
        <p>Routes incoherent fragments or non-medical words safely to <code>unclear_emergency</code> with 3 calm yes/no checks instead of guessing wrong treatment.</p>
      </div>
      <div class="card">
        <span class="card-kicker">Scenario 6 · Pocket Tap</span>
        <h3>Accidental 112/108 Trigger</h3>
        <p>Mandatory confirmation modal prevents silent accidental emergency dialing while surfacing 112, 108, 1033 highway helpline, and saved ICE numbers.</p>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 3: Worst-Case Resilience Matrix</span>
    <span>Page 19 of 29</span>
  </div>
</div>

<!-- SLIDE 20: INFRASTRUCTURE & API COST SENSITIVITY -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Cost Modeling</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 3 · Scaling Unit Economics</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Third-Party Cost Projections &amp; Scaling Economics</h1>
    <p class="slide-subtitle">
      Edge-first PWA caching and OSM defaults keep marginal cost per emergency below ₹0.02 even at national scale.
    </p>
    <table class="deck-table">
      <thead>
        <tr>
          <th style="width: 24%;">Cost Component</th>
          <th style="width: 25%;">Pilot Tier (10K Incidents/Mo)</th>
          <th style="width: 25%;">Growth Tier (1M Incidents/Mo)</th>
          <th style="width: 26%;">National Tier (10M Incidents/Mo)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Gemini NLU + TTS</strong><br>(~30% cloud-routed; rest local/cached)</td>
          <td>$0 – $5 / month<br>(Free tier / minimal tokens)</td>
          <td>~$95 / month<br>(Cache + local classifier absorb 70%)</td>
          <td>~$820 / month<br>(Quantized edge ASR cuts further)</td>
        </tr>
        <tr>
          <td><strong>Google Places vs. OSM</strong><br>(Default OSM + 3-min cache)</td>
          <td>$0 / month<br>(100% OpenStreetMap)</td>
          <td>$0 – $40 / month<br>(Optional Places with cache)</td>
          <td>$0 – $350 / month<br>(Dedicated OSM Overpass mirror)</td>
        </tr>
        <tr>
          <td><strong>Firebase Auth &amp; Firestore</strong><br>(Verified responders only)</td>
          <td>$0 / month<br>(Spark Free Tier)</td>
          <td>~$15 / month<br>(No triage DB writes)</td>
          <td>~$90 / month<br>(Responder credentials only)</td>
        </tr>
        <tr>
          <td><strong>Container Hosting &amp; CDN</strong><br>(Stateless Express + Static PWA)</td>
          <td>$0 – $12 / month<br>(Single container)</td>
          <td>~$40 / month<br>(Auto-scaled edge + CDN)</td>
          <td>~$280 / month<br>(Multi-region India CDN)</td>
        </tr>
        <tr>
          <td><strong>Total Monthly Infra Cost</strong></td>
          <td><strong>&lt; $17 / mo (~₹1,400)</strong></td>
          <td><strong>~$150 / mo (~₹12,500)</strong></td>
          <td><strong>~$1,540 / mo (~₹1.28 Lakh)</strong></td>
        </tr>
      </tbody>
    </table>
    <div class="card highlight" style="margin-top: 4mm;">
      <span class="card-kicker">Cost Advantage</span>
      <h3>&lt; ₹0.02 Marginal Cost Per Emergency Guidance Session</h3>
      <p>Because static protocols, offline rule matching, CPR coaching, burn timers, and IndexedDB voice playback run directly in the user’s browser, cloud spending grows sub-linearly with citizen impact.</p>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 3: Cost Projections</span>
    <span>Page 20 of 29</span>
  </div>
</div>

<!-- SLIDE 21: GO-TO-MARKET FLYWHEEL OVERVIEW -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Go-To-Market Strategy</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 4 · Acquisition Channels</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Go-To-Market Flywheel: Zero-Friction Institutional Distribution</h1>
    <p class="slide-subtitle">
      Rather than expensive consumer app-store ad spend, PranaVoice distributes directly through emergency dispatch, highways, and fleets.
    </p>
    <div class="grid-2">
      <div class="card highlight">
        <span class="card-kicker">Channel 1 · Highest Intent</span>
        <h3>108 / 112 Pre-Arrival SMS &amp; WhatsApp Link</h3>
        <p>When a citizen dials 108/112, dispatch automatically sends a 2-second lightweight PWA link via SMS: <em>"Ambulance dispatched (ETA 18 min). Tap for instant voice CPR &amp; bleeding guidance."</em> Zero install barrier during live emergencies.</p>
      </div>
      <div class="card">
        <span class="card-kicker">Channel 2 · Highway Corridors</span>
        <h3>Toll Plaza &amp; Fuel Station QR Stickers</h3>
        <p>High-visibility weatherproof QR decals at FASTag toll lanes, highway dhabas, and petrol pumps let travelers cache the offline PWA once before entering highway dead zones.</p>
      </div>
      <div class="card">
        <span class="card-kicker">Channel 3 · Commercial Fleets</span>
        <h3>Gig-Economy Rider &amp; Cab Fleet Onboarding</h3>
        <p>Partnering with quick-commerce, food-delivery, and rideshare platforms embeds PranaVoice as a one-tap safety webclip across 5.5M+ daily road workers.</p>
      </div>
      <div class="card">
        <span class="card-kicker">Channel 4 · Civic &amp; Campus Networks</span>
        <h3>Traffic Wardens, NSS/NCC &amp; Red Cross</h3>
        <p>Onboarding traffic police volunteers, college NSS/NCC units, and RWAs builds local Verified Responder density and trusted community word-of-mouth.</p>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 4: Go-To-Market Overview</span>
    <span>Page 21 of 29</span>
  </div>
</div>

<!-- SLIDE 22: GTM PHASES 1 & 2 (MONTHS 1-12) -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">GTM Execution · Year 1</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 4 · Pilot &amp; EMS Validation</span>
  </div>
  <div class="content">
    <h1 class="slide-title">GTM Phases 1 &amp; 2: Regional Pilot &amp; 108 EMS Integration (M1–M12)</h1>
    <p class="slide-subtitle">
      Proving clinical usability, vernacular voice accuracy, and bystander adoption in Karnataka before state-level dispatch rollout.
    </p>
    <div class="grid-2">
      <div class="card highlight">
        <span class="card-kicker">Phase 1 · Months 1–6</span>
        <h3>Bengaluru &amp; Mysuru Pilot Validation</h3>
        <ul class="bullets">
          <li><strong>Clinical Audit Sign-Off:</strong> Formal medical protocol review by emergency medicine faculty (NIMHANS / Victoria Hospital / Red Cross trainers) to clear <code>requires_clinical_review</code> flags.</li>
          <li><strong>Highway &amp; Traffic Pilots:</strong> Deploy QR onboarding across Bengaluru–Mysuru Expressway rest stops and traffic police warden teams.</li>
          <li><strong>ASR Vocabulary Tuning:</strong> Collect anonymized acoustic error telemetry to expand Kanglish and Hinglish emergency trigger coverage.</li>
          <li><strong>Target KPI:</strong> 50,000+ cached PWA installs and &lt; 3s median time-to-first-instruction.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Phase 2 · Months 7–12</span>
        <h3>State 108 / 112 Pre-Arrival Dispatch Integration</h3>
        <ul class="bullets">
          <li><strong>B2G Pilot MOU:</strong> Partner with state 108 EMS command centers (e.g., EMRI Green Health Services / Karnataka Arogya Kavacha) for caller SMS link triggers.</li>
          <li><strong>Metro Expansion:</strong> Launch offline trauma directories and responder onboarding across Mumbai, Delhi NCR, Chennai, and Hyderabad.</li>
          <li><strong>First Responder Recruitment:</strong> Verify 2,500+ doctors, nurses, and EMTs through the credential-isolated Responder portal.</li>
          <li><strong>Target KPI:</strong> 1M+ cumulative citizens reached and verified ambulance-wait bridge usage.</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 4: Year 1 Rollout Plan</span>
    <span>Page 22 of 29</span>
  </div>
</div>

<!-- SLIDE 23: GTM PHASES 3 & 4 (MONTHS 13-36) -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">GTM Execution · Years 2–3</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 4 · National Scale</span>
  </div>
  <div class="content">
    <h1 class="slide-title">GTM Phases 3 &amp; 4: Fleet Alliances &amp; National Scale (M13–M36)</h1>
    <p class="slide-subtitle">
      Scaling to 15M active users via commercial mobility fleets, factory EHS safety packages, and national public health integration.
    </p>
    <div class="grid-2">
      <div class="card">
        <span class="card-kicker">Phase 3 · Months 13–24</span>
        <h3>Enterprise Fleet &amp; Industrial EHS Rollout</h3>
        <ul class="bullets">
          <li><strong>Gig Fleet Alliances:</strong> Embed PranaVoice PWA into driver partner safety toolkits across delivery and cab platforms (2M+ riders).</li>
          <li><strong>Industrial Campus Licensing:</strong> Sell turnkey offline kiosk + QR emergency protocols to factories, warehouses, and construction sites.</li>
          <li><strong>5 New Regional Languages:</strong> Scale modular language registry to Tamil, Telugu, Malayalam, Bengali, and Marathi (~85% of India’s population).</li>
          <li><strong>Target KPI:</strong> 5M active users and ₹18–25 Cr B2B/B2G annual recurring revenue.</li>
        </ul>
      </div>
      <div class="card highlight">
        <span class="card-kicker">Phase 4 · Months 25–36</span>
        <h3>National Public Health &amp; ASHA Integration</h3>
        <ul class="bullets">
          <li><strong>ABDM &amp; NHM Alignment:</strong> Integrate with Ayushman Bharat Digital Mission for live public trauma bed &amp; antivenom availability telemetry.</li>
          <li><strong>Rural ASHA Worker Pre-Load:</strong> Bundle offline PWA + quantized edge Indic speech packages onto 1M+ rural community health worker tablets.</li>
          <li><strong>Pan-India Volunteer Mesh:</strong> Connect state highway trauma centers, citizen bystanders, and verified responders nationwide.</li>
          <li><strong>Target KPI:</strong> 15M active users (SOM) across urban, highway, and rural India.</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 4: Years 2–3 Scale Plan</span>
    <span>Page 23 of 29</span>
  </div>
</div>

<!-- SLIDE 24: BUSINESS MODEL & REVENUE ARCHITECTURE -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Business Model</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 4 · Financial Sustainability</span>
  </div>
  <div class="content">
    <h1 class="slide-title">100% Free Citizen Triage Funded by Hybrid B2G / B2B Streams</h1>
    <p class="slide-subtitle">
      Public emergency access never sits behind a paywall—institutional contracts and enterprise safety compliance fund operations and scale.
    </p>
    <div class="grid-3">
      <div class="card highlight">
        <span class="card-kicker">Stream 1 · B2G Government</span>
        <h3>State EMS &amp; Smart City Licenses</h3>
        <ul class="bullets">
          <li>Annual SaaS licensing to state 108/112 dispatch centers for automated SMS pre-arrival voice guidance.</li>
          <li>Anonymized trauma hotspot analytics helping municipal authorities position ambulances near high-risk junctions.</li>
          <li>MoHFW &amp; NHAI highway safety digitalization grants.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Stream 2 · B2B Enterprise</span>
        <h3>Fleet &amp; Workplace Safety</h3>
        <ul class="bullets">
          <li>Per-rider annual safety subscriptions for gig delivery and cab aggregator fleets (ESG + driver welfare).</li>
          <li>Factory, logistics, and campus EHS first-aid compliance packages with multilingual voice kiosks.</li>
          <li>CSR sponsorships funding vernacular language packs and highway QR rollout.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Stream 3 · Healthcare Network</span>
        <h3>Hospital &amp; Training Ecosystem</h3>
        <ul class="bullets">
          <li>Verified trauma center listings and real-time inbound pre-arrival alert integration for private hospital ERs.</li>
          <li>Co-branded first-aid micro-credentialing for accredited EMT and Red Cross training institutes.</li>
        </ul>
      </div>
    </div>
    <div class="card" style="margin-top: 4mm;">
      <span class="card-kicker">Ethical Monetization Guardrail</span>
      <h3>Zero Ads, Zero Paywalls, Zero Bystander Data Monetization</h3>
      <p>During an emergency, bystanders never see advertisements, upsells, or credit-card prompts. Citizen triage data is stateless and never sold to insurers or brokers.</p>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 4: Business Model</span>
    <span>Page 24 of 29</span>
  </div>
</div>

<!-- SLIDE 25: LEGAL, REGULATORY & GOOD SAMARITAN ALIGNMENT -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Legal &amp; Regulatory</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 4 · Compliance &amp; Ethics</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Good Samaritan Law Alignment &amp; Clinical Liability Guardrails</h1>
    <p class="slide-subtitle">
      Overcoming bystander legal anxiety while enforcing transparent medical scope boundaries across every screen.
    </p>
    <div class="grid-2">
      <div class="card highlight">
        <span class="card-kicker">Statutory Bystander Protection</span>
        <h3>Motor Vehicles Act Section 134A (Good Samaritan Law)</h3>
        <ul class="bullets">
          <li>In-app reminders cite India’s Supreme Court (2016) and Section 134A protections: citizens aiding accident victims face zero civil or criminal liability.</li>
          <li>Clearly informs bystanders they cannot be forced to pay hospital admission deposits or disclose identity to police.</li>
          <li>Zero mandatory sign-in ensures anonymous, frictionless emergency assistance.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Clinical &amp; Telecom Compliance</span>
        <h3>Strict Non-Diagnostic Guardrails</h3>
        <ul class="bullets">
          <li>Persistent disclaimer confirms PranaVoice provides structured first-aid guidance—not clinical diagnosis or prescription—while highlighting 112/108.</li>
          <li>Protocol registry tracks formal sign-off via <code>clinicalReviewStatus</code> (<code>requires_clinical_review</code> until faculty approval).</li>
          <li>Mandatory confirmation modal gates <code>tel:112</code> and <code>tel:108</code> triggers to prevent false emergency calls.</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 4: Regulatory Compliance</span>
    <span>Page 25 of 29</span>
  </div>
</div>

<!-- SLIDE 26: VERIFIED RESPONDER NETWORK & CLINICAL GOVERNANCE -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Responder Network</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 4 · Volunteer Governance</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Verified Responder Network &amp; Credential Governance</h1>
    <p class="slide-subtitle">
      Connecting credentialed local doctors, nurses, and paramedics while strictly protecting volunteer privacy and clinical integrity.
    </p>
    <div class="grid-3">
      <div class="card">
        <span class="card-kicker">1 · Role-Scoped Onboarding</span>
        <h3>Credentialed Categories</h3>
        <ul class="bullets">
          <li>Supports Registered Doctors, Registered Nurses, Qualified Paramedics, and Certified First-Aid Responders.</li>
          <li>Public listing exposes only verification badge, city/locality, and role—never raw contact phone numbers.</li>
        </ul>
      </div>
      <div class="card highlight">
        <span class="card-kicker">2 · Admin Verification Portal</span>
        <h3>Approval &amp; Audit Controls</h3>
        <ul class="bullets">
          <li>Admin dashboard enforces Firebase Auth verification to approve, reject, or suspend responder profiles.</li>
          <li>Includes clearly tagged <code>[TEST]</code> simulation requests so evaluators never confuse demo triggers with live emergencies.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">3 · Medical Review Tracking</span>
        <h3>Auditable Protocol Versioning</h3>
        <ul class="bullets">
          <li>Every protocol tracks review timestamps and reviewer attribution inside Firestore governance records.</li>
          <li>Enables state EMS boards and Red Cross instructors to approve localized updates cleanly.</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 4: Responder Governance</span>
    <span>Page 26 of 29</span>
  </div>
</div>

<!-- SLIDE 27: PRODUCTION ENGINEERING & DOCKER VERIFICATION -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Engineering Quality</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 5 · Architecture &amp; Deployment</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Production Engineering, Automated Safety Tests &amp; Docker</h1>
    <p class="slide-subtitle">
      Built with strict TypeScript verification, Vite bundle splitting, Express API security, and one-command Docker evaluation.
    </p>
    <div class="grid-2">
      <div class="card highlight">
        <span class="card-kicker">Frontend &amp; Offline Persistence</span>
        <h3>Clean React + Vite PWA Stack</h3>
        <ul class="bullets">
          <li><strong>Chunk Optimization:</strong> Manual Vite chunk splitting keeps production builds warning-free and fast-loading on 3G connections.</li>
          <li><strong>Audio Resilience:</strong> IndexedDB TTS cache + pre-fetch, Chromium queue stabilization, and non-substitution voice guard.</li>
          <li><strong>Automated Safety Tests:</strong> Vitest suite verifies negation triage rules, non-medical phrase handling, offline classifier accuracy, and TTS unavailability behavior.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Backend &amp; Zero-Key Portability</span>
        <h3>Express Server + Docker Compose</h3>
        <ul class="bullets">
          <li><strong>Security Controls:</strong> Express API endpoints enforce rate limiting, coordinate validation, and origin checks.</li>
          <li><strong>Secrets Hygiene:</strong> API keys remain strictly server-side in <code>process.env</code>—never exposed to browser bundles.</li>
          <li><strong>One-Command Run:</strong> <code>docker compose up --build</code> runs complete production build on port <code>3000</code> with zero required <code>.env</code> keys.</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 5: Engineering Verification</span>
    <span>Page 27 of 29</span>
  </div>
</div>

<!-- SLIDE 28: 24-MONTH TECHNOLOGY & PRODUCT ROADMAP -->
<div class="slide">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Future Roadmap</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 5 · Next Horizons</span>
  </div>
  <div class="content">
    <h1 class="slide-title">Future Roadmap: Indic Edge AI, Duplex Coaching &amp; Live ER Feeds</h1>
    <p class="slide-subtitle">
      Advancing toward fully zero-connectivity Indic speech models, live hospital capacity telemetry, and faster community dispatch.
    </p>
    <div class="grid-3">
      <div class="card">
        <span class="card-kicker">Horizon 1 · Q1–Q2 2027</span>
        <h3>On-Device Indic ASR &amp; 5 New Languages</h3>
        <ul class="bullets">
          <li>Quantized WebAssembly/WebGPU Indic speech recognition running completely offline in highway dead zones.</li>
          <li>Expansion of modular protocol registry to Tamil, Telugu, Malayalam, Bengali, and Marathi.</li>
          <li>Formal Indian Red Cross clinical review certification across all 17 protocols.</li>
        </ul>
      </div>
      <div class="card highlight">
        <span class="card-kicker">Horizon 2 · Q3–Q4 2027</span>
        <h3>Duplex Barge-In Voice &amp; CPR Vision</h3>
        <ul class="bullets">
          <li>Continuous duplex barge-in coaching allowing bystanders to interrupt mid-instruction with status updates.</li>
          <li>Optional camera-assisted chest compression cadence feedback alongside audible 100–120 BPM metronome.</li>
          <li>Public transit &amp; mall AED (defibrillator) location mapping overlay.</li>
        </ul>
      </div>
      <div class="card">
        <span class="card-kicker">Horizon 3 · 2028+</span>
        <h3>ABDM Live ER Telemetry &amp; Dispatch</h3>
        <ul class="bullets">
          <li>Live hospital trauma bed, ICU vacancy, and snakebite antivenom stock integration via ABDM standards.</li>
          <li>Instant cellular/SMS push dispatch alerting verified responders within 1 km of an active incident.</li>
          <li>Highway drone first-aid &amp; tourniquet drop coordination.</li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>PranaVoice Idea Deck · Section 5: Technology Roadmap</span>
    <span>Page 28 of 29</span>
  </div>
</div>

<!-- SLIDE 29: CONCLUSION & EVALUATION SUMMARY -->
<div class="slide closing">
  <div class="header">
    <div class="brand">
      <span class="brand-badge">Conclusion</span>
      <span>PranaVoice</span>
    </div>
    <span class="category-tag">Section 5 · Submission Readiness</span>
  </div>
  <div class="content">
    <span class="card-kicker" style="font-size: 10.5pt; margin-bottom: 2mm;">Every Second Matters During India’s Golden Hour</span>
    <h1 class="slide-title">Calm, Structured, Multilingual First-Aid Guidance Anywhere</h1>
    <p class="slide-subtitle" style="font-size: 13pt; max-width: 245mm;">
      PranaVoice turns any smartphone into a panic-resilient, zero-login emergency companion—engineered with safety-first classification guardrails, true Indic non-substitution voice coaching, zero-cost OpenStreetMap hospital routing, and complete offline PWA autonomy.
    </p>
    <div class="grid-3" style="margin-top: 4mm;">
      <div class="card">
        <span class="card-kicker">Complete Prototype</span>
        <h3>Verified End-to-End</h3>
        <p>16+ localized emergency protocols, negation-safe hybrid AI + offline triage, animated CPR coach, burn timer, hospital finder, and responder portal.</p>
      </div>
      <div class="card">
        <span class="card-kicker">Zero-Key Docker</span>
        <h3>Single-Command Evaluation</h3>
        <p>Evaluators run <code>docker compose up --build</code> on port <code>3000</code> with zero external API keys required and transparent Settings diagnostics.</p>
      </div>
      <div class="card">
        <span class="card-kicker">Compliant Deliverables</span>
        <h3>Submission Ready</h3>
        <p>29-page text-searchable Idea Pitch Deck PDF (&lt; 2 MB), 170-second captioned &amp; raw demo videos with English voiceover, and public GitHub repo.</p>
      </div>
    </div>
  </div>
  <div class="footer">
    <span>Team PranaVoice · Multilingual Voice-First Emergency Companion</span>
    <span>Page 29 of 29</span>
  </div>
</div>

</body>
</html>
"""


def generate_pdf():
    html_path = "pitch-deck/pitch_deck.html"
    pdf_path = "pitch-deck/pitch_deck.pdf"
    alt_pdf_path = "pitch-deck/PranaVoice_Pitch_Deck.pdf"

    with open(html_path, "w", encoding="utf-8") as f:
        f.write(HTML_TEMPLATE)
    print(f"Generated {html_path}")

    cmd = [
        "/ms-playwright/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell",
        "--headless",
        "--no-sandbox",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf_path}",
        f"file://{os.path.abspath(html_path)}",
    ]

    print("Executing Chrome headless PDF generation...")
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if res.returncode != 0:
        print("Error generating PDF:", res.stderr.decode())
        return False

    shutil.copyfile(pdf_path, alt_pdf_path)

    size_bytes = os.path.getsize(pdf_path)
    size_mb = size_bytes / (1024 * 1024)

    with open(pdf_path, "rb") as f:
        pdf_bytes = f.read()
    page_count = len(re.findall(rb"/Type\s*/Page\b", pdf_bytes))

    print("PDF Successfully Generated!")
    print(f"File Path: {pdf_path} (and {alt_pdf_path})")
    print(f"Page Count: {page_count} pages (Target: 29, Max: 30)")
    print(f"File Size: {size_mb:.2f} MB ({size_bytes} bytes, Max: 10 MB)")
    return True


if __name__ == "__main__":
    if not generate_pdf():
        raise SystemExit(1)
