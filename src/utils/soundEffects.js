/**
 * Minimalist Smooth Acoustic Pop Sound Engine (Web Audio API)
 * -----------------------------------------------------------
 * Mendukung pengaturan Mute / Unmute yang tersimpan otomatis.
 */

let audioCtx = null;
let muted = false;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSoundMuted(nextMuted) {
  muted = Boolean(nextMuted);
}

export function isSoundMuted() {
  return muted;
}

export function playSoftPop(pitchMultiplier = 1) {
  if (muted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    const startFreq = 360 * pitchMultiplier;
    const endFreq = 610 * pitchMultiplier;

    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.046);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.068);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.072);
  } catch {
    // ignore autoplay blocks
  }
}

export function playSuccessChime() {
  if (muted) return;
  try {
    playSoftPop(0.95);
    setTimeout(() => {
      playSoftPop(1.28);
    }, 65);
  } catch {
    // ignore
  }
}
