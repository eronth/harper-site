// Alarms are scheduled ahead of time on the audio clock, so they still go off
// on time when the browser throttles timers in a background tab.

let audioContext: AudioContext | null = null;

// Browsers only allow audio after a user gesture, so call this from one
export function unlockAlarmAudio() {
  try {
    audioContext ??= new AudioContext();
    if (audioContext.state === 'suspended') {
      void audioContext.resume();
    }
  } catch {
    // No Web Audio: timers still count down and flash, just silently
  }
}

export function hasAlarmAudio(): boolean {
  return audioContext !== null;
}

const ringSeconds = 60;
const burstEverySeconds = 2;
const beepsPerBurst = 3;
const beepSpacing = 0.22;
const beepLength = 0.14;
const volume = 0.18;

// Rings for up to a minute after `atMs`; returns a function that silences it
export function scheduleAlarm(atMs: number): () => void {
  if (!audioContext) {
    return () => {};
  }
  const ctx = audioContext;
  const lateBy = Math.max(0, (Date.now() - atMs) / 1000);
  const ringFor = ringSeconds - lateBy;
  if (ringFor <= 0) {
    return () => {};
  }
  const startAt = ctx.currentTime + Math.max(0, (atMs - Date.now()) / 1000);

  const gain = ctx.createGain();
  gain.gain.value = 0;
  gain.connect(ctx.destination);
  const oscillator = ctx.createOscillator();
  oscillator.type = 'square';
  oscillator.frequency.value = 880;
  oscillator.connect(gain);

  for (let burst = 0; burst * burstEverySeconds < ringFor; burst++) {
    for (let beep = 0; beep < beepsPerBurst; beep++) {
      const t = startAt + burst * burstEverySeconds + beep * beepSpacing;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(volume, t + 0.01);
      gain.gain.setValueAtTime(volume, t + beepLength - 0.02);
      gain.gain.linearRampToValueAtTime(0, t + beepLength);
    }
  }
  oscillator.start(startAt);
  oscillator.stop(startAt + ringFor);

  return () => {
    try {
      oscillator.stop();
    } catch {
      // Already stopped
    }
    oscillator.disconnect();
    gain.disconnect();
  };
}
