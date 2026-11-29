import type { FirstAidProtocol } from '../types/emergency';

export const PROTOCOLS_GROUP_3: FirstAidProtocol[] = [
  {
    id: 'poisoning',
    code: 'K',
    severity: 'critical',
    title: {
      en: 'Poisoning',
      kn: 'ವಿಷ ಸೇವನೆ / ವಿಷಬಾಧೆ',
      hi: 'ज़हर पीना या विषाक्तता (पॉइज़निंग)',
    },
    shortSummary: {
      en: 'Protect yourself from fumes/chemicals, call 112/108 immediately, keep the bottle or packet for doctors, and DO NOT force vomiting.',
      kn: 'ವಿಷಕಾರಿ ಅನಿಲ/ರಾಸಾಯನಿಕದಿಂದ ದೂರವಿರಿ, ತಕ್ಷಣ 112/108 ಗೆ ಕರೆ ಮಾಡಿ, ವಿಷದ ಬಾಟಲಿ/ಪ್ಯಾಕೆಟ್ ಅನ್ನು ವೈದ್ಯರಿಗೆ ತೋರಿಸಲು ಇಟ್ಟುಕೊಳ್ಳಿ ಮತ್ತು ವಾಂತಿ ಮಾಡಿಸಬೇಡಿ.',
      hi: 'ज़हरीले धुएं/रसायन से सुरक्षित रहें, तुरंत 112/108 पर कॉल करें, बोतल या पैकेट डॉक्टर को दिखाने के लिए साथ रखें और उल्टी बिल्कुल न कराएं।',
    },
    recognitionSigns: {
      en: [
        'Empty pesticide, cleaner, acid, kerosene, or medicine bottles nearby',
        'Burns around mouth, chemical smell on breath, nausea, abdominal pain, confusion, or drowsiness',
      ],
      kn: [
        'ಬಳಸಿದ ಕೀಟನಾಶಕ, ಆಸಿಡ್, ಸೀಮೆಎಣ್ಣೆ ಅಥವಾ ಮಾತ್ರೆಗಳ ಬಾಟಲಿ ಹತ್ತಿರವಿರುವುದು',
        'ಬಾಯಿಯ ಸುತ್ತ ಸುಟ್ಟ ಗುರುತು, ರಾಸಾಯನಿಕ ವಾಸನೆ, ವಾಂತಿ, ಹೊಟ್ಟೆ ನೋವು ಅಥವಾ ಮಂಪರು',
      ],
      hi: [
        'आसपास कीटनाशक, तेज़ाब, मिट्टी का तेल या दवा की खाली बोतल/पत्ता मिलना',
        'मुंह के आसपास जलन, रसायन की गंध, उल्टी, पेट दर्द, भ्रम या बेहोशी',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'Do NOT enter a closed room, well, or tank filled with toxic gas or fumes without rescue equipment.',
        'Do NOT induce vomiting — corrosive liquids (acid, phenyl, bleach, kerosene) burn the throat and lungs a second time coming back up.',
      ],
      kn: [
        'ವಿಷಕಾರಿ ಅನಿಲವಿರುವ ಮುಚ್ಚಿದ ಕೋಣೆ, ಬಾವಿ ಅಥವಾ ಟ್ಯಾಂಕ್ ಒಳಗೆ ರಕ್ಷಣಾ ಸಾಧನವಿಲ್ಲದೆ ಹೋಗಬೇಡಿ.',
        'ಬಲವಂತವಾಗಿ ವಾಂತಿ ಮಾಡಿಸಬೇಡಿ — ಆಸಿಡ್, ಫಿನಾಯಿಲ್, ಸೀಮೆಎಣ್ಣೆ ವಾಂತಿಯಾದರೆ ಗಂಟಲು ಮತ್ತು ಶ್ವಾಸಕೋಶವನ್ನು ಮತ್ತೆ ಸುಡುತ್ತದೆ.',
      ],
      hi: [
        'ज़हरीली गैस से भरे बंद कमरे, कुएं या टैंक में बिना सुरक्षा उपकरण के प्रवेश न करें।',
        'उल्टी बिल्कुल न कराएं — तेज़ाब, फिनाइल या मिट्टी का तेल वापस ऊपर आकर गले और फेफड़ों को दोबारा जलाता है।',
      ],
    },
    initialAssessment: {
      en: 'Check scene safety, find out what was swallowed/inhaled/touched and roughly how much and when, and check consciousness and breathing.',
      kn: 'ಸ್ಥಳದ ಸುರಕ್ಷತೆ ನೋಡಿ, ಏನು ಸೇವಿಸಿದ್ದಾರೆ, ಎಷ್ಟು ಪ್ರಮಾಣ ಮತ್ತು ಯಾವಾಗ ಎಂದು ತಿಳಿದುಕೊಂಡು ಪ್ರಜ್ಞೆ ಹಾಗೂ ಉಸಿರಾಟ ಪರೀಕ್ಷಿಸಿ.',
      hi: 'सुरक्षा जांचें, पता लगाएं कि क्या, कितना और कब निगला या सूंघा गया, और होश व सांस की जांच करें।',
    },
    doNotDo: {
      en: [
        'Do NOT stick fingers down the throat or give salt water to force vomiting.',
        'Do NOT give milk, ghee, lemon juice, or home remedies unless explicitly told by a doctor.',
        'Do NOT throw away the poison container, label, or tablet strip — doctors need it urgently.',
      ],
      kn: [
        'ವಾಂತಿ ಮಾಡಿಸಲು ಗಂಟಲಿಗೆ ಬೆರಳು ಹಾಕಬೇಡಿ ಅಥವಾ ಉಪ್ಪು ನೀರು ಕುಡಿಸಬೇಡಿ.',
        'ವೈದ್ಯರು ಹೇಳದ ಹೊರತು ಹಾಲು, ತುಪ್ಪ, ನಿಂಬೆ ರಸ ಅಥವಾ ಮನೆಮದ್ದು ಕೊಡಬೇಡಿ.',
        'ವಿಷದ ಬಾಟಲಿ, ಲೇಬಲ್ ಅಥವಾ ಮಾತ್ರೆ ಪಟ್ಟಿಯನ್ನು ಬಿಸಾಡಬೇಡಿ — ವೈದ್ಯರಿಗೆ ತೋರಿಸಿ.',
      ],
      hi: [
        'उल्टी कराने के लिए गले में उंगली न डालें और न ही नमक का पानी पिलाएं।',
        'डॉक्टर की सलाह के बिना दूध, घी, नींबू या कोई घरेलू नुस्खा न दें।',
        'ज़हर की बोतल, लेबल या दवा का पत्ता न फेंकें — अस्पताल साथ ले जाएं।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 IMMEDIATELY for every suspected poisoning — especially pesticides, cleaners, batteries, kerosene, or medication overdose.',
      kn: 'ವಿಷ ಸೇವನೆಯ ಪ್ರತಿಯೊಂದು ಶಂಕೆಯಲ್ಲೂ — ವಿಶೇಷವಾಗಿ ಕೀಟನಾಶಕ, ಕ್ಲೀನರ್, ಸೀಮೆಎಣ್ಣೆ ಅಥವಾ ಅತಿಯಾದ ಮಾತ್ರೆ ಸೇವನೆಯಲ್ಲಿ — ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'विषाक्तता के हर संदेह में — विशेषकर कीटनाशक, सफ़ाई रसायन, बैटरी, मिट्टी का तेल या ज़्यादा दवा खाने पर — तुरंत 112 / 108 पर कॉल करें।',
    },
    ageConsiderations: {
      en: 'Children swallowing button batteries, mosquito liquid, or household cleaners require emergency hospital care immediately even if they seem fine at first.',
      kn: 'ಮಕ್ಕಳು ಬಟನ್ ಬ್ಯಾಟರಿ, ಸೊಳ್ಳೆ ಔಷಧಿ ಅಥವಾ ಮನೆ ಸ್ವಚ್ಛಕ ದ್ರವ ಕುಡಿದರೆ ಮೊದಲು ಸಾಮಾನ್ಯವಾಗಿ ಕಂಡರೂ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಿರಿ.',
      hi: 'बच्चों द्वारा बटन बैटरी, मच्छर मारने की दवा या क्लीनर निगलने पर पहले ठीक दिखने पर भी तुरंत अस्पताल ले जाएं।',
    },
    followUpQuestions: [
      {
        id: 'q_poison_conscious',
        field: 'isConscious',
        question: {
          en: 'Is the person conscious and breathing normally?',
          kn: 'ವ್ಯಕ್ತಿ ಪ್ರಜ್ಞೆಯಲ್ಲಿದ್ದಾರೆಯೇ ಮತ್ತು ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ?',
          hi: 'क्या व्यक्ति होश में है और सामान्य सांस ले रहा है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, conscious', kn: 'ಹೌದು, ಪ್ರಜ್ಞೆ ಇದೆ', hi: 'हाँ, होश में है' } },
          { value: 'no', label: { en: 'No, drowsy/unconscious', kn: 'ಇಲ್ಲ, ಪ್ರಜ್ಞೆ ತಪ್ಪುತ್ತಿದೆ', hi: 'नहीं, बेहोश हो रहा है' } },
        ],
        ifNoBranchToProtocol: 'unconscious_breathing',
      },
    ],
    steps: [
      {
        id: 'po_1',
        stepNumber: 1,
        title: {
          en: 'Ensure Safety, Call 112 / 108, and Preserve the Container',
          kn: 'ಸುರಕ್ಷತೆ ಖಚಿತಪಡಿಸಿ, 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ಬಾಟಲಿಯನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ',
          hi: 'सुरक्षा जांचें, 112 / 108 पर कॉल करें और बोतल संभाल कर रखें',
        },
        spokenInstruction: {
          en: 'Make sure you are safe from fumes or spilled chemicals. Call 112 or 108 immediately. Do NOT make the person vomit. Keep the bottle, packet, or medicine strip to show the doctor.',
          kn: 'ವಿಷಕಾರಿ ವಾಸನೆ ಅಥವಾ ರಾಸಾಯನಿಕದಿಂದ ದೂರವಿರಿ. ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ. ವಾಂತಿ ಮಾಡಿಸಬೇಡಿ. ವೈದ್ಯರಿಗೆ ತೋರಿಸಲು ಬಾಟಲಿ ಅಥವಾ ಮಾತ್ರೆ ಪಟ್ಟಿಯನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ.',
          hi: 'धुएं या गिरे रसायन से सुरक्षित रहें। तुरंत 112 या 108 पर कॉल करें। व्यक्ति को उल्टी न कराएं। डॉक्टर को दिखाने के लिए बोतल, पैकेट या दवा का पत्ता साथ रखें।',
        },
        detailedExplanation: {
          en: 'Doctors need the exact chemical name to give the correct antidote or supportive care.',
          kn: 'ಸರಿಯಾದ ಪ್ರತಿವಿಷ (Antidote) ಚಿಕಿತ್ಸೆ ನೀಡಲು ವೈದ್ಯರಿಗೆ ರಾಸಾಯನಿಕದ ನಿಖರ ಹೆಸರು ಬೇಕಾಗುತ್ತದೆ.',
          hi: 'सही एंटीडोट या इलाज देने के लिए डॉक्टर को रसायन का सटीक नाम जानना ज़रूरी है।',
        },
        exactActions: {
          en: [
            'If inhaled gas/fumes: move the person quickly into fresh air if safe for you.',
            'If spilled on skin/eyes: remove contaminated clothes and flush skin/eyes with clean running water for 15–20 minutes.',
            'Keep the container or take a clear photo of its label.',
          ],
          kn: [
            'ಅನಿಲ ಸೇವಿಸಿದ್ದರೆ ಸುರಕ್ಷಿತವಾಗಿದ್ದರೆ ತಾಜಾ ಗಾಳಿಗೆ ಕರೆತನ್ನಿ.',
            'ಚರ್ಮ/ಕಣ್ಣಿಗೆ ಬಿದ್ದರೆ ಬಟ್ಟೆ ತೆಗೆದು 15–20 ನಿಮಿಷ ಸ್ವಚ್ಛ ನೀರಿನಿಂದ ತೊಳೆಯಿರಿ.',
            'ಬಾಟಲಿ/ಪ್ಯಾಕೆಟ್ ಲೇಬಲ್ ಅನ್ನು ಜೊತೆಯಲ್ಲಿ ತೆಗೆದುಕೊಳ್ಳಿ.',
          ],
          hi: [
            'गैस अंदर जाने पर सुरक्षित हो तो व्यक्ति को तुरंत ताज़ी हवा में लाएं।',
            'त्वचा या आंखों पर गिरने पर दूषित कपड़े हटाएं और 15–20 मिनट तक साफ़ पानी से धोएं।',
            'बोतल या पैकेट का लेबल साथ ले जाएं।',
          ],
        },
        precautions: {
          en: 'If mouth/lips are burned by chemicals, do NOT force liquids unless medical dispatch instructs small sips.',
          kn: 'ರಾಸಾಯನಿಕದಿಂದ ತುಟಿ/ಬಾಯಿ ಸುಟ್ಟಿದ್ದರೆ ವೈದ್ಯರ ಸಲಹೆ ಇಲ್ಲದೆ ಏನನ್ನೂ ಕುಡಿಸಬೇಡಿ.',
          hi: 'रसायन से मुंह जलने पर डॉक्टर की सलाह के बिना कुछ न पिलाएं।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'po_2',
        stepNumber: 2,
        title: {
          en: 'Monitor Breathing and Place on Side if Drowsy',
          kn: 'ಉಸಿರಾಟ ಗಮನಿಸಿ ಮತ್ತು ಮಂಪರಾದರೆ ಪಾರ್ಶ್ವ ಸ್ಥಿತಿಯಲ್ಲಿ ಮಲಗಿಸಿ',
          hi: 'सांस पर नज़र रखें और सुस्ती आने पर करवट लिटाएं',
        },
        spokenInstruction: {
          en: 'Stay with the person and watch their breathing continuously. If they become drowsy or unconscious while breathing normally, gently place them on their side in the recovery position.',
          kn: 'ವ್ಯಕ್ತಿಯ ಜೊತೆಯಲ್ಲಿದ್ದು ಉಸಿರಾಟವನ್ನು ನಿರಂತರವಾಗಿ ಗಮನಿಸಿ. ಮಂಪರು ಬಂದರೆ ಅಥವಾ ಪ್ರಜ್ಞೆ ತಪ್ಪಿ ಉಸಿರಾಡುತ್ತಿದ್ದರೆ ನಿಧಾನವಾಗಿ ಪಾರ್ಶ್ವ ಸ್ಥಿತಿಯಲ್ಲಿ ಮಲಗಿಸಿ.',
          hi: 'व्यक्ति के पास रहकर लगातार सांस देखते रहें। यदि वे सुस्त या बेहोश हो जाएं और सांस चल रही हो, तो धीरे से करवट के बल लिटा दें।',
        },
        detailedExplanation: {
          en: 'Side positioning keeps vomit from entering the lungs if spontaneous vomiting occurs.',
          kn: 'ವ್ಯಕ್ತಿ ತಾನಾಗಿಯೇ ವಾಂತಿ ಮಾಡಿದರೆ ಶ್ವಾಸಕೋಶಕ್ಕೆ ಹೋಗದಂತೆ ಪಾರ್ಶ್ವ ಸ್ಥಿತಿ ರಕ್ಷಿಸುತ್ತದೆ.',
          hi: 'यदि अपने आप उल्टी हो तो करवट लेटने से उल्टी फेफड़ों में नहीं जाती।',
        },
        exactActions: {
          en: [
            'Keep airway clear; wipe vomit gently from the mouth with a cloth wrapped on a finger if visible.',
            'If breathing stops, call 112 and begin CPR (use a barrier shield if corrosive chemical is on the lips; do hands-only chest compressions).',
          ],
          kn: [
            'ವಾಂತಿಯಾದರೆ ಬಟ್ಟೆಯಿಂದ ಬಾಯಿಯನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ.',
            'ಉಸಿರಾಟ ನಿಂತರೆ ತಕ್ಷಣ ಎದೆ ಒತ್ತಡ (Hands-only CPR) ಆರಂಭಿಸಿ.',
          ],
          hi: [
            'यदि उल्टी हो तो कपड़े से मुंह के बाहर साफ़ करें।',
            'यदि सांस रुक जाए तो तुरंत केवल छाती दबाने वाला सीपीआर (हैंड्स-ओनली) शुरू करें।',
          ],
        },
        precautions: {
          en: 'Avoid mouth-to-mouth contact if toxic chemicals are on the person’s mouth.',
          kn: 'ಬಾಯಿಯ ಮೇಲೆ ವಿಷಕಾರಿ ರಾಸಾಯನಿಕವಿದ್ದರೆ ಬಾಯಿಯಿಂದ ಬಾಯಿಗೆ ಉಸಿರು ನೀಡಬೇಡಿ.',
          hi: 'मुंह पर ज़हरीला रसायन लगा होने पर मुंह से मुंह लगाकर सांस न दें।',
        },
      },
    ],
    sources: [
      'NHS First Aid — Poisoning',
      'WHO Basic Emergency Care — Toxic Exposures',
      'IFRC / Red Cross First Aid — Poisoning',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'poison',
        'poisoning',
        'drank poison',
        'swallowed poison',
        'ate something poisonous',
        'took too many tablets',
        'medicine overdose',
        'swallowed chemicals',
        'swallowed a chemical',
        'swallowed some tablets',
        'drank pesticide',
        'accidentally swallowed medicine',
        'swallowed chemical',
        'pesticide',
        'bleach',
        'acid',
        'overdose',
        'rat poison',
        'phenyl',
      ],
      kn: ['ವಿಷ', 'ಕೀಟನಾಶಕ', 'ಆಸಿಡ್', 'ಮಾತ್ರೆ', 'ಫಿನಾಯಿಲ್', 'visha', 'poison'],
      hi: ['ज़हर', 'जहर', 'कीटनाशक', 'तेज़ाब', 'फिनाइल', 'दवा ज्यादा', 'zeher', 'jahar', 'poison'],
    },
  },
  {
    id: 'severe_allergic_reaction',
    code: 'L',
    severity: 'critical',
    title: {
      en: 'Severe Allergic Reaction (Suspected Anaphylaxis)',
      kn: 'ತೀವ್ರ ಅಲರ್ಜಿ ಪ್ರತಿಕ್ರಿಯೆ (ಅನಾಫಿಲ್ಯಾಕ್ಸಿಸ್ ಶಂಕೆ)',
      hi: 'गंभीर एलर्जी प्रतिक्रिया (संभावित एनाफिलैक्सिस)',
    },
    shortSummary: {
      en: 'Call 112 / 108 immediately, help use their prescribed adrenaline/epinephrine auto-injector if available, and keep them lying down (or sitting if struggling to breathe) — do NOT make them stand.',
      kn: 'ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ, ವೈದ್ಯರು ನೀಡಿರುವ ಅಡ್ರಿನಾಲಿನ್ ಇಂಜೆಕ್ಷನ್ ಇದ್ದರೆ ಸಹಾಯ ಮಾಡಿ ಮತ್ತು ಮಲಗಿಸಿ/ಕೂರಿಸಿ — ನಿಲ್ಲಿಸಬೇಡಿ ಅಥವಾ ನಡೆಸಬೇಡಿ.',
      hi: 'तुरंत 112 / 108 पर कॉल करें, यदि उनका निर्धारित एड्रेनालाईन ऑटो-इंजेक्टर हो तो लगाने में मदद करें, और उन्हें लिटाएं (या सांस में दिक्कत हो तो बिठाएं) — खड़ा न करें।',
    },
    recognitionSigns: {
      en: [
        'Rapidly worsening swelling of lips, tongue, face, or throat',
        'Hoarse voice, noisy breathing, wheezing, or difficulty swallowing',
        'Widespread itchy hives/rash, sudden dizziness, faintness, or collapse after food, medicine, or insect sting',
      ],
      kn: [
        'ತುಟಿ, ನಾಲಿಗೆ, ಮುಖ ಅಥವಾ ಗಂಟಲು ವೇಗವಾಗಿ ಊದಿಕೊಳ್ಳುವುದು',
        'ಧ್ವನಿ ಬದಲಾವಣೆ, ಸೀಟಿ ಶಬ್ದದ ಉಸಿರಾಟ ಅಥವಾ ಉಸಿರಾಡಲು ಕಷ್ಟವಾಗುವುದು',
        'ದೇಹದ ಮೇಲೆ ಕೆಂಪು ದದ್ದು/ತುರಿಕೆ, ತಲೆತಿರುಗುವಿಕೆ ಅಥವಾ ಕುಸಿಯುವುದು',
      ],
      hi: [
        'होंठ, जीभ, चेहरे या गले में तेज़ी से सूजन आना',
        'आवाज़ बैठना, घरघराहट, सांस लेने या निगलने में कठिनाई',
        'शरीर पर लाल चकत्ते/खुजली, अचानक चक्कर आना या बेहोश होना',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'Throat swelling and blood pressure drop can happen within minutes — call 112 / 108 immediately.',
        'Do NOT make the person stand up or walk, as sudden standing can trigger fatal blood pressure collapse.',
      ],
      kn: [
        'ಗಂಟಲು ಊತ ಮತ್ತು ರಕ್ತದೊತ್ತಡ ಕುಸಿತ ಕೆಲವೇ ನಿಮಿಷಗಳಲ್ಲಿ ಆಗಬಹುದು — ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
        'ವ್ಯಕ್ತಿಯನ್ನು ನಿಲ್ಲಿಸಬೇಡಿ ಅಥವಾ ನಡೆಸಬೇಡಿ — ಇದರಿಂದ ರಕ್ತದೊತ್ತಡ ಹಠಾತ್ತನೆ ಕುಸಿಯಬಹುದು.',
      ],
      hi: [
        'गले की सूजन और बीपी गिरना कुछ ही मिनटों में हो सकता है — तुरंत 112 / 108 पर कॉल करें।',
        'व्यक्ति को खड़ा होने या चलने न दें, इससे बीपी अचानक खतरनाक स्तर तक गिर सकता है।',
      ],
    },
    initialAssessment: {
      en: 'Check breathing, throat/lip swelling, dizziness, and ask immediately if they carry an adrenaline/epinephrine auto-injector.',
      kn: 'ಉಸಿರಾಟ, ತುಟಿ/ಗಂಟಲು ಊತ ಗಮನಿಸಿ ಮತ್ತು ಅವರ ಬಳಿ ತುರ್ತು ಅಲರ್ಜಿ ಇಂಜೆಕ್ಷನ್ ಇದೆಯೇ ಕೇಳಿ.',
      hi: 'सांस, होंठ/गले की सूजन जांचें और तुरंत पूछें कि क्या उनके पास एड्रेनालाईन ऑटो-इंजेक्टर है।',
    },
    doNotDo: {
      en: [
        'Do NOT make the person stand up or walk to a vehicle.',
        'Do NOT rely only on oral antihistamine tablets if breathing or throat swelling is present — emergency adrenaline/hospital care is needed.',
        'Do NOT give food or water if throat is swelling or swallowing is difficult.',
      ],
      kn: [
        'ವ್ಯಕ್ತಿಯನ್ನು ನಿಲ್ಲಿಸಿ ವಾಹನದವರೆಗೆ ನಡೆಸಬೇಡಿ.',
        'ಉಸಿರಾಟದ ತೊಂದರೆ ಅಥವಾ ಗಂಟಲು ಊತವಿದ್ದಾಗ ಕೇವಲ ಅಲರ್ಜಿ ಮಾತ್ರೆಯನ್ನೇ ನಂಬಿ ಕಾಯಬೇಡಿ.',
        'ಗಂಟಲು ಊದಿದ್ದರೆ ಆಹಾರ ಅಥವಾ ನೀರು ಕೊಡಬೇಡಿ.',
      ],
      hi: [
        'व्यक्ति को खड़ा न करें या पैदल वाहन तक न ले जाएं।',
        'सांस में दिक्कत या गले की सूजन होने पर केवल एलर्जी की गोली के भरोसे न बैठें।',
        'गला सूजने पर पानी या खाना न दें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 IMMEDIATELY for any breathing trouble, tongue/throat swelling, voice change, or dizziness after an allergen exposure.',
      kn: 'ಅಲರ್ಜಿ ನಂತರ ಉಸಿರಾಟದ ತೊಂದರೆ, ನಾಲಿಗೆ/ಗಂಟಲು ಊತ ಅಥವಾ ತಲೆತಿರುಗುವಿಕೆ ಕಂಡರೆ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'एलर्जी के बाद सांस लेने में तकलीफ़, जीभ/गले की सूजन, आवाज़ बदलने या चक्कर आने पर तुरंत 112 / 108 पर कॉल करें।',
    },
    ageConsiderations: {
      en: 'Children may become unusually quiet, irritable, or clingy before visible swelling peaks. Use a child-dose auto-injector only if prescribed for that child.',
      kn: 'ಮಕ್ಕಳಲ್ಲಿ ಊತ ಕಾಣುವ ಮೊದಲೇ ವಿಪರೀತ ಅಳು ಅಥವಾ ನಿತ್ರಾಣ ಕಾಣಿಸಬಹುದು. ಮಗುವಿಗೆ ವೈದ್ಯರು ನೀಡಿದ್ದರೆ ಮಾತ್ರ ಮಕ್ಕಳ ಪ್ರಮಾಣದ ಇಂಜೆಕ್ಷನ್ ಬಳಸಿ.',
      hi: 'बच्चों में सूजन से पहले अत्यधिक चिड़चिड़ापन या सुस्ती दिख सकती है। बच्चों के लिए निर्धारित डोज़ वाला इंजेक्टर ही उपयोग करें।',
    },
    followUpQuestions: [
      {
        id: 'q_allergy_breathing',
        field: 'isBreathingNormally',
        question: {
          en: 'Is the person struggling to breathe, or is their tongue/throat swelling?',
          kn: 'ವ್ಯಕ್ತಿಗೆ ಉಸಿರಾಡಲು ಕಷ್ಟವಾಗುತ್ತಿದೆಯೇ ಅಥವಾ ನಾಲಿಗೆ/ಗಂಟಲು ಊದಿಕೊಳ್ಳುತ್ತಿದೆಯೇ?',
          hi: 'क्या व्यक्ति को सांस लेने में कठिनाई हो रही है या जीभ/गले में सूजन आ रही है?',
        },
        quickOptions: [
          { value: 'no', label: { en: 'Struggling / swelling', kn: 'ಹೌದು, ಉಸಿರು/ಊತ ಇದೆ', hi: 'हाँ, सांस/सूजन की दिक्कत' } },
          { value: 'yes', label: { en: 'Breathing okay so far', kn: 'ಇದುವರೆಗೆ ಉಸಿರಾಟ ಸರಿ ಇದೆ', hi: 'अभी सांस ठीक है' } },
        ],
      },
    ],
    steps: [
      {
        id: 'al_1',
        stepNumber: 1,
        title: {
          en: 'Call 112 / 108 and Check for Prescribed Auto-Injector',
          kn: '112 / 108 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ವೈದ್ಯರು ನೀಡಿದ ಇಂಜೆಕ್ಷನ್ ಇದೆಯೇ ನೋಡಿ',
          hi: '112 / 108 पर कॉल करें और निर्धारित ऑटो-इंजेक्टर की जांच करें',
        },
        spokenInstruction: {
          en: 'Call 112 or 108 right now and mention suspected severe allergic reaction. Ask if the person carries a prescribed epinephrine auto-injector; if they do, help them press it firmly against the outer mid-thigh as instructed on the device.',
          kn: 'ಈಗಲೇ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ ತೀವ್ರ ಅಲರ್ಜಿ ಬಗ್ಗೆ ತಿಳಿಸಿ. ಅವರ ಬಳಿ ವೈದ್ಯರು ನೀಡಿರುವ ಅಡ್ರಿನಾಲಿನ್ ಇಂಜೆಕ್ಷನ್ ಇದ್ದರೆ, ತೊಡೆಯ ಹೊರಭಾಗದ ಮಧ್ಯದಲ್ಲಿ ಗಟ್ಟಿಯಾಗಿ ಒತ್ತಲು ಸಹಾಯ ಮಾಡಿ.',
          hi: 'अभी 112 या 108 पर कॉल करें और गंभीर एलर्जी की सूचना दें। पूछें कि क्या उनके पास निर्धारित एड्रेनालाईन ऑटो-इंजेक्टर है; यदि हाँ, तो निर्देशानुसार जांघ के बाहरी मध्य भाग में लगाने में मदद करें।',
        },
        detailedExplanation: {
          en: 'Epinephrine rapidly reverses airway swelling and dangerous blood pressure drops.',
          kn: 'ಅಡ್ರಿನಾಲಿನ್ ಔಷಧಿಯು ಗಂಟಲಿನ ಊತ ಮತ್ತು ರಕ್ತದೊತ್ತಡ ಕುಸಿತವನ್ನು ವೇಗವಾಗಿ ತಡೆಯುತ್ತದೆ.',
          hi: 'एपिनेफ्रीन गले की सूजन और गिरते ब्लड प्रेशर को तेज़ी से नियंत्रित करता है।',
        },
        exactActions: {
          en: [
            'Remove any bee stinger gently by scraping sideways if still in skin.',
            'If prescribed auto-injector is available, inject into outer mid-thigh (can go through light clothing).',
          ],
          kn: [
            'ಜೇನು ಕೊಂಡಿ ಉಳಿದಿದ್ದರೆ ಬದಿಗಿಂದ ನಿಧಾನವಾಗಿ ಉಜ್ಜಿ ತೆಗೆಯಿರಿ.',
            'ವೈದ್ಯರು ನೀಡಿದ ಇಂಜೆಕ್ಷನ್ ಇದ್ದರೆ ತೊಡೆಯ ಹೊರಭಾಗಕ್ಕೆ ನೀಡಿ.',
          ],
          hi: [
            'यदि मधुमक्खी का डंक त्वचा में हो तो किनारे से खुरच कर निकाल दें।',
            'निर्धारित ऑटो-इंजेक्टर उपलब्ध होने पर जांघ के बाहरी हिस्से में लगाएं।',
          ],
        },
        precautions: {
          en: 'Never inject into fingers, toes, or buttocks; only use an auto-injector prescribed for the patient.',
          kn: 'ಬೆರಳು ಅಥವಾ ಪೃಷ್ಠಕ್ಕೆ ನೀಡಬೇಡಿ; ರೋಗಿಗೆ ವೈದ್ಯರು ಸೂಚಿಸಿದ ಇಂಜೆಕ್ಷನ್ ಮಾತ್ರ ಬಳಸಿ.',
          hi: 'उंगलियों या कूल्हे में न लगाएं; केवल मरीज़ के लिए निर्धारित इंजेक्टर ही उपयोग करें।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'al_2',
        stepNumber: 2,
        title: {
          en: 'Position Safely and Monitor Until Ambulance Arrives',
          kn: 'ಸುರಕ್ಷಿತವಾಗಿ ಮಲಗಿಸಿ/ಕೂರಿಸಿ ಮತ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್ ಬರುವವರೆಗೆ ಗಮನಿಸಿ',
          hi: 'सुरक्षित स्थिति में रखें और एम्बुलेंस आने तक निगरानी करें',
        },
        spokenInstruction: {
          en: 'Help them stay comfortable: if they are dizzy or faint, lay them flat with legs slightly raised. If they are struggling to breathe, let them sit upright. Do not allow them to stand or walk.',
          kn: 'ತಲೆತಿರುಗುತ್ತಿದ್ದರೆ ಕಾಲುಗಳನ್ನು ಸ್ವಲ್ಪ ಮೇಲಕ್ಕೆತ್ತಿ ಸಮತಟ್ಟಾಗಿ ಮಲಗಿಸಿ. ಉಸಿರಾಡಲು ಕಷ್ಟವಾಗುತ್ತಿದ್ದರೆ ನೇರವಾಗಿ ಕೂರಿಸಿ. ನಿಲ್ಲಲು ಅಥವಾ ನಡೆಯಲು ಬಿಡಬೇಡಿ.',
          hi: 'यदि चक्कर आ रहे हों तो सीधा लिटाकर पैर थोड़े ऊपर उठाएं। यदि सांस लेने में दिक्कत हो तो सीधे बैठने दें। बिल्कुल खड़ा न होने दें।',
        },
        detailedExplanation: {
          en: 'Correct positioning protects both breathing mechanics and blood flow to the brain.',
          kn: 'ಸರಿಯಾದ ಸ್ಥಾನವು ಉಸಿರಾಟ ಮತ್ತು ಮೆದುಳಿಗೆ ರಕ್ತ ಸಂಚಾರವನ್ನು ಕಾಪಾಡುತ್ತದೆ.',
          hi: 'सही स्थिति सांस लेने और मस्तिष्क तक रक्त प्रवाह बनाए रखने में मदद करती है।',
        },
        exactActions: {
          en: [
            'Loosen tight neck or chest clothing.',
            'If unconscious and breathing, turn gently onto their side; if breathing stops, begin CPR immediately.',
          ],
          kn: [
            'ಕುತ್ತಿಗೆ ಮತ್ತು ಎದೆಯ ಬಿಗಿಯಾದ ಬಟ್ಟೆ ಸಡಿಲಿಸಿ.',
            'ಪ್ರಜ್ಞೆ ತಪ್ಪಿ ಉಸಿರಾಡುತ್ತಿದ್ದರೆ ಪಾರ್ಶ್ವ ಸ್ಥಿತಿಗೆ ತಿರುಗಿಸಿ; ಉಸಿರಾಟ ನಿಂತರೆ CPR ಆರಂಭಿಸಿ.',
          ],
          hi: [
            'गले और छाती के तंग कपड़े ढीले करें।',
            'यदि बेहोश होकर सांस चल रही हो तो करवट लिटाएं; सांस रुकने पर तुरंत सीपीआर शुरू करें।',
          ],
        },
        precautions: {
          en: 'Even if symptoms improve after medication, hospital observation is still critical because a second wave of reaction can occur hours later.',
          kn: 'ಲಕ್ಷಣಗಳು ಕಡಿಮೆಯಾದಂತೆ ಕಂಡರೂ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ತಪಾಸಣೆ ಕಡ್ಡಾಯ.',
          hi: 'लक्षण सुधरने पर भी अस्पताल में जांच ज़रूरी है क्योंकि प्रतिक्रिया दोबारा आ सकती है।',
        },
      },
    ],
    sources: [
      'NHS First Aid — Anaphylaxis',
      'IFRC / Red Cross First Aid — Severe Allergic Reaction',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'allergy',
        'allergic',
        'severe allergy',
        'anaphylaxis',
        'face swelling',
        'lips swelling',
        'lips are swollen',
        'tongue swelling',
        'throat closing',
        'cannot breathe after eating',
        'sudden allergic reaction',
        'allergy after taking medicine',
        'body swelling',
        'swelling after eating',
        'swelling after an insect bite',
        'swollen lips',
        'swollen tongue',
        'hives',
        'bee sting',
        'peanut allergy',
      ],
      kn: ['ಅಲರ್ಜಿ', 'ತುಟಿ ಊತ', 'ನಾಲಿಗೆ ಊದಿದೆ', 'ಜೇನು ಕಡಿತ', 'allergy', 'oota'],
      hi: ['एलर्जी', 'होंठ सूज', 'जीभ सूज', 'चक्ते', 'मधुमक्खी का डंक', 'allergy', 'sujan'],
    },
  },
  {
    id: 'breathing_difficulties',
    code: 'M',
    severity: 'critical',
    title: {
      en: 'Breathing Difficulties',
      kn: 'ಉಸಿರಾಟದ ತೊಂದರೆ',
      hi: 'सांस लेने में कठिनाई',
    },
    shortSummary: {
      en: 'Help the person sit upright leaning slightly forward, loosen tight clothing, help them use their own prescribed reliever inhaler if they have asthma, and call 112 / 108 if severe.',
      kn: 'ವ್ಯಕ್ತಿಯನ್ನು ಸ್ವಲ್ಪ ಮುಂದಕ್ಕೆ ಬಾಗಿ ನೇರವಾಗಿ ಕೂರಲು ಸಹಾಯ ಮಾಡಿ, ಬಿಗಿಯಾದ ಬಟ್ಟೆ ಸಡಿಲಿಸಿ, ಆಸ್ತಮಾ ಇದ್ದರೆ ಅವರ ಸ್ವಂತ ಇನ್‌ಹೇಲರ್ ಬಳಸಲು ಸಹಾಯ ಮಾಡಿ ಮತ್ತು ಗಂಭೀರವಾಗಿದ್ದರೆ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'व्यक्ति को हल्का आगे झुककर सीधे बैठने में मदद करें, तंग कपड़े ढीले करें, अस्थमा होने पर उनका अपना निर्धारित इन्हेलर लेने में मदद करें और गंभीर स्थिति में 112 / 108 पर कॉल करें।',
    },
    recognitionSigns: {
      en: [
        'Fast, shallow, or labored breathing, gasping, or wheezing sound',
        'Unable to speak a full sentence without pausing for breath',
        'Bluish/greyish lips, flaring nostrils, or chest/neck muscles pulling in',
      ],
      kn: [
        'ವೇಗದ ಅಥವಾ ಕಷ್ಟದ ಉಸಿರಾಟ, ಸೀಟಿ ಶಬ್ದ ಅಥವಾ ಉಬ್ಬಸ',
        'ಒಂದು ಪೂರ್ಣ ವಾಕ್ಯವನ್ನೂ ಉಸಿರು ತೆಗೆದುಕೊಳ್ಳದೆ ಮಾತನಾಡಲು ಸಾಧ್ಯವಾಗದಿರುವುದು',
        'ತುಟಿ ನೀಲಿಯಾಗುವುದು ಅಥವಾ ಕುತ್ತಿಗೆ/ಪಕ್ಕೆಲುಬಿನ ಸ್ನಾಯುಗಳು ಒಳಕ್ಕೆ ಎಳೆಯಲ್ಪಡುವುದು',
      ],
      hi: [
        'तेज़, उथली या मुश्किल सांस, घरघराहट या सीटी की आवाज़',
        'बिना सांस लिए एक पूरा वाक्य बोलने में असमर्थ होना',
        'होंठ नीले/फीके पड़ना या सांस लेते समय पसलियों/गले का अंदर धंसना',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'Call 112 / 108 immediately if lips turn bluish, speech is cut off, or chest pain is present.',
        'Do NOT force the person to lie flat on their back if they are struggling to breathe.',
      ],
      kn: [
        'ತುಟಿ ನೀಲಿಯಾದರೆ, ಮಾತನಾಡಲು ಆಗದಿದ್ದರೆ ಅಥವಾ ಎದೆ ನೋವಿದ್ದರೆ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
        'ಉಸಿರಾಡಲು ಕಷ್ಟಪಡುತ್ತಿರುವಾಗ ಬಲವಂತವಾಗಿ ಅಂಗಾತ ಮಲಗಿಸಬೇಡಿ.',
      ],
      hi: [
        'यदि होंठ नीले पड़ें, बोलना मुश्किल हो या सीने में दर्द हो तो तुरंत 112 / 108 पर कॉल करें।',
        'सांस में दिक्कत होने पर व्यक्ति को पीठ के बल सीधा लिटाने की कोशिश न करें।',
      ],
    },
    initialAssessment: {
      en: 'Notice whether they can speak full sentences, check for choking vs asthma/heart warning signs, and move away from smoke or dust.',
      kn: 'ಪೂರ್ಣ ವಾಕ್ಯ ಮಾತನಾಡಲು ಸಾಧ್ಯವೇ ನೋಡಿ, ಹೊಗೆ ಅಥವಾ ಧೂಳಿನಿಂದ ದೂರ ಕರೆತನ್ನಿ.',
      hi: 'देखें कि क्या वे पूरा वाक्य बोल पा रहे हैं, और धुएं या धूल से दूर ताज़ी हवा में लाएं।',
    },
    doNotDo: {
      en: [
        'Do NOT lay them flat on their back while they are struggling for air.',
        'Do NOT crowd around them — keep air flowing.',
        'Do NOT give someone else’s inhaler or unprescribed tablets.',
      ],
      kn: [
        'ಉಸಿರಾಡಲು ಕಷ್ಟಪಡುತ್ತಿರುವಾಗ ಅಂಗಾತ ಮಲಗಿಸಬೇಡಿ.',
        'ಸುತ್ತಲೂ ಜನರು ಗುಂಪುಗೂಡಬೇಡಿ — ಗಾಳಿ ಆಡುವಂತೆ ಬಿಡಿ.',
        'ಬೇರೆಯವರ ಇನ್‌ಹೇಲರ್ ಅಥವಾ ವೈದ್ಯರು ಸೂಚಿಸದ ಮಾತ್ರೆ ಕೊಡಬೇಡಿ.',
      ],
      hi: [
        'सांस फूलने पर व्यक्ति को पीठ के बल सीधा न लिटाएं।',
        'आसपास भीड़ न लगाएं — ताज़ी हवा आने दें।',
        'किसी दूसरे का इन्हेलर या बिना डॉक्टरी सलाह के गोली न दें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 immediately if breathing worsens, reliever inhaler does not help within minutes, lips look blue, or chest pain/drowsiness appears.',
      kn: 'ಉಸಿರಾಟ ತೀವ್ರವಾದರೆ, ಇನ್‌ಹೇಲರ್‌ನಿಂದ ಕಡಿಮೆಯಾಗದಿದ್ದರೆ, ತುಟಿ ನೀಲಿಯಾದರೆ ಅಥವಾ ಎದೆನೋವು/ಮಂಪರು ಕಂಡರೆ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'सांस लेने में तकलीफ़ बढ़ने, इन्हेलर से आराम न मिलने, होंठ नीले पड़ने या सीने में दर्द/सुस्ती होने पर तुरंत 112 / 108 पर कॉल करें।',
    },
    ageConsiderations: {
      en: 'In infants and young children, fast breathing, nostril flaring, ribs sucking in, or inability to feed are major red flags — seek immediate emergency care.',
      kn: 'ಶಿಶುಗಳು ಮತ್ತು ಮಕ್ಕಳಲ್ಲಿ ವೇಗದ ಉಸಿರಾಟ, ಮೂಗಿನ ಹೊಳ್ಳೆ ಅಗಲವಾಗುವುದು ಅಥವಾ ಹಾಲು ಕುಡಿಯಲಾಗದಿರುವುದು ಗಂಭೀರ ಸೂಚನೆಗಳು — ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಿರಿ.',
      hi: 'शिशुओं और छोटे बच्चों में तेज़ सांस, नथुने फूलना, पसलियाँ धंसना या दूध न पी पाना गंभीर खतरे के संकेत हैं — तुरंत अस्पताल ले जाएं।',
    },
    followUpQuestions: [
      {
        id: 'q_breath_conscious',
        field: 'isConscious',
        question: {
          en: 'Is the person still alert and able to sit upright?',
          kn: 'ವ್ಯಕ್ತಿ ಇನ್ನೂ ಎಚ್ಚರವಾಗಿದ್ದು ನೇರವಾಗಿ ಕೂರಲು ಶಕ್ತರಾಗಿದ್ದಾರೆಯೇ?',
          hi: 'क्या व्यक्ति अभी होश में है और सीधे बैठ पा रहा है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, alert', kn: 'ಹೌದು, ಎಚ್ಚರವಿದ್ದಾರೆ', hi: 'हाँ, होश में हैं' } },
          { value: 'no', label: { en: 'No, collapsing', kn: 'ಇಲ್ಲ, ಕುಸಿಯುತ್ತಿದ್ದಾರೆ', hi: 'नहीं, गिर रहे हैं' } },
        ],
        ifNoBranchToProtocol: 'cardiac_arrest_cpr',
      },
    ],
    steps: [
      {
        id: 'bd_1',
        stepNumber: 1,
        title: {
          en: 'Sit Upright, Loosen Clothing, and Keep Calm',
          kn: 'ನೇರವಾಗಿ ಕೂರಿಸಿ, ಬಟ್ಟೆ ಸಡಿಲಿಸಿ ಮತ್ತು ಶಾಂತವಾಗಿರಿಸಿ',
          hi: 'सीधे बिठाएं, कपड़े ढीले करें और शांत रखें',
        },
        spokenInstruction: {
          en: 'Help the person sit upright and lean slightly forward resting their arms on their knees or a table. Loosen tight shirts, collars, or dupattas. Ask crowds to step back for fresh air, and call 112 or 108 if breathing is severe.',
          kn: 'ವ್ಯಕ್ತಿಯನ್ನು ನೇರವಾಗಿ ಕೂರಿಸಿ ಮೊಣಕಾಲು ಅಥವಾ ಮೇಜಿನ ಮೇಲೆ ಕೈ ಇಟ್ಟು ಸ್ವಲ್ಪ ಮುಂದಕ್ಕೆ ಬಾಗಲು ಸಹಾಯ ಮಾಡಿ. ಬಿಗಿಯಾದ ಬಟ್ಟೆ ಸಡಿಲಿಸಿ, ಸುತ್ತಲಿನ ಜನರನ್ನು ದೂರ ಸರಿಸಿ ತಾಜಾ ಗಾಳಿ ಬರುವಂತೆ ಮಾಡಿ. ತೀವ್ರವಾಗಿದ್ದರೆ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
          hi: 'व्यक्ति को सीधे बिठाकर घुटनों या मेज़ पर हाथ टिकाते हुए हल्का आगे झुकने में मदद करें। तंग कपड़े व कॉलर ढीले करें, भीड़ को पीछे हटाएं ताकि ताज़ी हवा मिले, और गंभीर स्थिति में 112 या 108 पर कॉल करें।',
        },
        detailedExplanation: {
          en: 'Leaning slightly forward with arm support uses shoulder muscles to expand the ribcage and reduces panic, which lowers oxygen demand.',
          kn: 'ಮುಂದಕ್ಕೆ ಬಾಗಿ ಕೂರುವುದರಿಂದ ಶ್ವಾಸಕೋಶಕ್ಕೆ ಹೆಚ್ಚು ಜಾಗ ಸಿಕ್ಕು ಉಸಿರಾಟ ಸುಲಭವಾಗುತ್ತದೆ.',
          hi: 'आगे झुककर बैठने से फेफड़ों को फैलने में आसानी होती है और घबराहट कम होने से ऑक्सीजन की खपत घटती है।',
        },
        exactActions: {
          en: [
            'Support them in an upright or tripod sitting position.',
            'Move away from smoke, dust, or chemical fumes.',
            'Encourage slow, steady breaths (breathe in gently, blow out gently).',
          ],
          kn: [
            'ಕೂರಲು ಆಧಾರ ಕೊಡಿ; ಮಲಗಿಸಬೇಡಿ.',
            'ಹೊಗೆ ಅಥವಾ ಧೂಳಿನಿಂದ ದೂರವಿರಿ.',
            'ನಿಧಾನವಾಗಿ ಉಸಿರಾಡಲು ಶಾಂತವಾಗಿ ಮಾರ್ಗದರ್ಶನ ನೀಡಿ.',
          ],
          hi: [
            'सीधे बैठने में सहारा दें; लिटाएं नहीं।',
            'धुएं या धूल से दूर खुली हवा में रखें।',
            'धीरे-धीरे शांत होकर सांस लेने के लिए प्रोत्साहित करें।',
          ],
        },
        precautions: {
          en: 'If chest pain radiates to arm/jaw/back or sweat pours heavily, treat as a possible cardiac emergency and dial 112 / 108 immediately.',
          kn: 'ಎದೆನೋವು ಅಥವಾ ತೀವ್ರ ಬೆವರು ಇದ್ದರೆ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
          hi: 'यदि सीने में दर्द या अत्यधिक पसीना हो तो तुरंत 112 / 108 पर कॉल करें।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'bd_2',
        stepNumber: 2,
        title: {
          en: 'Assist With Prescribed Reliever Inhaler and Monitor',
          kn: 'ವೈದ್ಯರು ನೀಡಿದ ಇನ್‌ಹೇಲರ್ ಬಳಸಲು ಸಹಾಯ ಮಾಡಿ ಮತ್ತು ಗಮನಿಸಿ',
          hi: 'निर्धारित इन्हेलर लेने में मदद करें और निगरानी रखें',
        },
        spokenInstruction: {
          en: 'Ask if they carry their own prescribed asthma or breathing reliever inhaler. Help them shake and use it slowly (with a spacer if available). If breathing does not ease within minutes, call 112 or 108 immediately.',
          kn: 'ಅವರ ಬಳಿ ವೈದ್ಯರು ನೀಡಿರುವ ಆಸ್ತಮಾ ಇನ್‌ಹೇಲರ್ ಇದ್ದರೆ ಬಳಸಲು ಸಹಾಯ ಮಾಡಿ. ಕೆಲವೇ ನಿಮಿಷಗಳಲ್ಲಿ ಸುಧಾರಿಸದಿದ್ದರೆ ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
          hi: 'पूछें कि क्या उनके पास उनका अपना अस्थमा इन्हेलर है। उसे हिलाकर धीरे से लेने में मदद करें। यदि कुछ मिनटों में आराम न मिले तो तुरंत 112 या 108 पर कॉल करें।',
        },
        detailedExplanation: {
          en: 'Prescribed bronchodilator inhalers relax tight airways quickly during an asthma flare.',
          kn: 'ನಿರ್ದಿಷ್ಟ ಇನ್‌ಹೇಲರ್ ಸಂಕುಚಿತಗೊಂಡ ಶ್ವಾಸನಾಳವನ್ನು ಬೇಗನೆ ತೆರೆಯುತ್ತದೆ.',
          hi: 'निर्धारित रिलीवर इन्हेलर सिकुड़ी हुई सांस की नलियों को जल्दी खोलता है।',
        },
        exactActions: {
          en: [
            'Help administer their prescribed reliever inhaler as directed.',
            'Watch closely until emergency help arrives; if they stop breathing, start CPR.',
          ],
          kn: [
            'ಅವರ ಸ್ವಂತ ಇನ್‌ಹೇಲರ್ ಬಳಸಲು ಸಹಾಯ ಮಾಡಿ.',
            'ಸಹಾಯ ಬರುವವರೆಗೆ ನಿರಂತರ ಗಮನಿಸಿ; ಉಸಿರಾಟ ನಿಂತರೆ CPR ಆರಂಭಿಸಿ.',
          ],
          hi: [
            'निर्देशानुसार उनका निर्धारित इन्हेलर लेने में मदद करें।',
            'मदद आने तक नज़र रखें; सांस रुकने पर तुरंत सीपीआर शुरू करें।',
          ],
        },
        precautions: {
          en: 'Do not delay calling 112 / 108 waiting for an inhaler to work if symptoms are severe.',
          kn: 'ತೀವ್ರ ತೊಂದರೆಯಿದ್ದರೆ ಇನ್‌ಹೇಲರ್ ಪರಿಣಾಮಕ್ಕಾಗಿ ಕಾಯುತ್ತಾ 112 ಕರೆ ತಡಮಾಡಬೇಡಿ.',
          hi: 'गंभीर लक्षणों में इन्हेलर के असर का इंतज़ार करते हुए 112 कॉल में देरी न करें।',
        },
      },
    ],
    sources: [
      'NHS First Aid — Asthma Attack & Breathing Difficulties',
      'WHO Basic Emergency Care — Difficulty in Breathing',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'difficulty breathing',
        'cannot breathe',
        'cannot breathe properly',
        'cant breathe',
        'breathing problem',
        'shortness of breath',
        'gasping for air',
        'asthma',
        'asthma attack',
        'breathing heavily',
        'struggling to breathe',
        'wheezing',
        'wheezing sound',
        'suffocating',
        'breathless',
      ],
      kn: ['ಉಸಿರಾಟದ ತೊಂದರೆ', 'ಉಸಿರು ಕಟ್ಟುತ್ತಿದೆ', 'ಆಸ್ತಮಾ', 'ಉಬ್ಬಸ', 'usirata', 'asthma', 'breathing'],
      hi: ['सांस लेने में तकलीफ', 'सांस फूलना', 'दमा', 'अस्थमा', 'दम घुट', 'saans', 'asthma', 'breathing'],
    },
  },
  {
    id: 'road_accidents',
    code: 'N',
    severity: 'critical',
    title: {
      en: 'Road Accidents (Traffic Trauma)',
      kn: 'ರಸ್ತೆ ಅಪಘಾತ (ಟ್ರಾಫಿಕ್ ಅಪಘಾತ)',
      hi: 'सड़क दुर्घटना (रोड एक्सीडेंट)',
    },
    shortSummary: {
      en: 'Secure the crash scene against oncoming traffic, call 112 / 108 with exact location, do NOT drag victims or remove helmets unnecessarily, and control severe bleeding and airway safely.',
      kn: 'ಮುಂಬರುವ ವಾಹನಗಳಿಂದ ಅಪಘಾತದ ಸ್ಥಳವನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸಿ, 112 / 108 ಗೆ ನಿಖರ ಸ್ಥಳ ತಿಳಿಸಿ, ಅನಗತ್ಯವಾಗಿ ಗಾಯಾಳುವನ್ನು ಎಳೆಯಬೇಡಿ ಅಥವಾ ಹೆಲ್ಮೆಟ್ ತೆಗೆಯಬೇಡಿ, ತೀವ್ರ ರಕ್ತಸ್ರಾವ ಮತ್ತು ಉಸಿರಾಟ ಗಮನಿಸಿ.',
      hi: 'आने वाले ट्रैफिक से दुर्घटना स्थल को सुरक्षित करें, सटीक स्थान के साथ 112 / 108 पर कॉल करें, घायलों को अनावश्यक न खींचें व हेलमेट न उतारें, और तेज़ खून व सांस संभालें।',
    },
    recognitionSigns: {
      en: [
        'Motorcycle, car, bus, or pedestrian collision',
        'Possible hidden internal injuries, spinal trauma, fractures, bleeding, or unconsciousness',
      ],
      kn: [
        'ಬೈಕ್, ಕಾರು, ಬಸ್ ಅಥವಾ ಪಾದಚಾರಿ ಅಪಘಾತ',
        'ಒಳಗಿನ ಗಾಯಗಳು, ಬೆನ್ನುಮೂಳೆ ಗಾಯ, ಮೂಳೆ ಮುರಿತ, ರಕ್ತಸ್ರಾವ ಅಥವಾ ಪ್ರಜ್ಞಾಹೀನತೆ',
      ],
      hi: [
        'बाइक, कार, बस या पैदल यात्री की टक्कर',
        'अंदरूनी चोट, रीढ़ की चोट, फ्रैक्चर, रक्तस्राव या बेहोशी की संभावना',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'Secondary crashes kill rescuers — turn on hazard lights, place warning triangles/branches well ahead, and stay visible.',
        'Check for leaking petrol/diesel, sparks, or fallen electric wires before approaching.',
        'Do NOT pull riders’ helmets off or lift victims into autos unless fire/traffic poses immediate threat.',
      ],
      kn: [
        'ಮತ್ತೊಂದು ವಾಹನ ಡಿಕ್ಕಿ ಹೊಡೆಯುವ ಅಪಾಯ ತಪ್ಪಿಸಲು ಹಜಾರ್ಡ್ ಲೈಟ್ ಹಾಕಿ ಮತ್ತು ದೂರದಲ್ಲೇ ಎಚ್ಚರಿಕೆ ಗುರುತು ಇಡಿ.',
        'ಪೆಟ್ರೋಲ್ ಸೋರಿಕೆ, ಬೆಂಕಿ ಕಿಡಿ ಅಥವಾ ಬಿದ್ದ ವಿದ್ಯುತ್ ತಂತಿಗಳಿಲ್ಲವೇ ಗಮನಿಸಿ.',
        'ಬೆಂಕಿ ಅಪಾಯ ಇಲ್ಲದಿದ್ದರೆ ಗಾಯಾಳುವನ್ನು ಎಳೆಯಬೇಡಿ ಮತ್ತು ಹೆಲ್ಮೆಟ್ ತೆಗೆಯಬೇಡಿ.',
      ],
      hi: [
        'दूसरी टक्कर से बचने के लिए हैज़र्ड लाइट जलाएं और दूर से चेतावनी संकेत रखें।',
        'पास जाने से पहले पेट्रोल रिसाव, चिंगारी या गिरे बिजली के तारों की जांच करें।',
        'आग या तत्काल खतरे के बिना घायलों को न खींचें और न ही हेलमेट उतारें।',
      ],
    },
    initialAssessment: {
      en: 'Ensure traffic & fire safety first, dial 112 / 108, then check who is unresponsive, not breathing, or bleeding heavily.',
      kn: 'ಮೊದಲು ವಾಹನ ಮತ್ತು ಬೆಂಕಿ ಸುರಕ್ಷತೆ ನೋಡಿ, 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ, ನಂತರ ಯಾರು ಪ್ರಜ್ಞೆ ತಪ್ಪಿದ್ದಾರೆ ಅಥವಾ ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವವಾಗುತ್ತಿದೆ ಎಂದು ಪರೀಕ್ಷಿಸಿ.',
      hi: 'पहले ट्रैफिक व आग से सुरक्षा सुनिश्चित करें, 112 / 108 पर कॉल करें, फिर देखें कि कौन बेहोश है, सांस नहीं ले रहा या भारी खून बह रहा है।',
    },
    doNotDo: {
      en: [
        'Do NOT remove a motorcyclist’s helmet unless they are unconscious, vomiting/not breathing, and you know how to support the neck.',
        'Do NOT crowd around victims or drag them out of vehicles unless there is fire or traffic danger.',
        'Do NOT pour water into an injured person’s mouth.',
      ],
      kn: [
        'ಉಸಿರಾಟ ಕಟ್ಟದ ಹೊರತು ಬೈಕ್ ಸವಾರರ ಹೆಲ್ಮೆಟ್ ತೆಗೆಯಬೇಡಿ.',
        'ಬೆಂಕಿ ಅಪಾಯ ಇಲ್ಲದಿದ್ದರೆ ಗಾಯಾಳುವನ್ನು ಎಳೆದು ಹೊರತರಬೇಡಿ ಮತ್ತು ಸುತ್ತಲೂ ಗುಂಪು ಸೇರಬೇಡಿ.',
        'ಗಾಯಾಳುವಿನ ಬಾಯಿಗೆ ನೀರು ಹಾಕಬೇಡಿ.',
      ],
      hi: [
        'सांस बंद होने की आपात स्थिति के बिना मोटरसाइकिल सवार का हेलमेट न उतारें।',
        'आग या खतरे के बिना घायल को गाड़ी से न खींचें और भीड़ न लगाएं।',
        'घायल व्यक्ति के मुंह में पानी न डालें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 (and 1033 on Indian National Highways) immediately. Under India’s Good Samaritan Law, helpers assisting accident victims are legally protected from harassment.',
      kn: 'ತಕ್ಷಣ 112 / 108 (ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿಯಲ್ಲಿ 1033) ಗೆ ಕರೆ ಮಾಡಿ. ಭಾರತದ ಗುಡ್ ಸಮರಿಟನ್ ಕಾನೂನಿನಡಿ ಸಹಾಯ ಮಾಡುವವರಿಗೆ ಕಾನೂನು ರಕ್ಷಣೆ ಇದೆ.',
      hi: 'तुरंत 112 / 108 (राष्ट्रीय राजमार्ग पर 1033) पर कॉल करें। भारत के गुड समैरिटन कानून के तहत मदद करने वाले नागरिकों को कानूनी सुरक्षा प्राप्त है।',
    },
    ageConsiderations: {
      en: 'Check inside vehicles for infants or small children strapped in rear seats who may be silent or hidden.',
      kn: 'ವಾಹನದ ಹಿಂದಿನ ಸೀಟುಗಳಲ್ಲಿ ಶಿಶುಗಳು ಅಥವಾ ಚಿಕ್ಕ ಮಕ್ಕಳು ಸಿಲುಕಿದ್ದಾರೆಯೇ ಎಂದು ಗಮನಿಸಿ.',
      hi: 'गाड़ी की पिछली सीटों पर शिशुओं या छोटे बच्चों की भी जांच करें जो चुप या छिपे हो सकते हैं।',
    },
    followUpQuestions: [
      {
        id: 'q_road_conscious',
        field: 'isConscious',
        question: {
          en: 'Is the injured person conscious and breathing?',
          kn: 'ಗಾಯಗೊಂಡ ವ್ಯಕ್ತಿ ಪ್ರಜ್ಞೆಯಲ್ಲಿದ್ದಾರೆಯೇ ಮತ್ತು ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ?',
          hi: 'क्या घायल व्यक्ति होश में है और सांस ले रहा है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Conscious & breathing', kn: 'ಪ್ರಜ್ಞೆ ಮತ್ತು ಉಸಿರಾಟ ಇದೆ', hi: 'होश में और सांस चल रही है' } },
          { value: 'no', label: { en: 'Unconscious', kn: 'ಪ್ರಜ್ಞೆ ಇಲ್ಲ', hi: 'बेहोश हैं' } },
        ],
        ifNoBranchToProtocol: 'unconscious_breathing',
      },
      {
        id: 'q_road_bleeding',
        field: 'hasSevereBleeding',
        question: {
          en: 'Is there heavy bleeding anywhere?',
          kn: 'ಎಲ್ಲಾದರೂ ತೀವ್ರ ರಕ್ತಸ್ರಾವವಾಗುತ್ತಿದೆಯೇ?',
          hi: 'क्या कहीं से भारी खून बह रहा है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, heavy bleeding', kn: 'ಹೌದು, ತೀವ್ರ ರಕ್ತಸ್ರಾವ', hi: 'हाँ, भारी खून बह रहा है' } },
          { value: 'no', label: { en: 'No heavy bleeding', kn: 'ಇಲ್ಲ, ತೀವ್ರ ರಕ್ತಸ್ರಾವವಿಲ್ಲ', hi: 'नहीं, भारी खून नहीं' } },
        ],
        ifYesBranchToProtocol: 'severe_bleeding',
      },
    ],
    steps: [
      {
        id: 'ra_1',
        stepNumber: 1,
        title: {
          en: 'Secure Scene, Turn Off Ignition, and Call 112 / 108',
          kn: 'ಸ್ಥಳ ಸುರಕ್ಷಿತಗೊಳಿಸಿ, ಇಂಜಿನ್ ಆಫ್ ಮಾಡಿ ಮತ್ತು 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ',
          hi: 'स्थल सुरक्षित करें, इंजन बंद करें और 112 / 108 पर कॉल करें',
        },
        spokenInstruction: {
          en: 'Stay safe from moving traffic. Park safely, switch on hazard lights, and ask bystanders to warn oncoming vehicles. Turn off the crashed vehicle ignition if safe, and call 112 or 108 immediately.',
          kn: 'ಚಲಿಸುವ ವಾಹನಗಳಿಂದ ಸುರಕ್ಷಿತವಾಗಿರಿ. ಹಜಾರ್ಡ್ ಲೈಟ್ ಹಾಕಿ ಬರುವ ವಾಹನಗಳಿಗೆ ಎಚ್ಚರಿಕೆ ನೀಡಲು ಹೇಳಿ. ಸುರಕ್ಷಿತವಾಗಿದ್ದರೆ ಅಪಘಾತವಾದ ವಾಹನದ ಇಂಜಿನ್ ಆಫ್ ಮಾಡಿ ಮತ್ತು ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
          hi: 'चलते ट्रैफिक से सुरक्षित रहें। हैज़र्ड लाइट चालू करें और राहगीरों से आने वाले वाहनों को रोकने/चेतावनी देने को कहें। सुरक्षित हो तो दुर्घटनाग्रस्त गाड़ी का इंजन बंद करें और तुरंत 112 या 108 पर कॉल करें।',
        },
        detailedExplanation: {
          en: 'Preventing fire and secondary collisions protects both victims and rescuers.',
          kn: 'ಬೆಂಕಿ ಮತ್ತು ಎರಡನೇ ಅಪಘಾತ ತಡೆಯುವುದು ಎಲ್ಲರ ಜೀವ ಉಳಿಸುತ್ತದೆ.',
          hi: 'आग और दूसरी टक्कर से बचाव पीड़ित और मददगार दोनों की जान बचाता है।',
        },
        exactActions: {
          en: [
            'Ensure no smoking or open flames near fuel spills.',
            'Dial 112 / 108 (or 1033 on National Highways) and share nearest milestone or landmark.',
            'Keep crowds back so air reaches the injured person.',
          ],
          kn: [
            'ಪೆಟ್ರೋಲ್ ಸೋರಿಕೆ ಬಳಿ ಬೆಂಕಿ ಅಥವಾ ಧೂಮಪಾನ ತಡೆಯಿರಿ.',
            '112 / 108 ಗೆ ಕರೆ ಮಾಡಿ ಹತ್ತಿರದ ಲ್ಯಾಂಡ್‌ಮಾರ್ಕ್ ತಿಳಿಸಿ.',
            'ಗಾಯಾಳುವಿನ ಸುತ್ತ ಜನರು ಗುಂಪುಗೂಡದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.',
          ],
          hi: [
            'ईंधन रिसाव के पास माचिस, सिगरेट या चिंगारी न होने दें।',
            '112 / 108 (या हाईवे पर 1033) पर कॉल कर सटीक जगह बताएं।',
            'घायल के चारों ओर भीड़ न लगने दें।',
          ],
        },
        precautions: {
          en: 'Never pull victims out unless fire, submerging water, or unavoidable traffic threatens them.',
          kn: 'ಬೆಂಕಿ ಅಥವಾ ತಕ್ಷಣದ ಅಪಾಯ ಇಲ್ಲದಿದ್ದರೆ ವಾಹನದಿಂದ ಎಳೆಯಬೇಡಿ.',
          hi: 'आग या डूबने जैसा सीधा खतरा न हो तो घायल को गाड़ी से बाहर न खींचें।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'ra_2',
        stepNumber: 2,
        title: {
          en: 'Check Breathing, Stabilize Head/Neck, and Stop Heavy Bleeding',
          kn: 'ಉಸಿರಾಟ ಪರೀಕ್ಷಿಸಿ, ತಲೆ/ಕುತ್ತಿಗೆ ಸ್ಥಿರವಾಗಿಡಿ ಮತ್ತು ತೀವ್ರ ರಕ್ತಸ್ರಾವ ನಿಲ್ಲಿಸಿ',
          hi: 'सांस जांचें, सिर/गर्दन स्थिर रखें और भारी खून रोकें',
        },
        spokenInstruction: {
          en: 'Do not move their head, neck, or back, and leave motorcycle helmets on if they are breathing. Check if they are conscious and breathing normally, and press firmly with a clean cloth on any heavy bleeding.',
          kn: 'ತಲೆ, ಕುತ್ತಿಗೆ ಮತ್ತು ಬೆನ್ನನ್ನು ಕದಲಿಸಬೇಡಿ; ಉಸಿರಾಡುತ್ತಿದ್ದರೆ ಹೆಲ್ಮೆಟ್ ತೆಗೆಯಬೇಡಿ. ಪ್ರಜ್ಞೆ ಮತ್ತು ಉಸಿರಾಟ ಪರಿಶೀಲಿಸಿ, ತೀವ್ರ ರಕ್ತಸ್ರಾವವಿದ್ದರೆ ಸ್ವಚ್ಛ ಬಟ್ಟೆಯಿಂದ ಗಟ್ಟಿಯಾಗಿ ಒತ್ತಿ ಹಿಡಿಯಿರಿ.',
          hi: 'सिर, गर्दन और पीठ को न हिलाएं; यदि सांस चल रही हो तो हेलमेट लगे रहने दें। होश व सांस जांचें और भारी खून बहने पर साफ़ कपड़े से मज़बूत दबाव डालें।',
        },
        detailedExplanation: {
          en: 'Stopping severe bleeding and protecting the spine while waiting for trauma ambulance care gives the highest survival outcome.',
          kn: 'ಬೆನ್ನುಮೂಳೆ ರಕ್ಷಿಸಿ ತೀವ್ರ ರಕ್ತಸ್ರಾವ ತಡೆಯುವುದು ಅಪಘಾತದಲ್ಲಿ ಅತ್ಯಂತ ಮುಖ್ಯ.',
          hi: 'रीढ़ को बचाते हुए तेज़ खून बहना रोकना दुर्घटना में जीवन बचाने का सबसे महत्वपूर्ण कदम है।',
        },
        exactActions: {
          en: [
            'Apply firm continuous direct pressure to heavy bleeding without twisting the spine.',
            'Keep the injured person warm and calm until 112 / 108 ambulance arrives.',
          ],
          kn: [
            'ಬೆನ್ನು ಕದಲಿಸದೆ ಗಾಯದ ಮೇಲೆ ಗಟ್ಟಿಯಾದ ನೇರ ಒತ್ತಡ ಹಾಕಿ.',
            '112 / 108 ಬರುವವರೆಗೆ ಧೈರ್ಯ ತುಂಬಿ ಬೆಚ್ಚಗಿಡಿ.',
          ],
          hi: [
            'रीढ़ हिलाए बिना भारी रक्तस्राव पर सीधा मज़बूत दबाव डालें।',
            '112 / 108 एम्बुलेंस आने तक व्यक्ति को ढांढस बंधाएं और गर्म रखें।',
          ],
        },
        precautions: {
          en: 'Watch continuously for sudden unconsciousness or breathing stopping.',
          kn: 'ಹಠಾತ್ತನೆ ಪ್ರಜ್ಞೆ ತಪ್ಪುವ ಅಥವಾ ಉಸಿರಾಟ ನಿಲ್ಲುವ ಲಕ್ಷಣಗಳ ಮೇಲೆ ನಿಗಾ ಇಡಿ.',
          hi: 'अचानक बेहोशी या सांस रुकने के संकेतों पर लगातार नज़र रखें।',
        },
      },
    ],
    sources: [
      'MoRTH / MoHFW India Good Samaritan & Trauma First-Aid Guidelines',
      'WHO Basic Emergency Care — Road Traffic Trauma',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'accident',
        'road accident',
        'bike accident',
        'car accident',
        'bus accident',
        'vehicle hit',
        'hit by a car',
        'hit a person',
        'truck hit someone',
        'motorcycle crash',
        'fell from bike',
        'fell from a moving motorcycle',
        'person injured on road',
        'crash',
        'car crash',
        'hit by vehicle',
        'helmet',
        'collision',
      ],
      kn: ['ಅಪಘಾತ', 'ರಸ್ತೆ ಅಪಘಾತ', 'ಬೈಕ್', 'ಕಾರು', 'ಡಿಕ್ಕಿ', 'apaghata', 'accident'],
      hi: ['एक्सीडेंट', 'सड़क दुर्घटना', 'टक्कर', 'बाइक गिर', 'गाड़ी से टक्कर', 'accident', 'durghatna'],
    },
  },
  {
    id: 'heart_attack',
    code: 'O',
    severity: 'critical',
    title: {
      en: 'Suspected Heart Attack (Chest Pain)',
      kn: 'ಹೃದಯಾಘಾತ ಶಂಕೆ (ಎದೆನೋವು)',
      hi: 'संभावित हार्ट अटैक (सीने में दर्द)',
    },
    shortSummary: {
      en: 'Call 112 / 108 immediately, keep the person completely still in a comfortable half-sitting position, loosen tight clothing, and monitor breathing continuously (switch to CPR if unresponsive and not breathing).',
      kn: 'ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ, ವ್ಯಕ್ತಿಯನ್ನು ಸಂಪೂರ್ಣ ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ಅರ್ಧ-ಕುಳಿತ ಸ್ಥಿತಿಯಲ್ಲಿ ಇರಿಸಿ, ಬಿಗಿಯಾದ ಬಟ್ಟೆ ಸಡಿಲಿಸಿ ಮತ್ತು ಉಸಿರಾಟವನ್ನು ನಿರಂತರವಾಗಿ ಗಮನಿಸಿ (ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ಉಸಿರಾಟ ನಿಂತರೆ ತಕ್ಷಣ CPR ಆರಂಭಿಸಿ).',
      hi: 'तुरंत 112 / 108 पर कॉल करें, व्यक्ति को पूरी तरह शांत कर आरामदायक आधी-बैठी स्थिति में रखें, तंग कपड़े ढीले करें और लगातार सांस जांचें (बेहोशी व सांस रुकने पर तुरंत सीपीआर शुरू करें)।',
    },
    recognitionSigns: {
      en: [
        'Crushing, squeezing, tightness, or heavy pressure in the center of the chest lasting more than a few minutes',
        'Pain spreading to the left or both arms, shoulder, neck, jaw, back, or upper stomach',
        'Cold sweat, shortness of breath, dizziness, nausea/vomiting, or sudden extreme weakness',
      ],
      kn: [
        'ಎದೆಯ ಮಧ್ಯಭಾಗದಲ್ಲಿ ಒತ್ತಡ, ಬಿಗಿತ, ಭಾರ ಅಥವಾ ತೀವ್ರ ನೋವು ಕೆಲವು ನಿಮಿಷಗಳಿಗಿಂತ ಹೆಚ್ಚು ಕಾಲ ಇರುವುದು',
        'ಎಡಗೈ ಅಥವಾ ಎರಡೂ ತೋಳುಗಳು, ಭುಜ, ಕುತ್ತಿಗೆ, ದವಡೆ, ಬೆನ್ನು ಅಥವಾ ಹೊಟ್ಟೆಯ ಮೇಲ್ಭಾಗಕ್ಕೆ ನೋವು ಹರಡುವುದು',
        'ತಣ್ಣನೆ ಬೆವರು, ಉಸಿರಾಟದ ತೊಂದರೆ, ತಲೆತಿರುಗುವಿಕೆ, ವಾಕರಿಕೆ ಅಥವಾ ಹಠಾತ್ ದೌರ್ಬಲ್ಯ',
      ],
      hi: [
        'सीने के बीच में दबाव, जकड़न, भारीपन या चुभन वाला दर्द जो कुछ मिनटों से अधिक रहे',
        'दर्द का बाएं या दोनों बाजुओं, कंधे, गर्दन, जबड़े, पीठ या पेट के ऊपरी हिस्से तक फैलना',
        'ठंडा पसीना आना, सांस फूलना, चक्कर आना, जी मिचलाना या अचानक अत्यधिक कमज़ोरी',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'Do NOT wait to see if chest pain goes away, and do NOT treat severe chest pressure or sweating as simple gas or acidity.',
        'Do NOT let the person walk, climb stairs, or drive themselves to the hospital — physical exertion strains the heart.',
        'If they suddenly collapse, become unresponsive, and stop breathing normally, switch immediately to CPR.',
      ],
      kn: [
        'ನೋವು ತಾನಾಗಿಯೇ ಕಡಿಮೆಯಾಗುತ್ತದೆ ಎಂದು ಕಾಯಬೇಡಿ; ಎದೆ ಬಿಗಿತ ಮತ್ತು ಬೆವರನ್ನು ಕೇವಲ ಗ್ಯಾಸ್ಟ್ರಿಕ್ ಎಂದು ನಿರ್ಲಕ್ಷಿಸಬೇಡಿ.',
        'ವ್ಯಕ್ತಿಯನ್ನು ನಡೆದಾಡಲು, ಮೆಟ್ಟಿಲು ಹತ್ತಲು ಅಥವಾ ಸ್ವತಃ ವಾಹನ ಚಲಾಯಿಸಲು ಬಿಡಬೇಡಿ — ದೈಹಿಕ ಶ್ರಮ ಹೃದಯದ ಮೇಲೆ ಒತ್ತಡ ಹಾಕುತ್ತದೆ.',
        'ಹಠಾತ್ತನೆ ಪ್ರಜ್ಞೆ ತಪ್ಪಿ ಉಸಿರಾಟ ನಿಂತರೆ ತಕ್ಷಣ CPR ಆರಂಭಿಸಿ.',
      ],
      hi: [
        'दर्द अपने आप ठीक होने का इंतज़ार न करें और सीने में दबाव व पसीने को सामान्य गैस या एसिडिटी समझकर न टालें।',
        'व्यक्ति को चलने, सीढ़ियाँ चढ़ने या खुद गाड़ी चलाने न दें — शारीरिक मेहनत से हृदय पर दबाव बढ़ता है।',
        'यदि व्यक्ति अचानक बेहोश हो जाए और सामान्य सांस रुक जाए, तो तुरंत सीपीआर शुरू करें।',
      ],
    },
    initialAssessment: {
      en: 'Check if the person is conscious and breathing normally, dial 112 / 108 on speakerphone, and keep them completely at rest.',
      kn: 'ವ್ಯಕ್ತಿ ಪ್ರಜ್ಞೆಯಲ್ಲಿದ್ದಾರೆಯೇ ಮತ್ತು ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ ಪರಿಶೀಲಿಸಿ, ಸ್ಪೀಕರ್‌ಫೋನ್‌ನಲ್ಲಿ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ, ಮತ್ತು ಸಂಪೂರ್ಣ ವಿಶ್ರಾಂತಿ ನೀಡಿ.',
      hi: 'जांचें कि व्यक्ति होश में है और सामान्य सांस ले रहा है, स्पीकरफ़ोन पर 112 / 108 पर कॉल करें, और उन्हें पूरी तरह आराम से बिठाएं।',
    },
    doNotDo: {
      en: [
        'Do NOT allow the person to walk, exert themselves, or drive to the hospital.',
        'Do NOT give food, water, tea/coffee, or painkillers like ibuprofen/diclofenac.',
        'Do NOT give anything by mouth if the person is drowsy, confused, or unconscious.',
        'Do NOT leave the person alone at any time while waiting for the ambulance.',
      ],
      kn: [
        'ವ್ಯಕ್ತಿಯನ್ನು ನಡೆದಾಡಲು, ಶ್ರಮಪಡಲು ಅಥವಾ ಸ್ವತಃ ಆಸ್ಪತ್ರೆಗೆ ವಾಹನ ಚಲಾಯಿಸಲು ಬಿಡಬೇಡಿ.',
        'ಆಹಾರ, ನೀರು, ಚಹಾ/ಕಾಫಿ ಅಥವಾ ಸಾಮಾನ್ಯ ನೋವು ನಿವಾರಕ ಮಾತ್ರೆಗಳನ್ನು (ibuprofen ಇತ್ಯಾದಿ) ಕೊಡಬೇಡಿ.',
        'ವ್ಯಕ್ತಿ ಮಂಪರಿನಲ್ಲಿದ್ದರೆ ಅಥವಾ ಪ್ರಜ್ಞಾಹೀನರಾಗಿದ್ದರೆ ಬಾಯಿಗೆ ಏನನ್ನೂ ಹಾಕಬೇಡಿ.',
        'ಆಂಬ್ಯುಲೆನ್ಸ್ ಬರುವವರೆಗೆ ವ್ಯಕ್ತಿಯನ್ನು ಒಬ್ಬರೇ ಬಿಟ್ಟು ಹೋಗಬೇಡಿ.',
      ],
      hi: [
        'व्यक्ति को चलने, कोई मेहनत करने या खुद गाड़ी चलाकर अस्पताल जाने न दें।',
        'खाना, पानी, चाय/कॉफी या सामान्य दर्द निवारक दवाएं (जैसे इबुप्रोफेन) न दें।',
        'यदि व्यक्ति सुस्त, भ्रमित या बेहोश हो तो मुंह में कुछ भी न डालें।',
        'एम्बुलेंस आने तक व्यक्ति को किसी भी पल अकेला न छोड़ें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 IMMEDIATELY for any suspected heart attack symptoms. Early cardiac care within the first hour saves heart muscle and life.',
      kn: 'ಹೃದಯಾಘಾತದ ಯಾವುದೇ ಶಂಕೆ ಇದ್ದರೂ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ. ಮೊದಲ ಒಂದು ಗಂಟೆಯೊಳಗಿನ ಚಿಕಿತ್ಸೆ ಜೀವ ಉಳಿಸುತ್ತದೆ.',
      hi: 'हार्ट अटैक के किसी भी संदेह पर तुरंत 112 / 108 पर कॉल करें। पहले एक घंटे में मिलने वाला इलाज हृदय और जीवन बचाता है।',
    },
    ageConsiderations: {
      en: 'Elderly adults, women, and people with diabetes may have silent or atypical symptoms such as sudden breathlessness, back/jaw discomfort, unexplained sweating, or extreme fatigue without classic sharp chest pain.',
      kn: 'ವೃದ್ಧರು, ಮಹಿಳೆಯರು ಮತ್ತು ಮಧುಮೇಹ ಇರುವವರಲ್ಲಿ ತೀವ್ರ ಎದೆನೋವು ಇಲ್ಲದೆಯೂ ಹಠಾತ್ ಉಸಿರಾಟದ ತೊಂದರೆ, ಬೆನ್ನು/ದವಡೆ ನೋವು, ವಿಪರೀತ ಬೆವರು ಅಥವಾ ದೌರ್ಬಲ್ಯ ಕಾಣಿಸಿಕೊಳ್ಳಬಹುದು.',
      hi: 'बुज़ुर्गों, महिलाओं और मधुमेह रोगियों में तेज सीने के दर्द के बिना भी अचानक सांस फूलना, पीठ/जबड़े में तकलीफ़, अत्यधिक पसीना या भारी थकान जैसे लक्षण दिख सकते हैं।',
    },
    followUpQuestions: [
      {
        id: 'q_heart_conscious',
        field: 'isConscious',
        question: {
          en: 'Is the person conscious and breathing normally right now?',
          kn: 'ವ್ಯಕ್ತಿ ಈಗ ಪ್ರಜ್ಞೆಯಲ್ಲಿದ್ದು ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ?',
          hi: 'क्या व्यक्ति अभी होश में है और सामान्य रूप से सांस ले रहा है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, conscious & breathing', kn: 'ಹೌದು, ಪ್ರಜ್ಞೆ ಮತ್ತು ಉಸಿರಾಟವಿದೆ', hi: 'हाँ, होश में और सांस चल रही है' } },
          { value: 'no', label: { en: 'No / collapsed & not breathing', kn: 'ಇಲ್ಲ / ಕುಸಿದು ಉಸಿರು ನಿಂತಿದೆ', hi: 'नहीं / गिर गए और सांस नहीं' } },
        ],
        ifNoBranchToProtocol: 'cardiac_arrest_cpr',
      },
      {
        id: 'q_heart_breathing',
        field: 'isBreathingNormally',
        question: {
          en: 'Are they breathing steadily without gasping?',
          kn: 'ಅವರು ನಿರಂತರವಾಗಿ ಸಾಮಾನ್ಯ ಉಸಿರಾಟ ಮಾಡುತ್ತಿದ್ದಾರೆಯೇ?',
          hi: 'क्या वे बिना हांफे लगातार सामान्य सांस ले रहे हैं?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, breathing steadily', kn: 'ಹೌದು, ಸಾಮಾನ್ಯ ಉಸಿರಾಟ', hi: 'हाँ, सामान्य सांस है' } },
          { value: 'no', label: { en: 'Stopped breathing', kn: 'ಉಸಿರಾಟ ನಿಂತಿದೆ', hi: 'सांस रुक गई है' } },
        ],
        ifNoBranchToProtocol: 'cardiac_arrest_cpr',
      },
    ],
    steps: [
      {
        id: 'ha_1',
        stepNumber: 1,
        title: {
          en: 'Call 112 / 108 Immediately and Stop All Movement',
          kn: 'ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ಎಲ್ಲಾ ಚಲನೆ ನಿಲ್ಲಿಸಿ',
          hi: 'तुरंत 112 / 108 पर कॉल करें और सारी हलचल रोकें',
        },
        spokenInstruction: {
          en: 'Call 112 or 108 on speakerphone right now for a suspected heart attack. Have the person stop everything they are doing immediately and sit down quietly. Do not let them walk or drive.',
          kn: 'ಹೃದಯಾಘಾತದ ಶಂಕೆಗಾಗಿ ಈಗಲೇ ಸ್ಪೀಕರ್‌ಫೋನ್‌ನಲ್ಲಿ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ. ವ್ಯಕ್ತಿಯು ಮಾಡುತ್ತಿರುವ ಎಲ್ಲಾ ಕೆಲಸವನ್ನು ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ ಶಾಂತವಾಗಿ ಕುಳಿತುಕೊಳ್ಳುವಂತೆ ಹೇಳಿ. ನಡೆದಾಡಲು ಅಥವಾ ವಾಹನ ಚಲಾಯಿಸಲು ಬಿಡಬೇಡಿ.',
          hi: 'संभावित हार्ट अटैक के लिए अभी स्पीकरफ़ोन पर 112 या 108 पर कॉल करें। व्यक्ति से तुरंत सब कुछ छोड़कर शांत बैठने को कहें। उन्हें चलने या गाड़ी चलाने न दें।',
        },
        detailedExplanation: {
          en: 'Immediate ambulance dispatch ensures defibrillation and cardiac care arrive fast, while resting reduces the heart’s oxygen demand.',
          kn: 'ತಕ್ಷಣದ ಆಂಬ್ಯುಲೆನ್ಸ್ ಕರೆಯಿಂದ ತುರ್ತು ಹೃದಯ ಚಿಕಿತ್ಸೆ ಬೇಗ ದೊರೆಯುತ್ತದೆ ಮತ್ತು ವಿಶ್ರಾಂತಿಯು ಹೃದಯದ ಮೇಲಿನ ಒತ್ತಡವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
          hi: 'तुरंत एम्बुलेंस बुलाने से समय पर हृदय उपचार मिल पाता है और पूर्ण विश्राम से हृदय पर ऑक्सीजन की मांग कम होती है।',
        },
        exactActions: {
          en: [
            'Dial 112 / 108 on speakerphone and clearly state "suspected heart attack / severe chest pain" with your exact address.',
            'Keep the person calm, reassuring them that emergency help is on the way.',
            'Send someone to unlock the main gate/door and guide the ambulance in.',
          ],
          kn: [
            'ಸ್ಪೀಕರ್‌ಫೋನ್‌ನಲ್ಲಿ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ "ಹೃದಯಾಘಾತ ಶಂಕೆ / ಎದೆನೋವು" ಮತ್ತು ನಿಖರ ವಿಳಾಸ ತಿಳಿಸಿ.',
            'ವ್ಯಕ್ತಿಗೆ ಧೈರ್ಯ ತುಂಬಿ ಶಾಂತವಾಗಿರಿಸಿ.',
            'ಆಂಬ್ಯುಲೆನ್ಸ್‌ಗೆ ದಾರಿ ತೋರಿಸಲು ಮನೆಯ ಬಾಗಿಲು/ಗೇಟ್ ತೆರೆಯಲು ಯಾರನ್ನಾದರೂ ಕಳುಹಿಸಿ.',
          ],
          hi: [
            'स्पीकरफ़ोन पर 112 / 108 डायल कर "संभावित हार्ट अटैक / सीने में तेज़ दर्द" और सटीक पता बताएं।',
            'व्यक्ति को शांत रखें और भरोसा दिलाएं कि मदद आ रही है।',
            'एम्बुलेंस को रास्ता दिखाने के लिए मुख्य दरवाज़ा/गेट खुलवाएं।',
          ],
        },
        precautions: {
          en: 'Never transport a suspected heart attack patient on a two-wheeler or let them walk down stairs if an ambulance or stretcher help is reachable.',
          kn: 'ವ್ಯಕ್ತಿಯನ್ನು ಮೆಟ್ಟಿಲು ಇಳಿಸಿ ನಡೆಸಬೇಡಿ ಅಥವಾ ಬೈಕ್‌ನಲ್ಲಿ ಕೂರಿಸಿ ಕರೆದೊಯ್ಯಬೇಡಿ.',
          hi: 'व्यक्ति को सीढ़ियाँ उतारकर पैदल न ले जाएं और न ही दोपहिया वाहन पर बिठाएं।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'ha_2',
        stepNumber: 2,
        title: {
          en: 'Rest in Half-Sitting "W" Position & Loosen Tight Clothing',
          kn: 'ಅರ್ಧ-ಕುಳಿತ "W" ಸ್ಥಿತಿಯಲ್ಲಿ ವಿಶ್ರಾಂತಿ ನೀಡಿ ಮತ್ತು ಬಟ್ಟೆ ಸಡಿಲಿಸಿ',
          hi: 'आधी-बैठी आरामदायक स्थिति में बिठाएं और कपड़े ढीले करें',
        },
        spokenInstruction: {
          en: 'Help them sit resting back against a wall, sofa, or cushions with their knees bent up slightly and head supported. Loosen tight collars, ties, belts, or clothing around the neck and chest, and clear crowds back for fresh air.',
          kn: 'ಗೋಡೆ, ಸೋಫಾ ಅಥವಾ ದಿಂಬಿನ ಆಧಾರದಿಂದ ಮೊಣಕಾಲುಗಳನ್ನು ಸ್ವಲ್ಪ ಮಡಚಿ ಅರ್ಧ-ಕುಳಿತ ಸ್ಥಿತಿಯಲ್ಲಿ ಆರಾಮವಾಗಿ ಕೂರಿಸಿ. ಕುತ್ತಿಗೆ ಮತ್ತು ಎದೆಯ ಸುತ್ತಲಿನ ಬಿಗಿಯಾದ ಬಟ್ಟೆ ಅಥವಾ ಬೆಲ್ಟ್ ಸಡಿಲಿಸಿ, ಸುತ್ತಲಿನ ಜನರನ್ನು ದೂರ ಸರಿಸಿ ಗಾಳಿಯಾಡುವಂತೆ ಮಾಡಿ.',
          hi: 'दीवार, सोफा या तकियों के सहारे घुटनों को हल्का मोड़ते हुए आरामदायक आधी-बैठी स्थिति में बिठाएं। गर्दन और सीने के पास के तंग कपड़े, कॉलर या बेल्ट ढीले करें और ताज़ी हवा के लिए भीड़ पीछे हटाएं।',
        },
        detailedExplanation: {
          en: 'The half-sitting position with bent knees eases strain on the heart and lungs compared to lying flat.',
          kn: 'ಮೊಣಕಾಲು ಮಡಚಿ ಅರ್ಧ-ಕುಳಿತ ಭಂಗಿಯು ನೇರವಾಗಿ ಮಲಗುವುದಕ್ಕಿಂತ ಹೃದಯ ಮತ್ತು ಶ್ವಾಸಕೋಶದ ಒತ್ತಡವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
          hi: 'घुटने मोड़कर आधी-बैठी मुद्रा में रहने से सीधे लेटने की तुलना में हृदय और फेफड़ों पर दबाव कम पड़ता है।',
        },
        exactActions: {
          en: [
            'Place cushions behind their back and under their knees for comfort.',
            'Loosen shirt collar, saree pallu/dupatta, tie, and waist belt.',
            'Keep room ventilated or fan gently; avoid extreme cold or heat.',
          ],
          kn: [
            'ಬೆನ್ನಿನ ಹಿಂದೆ ಮತ್ತು ಮೊಣಕಾಲಿನ ಕೆಳಗೆ ದಿಂಬುಗಳ ಆಧಾರ ನೀಡಿ.',
            'ಶರ್ಟ್ ಕಾಲರ್, ಬೆಲ್ಟ್ ಮತ್ತು ಬಿಗಿಯಾದ ಬಟ್ಟೆಗಳನ್ನು ಸಡಿಲಿಸಿ.',
            'ಕಿಟಕಿ ತೆರೆದು ತಾಜಾ ಗಾಳಿ ಬರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.',
          ],
          hi: [
            'पीठ के पीछे और घुटनों के नीचे सहारे के लिए तकिया रखें।',
            'कॉलर, बेल्ट, दुपट्टा या कोई भी कसा कपड़ा ढीला करें।',
            'कमरे में हवा आने दें और आसपास शांत माहौल रखें।',
          ],
        },
        precautions: {
          en: 'Do not force the person to lie completely flat if they feel breathless or dizzy.',
          kn: 'ಉಸಿರಾಟ ಕಷ್ಟವಾಗುತ್ತಿದ್ದರೆ ಒತ್ತಾಯದಿಂದ ಸಮತಟ್ಟಾಗಿ ಮಲಗಿಸಬೇಡಿ.',
          hi: 'यदि सांस फूल रही हो तो व्यक्ति को ज़बरदस्ती सीधा सपाट न लिटाएं।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'ha_3',
        stepNumber: 3,
        title: {
          en: 'Check Prescribed Medication & Monitor Breathing Until Ambulance Arrives',
          kn: 'ನಿಗದಿತ ಹೃದಯ ಔಷಧಿ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಆಂಬ್ಯುಲೆನ್ಸ್ ಬರುವವರೆಗೆ ನಿಗಾ ಇಡಿ',
          hi: 'निर्धारित हृदय दवा जांचें और एम्बुलेंस आने तक सांस पर नज़र रखें',
        },
        spokenInstruction: {
          en: 'Ask if they carry their own doctor-prescribed heart tablet such as nitroglycerin and help them take it as directed. Follow 112 or 108 medical guidance on aspirin only if they are alert and not allergic. Watch their breathing continuously—if they collapse and stop breathing normally, start CPR immediately.',
          kn: 'ಅವರ ಬಳಿ ವೈದ್ಯರು ನೀಡಿರುವ ಹೃದಯದ ಮಾತ್ರೆ ಇದ್ದರೆ ಅದನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡಿ. 112 / 108 ವೈದ್ಯರ ಸಲಹೆಯಂತೆ ಮತ್ತು ಅಲರ್ಜಿ ಇಲ್ಲದಿದ್ದರೆ ಮಾತ್ರ ಆಸ್ಪಿರಿನ್ ಬಗ್ಗೆ ಕೇಳಿ. ನಿರಂತರವಾಗಿ ಉಸಿರಾಟ ಗಮನಿಸಿ — ಪ್ರಜ್ಞೆ ತಪ್ಪಿ ಉಸಿರು ನಿಂತರೆ ತಕ್ಷಣ CPR ಆರಂಭಿಸಿ.',
          hi: 'पूछें कि क्या उनके पास डॉक्टर द्वारा दी गई हृदय की गोली (जैसे नाइट्रोग्लिसरीन) है और निर्देशानुसार लेने में मदद करें। एलर्जी न होने और होश में रहने पर केवल 112 / 108 डॉक्टर के निर्देशानुसार ही एस्पिरिन के बारे में पूछें। सांस पर लगातार नज़र रखें — बेहोशी और सांस रुकने पर तुरंत सीपीआर शुरू करें।',
        },
        detailedExplanation: {
          en: 'Sudden cardiac arrest can develop quickly after a heart attack. Continuous monitoring lets you start chest compressions the second normal breathing stops.',
          kn: 'ಹೃದಯಾಘಾತದ ನಂತರ ಹಠಾತ್ ಹೃದಯ ಸ್ತಂಭನ ಉಂಟಾಗುವ ಅಪಾಯವಿರುವುದರಿಂದ ನಿರಂತರ ಗಮನ ಅತ್ಯಗತ್ಯ.',
          hi: 'हार्ट अटैक के बाद अचानक कार्डियक अरेस्ट हो सकता है, इसलिए लगातार निगरानी रखने से सांस रुकते ही तुरंत सीपीआर शुरू किया जा सकता है।',
        },
        exactActions: {
          en: [
            'Help with the patient’s own prescribed GTN / nitroglycerin spray or sublingual tablet if available.',
            'Share age, symptoms, time pain started, and known conditions/medications with 112 / 108 medics.',
            'If responsiveness and normal breathing stop at any moment, lay flat and begin CPR.',
          ],
          kn: [
            'ಅವರ ಸ್ವಂತ ನಿಗದಿತ ನೈಟ್ರೋಗ್ಲಿಸರಿನ್ ಮಾತ್ರೆ ಇದ್ದರೆ ಬಳಸಲು ಸಹಾಯ ಮಾಡಿ.',
            'ನೋವು ಆರಂಭವಾದ ಸಮಯ, ವಯಸ್ಸು ಮತ್ತು ಹಿಂದಿನ ಕಾಯಿಲೆಗಳ ವಿವರವನ್ನು 112 / 108 ತಂಡಕ್ಕೆ ಸಿದ್ಧವಾಗಿಡಿ.',
            'ಪ್ರಜ್ಞೆ ಮತ್ತು ಉಸಿರಾಟ ನಿಂತರೆ ತಕ್ಷಣ ನೆಲದ ಮೇಲೆ ಮಲಗಿಸಿ CPR ಆರಂಭಿಸಿ.',
          ],
          hi: [
            'मरीज़ के पास उनकी खुद की निर्धारित हृदय दवा होने पर निर्देशानुसार मदद करें।',
            'लक्षण शुरू होने का समय, उम्र और पुरानी बीमारी/दवाओं की जानकारी 112 / 108 टीम को देने के लिए तैयार रखें।',
            'यदि किसी भी क्षण होश और सामान्य सांस रुक जाए, तो समतल लिटाकर तुरंत सीपीआर शुरू करें।',
          ],
        },
        precautions: {
          en: 'Never give someone else’s heart medication, and never force pills into a drowsy or unconscious person’s mouth.',
          kn: 'ಬೇರೆಯವರ ಹೃದಯ ಔಷಧಿಯನ್ನು ಎಂದಿಗೂ ಕೊಡಬೇಡಿ, ಮತ್ತು ಮಂಪರಿನಲ್ಲಿದ್ದಾಗ ಮಾತ್ರೆ ನೀಡಬೇಡಿ.',
          hi: 'किसी और की हृदय दवा कभी न दें, और सुस्ती या बेहोशी में मुंह में कोई गोली न डालें।',
        },
      },
    ],
    sources: [
      'AHA / Red Cross First Aid — Chest Pain & Suspected Heart Attack',
      'NHS First Aid — Heart Attack Emergency Guidance',
      'WHO Basic Emergency Care — Acute Chest Pain',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-29',
    keywords: {
      en: [
        'heart attack',
        'chest pain',
        'chest tightness',
        'chest feels very tight',
        'chest feels tight',
        'chest pressure',
        'pressure in chest',
        'severe chest discomfort',
        'heart pain',
        'cardiac pain',
        'pain in left arm',
        'pain spreading to jaw',
        'sweating with chest pain',
        'chest pain and sweating',
        'left arm pain',
        'jaw pain',
        'angina',
        'sweating chest',
      ],
      kn: [
        'ಹೃದಯಾಘಾತ',
        'ಎದೆನೋವು',
        'ಎದೆ ನೋವು',
        'ಎದೆ ಬಿಗಿತ',
        'ಹಾರ್ಟ್ ಅಟ್ಯಾಕ್',
        'ede novu',
        'heart attack',
        'chest pain',
      ],
      hi: [
        'हार्ट अटैक',
        'दिल का दौरा',
        'सीने में दर्द',
        'छाती में दर्द',
        'दिल में दर्द',
        'सीने में जकड़न',
        'heart attack',
        'chest pain',
        'seene mein dard',
      ],
    },
  },
  {
    id: 'stroke',
    code: 'P',
    severity: 'critical',
    title: {
      en: 'Suspected Stroke (Brain Attack)',
      kn: 'ಪಾರ್ಶ್ವವಾಯು ಶಂಕೆ (Stroke)',
      hi: 'संभावित स्ट्रोक / लकवा (Stroke)',
    },
    shortSummary: {
      en: 'Recognize FAST signs (Face drooping, Arm weakness, Speech difficulty). Call 112/108 immediately, note the exact onset time, and give nothing by mouth.',
      kn: 'ಮುಖ ವಕ್ರವಾಗುವುದು, ಒಂದು ಬದಿಯ ಕೈ/ಕಾಲು ದುರ್ಬಲವಾಗುವುದು ಅಥವಾ ಮಾತು ತೊದಲುವುದು ಕಂಡರೆ ತಕ್ಷಣ 112/108 ಗೆ ಕರೆ ಮಾಡಿ, ಸಮಯ ಗುರುತಿಸಿ ಮತ್ತು ಬಾಯಿಗೆ ಏನನ್ನೂ ಕೊಡಬೇಡಿ.',
      hi: 'चेहरा टेढ़ा होना, एक तरफ कमज़ोरी या बोलने में अचानक दिक्कत दिखे तो तुरंत 112/108 पर कॉल करें, सही समय नोट करें और मुंह से कुछ भी न दें।',
    },
    recognitionSigns: {
      en: [
        'F — Face drooping or twisted smile on one side',
        'A — Arm or leg weakness / numbness on one side of the body',
        'S — Speech slurred, jumbled, or sudden inability to speak properly',
        'Sudden vision problem in one or both eyes, or sudden loss of balance',
      ],
      kn: [
        'ಮುಖದ ಒಂದು ಬದಿ ವಕ್ರವಾಗುವುದು ಅಥವಾ ಜೋತುಬೀಳುವುದು',
        'ದೇಹದ ಒಂದು ಬದಿಯ ಕೈ ಅಥವಾ ಕಾಲಿನಲ್ಲಿ ದೌರ್ಬಲ್ಯ ಅಥವಾ ಜೋಮು ಹಿಡಿಯುವುದು',
        'ಮಾತು ತೊದಲುವುದು ಅಥವಾ ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಲು ಸಾಧ್ಯವಾಗದಿರುವುದು',
        'ಹಠಾತ್ ದೃಷ್ಟಿ ಮಂದವಾಗುವುದು ಅಥವಾ ಸಮತೋಲನ ತಪ್ಪುವುದು',
      ],
      hi: [
        'चेहरे का एक हिस्सा झुकना या टेढ़ा होना',
        'शरीर के एक हिस्से या हाथ-पैर में अचानक कमज़ोरी या सुन्नपन',
        'अचानक बोलने में कठिनाई, जुबान लड़खड़ाना या बात समझ न आना',
        'अचानक देखने में समस्या या संतुलन खो देना',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'Every minute counts — brain cells are damaged rapidly without emergency hospital stroke care.',
        'Note the exact time symptoms started or when the person was last seen completely normal.',
        'Do NOT give food, water, or aspirin/painkillers — a stroke can be caused by bleeding in the brain.',
      ],
      kn: [
        'ಪ್ರತಿ ನಿಮಿಷವೂ ಅತ್ಯಮೂಲ್ಯ — ತಕ್ಷಣದ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆಯು ಮೆದುಳಿನ ಹಾನಿಯನ್ನು ತಡೆಯುತ್ತದೆ.',
        'ಲಕ್ಷಣಗಳು ಆರಂಭವಾದ ನಿಖರ ಸಮಯವನ್ನು ಗುರುತಿಸಿಕೊಳ್ಳಿ (ವೈದ್ಯರಿಗೆ ಇದು ಅತ್ಯಗತ್ಯ).',
        'ನೀರು, ಆಹಾರ ಅಥವಾ ಆಸ್ಪಿರಿನ್/ನೋವಿನ ಮಾತ್ರೆಗಳನ್ನು ಕೊಡಬೇಡಿ — ಮೆದುಳಿನ ರಕ್ತಸ್ರಾವದಿಂದಲೂ ಸ್ಟ್ರೋಕ್ ಆಗಿರಬಹುದು.',
      ],
      hi: [
        'हर मिनट कीमती है — समय पर अस्पताल पहुँचने से मस्तिष्क को स्थायी नुकसान से बचाया जा सकता है।',
        'लक्षण शुरू होने का सटीक समय नोट करें — डॉक्टर के इलाज के लिए यह बेहद ज़रूरी है।',
        'पानी, खाना या एस्पिरिन/कोई भी गोली न दें — स्ट्रोक दिमाग में रक्तस्राव के कारण भी हो सकता है।',
      ],
    },
    initialAssessment: {
      en: 'Check if the person is conscious and breathing normally, check Face-Arm-Speech signs, and dial 112 / 108 right away.',
      kn: 'ವ್ಯಕ್ತಿ ಪ್ರಜ್ಞೆಯಲ್ಲಿದ್ದಾರೆಯೇ ಮತ್ತು ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ ಪರೀಕ್ಷಿಸಿ, FAST ಲಕ್ಷಣ ಗಮನಿಸಿ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'जांचें कि व्यक्ति होश में है और सामान्य सांस ले रहा है, चेहरा-हाथ-आवाज़ के संकेत देखें और तुरंत 112 / 108 पर कॉल करें।',
    },
    doNotDo: {
      en: [
        'Do NOT give water, tea, food, or any medicine (including aspirin) because swallowing may be unsafe and aspirin worsens brain bleeding.',
        'Do NOT wait to see if symptoms improve on their own.',
        'Do NOT let the person walk, stand, or drive to the hospital.',
      ],
      kn: [
        'ನೀರು, ಆಹಾರ ಅಥವಾ ಯಾವುದೇ ಮಾತ್ರೆ (ಆಸ್ಪಿರಿನ್ ಸಹ) ಕೊಡಬೇಡಿ — ನುಂಗಲು ಕಷ್ಟವಾಗಬಹುದು ಮತ್ತು ರಕ್ತಸ್ರಾವ ಹೆಚ್ಚಾಗಬಹುದು.',
        'ತಾನಾಗಿಯೇ ಸರಿಹೋಗುತ್ತದೆ ಎಂದು ಕಾಯಬೇಡಿ.',
        'ವ್ಯಕ್ತಿಯನ್ನು ನಡೆದಾಡಲು ಅಥವಾ ವಾಹನ ಚಲಾಯಿಸಲು ಬಿಡಬೇಡಿ.',
      ],
      hi: [
        'पानी, चाय, खाना या कोई भी दवा (एस्पिरिन भी नहीं) न दें — निगलने में खतरा हो सकता है और दिमाग में रक्तस्राव बढ़ सकता है।',
        'लक्षण अपने आप ठीक होने का इंतज़ार न करें।',
        'व्यक्ति को चलने, खड़े होने या खुद गाड़ी चलाने न दें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 IMMEDIATELY and ask for transport to a stroke-ready hospital. Rapid treatment within the golden hour greatly reduces disability.',
      kn: 'ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ಸ್ಟ್ರೋಕ್ ಚಿಕಿತ್ಸೆ ಲಭ್ಯವಿರುವ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಿರಿ.',
      hi: 'तुरंत 112 / 108 पर कॉल करें और स्ट्रोक-सुविधा वाले अस्पताल ले जाएं। शुरुआती घंटों में इलाज जीवन और क्षमता बचाता है।',
    },
    ageConsiderations: {
      en: 'Although more common in older adults and people with high blood pressure or diabetes, strokes can occur at any age, including young adults and children.',
      kn: 'ಹಿರಿಯರು ಹಾಗೂ ರಕ್ತದೊತ್ತಡ/ಮಧುಮೇಹ ಇರುವವರಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ಕಂಡರೂ, ಪಾರ್ಶ್ವವಾಯು ಯಾವುದೇ ವಯಸ್ಸಿನವರಲ್ಲಿ ಬರಬಹುದು.',
      hi: 'हालाँकि बुज़ुर्गों और उच्च रक्तचाप/मधुमेह रोगियों में अधिक होता है, स्ट्रोक किसी भी उम्र में हो सकता है।',
    },
    followUpQuestions: [
      {
        id: 'q_stroke_conscious',
        field: 'isConscious',
        question: {
          en: 'Is the person awake and breathing normally right now?',
          kn: 'ವ್ಯಕ್ತಿ ಈಗ ಎಚ್ಚರವಾಗಿದ್ದು ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ?',
          hi: 'क्या व्यक्ति अभी होश में है और सामान्य रूप से सांस ले रहा है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, awake & breathing', kn: 'ಹೌದು, ಎಚ್ಚರ ಮತ್ತು ಉಸಿರಾಟವಿದೆ', hi: 'हाँ, होश में और सांस चल रही है' } },
          { value: 'no', label: { en: 'No / stopped breathing', kn: 'ಇಲ್ಲ / ಉಸಿರಾಟ ನಿಂತಿದೆ', hi: 'नहीं / सांस नहीं' } },
        ],
        ifNoBranchToProtocol: 'cardiac_arrest_cpr',
      },
      {
        id: 'q_stroke_breathing',
        field: 'isBreathingNormally',
        question: {
          en: 'Are they breathing steadily without choking or gasping?',
          kn: 'ಅವರು ಉಸಿರುಗಟ್ಟದೆ ನಿಯಮಿತವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ?',
          hi: 'क्या वे बिना अटके या हांफे लगातार सांस ले रहे हैं?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, breathing steadily', kn: 'ಹೌದು, ಸಾಮಾನ್ಯ ಉಸಿರಾಟ', hi: 'हाँ, सामान्य सांस' } },
          { value: 'no', label: { en: 'Stopped breathing', kn: 'ಉಸಿರಾಟ ನಿಂತಿದೆ', hi: 'सांस रुक गई' } },
        ],
        ifNoBranchToProtocol: 'cardiac_arrest_cpr',
      },
    ],
    steps: [
      {
        id: 'st_1',
        stepNumber: 1,
        title: {
          en: 'Call 112 / 108 Immediately & Note Exact Start Time',
          kn: 'ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ಲಕ್ಷಣ ಆರಂಭವಾದ ಸಮಯ ಗುರುತಿಸಿ',
          hi: 'तुरंत 112 / 108 पर कॉल करें और लक्षण शुरू होने का समय नोट करें',
        },
        spokenInstruction: {
          en: 'Call 112 or 108 right now for a suspected stroke. Look at the clock and write down the exact time the face drooping, arm weakness, or speech trouble started, so hospital doctors can give time-critical treatment.',
          kn: 'ಪಾರ್ಶ್ವವಾಯು ಶಂಕೆಗಾಗಿ ಈಗಲೇ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ. ಮುಖ ವಕ್ರವಾಗುವುದು, ಕೈ ದುರ್ಬಲತೆ ಅಥವಾ ಮಾತು ತೊದಲುವುದು ಆರಂಭವಾದ ನಿಖರ ಸಮಯವನ್ನು ಗಡಿಯಾರ ನೋಡಿ ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ.',
          hi: 'संभावित स्ट्रोक के लिए अभी 112 या 108 पर कॉल करें। घड़ी देखकर ठीक समय लिख लें जब चेहरा झुकना, कमज़ोरी या बोलने में दिक्कत शुरू हुई, क्योंकि अस्पताल में समयबद्ध इलाज के लिए यह जानकारी बेहद ज़रूरी है।',
        },
        detailedExplanation: {
          en: 'Specialized clot-dissolving or clot-removal hospital treatments have strict time windows measured from symptom onset.',
          kn: 'ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟುವಿಕೆ ತೆಗೆಯುವ ಚಿಕಿತ್ಸೆಗಳು ಲಕ್ಷಣ ಆರಂಭವಾದ ಕೆಲವೇ ಗಂಟೆಗಳೊಳಗೆ ಮಾತ್ರ ಹೆಚ್ಚು ಪರಿಣಾಮಕಾರಿಯಾಗಿರುತ್ತವೆ.',
          hi: 'स्ट्रोक के विशेष इलाज लक्षण शुरू होने के कुछ ही घंटों के भीतर सबसे अधिक प्रभावी होते हैं।',
        },
        exactActions: {
          en: [
            'Dial 112 / 108 on speakerphone and state "suspected stroke — face drooping / weakness / speech difficulty".',
            'Record the exact time symptoms started (or last time the person seemed normal).',
            'Keep the person completely still and do not move them unnecessarily.',
          ],
          kn: [
            'ಸ್ಪೀಕರ್‌ಫೋನ್‌ನಲ್ಲಿ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ "ಪಾರ್ಶ್ವವಾಯು ಶಂಕೆ" ಎಂದು ತಿಳಿಸಿ.',
            'ಲಕ್ಷಣ ಆರಂಭವಾದ ನಿಖರ ಸಮಯವನ್ನು ಬರೆದಿಡಿ.',
            'ವ್ಯಕ್ತಿಯನ್ನು ಶಾಂತವಾಗಿ ಮತ್ತು ಸ್ಥಿರವಾಗಿರಿಸಿ.',
          ],
          hi: [
            'स्पीकरफ़ोन पर 112 / 108 डायल कर "संभावित स्ट्रोक — चेहरा झुकना/कमज़ोरी/बोलने में दिक्कत" बताएं।',
            'लक्षण शुरू होने का सही समय नोट करें।',
            'व्यक्ति को पूरी तरह स्थिर और शांत रखें।',
          ],
        },
        precautions: {
          en: 'Never drive a suspected stroke patient yourself if an ambulance is reachable; wait calmly for trained paramedics.',
          kn: 'ಆಂಬ್ಯುಲೆನ್ಸ್ ತಲುಪುವಂತಿದ್ದರೆ ವ್ಯಕ್ತಿಯನ್ನು ಸ್ವತಃ ವಾಹನದಲ್ಲಿ ಕರೆದೊಯ್ಯಬೇಡಿ.',
          hi: 'यदि एम्बुलेंस उपलब्ध हो तो स्वयं वाहन चलाने का जोखिम न लें; शांत होकर प्रतीक्षा करें।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'st_2',
        stepNumber: 2,
        title: {
          en: 'Support Head & Shoulders Slightly Elevated or Recovery Position',
          kn: 'ತಲೆ ಮತ್ತು ಭುಜಕ್ಕೆ ಸ್ವಲ್ಪ ಎತ್ತರದ ಆಧಾರ ನೀಡಿ ಅಥವಾ ಪಾರ್ಶ್ವ ಸ್ಥಿತಿಯಲ್ಲಿ ಇರಿಸಿ',
          hi: 'सिर और कंधों को हल्का ऊंचा सहारा दें या करवट (रिकवरी पोजीशन) में रखें',
        },
        spokenInstruction: {
          en: 'Help the person lie down calmly with their head and shoulders slightly raised and supported on pillows, or turn them gently onto their side if they are drowsy, drooling, or might vomit. Loosen tight collars or scarves.',
          kn: 'ವ್ಯಕ್ತಿಯನ್ನು ದಿಂಬಿನ ಆಧಾರದಿಂದ ತಲೆ ಮತ್ತು ಭುಜ ಸ್ವಲ್ಪ ಮೇಲಿರುವಂತೆ ಮಲಗಿಸಿ; ಮಂಪರು, ಜೊಲ್ಲು ಅಥವಾ ವಾಂತಿಯ ಲಕ್ಷಣವಿದ್ದರೆ ನಿಧಾನವಾಗಿ ಒಂದು ಪಕ್ಕಕ್ಕೆ ತಿರುಗಿಸಿ ಮಲಗಿಸಿ. ಕುತ್ತಿಗೆ ಸುತ್ತಲಿನ ಬಿಗಿಯಾದ ಬಟ್ಟೆ ಸಡಿಲಿಸಿ.',
          hi: 'व्यक्ति को तकिये के सहारे सिर और कंधे हल्का ऊंचा रखकर आराम से लिटाएं; यदि वे सुस्त हों, लार टपक रही हो या उल्टी आने वाली हो तो धीरे से करवट लिटाएं। गर्दन के पास कसे कपड़े ढीले करें।',
        },
        detailedExplanation: {
          en: 'Side positioning keeps the airway clear if swallowing muscles are weakened on one side.',
          kn: 'ಒಂದು ಪಕ್ಕಕ್ಕೆ ತಿರುಗಿಸಿ ಮಲಗಿಸುವುದರಿಂದ ನುಂಗುವ ಸ್ನಾಯುಗಳು ದುರ್ಬಲವಾಗಿದ್ದರೂ ಉಸಿರಾಟದ ದಾರಿ ತೆರೆದಿರುತ್ತದೆ.',
          hi: 'करवट लिटाने से निगलने की मांसपेशियां कमज़ोर होने पर भी सांस का रास्ता खुला रहता है।',
        },
        exactActions: {
          en: [
            'Support head and shoulders gently with cushions; keep neck straight.',
            'Turn gently onto one side if vomiting, drooling, or drowsy.',
            'Loosen tight neckwear and keep onlookers back.',
          ],
          kn: [
            'ತಲೆ ಮತ್ತು ಭುಜದ ಕೆಳಗೆ ದಿಂಬಿನ ಆಧಾರ ನೀಡಿ.',
            'ವಾಂತಿ ಅಥವಾ ಮಂಪರಿದ್ದರೆ ಒಂದು ಪಕ್ಕಕ್ಕೆ ತಿರುಗಿಸಿ ಮಲಗಿಸಿ.',
            'ಬಿಗಿಯಾದ ಬಟ್ಟೆ ಸಡಿಲಿಸಿ ಶಾಂತ ವಾತಾವರಣ ಕಲ್ಪಿಸಿ.',
          ],
          hi: [
            'सिर और कंधों के नीचे तकिया लगाएं और गर्दन सीधी रखें।',
            'सुस्ती, लार या उल्टी की स्थिति में धीरे से करवट लिटाएं।',
            'कॉलर या दुपट्टा ढीला करें और भीड़ हटाएं।',
          ],
        },
        precautions: {
          en: 'Do not pull or jerk the weak arm or leg when positioning the person.',
          kn: 'ಸ್ಥಾನ ಬದಲಿಸುವಾಗ ದುರ್ಬಲವಾದ ಕೈ ಅಥವಾ ಕಾಲನ್ನು ಎಳೆಯಬೇಡಿ.',
          hi: 'लिटाते समय कमज़ोर हाथ या पैर को झटके से न खींचें।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'st_3',
        stepNumber: 3,
        title: {
          en: 'Give Nothing by Mouth & Monitor Breathing Continuously',
          kn: 'ಬಾಯಿಗೆ ಏನನ್ನೂ ಕೊಡಬೇಡಿ ಮತ್ತು ಉಸಿರಾಟವನ್ನು ನಿರಂತರವಾಗಿ ಗಮನಿಸಿ',
          hi: 'मुंह से कुछ भी न दें और लगातार सांस की निगरानी करें',
        },
        spokenInstruction: {
          en: 'Do not give water, food, or any medicine including aspirin. Speak calmly and reassure the person even if they cannot reply clearly. Watch their chest and breathing continuously until the ambulance arrives—start CPR right away if normal breathing stops.',
          kn: 'ನೀರು, ಆಹಾರ ಅಥವಾ ಆಸ್ಪಿರಿನ್ ಸೇರಿದಂತೆ ಯಾವುದೇ ಮಾತ್ರೆ ಕೊಡಬೇಡಿ. ಅವರು ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡದಿದ್ದರೂ ಧೈರ್ಯ ತುಂಬಿ. ಆಂಬ್ಯುಲೆನ್ಸ್ ಬರುವವರೆಗೆ ಉಸಿರಾಟ ಗಮನಿಸುತ್ತಿರಿ — ಉಸಿರಾಟ ನಿಂತರೆ ತಕ್ಷಣ CPR ಆರಂಭಿಸಿ.',
          hi: 'पानी, खाना या एस्पिरिन सहित कोई भी दवा न दें। यदि वे साफ बोल न पाएं तब भी शांत स्वर में हिम्मत बंधाएं। एम्बुलेंस आने तक लगातार सांस देखें — सामान्य सांस रुकने पर तुरंत सीपीआर शुरू करें।',
        },
        detailedExplanation: {
          en: 'Swallowing reflexes are often impaired during stroke, creating high choking risk; medication before brain imaging can worsen hemorrhagic stroke.',
          kn: 'ಪಾರ್ಶ್ವವಾಯುವಿನಲ್ಲಿ ನುಂಗುವ ಕ್ರಿಯೆ ದುರ್ಬಲವಾಗುವುದರಿಂದ ನೀರು/ಮಾತ್ರೆ ಶ್ವಾಸಕೋಶಕ್ಕೆ ಹೋಗುವ ಅಪಾಯವಿರುತ್ತದೆ.',
          hi: 'स्ट्रोक में निगलने की क्षमता प्रभावित होती है, जिससे गले में फंसने का खतरा रहता है और जांच से पहले दवा नुकसान कर सकती है।',
        },
        exactActions: {
          en: [
            'Keep the person comfortable and avoid giving any drinks or pills.',
            'Gather a list of their regular medicines (especially blood thinners/BP/diabetes) for paramedics.',
            'Monitor breathing every few seconds; begin CPR immediately if responsiveness and normal breathing stop.',
          ],
          kn: [
            'ನೀರು ಅಥವಾ ಮಾತ್ರೆಗಳನ್ನು ಕೊಡದೆ ವ್ಯಕ್ತಿಯನ್ನು ಆರಾಮವಾಗಿರಿಸಿ.',
            'ಆಂಬ್ಯುಲೆನ್ಸ್ ತಂಡಕ್ಕೆ ನೀಡಲು ಅವರು ಬಳಸುವ ನಿಯಮಿತ ಔಷಧಿಗಳ ಪಟ್ಟಿ ಸಿದ್ಧವಾಗಿಡಿ.',
            'ಪ್ರತಿ ಕೆಲವು ಸೆಕೆಂಡ್ ಉಸಿರಾಟ ಗಮನಿಸಿ; ಉಸಿರು ನಿಂತರೆ ತಕ್ಷಣ CPR ಆರಂಭಿಸಿ.',
          ],
          hi: [
            'बिना कुछ खिलाए-पिलाए व्यक्ति को आराम में रखें।',
            'पैरामेडिक्स को बताने के लिए उनकी नियमित दवाओं (खासकर खून पतला करने, बीपी, शुगर) की जानकारी तैयार रखें।',
            'सांस पर लगातार नज़र रखें; होश और सांस रुकने पर तुरंत सीपीआर शुरू करें।',
          ],
        },
        precautions: {
          en: 'If the person stays alert, keep reassuring them and do not test their walking or strength repeatedly.',
          kn: 'ವ್ಯಕ್ತಿ ಎಚ್ಚರವಾಗಿದ್ದರೆ ಮತ್ತೆ ಮತ್ತೆ ನಡೆಯಲು ಹೇಳಿ ಪರೀಕ್ಷಿಸಬೇಡಿ.',
          hi: 'व्यक्ति के होश में होने पर बार-बार चलकर या खड़ा करके जांचने की कोशिश न करें।',
        },
      },
    ],
    sources: [
      'AHA / American Stroke Association — FAST Recognition & First Aid',
      'NHS — Stroke Symptoms & Immediate Action',
      'WHO Basic Emergency Care — Altered Mental Status / Neurological Deficit',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-29',
    keywords: {
      en: [
        'stroke',
        'face drooping',
        'one side weakness',
        'cannot speak properly',
        'sudden difficulty speaking',
        'one hand is weak',
        'sudden vision problem',
        'sudden loss of balance',
        'one side of body not moving',
        'one side of his body is weak',
        'slurred speech',
        'face is drooping',
        'brain attack',
      ],
      kn: [
        'ಪಾರ್ಶ್ವವಾಯು',
        'ಸ್ಟ್ರೋಕ್',
        'ಮುಖ ವಕ್ರ',
        'ಮಾತು ತೊದಲುವುದು',
        'ಒಂದು ಬದಿ ದೌರ್ಬಲ್ಯ',
        'stroke',
        'parshwavayu',
      ],
      hi: [
        'स्ट्रोक',
        'लकवा',
        'चेहरा टेढ़ा',
        'चेहरा झुक',
        'बोलने में दिक्कत',
        'एक तरफ कमजोरी',
        'stroke',
        'lakwa',
      ],
    },
  },
  {
    id: 'unclear_emergency',
    code: 'Q',
    severity: 'urgent',
    title: {
      en: 'General Emergency Triage & Safety Escalation',
      kn: 'ಸಾಮಾನ್ಯ ತುರ್ತು ಪರಿಶೀಲನೆ ಮತ್ತು ಸುರಕ್ಷತಾ ಕ್ರಮ',
      hi: 'सामान्य आपातकालीन जांच और सुरक्षा सहायता',
    },
    shortSummary: {
      en: 'Ensure safety, call 112 or 108 if there is any risk to life, and quickly check consciousness, normal breathing, and heavy bleeding.',
      kn: 'ಸುರಕ್ಷತೆ ಖಚಿತಪಡಿಸಿ, ಜೀವಕ್ಕೆ ಅಪಾಯವಿದ್ದರೆ ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ, ಮತ್ತು ಪ್ರಜ್ಞೆ, ಉಸಿರಾಟ ಹಾಗೂ ರಕ್ತಸ್ರಾವ ಪರಿಶೀಲಿಸಿ.',
      hi: 'सुरक्षा सुनिश्चित करें, जान का खतरा लगे तो तुरंत 112 या 108 पर कॉल करें, और होश, सामान्य सांस व भारी खून की जांच करें।',
    },
    recognitionSigns: {
      en: [
        'Emergency description is brief, noisy, or unclear',
        'Quick 3-point check identifies life-threatening priorities first',
      ],
      kn: [
        'ತುರ್ತು ಪರಿಸ್ಥಿತಿಯ ವಿವರ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲದಿರುವುದು',
        '3 ಪ್ರಮುಖ ಅಂಶಗಳ ಪರಿಶೀಲನೆಯಿಂದ ತಕ್ಷಣದ ಅಪಾಯ ಗುರುತಿಸುವುದು',
      ],
      hi: [
        'आपात स्थिति का विवरण अभी अस्पष्ट या अधूरा है',
        '3 प्रमुख जांचों से जानलेवा स्थिति को तुरंत पहचानें',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'If anyone is unconscious, not breathing normally, bleeding heavily, having chest pain, or had a road crash, call 112 / 108 right now.',
      ],
      kn: [
        'ಯಾರಾದರೂ ಪ್ರಜ್ಞೆ ತಪ್ಪಿದ್ದರೆ, ಉಸಿರಾಡದಿದ್ದರೆ, ತೀವ್ರ ರಕ್ತಸ್ರಾವವಿದ್ದರೆ ಅಥವಾ ಎದೆನೋವಿದ್ದರೆ ಈಗಲೇ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      ],
      hi: [
        'यदि कोई बेहोश है, सामान्य सांस नहीं ले रहा, भारी खून बह रहा है या सीने में दर्द है, तो अभी 112 / 108 पर कॉल करें।',
      ],
    },
    initialAssessment: {
      en: 'Check 1) Area safety, 2) Responsiveness, 3) Normal breathing, 4) Severe bleeding.',
      kn: '1) ಸ್ಥಳದ ಸುರಕ್ಷತೆ, 2) ಪ್ರಜ್ಞೆ, 3) ಸಾಮಾನ್ಯ ಉಸಿರಾಟ, 4) ತೀವ್ರ ರಕ್ತಸ್ರಾವ ಪರಿಶೀಲಿಸಿ.',
      hi: 'जांचें: 1) जगह की सुरक्षा, 2) होश, 3) सामान्य सांस, 4) भारी खून बहना।',
    },
    doNotDo: {
      en: [
        'Do NOT give food, water, or unprescribed medicine before checking consciousness and breathing.',
        'Do NOT delay calling 112 / 108 if the person looks seriously unwell.',
      ],
      kn: [
        'ಪ್ರಜ್ಞೆ ಮತ್ತು ಉಸಿರಾಟ ಪರೀಕ್ಷಿಸದೆ ಆಹಾರ, ನೀರು ಅಥವಾ ಮಾತ್ರೆ ಕೊಡಬೇಡಿ.',
        'ವ್ಯಕ್ತಿ ಗಂಭೀರವಾಗಿ ಅಸ್ವಸ್ಥರಾಗಿದ್ದರೆ 112 / 108 ಕರೆ ತಡಮಾಡಬೇಡಿ.',
      ],
      hi: [
        'होश और सांस जांचे बिना पानी, खाना या दवा न दें।',
        'व्यक्ति गंभीर दिखे तो 112 / 108 पर कॉल करने में देरी न करें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 or 108 whenever in doubt during a sudden illness or injury.',
      kn: 'ಹಠಾತ್ ಅನಾರೋಗ್ಯ ಅಥವಾ ಗಾಯದಲ್ಲಿ ಸಂದೇಹವಿದ್ದರೆ ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'अचानक बीमारी या चोट में किसी भी संदेह पर तुरंत 112 या 108 पर कॉल करें।',
    },
    ageConsiderations: {
      en: 'Specify if the patient is a child or infant so age-specific steps can be selected.',
      kn: 'ರೋಗಿ ಮಗು ಅಥವಾ ಶಿಶುವಾಗಿದ್ದರೆ ತಿಳಿಸಿ.',
      hi: 'यदि मरीज़ बच्चा या शिशु है तो बताएं ताकि उम्र के अनुसार मार्गदर्शन मिल सके।',
    },
    followUpQuestions: [
      {
        id: 'q_unclear_conscious',
        field: 'isConscious',
        question: {
          en: 'Is the person awake and responding to you?',
          kn: 'ವ್ಯಕ್ತಿ ಎಚ್ಚರವಾಗಿದ್ದು ನಿಮಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತಿದ್ದಾರೆಯೇ?',
          hi: 'क्या व्यक्ति होश में है और आपकी बात का जवाब दे रहा है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, awake', kn: 'ಹೌದು, ಎಚ್ಚರವಿದ್ದಾರೆ', hi: 'हाँ, होश में हैं' } },
          { value: 'no', label: { en: 'No, unconscious', kn: 'ಇಲ್ಲ, ಪ್ರಜ್ಞೆ ಇಲ್ಲ', hi: 'नहीं, बेहोश हैं' } },
        ],
        ifNoBranchToProtocol: 'unconscious_breathing',
      },
      {
        id: 'q_unclear_bleeding',
        field: 'hasSevereBleeding',
        question: {
          en: 'Is there heavy bleeding, a burn, choking, or a bite/accident?',
          kn: 'ತೀವ್ರ ರಕ್ತಸ್ರಾವ, ಸುಟ್ಟ ಗಾಯ, ಗಂಟಲು ಕಟ್ಟುವಿಕೆ ಅಥವಾ ಹಾವು ಕಡಿತ/ಅಪಘಾತವಾಗಿದೆಯೇ?',
          hi: 'क्या तेज़ खून बह रहा है, जलन है, गला घुटा है या दुर्घटना/काटना हुआ है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, heavy bleeding', kn: 'ಹೌದು, ತೀವ್ರ ರಕ್ತಸ್ರಾವ', hi: 'हाँ, तेज़ खून बह रहा है' } },
          { value: 'no', label: { en: 'No bleeding', kn: 'ಇಲ್ಲ, ರಕ್ತಸ್ರಾವವಿಲ್ಲ', hi: 'खून नहीं बह रहा' } },
        ],
        ifYesBranchToProtocol: 'severe_bleeding',
      },
    ],
    steps: [
      {
        id: 'un_1',
        stepNumber: 1,
        title: {
          en: 'Safety Check, Call 112 / 108 if Urgent, and Check Response',
          kn: 'ಸುರಕ್ಷತೆ ನೋಡಿ, ತುರ್ತಾಗಿದ್ದರೆ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆ ಪರೀಕ್ಷಿಸಿ',
          hi: 'सुरक्षा जांचें, गंभीर होने पर 112 / 108 पर कॉल करें और होश जांचें',
        },
        spokenInstruction: {
          en: 'First make sure the surroundings are safe. Ask the person loudly if they are okay. If they are unconscious, struggling to breathe, or bleeding heavily, call 112 or 108 immediately and tell me what you see.',
          kn: 'ಮೊದಲು ಸುತ್ತಮುತ್ತಲಿನ ಸ್ಥಳ ಸುರಕ್ಷಿತವಾಗಿದೆಯೇ ನೋಡಿ. ವ್ಯಕ್ತಿಗೆ ಜೋರಾಗಿ ಕರೆದು ಪ್ರತಿಕ್ರಿಯೆ ಇದೆಯೇ ಪರೀಕ್ಷಿಸಿ. ಪ್ರಜ್ಞೆ ಇಲ್ಲದಿದ್ದರೆ, ಉಸಿರಾಟದ ತೊಂದರೆ ಅಥವಾ ತೀವ್ರ ರಕ್ತಸ್ರಾವವಿದ್ದರೆ ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ನನಗೆ ವಿವರಿಸಿ.',
          hi: 'पहले सुनिश्चित करें कि आसपास का स्थान सुरक्षित है। व्यक्ति से ज़ोर से पूछें कि क्या वे ठीक हैं। यदि वे बेहोश हैं, सांस लेने में दिक्कत है या तेज़ खून बह रहा है, तो तुरंत 112 या 108 पर कॉल करें और मुझे बताएं कि आप क्या देख रहे हैं।',
        },
        detailedExplanation: {
          en: 'Sharing one key symptom (bleeding, burn, choking, unconscious, snakebite, seizure, or breathing trouble) switches immediately to the exact protocol.',
          kn: 'ಮುಖ್ಯ ಲಕ್ಷಣವನ್ನು ತಿಳಿಸಿದರೆ ತಕ್ಷಣ ಸೂಕ್ತ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕ್ರಮವನ್ನು ಆರಂಭಿಸಬಹುದು.',
          hi: 'मुख्य लक्षण बताते ही तुरंत सही प्राथमिक चिकित्सा प्रोटोकॉल शुरू हो जाएगा।',
        },
        exactActions: {
          en: [
            'Check for danger (traffic, fire, electric wires, fumes).',
            'Check if the person is conscious and breathing steadily.',
            'Call 112 or 108 immediately if anything feels life-threatening.',
          ],
          kn: [
            'ಅಪಾಯಗಳಿಲ್ಲವೇ (ವಾಹನ, ಬೆಂಕಿ, ವಿದ್ಯುತ್) ಗಮನಿಸಿ.',
            'ಪ್ರಜ್ಞೆ ಮತ್ತು ಸಾಮಾನ್ಯ ಉಸಿರಾಟ ಪರೀಕ್ಷಿಸಿ.',
            'ಜೀವಕ್ಕೆ ಅಪಾಯ ಅನಿಸಿದರೆ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
          ],
          hi: [
            'खतरों (ट्रैफिक, आग, बिजली, धुआं) की जांच करें।',
            'होश और नियमित सांस की जांच करें।',
            'गंभीर लगे तो तुरंत 112 / 108 पर कॉल करें।',
          ],
        },
        precautions: {
          en: 'Never give food or water until the emergency is clearly understood.',
          kn: 'ಪರಿಸ್ಥಿತಿ ಸ್ಪಷ್ಟವಾಗುವವರೆಗೆ ಆಹಾರ ಅಥವಾ ನೀರು ಕೊಡಬೇಡಿ.',
          hi: 'स्थिति स्पष्ट होने से पहले खाना या पानी न दें।',
        },
        waitForConfirmation: true,
      },
    ],
    sources: [
      'WHO Basic Emergency Care — ABCDE Primary Survey',
      'IFRC / Red Cross General Emergency Escalation',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: ['help', 'emergency', 'sick', 'hurt', 'injured', 'pain'],
      kn: ['ಸಹಾಯ', 'ತುರ್ತು', 'ನೋವು', 'ಗಾಯ', 'sahaya', 'help'],
      hi: ['मदद', 'आपातकाल', 'दर्द', 'चोट', 'madad', 'help'],
    },
  },
];
