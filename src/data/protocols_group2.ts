import type { FirstAidProtocol } from '../types/emergency';

export const PROTOCOLS_GROUP_2: FirstAidProtocol[] = [
  {
    id: 'unconscious_breathing',
    code: 'F',
    severity: 'critical',
    title: {
      en: 'Unconscious but Normally Breathing',
      kn: 'ಪ್ರಜ್ಞಾಹೀನರಾಗಿದ್ದು ಸಾಮಾನ್ಯ ಉಸಿರಾಟ ಇರುವ ಸ್ಥಿತಿ',
      hi: 'बेहोश लेकिन सामान्य सांस चल रही है',
    },
    shortSummary: {
      en: 'Confirm steady normal breathing, call 112/108, and place the person gently on their side in the Recovery Position (unless spinal injury is suspected).',
      kn: 'ಸಾಮಾನ್ಯ ಉಸಿರಾಟವನ್ನು ಖಚಿತಪಡಿಸಿ, 112/108 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ವ್ಯಕ್ತಿಯನ್ನು ನಿಧಾನವಾಗಿ ಪಾರ್ಶ್ವ ಸ್ಥಿತಿಯಲ್ಲಿ (Recovery position) ಮಲಗಿಸಿ (ಬೆನ್ನುಮೂಳೆ ಗಾಯದ ಶಂಕೆ ಇಲ್ಲದಿದ್ದರೆ).',
      hi: 'सामान्य सांस की पुष्टि करें, 112/108 पर कॉल करें, और व्यक्ति को करवट के बल रिकवरी पोजीशन में लिटाएं (यदि रीढ़ की चोट का संदेह न हो)।',
    },
    recognitionSigns: {
      en: [
        'Does not wake up or answer when tapped gently and spoken to loudly',
        'Chest rises and falls regularly with steady normal breathing',
      ],
      kn: [
        'ಕರೆದರೂ ಅಥವಾ ಭುಜ ತಟ್ಟಿದರೂ ಎಚ್ಚರಗೊಳ್ಳದಿರುವುದು',
        'ಎದೆ ನಿಯಮಿತವಾಗಿ ಏರಿಳಿಯುತ್ತಾ ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿರುವುದು',
      ],
      hi: [
        'हिलाने और ज़ोर से आवाज़ देने पर भी कोई प्रतिक्रिया न देना',
        'छाती नियमित रूप से ऊपर-नीचे होते हुए सामान्य सांस चलना',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'NEVER leave an unconscious person flat on their back unattended — their tongue or vomit can block the airway.',
        'If breathing stops or turns into slow occasional gasps, turn them onto their back and start CPR immediately.',
        'If a fall from height or road crash occurred, suspect spinal injury and avoid twisting the neck.',
      ],
      kn: [
        'ಪ್ರಜ್ಞಾಹೀನ ವ್ಯಕ್ತಿಯನ್ನು ಅಂಗಾತ ಮಲಗಿಸಿ ಬಿಡಬೇಡಿ — ನಾಲಿಗೆ ಅಥವಾ ವಾಂತಿ ಶ್ವಾಸನಾಳವನ್ನು ಮುಚ್ಚಬಹುದು.',
        'ಉಸಿರಾಟ ನಿಂತರೆ ತಕ್ಷಣ ಬೆನ್ನ ಮೇಲೆ ಮಲಗಿಸಿ CPR ಆರಂಭಿಸಿ.',
        'ಎತ್ತರದಿಂದ ಬಿದ್ದಿದ್ದರೆ ಅಥವಾ ರಸ್ತೆ ಅಪಘಾತವಾಗಿದ್ದರೆ ಬೆನ್ನುಮೂಳೆ ಗಾಯದ ಶಂಕೆಯಿಂದ ಕುತ್ತಿಗೆ ತಿರುಗಿಸಬೇಡಿ.',
      ],
      hi: [
        'बेहोश व्यक्ति को पीठ के बल सीधे न छोड़ें — जीभ या उल्टी से सांस की नली बंद हो सकती है।',
        'यदि सांस रुक जाए या केवल हल्की सिसकी रह जाए, तो तुरंत सीपीआर शुरू करें।',
        'ऊंचाई से गिरने या सड़क दुर्घटना में रीढ़ की चोट मानकर गर्दन को न मरोड़ें।',
      ],
    },
    initialAssessment: {
      en: 'First confirm normal breathing for 10 seconds, check for severe bleeding, and rule out suspected neck or back injury.',
      kn: 'ಮೊದಲು 10 ಸೆಕೆಂಡ್ ಸಾಮಾನ್ಯ ಉಸಿರಾಟ ಖಚಿತಪಡಿಸಿ, ತೀವ್ರ ರಕ್ತಸ್ರಾವ ಹಾಗೂ ಕುತ್ತಿಗೆ/ಬೆನ್ನು ಗಾಯ ಇದೆಯೇ ಗಮನಿಸಿ.',
      hi: 'पहले 10 सेकंड तक सामान्य सांस जांचें, गंभीर खून बहने व गर्दन/रीढ़ की चोट की जांच करें।',
    },
    doNotDo: {
      en: [
        'Do NOT pour water on their face or force water, glucose, or pills into their mouth.',
        'Do NOT slap their face or shake them violently.',
        'Do NOT place a high pillow under their head while flat on their back.',
      ],
      kn: [
        'ಮುಖದ ಮೇಲೆ ನೀರು ಎರಚಬೇಡಿ ಅಥವಾ ಬಾಯಿಗೆ ನೀರು, ಗ್ಲೂಕೋಸ್ ಅಥವಾ ಮಾತ್ರೆ ಹಾಕಬೇಡಿ.',
        'ಮುಖಕ್ಕೆ ಹೊಡೆಯಬೇಡಿ ಅಥವಾ ಜೋರಾಗಿ ಕುಲುಕಬೇಡಿ.',
        'ಅಂಗಾತ ಮಲಗಿರುವಾಗ ತಲೆಯ ಕೆಳಗೆ ಎತ್ತರದ ದಿಂಬು ಇಡಬೇಡಿ.',
      ],
      hi: [
        'चेहरे पर पानी न छिड़कें और मुंह में पानी, ग्लूकोज़ या दवा बिल्कुल न डालें।',
        'चेहरे पर थप्पड़ न मारें और न ही ज़ोर से झकझोरें।',
        'पीठ के बल लेटे हुए सिर के नीचे ऊंचा तकिया न रखें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 immediately whenever someone does not wake up within seconds or stays unconscious.',
      kn: 'ವ್ಯಕ್ತಿ ಕೆಲವು ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಎಚ್ಚರಗೊಳ್ಳದಿದ್ದರೆ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'यदि व्यक्ति कुछ सेकंड में होश में न आए तो तुरंत 112 / 108 पर कॉल करें।',
    },
    ageConsiderations: {
      en: 'For an infant under 1 year who is unconscious and breathing normally, cradle them in your arms on their side with the head tilted slightly downward to keep the airway clear.',
      kn: '1 ವರ್ಷದೊಳಗಿನ ಶಿಶು ಪ್ರಜ್ಞಾಹೀನವಾಗಿದ್ದು ಉಸಿರಾಡುತ್ತಿದ್ದರೆ, ತಲೆ ಸ್ವಲ್ಪ ಕೆಳಮುಖವಾಗಿರುವಂತೆ ತೋಳುಗಳಲ್ಲಿ ಪಾರ್ಶ್ವವಾಗಿ ಹಿಡಿದುಕೊಳ್ಳಿ.',
      hi: '1 वर्ष से कम शिशु यदि बेहोश हो और सांस ले रहा हो, तो सिर हल्का नीचे झुकाकर अपनी बांहों में करवट से संभालें।',
    },
    followUpQuestions: [
      {
        id: 'q_unc_breathing',
        field: 'isBreathingNormally',
        question: {
          en: 'Are they breathing normally right now (steady chest rise for 10 seconds)?',
          kn: 'ಅವರು ಈಗ ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ (10 ಸೆಕೆಂಡ್ ಎದೆ ನಿಯಮಿತವಾಗಿ ಏರುತ್ತಿದೆಯೇ)?',
          hi: 'क्या वे अभी सामान्य रूप से सांस ले रहे हैं (10 सेकंड तक नियमित छाती उठना)?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, breathing normally', kn: 'ಹೌದು, ಸಾಮಾನ್ಯ ಉಸಿರಾಟವಿದೆ', hi: 'हाँ, सामान्य सांस है' } },
          { value: 'no', label: { en: 'No / not sure', kn: 'ಇಲ್ಲ / ಖಚಿತವಿಲ್ಲ', hi: 'नहीं / पक्का नहीं' } },
        ],
        ifNoBranchToProtocol: 'cardiac_arrest_cpr',
      },
    ],
    steps: [
      {
        id: 'ub_1',
        stepNumber: 1,
        title: {
          en: 'Verify Normal Breathing and Call 112 / 108',
          kn: 'ಸಾಮಾನ್ಯ ಉಸಿರಾಟ ಖಚಿತಪಡಿಸಿ ಮತ್ತು 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ',
          hi: 'सामान्य सांस जांचें और 112 / 108 पर कॉल करें',
        },
        spokenInstruction: {
          en: 'Tilt their chin gently up and watch their chest for 10 seconds to be certain they are breathing steadily. Call 112 or 108 right away.',
          kn: 'ಅವರ ಗಲ್ಲವನ್ನು ನಿಧಾನವಾಗಿ ಮೇಲಕ್ಕೆತ್ತಿ 10 ಸೆಕೆಂಡುಗಳ ಕಾಲ ಎದೆ ನಿಯಮಿತವಾಗಿ ಏರಿಳಿಯುತ್ತಿದೆಯೇ ನೋಡಿ. ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
          hi: 'उनकी ठोड़ी को हल्के से ऊपर उठाएं और 10 सेकंड तक देखें कि छाती नियमित रूप से चल रही है। तुरंत 112 या 108 पर कॉल करें।',
        },
        detailedExplanation: {
          en: 'Ensuring true normal breathing prevents missing a cardiac arrest.',
          kn: 'ನಿಜವಾದ ಸಾಮಾನ್ಯ ಉಸಿರಾಟವನ್ನು ಖಚಿತಪಡಿಸುವುದು ಹೃದಯ ಸ್ತಂಭನವನ್ನು ಗುರುತಿಸಲು ಅತ್ಯಗತ್ಯ.',
          hi: 'नियमित सांस की पुष्टि करना कार्डियक अरेस्ट की पहचान के लिए ज़रूरी है।',
        },
        exactActions: {
          en: [
            'Check chest rise and listen close to the mouth/nose for 10 seconds.',
            'Dial 112 or 108 and stay near the person.',
          ],
          kn: [
            '10 ಸೆಕೆಂಡ್ ಎದೆಯ ಚಲನೆ ಮತ್ತು ಮೂಗಿನ ಬಳಿ ಉಸಿರಾಟ ಗಮನಿಸಿ.',
            '112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ ವ್ಯಕ್ತಿಯ ಬಳಿಯೇ ಇರಿ.',
          ],
          hi: [
            '10 सेकंड तक छाती की गति और मुंह/नाक के पास सांस सुनें।',
            '112 या 108 डायल करें और व्यक्ति के पास रहें।',
          ],
        },
        precautions: {
          en: 'If breathing is absent or only gasping, switch immediately to CPR.',
          kn: 'ಉಸಿರಾಟ ಇಲ್ಲದಿದ್ದರೆ ಅಥವಾ ಕೇವಲ ಉಬ್ಬಸದಂತಿದ್ದರೆ ತಕ್ಷಣ CPR ಆರಂಭಿಸಿ.',
          hi: 'सांस न होने या केवल सिसकी होने पर तुरंत सीपीआर शुरू करें।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'ub_2',
        stepNumber: 2,
        title: {
          en: 'Place in the Recovery Position (If No Spinal Injury)',
          kn: 'ಪಾರ್ಶ್ವ ಸ್ಥಿತಿಯಲ್ಲಿ (Recovery Position) ಮಲಗಿಸಿ (ಬೆನ್ನು ಗಾಯ ಇಲ್ಲದಿದ್ದರೆ)',
          hi: 'रिकवरी पोजीशन (करवट) में लिटाएं (यदि रीढ़ की चोट न हो)',
        },
        spokenInstruction: {
          en: 'If there is no neck or back injury, kneel beside them. Place their nearest arm out at a right angle, bring their far hand against their cheek, bend their far knee, and gently roll them onto their side toward you. Tilt the head slightly back so the airway stays open.',
          kn: 'ಕುತ್ತಿಗೆ ಅಥವಾ ಬೆನ್ನುಮೂಳೆ ಗಾಯದ ಶಂಕೆ ಇಲ್ಲದಿದ್ದರೆ, ಪಕ್ಕದಲ್ಲಿ ಮಂಡಿಯೂರಿ. ಹತ್ತಿರದ ಕೈಯನ್ನು ಪಕ್ಕಕ್ಕೆ ಚಾಚಿ, ದೂರದ ಕೈಯನ್ನು ಕೆನ್ನೆಯ ಕೆಳಗಿಡಿ, ದೂರದ ಮೊಣಕಾಲನ್ನು ಮಡಚಿ ನಿಧಾನವಾಗಿ ನಿಮ್ಮ ಕಡೆಗೆ ಒಂದು ಬದಿಗೆ ತಿರುಗಿಸಿ. ಉಸಿರು ಸರಾಗವಾಗಿರಲು ತಲೆಯನ್ನು ಸ್ವಲ್ಪ ಹಿಂದಕ್ಕೆ ವಾಲಿಸಿ.',
          hi: 'यदि गर्दन या पीठ की चोट का संदेह न हो, तो बगल में बैठें। पास वाले हाथ को बाहर फैलाएं, दूसरे हाथ को उनके गाल के नीचे रखें, दूर वाले घुटने को मोड़ें और धीरे से उन्हें अपनी ओर करवट लिटाएं। सांस की नली खुली रखने के लिए सिर को हल्का पीछे रखें।',
        },
        detailedExplanation: {
          en: 'The recovery position uses gravity to keep the tongue forward and lets fluids or vomit drain safely out of the mouth instead of entering the lungs.',
          kn: 'ಪಾರ್ಶ್ವ ಸ್ಥಿತಿಯು ನಾಲಿಗೆ ಶ್ವಾಸನಾಳವನ್ನು ಮುಚ್ಚದಂತೆ ತಡೆಯುತ್ತದೆ ಮತ್ತು ವಾಂತಿ/ದ್ರವ ಹೊರಹೋಗಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
          hi: 'करवट में लिटाने से जीभ पीछे नहीं गिरती और उल्टी या लार फेफड़ों में जाने के बजाय मुंह से बाहर निकल जाती है।',
        },
        exactActions: {
          en: [
            'Remove spectacles and loosen tight collars or ties.',
            'Roll gently onto their side with the top knee bent to keep them stable.',
            'Tilt the chin slightly upward/forward and watch breathing continuously until help arrives.',
          ],
          kn: [
            'ಕನ್ನಡಕ ತೆಗೆಯಿರಿ ಮತ್ತು ಕುತ್ತಿಗೆಯ ಬಿಗಿಯಾದ ಬಟ್ಟೆ ಸಡಿಲಗೊಳಿಸಿ.',
            'ಮೇಲಿನ ಮೊಣಕಾಲು ಮಡಚಿ ಸ್ಥಿರವಾಗಿ ಪಾರ್ಶ್ವ ಸ್ಥಿತಿಯಲ್ಲಿ ಮಲಗಿಸಿ.',
            'ಆಂಬ್ಯುಲೆನ್ಸ್ ಬರುವವರೆಗೆ ನಿರಂತರವಾಗಿ ಉಸಿರಾಟ ಗಮನಿಸಿ.',
          ],
          hi: [
            'चश्मा उतार दें और गले के पास के तंग कपड़े ढीले करें।',
            'ऊपरी घुटने को मोड़कर करवट के बल स्थिर रखें।',
            'एम्बुलेंस आने तक लगातार सांस की निगरानी करते रहें।',
          ],
        },
        precautions: {
          en: 'If spinal injury IS suspected after a crash or fall, keep them still unless vomiting threatens to choke them — then log-roll carefully keeping head, neck, and back aligned.',
          kn: 'ಅಪಘಾತ ಅಥವಾ ಎತ್ತರದಿಂದ ಬಿದ್ದು ಬೆನ್ನುಮೂಳೆ ಗಾಯದ ಶಂಕೆ ಇದ್ದರೆ, ವಾಂತಿಯಾಗದ ಹೊರತು ಕದಲಿಸಬೇಡಿ.',
          hi: 'यदि दुर्घटना या गिरने से रीढ़ की चोट का संदेह हो, तो उल्टी न होने तक व्यक्ति को न हिलाएं।',
        },
      },
    ],
    sources: [
      'NHS First Aid — Recovery Position',
      'IFRC / Red Cross First Aid — Unresponsive & Breathing',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'unconscious',
        'fainted',
        'suddenly fainted',
        'fell unconscious',
        'passed out',
        'not waking up',
        'not responding but breathing',
        'unconscious but breathing',
        'lost consciousness',
        'unresponsive',
        'recovery position',
      ],
      kn: ['ಪ್ರಜ್ಞೆ ತಪ್ಪಿದೆ', 'ಮೂರ್ಛೆ', 'ಎಚ್ಚರವಿಲ್ಲ', 'prajne', 'moorche', 'unconscious'],
      hi: ['बेहोश', 'होश नहीं', 'चक्कर खाकर गिर', 'मूर्छित', 'behosh', 'unconscious'],
    },
  },
  {
    id: 'seizures',
    code: 'G',
    severity: 'urgent',
    title: {
      en: 'Seizures (Fits / Convulsions)',
      kn: 'ಸೆಳೆತ / ಫಿಟ್ಸ್ (ಮೂರ್ಛೆ ರೋಗದ ಆಘಾತ)',
      hi: 'दौरे पड़ना (मिर्गी / झटके आना)',
    },
    shortSummary: {
      en: 'Protect the head, clear hard objects away, time the seizure, and turn onto their side after shaking stops. NEVER restrain them or put anything in their mouth.',
      kn: 'ತಲೆಯ ಕೆಳಗೆ ಮೃದುವಾದ ಬಟ್ಟೆ ಇಡಿ, ಸುತ್ತಲಿನ ಗಟ್ಟಿ ವಸ್ತುಗಳನ್ನು ಸರಿಸಿ, ಸಮಯ ಗಮನಿಸಿ. ವ್ಯಕ್ತಿಯನ್ನು ಹಿಡಿದಿಡಬೇಡಿ ಮತ್ತು ಬಾಯಿಯಲ್ಲಿ ಏನನ್ನೂ ಇಡಬೇಡಿ.',
      hi: 'सिर के नीचे नरम सहारा रखें, आसपास की सख्त चीज़ें हटाएं, समय नोट करें और झटके रुकने पर करवट लिटाएं। व्यक्ति को पकड़े नहीं और मुंह में कुछ न डालें।',
    },
    recognitionSigns: {
      en: [
        'Sudden stiffening and rhythmic jerking of arms and legs',
        'Eyes rolling back, clenching jaw, drooling, or temporary loss of awareness',
      ],
      kn: [
        'ದೇಹ ಬಿಗಿಯಾಗಿ ಕೈಕಾಲುಗಳು ಜೋರಾಗಿ ಅಲುಗಾಡುವುದು',
        'ಕಣ್ಣುಗಳು ಮೇಲಕ್ಕೆ ತಿರುಗುವುದು, ಹಲ್ಲು ಕಚ್ಚುವುದು ಅಥವಾ ಪ್ರಜ್ಞೆ ತಪ್ಪುವುದು',
      ],
      hi: [
        'शरीर का अकड़ना और हाथ-पैरों में तेज़ झटके आना',
        'आंखें ऊपर चढ़ना, जबड़ा भिंचना, झाग/लार आना या बेहोश होना',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'NEVER put keys, spoons, iron objects, cloth, fingers, or water in the person’s mouth.',
        'NEVER hold down or restrain jerking limbs — this can cause fractures or muscle tears.',
      ],
      kn: [
        'ಬಾಯಿಯೊಳಗೆ ಕೀಲಿ ಕೈ, ಚಮಚ, ಕಬ್ಬಿಣದ ವಸ್ತು, ಬಟ್ಟೆ, ಬೆರಳು ಅಥವಾ ನೀರನ್ನು ಎಂದಿಗೂ ಹಾಕಬೇಡಿ.',
        'ಅಲುಗಾಡುವ ಕೈಕಾಲುಗಳನ್ನು ಬಲವಂತವಾಗಿ ಹಿಡಿದಿಡಬೇಡಿ — ಇದರಿಂದ ಮೂಳೆ ಮುರಿಯಬಹುದು.',
      ],
      hi: [
        'मुंह के अंदर चाबी, चम्मच, लोहा, कपड़ा, उंगली या पानी कभी न डालें।',
        'झटके आने पर व्यक्ति को ज़बरदस्ती पकड़कर न रोकें — इससे हड्डी टूट सकती है।',
      ],
    },
    initialAssessment: {
      en: 'Check the exact time the seizure starts and remove nearby sharp furniture, hot utensils, or traffic hazards.',
      kn: 'ಸೆಳೆತ ಆರಂಭವಾದ ಸಮಯವನ್ನು ನೋಡಿ ಮತ್ತು ಸುತ್ತಲಿನ ಚೂಪಾದ ವಸ್ತುಗಳು ಅಥವಾ ಬಿಸಿ ಪಾತ್ರೆಗಳನ್ನು ದೂರ ಸರಿಸಿ.',
      hi: 'दौरा शुरू होने का सही समय देखें और आसपास से नुकीली चीज़ें, गर्म बर्तन या खतरे हटा दें।',
    },
    doNotDo: {
      en: [
        'Do NOT put anything in their mouth (keys, onion, shoes, spoon, fingers, or water).',
        'Do NOT restrain or pin down their arms or legs.',
        'Do NOT give food, water, or medicine until they are fully awake and alert.',
      ],
      kn: [
        'ಬಾಯಿಗೆ ಕೀಲಿಕೈ, ಈರುಳ್ಳಿ, ಚಮಚ, ಬೆರಳು ಅಥವಾ ನೀರು ಕೊಡಬೇಡಿ.',
        'ಕೈಕಾಲುಗಳನ್ನು ಗಟ್ಟಿಯಾಗಿ ಹಿಡಿದು ನಿಲ್ಲಿಸಲು ಪ್ರಯತ್ನಿಸಬೇಡಿ.',
        'ಸಂಪೂರ್ಣ ಎಚ್ಚರವಾಗುವವರೆಗೆ ಆಹಾರ, ನೀರು ಅಥವಾ ಮಾತ್ರೆ ಕೊಡಬೇಡಿ.',
      ],
      hi: [
        'मुंह में कुछ भी न डालें (चाबी, प्याज, जूता, चम्मच, उंगली या पानी नहीं)।',
        'हाथ-पैरों को कसकर पकड़कर रोकने की कोशिश न करें।',
        'पूरी तरह होश में आने से पहले खाने-पीने या दवा देने की कोशिश न करें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 immediately if the seizure lasts longer than 5 minutes, another seizure starts immediately, this is their first seizure, they were injured, are pregnant, or have trouble breathing afterwards.',
      kn: 'ಸೆಳೆತ 5 ನಿಮಿಷಕ್ಕಿಂತ ಹೆಚ್ಚು ಕಾಲ ಮುಂದುವರಿದರೆ, ಮತ್ತೆ ಮತ್ತೆ ಬಂದರೆ, ಇದು ಮೊದಲ ಬಾರಿಯಾದರೆ, ಗಾಯವಾಗಿದ್ದರೆ ಅಥವಾ ಗರ್ಭಿಣಿಯಾಗಿದ್ದರೆ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'यदि दौरा 5 मिनट से अधिक चले, तुरंत दोबारा आए, पहली बार पड़ा हो, चोट लगी हो, गर्भवती हों या बाद में सांस लेने में दिक्कत हो तो तुरंत 112 / 108 पर कॉल करें।',
    },
    ageConsiderations: {
      en: 'In young children, high fever can trigger febrile seizures. Protect the head, let the seizure finish, place in recovery position, and seek prompt medical care — never immerse the child in ice water.',
      kn: 'ಚಿಕ್ಕ ಮಕ್ಕಳಲ್ಲಿ ಅತಿಯಾದ ಜ್ವರದಿಂದ ಸೆಳೆತ ಬರಬಹುದು. ತಲೆ ರಕ್ಷಿಸಿ, ಸೆಳೆತ ನಿಂತ ಮೇಲೆ ಪಾರ್ಶ್ವ ಸ್ಥಿತಿಯಲ್ಲಿ ಮಲಗಿಸಿ ವೈದ್ಯರಿಗೆ ತೋರಿಸಿ — ತಣ್ಣೀರಿನಲ್ಲಿ ಮುಳುಗಿಸಬೇಡಿ.',
      hi: 'छोटे बच्चों में तेज़ बुखार से दौरा पड़ सकता है। सिर बचाएं, दौरा रुकने पर करवट लिटाएं और डॉक्टर को दिखाएं — बच्चे को बर्फ़ के पानी में न डुबोएं।',
    },
    followUpQuestions: [
      {
        id: 'q_seizure_breathing',
        field: 'isBreathingNormally',
        question: {
          en: 'Has the shaking stopped, and is the person breathing normally?',
          kn: 'ದೇಹದ ನಡುಕ ನಿಂತಿದೆಯೇ ಮತ್ತು ವ್ಯಕ್ತಿ ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ?',
          hi: 'क्या झटके रुक गए हैं और व्यक्ति सामान्य रूप से सांस ले रहा है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Stopped & breathing', kn: 'ನಿಂತಿದೆ ಮತ್ತು ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆ', hi: 'रुक गए, सांस चल रही है' } },
          { value: 'no', label: { en: 'Still seizing / >5 min', kn: 'ಇನ್ನೂ ಮುಂದುವರಿದಿದೆ', hi: 'अभी भी जारी है / 5 मिनट से ज़्यादा' } },
        ],
      },
    ],
    steps: [
      {
        id: 'sz_1',
        stepNumber: 1,
        title: {
          en: 'Protect the Head, Clear Space, and Start Timing',
          kn: 'ತಲೆಯನ್ನು ರಕ್ಷಿಸಿ, ಜಾಗ ತೆರವುಗೊಳಿಸಿ ಮತ್ತು ಸಮಯ ಗಮನಿಸಿ',
          hi: 'सिर की सुरक्षा करें, जगह साफ़ करें और समय देखें',
        },
        spokenInstruction: {
          en: 'Stay calm and note the time. Place a folded jacket, towel, or soft cushion under their head and move hard or sharp objects away. Do not hold them down and do not put anything in their mouth.',
          kn: 'ಶಾಂತವಾಗಿರಿ ಮತ್ತು ಸಮಯ ನೋಡಿ. ಅವರ ತಲೆಯ ಕೆಳಗೆ ಮಡಚಿದ ಬಟ್ಟೆ ಅಥವಾ ಮೃದು ದಿಂಬು ಇಟ್ಟು ಸುತ್ತಲಿನ ಗಟ್ಟಿ/ಚೂಪಾದ ವಸ್ತುಗಳನ್ನು ದೂರ ಸರಿಸಿ. ಅವರನ್ನು ಹಿಡಿದಿಡಬೇಡಿ ಮತ್ತು ಬಾಯಿಯಲ್ಲಿ ಏನನ್ನೂ ಹಾಕಬೇಡಿ.',
          hi: 'शांत रहें और समय नोट करें। उनके सिर के नीचे मुड़ा कपड़ा या नरम तकिया रखें और आसपास से सख्त या नुकीली चीज़ें हटा दें। उन्हें पकड़कर न रोकें और मुंह में कुछ न डालें।',
        },
        detailedExplanation: {
          en: 'Most seizures stop on their own within 1 to 3 minutes. Preventing head injury and avoiding harmful myths like forcing metal into the mouth keeps the person safe.',
          kn: 'ಹೆಚ್ಚಿನ ಸೆಳೆತಗಳು 1 ರಿಂದ 3 ನಿಮಿಷಗಳಲ್ಲಿ ತಾವಾಗಿಯೇ ನಿಲ್ಲುತ್ತವೆ. ತಲೆಗೆ ಪೆಟ್ಟು ಬೀಳದಂತೆ ನೋಡಿಕೊಳ್ಳುವುದು ಅತ್ಯಂತ ಮುಖ್ಯ.',
          hi: 'अधिकांश दौरे 1 से 3 मिनट में अपने आप रुक जाते हैं। सिर को चोट से बचाना और मुंह में कुछ न डालना सबसे सुरक्षित तरीका है।',
        },
        exactActions: {
          en: [
            'Check the clock or phone timer right away.',
            'Cushion the head with a folded cloth or your hands.',
            'Loosen tight collars or neckwear; move furniture away.',
          ],
          kn: [
            'ತಕ್ಷಣ ಗಡಿಯಾರದಲ್ಲಿ ಸಮಯ ನೋಡಿ.',
            'ತಲೆಯ ಕೆಳಗೆ ಮೃದುವಾದ ಬಟ್ಟೆ ಇಡಿ.',
            'ಕುತ್ತಿಗೆಯ ಬಿಗಿಯಾದ ಬಟ್ಟೆ ಸಡಿಲಿಸಿ ಮತ್ತು ಪೀಠೋಪಕರಣಗಳನ್ನು ದೂರ ಸರಿಸಿ.',
          ],
          hi: [
            'तुरंत घड़ी या फ़ोन में समय देखें।',
            'सिर के नीचे मुड़ा हुआ कपड़ा या नरम चीज़ रखें।',
            'गले के तंग कपड़े ढीले करें और आसपास का सामान हटाएं।',
          ],
        },
        precautions: {
          en: 'If the seizure crosses 5 minutes, dial 112 or 108 immediately.',
          kn: 'ಸೆಳೆತ 5 ನಿಮಿಷ ದಾಟಿದರೆ ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
          hi: 'यदि दौरा 5 मिनट से ज़्यादा चले तो तुरंत 112 या 108 पर कॉल करें।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'sz_2',
        stepNumber: 2,
        title: {
          en: 'Turn Onto Side After Shaking Stops and Reassure',
          kn: 'ನಡುಕ ನಿಂತ ನಂತರ ಪಾರ್ಶ್ವ ಸ್ಥಿತಿಯಲ್ಲಿ ಮಲಗಿಸಿ ಧೈರ್ಯ ಹೇಳಿ',
          hi: 'झटके रुकने के बाद करवट लिटाएं और दिलासा दें',
        },
        spokenInstruction: {
          en: 'Once the jerking stops, gently turn them onto their side into the recovery position so saliva drains safely and breathing stays clear. Stay with them and speak calmly until they are fully awake.',
          kn: 'ನಡುಕ ನಿಂತ ನಂತರ ನಿಧಾನವಾಗಿ ಅವರನ್ನು ಪಾರ್ಶ್ವ ಸ್ಥಿತಿಯಲ್ಲಿ ತಿರುಗಿಸಿ, ಇದರಿಂದ ಎಂಜಲು ಸುರಕ್ಷಿತವಾಗಿ ಹೊರಬರುತ್ತದೆ. ಸಂಪೂರ್ಣ ಎಚ್ಚರವಾಗುವವರೆಗೆ ಅವರ ಜೊತೆಯಲ್ಲೇ ಇದ್ದು ಶಾಂತವಾಗಿ ಮಾತನಾಡಿ.',
          hi: 'झटके रुकते ही उन्हें धीरे से करवट लिटा दें ताकि लार बाहर निकल सके और सांस साफ़ रहे। पूरी तरह होश आने तक उनके पास रहें और शांत स्वर में बात करें।',
        },
        detailedExplanation: {
          en: 'People are often sleepy, confused, or embarrassed after a seizure. Reassuring presence prevents falls if they try to stand too soon.',
          kn: 'ಸೆಳೆತದ ನಂತರ ವ್ಯಕ್ತಿಗೆ ಮಂಕು ಮತ್ತು ಗೊಂದಲವಿರಬಹುದು. ಅವರು ತಕ್ಷಣ ಎದ್ದು ಬೀಳದಂತೆ ಜೊತೆಯಲ್ಲಿದ್ದು ನೋಡಿಕೊಳ್ಳಿ.',
          hi: 'दौरे के बाद व्यक्ति को नींद या भ्रम महसूस हो सकता है। पूरी तरह संभलने से पहले उन्हें उठने न दें।',
        },
        exactActions: {
          en: [
            'Turn gently onto one side and check steady normal breathing.',
            'If breathing does not resume after shaking stops, call 112/108 and start CPR.',
            'Do not offer water until they are completely alert and able to swallow safely.',
          ],
          kn: [
            'ನಿಧಾನವಾಗಿ ಒಂದು ಬದಿಗೆ ತಿರುಗಿಸಿ ಸಾಮಾನ್ಯ ಉಸಿರಾಟ ಪರಿಶೀಲಿಸಿ.',
            'ನಡುಕ ನಿಂತ ನಂತರ ಉಸಿರಾಟ ಆರಂಭವಾಗದಿದ್ದರೆ 112/108 ಗೆ ಕರೆ ಮಾಡಿ CPR ಆರಂಭಿಸಿ.',
            'ಸಂಪೂರ್ಣ ಎಚ್ಚರವಾಗುವವರೆಗೆ ನೀರು ಕೊಡಬೇಡಿ.',
          ],
          hi: [
            'धीरे से करवट लिटाएं और सामान्य सांस की जांच करें।',
            'यदि झटके रुकने के बाद सांस न आए तो 112/108 पर कॉल कर सीपीआर शुरू करें।',
            'पूरा होश आने तक पानी पीने को न दें।',
          ],
        },
        precautions: {
          en: 'Seek medical care if it was a first-ever seizure or any injury happened.',
          kn: 'ಇದು ಮೊದಲ ಬಾರಿಯ ಸೆಳೆತವಾಗಿದ್ದರೆ ಅಥವಾ ಗಾಯವಾಗಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.',
          hi: 'यदि यह पहला दौरा था या कोई चोट लगी है तो डॉक्टर को अवश्य दिखाएं।',
        },
      },
    ],
    sources: [
      'WHO Mental Health & Epilepsy First Aid Guidance',
      'NHS First Aid — What to do if someone has a seizure (fit)',
      'IFRC / Red Cross First Aid — Seizures',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'seizure',
        'fits',
        'having fits',
        'convulsion',
        'convulsions',
        'epilepsy',
        'body shaking',
        'shaking uncontrollably',
        'hands and legs shaking',
        'suddenly started shaking',
        'started shaking',
        'foaming at mouth',
        'jerking',
      ],
      kn: ['ಸೆಳೆತ', 'ಫಿಟ್ಸ್', 'ಮೂರ್ಛೆ', 'ನಡುಕ', 'fits', 'seizure', 'seleta'],
      hi: ['दौरा', 'मिर्गी', 'झटके', 'फिट्स', 'mirgi', 'daura', 'fits', 'seizure'],
    },
  },
  {
    id: 'fractures',
    code: 'H',
    severity: 'urgent',
    title: {
      en: 'Fractures (Broken Bones)',
      kn: 'ಮೂಳೆ ಮುರಿತ (ಫ್ರ್ಯಾಕ್ಚರ್)',
      hi: 'हड्डी टूटना (फ्रैक्चर)',
    },
    shortSummary: {
      en: 'Keep the injured limb still, support above and below the fracture with padding, control any bleeding gently, and seek hospital care.',
      kn: 'ಗಾಯಗೊಂಡ ಕೈ/ಕಾಲನ್ನು ಅಲುಗಾಡಿಸದೆ ಸ್ಥಿರವಾಗಿಡಿ, ಗಾಯದ ಮೇಲ್ಭಾಗ ಮತ್ತು ಕೆಳಭಾಗಕ್ಕೆ ಆಧಾರ ನೀಡಿ ಮತ್ತು ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಿರಿ.',
      hi: 'चोटिल अंग को बिल्कुल न हिलाएं, टूटे हिस्से के ऊपर व नीचे सहारा दें, खून बह रहा हो तो सावधानी से रोकें और अस्पताल ले जाएं।',
    },
    recognitionSigns: {
      en: [
        'Severe pain, swelling, bruising, or inability to move or bear weight on the limb',
        'Unnatural angle, deformity, or bone visible through skin (open fracture)',
      ],
      kn: [
        'ತೀವ್ರ ನೋವು, ಬಾವು, ಕಪ್ಪುಗಟ್ಟುವಿಕೆ ಅಥವಾ ಕೈ/ಕಾಲು ಅಲುಗಾಡಿಸಲು ಸಾಧ್ಯವಾಗದಿರುವುದು',
        'ಅಸಹಜ ಬಾಗುವಿಕೆ ಅಥವಾ ಚರ್ಮದ ಹೊರಗೆ ಮೂಳೆ ಕಾಣಿಸುವುದು',
      ],
      hi: [
        'तेज़ दर्द, सूजन, नीला पड़ना या अंग हिलाने/वजन रखने में असमर्थता',
        'अंग का टेढ़ा दिखना या त्वचा से बाहर हड्डी दिखाई देना (ओपन फ्रैक्चर)',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'If the injury is in the neck, back, pelvis, or thigh bone, call 112 / 108 and do NOT move the person.',
        'If bone pokes through skin, do NOT push it back in.',
      ],
      kn: [
        'ಕುತ್ತಿಗೆ, ಬೆನ್ನು, ಸೊಂಟ ಅಥವಾ ತೊಡೆಯ ಮೂಳೆ ಮುರಿದಿದ್ದರೆ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ವ್ಯಕ್ತಿಯನ್ನು ಕದಲಿಸಬೇಡಿ.',
        'ಚರ್ಮದಿಂದ ಹೊರಬಂದ ಮೂಳೆಯನ್ನು ಒಳಕ್ಕೆ ತಳ್ಳಬೇಡಿ.',
      ],
      hi: [
        'यदि चोट गर्दन, पीठ, कूल्हे या जांघ की हड्डी में हो तो 112 / 108 पर कॉल करें और व्यक्ति को न हिलाएं।',
        'बाहर निकली हड्डी को अंदर दबाने की कोशिश न करें।',
      ],
    },
    initialAssessment: {
      en: 'Ask the person not to move, check if there is an open wound/bleeding, and check if fingers or toes below the injury feel warm and tingle-free.',
      kn: 'ಅಲುಗಾಡದಂತೆ ಹೇಳಿ, ರಕ್ತಸ್ರಾವವಿದೆಯೇ ನೋಡಿ ಮತ್ತು ಕೆಳಗಿನ ಬೆರಳುಗಳು ಬೆಚ್ಚಗಿದ್ದು ಸಂವೇದನೆ ಇದೆಯೇ ಗಮನಿಸಿ.',
      hi: 'व्यक्ति से स्थिर रहने को कहें, देखें कि खून तो नहीं बह रहा और नीचे की उंगलियों में गर्माहट व संवेदना है या नहीं।',
    },
    doNotDo: {
      en: [
        'Do NOT try to pull, massage, or straighten a deformed limb.',
        'Do NOT push protruding bone back inside.',
        'Do NOT give food or drink in case surgery is required.',
      ],
      kn: [
        'ವಕ್ರವಾದ ಕೈ/ಕಾಲನ್ನು ಎಳೆಯುವುದು, ಮಸಾಜ್ ಮಾಡುವುದು ಅಥವಾ ನೇರಗೊಳಿಸಲು ಪ್ರಯತ್ನಿಸಬೇಡಿ.',
        'ಹೊರಬಂದ ಮೂಳೆಯನ್ನು ಒಳಗೆ ತಳ್ಳಬೇಡಿ.',
        'ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿರಬಹುದಾದ್ದರಿಂದ ಆಹಾರ ಅಥವಾ ನೀರು ಕೊಡಬೇಡಿ.',
      ],
      hi: [
        'टेढ़े अंग को खींचकर सीधा करने या मालिश करने की कोशिश न करें।',
        'बाहर निकली हड्डी को अंदर न धकेलें।',
        'सर्जरी की संभावना के कारण खाने-पीने को कुछ न दें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 for suspected neck/spine/pelvis/thigh fractures, open fractures with bone visible, severe bleeding, or numbness/coldness below the injury.',
      kn: 'ಕುತ್ತಿಗೆ/ಬೆನ್ನು/ಸೊಂಟ/ತೊಡೆ ಮೂಳೆ ಮುರಿತ, ತೆರೆದ ಮೂಳೆ ಗಾಯ, ತೀವ್ರ ರಕ್ತಸ್ರಾವ ಅಥವಾ ಬೆರಳು ಮರಗಟ್ಟಿದರೆ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'गर्दन, रीढ़, कूल्हे या जांघ के फ्रैक्चर, हड्डी बाहर दिखने, तेज़ खून बहने या नीचे सुन्न पड़ने पर तुरंत 112 / 108 पर कॉल करें।',
    },
    ageConsiderations: {
      en: 'Children’s bones can bend or crack ("greenstick fracture") with significant pain even without obvious deformity — immobilize and get an X-ray.',
      kn: 'ಮಕ್ಕಳ ಮೂಳೆಗಳು ಬಾಗಿದಂತೆ ಮುರಿಯಬಹುದು; ಆಕಾರ ಬದಲಾಗದಿದ್ದರೂ ನೋವಿದ್ದರೆ ಸ್ಥಿರವಾಗಿಟ್ಟು ಎಕ್ಸ್-ರೇ ಮಾಡಿಸಿ.',
      hi: 'बच्चों में हड्डी बिना ज़्यादा टेढ़ी हुए भी टूट सकती है — अंग को स्थिर रखकर एक्स-रे ज़रूर कराएं।',
    },
    followUpQuestions: [
      {
        id: 'q_frac_bleeding',
        field: 'hasSevereBleeding',
        question: {
          en: 'Is there heavy bleeding or bone visible through the skin?',
          kn: 'ತೀವ್ರ ರಕ್ತಸ್ರಾವವಿದೆಯೇ ಅಥವಾ ಚರ್ಮದ ಮೂಲಕ ಮೂಳೆ ಕಾಣಿಸುತ್ತಿದೆಯೇ?',
          hi: 'क्या तेज़ खून बह रहा है या त्वचा के बाहर हड्डी दिखाई दे रही है?',
        },
        quickOptions: [
          { value: 'no', label: { en: 'No open wound', kn: 'ಇಲ್ಲ, ತೆರೆದ ಗಾಯವಿಲ್ಲ', hi: 'नहीं, खुला घाव नहीं' } },
          { value: 'yes', label: { en: 'Yes, bleeding / open', kn: 'ಹೌದು, ರಕ್ತಸ್ರಾವ/ತೆರೆದಿದೆ', hi: 'हाँ, खून/खुला घाव है' } },
        ],
      },
    ],
    steps: [
      {
        id: 'fr_1',
        stepNumber: 1,
        title: {
          en: 'Stop Movement and Support Above and Below',
          kn: 'ಚಲನೆ ನಿಲ್ಲಿಸಿ ಮತ್ತು ಗಾಯದ ಮೇಲ್ಭಾಗ-ಕೆಳಭಾಗಕ್ಕೆ ಆಧಾರ ನೀಡಿ',
          hi: 'हिलना-डुलना रोकें और ऊपर व नीचे सहारा दें',
        },
        spokenInstruction: {
          en: 'Tell the person to stay completely still. Support the injured arm or leg gently with your hands or soft pillows above and below the painful area. Do not try to straighten the bone.',
          kn: 'ವ್ಯಕ್ತಿಗೆ ಸಂಪೂರ್ಣವಾಗಿ ಅಲುಗಾಡದೆ ಇರಲು ಹೇಳಿ. ನೋವಿರುವ ಜಾಗದ ಮೇಲ್ಭಾಗ ಮತ್ತು ಕೆಳಭಾಗವನ್ನು ಕೈಗಳಿಂದ ಅಥವಾ ಮೃದು ದಿಂಬಿನಿಂದ ನಿಧಾನವಾಗಿ ಆಧರಿಸಿ. ಮೂಳೆಯನ್ನು ನೇರಗೊಳಿಸಲು ಪ್ರಯತ್ನಿಸಬೇಡಿ.',
          hi: 'व्यक्ति से बिल्कुल स्थिर रहने को कहें। दर्द वाली जगह के ऊपर और नीचे अपने हाथों या नरम तकिये से सहारा दें। हड्डी को सीधा करने की कोशिश न करें।',
        },
        detailedExplanation: {
          en: 'Keeping broken bone ends from grinding prevents further nerve, muscle, and blood vessel injury.',
          kn: 'ಮುರಿದ ಮೂಳೆಗಳು ಚಲಿಸದಂತೆ ತಡೆಯುವುದರಿಂದ ನರ ಮತ್ತು ರಕ್ತನಾಳಗಳಿಗೆ ಆಗುವ ಹಾನಿ ತಪ್ಪುತ್ತದೆ.',
          hi: 'टूटी हड्डी को स्थिर रखने से नसों और रक्त नलिकाओं को अतिरिक्त नुकसान नहीं होता।',
        },
        exactActions: {
          en: [
            'Support the limb in the exact comfortable position found.',
            'Pad around the limb using folded towels, blankets, or cushions.',
            'For an arm fracture, a gentle cloth sling tied around the neck/shoulder can prevent movement if moving to a clinic.',
          ],
          kn: [
            'ಮುರಿದ ಭಾಗ ಯಾವ ಸ್ಥಿತಿಯಲ್ಲಿದೆಯೋ ಅದೇ ಸ್ಥಿತಿಯಲ್ಲಿ ಆಧಾರ ನೀಡಿ.',
            'ಮಡಚಿದ ಟವೆಲ್ ಅಥವಾ ದಿಂಬುಗಳಿಂದ ಸುತ್ತಲೂ ಆಧಾರ ಕೊಡಿ.',
            'ಕೈ ಮುರಿದಿದ್ದರೆ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯುವಾಗ ಬಟ್ಟೆಯ ಜೋಳಿಗೆ (sling) ಬಳಸಬಹುದು.',
          ],
          hi: [
            'अंग को उसी आरामदायक स्थिति में सहारा दें जिसमें वह है।',
            'तह किए तौलिये या तकियों से चारों ओर सहारा दें।',
            'हाथ टूटने पर क्लिनिक ले जाते समय कपड़े का स्लिंग बना सकते हैं।',
          ],
        },
        precautions: {
          en: 'Never tie bandages directly over the fracture site or protruding bone.',
          kn: 'ಮುರಿದ ಜಾಗದ ಮೇಲೆಯೇ ನೇರವಾಗಿ ಬಿಗಿಯಾಗಿ ಪಟ್ಟಿ ಕಟ್ಟಬೇಡಿ.',
          hi: 'सीधे फ्रैक्चर की जगह या उभरी हुई हड्डी पर पट्टी न बांधें।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'fr_2',
        stepNumber: 2,
        title: {
          en: 'Manage Open Wounds Gently and Apply Wrapped Cold Pack',
          kn: 'ತೆರೆದ ಗಾಯವನ್ನು ಸ್ವಚ್ಛವಾಗಿ ಮುಚ್ಚಿ ಮತ್ತು ಬಟ್ಟೆಯಲ್ಲಿ ಸುತ್ತಿದ ತಂಪು ಪ್ಯಾಕ್ ಇಡಿ',
          hi: 'खुला घाव ढकें और कपड़े में लिपटी ठंडी सिकाई करें',
        },
        spokenInstruction: {
          en: 'If there is an open wound, cover it with a clean dressing and apply gentle pressure around any bone without pushing on the bone. Apply an ice pack wrapped in a cloth near swelling, and arrange hospital transport or call 108.',
          kn: 'ತೆರೆದ ಗಾಯವಿದ್ದರೆ ಸ್ವಚ್ಛ ಬಟ್ಟೆಯಿಂದ ಮುಚ್ಚಿ, ಮೂಳೆಯ ಮೇಲೆ ಒತ್ತದೆ ಸುತ್ತಲೂ ಮೃದು ಒತ್ತಡ ನೀಡಿ. ಬಾವಿನ ಮೇಲೆ ಬಟ್ಟೆಯಲ್ಲಿ ಸುತ್ತಿದ ಐಸ್ ಇಟ್ಟು 108 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಿರಿ.',
          hi: 'यदि खुला घाव हो तो साफ़ पट्टी से ढकें और हड्डी को दबाए बिना किनारों पर हल्का दबाव दें। सूजन पर कपड़े में लिपटी बर्फ़ रखें और 108 पर कॉल करें या अस्पताल ले जाएं।',
        },
        detailedExplanation: {
          en: 'Ice wrapped in cloth reduces swelling and pain while avoiding frostbite on bare skin.',
          kn: 'ಬಟ್ಟೆಯಲ್ಲಿ ಸುತ್ತಿದ ಐಸ್ ಚರ್ಮಕ್ಕೆ ಹಾನಿ ಮಾಡದೆ ಬಾವು ಮತ್ತು ನೋವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
          hi: 'कपड़े में लिपटी बर्फ़ त्वचा को नुकसान पहुंचाए बिना सूजन और दर्द कम करती है।',
        },
        exactActions: {
          en: [
            'Cover open fracture wound with sterile gauze or clean cloth.',
            'Keep fingers/toes exposed to watch for paleness, blueness, or numbness.',
          ],
          kn: [
            'ತೆರೆದ ಗಾಯವನ್ನು ಸ್ವಚ್ಛ ಬಟ್ಟೆಯಿಂದ ಮುಚ್ಚಿ.',
            'ರಕ್ತ ಸಂಚಾರ ಪರೀಕ್ಷಿಸಲು ಬೆರಳುಗಳನ್ನು ಮುಚ್ಚದೆ ಹೊರಗೆ ಇಡಿ.',
          ],
          hi: [
            'खुले घाव को साफ़ कपड़े या पट्टी से ढकें।',
            'रक्त संचार देखने के लिए हाथ या पैर की उंगलियां खुली रखें।',
          ],
        },
        precautions: {
          en: 'If the person has leg, hip, or back pain, wait for an ambulance (112 / 108) instead of carrying them in a car.',
          kn: 'ಕಾಲು, ಸೊಂಟ ಅಥವಾ ಬೆನ್ನಿನ ಗಾಯವಿದ್ದರೆ ಕಾರಿನಲ್ಲಿ ಕರೆದೊಯ್ಯುವ ಬದಲು 112 / 108 ಆಂಬ್ಯುಲೆನ್ಸ್ ಕಾಯುವುದು ಸುರಕ್ಷಿತ.',
          hi: 'पैर, कूल्हे या पीठ की चोट में निजी वाहन से ले जाने के बजाय 112 / 108 एम्बुलेंस का इंतज़ार करें।',
        },
      },
    ],
    sources: [
      'NHS First Aid — Broken bone or fracture',
      'IFRC / Red Cross First Aid — Fractures',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'fracture',
        'broken bone',
        'broken leg',
        'leg is broken',
        'broken hand',
        'broken arm',
        'broke my arm',
        'bone cracked',
        'severe bone pain',
        'cannot move my leg',
        'cannot move his leg',
        'hurt his hand',
        'bone sticking out',
        'sprain',
      ],
      kn: ['ಮೂಳೆ ಮುರಿದಿದೆ', 'ಕೈ ಮುರಿದಿದೆ', 'ಕಾಲು ಮುರಿದಿದೆ', 'moole', 'fracture'],
      hi: ['हड्डी टूट', 'फ्रैक्चर', 'हाथ टूट', 'पैर टूट', 'haddi', 'fracture'],
    },
  },
  {
    id: 'spinal_injuries',
    code: 'I',
    severity: 'critical',
    title: {
      en: 'Suspected Spinal Injuries',
      kn: 'ಬೆನ್ನುಮೂಳೆ / ಕುತ್ತಿಗೆ ಗಾಯದ ಶಂಕೆ',
      hi: 'रीढ़ की हड्डी या गर्दन की संभावित चोट',
    },
    shortSummary: {
      en: 'DO NOT move the person unless in immediate danger (fire/explosion/rising water). Hold the head and neck steady in line and call 112 / 108 immediately.',
      kn: 'ಬೆಂಕಿ ಅಥವಾ ತಕ್ಷಣದ ಪ್ರಾಣಾಪಾಯ ಇಲ್ಲದಿದ್ದರೆ ವ್ಯಕ್ತಿಯನ್ನು ಕದಲಿಸಬೇಡಿ. ತಲೆ ಮತ್ತು ಕುತ್ತಿಗೆಯನ್ನು ನೇರವಾಗಿ ಹಿಡಿದು ಸ್ಥಿರವಾಗಿಡಿ ಮತ್ತು ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'तत्काल जानलेवा खतरा (आग/बाढ़) न हो तो व्यक्ति को बिल्कुल न हिलाएं। सिर और गर्दन को एक सीध में स्थिर पकड़े रहें और तुरंत 112 / 108 पर कॉल करें।',
    },
    recognitionSigns: {
      en: [
        'Fall from height (roof, tree, ladder, stairs), diving accident, or high-speed road crash',
        'Severe neck or back pain, tingling, numbness, or weakness in arms or legs',
        'Unconscious after head/neck trauma',
      ],
      kn: [
        'ಎತ್ತರದಿಂದ ಬೀಳುವುದು, ಈಜು ಅಪಘಾತ ಅಥವಾ ವೇಗದ ರಸ್ತೆ ಅಪಘಾತ',
        'ಕುತ್ತಿಗೆ ಅಥವಾ ಬೆನ್ನಿನಲ್ಲಿ ತೀವ್ರ ನೋವು, ಕೈಕಾಲುಗಳಲ್ಲಿ ಜುಮ್ಮೆನಿಸುವಿಕೆ, ಮರಗಟ್ಟುವಿಕೆ ಅಥವಾ ಬಲಹೀನತೆ',
        'ತಲೆ ಅಥವಾ ಕುತ್ತಿಗೆ ಪೆಟ್ಟಿನ ನಂತರ ಪ್ರಜ್ಞಾಹೀನತೆ',
      ],
      hi: [
        'ऊंचाई से गिरना, पानी में गोता लगाने की चोट या तेज़ सड़क दुर्घटना',
        'गर्दन या पीठ में तेज़ दर्द, हाथ-पैरों में झुनझुनी, सुन्नपन या कमज़ोरी',
        'सिर या गर्दन की चोट के बाद बेहोशी',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'Moving or twisting an injured spine can cause permanent paralysis.',
        'Do NOT pull off a motorcycle helmet unless the airway is blocked and you are trained.',
      ],
      kn: [
        'ಗಾಯಗೊಂಡ ಬೆನ್ನುಮೂಳೆಯನ್ನು ಕದಲಿಸುವುದು ಅಥವಾ ತಿರುಗಿಸುವುದರಿಂದ ಶಾಶ್ವತ ಪಾರ್ಶ್ವವಾಯು ಉಂಟಾಗಬಹುದು.',
        'ಉಸಿರಾಟ ಕಟ್ಟದ ಹೊರತು ಮತ್ತು ತರಬೇತಿ ಇಲ್ಲದಿದ್ದರೆ ಹೆಲ್ಮೆಟ್ ತೆಗೆಯಬೇಡಿ.',
      ],
      hi: [
        'चोटिल रीढ़ को हिलाने या मोड़ने से स्थायी लकवा (पैरालिसिस) हो सकता है।',
        'जब तक सांस की नली बंद न हो और आप प्रशिक्षित न हों, हेलमेट न उतारें।',
      ],
    },
    initialAssessment: {
      en: 'Tell the person immediately: "Do not move your head." Check breathing and severe bleeding without moving their neck.',
      kn: '"ನಿಮ್ಮ ತಲೆಯನ್ನು ಅಲುಗಾಡಿಸಬೇಡಿ" ಎಂದು ತಕ್ಷಣ ಹೇಳಿ. ಕುತ್ತಿಗೆ ಕದಲಿಸದೆ ಉಸಿರಾಟ ಮತ್ತು ರಕ್ತಸ್ರಾವ ಪರಿಶೀಲಿಸಿ.',
      hi: 'व्यक्ति से तुरंत कहें: "अपना सिर बिल्कुल न हिलाएं।" गर्दन हिलाए बिना सांस और तेज़ खून बहने की जांच करें।',
    },
    doNotDo: {
      en: [
        'Do NOT lift, sit up, or carry the person unless immediate fire/traffic/collapse threatens life.',
        'Do NOT bend or twist their neck.',
        'Do NOT remove a crash helmet unless absolutely necessary to maintain breathing.',
      ],
      kn: [
        'ಬೆಂಕಿ ಅಥವಾ ತಕ್ಷಣದ ಅಪಾಯ ಇಲ್ಲದಿದ್ದರೆ ವ್ಯಕ್ತಿಯನ್ನು ಎತ್ತುವುದು, ಕೂರಿಸುವುದು ಅಥವಾ ಕರೆದೊಯ್ಯುವುದು ಮಾಡಬೇಡಿ.',
        'ಕುತ್ತಿಗೆಯನ್ನು ಬಾಗಿಸಬೇಡಿ ಅಥವಾ ತಿರುಗಿಸಬೇಡಿ.',
        'ಉಸಿರಾಟಕ್ಕೆ ಅಡ್ಡಿಯಾಗದ ಹೊರತು ಹೆಲ್ಮೆಟ್ ತೆಗೆಯಬೇಡಿ.',
      ],
      hi: [
        'आग या तत्काल खतरे के बिना व्यक्ति को उठाएं, बिठाएं या घसीटें नहीं।',
        'गर्दन को मोड़ें या घुमाएं नहीं।',
        'सांस बचाने की अति आवश्यकता न हो तो हेलमेट न उतारें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 IMMEDIATELY for every suspected neck or spinal injury.',
      kn: 'ಕುತ್ತಿಗೆ ಅಥವಾ ಬೆನ್ನುಮೂಳೆ ಗಾಯದ ಪ್ರತಿಯೊಂದು ಶಂಕೆಯಲ್ಲೂ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'गर्दन या रीढ़ की चोट के हर संदेह में तुरंत 112 / 108 पर कॉल करें।',
    },
    ageConsiderations: {
      en: 'Young children have proportionally larger heads; if lying flat on a hard board, avoid forcing the chin onto the chest.',
      kn: 'ಚಿಕ್ಕ ಮಕ್ಕಳ ತಲೆ ದೇಹಕ್ಕೆ ಹೋಲಿಸಿದರೆ ದೊಡ್ಡದಾಗಿರುವುದರಿಂದ ಗಲ್ಲ ಎದೆಗೆ ತಾಗದಂತೆ ಸಮತೋಲನದಲ್ಲಿ ಹಿಡಿಯಿರಿ.',
      hi: 'छोटे बच्चों का सिर अनुपात में बड़ा होता है; ध्यान रखें कि ठोड़ी छाती से न चिपके।',
    },
    followUpQuestions: [
      {
        id: 'q_spine_breathing',
        field: 'isBreathingNormally',
        question: {
          en: 'Is the person breathing normally right now?',
          kn: 'ವ್ಯಕ್ತಿ ಈಗ ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ?',
          hi: 'क्या व्यक्ति अभी सामान्य रूप से सांस ले रहा है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, breathing normally', kn: 'ಹೌದು, ಸಾಮಾನ್ಯ ಉಸಿರಾಟವಿದೆ', hi: 'हाँ, सामान्य सांस है' } },
          { value: 'no', label: { en: 'No, not breathing', kn: 'ಇಲ್ಲ, ಉಸಿರಾಡುತ್ತಿಲ್ಲ', hi: 'नहीं, सांस नहीं चल रही' } },
        ],
        ifNoBranchToProtocol: 'cardiac_arrest_cpr',
      },
    ],
    steps: [
      {
        id: 'sp_1',
        stepNumber: 1,
        title: {
          en: 'Keep Still, Call 112 / 108, and Stabilize Head Gently',
          kn: 'ಸ್ಥಿರವಾಗಿಡಿ, 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ತಲೆಯನ್ನು ನಿಧಾನವಾಗಿ ಹಿಡಿದಿರಿ',
          hi: 'स्थिर रखें, 112 / 108 पर कॉल करें और सिर को सहारा दें',
        },
        spokenInstruction: {
          en: 'Do not move the person. Ask someone to call 112 or 108 immediately. Kneel behind their head and gently place your hands on both sides of their head to keep the head, neck, and spine aligned without twisting.',
          kn: 'ವ್ಯಕ್ತಿಯನ್ನು ಕದಲಿಸಬೇಡಿ. ಯಾರಾದರೂ ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಲಿ. ಅವರ ತಲೆಯ ಹಿಂದೆ ಮಂಡಿಯೂರಿ, ತಲೆ ಮತ್ತು ಕುತ್ತಿಗೆ ನೇರವಾಗಿರುವಂತೆ ಎರಡೂ ಕೈಗಳನ್ನು ತಲೆಯ ಎರಡೂ ಬದಿಯಲ್ಲಿ ಮೃದುವಾಗಿ ಇಡಿ.',
          hi: 'व्यक्ति को बिल्कुल न हिलाएं। किसी को तुरंत 112 या 108 पर कॉल करने को कहें। उनके सिर के पीछे बैठकर दोनों हाथों को सिर के दोनों तरफ़ हल्के से रखें ताकि सिर, गर्दन और रीढ़ एक सीध में रहें।',
        },
        detailedExplanation: {
          en: 'Manual inline stabilization stops accidental head turning if the injured person gets startled or tries to look around.',
          kn: 'ಕೈಗಳಿಂದ ತಲೆಯನ್ನು ಸ್ಥಿರವಾಗಿ ಹಿಡಿಯುವುದರಿಂದ ಗಾಯಾಳು ಆಕಸ್ಮಿಕವಾಗಿ ತಲೆ ತಿರುಗಿಸುವುದನ್ನು ತಡೆಯಬಹುದು.',
          hi: 'सिर को दोनों हाथों से सहारा देने से घायल व्यक्ति अनजाने में भी गर्दन नहीं घुमा पाता।',
        },
        exactActions: {
          en: [
            'Rest your forearms on the ground or your knees to keep your hands steady.',
            'Hold the sides of the head gently in the exact position found (unless airway is blocked).',
            'Reassure the person calmly to keep their eyes on the sky/ceiling and stay still.',
          ],
          kn: [
            'ನಿಮ್ಮ ಕೈಗಳು ನಡುಗದಂತೆ ಮೊಣಕೈಗಳನ್ನು ನೆಲ ಅಥವಾ ಮೊಣಕಾಲಿನ ಮೇಲೆ ಇಡಿ.',
            'ವ್ಯಕ್ತಿ ಕಂಡ ಸ್ಥಿತಿಯಲ್ಲೇ ತಲೆಯನ್ನು ನಿಧಾನವಾಗಿ ಹಿಡಿದಿಡಿ.',
            'ಮೇಲೆ ನೋಡುತ್ತಾ ಶಾಂತವಾಗಿರಲು ಧೈರ್ಯ ತುಂಬಿ.',
          ],
          hi: [
            'हाथ स्थिर रखने के लिए अपनी कोहनियाँ ज़मीन या घुटनों पर टिकाएं।',
            'सिर को उसी स्थिति में आराम से थामे रहें।',
            'व्यक्ति को ऊपर देखते रहने और शांत रहने का भरोसा दिलाएं।',
          ],
        },
        precautions: {
          en: 'Keep them warm with a jacket or blanket laid lightly over them without lifting their body.',
          kn: 'ದೇಹವನ್ನು ಎತ್ತದೆ ಮೇಲಿನಿಂದ ಹಗುರವಾದ ಬಟ್ಟೆ ಅಥವಾ ಕಂಬಳಿ ಹಾಕಿ ಬೆಚ್ಚಗಿಡಿ.',
          hi: 'शरीर को उठाए बिना ऊपर से हल्का कंबल या जैकेट ढक दें।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'sp_2',
        stepNumber: 2,
        title: {
          en: 'Monitor Airway and Wait for Trained Paramedics',
          kn: 'ಉಸಿರಾಟ ಗಮನಿಸಿ ಮತ್ತು ತರಬೇತಿ ಪಡೆದ ಆಂಬ್ಯುಲೆನ್ಸ್ ತಂಡಕ್ಕಾಗಿ ಕಾಯಿರಿ',
          hi: 'सांस पर नज़र रखें और प्रशिक्षित मेडिकल टीम का इंतज़ार करें',
        },
        spokenInstruction: {
          en: 'Keep watching their breathing and consciousness until ambulance paramedics arrive with a spine board and neck collar. Control any external bleeding with gentle direct pressure without moving the spine.',
          kn: 'ಆಂಬ್ಯುಲೆನ್ಸ್ ಸಿಬ್ಬಂದಿ ಬರುವವರೆಗೆ ಉಸಿರಾಟ ಮತ್ತು ಪ್ರಜ್ಞೆಯನ್ನು ಗಮನಿಸುತ್ತಿರಿ. ಹೊರಗಿನ ರಕ್ತಸ್ರಾವವಿದ್ದರೆ ಬೆನ್ನುಮೂಳೆ ಕದಲಿಸದೆ ನೇರ ಒತ್ತಡದಿಂದ ತಡೆಯಿರಿ.',
          hi: 'एम्बुलेंस टीम के स्पाइन बोर्ड और कॉलर लेकर आने तक सांस और होश पर नज़र रखें। बाहर खून बह रहा हो तो रीढ़ हिलाए बिना हल्के दबाव से रोकें।',
        },
        detailedExplanation: {
          en: 'Trained paramedics use cervical collars and rigid stretchers to move spinal injury patients safely.',
          kn: 'ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ವಿಶೇಷ ನೆಕ್ ಕಾಲರ್ ಮತ್ತು ಸ್ಟ್ರೆಚರ್ ಬಳಸಿ ಸುರಕ್ಷಿತವಾಗಿ ಸ್ಥಳಾಂತರಿಸುತ್ತಾರೆ.',
          hi: 'प्रशिक्षित पैरामेडिक्स नेक कॉलर और विशेष स्ट्रेचर से सुरक्षित तरीके से मरीज़ को ले जाते हैं।',
        },
        exactActions: {
          en: [
            'Monitor normal breathing continuously.',
            'Only if they stop breathing normally: prioritize CPR immediately.',
          ],
          kn: [
            'ನಿರಂತರವಾಗಿ ಉಸಿರಾಟವನ್ನು ಗಮನಿಸಿ.',
            'ಉಸಿರಾಟ ನಿಂತರೆ ಮಾತ್ರ ತಕ್ಷಣ CPR ಆರಂಭಿಸಿ.',
          ],
          hi: [
            'लगातार सामान्य सांस की निगरानी करें।',
            'केवल तभी हस्तक्षेप करें यदि सांस रुक जाए (तब तुरंत सीपीआर प्राथमिकता है)।',
          ],
        },
        precautions: {
          en: 'Do not transport suspected spinal trauma seated in an auto-rickshaw or car if ambulance transport is reachable.',
          kn: 'ಆಂಬ್ಯುಲೆನ್ಸ್ ಲಭ್ಯವಿರುವಾಗ ಬೆನ್ನುಮೂಳೆ ಗಾಯಾಳುವನ್ನು ಆಟೋ ಅಥವಾ ಕಾರಿನಲ್ಲಿ ಕೂರಿಸಿ ಕರೆದೊಯ್ಯಬೇಡಿ.',
          hi: 'यदि एम्बुलेंस पहुंच सकती हो तो रीढ़ की चोट वाले व्यक्ति को ऑटो या कार में बैठाकर न ले जाएं।',
        },
      },
    ],
    sources: [
      'WHO Basic Emergency Care — Trauma & Spinal Immobilization',
      'IFRC / Red Cross First Aid — Suspected Spinal Injury',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'spine',
        'spinal',
        'spine injury',
        'neck injury',
        'back injury',
        'backbone injury',
        'fell from stairs',
        'fell from the stairs',
        'fell from building',
        'fell from height',
        'neck hurting badly',
        'hurt his neck',
        'cannot move after falling',
        'cant move legs',
        'paralysis',
      ],
      kn: ['ಬೆನ್ನುಮೂಳೆ', 'ಕುತ್ತಿಗೆ ಗಾಯ', 'ಮೇಲಿಂದ ಬಿದ್ದಿದ್ದಾರೆ', 'bennumoole', 'kuttige', 'spinal'],
      hi: ['रीढ़ की हड्डी', 'गर्दन में चोट', 'पीठ की चोट', 'ऊंचाई से गिर', 'reedh', 'gardan', 'spinal'],
    },
  },
  {
    id: 'snakebite',
    code: 'J',
    severity: 'critical',
    title: {
      en: 'Snakebite',
      kn: 'ಹಾವು ಕಡಿತ',
      hi: 'सांप का काटना (स्नेकबाइट)',
    },
    shortSummary: {
      en: 'Keep the person calm and completely still, immobilize the bitten limb gently with a splint, remove tight jewellery/shoes, and get to a hospital with Anti-Snake Venom (ASV) immediately. NEVER cut, suck, or tie a tight tourniquet.',
      kn: 'ವ್ಯಕ್ತಿಯನ್ನು ಶಾಂತವಾಗಿ ಮತ್ತು ಚಲನೆಯಿಲ್ಲದೆ ಇರಿಸಿ, ಕಡಿದ ಕೈ/ಕಾಲನ್ನು ಮೃದು ಪಟ್ಟಿಯಿಂದ ಸ್ಥಿರಗೊಳಿಸಿ, ಉಂಗುರ/ಬಳೆ ತೆಗೆಯಿರಿ ಮತ್ತು ತಕ್ಷಣ Anti-Snake Venom (ASV) ಇರುವ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಿರಿ. ಗಾಯ ಕತ್ತರಿಸಬೇಡಿ, ಹೀರಬೇಡಿ ಅಥವಾ ಬಿಗಿ ಹಗ್ಗ ಕಟ್ಟಬೇಡಿ.',
      hi: 'व्यक्ति को शांत और बिल्कुल स्थिर रखें, काटे गए अंग को हल्के स्प्लिंट से स्थिर करें, अंगूठी/कंगन उतारें और तुरंत एंटी-स्नेक वेनम (ASV) वाले अस्पताल ले जाएं। घाव काटें नहीं, मुंह से चूसें नहीं और कसकर रस्सी/टूर्निकेट न बांधें।',
    },
    recognitionSigns: {
      en: [
        'Fang marks or scratch on skin, pain, swelling, or redness/blistering around the bite',
        'Drooping eyelids, blurred vision, difficulty swallowing/speaking, or unusual bleeding (systemic venom signs)',
      ],
      kn: [
        'ಚರ್ಮದ ಮೇಲೆ ಹಲ್ಲಿನ ಗುರುತು, ನೋವು, ಬಾವು ಅಥವಾ ಕೆಂಪಾಗುವಿಕೆ',
        'ಕಣ್ಣು ರೆಪ್ಪೆ ಭಾರವಾಗುವುದು, ಮಸುಕು ದೃಷ್ಟಿ, ನುಂಗಲು/ಮಾತನಾಡಲು ತೊಂದರೆ ಅಥವಾ ಅಸಹಜ ರಕ್ತಸ್ರಾವ',
      ],
      hi: [
        'त्वचा पर दांत के निशान, दर्द, सूजन या लालिमा',
        'पलकों का भारी होना, धुंधला दिखना, निगलने/बोलने में कठिनाई या असामान्य खून बहना',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'Do NOT try to catch or kill the snake — risk of a second bite.',
        'Every snakebite needs urgent hospital observation because Anti-Snake Venom (ASV) is the ONLY specific treatment.',
        'Do NOT waste time on traditional healers, mantras, or herbal pastes.',
      ],
      kn: [
        'ಹಾವನ್ನು ಹಿಡಿಯಲು ಅಥವಾ ಕೊಲ್ಲಲು ಹೋಗಬೇಡಿ — ಮತ್ತೆ ಕಡಿಯುವ ಅಪಾಯವಿದೆ.',
        'ಹಾವು ಕಡಿತಕ್ಕೆ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ನೀಡುವ Anti-Snake Venom (ASV) ಮಾತ್ರ ನಿಜವಾದ ಚಿಕಿತ್ಸೆ.',
        'ಮಂತ್ರ, ತಂತ್ರ ಅಥವಾ ನಾಟಿ ಔಷಧಿಗಳಲ್ಲಿ ಅಮೂಲ್ಯ ಸಮಯ ವ್ಯರ್ಥ ಮಾಡಬೇಡಿ.',
      ],
      hi: [
        'सांप को पकड़ने या मारने की कोशिश न करें — दोबारा काटने का खतरा रहता है।',
        'एंटी-स्नेक वेनम (ASV) ही एकमात्र प्रभावी इलाज है — तुरंत अस्पताल पहुंचें।',
        'झाड़-फूंक, मंत्र या देसी लेप में कीमती समय बर्बाद न करें।',
      ],
    },
    initialAssessment: {
      en: 'Move the person safely away from the snake, keep them lying calmly with the bitten limb still, and check breathing and alertness.',
      kn: 'ವ್ಯಕ್ತಿಯನ್ನು ಹಾವಿನಿಂದ ಸುರಕ್ಷಿತ ದೂರಕ್ಕೆ ಸರಿಸಿ, ಕಡಿದ ಕೈ/ಕಾಲು ಅಲುಗಾಡದಂತೆ ಮಲಗಿಸಿ ಉಸಿರಾಟ ಗಮನಿಸಿ.',
      hi: 'व्यक्ति को सांप से सुरक्षित दूरी पर ले जाएं, काटे गए अंग को स्थिर रखते हुए लिटाएं और सांस पर नज़र रखें।',
    },
    doNotDo: {
      en: [
        'NEVER cut or incise the bite wound.',
        'NEVER suck the wound with your mouth.',
        'NEVER tie a tight rope, cloth, or tourniquet above the bite — this causes severe tissue death/gangrene.',
        'NEVER apply ice, mud, cow dung, herbs, chilli, or electric shocks.',
        'NEVER let the victim walk or run — muscle movement spreads venom faster.',
      ],
      kn: [
        'ಕಡಿದ ಜಾಗವನ್ನು ಎಂದಿಗೂ ಕತ್ತರಿಸಬೇಡಿ ಅಥವಾ ಚುಚ್ಚಬೇಡಿ.',
        'ಬಾಯಿಯಿಂದ ವಿಷವನ್ನು ಹೀರುವ ಪ್ರಯತ್ನ ಮಾಡಬೇಡಿ.',
        'ಗಾಯದ ಮೇಲೆ ಹಗ್ಗ ಅಥವಾ ಬಟ್ಟೆಯನ್ನು ಬಿಗಿಯಾಗಿ (Tourniquet) ಕಟ್ಟಬೇಡಿ — ಇದರಿಂದ ಕೈಕಾಲು ಕೊಳೆಯಬಹುದು.',
        'ಐಸ್, ಮಣ್ಣು, ಸಗಣಿ, ಗಿಡಮೂಲಿಕೆ ಅಥವಾ ವಿದ್ಯುತ್ ಶಾಕ್ ನೀಡಬೇಡಿ.',
        'ವ್ಯಕ್ತಿಯನ್ನು ನಡೆಯಲು ಅಥವಾ ಓಡಲು ಬಿಡಬೇಡಿ.',
      ],
      hi: [
        'काटे गए स्थान पर कभी चीरा न लगाएं या काटें नहीं।',
        'मुंह से ज़हर चूसने की कोशिश कभी न करें।',
        'काटने की जगह के ऊपर कसकर रस्सी या टूर्निकेट कभी न बांधें — इससे अंग सड़ सकता है।',
        'बर्फ़, मिट्टी, गोबर, जड़ी-बूटी या बिजली का झटका न लगाएं।',
        'पीड़ित को चलने या दौड़ने न दें — चलने से ज़हर तेज़ी से फैलता है।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 108 / 112 or transport immediately (carrying the victim, not walking) to the nearest Government Hospital / CHC / hospital stocked with Anti-Snake Venom (ASV).',
      kn: 'ತಕ್ಷಣ 108 / 112 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ವ್ಯಕ್ತಿಯನ್ನು ಎತ್ತಿಕೊಂಡು Anti-Snake Venom (ASV) ಲಭ್ಯವಿರುವ ಹತ್ತಿರದ ಸರ್ಕಾರಿ/ದೊಡ್ಡ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಿರಿ.',
      hi: 'तुरंत 108 / 112 पर कॉल करें या पीड़ित को उठाकर (चलाए बिना) निकटतम सरकारी/ASV उपलब्ध अस्पताल ले जाएं।',
    },
    ageConsiderations: {
      en: 'Children receive a higher venom dose relative to body weight and can deteriorate rapidly — keep them completely calm and rush to hospital.',
      kn: 'ಮಕ್ಕಳ ದೇಹದ ತೂಕ ಕಡಿಮೆ ಇರುವುದರಿಂದ ವಿಷದ ಪರಿಣಾಮ ಬೇಗನೆ ಹೆಚ್ಚಾಗಬಹುದು — ಮಗುವನ್ನು ಶಾಂತವಾಗಿಟ್ಟು ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಿರಿ.',
      hi: 'बच्चों के कम वजन के कारण ज़हर का असर तेज़ी से हो सकता है — बच्चे को शांत रखकर तुरंत अस्पताल ले जाएं।',
    },
    followUpQuestions: [
      {
        id: 'q_snake_breathing',
        field: 'isBreathingNormally',
        question: {
          en: 'Is the person awake and breathing normally without drooping eyelids or slurred speech?',
          kn: 'ವ್ಯಕ್ತಿ ಎಚ್ಚರವಾಗಿದ್ದು ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ? ಕಣ್ಣುರೆಪ್ಪೆ ಜಾರುವುದು ಅಥವಾ ಮಾತಿನಲ್ಲಿ ತೊದಲುವಿಕೆ ಇದೆಯೇ?',
          hi: 'क्या व्यक्ति होश में है और सामान्य सांस ले रहा है (पलकें झुकने या बोलने में दिक्कत तो नहीं)?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Awake & breathing', kn: 'ಎಚ್ಚರವಿದ್ದು ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆ', hi: 'होश में और सांस सामान्य' } },
          { value: 'no', label: { en: 'Drowsy / weak breathing', kn: 'ಮಂಪರು / ಉಸಿರಾಟದ ತೊಂದರೆ', hi: 'सुस्ती / सांस में दिक्कत' } },
        ],
      },
    ],
    steps: [
      {
        id: 'sn_1',
        stepNumber: 1,
        title: {
          en: 'Keep Victim Calm, Still, and Call 108 / 112',
          kn: 'ವ್ಯಕ್ತಿಯನ್ನು ಶಾಂತವಾಗಿ, ಅಲುಗಾಡದೆ ಇರಿಸಿ ಮತ್ತು 108 / 112 ಗೆ ಕರೆ ಮಾಡಿ',
          hi: 'पीड़ित को शांत व स्थिर रखें और 108 / 112 पर कॉल करें',
        },
        spokenInstruction: {
          en: 'Move the person away from the snake safely and have them lie down calmly. Do not let them walk or panic. Call 108 or 112 right now to transport them to a hospital with Anti-Snake Venom.',
          kn: 'ವ್ಯಕ್ತಿಯನ್ನು ಹಾವಿನಿಂದ ಸುರಕ್ಷಿತ ದೂರಕ್ಕೆ ಕರೆತಂದು ಶಾಂತವಾಗಿ ಮಲಗಿಸಿ. ನಡೆಯಲು ಅಥವಾ ಗಾಬರಿಯಾಗಲು ಬಿಡಬೇಡಿ. Anti-Snake Venom ಇರುವ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಲು ಈಗಲೇ 108 ಅಥವಾ 112 ಗೆ ಕರೆ ಮಾಡಿ.',
          hi: 'पीड़ित को सांप से सुरक्षित दूर ले जाकर शांत अवस्था में लिटा दें। उन्हें चलने या घबराने न दें। एंटी-स्नेक वेनम वाले अस्पताल ले जाने के लिए अभी 108 या 112 पर कॉल करें।',
        },
        detailedExplanation: {
          en: 'Muscle contraction pumps venom through lymphatics. Calmness and immobility slow venom spread.',
          kn: 'ಶಾಂತವಾಗಿರುವುದು ಮತ್ತು ಕೈಕಾಲು ಅಲುಗಾಡಿಸದಿರುವುದು ವಿಷವು ದೇಹದಲ್ಲಿ ವೇಗವಾಗಿ ಹರಡುವುದನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ.',
          hi: 'शांत रहने और अंग न हिलाने से शरीर में ज़हर फैलने की गति धीमी पड़ती है।',
        },
        exactActions: {
          en: [
            'Lay the person down comfortably on their left side if nauseous, or flat with head supported.',
            'Remove rings, bangles, anklets, watches, and tight shoes on the bitten limb before swelling begins.',
            'If safe, note the time of the bite and snake appearance from a safe distance (do NOT chase it).',
          ],
          kn: [
            'ವಾಂತಿ ಬರುವಂತಿದ್ದರೆ ಎಡಬದಿಗೆ ಮಲಗಿಸಿ.',
            'ಬಾವು ಬರುವ ಮೊದಲೇ ಕಡಿದ ಕೈ/ಕಾಲಿನ ಉಂಗುರ, ಬಳೆ, ಕಾಲ್ಗೆಜ್ಜೆ, ವಾಚ್ ಮತ್ತು ಬೂಟುಗಳನ್ನು ತೆಗೆಯಿರಿ.',
            'ಕಡಿದ ಸಮಯವನ್ನು ಗಮನಿಸಿ (ಹಾವಿನ ಹಿಂದೆ ಓಡಬೇಡಿ).',
          ],
          hi: [
            'मतली होने पर बाईं करवट लिटाएं।',
            'सूजन शुरू होने से पहले अंगूठी, कंगन, पायल, घड़ी और तंग जूते उतार दें।',
            'काटने का समय नोट करें (सांप का पीछा न करें)।',
          ],
        },
        precautions: {
          en: 'Never wash aggressively, cut, suck, or tie a tight rope around the limb.',
          kn: 'ಗಾಯವನ್ನು ಕತ್ತರಿಸಬೇಡಿ, ಹೀರಬೇಡಿ ಅಥವಾ ಬಿಗಿಯಾಗಿ ಹಗ್ಗ ಕಟ್ಟಬೇಡಿ.',
          hi: 'घाव को काटें, चूसें या कसकर बांधें नहीं।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'sn_2',
        stepNumber: 2,
        title: {
          en: 'Immobilize the Bitten Limb Gently and Reach Hospital',
          kn: 'ಕಡಿದ ಕೈ/ಕಾಲನ್ನು ಮೃದುವಾಗಿ ಸ್ಥಿರಗೊಳಿಸಿ ಮತ್ತು ಆಸ್ಪತ್ರೆಗೆ ತಲುಪಿ',
          hi: 'काटे गए अंग को हल्के से स्थिर करें और अस्पताल पहुंचाएं',
        },
        spokenInstruction: {
          en: 'Immobilize the bitten arm or leg like a fracture using a soft wooden splint or rolled magazine and loose cloth ties, keeping it at or slightly below heart level. Do NOT tie tightly. Watch breathing closely until reaching hospital.',
          kn: 'ಕಡಿದ ಕೈ ಅಥವಾ ಕಾಲನ್ನು ಮೃದು ಕೋಲು ಅಥವಾ ಮಡಚಿದ ಕಾಗದದ ಆಧಾರದಿಂದ ಸಡಿಲವಾಗಿ ಕಟ್ಟಿ ಅಲುಗಾಡದಂತೆ ಇಡಿ. ಬಿಗಿಯಾಗಿ ಕಟ್ಟಬೇಡಿ. ಆಸ್ಪತ್ರೆ ತಲುಪುವವರೆಗೆ ಉಸಿರಾಟ ಗಮನಿಸಿ.',
          hi: 'काटे गए हाथ या पैर को लकड़ी की पट्टी या मुड़े अख़बार और ढीले कपड़े से फ्रैक्चर की तरह स्थिर करें, कसकर न बांधें। अस्पताल पहुंचने तक सांस पर नज़र रखें।',
        },
        detailedExplanation: {
          en: 'A gentle splint keeps joints still without cutting off arterial blood supply.',
          kn: 'ಮೃದು ಸ್ಪ್ಲಿಂಟ್ ರಕ್ತ ಸಂಚಾರವನ್ನು ತಡೆಯದೆ ಕೀಲುಗಳು ಅಲುಗಾಡದಂತೆ ನೋಡಿಕೊಳ್ಳುತ್ತದೆ.',
          hi: 'हल्का स्प्लिंट रक्त प्रवाह रोके बिना अंग को हिलने से बचाता है।',
        },
        exactActions: {
          en: [
            'Check that you can easily slide a finger under any cloth tie used to hold the splint.',
            'Carry the victim on a stretcher or vehicle to the nearest hospital stocked with ASV.',
          ],
          kn: [
            'ಕಟ್ಟಿದ ಬಟ್ಟೆಯ ಕೆಳಗೆ ಒಂದು ಬೆರಳು ಸುಲಭವಾಗಿ ಹೋಗುವಷ್ಟು ಸಡಿಲವಾಗಿರಲಿ.',
            'ವ್ಯಕ್ತಿಯನ್ನು ಸ್ಟ್ರೆಚರ್ ಅಥವಾ ವಾಹನದಲ್ಲಿ ASV ಇರುವ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಿರಿ.',
          ],
          hi: [
            'सुनिश्चित करें कि बंधे कपड़े के नीचे एक उंगली आसानी से जा सके।',
            'पीड़ित को स्ट्रेचर या वाहन से ASV सुविधा वाले नजदीकी अस्पताल पहुंचाएं।',
          ],
        },
        precautions: {
          en: 'If the person stops breathing during transit (possible with krait/cobra neurotoxic bites), give rescue breaths / CPR immediately.',
          kn: 'ಪ್ರಯಾಣದಲ್ಲಿ ಉಸಿರಾಟ ನಿಂತರೆ ತಕ್ಷಣ CPR ನೀಡಿ.',
          hi: 'रास्ते में यदि सांस रुक जाए तो तुरंत सीपीआर शुरू करें।',
        },
      },
    ],
    sources: [
      'Ministry of Health & Family Welfare India (MoHFW) Standard Treatment Guidelines — Snakebite',
      'WHO Guidelines for the Management of Snakebites (South-East Asia)',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'snake',
        'snakebite',
        'snake bite',
        'snake bit me',
        'snake bit',
        'bitten by snake',
        'bitten by a snake',
        'snake bite on leg',
        'snake bite on hand',
        'poisonous snake bite',
        'snake bite swelling',
        'something bit me',
        'viper',
        'cobra',
        'krait',
      ],
      kn: ['ಹಾವು', 'ಹಾವು ಕಚ್ಚಿದೆ', 'ಹಾವು ಕಡಿತ', 'havu', 'haavu', 'snake'],
      hi: ['सांप', 'सांप ने काट', 'सर्पदंश', 'saamp', 'saap', 'snake'],
    },
  },
];
