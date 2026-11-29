export type VoiceCommandType =
  | 'repeat'
  | 'explain_again'
  | 'speak_slower'
  | 'next_step'
  | 'previous_step'
  | 'need_help'
  | 'call_ambulance'
  | 'find_hospital'
  | 'change_language'
  | 'switch_en'
  | 'switch_kn'
  | 'switch_hi'
  | 'stop_speaking'
  | 'answer_yes'
  | 'answer_no'
  | 'answer_adult'
  | 'answer_child'
  | 'answer_infant'
  | 'none';

export function parseVoiceCommand(transcript: string): VoiceCommandType {
  const t = transcript.trim().toLowerCase().replace(/[।.,!?]+$/g, '').trim();
  if (!t) return 'none';

  const wordCount = t.split(/\s+/).length;

  // Stop speaking
  if (
    /^(stop|stop speaking|be quiet|quiet|mute|ನಿಲ್ಲಿಸಿ|ಮಾತು ನಿಲ್ಲಿಸಿ|बंद करो|बोलना बंद करो|चुप)$/.test(t) ||
    /\b(stop speaking|stop voice)\b/.test(t) ||
    /(ಮಾತು ನಿಲ್ಲಿಸಿ|बोलना बंद)/.test(t)
  ) {
    return 'stop_speaking';
  }

  // Explicit language switching (supports English, Kannada script, Devanagari, and Kanglish/Hinglish)
  if (
    wordCount <= 6 &&
    (/\b(switch to kannada|speak in kannada|speak kannada|kannada|kannada dalli|kannada bhasha)\b/.test(t) ||
      /(ಕನ್ನಡ|ಕನ್ನಡದಲ್ಲಿ|ಕನ್ನಡ ಭಾಷೆ)/.test(t))
  ) {
    return 'switch_kn';
  }
  if (
    wordCount <= 6 &&
    (/\b(switch to hindi|speak in hindi|speak hindi|hindi|hindi mein)\b/.test(t) ||
      /(हिन्दी|हिंदी|हिंदी में|हिन्दी में)/.test(t))
  ) {
    return 'switch_hi';
  }
  if (
    wordCount <= 6 &&
    (/\b(switch to english|speak in english|speak english|english)\b/.test(t) ||
      /(ಇಂಗ್ಲಿಷ್|अंग्रेजी)/.test(t))
  ) {
    return 'switch_en';
  }

  // Call ambulance / 112 / 108
  if (
    /\b(call ambulance|call 108|call 112|dial 112|dial 108|ambulance)\b/.test(t) ||
    /(ಆಂಬ್ಯುಲೆನ್ಸ್|108 ಕರೆ|112 ಕರೆ|108ಕ್ಕೆ ಕರೆ|112ಕ್ಕೆ ಕರೆ|एम्बुलेंस|108 कॉल|112 कॉल)/.test(t)
  ) {
    return 'call_ambulance';
  }

  // Find hospital
  if (
    /\b(find hospital|nearest hospital|nearby hospital|hospital)\b/.test(t) ||
    /(ಆಸ್ಪತ್ರೆ|ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆ|अस्पताल|नजदीकी अस्पताल)/.test(t)
  ) {
    return 'find_hospital';
  }

  // Change language
  if (
    /\b(change language|switch language|language)\b/.test(t) ||
    /(ಭಾಷೆ ಬದಲಿಸಿ|ಭಾಷೆ|भाषा बदलें|भाषा)/.test(t)
  ) {
    return 'change_language';
  }

  // Speak slower
  if (
    /\b(speak more slowly|speak slower|slower|slow down)\b/.test(t) ||
    /(ನಿಧಾನವಾಗಿ|ನಿಧಾನ|धीरे बोलो|धीरे बोलें|धीरे)/.test(t)
  ) {
    return 'speak_slower';
  }

  // Explain again
  if (
    /\b(explain again|explain more|why|details)\b/.test(t) ||
    /(ವಿವರಿಸಿ|ಮತ್ತೆ ವಿವರಿಸಿ|फिर समझाओ|विस्तार)/.test(t)
  ) {
    return 'explain_again';
  }

  // Repeat
  if (
    /^(repeat|again|say again|pardon|ಮತ್ತೆ ಹೇಳಿ|ಪುನಃ ಹೇಳಿ|दोहराएं|दोहराओ|फिर से बोलो)$/.test(t) ||
    /\b(repeat that|say that again)\b/.test(t) ||
    /(ಮತ್ತೆ ಹೇಳಿ|ಪುನಃ ಹೇಳಿ|फिर से बोलिए|फिर से बोलो)/.test(t)
  ) {
    return 'repeat';
  }

  // Next step
  if (
    /^(next|next step|continue|proceed|done|okay next|ಮುಂದೆ|ಮುಂದಿನ ಹಂತ|अगला|अगला कदम|आगे)$/.test(t) ||
    /\b(next step|move on)\b/.test(t) ||
    /(ಮುಂದಿನ ಹಂತ|ಮುಂದೆ ಹೋಗಿ|अगला कदम)/.test(t)
  ) {
    return 'next_step';
  }

  // Previous step
  if (
    /^(previous|previous step|back|go back|ಹಿಂದೆ|ಹಿಂದಿನ ಹಂತ|पिछला|पिछला कदम|पीछे)$/.test(t) ||
    /\b(previous step|go back)\b/.test(t) ||
    /(ಹಿಂದಿನ ಹಂತ|ಹಿಂದೆ ಹೋಗಿ|पिछला कदम)/.test(t)
  ) {
    return 'previous_step';
  }

  // Need help
  if (/^(i need help|help me|ಸಹಾಯ ಬೇಕು|ನನಗೆ ಸಹಾಯ ಬೇಕು|मुझे मदद चाहिए)$/.test(t)) {
    return 'need_help';
  }

  // Short triage answers (only match if short utterance)
  if (wordCount <= 4) {
    if (/^(yes|yeah|yep|yup|correct|they are|conscious|breathing|haudu|haan|ಹೌದು|ಸರಿ|हाँ|जी हाँ|हां)$/.test(t)) {
      return 'answer_yes';
    }
    if (/^(no|nope|not|unconscious|not breathing|illa|nahi|nahin|ಇಲ್ಲ|नहीं|नहि|ना)$/.test(t)) {
      return 'answer_no';
    }
    if (/^(infant|baby|shishu|ಶಿಶು|शिशु)$/.test(t)) {
      return 'answer_infant';
    }
    if (/^(child|kid|magu|baccha|ಮಗು|बच्चा)$/.test(t)) {
      return 'answer_child';
    }
    if (/^(adult|ವಯಸ್ಕ|वयस्क)$/.test(t)) {
      return 'answer_adult';
    }
  }

  return 'none';
}
