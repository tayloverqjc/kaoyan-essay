import { stripBold } from './textParser';

let preferredVoice: SpeechSynthesisVoice | null = null;

function pickBestEnglishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const priority = [
    (v: SpeechSynthesisVoice) => /en-GB/i.test(v.lang) && /Natural|Google|Daniel|Libby|Sonia/i.test(v.name),
    (v: SpeechSynthesisVoice) => /en-US/i.test(v.lang) && /Natural|Google|Aria|Guy|Samantha/i.test(v.name),
    (v: SpeechSynthesisVoice) => /^en-(GB|US)/i.test(v.lang),
    (v: SpeechSynthesisVoice) => /^en/i.test(v.lang),
  ];

  for (const matcher of priority) {
    const found = voices.find(matcher);
    if (found) return found;
  }
  return voices[0] || null;
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
}

export function speakText(
  textWithBold: string,
  options?: {
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): void {
  if (!isSpeechSupported()) {
    options?.onError?.();
    return;
  }

  stopSpeaking();
  const clean = stripBold(textWithBold).replace(/\s+/g, ' ').trim();
  if (!clean) {
    options?.onEnd?.();
    return;
  }

  if (!preferredVoice) {
    preferredVoice = pickBestEnglishVoice();
  }

  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = preferredVoice?.lang || 'en-GB';
  if (preferredVoice) utter.voice = preferredVoice;
  utter.rate = options?.rate ?? 0.95;
  utter.pitch = 1.0;

  utter.onstart = () => options?.onStart?.();
  utter.onend = () => options?.onEnd?.();
  utter.onerror = () => options?.onError?.();

  window.speechSynthesis.speak(utter);
}
