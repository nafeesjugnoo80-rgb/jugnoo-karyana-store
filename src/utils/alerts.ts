import type { Language } from '../types';

/**
 * Plays a loud, clear two-tone notification chime using Web Audio API
 * followed by a spoken SpeechSynthesis alert ("Naya order aaya hai" / "New order received").
 */
export function playNewOrderVoiceAlert(lang: Language = 'en', orderId?: string): void {
  // 1. Loud dual-bell chime via Web Audio API
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const notes = [
        { freq: 784, start: 0, dur: 0.22 },
        { freq: 1046.5, start: 0.22, dur: 0.28 },
        { freq: 1318.5, start: 0.5, dur: 0.35 },
      ];
      notes.forEach(({ freq, start, dur }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(0.001, now + start);
        gain.gain.linearRampToValueAtTime(0.28, now + start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.04);
      });
    }
  } catch {
    // Web Audio may be blocked before first user gesture
  }

  // 2. Spoken announcement via SpeechSynthesis
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const message =
        lang === 'en'
          ? `New order received at Jugnoo Karyana Store${orderId ? `, order ${orderId.replace('#', '')}` : ''}.`
          : `Naya order aaya hai! Jugnoo Karyana Store par naya order mosool hua hai.`;
      const utter = new SpeechSynthesisUtterance(message);
      utter.rate = 0.96;
      utter.pitch = 1.05;
      utter.volume = 1;
      utter.lang = lang === 'en' ? 'en-US' : 'en-IN';
      window.setTimeout(() => {
        try {
          window.speechSynthesis.speak(utter);
        } catch {
          // Ignore synthesis errors
        }
      }, 650);
    }
  } catch {
    // SpeechSynthesis unavailable
  }
}
