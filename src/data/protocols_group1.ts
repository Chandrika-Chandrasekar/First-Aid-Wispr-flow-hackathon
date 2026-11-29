import type { FirstAidProtocol } from '../types/emergency';

export const PROTOCOLS_GROUP_1: FirstAidProtocol[] = [
  {
    id: 'severe_bleeding',
    code: 'A',
    severity: 'critical',
    title: {
      en: 'Severe Bleeding',
      kn: 'ತೀವ್ರ ರಕ್ತಸ್ರಾವ',
      hi: 'गंभीर रक्तस्राव (तेज़ खून बहना)',
    },
    shortSummary: {
      en: 'Control heavy blood loss immediately using firm, continuous direct pressure with a clean cloth or dressing.',
      kn: 'ಸ್ವಚ್ಛವಾದ ಬಟ್ಟೆ ಅಥವಾ ಗಾಜ್‌ನಿಂದ ಗಾಯದ ಮೇಲೆ ಗಟ್ಟಿಯಾಗಿ ನಿರಂತರ ಒತ್ತಡ ಹಾಕಿ ರಕ್ತಸ್ರಾವವನ್ನು ತಕ್ಷಣ ನಿಯಂತ್ರಿಸಿ.',
      hi: 'साफ़ कपड़े या पट्टी से घाव पर मज़बूत और लगातार सीधा दबाव डालकर भारी खून बहना तुरंत रोकें।',
    },
    recognitionSigns: {
      en: [
        'Blood spurting, flowing rapidly, or pooling on clothes or the ground',
        'Soaking rapidly through bandages or clothes',
        'Pale, cold, clammy skin, dizziness, or confusion (signs of shock)',
      ],
      kn: [
        'ರಕ್ತ ವೇಗವಾಗಿ ಚಿಮ್ಮುವುದು ಅಥವಾ ಬಟ್ಟೆ/ನೆಲದ ಮೇಲೆ ಹರಿಯುವುದು',
        'ಬಟ್ಟೆ ಅಥವಾ ಬ್ಯಾಂಡೇಜ್ ಬೇಗನೆ ರಕ್ತದಿಂದ ನೆನೆಯುವುದು',
        'ಮುಖ ಬಿಳಿಚಿಕೊಳ್ಳುವುದು, ತಣ್ಣನೆಯ ಬೆವರು, ತಲೆತಿರುಗುವಿಕೆ ಅಥವಾ ಗೊಂದಲ',
      ],
      hi: [
        'खून तेज़ी से बहना, फव्वारे की तरह निकलना या कपड़ों/ज़मीन पर जमा होना',
        'पट्टी या कपड़े का तुरंत खून से भीग जाना',
        'त्वचा पीली या ठंडी पड़ना, चक्कर आना या घबराहट (शॉक के लक्षण)',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'Make sure the surroundings are safe (traffic, electricity, broken glass) before approaching.',
        'Ask someone nearby to call 112 or 108 immediately while you start direct pressure.',
        'Do NOT pull out any glass, metal, or knife stuck inside the wound.',
      ],
      kn: [
        'ಹತ್ತಿರ ಹೋಗುವ ಮೊದಲು ಸುತ್ತಮುತ್ತಲಿನ ಸ್ಥಳ ಸುರಕ್ಷಿತವಾಗಿದೆಯೇ (ವಾಹನಗಳು, ವಿದ್ಯುತ್, ಗಾಜಿನ ಚೂರು) ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
        'ನೀವು ಗಾಯದ ಮೇಲೆ ಒತ್ತಡ ಹಾಕುತ್ತಿರುವಾಗಲೇ ಹತ್ತಿರದವರಿಗೆ ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಲು ಹೇಳಿ.',
        'ಗಾಯದೊಳಗೆ ಸಿಲುಕಿರುವ ಗಾಜು, ಕಬ್ಬಿಣ ಅಥವಾ ಯಾವುದೇ ವಸ್ತುವನ್ನು ಹೊರಗೆ ಎಳೆಯಬೇಡಿ.',
      ],
      hi: [
        'पास जाने से पहले सुनिश्चित करें कि आसपास का स्थान सुरक्षित है (ट्रैफिक, बिजली, टूटा कांच)।',
        'सीधा दबाव डालते समय पास के किसी व्यक्ति से तुरंत 112 या 108 पर कॉल करने को कहें।',
        'घाव के अंदर फंसे कांच, धातु या किसी भी चीज़ को बाहर न खींचें।',
      ],
    },
    initialAssessment: {
      en: 'Check if the person is conscious and breathing while checking where the heaviest bleeding is coming from.',
      kn: 'ವ್ಯಕ್ತಿ ಪ್ರಜ್ಞೆಯಲ್ಲಿದ್ದಾರೆಯೇ ಮತ್ತು ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ ಎಂದು ಗಮನಿಸುತ್ತಾ, ರಕ್ತ ಎಲ್ಲಿಂದ ಹೆಚ್ಚು ಬರುತ್ತಿದೆ ಎಂದು ನೋಡಿ.',
      hi: 'यह देखते हुए कि व्यक्ति होश में है और सांस ले रहा है, जांचें कि सबसे तेज़ खून कहाँ से बह रहा है।',
    },
    doNotDo: {
      en: [
        'Do NOT repeatedly lift the cloth or bandage to check if bleeding has stopped — this breaks forming clots.',
        'Do NOT remove an embedded object stuck in the wound.',
        'Do NOT apply turmeric, coffee powder, mud, ash, or toothpaste onto an open wound.',
        'Do NOT give food or water if the person is drowsy, faint, or may need surgery.',
      ],
      kn: [
        'ರಕ್ತ ನಿಂತಿದೆಯೇ ಎಂದು ನೋಡಲು ಬಟ್ಟೆಯನ್ನು ಪದೇ ಪದೇ ಎತ್ತಬೇಡಿ — ಇದು ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟುವುದನ್ನು ತಡೆಯುತ್ತದೆ.',
        'ಗಾಯದೊಳಗೆ ಸಿಲುಕಿರುವ ವಸ್ತುವನ್ನು ಹೊರಗೆ ತೆಗೆಯಬೇಡಿ.',
        'ತೆರೆದ ಗಾಯದ ಮೇಲೆ ಅರಿಶಿನ, ಕಾಫಿ ಪುಡಿ, ಮಣ್ಣು, ಬೂದಿ ಅಥವಾ ಟೂತ್‌ಪೇಸ್ಟ್ ಹಚ್ಚಬೇಡಿ.',
        'ವ್ಯಕ್ತಿಗೆ ತಲೆತಿರುಗುವಿಕೆ ಇದ್ದರೆ ಅಥವಾ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿದ್ದರೆ ಆಹಾರ ಅಥವಾ ನೀರು ಕೊಡಬೇಡಿ.',
      ],
      hi: [
        'खून रुका या नहीं यह देखने के लिए कपड़ा या पट्टी बार-बार न उठाएं — इससे बना हुआ थक्का टूट जाता है।',
        'घाव में फंसी किसी भी नुकीली वस्तु को बाहर न निकालें।',
        'खुले घाव पर हल्दी, कॉफ़ी पाउडर, मिट्टी, राख या टूथपेस्ट न लगाएं।',
        'यदि व्यक्ति बेहोश हो रहा है या सर्जरी की ज़रूरत हो सकती है तो खाने-पीने को कुछ न दें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 or 108 immediately for any spurting bleeding, bleeding that does not slow after 10 minutes of firm pressure, deep wounds, or signs of shock.',
      kn: 'ರಕ್ತ ಚಿಮ್ಮುತ್ತಿದ್ದರೆ, 10 ನಿಮಿಷ ಗಟ್ಟಿಯಾಗಿ ಒತ್ತಿದರೂ ನಿಲ್ಲದಿದ್ದರೆ, ಆಳವಾದ ಗಾಯವಿದ್ದರೆ ಅಥವಾ ತಲೆತಿರುಗುವಿಕೆ ಕಂಡರೆ ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'यदि खून फव्वारे की तरह निकले, 10 मिनट लगातार दबाव के बाद भी धीमा न हो, गहरा घाव हो या चक्कर आएं तो तुरंत 112 या 108 पर कॉल करें।',
    },
    ageConsiderations: {
      en: 'Children have much smaller blood volumes than adults; even moderate ongoing bleeding can quickly become life-threatening. Act immediately.',
      kn: 'ಮಕ್ಕಳ ದೇಹದಲ್ಲಿ ರಕ್ತದ ಪ್ರಮಾಣ ಕಡಿಮೆ ಇರುವುದರಿಂದ ಮಧ್ಯಮ ರಕ್ತಸ್ರಾವವೂ ಬೇಗನೆ ಅಪಾಯಕಾರಿಯಾಗಬಹುದು. ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ.',
      hi: 'बच्चों के शरीर में खून की मात्रा कम होती है; मध्यम रक्तस्राव भी जल्दी जानलेवा हो सकता है। तुरंत कार्रवाई करें।',
    },
    followUpQuestions: [
      {
        id: 'q_conscious',
        field: 'isConscious',
        question: {
          en: 'Is the injured person conscious and responding to you?',
          kn: 'ಗಾಯಗೊಂಡ ವ್ಯಕ್ತಿ ಪ್ರಜ್ಞೆಯಲ್ಲಿದ್ದಾರೆಯೇ ಮತ್ತು ನಿಮಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತಿದ್ದಾರೆಯೇ?',
          hi: 'क्या घायल व्यक्ति होश में है और आपकी बात का जवाब दे रहा है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, conscious', kn: 'ಹೌದು, ಪ್ರಜ್ಞೆಯಲ್ಲಿದ್ದಾರೆ', hi: 'हाँ, होश में हैं' } },
          { value: 'no', label: { en: 'No, unconscious', kn: 'ಇಲ್ಲ, ಪ್ರಜ್ಞೆ ಇಲ್ಲ', hi: 'नहीं, बेहोश हैं' } },
        ],
        ifNoBranchToProtocol: 'unconscious_breathing',
      },
      {
        id: 'q_embedded',
        field: 'embeddedObject',
        question: {
          en: 'Is there any glass, metal, or sharp object stuck inside the wound?',
          kn: 'ಗಾಯದ ಒಳಗೆ ಗಾಜು, ಕಬ್ಬಿಣ ಅಥವಾ ಯಾವುದೇ ಚೂಪಾದ ವಸ್ತು ಸಿಲುಕಿದೆಯೇ?',
          hi: 'क्या घाव के अंदर कोई कांच, धातु या नुकीली चीज़ फंसी हुई है?',
        },
        quickOptions: [
          { value: 'no', label: { en: 'No object stuck', kn: 'ಇಲ್ಲ, ಏನೂ ಸಿಲುಕಿಲ್ಲ', hi: 'नहीं, कुछ नहीं फंसा है' } },
          { value: 'yes', label: { en: 'Yes, object stuck', kn: 'ಹೌದು, ವಸ್ತು ಸಿಲುಕಿದೆ', hi: 'हाँ, चीज़ फंसी है' } },
        ],
      },
      {
        id: 'q_soaked',
        field: 'soakedThrough',
        question: {
          en: 'Has blood soaked all the way through the first cloth or dressing?',
          kn: 'ಮೊದಲ ಬಟ್ಟೆ ಅಥವಾ ಪಟ್ಟಿಯ ಮೂಲಕ ರಕ್ತ ಸಂಪೂರ್ಣವಾಗಿ ತೊಯ್ದಿದೆಯೇ?',
          hi: 'क्या खून पहले कपड़े या पट्टी के आर-पार भीग गया है?',
        },
        quickOptions: [
          { value: 'no', label: { en: 'No, slowing down', kn: 'ಇಲ್ಲ, ಕಡಿಮೆಯಾಗುತ್ತಿದೆ', hi: 'नहीं, धीमा हो रहा है' } },
          { value: 'yes', label: { en: 'Yes, soaked through', kn: 'ಹೌದು, ಪೂರ್ತಿ ನೆನೆದಿದೆ', hi: 'हाँ, पूरी तरह भीग गया' } },
        ],
      },
    ],
    steps: [
      {
        id: 'sb_1',
        stepNumber: 1,
        title: {
          en: 'Check Safety and Call 112 / 108',
          kn: 'ಸುರಕ್ಷತೆ ಖಚಿತಪಡಿಸಿ ಮತ್ತು 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ',
          hi: 'सुरक्षा जांचें और 112 / 108 पर कॉल करें',
        },
        spokenInstruction: {
          en: 'This may be a serious emergency. Make sure the area around you is safe from traffic or hazards. Ask someone nearby to call 112 or 108 right now.',
          kn: 'ಇದು ಗಂಭೀರ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಾಗಿರಬಹುದು. ಸುತ್ತಮುತ್ತ ವಾಹನ ಅಥವಾ ಅಪಾಯವಿಲ್ಲವೆಂದು ಖಚಿತಪಡಿಸಿ. ಈಗಲೇ ಹತ್ತಿರದವರಿಗೆ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಲು ಹೇಳಿ.',
          hi: 'यह गंभीर आपात स्थिति हो सकती है। सुनिश्चित करें कि आसपास ट्रैफिक या कोई खतरा नहीं है। अभी किसी को 112 या 108 पर कॉल करने को कहें।',
        },
        detailedExplanation: {
          en: 'Protect yourself first. If gloves or a clean plastic bag are available, wear them to avoid direct blood contact, but do not delay stopping severe bleeding.',
          kn: 'ಮೊದಲು ನಿಮ್ಮ ಸುರಕ್ಷತೆ ನೋಡಿಕೊಳ್ಳಿ. ಕೈಗವಸು ಅಥವಾ ಸ್ವಚ್ಛ ಪ್ಲಾಸ್ಟಿಕ್ ಕವರ್ ಸಿಕ್ಕರೆ ಧರಿಸಿ, ಆದರೆ ರಕ್ತ ತಡೆಯುವುದನ್ನು ತಡಮಾಡಬೇಡಿ.',
          hi: 'पहले अपनी सुरक्षा सुनिश्चित करें। यदि दस्ताने या साफ़ प्लास्टिक बैग उपलब्ध हो तो पहन लें, लेकिन खून रोकने में देरी न करें।',
        },
        exactActions: {
          en: [
            'Check for moving vehicles, live wires, or broken glass.',
            'Assign one person specifically to dial 112 or 108 and stay on speakerphone.',
            'Expose the wound carefully so you can see exactly where blood is coming from.',
          ],
          kn: [
            'ಚಲಿಸುವ ವಾಹನಗಳು, ವಿದ್ಯುತ್ ತಂತಿಗಳು ಅಥವಾ ಗಾಜಿನ ಚೂರುಗಳಿಲ್ಲವೇ ನೋಡಿ.',
            'ಒಬ್ಬ ವ್ಯಕ್ತಿಗೆ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಲು ಸ್ಪಷ್ಟವಾಗಿ ಹೇಳಿ.',
            'ರಕ್ತ ಎಲ್ಲಿಂದ ಬರುತ್ತಿದೆ ಎಂದು ನೋಡಲು ಗಾಯದ ಭಾಗದ ಬಟ್ಟೆಯನ್ನು ನಿಧಾನವಾಗಿ ಪಕ್ಕಕ್ಕೆ ಸರಿಸಿ.',
          ],
          hi: [
            'चलते वाहनों, बिजली के तारों या टूटे कांच से सुरक्षित रहें।',
            'किसी एक व्यक्ति को 112 या 108 पर कॉल करने की ज़िम्मेदारी दें।',
            'खून कहाँ से बह रहा है यह देखने के लिए घाव के आसपास का कपड़ा सावधानी से हटाएं।',
          ],
        },
        precautions: {
          en: 'Do not move the person unnecessarily if a road crash or neck/back injury is suspected.',
          kn: 'ರಸ್ತೆ ಅಪಘಾತ ಅಥವಾ ಬೆನ್ನು/ಕುತ್ತಿಗೆ ಗಾಯದ ಶಂಕೆ ಇದ್ದರೆ ವ್ಯಕ್ತಿಯನ್ನು ಅನಗತ್ಯವಾಗಿ ಕದಲಿಸಬೇಡಿ.',
          hi: 'यदि सड़क दुर्घटना या गर्दन/रीढ़ की चोट की आशंका हो तो व्यक्ति को अनावश्यक न हिलाएं।',
        },
        waitForConfirmation: true,
        questionPrompt: {
          en: 'Is the area safe and has someone called emergency services?',
          kn: 'ಸ್ಥಳ ಸುರಕ್ಷಿತವಾಗಿದೆಯೇ ಮತ್ತು ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಲಾಗಿದೆಯೇ?',
          hi: 'क्या जगह सुरक्षित है और क्या आपातकालीन सेवा को कॉल कर दिया गया है?',
        },
      },
      {
        id: 'sb_2',
        stepNumber: 2,
        title: {
          en: 'Apply Firm, Continuous Direct Pressure',
          kn: 'ಗಟ್ಟಿಯಾದ ಮತ್ತು ನಿರಂತರ ನೇರ ಒತ್ತಡ ಹಾಕಿ',
          hi: 'मज़बूत और लगातार सीधा दबाव डालें',
        },
        spokenInstruction: {
          en: 'Take a clean cloth, gauze, or folded garment. Place it directly over the wound and press down firmly with both hands. Keep pressing continuously without lifting the cloth.',
          kn: 'ಸ್ವಚ್ಛವಾದ ಬಟ್ಟೆ, ಗಾಜ್ ಅಥವಾ ಮಡಚಿದ ಹತ್ತಿ ಬಟ್ಟೆಯನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ. ಅದನ್ನು ನೇರವಾಗಿ ಗಾಯದ ಮೇಲೆ ಇಟ್ಟು ಎರಡೂ ಕೈಗಳಿಂದ ಗಟ್ಟಿಯಾಗಿ ಒತ್ತಿ ಹಿಡಿಯಿರಿ. ಬಟ್ಟೆಯನ್ನು ಎತ್ತದೆ ನಿರಂತರವಾಗಿ ಒತ್ತಿರಿ.',
          hi: 'एक साफ़ कपड़ा, पट्टी या मुड़ा हुआ रुमाल लें। इसे सीधे घाव पर रखें और दोनों हाथों से मज़बूती से दबाएं। कपड़े को उठाए बिना लगातार दबाव बनाए रखें।',
        },
        detailedExplanation: {
          en: 'Firm continuous pressure squeezes shut torn blood vessels so a clot can form. Lifting the cloth breaks the fragile clot and restarts heavy bleeding.',
          kn: 'ನಿರಂತರ ಒತ್ತಡವು ಹರಿದ ರಕ್ತನಾಳಗಳನ್ನು ಮುಚ್ಚಿ ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಬಟ್ಟೆಯನ್ನು ಎತ್ತಿದರೆ ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟುವಿಕೆ ಮುರಿದು ಮತ್ತೆ ರಕ್ತ ಹರಿಯುತ್ತದೆ.',
          hi: 'लगातार दबाव से फटी हुई रक्त नलिकाएं दबती हैं और थक्का जमता है। कपड़ा उठाने से जमता हुआ थक्का टूट जाता है।',
        },
        exactActions: {
          en: [
            'Place clean sterile gauze, handkerchief, or clean folded cotton cloth over the wound.',
            'Press straight down firmly with the heel of your hand or both hands.',
            'Keep pressure steady for at least 10 uninterrupted minutes.',
          ],
          kn: [
            'ಗಾಯದ ಮೇಲೆ ಸ್ವಚ್ಛ ಗಾಜ್ ಅಥವಾ ಮಡಚಿದ ಹತ್ತಿ ಬಟ್ಟೆಯನ್ನು ಇಡಿ.',
            'ನಿಮ್ಮ ಅಂಗೈಯಿಂದ ಅಥವಾ ಎರಡೂ ಕೈಗಳಿಂದ ನೇರವಾಗಿ ಕೆಳಗೆ ಗಟ್ಟಿಯಾಗಿ ಒತ್ತಿರಿ.',
            'ಕನಿಷ್ಠ 10 ನಿಮಿಷಗಳವರೆಗೆ ಬಿಡದೆ ಒತ್ತಡವನ್ನು ಮುಂದುವರಿಸಿ.',
          ],
          hi: [
            'घाव पर साफ़ पट्टी या तह किया हुआ साफ़ सूती कपड़ा रखें।',
            'अपनी हथेली या दोनों हाथों से सीधे नीचे की ओर मज़बूती से दबाएं।',
            'कम से कम 10 मिनट तक बिना छोड़े लगातार दबाव बनाए रखें।',
          ],
        },
        precautions: {
          en: 'If a sharp object is embedded in the wound, do NOT press on the object or pull it out. Build clean padding around both sides of the object and press on the sides.',
          kn: 'ಗಾಯದಲ್ಲಿ ಚೂಪಾದ ವಸ್ತು ಸಿಲುಕಿದ್ದರೆ, ಆ ವಸ್ತುವಿನ ಮೇಲೆ ಒತ್ತಬೇಡಿ ಮತ್ತು ಎಳೆಯಬೇಡಿ. ವಸ್ತುವಿನ ಎರಡೂ ಬದಿಗಳಲ್ಲಿ ಬಟ್ಟೆ ಇಟ್ಟು ಪಕ್ಕದಿಂದ ಒತ್ತಿರಿ.',
          hi: 'यदि घाव में कोई वस्तु फंसी हो, तो उस पर दबाव न डालें और न बाहर खींचें। वस्तु के दोनों तरफ़ कपड़ा लगाकर किनारे से दबाएं।',
        },
        conditionalNote: {
          condition: 'embeddedObject',
          text: {
            en: 'EMBEDDED OBJECT DETECTED: Leave the object in place. Pad cleanly around it and apply pressure beside it without pushing it deeper.',
            kn: 'ಗಾಯದಲ್ಲಿ ವಸ್ತು ಸಿಲುಕಿದೆ: ವಸ್ತುವನ್ನು ಹಾಗೆಯೇ ಬಿಡಿ. ಅದರ ಸುತ್ತಲೂ ಬಟ್ಟೆ ಇಟ್ಟು ಪಕ್ಕದಿಂದ ಮಾತ್ರ ಒತ್ತಿರಿ.',
            hi: 'घाव में वस्तु फंसी है: वस्तु को वहीं रहने दें। उसके चारों ओर गद्दीदार कपड़ा रखकर किनारों से दबाव डालें।',
          },
        },
        waitForConfirmation: true,
      },
      {
        id: 'sb_3',
        stepNumber: 3,
        title: {
          en: 'If Blood Soaks Through, Layer Another Cloth on Top',
          kn: 'ರಕ್ತ ಬಟ್ಟೆಯನ್ನು ತೊಯಿಸಿದರೆ, ಮೇಲೆ ಇನ್ನೊಂದು ಬಟ್ಟೆ ಇಟ್ಟು ಒತ್ತಿರಿ',
          hi: 'यदि खून कपड़े से बाहर आए, तो ऊपर एक और कपड़ा रखें',
        },
        spokenInstruction: {
          en: 'If blood soaks through the first cloth, do not remove it. Place a second clean cloth directly on top of the first one and keep pressing even more firmly.',
          kn: 'ಮೊದಲ ಬಟ್ಟೆಯ ಮೂಲಕ ರಕ್ತ ಹೊರಬಂದರೆ, ಅದನ್ನು ತೆಗೆಯಬೇಡಿ. ಅದರ ಮೇಲೆಯೇ ಇನ್ನೊಂದು ಸ್ವಚ್ಛ ಬಟ್ಟೆಯನ್ನು ಇಟ್ಟು ಇನ್ನಷ್ಟು ಗಟ್ಟಿಯಾಗಿ ಒತ್ತಿರಿ.',
          hi: 'यदि पहले कपड़े के आर-पार खून आ जाए, तो उसे हटाएं नहीं। उसी के ऊपर दूसरा साफ़ कपड़ा रखें और और अधिक मज़बूती से दबाएं।',
        },
        detailedExplanation: {
          en: 'Keeping the original dressing in place preserves the initial clot layer while the new layer absorbs excess blood and increases pressure.',
          kn: 'ಮೊದಲ ಬಟ್ಟೆಯನ್ನು ಹಾಗೆಯೇ ಉಳಿಸುವುದರಿಂದ ಗಾಯದ ಮೇಲೆ ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟಲು ಆರಂಭವಾದ ಪದರ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ.',
          hi: 'पहला कपड़ा वहीं रखने से खून का शुरुआती थक्का सुरक्षित रहता है और दूसरा कपड़ा अतिरिक्त दबाव देता है।',
        },
        exactActions: {
          en: [
            'Leave the blood-soaked cloth untouched on the wound.',
            'Stack a thick fresh cloth or dressing on top.',
            'Secure firmly with a bandage or cloth strip if available while continuing hand pressure.',
          ],
          kn: [
            'ರಕ್ತ ತೊಯ್ದ ಮೊದಲ ಬಟ್ಟೆಯನ್ನು ಗಾಯದಿಂದ ತೆಗೆಯಬೇಡಿ.',
            'ಅದರ ಮೇಲೆ ದಪ್ಪನಾದ ಹೊಸ ಸ್ವಚ್ಛ ಬಟ್ಟೆಯನ್ನು ಇಡಿ.',
            'ಸಾಧ್ಯವಾದರೆ ಬ್ಯಾಂಡೇಜ್ ಅಥವಾ ಬಟ್ಟೆಯ ಪಟ್ಟಿಯಿಂದ ಗಟ್ಟಿಯಾಗಿ ಕಟ್ಟಿ ಕೈಯಿಂದ ಒತ್ತುವುದನ್ನು ಮುಂದುವರಿಸಿ.',
          ],
          hi: [
            'खून से भीगे पहले कपड़े को घाव से न हटाएं।',
            'उसके ऊपर एक मोटा साफ़ कपड़ा या पट्टी रखें।',
            'यदि उपलब्ध हो तो पट्टी से कसकर बांधें और हाथ से दबाव जारी रखें।',
          ],
        },
        precautions: {
          en: 'If bandage wraps around a limb, ensure fingers or toes below do not turn blue, cold, or numb.',
          kn: 'ಕೈ ಅಥವಾ ಕಾಲಿಗೆ ಪಟ್ಟಿ ಕಟ್ಟಿದರೆ, ಬೆರಳುಗಳು ನೀಲಿಯಾಗದಂತೆ ಅಥವಾ ಮರಗಟ್ಟದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.',
          hi: 'यदि हाथ या पैर पर पट्टी बांधी है, तो देखें कि नीचे की उंगलियाँ नीली या सुन्न न पड़ें।',
        },
        conditionalNote: {
          condition: 'soakedThrough',
          text: {
            en: 'BLOOD SOAKED THROUGH: Keep the first pad in place, add a thicker pad on top, and press firmly over the exact bleeding point.',
            kn: 'ರಕ್ತ ತೊಯ್ದಿದೆ: ಮೊದಲ ಬಟ್ಟೆಯನ್ನು ತೆಗೆಯದೆ, ಮೇಲೆ ದಪ್ಪ ಬಟ್ಟೆ ಇಟ್ಟು ನಿಖರವಾದ ಗಾಯದ ಜಾಗದಲ್ಲಿ ಒತ್ತಿರಿ.',
            hi: 'खून भीग चुका है: पहला कपड़ा न हटाएं, ऊपर मोटा कपड़ा रखकर ठीक खून बहने की जगह दबाएं।',
          },
        },
        waitForConfirmation: true,
      },
      {
        id: 'sb_4',
        stepNumber: 4,
        title: {
          en: 'Treat for Shock and Monitor Until Help Arrives',
          kn: 'ಶಾಕ್ ತಡೆಗಟ್ಟಿ ಮತ್ತು ಸಹಾಯ ಬರುವವರೆಗೆ ನಿಗಾ ಇಡಿ',
          hi: 'शॉक से बचाव करें और मदद आने तक निगरानी रखें',
        },
        spokenInstruction: {
          en: 'Help the person lie down flat if safe, and keep them warm with a jacket or blanket. Talk calmly to them and watch their breathing closely until 112 or 108 arrives.',
          kn: 'ಸುರಕ್ಷಿತವಾಗಿದ್ದರೆ ವ್ಯಕ್ತಿಯನ್ನು ನೆಲದ ಮೇಲೆ ಸಮತಟ್ಟಾಗಿ ಮಲಗಿಸಿ, ಬೆಚ್ಚಗಿನ ಬಟ್ಟೆ ಅಥವಾ ಹೊದಿಕೆ ಹಾಕಿ. ಅವರೊಂದಿಗೆ ಶಾಂತವಾಗಿ ಮಾತನಾಡುತ್ತಾ 112 ಅಥವಾ 108 ಬರುವವರೆಗೆ ಉಸಿರಾಟವನ್ನು ಗಮನಿಸಿ.',
          hi: 'यदि सुरक्षित हो तो व्यक्ति को सीधा लिटा दें और कंबल या कपड़े से गर्म रखें। उनसे शांत स्वर में बात करते रहें और 112 या 108 आने तक सांस पर नज़र रखें।',
        },
        detailedExplanation: {
          en: 'Severe blood loss causes shock. Lying down helps blood reach the brain and heart. If they become unresponsive, check breathing immediately.',
          kn: 'ಅತಿಯಾದ ರಕ್ತಸ್ರಾವದಿಂದ ದೇಹವು ಶಾಕ್‌ಗೆ ಒಳಗಾಗಬಹುದು. ಮಲಗಿಸುವುದರಿಂದ ಮೆದುಳು ಮತ್ತು ಹೃದಯಕ್ಕೆ ರಕ್ತ ಸಂಚಾರ ಸುಲಭವಾಗುತ್ತದೆ.',
          hi: 'भारी खून बहने से शॉक लग सकता है। सीधा लिटाने से दिमाग और हृदय तक खून का प्रवाह बना रहता है।',
        },
        exactActions: {
          en: [
            'Lay the person down on a clean surface or blanket (do not move if spinal injury is suspected).',
            'If legs are not injured, slightly raise the legs if the person feels dizzy.',
            'Keep checking consciousness and normal breathing every minute until ambulance arrives.',
          ],
          kn: [
            'ಬೆನ್ನು/ಕುತ್ತಿಗೆ ಗಾಯದ ಶಂಕೆ ಇಲ್ಲದಿದ್ದರೆ ವ್ಯಕ್ತಿಯನ್ನು ಸಮತಟ್ಟಾಗಿ ಮಲಗಿಸಿ.',
            'ಕಾಲಿಗೆ ಗಾಯವಾಗಿಲ್ಲದಿದ್ದರೆ ಮತ್ತು ತಲೆತಿರುಗುತ್ತಿದ್ದರೆ ಕಾಲುಗಳನ್ನು ಸ್ವಲ್ಪ ಮೇಲಕ್ಕೆ ಎತ್ತಿ ಇಡಿ.',
            'ಆಂಬ್ಯುಲೆನ್ಸ್ ಬರುವವರೆಗೆ ಪ್ರತಿ ನಿಮಿಷ ಪ್ರಜ್ಞೆ ಮತ್ತು ಉಸಿರಾಟವನ್ನು ಗಮನಿಸಿ.',
          ],
          hi: [
            'यदि रीढ़ की चोट का संदेह न हो तो व्यक्ति को समतल जगह पर लिटाएं।',
            'यदि पैरों में चोट न हो और चक्कर आ रहे हों तो पैरों को थोड़ा ऊपर उठाएं।',
            'एम्बुलेंस आने तक हर मिनट होश और सामान्य सांस की जांच करते रहें।',
          ],
        },
        precautions: {
          en: 'Do not give water or food. If they vomit or become unconscious while breathing, turn them gently onto their side.',
          kn: 'ನೀರು ಅಥವಾ ಆಹಾರ ಕೊಡಬೇಡಿ. ವಾಂತಿ ಬಂದರೆ ಅಥವಾ ಪ್ರಜ್ಞೆ ತಪ್ಪಿ ಉಸಿರಾಡುತ್ತಿದ್ದರೆ ನಿಧಾನವಾಗಿ ಒಂದು ಬದಿಗೆ ತಿರುಗಿಸಿ.',
          hi: 'पानी या खाना न दें। यदि उल्टी आए या बेहोश होकर सांस चल रही हो तो करवट के बल लिटा दें।',
        },
      },
    ],
    sources: [
      'WHO Basic Emergency Care: Approach to the acutely ill and injured',
      'IFRC / Indian Red Cross First Aid Guidelines — Severe Bleeding',
      'NHS First Aid — Bleeding heavily',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'bleed',
        'bleeding',
        'heavy bleeding',
        'bleeding heavily',
        'bleeding badly',
        'blood coming out',
        'lots of blood',
        'lot of blood',
        'blood flowing',
        'lost a lot of blood',
        'deep cut',
        'wound won\'t stop bleeding',
        'cut',
        'wound',
        'hemorrhage',
        'gash',
        'spurting',
      ],
      kn: ['ರಕ್ತ', 'ರಕ್ತಸ್ರಾವ', 'ಗಾಯ', 'ಕತ್ತರಿಸಿದೆ', 'rakta', 'raktasrava', 'gaya', 'blood'],
      hi: ['खून', 'रक्तस्राव', 'चोट', 'घाव', 'कट गया', 'khoon', 'khun', 'bleeding'],
    },
  },
  {
    id: 'burns_scalds',
    code: 'B',
    severity: 'urgent',
    title: {
      en: 'Burns and Scalds',
      kn: 'ಸುಟ್ಟ ಗಾಯಗಳು ಮತ್ತು ಬಿಸಿ ದ್ರವದ ಗಾಯ',
      hi: 'जलना और झुलसना (बर्न व स्कैल्ड)',
    },
    shortSummary: {
      en: 'Cool the burn under cool running water for 20 minutes and cover loosely with clean cling film or sterile cloth.',
      kn: 'ಸುಟ್ಟ ಭಾಗವನ್ನು 20 ನಿಮಿಷಗಳ ಕಾಲ ತಂಪಾದ ಹರಿಯುವ ನೀರಿನ ಕೆಳಗೆ ಇಟ್ಟು ತಂಪಾಗಿಸಿ ಮತ್ತು ಸ್ವಚ್ಛ ಬಟ್ಟೆಯಿಂದ ಸಡಿಲವಾಗಿ ಮುಚ್ಚಿ.',
      hi: 'जले हुए हिस्से को 20 मिनट तक ठंडे बहते पानी के नीचे रखें और साफ़ कपड़े या क्लिंग फ़िल्म से ढीला ढक दें।',
    },
    recognitionSigns: {
      en: [
        'Red, painful, swollen skin, blisters, or white/charred leathery skin',
        'Contact with fire, hot liquids/steam, hot oil, chemicals, or electricity',
      ],
      kn: [
        'ಚರ್ಮ ಕೆಂಪಾಗುವುದು, ತೀವ್ರ ನೋವು, ಗುಳ್ಳೆಗಳು ಅಥವಾ ಬಿಳಿ/ಕಪ್ಪು ಸುಟ್ಟ ಗುರುತು',
        'ಬೆಂಕಿ, ಬಿಸಿ ನೀರು/ಹಬೆ, ಬಿಸಿ ಎಣ್ಣೆ, ರಾಸಾಯನಿಕ ಅಥವಾ ವಿದ್ಯುತ್ ಸಂಪರ್ಕದಿಂದಾದ ಗಾಯ',
      ],
      hi: [
        'त्वचा लाल होना, तेज़ जलन, फफोले पड़ना या त्वचा सफेद/काली पड़ना',
        'आग, गर्म पानी/भाप, गर्म तेल, रसायन या बिजली के संपर्क से जलना',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'For electrical burns: DO NOT touch the person until the power source is switched off.',
        'If clothes are on fire: Stop, Drop, and Roll — smother flames with a heavy cotton blanket.',
        'Watch for breathing trouble if smoke was inhaled or if face/neck is burned.',
      ],
      kn: [
        'ವಿದ್ಯುತ್ ಶಾಕ್ ಸುಟ್ಟ ಗಾಯವಾದರೆ: ಮುಖ್ಯ ಸ್ವಿಚ್ ಆಫ್ ಮಾಡುವವರೆಗೆ ವ್ಯಕ್ತಿಯನ್ನು ಮುಟ್ಟಬೇಡಿ.',
        'ಬಟ್ಟೆಗೆ ಬೆಂಕಿ ಹತ್ತಿದ್ದರೆ: ನಿಲ್ಲಿ, ಕೆಳಗೆ ಬೀಳಿ ಮತ್ತು ಉರುಳಾಡಿ — ದಪ್ಪ ಹತ್ತಿ ಕಂಬಳಿಯಿಂದ ಬೆಂಕಿ ಆರಿಸಿ.',
        'ಹೊಗೆ ಸೇವಿಸಿದ್ದರೆ ಅಥವಾ ಮುಖ/ಕುತ್ತಿಗೆ ಸುಟ್ಟಿದ್ದರೆ ಉಸಿರಾಟದ ತೊಂದರೆ ಗಮನಿಸಿ.',
      ],
      hi: [
        'बिजली से जलने पर: मुख्य स्विच बंद किए बिना व्यक्ति को बिल्कुल न छुएं।',
        'कपड़ों में आग लगने पर: रुकें, ज़मीन पर लेटें और लुढ़कें — मोटे सूती कंबल से आग बुझाएं।',
        'धुआं अंदर जाने या चेहरे/गले के जलने पर सांस लेने में कठिनाई पर नज़र रखें।',
      ],
    },
    initialAssessment: {
      en: 'Ensure the source of heat, chemical, or electricity is stopped safely before cooling the burn.',
      kn: 'ಸುಟ್ಟ ಗಾಯವನ್ನು ತಂಪಾಗಿಸುವ ಮೊದಲು ಬೆಂಕಿ, ಬಿಸಿ ವಸ್ತು, ರಾಸಾಯನಿಕ ಅಥವಾ ವಿದ್ಯುತ್ ಅಪಾಯ ನಿಂತಿದೆಯೇ ಖಚಿತಪಡಿಸಿ.',
      hi: 'जलने वाली जगह को ठंडा करने से पहले सुनिश्चित करें कि आग, रसायन या बिजली का खतरा खत्म हो गया है।',
    },
    doNotDo: {
      en: [
        'Do NOT apply ice or ice-cold water — extreme cold deepens tissue damage.',
        'Do NOT apply butter, ghee, oil, toothpaste, ink, turmeric, or curd on a burn.',
        'Do NOT pop or break blisters.',
        'Do NOT pull off clothing or jewellery stuck directly to the burned skin.',
      ],
      kn: [
        'ಐಸ್ ಅಥವಾ ಅತಿಯಾದ ತಣ್ಣೀರು ಹಚ್ಚಬೇಡಿ — ಅತಿ ಶೀತವು ಚರ್ಮಕ್ಕೆ ಮತ್ತಷ್ಟು ಹಾನಿ ಮಾಡುತ್ತದೆ.',
        'ಬೆಣ್ಣೆ, ತುಪ್ಪ, ಎಣ್ಣೆ, ಟೂತ್‌ಪೇಸ್ಟ್, ಶಾಯಿ, ಅರಿಶಿನ ಅಥವಾ ಮೊಸರು ಹಚ್ಚಬೇಡಿ.',
        'ಸುಟ್ಟ ಗುಳ್ಳೆಗಳನ್ನು ಒಡೆಯಬೇಡಿ.',
        'ಸುಟ್ಟ ಚರ್ಮಕ್ಕೆ ಅಂಟಿಕೊಂಡಿರುವ ಬಟ್ಟೆ ಅಥವಾ ಆಭರಣವನ್ನು ಬಲವಂತವಾಗಿ ಎಳೆಯಬೇಡಿ.',
      ],
      hi: [
        'जले पर बर्फ़ या बर्फ़ जैसा ठंडा पानी न लगाएं — ज़्यादा ठंडक से ऊतक और खराब होते हैं।',
        'मक्खन, घी, तेल, टूथपेस्ट, स्याही, हल्दी या दही बिल्कुल न लगाएं।',
        'फफोलों को न फोड़ें।',
        'जली हुई त्वचा से चिपके कपड़े या गहने ज़बरदस्ती न खींचें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 if the burn is larger than the patient’s hand, deep/white/charred, on the face, hands, feet, groin, or joints, caused by electricity/chemicals, or involves a child or elderly person.',
      kn: 'ಗಾಯವು ವ್ಯಕ್ತಿಯ ಅಂಗೈಗಿಂತ ದೊಡ್ಡದಾಗಿದ್ದರೆ, ಮುಖ/ಕೈ/ಕಾಲು/ಕೀಲುಗಳ ಮೇಲಿದ್ದರೆ, ವಿದ್ಯುತ್/ರಾಸಾಯನಿಕದಿಂದಾಗಿದ್ದರೆ ಅಥವಾ ಮಕ್ಕಳು/ವೃದ್ಧರಲ್ಲಿದ್ದರೆ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'यदि जलन रोगी की हथेली से बड़ी हो, चेहरे, हाथ, पैर या जोड़ों पर हो, बिजली/रसायन से हो, या बच्चा/बुजुर्ग हो तो तुरंत 112 / 108 पर कॉल करें।',
    },
    ageConsiderations: {
      en: 'Infants and young children lose body heat quickly during prolonged cooling. Cool the burn area only, and keep the rest of the child warm.',
      kn: 'ಶಿಶುಗಳು ಮತ್ತು ಚಿಕ್ಕ ಮಕ್ಕಳ ದೇಹ ಬೇಗ ತಣ್ಣಗಾಗುತ್ತದೆ. ಸುಟ್ಟ ಭಾಗವನ್ನು ಮಾತ್ರ ತಂಪಾಗಿಸಿ ಮತ್ತು ಮಗುವಿನ ಉಳಿದ ದೇಹವನ್ನು ಬೆಚ್ಚಗಿಡಿ.',
      hi: 'शिशुओं और छोटे बच्चों का शरीर जल्दी ठंडा पड़ता है। केवल जले हिस्से को ठंडा करें और बच्चे के बाकी शरीर को गर्म रखें।',
    },
    followUpQuestions: [
      {
        id: 'q_burn_breathing',
        field: 'isBreathingNormally',
        question: {
          en: 'Is the person breathing normally without wheezing or soot around the mouth?',
          kn: 'ವ್ಯಕ್ತಿ ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ? ಬಾಯಿ ಸುತ್ತ ಕಪ್ಪು ಮಸಿ ಅಥವಾ ಉಬ್ಬಸವಿಲ್ಲವೇ?',
          hi: 'क्या व्यक्ति सामान्य रूप से सांस ले रहा है और मुंह के आसपास कालिख या घरघराहट तो नहीं है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Breathing normally', kn: 'ಸಾಮಾನ್ಯ ಉಸಿರಾಟವಿದೆ', hi: 'सामान्य सांस चल रही है' } },
          { value: 'no', label: { en: 'Trouble breathing', kn: 'ಉಸಿರಾಟದ ತೊಂದರೆ ಇದೆ', hi: 'सांस लेने में कठिनाई' } },
        ],
        ifNoBranchToProtocol: 'breathing_difficulties',
      },
    ],
    steps: [
      {
        id: 'burn_1',
        stepNumber: 1,
        title: {
          en: 'Stop the Burning Safely',
          kn: 'ಸುಡುವ ಮೂಲವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ನಿಲ್ಲಿಸಿ',
          hi: 'जलने के कारण को सुरक्षित रूप से रोकें',
        },
        spokenInstruction: {
          en: 'Move the person away from heat or flames safely. If electricity caused the burn, switch off the main power before touching them. Call 112 or 108 for serious or large burns.',
          kn: 'ವ್ಯಕ್ತಿಯನ್ನು ಬೆಂಕಿ ಅಥವಾ ಬಿಸಿಯಿಂದ ಸುರಕ್ಷಿತವಾಗಿ ದೂರ ಸರಿಸಿ. ವಿದ್ಯುತ್ ಶಾಕ್ ಆಗಿದ್ದರೆ ಮುಟ್ಟುವ ಮೊದಲು ಮುಖ್ಯ ಸ್ವಿಚ್ ಆಫ್ ಮಾಡಿ. ದೊಡ್ಡ ಅಥವಾ ಗಂಭೀರ ಸುಟ್ಟ ಗಾಯಕ್ಕೆ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
          hi: 'व्यक्ति को आग या गर्मी से सुरक्षित दूर ले जाएं। बिजली से जलने पर छूने से पहले मेन स्विच बंद करें। बड़े या गंभीर घाव पर 112 या 108 पर कॉल करें।',
        },
        detailedExplanation: {
          en: 'Stopping ongoing heat or chemical contact immediately limits deeper skin injury.',
          kn: 'ಬಿಸಿ ಅಥವಾ ರಾಸಾಯನಿಕ ಸಂಪರ್ಕವನ್ನು ತಕ್ಷಣ ನಿಲ್ಲಿಸುವುದರಿಂದ ಆಳವಾದ ಚರ್ಮ ಹಾನಿ ತಡೆಯಬಹುದು.',
          hi: 'गर्मी या रसायन का संपर्क तुरंत रोकने से त्वचा के अंदरूनी हिस्से को होने वाला नुकसान रुकता है।',
        },
        exactActions: {
          en: [
            'Turn off gas, stove, or electrical supply first.',
            'For dry chemical powder, brush it off gently with a cloth before flushing with water.',
            'Call 112 or 108 if face, airway, hands, or large skin areas are burned.',
          ],
          kn: [
            'ಮೊದಲು ಗ್ಯಾಸ್, ಒಲೆ ಅಥವಾ ವಿದ್ಯುತ್ ಪೂರೈಕೆ ನಿಲ್ಲಿಸಿ.',
            'ಒಣ ರಾಸಾಯನಿಕ ಪುಡಿಯಿದ್ದರೆ ನೀರು ಹಾಕುವ ಮೊದಲು ಬಟ್ಟೆಯಿಂದ ನಿಧಾನವಾಗಿ ಉದುರಿಸಿ.',
            'ಮುಖ, ಕೈಗಳು ಅಥವಾ ದೊಡ್ಡ ಭಾಗ ಸುಟ್ಟಿದ್ದರೆ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
          ],
          hi: [
            'सबसे पहले गैस, चूल्हा या बिजली की आपूर्ति बंद करें।',
            'यदि सूखा रसायन लगा हो तो पानी डालने से पहले कपड़े से झाड़ लें।',
            'चेहरे, हाथ या बड़े हिस्से के जलने पर 112 या 108 पर कॉल करें।',
          ],
        },
        precautions: {
          en: 'Never pull clothes that are melted or stuck to the skin.',
          kn: 'ಚರ್ಮಕ್ಕೆ ಅಂಟಿಕೊಂಡಿರುವ ಬಟ್ಟೆಯನ್ನು ಎಳೆಯಬೇಡಿ.',
          hi: 'त्वचा से चिपके हुए कपड़ों को कभी न खींचें।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'burn_2',
        stepNumber: 2,
        title: {
          en: 'Cool Under Cool Running Water for 20 Minutes',
          kn: '20 ನಿಮಿಷಗಳ ಕಾಲ ತಂಪಾದ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ತಂಪಾಗಿಸಿ',
          hi: '20 मिनट तक ठंडे बहते पानी से ठंडा करें',
        },
        spokenInstruction: {
          en: 'Hold the burned area under cool or lukewarm running tap water for at least 20 minutes. Do not use ice, butter, toothpaste, or oil.',
          kn: 'ಸುಟ್ಟ ಭಾಗವನ್ನು ಕನಿಷ್ಠ 20 ನಿಮಿಷಗಳ ಕಾಲ ತಂಪಾದ ಅಥವಾ ಸಾಮಾನ್ಯ ನಲ್ಲಿ ನೀರಿನ ಕೆಳಗೆ ಇಡಿ. ಐಸ್, ಬೆಣ್ಣೆ, ಟೂತ್‌ಪೇಸ್ಟ್ ಅಥವಾ ಎಣ್ಣೆ ಹಚ್ಚಬೇಡಿ.',
          hi: 'जले हुए हिस्से को कम से कम 20 मिनट तक नल के ठंडे या सामान्य बहते पानी के नीचे रखें। बर्फ़, मक्खन, टूथपेस्ट या तेल न लगाएं।',
        },
        detailedExplanation: {
          en: 'Cool running water draws trapped heat out of the tissue, reduces pain and swelling, and lowers the depth of the burn. Cooling works best within the first 3 hours.',
          kn: 'ಹರಿಯುವ ತಂಪು ನೀರು ಚರ್ಮದೊಳಗಿನ ಶಾಖವನ್ನು ಹೊರತೆಗೆದು ನೋವು, ಬಾವು ಮತ್ತು ಗಾಯದ ಆಳವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
          hi: 'बहता पानी ऊतकों की गर्मी बाहर निकालता है, दर्द व सूजन कम करता है और घाव को गहरा होने से रोकता है।',
        },
        exactActions: {
          en: [
            'Pour cool clean running water gently over the burn for 20 full minutes.',
            'While cooling, carefully remove rings, watches, belts, or shoes near the burn BEFORE swelling starts (unless stuck to skin).',
            'Keep the rest of the person warm with a blanket so they do not shiver.',
          ],
          kn: [
            'ಸುಟ್ಟ ಜಾಗದ ಮೇಲೆ 20 ನಿಮಿಷಗಳ ಕಾಲ ನಿರಂತರವಾಗಿ ತಂಪಾದ ನೀರು ಹರಿಸಿ.',
            'ಬಾವು ಬರುವ ಮೊದಲೇ ಉಂಗುರ, ವಾಚ್, ಬೆಲ್ಟ್ ಅಥವಾ ಶೂಗಳನ್ನು ನಿಧಾನವಾಗಿ ತೆಗೆಯಿರಿ (ಚರ್ಮಕ್ಕೆ ಅಂಟಿದ್ದರೆ ತೆಗೆಯಬೇಡಿ).',
            'ವ್ಯಕ್ತಿಗೆ ಚಳಿಯಾಗದಂತೆ ಉಳಿದ ದೇಹವನ್ನು ಹೊದಿಕೆಯಿಂದ ಬೆಚ್ಚಗಿಡಿ.',
          ],
          hi: [
            'जले हिस्से पर पूरे 20 मिनट तक धीरे-धीरे ठंडा साफ़ पानी बहाएं।',
            'सूजन आने से पहले अंगूठी, घड़ी, बेल्ट या जूते सावधानी से उतार दें (यदि चिपके हों तो न खींचें)।',
            'व्यक्ति के बाकी शरीर को कंबल से गर्म रखें ताकि ठंड न लगे।',
          ],
        },
        precautions: {
          en: 'For chemical burns in eyes or skin, flush continuously with clean water for at least 20 minutes while keeping the unaffected eye higher.',
          kn: 'ಕಣ್ಣಿಗೆ ರಾಸಾಯನಿಕ ಬಿದ್ದರೆ, ಹಾನಿಯಾಗದ ಕಣ್ಣನ್ನು ಮೇಲ್ಭಾಗದಲ್ಲಿಟ್ಟು ಕನಿಷ್ಠ 20 ನಿಮಿಷ ಸ್ವಚ್ಛ ನೀರಿನಿಂದ ತೊಳೆಯಿರಿ.',
          hi: 'आंख में रसायन जाने पर कम से कम 20 मिनट तक साफ़ पानी से धोएं और सुरक्षित आंख को ऊपर की ओर रखें।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'burn_3',
        stepNumber: 3,
        title: {
          en: 'Cover Loosely and Keep Blisters Intact',
          kn: 'ಸಡಿಲವಾಗಿ ಮುಚ್ಚಿ ಮತ್ತು ಗುಳ್ಳೆಗಳನ್ನು ಒಡೆಯಬೇಡಿ',
          hi: 'ढीला ढकें और फफोलों को सुरक्षित रखें',
        },
        spokenInstruction: {
          en: 'After cooling, cover the burn loosely lengthwise with clean kitchen cling film or a sterile non-fluffy cloth. Do not wrap tightly and do not pop any blisters.',
          kn: 'ತಂಪಾಗಿಸಿದ ನಂತರ, ಸ್ವಚ್ಛ ಪ್ಲಾಸ್ಟಿಕ್ ಕ್ಲಿಂಗ್ ಫಿಲ್ಮ್ ಅಥವಾ ನಾರಿಲ್ಲದ ಸ್ವಚ್ಛ ಬಟ್ಟೆಯಿಂದ ಸಡಿಲವಾಗಿ ಮುಚ್ಚಿ. ಗಟ್ಟಿಯಾಗಿ ಕಟ್ಟಬೇಡಿ ಮತ್ತು ಗುಳ್ಳೆಗಳನ್ನು ಒಡೆಯಬೇಡಿ.',
          hi: 'ठंडा करने के बाद, साफ़ क्लिंग फ़िल्म या बिना रेशे वाले साफ़ कपड़े से घाव को ढीला ढक दें। कसकर न लपेटें और फफोले न फोड़ें।',
        },
        detailedExplanation: {
          en: 'A clean non-stick covering protects raw nerve endings from air and infection while allowing swelling without constriction.',
          kn: 'ಸ್ವಚ್ಛವಾದ ಅಂಟದ ಹೊದಿಕೆಯು ಸೋಂಕನ್ನು ತಡೆಯುತ್ತದೆ ಮತ್ತು ಗಾಳಿ ತಾಗಿ ನೋವಾಗುವುದನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
          hi: 'साफ़ और न चिपकने वाला आवरण हवा और संक्रमण से बचाता है और सूजन के लिए जगह रखता है।',
        },
        exactActions: {
          en: [
            'Lay clean cling film gently over the burn (do not wrap tightly around a limb).',
            'Alternatively, use a clean sterile non-fluffy cotton sheet or dressing.',
            'Seek medical review at a hospital or clinic for blistering, large, or deep burns.',
          ],
          kn: [
            'ಕೈ ಅಥವಾ ಕಾಲಿಗೆ ಸುತ್ತದೆ, ಮೇಲಿನಿಂದ ಸ್ವಚ್ಛ ಕ್ಲಿಂಗ್ ಫಿಲ್ಮ್ ಅಥವಾ ಶುದ್ಧ ಹತ್ತಿ ಬಟ್ಟೆ ಹಾಕಿ.',
            'ಹತ್ತಿ ಅಥವಾ ತುಪ್ಪಳ ಬಿಡುವ ಬಟ್ಟೆಗಳನ್ನು ಬಳಸಬೇಡಿ.',
            'ಗುಳ್ಳೆಗಳು, ದೊಡ್ಡ ಅಥವಾ ಆಳವಾದ ಸುಟ್ಟ ಗಾಯಗಳಿಗೆ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ತೋರಿಸಿ.',
          ],
          hi: [
            'अंग के चारों ओर कसकर लपेटने के बजाय ऊपर से साफ़ क्लिंग फ़िल्म या साफ़ कपड़ा डालें।',
            'रुई या रेशेदार कपड़े का प्रयोग न करें।',
            'फफोलों, बड़े या गहरे घाव के लिए तुरंत अस्पताल में दिखाएं।',
          ],
        },
        precautions: {
          en: 'Do not apply adhesive plasters directly onto burned skin.',
          kn: 'ಸುಟ್ಟ ಚರ್ಮದ ಮೇಲೆ ಅಂಟು ಪಟ್ಟಿಗಳನ್ನು (ಬ್ಯಾಂಡ್-ಏಡ್) ನೇರವಾಗಿ ಅಂಟಿಸಬೇಡಿ.',
          hi: 'जली त्वचा पर सीधे चिपकने वाली पट्टी न लगाएं।',
        },
      },
    ],
    sources: [
      'NHS First Aid — Burns and scalds',
      'IFRC / Red Cross First Aid Guidelines — Burns',
      'WHO Basic Emergency Care — Burn Management',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'burn',
        'burned',
        'burnt',
        'burned my hand',
        'got burned',
        'hot water fell',
        'skin is burning',
        'fire burned',
        'boiling water spilled',
        'hot oil splashed',
        'spilled hot oil',
        'scald',
        'fire',
        'hot oil',
        'boiling water',
        'steam',
        'blister',
      ],
      kn: ['ಸುಟ್ಟ', 'ಬೆಂಕಿ', 'ಬಿಸಿ ನೀರು', 'ಬಿಸಿ ಎಣ್ಣೆ', 'ಸುಟ್ಟು', 'sutta', 'benki', 'burn'],
      hi: ['जल', 'जला', 'जलना', 'आग', 'गरम पानी', 'तेल से जला', 'jala', 'aag', 'burn'],
    },
  },
  {
    id: 'adult_choking',
    code: 'C',
    severity: 'critical',
    title: {
      en: 'Adult Choking',
      kn: 'ವಯಸ್ಕರಲ್ಲಿ ಗಂಟಲಲ್ಲಿ ಸಿಲುಕಿಕೊಳ್ಳುವಿಕೆ (ಚೋಕಿಂಗ್)',
      hi: 'वयस्क का गला घुटना (चोकिंग)',
    },
    shortSummary: {
      en: 'Encourage coughing if mild. If unable to cough, speak, or breathe, give 5 firm back blows followed by 5 abdominal thrusts.',
      kn: 'ಕೆಮ್ಮಲು ಸಾಧ್ಯವಾದರೆ ಕೆಮ್ಮಲು ಪ್ರೋತ್ಸಾಹಿಸಿ. ಉಸಿರಾಡಲು/ಮಾತನಾಡಲು ಸಾಧ್ಯವಾಗದಿದ್ದರೆ 5 ಬಾರಿ ಬೆನ್ನಿಗೆ ತಟ್ಟಿ, ನಂತರ 5 ಹೊಟ್ಟೆಯ ಒತ್ತಡ ನೀಡಿ.',
      hi: 'हल्की स्थिति में खांसने दें। यदि बोल या सांस न ले सकें तो पीठ के बीच 5 तेज़ थपकियाँ दें और फिर 5 पेट के दबाव (हेमलिक) दें।',
    },
    recognitionSigns: {
      en: [
        'Clutching the throat with hands',
        'Unable to speak, cough forcefully, or breathe',
        'Silent gasping, panic, or face/lips turning bluish',
      ],
      kn: [
        'ಎರಡೂ ಕೈಗಳಿಂದ ಗಂಟಲನ್ನು ಹಿಡಿದುಕೊಳ್ಳುವುದು',
        'ಮಾತನಾಡಲು, ಜೋರಾಗಿ ಕೆಮ್ಮಲು ಅಥವಾ ಉಸಿರಾಡಲು ಸಾಧ್ಯವಾಗದಿರುವುದು',
        'ಶಬ್ದವಿಲ್ಲದೆ ಉಸಿರುಗಟ್ಟುವುದು ಅಥವಾ ಮುಖ/ತುಟಿ ನೀಲಿಯಾಗುವುದು',
      ],
      hi: [
        'दोनों हाथों से गला पकड़ना',
        'बोलने, ज़ोर से खांसने या सांस लेने में असमर्थ होना',
        'बिना आवाज़ के हांफना या चेहरा/होंठ नीले पड़ना',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'Call 112 / 108 immediately if severe choking does not clear right away.',
        'If the person becomes unconscious and stops breathing normally, begin CPR immediately.',
      ],
      kn: [
        'ತಕ್ಷಣ ಗಂಟಲಲ್ಲಿ ಸಿಲುಕಿದ್ದು ಹೊರಬರದಿದ್ದರೆ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
        'ವ್ಯಕ್ತಿ ಪ್ರಜ್ಞೆ ತಪ್ಪಿ ಉಸಿರಾಟ ನಿಂತರೆ ತಕ್ಷಣ ಸಿಪಿಆರ್ (CPR) ಆರಂಭಿಸಿ.',
      ],
      hi: [
        'यदि गले में फंसी चीज़ तुरंत न निकले तो तुरंत 112 / 108 पर कॉल करें।',
        'यदि व्यक्ति बेहोश हो जाए और सामान्य सांस रुक जाए, तो तुरंत सीपीआर शुरू करें।',
      ],
    },
    initialAssessment: {
      en: 'Ask: "Are you choking?" If they can cough loudly and breathe, encourage coughing without hitting their back.',
      kn: '"ನಿಮಗೆ ಉಸಿರುಗಟ್ಟುತ್ತಿದೆಯೇ?" ಎಂದು ಕೇಳಿ. ಅವರು ಜೋರಾಗಿ ಕೆಮ್ಮಲು ಸಾಧ್ಯವಾದರೆ ಬೆನ್ನಿಗೆ ಹೊಡೆಯದೆ ಕೆಮ್ಮಲು ಹೇಳಿ.',
      hi: 'पूछें: "क्या आपका गला घुट रहा है?" यदि वे ज़ोर से खांस सकते हैं तो पीठ पर न मारें, खांसने को कहें।',
    },
    doNotDo: {
      en: [
        'Do NOT give water or food to swallow the blockage down.',
        'Do NOT sweep your fingers blindly inside the throat — this can push the object deeper.',
        'Do NOT give abdominal thrusts to pregnant women or severely obese adults (use chest thrusts instead).',
      ],
      kn: [
        'ಸಿಲುಕಿದ್ದನ್ನು ನುಂಗಲು ನೀರು ಅಥವಾ ಆಹಾರ ಕೊಡಬೇಡಿ.',
        'ನೋಡದೆ ಗಂಟಲೊಳಗೆ ಬೆರಳು ಹಾಕಿ ತೆಗೆಯಲು ಪ್ರಯತ್ನಿಸಬೇಡಿ — ವಸ್ತು ಇನ್ನಷ್ಟು ಒಳಗೆ ಹೋಗಬಹುದು.',
        'ಗರ್ಭಿಣಿಯರಿಗೆ ಹೊಟ್ಟೆಯ ಮೇಲೆ ಒತ್ತಡ ಹಾಕಬೇಡಿ (ಬದಲಿಗೆ ಎದೆಯ ಮಧ್ಯಭಾಗದಲ್ಲಿ ಒತ್ತಡ ನೀಡಿ).',
      ],
      hi: [
        'फंसी चीज़ निगलने के लिए पानी या खाना न दें।',
        'बिना देखे गले में उंगली न डालें — इससे वस्तु और अंदर जा सकती है।',
        'गर्भवती महिलाओं के पेट पर दबाव न डालें (इसके बजाय छाती के बीच दबाव दें)।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 immediately for severe choking, if back blows fail after one cycle, or if the person collapses. Even after clearing, seek medical evaluation if abdominal thrusts were used.',
      kn: 'ತೀವ್ರ ಉಸಿರುಗಟ್ಟುವಿಕೆಯಲ್ಲಿ, ಮೊದಲ ಸುತ್ತಿನ ನಂತರವೂ ವಸ್ತು ಹೊರಬರದಿದ್ದರೆ ಅಥವಾ ವ್ಯಕ್ತಿ ಕುಸಿದರೆ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'गंभीर चोकिंग, पहले चक्र के बाद भी अवरोध न हटने या व्यक्ति के गिर जाने पर तुरंत 112 / 108 पर कॉल करें।',
    },
    ageConsiderations: {
      en: 'This protocol is for adults and adolescents. For children under 12 or infants under 1 year, use the Child and Infant Choking protocol.',
      kn: 'ಈ ಕ್ರಮ ವಯಸ್ಕರಿಗೆ. 12 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳು ಅಥವಾ 1 ವರ್ಷದೊಳಗಿನ ಶಿಶುಗಳಿಗೆ ಮಕ್ಕಳ/ಶಿಶುಗಳ ಚೋಕಿಂಗ್ ವಿಧಾನ ಬಳಸಿ.',
      hi: 'यह तरीका वयस्कों के लिए है। 12 वर्ष से छोटे बच्चों या 1 वर्ष से कम शिशुओं के लिए बाल एवं शिशु चोकिंग प्रोटोकॉल अपनाएं।',
    },
    followUpQuestions: [
      {
        id: 'q_choking_age',
        field: 'patientAgeGroup',
        question: {
          en: 'Is the choking person an adult, a child, or an infant under 1 year?',
          kn: 'ಉಸಿರುಗಟ್ಟುತ್ತಿರುವವರು ವಯಸ್ಕರೇ, ಮಗುವೇ ಅಥವಾ 1 ವರ್ಷದೊಳಗಿನ ಶಿಶುವೇ?',
          hi: 'जिसका गला घुट रहा है, वह वयस्क है, बच्चा है या 1 वर्ष से छोटा शिशु?',
        },
        quickOptions: [
          { value: 'adult', label: { en: 'Adult', kn: 'ವಯಸ್ಕರು', hi: 'वयस्क' } },
          { value: 'child', label: { en: 'Child / Infant', kn: 'ಮಗು / ಶಿಶು', hi: 'बच्चा / शिशु' } },
        ],
      },
      {
        id: 'q_choking_conscious',
        field: 'isConscious',
        question: {
          en: 'Is the person still conscious?',
          kn: 'ವ್ಯಕ್ತಿ ಇನ್ನೂ ಪ್ರಜ್ಞೆಯಲ್ಲಿದ್ದಾರೆಯೇ?',
          hi: 'क्या व्यक्ति अभी भी होश में है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, conscious', kn: 'ಹೌದು, ಪ್ರಜ್ಞೆ ಇದೆ', hi: 'हाँ, होश में है' } },
          { value: 'no', label: { en: 'No, collapsed', kn: 'ಇಲ್ಲ, ಪ್ರಜ್ಞೆ ತಪ್ಪಿದೆ', hi: 'नहीं, बेहोश हो गया' } },
        ],
        ifNoBranchToProtocol: 'cardiac_arrest_cpr',
      },
    ],
    steps: [
      {
        id: 'ac_1',
        stepNumber: 1,
        title: {
          en: 'Give 5 Firm Back Blows',
          kn: 'ಬೆನ್ನಿನ ಮಧ್ಯಭಾಗದಲ್ಲಿ 5 ಬಾರಿ ಗಟ್ಟಿಯಾಗಿ ತಟ್ಟಿ',
          hi: 'पीठ के बीच 5 मज़बूत थपकियाँ दें',
        },
        spokenInstruction: {
          en: 'Stand to the side and slightly behind them. Support their chest with one hand and lean them forward. Give up to 5 sharp blows between the shoulder blades with the heel of your hand.',
          kn: 'ಅವರ ಪಕ್ಕದಲ್ಲಿ ಮತ್ತು ಸ್ವಲ್ಪ ಹಿಂದೆ ನಿಲ್ಲಿ. ಒಂದು ಕೈಯಿಂದ ಅವರ ಎದೆಯನ್ನು ಹಿಡಿದು ಮುಂದಕ್ಕೆ ಬಗ್ಗಿಸಿ. ನಿಮ್ಮ ಇನ್ನೊಂದು ಅಂಗೈಯ ಕೆಳಭಾಗದಿಂದ ಎರಡು ಭುಜಗಳ ನಡುವೆ 5 ಬಾರಿ ಗಟ್ಟಿಯಾಗಿ ತಟ್ಟಿ.',
          hi: 'व्यक्ति के बगल में और थोड़ा पीछे खड़े हों। एक हाथ से उनकी छाती को सहारा देकर आगे झुकाएं। दूसरे हाथ की हथेली के निचले हिस्से से दोनों कंधों के बीच 5 तेज़ थपकियाँ दें।',
        },
        detailedExplanation: {
          en: 'Leaning forward lets gravity help dislodge the object out of the mouth rather than falling deeper.',
          kn: 'ಮುಂದಕ್ಕೆ ಬಗ್ಗಿಸುವುದರಿಂದ ವಸ್ತು ಕೆಳಗೆ ಹೋಗದೆ ಬಾಯಿಂದ ಹೊರಬರಲು ಸಹಾಯವಾಗುತ್ತದೆ.',
          hi: 'आगे झुकाने से वस्तु नीचे जाने के बजाय मुंह से बाहर निकलने में मदद मिलती है।',
        },
        exactActions: {
          en: [
            'Support the upper chest with one hand and lean the person well forward.',
            'Deliver 5 sharp blows between the shoulder blades, checking after each blow if the object came out.',
          ],
          kn: [
            'ಒಂದು ಕೈಯಿಂದ ಎದೆಯನ್ನು ಆಧರಿಸಿ ವ್ಯಕ್ತಿಯನ್ನು ಚೆನ್ನಾಗಿ ಮುಂದಕ್ಕೆ ಬಗ್ಗಿಸಿ.',
            'ಭುಜದ ಎಲುಬುಗಳ ನಡುವೆ 5 ಗಟ್ಟಿ ತಟ್ಟು ನೀಡಿ; ಪ್ರತಿ ಬಾರಿಯೂ ವಸ್ತು ಹೊರಬಂದಿದೆಯೇ ನೋಡಿ.',
          ],
          hi: [
            'एक हाथ से छाती को सहारा देकर व्यक्ति को आगे की ओर झुकाएं।',
            'कंधों के बीच 5 तेज़ थपकियाँ दें और हर थपकी के बाद जांचें कि अवरोध निकला या नहीं।',
          ],
        },
        precautions: {
          en: 'Stop immediately if the blockage clears and they begin breathing/coughing.',
          kn: 'ವಸ್ತು ಹೊರಬಂದು ಉಸಿರಾಟ ಆರಂಭವಾದರೆ ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ.',
          hi: 'यदि फंसी चीज़ निकल जाए और वे सांस लेने लगें तो तुरंत रुक जाएं।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'ac_2',
        stepNumber: 2,
        title: {
          en: 'Give 5 Abdominal Thrusts (Heimlich Maneuver)',
          kn: '5 ಬಾರಿ ಹೊಟ್ಟೆಯ ಒತ್ತಡ ನೀಡಿ (ಹೇಮ್ಲಿಚ್ ವಿಧಾನ)',
          hi: '5 पेट के दबाव दें (हेमलिक तरीका)',
        },
        spokenInstruction: {
          en: 'If back blows fail, stand behind them and wrap your arms around their waist. Make a fist just above the navel, grasp it with your other hand, and pull sharply inward and upward up to 5 times.',
          kn: 'ಬೆನ್ನು ತಟ್ಟಿದರೂ ಹೊರಬರದಿದ್ದರೆ, ಹಿಂದೆ ನಿಂತು ಸೊಂಟದ ಸುತ್ತ ಕೈ ಹಾಕಿ. ಹೊಕ್ಕುಳಿನ ಸ್ವಲ್ಪ ಮೇಲೆ ಮುಷ್ಟಿ ಇಟ್ಟು ಇನ್ನೊಂದು ಕೈಯಿಂದ ಹಿಡಿದು ಒಳಕ್ಕೆ ಮತ್ತು ಮೇಲಕ್ಕೆ 5 ಬಾರಿ ಗಟ್ಟಿಯಾಗಿ ಎಳೆಯಿರಿ.',
          hi: 'यदि थपकियों से न निकले, तो पीछे खड़े होकर कमर के चारों ओर हाथ डालें। नाभि से ठीक ऊपर मुट्ठी रखें, दूसरे हाथ से पकड़ें और अंदर व ऊपर की ओर 5 तेज़ झटके दें।',
        },
        detailedExplanation: {
          en: 'Inward-and-upward thrusts push air rapidly out of the lungs to pop the blockage free. Continue alternating 5 back blows and 5 abdominal thrusts until it clears or help arrives.',
          kn: 'ಒಳಕ್ಕೆ ಮತ್ತು ಮೇಲಕ್ಕೆ ಎಳೆಯುವುದರಿಂದ ಶ್ವಾಸಕೋಶದ ಗಾಳಿ ವೇಗವಾಗಿ ಹೊರಬಂದು ಸಿಲುಕಿದ ವಸ್ತುವನ್ನು ತಳ್ಳುತ್ತದೆ.',
          hi: 'अंदर और ऊपर की ओर दबाव फेफड़ों से हवा को तेज़ी से बाहर धकेलता है जिससे फंसी चीज़ बाहर निकलती है।',
        },
        exactActions: {
          en: [
            'Place thumb-side of your fist above the belly button and well below the breastbone.',
            'Pull sharply inward and upward 5 times.',
            'Repeat cycles of 5 back blows and 5 thrusts; ensure someone has called 112 or 108.',
          ],
          kn: [
            'ಹೊಕ್ಕುಳಿನ ಮೇಲೆ ಮತ್ತು ಎದೆಮೂಳೆಯ ಕೆಳಗೆ ಮುಷ್ಟಿಯ ಹೆಬ್ಬೆರಳಿನ ಭಾಗ ಇಡಿ.',
            '5 ಬಾರಿ ಒಳಕ್ಕೆ ಮತ್ತು ಮೇಲಕ್ಕೆ ವೇಗವಾಗಿ ಎಳೆಯಿರಿ.',
            'ವಸ್ತು ಹೊರಬರುವವರೆಗೆ 5 ಬೆನ್ನು ತಟ್ಟು + 5 ಹೊಟ್ಟೆ ಒತ್ತಡವನ್ನು ಪುನರಾವರ್ತಿಸಿ ಮತ್ತು 112/108 ಗೆ ಕರೆ ಮಾಡಿ.',
          ],
          hi: [
            'नाभि के ठीक ऊपर और पसलियों के जोड़ से नीचे मुट्ठी का अंगूठे वाला हिस्सा रखें।',
            'अंदर और ऊपर की ओर 5 बार तेज़ी से खींचें।',
            'अवरोध हटने तक 5 पीठ थपकियां और 5 दबाव दोहराएं; 112 या 108 पर कॉल सुनिश्चित करें।',
          ],
        },
        precautions: {
          en: 'If the person is pregnant or you cannot reach around their abdomen, place your hands on the center of the chest and give 5 firm chest thrusts instead. If they lose consciousness, lower them gently to the floor and start CPR.',
          kn: 'ಗರ್ಭಿಣಿಯಾಗಿದ್ದರೆ ಹೊಟ್ಟೆಯ ಬದಲು ಎದೆಯ ಮಧ್ಯದಲ್ಲಿ ಒತ್ತಿರಿ. ಪ್ರಜ್ಞೆ ತಪ್ಪಿದರೆ ನೆಲದ ಮೇಲೆ ಮಲಗಿಸಿ ಸಿಪಿಆರ್ ಆರಂಭಿಸಿ.',
          hi: 'यदि गर्भवती हों तो पेट की जगह छाती के बीच दबाव दें। यदि बेहोश हो जाएं तो ज़मीन पर लिटाकर सीपीआर शुरू करें।',
        },
      },
    ],
    sources: [
      'Red Cross / IFRC First Aid Guidelines — Adult Choking',
      'NHS First Aid — Choking',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'choke',
        'choking',
        'choking on food',
        'food stuck in throat',
        'stuck in throat',
        'stuck in my throat',
        'throat is blocked',
        'cannot cough',
        'unable to swallow',
        'cannot speak or breathe',
        'heimlich',
        'swallowed',
      ],
      kn: ['ಗಂಟಲು', 'ಉಸಿರುಗಟ್ಟುತ್ತಿದೆ', 'ನುಂಗಿದ್ದಾರೆ', 'ಸಿಲುಕಿದೆ', 'choking', 'gantalu'],
      hi: ['गला घुट', 'गले में अटका', 'निगल लिया', 'चोकिंग', 'फंस गया', 'choking'],
    },
  },
  {
    id: 'child_infant_choking',
    code: 'D',
    severity: 'critical',
    title: {
      en: 'Child and Infant Choking',
      kn: 'ಮಕ್ಕಳು ಮತ್ತು ಶಿಶುಗಳಲ್ಲಿ ಗಂಟಲು ಕಟ್ಟುವಿಕೆ',
      hi: 'बच्चों और शिशुओं का गला घुटना (चोकिंग)',
    },
    shortSummary: {
      en: 'Age-specific airway clearance: Infants under 1 year receive 5 back blows and 5 chest thrusts (NEVER abdominal thrusts). Children over 1 year receive 5 back blows and 5 gentle abdominal thrusts.',
      kn: '1 ವರ್ಷದೊಳಗಿನ ಶಿಶುಗಳಿಗೆ 5 ಬೆನ್ನು ತಟ್ಟು ಮತ್ತು 5 ಎದೆಯ ಒತ್ತಡ ನೀಡಿ (ಹೊಟ್ಟೆ ಒತ್ತಡ ಎಂದಿಗೂ ಬೇಡ). 1 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಮಕ್ಕಳಿಗೆ 5 ಬೆನ್ನು ತಟ್ಟು ಮತ್ತು 5 ಮೃದು ಹೊಟ್ಟೆ ಒತ್ತಡ ನೀಡಿ.',
      hi: '1 वर्ष से कम शिशु के लिए 5 पीठ थपकियां और 5 छाती के दबाव दें (पेट पर दबाव कभी न डालें)। 1 वर्ष से बड़े बच्चे के लिए 5 पीठ थपकियां और 5 हल्के पेट के दबाव दें।',
    },
    recognitionSigns: {
      en: [
        'Sudden inability to cry, cough, or breathe while eating or playing with small toys',
        'Silent gagging, panicked eyes, or bluish lips',
      ],
      kn: [
        'ತಿನ್ನುವಾಗ ಅಥವಾ ಆಟಿಕೆಗಳೊಂದಿಗೆ ಆಡುವಾಗ ಅಳಲು, ಕೆಮ್ಮಲು ಅಥವಾ ಉಸಿರಾಡಲು ಸಾಧ್ಯವಾಗದಿರುವುದು',
        'ಶಬ್ದವಿಲ್ಲದ ಉಸಿರುಗಟ್ಟುವಿಕೆ ಅಥವಾ ತುಟಿ ನೀಲಿಯಾಗುವುದು',
      ],
      hi: [
        'खाते या छोटे खिलौनों से खेलते समय अचानक रोने, खांसने या सांस लेने में असमर्थता',
        'आवाज़ न निकलना, घबराहट या होंठ नीले पड़ना',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'NEVER perform abdominal thrusts on an infant under 1 year old — it can rupture internal organs.',
        'Call 112 / 108 immediately if breathing does not return or the child becomes limp.',
      ],
      kn: [
        '1 ವರ್ಷದೊಳಗಿನ ಶಿಶುಗಳಿಗೆ ಹೊಟ್ಟೆಯ ಒತ್ತಡ (Abdominal thrusts) ಎಂದಿಗೂ ನೀಡಬೇಡಿ — ಇದು ಒಳಾಂಗಗಳಿಗೆ ಹಾನಿ ಮಾಡುತ್ತದೆ.',
        'ಮಗು ನಿತ್ರಾಣವಾದರೆ ಅಥವಾ ಉಸಿರಾಡದಿದ್ದರೆ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      ],
      hi: [
        '1 वर्ष से छोटे शिशु के पेट पर दबाव कभी न डालें — इससे अंदरूनी अंगों को नुकसान हो सकता है।',
        'यदि बच्चा सुस्त पड़ जाए या सांस न आए तो तुरंत 112 / 108 पर कॉल करें।',
      ],
    },
    initialAssessment: {
      en: 'Determine immediately whether the child is an infant (under 1 year) or a child (1 to 12 years), and whether they can cry or cough forcefully.',
      kn: 'ಮಗು 1 ವರ್ಷದೊಳಗಿನ ಶಿಶುವೇ ಅಥವಾ 1–12 ವರ್ಷದ ಮಗುವೇ ಮತ್ತು ಜೋರಾಗಿ ಕೆಮ್ಮಲು/ಅಳಲು ಸಾಧ್ಯವೇ ಎಂದು ತಕ್ಷಣ ನೋಡಿ.',
      hi: 'तुरंत पहचानें कि यह 1 वर्ष से छोटा शिशु है या 1–12 वर्ष का बच्चा, और क्या वे ज़ोर से रो/खांस पा रहे हैं।',
    },
    doNotDo: {
      en: [
        'NEVER shake an infant or hold them upside down by the feet.',
        'NEVER perform abdominal thrusts on an infant under 1 year.',
        'Do NOT poke fingers blindly down the throat.',
      ],
      kn: [
        'ಶಿಶುವನ್ನು ಎಂದಿಗೂ ಕುಲುಕಬೇಡಿ ಅಥವಾ ಕಾಲು ಹಿಡಿದು ತಲೆಕೆಳಗಾಗಿ ನೇತುಹಾಕಬೇಡಿ.',
        '1 ವರ್ಷದೊಳಗಿನ ಶಿಶುವಿಗೆ ಹೊಟ್ಟೆ ಒತ್ತಡ ಕೊಡಬೇಡಿ.',
        'ನೋಡದೆ ಗಂಟಲೊಳಗೆ ಬೆರಳು ಹಾಕಬೇಡಿ.',
      ],
      hi: [
        'शिशु को कभी झकझोरें नहीं या पैरों से पकड़कर उल्टा न लटकाएं।',
        '1 वर्ष से कम उम्र के शिशु के पेट पर दबाव न डालें।',
        'बिना देखे गले में उंगली न डालें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 immediately if severe choking persists or the child loses consciousness. Always have a doctor check a child who received chest or abdominal thrusts.',
      kn: 'ತೀವ್ರ ಉಸಿರುಗಟ್ಟುವಿಕೆ ಮುಂದುವರಿದರೆ ಅಥವಾ ಮಗು ಪ್ರಜ್ಞೆ ತಪ್ಪಿದರೆ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ. ಒತ್ತಡ ನೀಡಿದ ನಂತರ ವೈದ್ಯರಿಗೆ ತೋರಿಸಿ.',
      hi: 'गंभीर चोकिंग बनी रहने या बच्चे के बेहोश होने पर तुरंत 112 / 108 पर कॉल करें। दबाव देने के बाद डॉक्टर से जांच ज़रूर कराएं।',
    },
    ageConsiderations: {
      en: 'Infant (<1 yr): Support head and jaw face-down on your forearm -> 5 back blows -> flip face-up -> 5 two-finger chest thrusts. Child (1–12 yrs): 5 back blows -> 5 gentler abdominal thrusts.',
      kn: 'ಶಿಶು (<1 ವರ್ಷ): ಮುಂಗೈ ಮೇಲೆ ತಲೆ ಕೆಳಮುಖವಾಗಿ ಹಿಡಿದು 5 ಬೆನ್ನು ತಟ್ಟು -> ಮೇಲ್ಮುಖವಾಗಿ ತಿರುಗಿಸಿ 2 ಬೆರಳುಗಳಿಂದ 5 ಎದೆ ಒತ್ತಡ. ಮಗು (1–12 ವರ್ಷ): 5 ಬೆನ್ನು ತಟ್ಟು + 5 ಮೃದು ಹೊಟ್ಟೆ ಒತ್ತಡ.',
      hi: 'शिशु (<1 वर्ष): अपनी बांह पर सिर नीचे रखकर 5 पीठ थपकियाँ -> सीधा पलटकर 2 उंगलियों से 5 छाती दबाव। बच्चा (1–12 वर्ष): 5 पीठ थपकियाँ + 5 हल्के पेट दबाव।',
    },
    followUpQuestions: [
      {
        id: 'q_child_age',
        field: 'patientAgeGroup',
        question: {
          en: 'Is the patient an infant under 1 year old, or an older child (1 to 12 years)?',
          kn: 'ರೋಗಿಯು 1 ವರ್ಷದೊಳಗಿನ ಶಿಶುವೇ ಅಥವಾ ದೊಡ್ಡ ಮಗುವೇ (1 ರಿಂದ 12 ವರ್ಷ)?',
          hi: 'क्या मरीज़ 1 साल से छोटा शिशु है या बड़ा बच्चा (1 से 12 साल)?',
        },
        quickOptions: [
          { value: 'infant', label: { en: 'Infant (<1 yr)', kn: 'ಶಿಶು (<1 ವರ್ಷ)', hi: 'शिशु (<1 वर्ष)' } },
          { value: 'child', label: { en: 'Child (1–12 yrs)', kn: 'ಮಗು (1–12 ವರ್ಷ)', hi: 'बच्चा (1–12 वर्ष)' } },
        ],
      },
      {
        id: 'q_child_conscious',
        field: 'isConscious',
        question: {
          en: 'Is the child or infant still conscious and responsive?',
          kn: 'ಮಗು ಅಥವಾ ಶಿಶು ಇನ್ನೂ ಪ್ರಜ್ಞೆಯಲ್ಲಿದೆಯೇ?',
          hi: 'क्या बच्चा या शिशु अभी भी होश में है?',
        },
        quickOptions: [
          { value: 'yes', label: { en: 'Yes, conscious', kn: 'ಹೌದು, ಪ್ರಜ್ಞೆ ಇದೆ', hi: 'हाँ, होश में है' } },
          { value: 'no', label: { en: 'No, unresponsive', kn: 'ಇಲ್ಲ, ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತಿಲ್ಲ', hi: 'नहीं, बेहोश है' } },
        ],
        ifNoBranchToProtocol: 'cardiac_arrest_cpr',
      },
    ],
    steps: [
      {
        id: 'cic_1',
        stepNumber: 1,
        title: {
          en: 'Give 5 Age-Appropriate Back Blows',
          kn: 'ವಯಸ್ಸಿಗೆ ತಕ್ಕಂತೆ 5 ಬೆನ್ನು ತಟ್ಟು ನೀಡಿ',
          hi: 'उम्र के अनुसार 5 पीठ थपकियाँ दें',
        },
        spokenInstruction: {
          en: 'For an infant under 1 year, lay them face-down along your forearm with the head lower than the chest, supporting the jaw. Give 5 firm back blows between the shoulder blades. For an older child, lean them forward and give 5 back blows.',
          kn: '1 ವರ್ಷದೊಳಗಿನ ಶಿಶುವನ್ನು ತಲೆ ಎದೆಗಿಂತ ಕೆಳಗಿರುವಂತೆ ಮುಂಗೈ ಮೇಲೆ ಬೋರಲು ಮಲಗಿಸಿ ದವಡೆ ಹಿಡಿಯಿರಿ. ಭುಜಗಳ ನಡುವೆ 5 ಗಟ್ಟಿ ತಟ್ಟು ನೀಡಿ. ದೊಡ್ಡ ಮಗುವನ್ನು ಮುಂದಕ್ಕೆ ಬಗ್ಗಿಸಿ 5 ಬೆನ್ನು ತಟ್ಟು ನೀಡಿ.',
          hi: '1 वर्ष से कम शिशु को अपनी बांह पर सिर को छाती से नीचे रखते हुए पेट के बल लिटाएं और जबड़ा सहारा दें। कंधों के बीच 5 तेज़ थपकियाँ दें। बड़े बच्चे को आगे झुकाकर 5 पीठ थपकियाँ दें।',
        },
        detailedExplanation: {
          en: 'Supporting the infant’s jaw (never squeezing the soft throat) protects the neck while keeping the airway open and angled downward.',
          kn: 'ಶಿಶುವಿನ ಗಂಟಲನ್ನು ಒತ್ತದೆ ದವಡೆಯನ್ನು ಹಿಡಿಯುವುದರಿಂದ ಕುತ್ತಿಗೆಗೆ ರಕ್ಷಣೆ ಸಿಗುತ್ತದೆ.',
          hi: 'शिशु के गले को दबाए बिना जबड़े को सहारा देने से गर्दन सुरक्षित रहती है।',
        },
        exactActions: {
          en: [
            'Have someone call 112 or 108 immediately.',
            'Deliver 5 back blows between the shoulder blades using the heel of one hand.',
            'Check the mouth briefly — remove an object ONLY if clearly visible and easy to pinch out.',
          ],
          kn: [
            'ಯಾರಾದರೂ ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡುವಂತೆ ಹೇಳಿ.',
            'ಅಂಗೈಯಿಂದ ಭುಜಗಳ ನಡುವೆ 5 ಬಾರಿ ತಟ್ಟಿ.',
            'ಬಾಯಿಯಲ್ಲಿ ವಸ್ತು ಸ್ಪಷ್ಟವಾಗಿ ಕಂಡರೆ ಮಾತ್ರ ಜಾಗ್ರತೆಯಿಂದ ಹೊರತೆಗೆಯಿರಿ.',
          ],
          hi: [
            'किसी से तुरंत 112 या 108 पर कॉल करने को कहें।',
            'एक हाथ की हथेली से कंधों के बीच 5 थपकियाँ दें।',
            'यदि वस्तु मुंह में साफ दिखाई दे और आसानी से निकल सके, तभी निकालें।',
          ],
        },
        precautions: {
          en: 'Never compress the soft part of the infant’s neck under the chin.',
          kn: 'ಶಿಶುವಿನ ಗಲ್ಲದ ಕೆಳಗಿರುವ ಮೃದು ಗಂಟಲು ಭಾಗವನ್ನು ಒತ್ತಬೇಡಿ.',
          hi: 'शिशु की ठोड़ी के नीचे नरम गले को कभी न दबाएं।',
        },
        ageVariants: {
          infant: {
            en: 'INFANT (<1 yr): Lay face-down on your forearm resting on your thigh, jaw supported, head lower than chest. Give 5 gentle-but-firm back slaps.',
            kn: 'ಶಿಶು (<1 ವರ್ಷ): ತೊಡೆಯ ಮೇಲೆ ಇಟ್ಟ ಮುಂಗೈಯಲ್ಲಿ ತಲೆ ಕೆಳಗಿರುವಂತೆ ಹಿಡಿದು 5 ಬೆನ್ನು ತಟ್ಟು ನೀಡಿ.',
            hi: 'शिशु (<1 वर्ष): जांघ पर रखी अपनी बांह पर सिर नीचे रखकर 5 थपकियाँ दें।',
          },
          child: {
            en: 'CHILD (1–12 yrs): Kneel behind the child, support their chest, lean them forward, and give 5 firm back blows.',
            kn: 'ಮಗು (1–12 ವರ್ಷ): ಮಗುವಿನ ಹಿಂದೆ ಮಂಡಿಯೂರಿ ಎದೆ ಹಿಡಿದು ಮುಂದಕ್ಕೆ ಬಗ್ಗಿಸಿ 5 ಬೆನ್ನು ತಟ್ಟು ನೀಡಿ.',
            hi: 'बच्चा (1–12 वर्ष): बच्चे के पीछे घुटनों के बल बैठकर आगे झुकाएं और 5 पीठ थपकियाँ दें।',
          },
          adult: {
            en: 'If treating an adult, switch to Adult Choking guidance.',
            kn: 'ವಯಸ್ಕರಾಗಿದ್ದರೆ ವಯಸ್ಕರ ಚೋಕಿಂಗ್ ಮಾರ್ಗದರ್ಶನ ಬಳಸಿ.',
            hi: 'यदि वयस्क हैं तो वयस्क चोकिंग प्रोटोकॉल अपनाएं।',
          },
        },
        waitForConfirmation: true,
      },
      {
        id: 'cic_2',
        stepNumber: 2,
        title: {
          en: 'Give 5 Chest Thrusts (Infant) or 5 Abdominal Thrusts (Child)',
          kn: '5 ಎದೆ ಒತ್ತಡ (ಶಿಶು) ಅಥವಾ 5 ಹೊಟ್ಟೆ ಒತ್ತಡ (ಮಗು) ನೀಡಿ',
          hi: '5 छाती के दबाव (शिशु) या 5 पेट के दबाव (बच्चा) दें',
        },
        spokenInstruction: {
          en: 'For an infant under 1 year, turn them face-up along your forearm and use two fingers in the center of the chest to give 5 firm chest thrusts. For a child over 1 year, kneel behind them and give 5 gentle inward-and-upward abdominal thrusts.',
          kn: '1 ವರ್ಷದೊಳಗಿನ ಶಿಶುವನ್ನು ಮೇಲ್ಮುಖವಾಗಿ ತಿರುಗಿಸಿ ಎದೆಯ ಮಧ್ಯದಲ್ಲಿ ಎರಡು ಬೆರಳುಗಳಿಂದ 5 ಬಾರಿ ಒತ್ತಿ. 1 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಮಗುವಿಗೆ ಹಿಂದಿನಿಂದ ಸೊಂಟದ ಮೇಲೆ 5 ಮೃದು ಹೊಟ್ಟೆ ಒತ್ತಡ ನೀಡಿ.',
          hi: '1 वर्ष से कम शिशु को सीधा पलटकर छाती के बीच दो उंगलियों से 5 दबाव दें। 1 वर्ष से बड़े बच्चे के पीछे बैठकर पेट के ऊपरी हिस्से में 5 हल्के अंदर-ऊपर दबाव दें।',
        },
        detailedExplanation: {
          en: 'Alternate 5 back blows and 5 thrusts until the object comes out or emergency help arrives.',
          kn: 'ವಸ್ತು ಹೊರಬರುವವರೆಗೆ ಅಥವಾ ಸಹಾಯ ಬರುವವರೆಗೆ 5 ಬೆನ್ನು ತಟ್ಟು ಮತ್ತು 5 ಒತ್ತಡವನ್ನು ಮುಂದುವರಿಸಿ.',
          hi: 'वस्तु निकलने या मदद आने तक 5 थपकियां और 5 दबाव बारी-बारी से करते रहें।',
        },
        exactActions: {
          en: [
            'Infant (<1 yr): Place 2 fingers on the lower half of the breastbone, push inward ~4 cm, 5 times.',
            'Child (1–12 yrs): Kneel behind the child and give 5 controlled inward-and-upward thrusts above the navel.',
            'If the child/infant stops breathing normally or becomes limp, start CPR immediately.',
          ],
          kn: [
            'ಶಿಶು (<1 ವರ್ಷ): ಎದೆಮೂಳೆಯ ಕೆಳಭಾಗದಲ್ಲಿ 2 ಬೆರಳುಗಳಿಂದ ಸುಮಾರು 4 ಸೆಂ.ಮೀ ಒಳಗೆ 5 ಬಾರಿ ಒತ್ತಿ.',
            'ಮಗು (1–12 ವರ್ಷ): ಹೊಕ್ಕುಳಿನ ಮೇಲೆ ನಿಯಂತ್ರಿತವಾಗಿ 5 ಬಾರಿ ಒಳಕ್ಕೆ ಮತ್ತು ಮೇಲಕ್ಕೆ ಒತ್ತಿ.',
            'ಮಗು ಉಸಿರಾಡದಿದ್ದರೆ ಅಥವಾ ನಿತ್ರಾಣವಾದರೆ ತಕ್ಷಣ ಸಿಪಿಆರ್ ಆರಂಭಿಸಿ.',
          ],
          hi: [
            'शिशु (<1 वर्ष): छाती के बीच निचले आधे हिस्से पर 2 उंगलियों से ~4 सेमी अंदर 5 बार दबाएं।',
            'बच्चा (1–12 वर्ष): नाभि के ऊपर हल्के हाथों से 5 बार अंदर व ऊपर दबाव दें।',
            'यदि बच्चा/शिशु बेहोश हो जाए और सांस न ले, तो तुरंत सीपीआर शुरू करें।',
          ],
        },
        precautions: {
          en: 'Never apply abdominal thrusts to an infant under 1 year.',
          kn: '1 ವರ್ಷದೊಳಗಿನ ಶಿಶುವಿಗೆ ಹೊಟ್ಟೆ ಒತ್ತಡ ಎಂದಿಗೂ ನೀಡಬೇಡಿ.',
          hi: '1 वर्ष से छोटे शिशु के पेट पर कभी दबाव न डालें।',
        },
      },
    ],
    sources: [
      'WHO Paediatric Emergency Triage & First Aid',
      'IFRC / Red Cross First Aid — Child and Infant Choking',
      'NHS First Aid — Choking child or baby',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'child choking',
        'child is choking',
        'baby choking',
        'baby is choking',
        'infant choking',
        'child cannot breathe',
        'baby swallowed',
        'child swallowed',
        'toy stuck in throat',
        'swallowed a coin',
        'swallowed a small toy',
        'toddler choking',
        'kid choking',
      ],
      kn: ['ಮಗು ಗಂಟಲು', 'ಶಿಶು ಉಸಿರುಗಟ್ಟುತ್ತಿದೆ', 'ಮಗು ನುಂಗಿದೆ', 'magu', 'shishu', 'baby choking'],
      hi: ['बच्चा चोक', 'बच्चे के गले में', 'शिशु गला घुट', 'बच्चे ने निगल लिया', 'baccha', 'baby choking'],
    },
  },
  {
    id: 'cardiac_arrest_cpr',
    code: 'E',
    severity: 'critical',
    title: {
      en: 'Suspected Cardiac Arrest & CPR',
      kn: 'ಹೃದಯ ಸ್ತಂಭನ ಶಂಕೆ ಮತ್ತು ಸಿಪಿಆರ್ (CPR)',
      hi: 'संभावित कार्डियक अरेस्ट और सीपीआर (CPR)',
    },
    shortSummary: {
      en: 'If unresponsive and NOT breathing normally: Call 112/108 immediately and begin continuous chest compressions (age-adapted for Adult, Child, or Infant).',
      kn: 'ವ್ಯಕ್ತಿ ಪ್ರತಿಕ್ರಿಯಿಸದಿದ್ದರೆ ಮತ್ತು ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡದಿದ್ದರೆ: ತಕ್ಷಣ 112/108 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ವಯಸ್ಸಿಗೆ ತಕ್ಕಂತೆ ಎದೆ ಒತ್ತಡ (CPR) ಆರಂಭಿಸಿ.',
      hi: 'यदि व्यक्ति जवाब न दे रहा हो और सामान्य सांस न ले रहा हो: तुरंत 112/108 पर कॉल करें और उम्र के अनुसार छाती दबाना (CPR) शुरू करें।',
    },
    recognitionSigns: {
      en: [
        'Sudden collapse, completely unresponsive to shouting or tapping shoulders',
        'No breathing at all, OR only occasional weak gasps (agonal gasps are NOT normal breathing)',
      ],
      kn: [
        'ಹಠಾತ್ತನೆ ಕುಸಿದು ಬೀಳುವುದು, ಕರೆದರೂ ಅಥವಾ ಭುಜ ತಟ್ಟಿದರೂ ಯಾವುದೇ ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲದಿರುವುದು',
        'ಉಸಿರಾಟವೇ ಇಲ್ಲದಿರುವುದು ಅಥವಾ ಅಪರೂಪದ ದುರ್ಬಲ ಉಸಿರು (ಇದು ಸಾಮಾನ್ಯ ಉಸಿರಾಟವಲ್ಲ)',
      ],
      hi: [
        'अचानक गिर जाना, आवाज़ देने या कंधा थपथपाने पर कोई प्रतिक्रिया न होना',
        'सांस बिल्कुल न चलना या कभी-कभी हल्की सिसकी/हांफना (यह सामान्य सांस नहीं है)',
      ],
    },
    immediateDangerWarnings: {
      en: [
        'Call 112 or 108 on speakerphone immediately so CPR is never delayed.',
        'If someone else is nearby, send them to bring an AED (Automated External Defibrillator) if one is in the building.',
        'Check surroundings for electric shock, traffic, or gas before touching the person.',
      ],
      kn: [
        'ಸಿಪಿಆರ್ ತಡವಾಗದಂತೆ ಸ್ಪೀಕರ್‌ಫೋನ್‌ನಲ್ಲಿ ತಕ್ಷಣ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
        'ಹತ್ತಿರದ ಕಟ್ಟಡದಲ್ಲಿ AED ಯಂತ್ರವಿದ್ದರೆ ತರಲು ಇನ್ನೊಬ್ಬರನ್ನು ಕಳುಹಿಸಿ.',
        'ಮುಟ್ಟುವ ಮೊದಲು ವಿದ್ಯುತ್ ಶಾಕ್ ಅಥವಾ ವಾಹನದ ಅಪಾಯವಿಲ್ಲವೆಂದು ಖಚಿತಪಡಿಸಿ.',
      ],
      hi: [
        'तुरंत स्पीकरफ़ोन पर 112 या 108 पर कॉल करें ताकि सीपीआर में देरी न हो।',
        'यदि पास में AED मशीन उपलब्ध हो तो किसी को लाने के लिए भेजें।',
        'व्यक्ति को छूने से पहले बिजली, ट्रैफिक या गैस के खतरे की जांच करें।',
      ],
    },
    initialAssessment: {
      en: 'Check responsiveness (shout & tap shoulders) and look/listen/feel for normal breathing for no more than 10 seconds.',
      kn: 'ಭುಜ ತಟ್ಟಿ ಕರೆಯುವ ಮೂಲಕ ಪ್ರಜ್ಞೆ ಪರೀಕ್ಷಿಸಿ ಮತ್ತು ಗರಿಷ್ಠ 10 ಸೆಕೆಂಡುಗಳ ಕಾಲ ಸಾಮಾನ್ಯ ಉಸಿರಾಟ ಇದೆಯೇ ನೋಡಿ.',
      hi: 'कंधा थपथपाकर व आवाज़ देकर होश जांचें और अधिकतम 10 सेकंड तक सामान्य सांस देखें।',
    },
    doNotDo: {
      en: [
        'Do NOT waste time checking a pulse if you are not trained — start CPR if unresponsive and not breathing normally.',
        'Do NOT give water, pills, or food to an unconscious person.',
        'Do NOT stop compressions unnecessarily until emergency medics take over or the person shows clear signs of life.',
      ],
      kn: [
        'ನಾಡಿಮಿಡಿತ ಹುಡುಕುವುದರಲ್ಲಿ ಸಮಯ ವ್ಯರ್ಥ ಮಾಡಬೇಡಿ — ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ಸಾಮಾನ್ಯ ಉಸಿರಾಟ ಇಲ್ಲದಿದ್ದರೆ ತಕ್ಷಣ CPR ಆರಂಭಿಸಿ.',
        'ಪ್ರಜ್ಞಾಹೀನ ವ್ಯಕ್ತಿಗೆ ನೀರು, ಮಾತ್ರೆ ಅಥವಾ ಆಹಾರ ಕೊಡಬೇಡಿ.',
        'ವೈದ್ಯಕೀಯ ಸಿಬ್ಬಂದಿ ಬರುವವರೆಗೆ ಅಥವಾ ವ್ಯಕ್ತಿ ಚೇತರಿಸಿಕೊಳ್ಳುವವರೆಗೆ ಎದೆ ಒತ್ತಡ ನಿಲ್ಲಿಸಬೇಡಿ.',
      ],
      hi: [
        'नब्ज़ ढूंढने में समय बर्बाद न करें — यदि प्रतिक्रिया और सामान्य सांस नहीं है तो तुरंत सीपीआर शुरू करें।',
        'बेहोश व्यक्ति को पानी, गोली या खाना न दें।',
        'मेडिकल टीम के आने या स्पष्ट जीवन संकेत मिलने तक छाती दबाना न रोकें।',
      ],
    },
    whenToSeekEmergency: {
      en: 'Call 112 / 108 IMMEDIATELY before or while starting chest compressions.',
      kn: 'ಎದೆ ಒತ್ತಡ ಆರಂಭಿಸುವ ಮೊದಲು ಅಥವಾ ಆರಂಭಿಸುತ್ತಿರುವಾಗಲೇ ತಕ್ಷಣ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'छाती दबाना शुरू करते समय तुरंत 112 / 108 पर कॉल करें।',
    },
    ageConsiderations: {
      en: 'Adult: 2 hands, 5–6 cm depth, 100–120/min. Child (1–12 yrs): 1 or 2 hands, ~5 cm (1/3 chest depth). Infant (<1 yr): 2 fingers in center of chest, ~4 cm (1/3 chest depth).',
      kn: 'ವಯಸ್ಕರು: 2 ಕೈ, 5–6 ಸೆಂ.ಮೀ ಆಳ, ನಿಮಿಷಕ್ಕೆ 100–120 ಬಾರಿ. ಮಗು (1–12 ವರ್ಷ): 1 ಅಥವಾ 2 ಕೈ, ~5 ಸೆಂ.ಮೀ ಆಳ. ಶಿಶು (<1 ವರ್ಷ): 2 ಬೆರಳು, ~4 ಸೆಂ.ಮೀ ಆಳ.',
      hi: 'वयस्क: 2 हाथ, 5–6 सेमी गहराई, 100–120 प्रति मिनट। बच्चा (1–12 वर्ष): 1 या 2 हाथ, ~5 सेमी। शिशु (<1 वर्ष): 2 उंगलियां, ~4 सेमी।',
    },
    followUpQuestions: [
      {
        id: 'q_cpr_breathing',
        field: 'isBreathingNormally',
        question: {
          en: 'Is the person breathing normally (steady chest rise)?',
          kn: 'ವ್ಯಕ್ತಿ ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ (ಎದೆ ನಿಯಮಿತವಾಗಿ ಏರುತ್ತಿದೆಯೇ)?',
          hi: 'क्या व्यक्ति सामान्य रूप से सांस ले रहा है (छाती नियमित रूप से ऊपर-नीचे हो रही है)?',
        },
        quickOptions: [
          { value: 'no', label: { en: 'No / only gasping', kn: 'ಇಲ್ಲ / ಉಸಿರು ನಿಂತಿದೆ', hi: 'नहीं / सामान्य सांस नहीं' } },
          { value: 'yes', label: { en: 'Yes, breathing normally', kn: 'ಹೌದು, ಸಾಮಾನ್ಯ ಉಸಿರಾಟವಿದೆ', hi: 'हाँ, सामान्य सांस है' } },
        ],
        ifYesBranchToProtocol: 'unconscious_breathing',
      },
      {
        id: 'q_cpr_age',
        field: 'patientAgeGroup',
        question: {
          en: 'Is the person an adult, a child, or an infant under 1 year?',
          kn: 'ವ್ಯಕ್ತಿಯು ವಯಸ್ಕರೇ, ಮಗುವೇ ಅಥವಾ 1 ವರ್ಷದೊಳಗಿನ ಶಿಶುವೇ?',
          hi: 'क्या व्यक्ति वयस्क है, बच्चा है या 1 वर्ष से कम उम्र का शिशु है?',
        },
        quickOptions: [
          { value: 'adult', label: { en: 'Adult', kn: 'ವಯಸ್ಕರು', hi: 'वयस्क' } },
          { value: 'child', label: { en: 'Child (1–12 yrs)', kn: 'ಮಗು (1–12 ವರ್ಷ)', hi: 'बच्चा (1–12 वर्ष)' } },
          { value: 'infant', label: { en: 'Infant (<1 yr)', kn: 'ಶಿಶು (<1 ವರ್ಷ)', hi: 'शिशु (<1 वर्ष)' } },
        ],
      },
    ],
    steps: [
      {
        id: 'cpr_1',
        stepNumber: 1,
        title: {
          en: 'Check Response, Check Breathing (10 sec), Call 112 / 108',
          kn: 'ಪ್ರತಿಕ್ರಿಯೆ ಹಾಗೂ ಉಸಿರಾಟ ಪರೀಕ್ಷಿಸಿ (10 ಸೆಕೆಂಡ್), 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ',
          hi: 'होश व सांस जांचें (10 सेकंड) और 112 / 108 पर कॉल करें',
        },
        spokenInstruction: {
          en: 'Tap their shoulders gently and ask loudly, "Are you okay?" Look at their chest for 10 seconds to see if they are breathing normally. If not, call 112 or 108 on speakerphone right now.',
          kn: 'ಅವರ ಭುಜವನ್ನು ನಿಧಾನವಾಗಿ ತಟ್ಟಿ "ನೀವು ಚೆನ್ನಾಗಿದ್ದೀರಾ?" ಎಂದು ಜೋರಾಗಿ ಕೇಳಿ. 10 ಸೆಕೆಂಡುಗಳ ಕಾಲ ಎದೆ ಏರಿಳಿಯುತ್ತಿದೆಯೇ ನೋಡಿ. ಸಾಮಾನ್ಯ ಉಸಿರಾಟ ಇಲ್ಲದಿದ್ದರೆ ಈಗಲೇ ಸ್ಪೀಕರ್‌ಫೋನ್‌ನಲ್ಲಿ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
          hi: 'उनके कंधों को थपथपाकर ज़ोर से पूछें, "क्या आप ठीक हैं?" 10 सेकंड तक देखें कि क्या छाती सामान्य रूप से ऊपर उठ रही है। यदि नहीं, तो अभी स्पीकरफ़ोन पर 112 या 108 पर कॉल करें।',
        },
        detailedExplanation: {
          en: 'Occasional slow gasps are agonal breathing, not normal breathing — treat it as cardiac arrest.',
          kn: 'ಅಪರೂಪವಾಗಿ ಬಾಯಿಂದ ಗಾಳಿ ಎಳೆಯುವುದು ಸಾಮಾನ್ಯ ಉಸಿರಾಟವಲ್ಲ — ತಕ್ಷಣ CPR ಬೇಕಾಗುತ್ತದೆ.',
          hi: 'कभी-कभार मुंह खोलकर हांफना सामान्य सांस नहीं है — इसे कार्डियक अरेस्ट ही मानें।',
        },
        exactActions: {
          en: [
            'Lay the person flat on their back on a firm surface.',
            'Tilt the head slightly back and lift the chin to check normal breathing for up to 10 seconds.',
            'Dial 112 / 108 on speakerphone and send someone for an AED if available.',
          ],
          kn: [
            'ವ್ಯಕ್ತಿಯನ್ನು ಗಟ್ಟಿಯಾದ ಸಮತಟ್ಟಾದ ನೆಲದ ಮೇಲೆ ಅಂಗಾತ ಮಲಗಿಸಿ.',
            'ಗಲ್ಲವನ್ನು ಸ್ವಲ್ಪ ಮೇಲಕ್ಕೆತ್ತಿ 10 ಸೆಕೆಂಡ್ ಉಸಿರಾಟ ಪರೀಕ್ಷಿಸಿ.',
            'ಸ್ಪೀಕರ್‌ಫೋನ್‌ನಲ್ಲಿ 112 / 108 ಗೆ ಕರೆ ಮಾಡಿ.',
          ],
          hi: [
            'व्यक्ति को सख्त समतल सतह पर पीठ के बल सीधा लिटाएं।',
            'ठोड़ी को हल्का ऊपर उठाकर 10 सेकंड तक सामान्य सांस जांचें।',
            'स्पीकरफ़ोन पर 112 / 108 डायल करें और उपलब्ध होने पर AED मंगाएं।',
          ],
        },
        precautions: {
          en: 'If a neck injury is suspected, avoid twisting the neck; open the airway gently.',
          kn: 'ಕುತ್ತಿಗೆಗೆ ಗಾಯವಾಗಿದ್ದರೆ ತಲೆಯನ್ನು ತಿರುಗಿಸದೆ ನಿಧಾನವಾಗಿ ದವಡೆ ಎತ್ತಿ ಉಸಿರಾಟ ನೋಡಿ.',
          hi: 'गर्दन की चोट की आशंका में गर्दन न मरोड़ें; सावधानी से सांस जांचें।',
        },
        waitForConfirmation: true,
      },
      {
        id: 'cpr_2',
        stepNumber: 2,
        title: {
          en: 'Begin Continuous Chest Compressions',
          kn: 'ನಿರಂತರ ಎದೆ ಒತ್ತಡ (Chest Compressions) ಆರಂಭಿಸಿ',
          hi: 'लगातार छाती दबाना (चेस्ट कम्प्रेशन) शुरू करें',
        },
        spokenInstruction: {
          en: 'Kneel beside the chest. Place the heel of one hand on the center of the chest and put your other hand on top. Lock your elbows and push hard and fast straight down about 5 centimeters at 100 to 120 pushes per minute, letting the chest rise fully between each push.',
          kn: 'ಎದೆಯ ಪಕ್ಕದಲ್ಲಿ ಮಂಡಿಯೂರಿ. ಒಂದು ಅಂಗೈಯನ್ನು ಎದೆಯ ಮಧ್ಯದಲ್ಲಿ ಇಟ್ಟು, ಅದರ ಮೇಲೆ ಇನ್ನೊಂದು ಕೈಯನ್ನು ಜೋಡಿಸಿ. ಮೊಣಕೈಗಳನ್ನು ನೇರವಾಗಿಟ್ಟು ನಿಮಿಷಕ್ಕೆ 100 ರಿಂದ 120 ಬಾರಿ ವೇಗವಾಗಿ ಸುಮಾರು 5 ಸೆಂ.ಮೀ ಆಳಕ್ಕೆ ಒತ್ತಿ, ಪ್ರತಿ ಒತ್ತಡದ ನಂತರ ಎದೆ ಪೂರ್ಣವಾಗಿ ಮೇಲಕ್ಕೆ ಬರಲು ಬಿಡಿ.',
          hi: 'छाती के बगल में घुटनों के बल बैठें। एक हाथ की हथेली छाती के ठीक बीच में रखें और दूसरा हाथ उसके ऊपर रखकर उंगलियां फंसाएं। कोहनियाँ सीधी रखकर तेज़ और गहरा (लगभग 5 सेमी, 100–120 बार प्रति मिनट) दबाएं और हर दबाव के बाद छाती को पूरा ऊपर आने दें।',
        },
        detailedExplanation: {
          en: 'Chest compressions manually pump oxygenated blood to the brain and heart muscle until emergency responders or an AED arrive.',
          kn: 'ಎದೆ ಒತ್ತಡವು ತುರ್ತು ತಂಡ ಬರುವವರೆಗೆ ಮೆದುಳು ಮತ್ತು ಹೃದಯಕ್ಕೆ ರಕ್ತವನ್ನು ಪಂಪ್ ಮಾಡುತ್ತಿರುತ್ತದೆ.',
          hi: 'छाती दबाने से एम्बुलेंस या AED आने तक दिमाग और हृदय को रक्त की आपूर्ति बनी रहती है।',
        },
        exactActions: {
          en: [
            'Push straight down on the lower half of the breastbone (center of chest).',
            'Keep a steady rhythm of 100–120 compressions per minute (about 2 pushes per second).',
            'Allow full chest recoil after every push without lifting your hands off the chest.',
          ],
          kn: [
            'ಎದೆಯ ಮಧ್ಯಭಾಗದ ಎದೆಮೂಳೆಯ ಮೇಲೆ ನೇರವಾಗಿ ಕೆಳಕ್ಕೆ ಒತ್ತಿರಿ.',
            'ನಿಮಿಷಕ್ಕೆ 100–120 ಬಾರಿ (ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು 2 ಒತ್ತಡ) ವೇಗ ಕಾಯ್ದುಕೊಳ್ಳಿ.',
            'ಪ್ರತಿ ಒತ್ತಡದ ನಂತರ ಕೈ ಎತ್ತದೆ ಎದೆ ಪೂರ್ತಿ ಮೇಲಕ್ಕೆ ಏಳಲು ಬಿಡಿ.',
          ],
          hi: [
            'छाती की बीच की हड्डी के निचले आधे हिस्से पर सीधा नीचे दबाएं।',
            '100–120 प्रति मिनट (लगभग हर सेकंड 2 दबाव) की गति बनाए रखें।',
            'हर दबाव के बाद हाथ उठाए बिना छाती को पूरी तरह ऊपर उठने दें।',
          ],
        },
        precautions: {
          en: 'If trained and willing for rescue breaths (especially for children/infants or drowning), give 30 compressions followed by 2 gentle rescue breaths. Otherwise, continue Hands-Only CPR.',
          kn: 'ತರಬೇತಿ ಪಡೆದಿದ್ದರೆ 30 ಎದೆ ಒತ್ತಡದ ನಂತರ 2 ಉಸಿರು ನೀಡಿ (ವಿಶೇಷವಾಗಿ ಮಕ್ಕಳು/ಶಿಶುಗಳಿಗೆ). ಇಲ್ಲದಿದ್ದರೆ ನಿರಂತರ ಎದೆ ಒತ್ತಡ ಮುಂದುವರಿಸಿ.',
          hi: 'यदि आप प्रशिक्षित हैं (विशेषकर बच्चों/शिशुओं या डूबने के मामले में), तो 30 दबाव के बाद 2 सांस दें। अन्यथा लगातार हैंड्स-ओनली सीपीआर जारी रखें।',
        },
        ageVariants: {
          adult: {
            en: 'ADULT: Use 2 interlocked hands in the center of the chest. Press 5–6 cm deep at 100–120/min.',
            kn: 'ವಯಸ್ಕರು: 2 ಕೈಗಳನ್ನು ಜೋಡಿಸಿ ಎದೆಯ ಮಧ್ಯದಲ್ಲಿ 5–6 ಸೆಂ.ಮೀ ಆಳಕ್ಕೆ ನಿಮಿಷಕ್ಕೆ 100–120 ಬಾರಿ ಒತ್ತಿ.',
            hi: 'वयस्क: दोनों हाथ मिलाकर छाती के बीच 5–6 सेमी गहराई तक 100–120/मिनट की गति से दबाएं।',
          },
          child: {
            en: 'CHILD (1–12 yrs): Use the heel of 1 hand (or 2 hands for larger child) in the center of the chest, ~5 cm (1/3 depth). If trained, combine 30 compressions with 2 gentle breaths.',
            kn: 'ಮಗು (1–12 ವರ್ಷ): ಎದೆಯ ಮಧ್ಯದಲ್ಲಿ 1 ಕೈಯಿಂದ (ಅಥವಾ ದೊಡ್ಡ ಮಗುವಾದರೆ 2 ಕೈ) ಸುಮಾರು 5 ಸೆಂ.ಮೀ ಒತ್ತಿ. ತರಬೇತಿ ಇದ್ದರೆ 30 ಒತ್ತಡ + 2 ಮೃದು ಉಸಿರು ನೀಡಿ.',
            hi: 'बच्चा (1–12 वर्ष): छाती के बीच 1 हाथ (या बड़े बच्चे में 2 हाथ) से ~5 सेमी (एक-तिहाई गहराई) दबाएं। प्रशिक्षित होने पर 30 दबाव + 2 हल्की सांस दें।',
          },
          infant: {
            en: 'INFANT (<1 yr): Use 2 fingers (index and middle) in the center of the chest just below the nipple line, ~4 cm (1/3 depth). If trained, give 5 initial breaths then 30 compressions : 2 gentle puffs.',
            kn: 'ಶಿಶು (<1 ವರ್ಷ): ಎದೆಯ ಮಧ್ಯದಲ್ಲಿ 2 ಬೆರಳುಗಳಿಂದ ಸುಮಾರು 4 ಸೆಂ.ಮೀ ಆಳಕ್ಕೆ ಒತ್ತಿ. ತರಬೇತಿ ಇದ್ದರೆ 30 ಒತ್ತಡ + 2 ಮೃದು ಗಾಳಿ ಉಸಿರು ನೀಡಿ.',
            hi: 'शिशु (<1 वर्ष): छाती के ठीक बीच 2 उंगलियों से ~4 सेमी (एक-तिहाई गहराई) दबाएं। प्रशिक्षित होने पर 30 दबाव के साथ 2 हल्की फूंक वाली सांस दें।',
          },
        },
        waitForConfirmation: true,
      },
      {
        id: 'cpr_3',
        stepNumber: 3,
        title: {
          en: 'Use an AED if Available & Continue Until Help Takes Over',
          kn: 'AED ಲಭ್ಯವಿದ್ದರೆ ಬಳಸಿ ಮತ್ತು ವೈದ್ಯಕೀಯ ತಂಡ ಬರುವವರೆಗೆ ಮುಂದುವರಿಸಿ',
          hi: 'उपलब्ध हो तो AED का उपयोग करें और मदद आने तक जारी रखें',
        },
        spokenInstruction: {
          en: 'If an AED arrives, turn it on immediately and follow its voice prompts while continuing compressions whenever instructed. Swap helpers every 2 minutes if someone else is present so you do not get tired.',
          kn: 'AED ಯಂತ್ರ ಬಂದರೆ ತಕ್ಷಣ ಆನ್ ಮಾಡಿ ಅದರ ಧ್ವನಿ ಸೂಚನೆ ಪಾಲಿಸಿ. ಬೇರೆ ಸಹಾಯಕರಿದ್ದರೆ ದಣಿವು ತಪ್ಪಿಸಲು ಪ್ರತಿ 2 ನಿಮಿಷಕ್ಕೊಮ್ಮೆ ಬದಲಾಯಿಸಿಕೊಳ್ಳಿ.',
          hi: 'यदि AED मशीन आ जाए, तो तुरंत चालू करें और उसके निर्देश मानें। थकान से बचने के लिए कोई अन्य व्यक्ति हो तो हर 2 मिनट में बारी बदलें।',
        },
        detailedExplanation: {
          en: 'High-quality uninterrupted compressions double or triple survival chances until professional defibrillation and advanced care arrive.',
          kn: 'ನಿರಂತರ ಮತ್ತು ಸರಿಯಾದ ಎದೆ ಒತ್ತಡವು ವ್ಯಕ್ತಿಯ ಬದುಕುಳಿಯುವ ಸಾಧ್ಯತೆಯನ್ನು ಹಲವು ಪಟ್ಟು ಹೆಚ್ಚಿಸುತ್ತದೆ.',
          hi: 'लगातार सही दबाव देने से विशेषज्ञ चिकित्सा मिलने तक व्यक्ति के बचने की संभावना कई गुना बढ़ जाती है।',
        },
        exactActions: {
          en: [
            'Do not stop compressions unless the AED tells you to stand clear, the person starts breathing normally, or paramedics take over.',
            'Switch compressors every 2 minutes if another person is available.',
          ],
          kn: [
            'AED ದೂರ ಸರಿಯಲು ಹೇಳುವವರೆಗೆ, ವ್ಯಕ್ತಿ ಸಾಮಾನ್ಯ ಉಸಿರಾಟ ಆರಂಭಿಸುವವರೆಗೆ ಅಥವಾ ಆಂಬ್ಯುಲೆನ್ಸ್ ತಂಡ ಜವಾಬ್ದಾರಿ ವಹಿಸುವವರೆಗೆ ನಿಲ್ಲಿಸಬೇಡಿ.',
            'ಸಾಧ್ಯವಾದರೆ ಪ್ರತಿ 2 ನಿಮಿಷಕ್ಕೊಮ್ಮೆ ಇನ್ನೊಬ್ಬರು ಎದೆ ಒತ್ತಡ ಮುಂದುವರಿಸಿ.',
          ],
          hi: [
            'जब तक AED दूर हटने को न कहे, व्यक्ति सामान्य सांस न लेने लगे या मेडिकल टीम न आ जाए, दबाव न रोकें।',
            'यदि दूसरा व्यक्ति मौजूद हो तो हर 2 मिनट में बारी बदलें।',
          ],
        },
        precautions: {
          en: 'If the person starts breathing normally on their own, stop CPR and place them in the recovery position while monitoring.',
          kn: 'ವ್ಯಕ್ತಿ ತಾನಾಗಿಯೇ ಸಾಮಾನ್ಯ ಉಸಿರಾಟ ಆರಂಭಿಸಿದರೆ CPR ನಿಲ್ಲಿಸಿ ಪಾರ್ಶ್ವ ಸ್ಥಿತಿಯಲ್ಲಿ (Recovery position) ಮಲಗಿಸಿ ಗಮನಿಸಿ.',
          hi: 'यदि व्यक्ति अपने आप सामान्य सांस लेने लगे, तो सीपीआर रोककर करवट (रिकवरी पोजीशन) में लिटाएं और निगरानी रखें।',
        },
      },
    ],
    sources: [
      'AHA / ILCOR / Indian Resuscitation Council Basic Life Support Guidelines',
      'IFRC / Red Cross First Aid — Cardiac Arrest & CPR',
      'NHS — How to do CPR',
    ],
    defaultReviewStatus: 'requires_clinical_review',
    lastReviewedDate: '2026-11-28',
    keywords: {
      en: [
        'cardiac arrest',
        'heart stopped',
        'heart is not beating',
        'suddenly collapsed',
        'collapsed',
        'suddenly fell down',
        'not responding',
        'not breathing',
        'not breathing normally',
        'no normal breathing',
        'unconscious and not breathing',
        'cpr',
        'no pulse',
        'unresponsive',
      ],
      kn: ['ಕುಸಿದು ಬಿದ್ದಿದ್ದಾರೆ', 'ಉಸಿರಾಡುತ್ತಿಲ್ಲ', 'ಹೃದಯ', 'ಪ್ರಜ್ಞೆ ಇಲ್ಲ', 'cpr', 'usiraduttilla', 'heart'],
      hi: ['गिर गया', 'सांस नहीं चल रही', 'दिल', 'सीपीआर', 'बेहोश और सांस नहीं', 'cpr', 'sans nahi'],
    },
  },
];
