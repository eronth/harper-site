import { createContext, useContext } from 'react';

export type KitchenTimer = {
  id: string; // Stable per source, so tapping the same recipe time finds its timer
  title: string; // e.g. the recipe name
  label: string; // e.g. the step sentence the time came from
  href?: string; // Where to go to read the step again
  durationMs: number; // What restart resets to
  runMs: number; // Length of the current countdown, including added time; drives the progress bar
  extraMs: number; // For ranges ('12 to 15 min'), the leeway left after it first goes off
  status: 'running' | 'paused';
  endsAt: number; // Meaningful while running; kept as a timestamp so sleeping tabs stay accurate
  remainingMs: number; // Meaningful while paused
};

export type StartTimerInput = {
  id: string;
  title: string;
  label: string;
  href?: string;
  durationMs: number;
  extraMs?: number;
};

export type KitchenTimersApi = {
  timers: KitchenTimer[];
  now: number;
  start: (input: StartTimerInput) => void;
  pause: (id: string) => void;
  resume: (id: string) => void;
  restart: (id: string) => void;
  addTime: (id: string, ms: number) => void;
  remove: (id: string) => void;
};

export const KitchenTimersContext = createContext<KitchenTimersApi | null>(null);

export function useKitchenTimers(): KitchenTimersApi {
  const api = useContext(KitchenTimersContext);
  if (!api) {
    throw new Error('useKitchenTimers must be used inside KitchenTimersProvider');
  }
  return api;
}

export function remainingMs(timer: KitchenTimer, now: number): number {
  return timer.status === 'running' ? timer.endsAt - now : timer.remainingMs;
}

export function isTimerDone(timer: KitchenTimer, now: number): boolean {
  return timer.status === 'running' && timer.endsAt <= now;
}

// '4:05', '1:02:30'
export function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const ss = String(seconds).padStart(2, '0');
  return hours
    ? `${hours}:${String(minutes).padStart(2, '0')}:${ss}`
    : `${minutes}:${ss}`;
}

// '3 min', '30 sec', '1 hr 30 min'
export function formatDurationShort(ms: number): string {
  const totalSeconds = Math.round(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const parts: string[] = [];
  if (hours) parts.push(`${hours} hr`);
  if (minutes) parts.push(`${minutes} min`);
  if (seconds || !parts.length) parts.push(`${seconds} sec`);
  return parts.join(' ');
}
