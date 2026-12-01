let audioCtx = null;
let ambienceNodes = null;
const recentEventTimestamps = new Map();
const recentTypeTimestamps = new Map();
const DEFAULT_EVENT_DEDUPE_MS = 4000;
const DEFAULT_TYPE_COOLDOWN_MS = 80;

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

export function stopFocusAmbience() {
  if (!ambienceNodes) return;
  try {
    ambienceNodes.oscA?.stop?.();
  } catch {
    // Already stopped
  }
  try {
    ambienceNodes.oscB?.stop?.();
  } catch {
    // Already stopped
  }
  try {
    ambienceNodes.masterGain?.disconnect?.();
  } catch {
    // Already disconnected
  }
  ambienceNodes = null;
}

export function resetSoundEngineForTesting() {
  stopFocusAmbience();
  audioCtx = null;
  recentEventTimestamps.clear();
  recentTypeTimestamps.clear();
}

export function setFocusAmbience(enabled = false) {
  // Background audio/ambience is disabled globally to guarantee silence during normal browsing.
  void enabled;
  stopFocusAmbience();
}

export function playSoundEffect(type = 'correct', enabled = false, options = {}) {
  if (enabled !== true) return false;

  const {
    eventKey = null,
    dedupeWindowMs = DEFAULT_EVENT_DEDUPE_MS,
    cooldownMs = DEFAULT_TYPE_COOLDOWN_MS,
  } = options || {};

  const nowMs = Date.now();
  if (eventKey) {
    const prevEventTs = recentEventTimestamps.get(eventKey);
    if (prevEventTs != null && nowMs - prevEventTs < dedupeWindowMs) {
      return false;
    }
    if (recentEventTimestamps.size > 100) {
      for (const [key, ts] of recentEventTimestamps.entries()) {
        if (nowMs - ts >= Math.max(DEFAULT_EVENT_DEDUPE_MS, dedupeWindowMs)) {
          recentEventTimestamps.delete(key);
        }
      }
    }
    recentEventTimestamps.set(eventKey, nowMs);
  } else {
    const prevTypeTs = recentTypeTimestamps.get(type);
    if (prevTypeTs != null && nowMs - prevTypeTs < cooldownMs) {
      return false;
    }
    recentTypeTimestamps.set(type, nowMs);
  }

  try {
    const ctx = getAudioContext();
    if (!ctx) return false;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'coin') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.setValueAtTime(1174.66, now + 0.07);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    } else if (type === 'badge') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(659.25, now);
      osc.frequency.setValueAtTime(783.99, now + 0.08);
      osc.frequency.setValueAtTime(1046.5, now + 0.16);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'levelup') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      osc.frequency.setValueAtTime(1046.5, now + 0.27);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.46);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.linearRampToValueAtTime(260, now + 0.15);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.2);
    }
    return true;
  } catch {
    // Ignore autoplay browser restrictions
    return false;
  }
}
