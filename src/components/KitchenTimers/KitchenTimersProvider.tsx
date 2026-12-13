import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  KitchenTimersContext,
  formatCountdown,
  isTimerDone,
  type KitchenTimer,
  type KitchenTimersApi,
  type StartTimerInput,
} from './kitchen-timers-context';
import { hasAlarmAudio, scheduleAlarm, unlockAlarmAudio } from './kitchen-timer-alarm';
import KitchenTimerDock from './KitchenTimerDock';

const storageKey = 'kitchenTimers';
// Finished timers nobody dismissed get dropped after this long
const staleAfterMs = 6 * 60 * 60 * 1000;

function loadTimers(): KitchenTimer[] {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]') as KitchenTimer[];
    const now = Date.now();
    return Array.isArray(saved)
      ? saved.filter(timer => timer.status === 'paused' || now - timer.endsAt < staleAfterMs)
      : [];
  } catch {
    return [];
  }
}

type ScheduledAlarm = { endsAt: number; audible: boolean; cancel: () => void };

export default function KitchenTimersProvider({ children }: { children: ReactNode }) {
  const [timers, setTimers] = useState<KitchenTimer[]>(loadTimers);
  const [now, setNow] = useState(() => Date.now());
  // Bumped once audio gets unlocked, so alarms set up silently can be redone with sound
  const [audioEpoch, setAudioEpoch] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  const update = useCallback((id: string, change: (timer: KitchenTimer, at: number) => KitchenTimer) => {
    const at = Date.now();
    setNow(at);
    setTimers(prev => prev.map(timer => (timer.id === id ? change(timer, at) : timer)));
  }, []);

  const api = useMemo<KitchenTimersApi>(() => ({
    timers,
    now,
    start: (input: StartTimerInput) => {
      unlockAlarmAudio();
      setAudioEpoch(epoch => epoch + 1);
      const at = Date.now();
      setNow(at);
      const timer: KitchenTimer = {
        ...input,
        extraMs: input.extraMs ?? 0,
        runMs: input.durationMs,
        status: 'running',
        endsAt: at + input.durationMs,
        remainingMs: input.durationMs,
      };
      setTimers(prev => [...prev.filter(t => t.id !== input.id), timer]);
    },
    pause: id => update(id, (timer, at) => timer.status === 'running'
      ? { ...timer, status: 'paused', remainingMs: Math.max(0, timer.endsAt - at) }
      : timer),
    resume: id => {
      unlockAlarmAudio();
      update(id, (timer, at) => timer.status === 'paused'
        ? { ...timer, status: 'running', endsAt: at + timer.remainingMs }
        : timer);
    },
    restart: id => {
      unlockAlarmAudio();
      update(id, (timer, at) => ({
        ...timer,
        status: 'running',
        runMs: timer.durationMs,
        endsAt: at + timer.durationMs,
        remainingMs: timer.durationMs,
      }));
    },
    addTime: (id, ms) => update(id, (timer, at) => {
      if (timer.status === 'paused') {
        return { ...timer, runMs: timer.runMs + ms, remainingMs: timer.remainingMs + ms };
      }
      // Once it's gone off, the range leeway has been spent
      return isTimerDone(timer, at)
        ? { ...timer, runMs: ms, endsAt: at + ms, extraMs: 0 }
        : { ...timer, runMs: timer.runMs + ms, endsAt: timer.endsAt + ms };
    }),
    remove: id => setTimers(prev => prev.filter(timer => timer.id !== id)),
  }), [timers, now, update]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(timers));
    } catch {
      // Storage blocked: timers still work, they just won't survive a reload
    }
  }, [timers]);

  const hasRunning = timers.some(timer => timer.status === 'running');

  // Ticks only drive the display; the timestamps are the source of truth
  useEffect(() => {
    if (!hasRunning) return;
    const interval = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(interval);
  }, [hasRunning]);

  // Restored timers can't make sound until the page gets a tap or key press
  const hasTimers = timers.length > 0;
  useEffect(() => {
    if (!hasTimers || hasAlarmAudio()) return;
    const unlock = () => {
      unlockAlarmAudio();
      setAudioEpoch(epoch => epoch + 1);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [hasTimers, audioEpoch]);

  // Keep one alarm scheduled per running timer, matching its current end time
  const alarms = useRef(new Map<string, ScheduledAlarm>());
  useEffect(() => {
    const scheduled = alarms.current;
    const running = new Map(timers
      .filter(timer => timer.status === 'running')
      .map(timer => [timer.id, timer]));
    for (const [id, alarm] of scheduled) {
      const timer = running.get(id);
      if (!timer || timer.endsAt !== alarm.endsAt || !alarm.audible) {
        alarm.cancel();
        scheduled.delete(id);
      }
    }
    for (const timer of running.values()) {
      if (!scheduled.has(timer.id)) {
        const cancel = scheduleAlarm(timer.endsAt);
        scheduled.set(timer.id, { endsAt: timer.endsAt, audible: hasAlarmAudio(), cancel });
      }
    }
  }, [timers, audioEpoch]);
  useEffect(() => {
    const scheduled = alarms.current;
    return () => {
      scheduled.forEach(alarm => alarm.cancel());
      scheduled.clear();
    };
  }, []);

  // Buzz and announce each timer once as it finishes (not again for ones already done at page load)
  const timerKey = (timer: KitchenTimer) => `${timer.id}@${timer.endsAt}`;
  const announced = useRef<Set<string> | null>(null);
  announced.current ??= new Set(timers.filter(timer => isTimerDone(timer, now)).map(timerKey));
  useEffect(() => {
    const seen = announced.current!;
    for (const timer of timers) {
      const key = timerKey(timer);
      if (isTimerDone(timer, now) && !seen.has(key)) {
        seen.add(key);
        if (navigator.userActivation?.hasBeenActive ?? true) {
          navigator.vibrate?.([400, 150, 400, 150, 400]);
        }
        setAnnouncement(`Timer done: ${timer.label}`);
      }
    }
  }, [timers, now]);

  // Keep the screen awake while anything is counting down or ringing
  useEffect(() => {
    if (!hasRunning || !('wakeLock' in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let cancelled = false;
    const acquire = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const newLock = await navigator.wakeLock.request('screen');
        if (cancelled) {
          void newLock.release();
        } else {
          lock = newLock;
        }
      } catch {
        // Denied (low battery, unsupported context): carry on without it
      }
    };
    void acquire();
    // The browser drops the lock whenever the tab is hidden
    document.addEventListener('visibilitychange', acquire);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', acquire);
      void lock?.release();
    };
  }, [hasRunning]);

  // Show the next timer in the tab title, for when the recipe is in a background tab
  const baseTitle = useRef(document.title);
  useEffect(() => {
    const running = timers.filter(timer => timer.status === 'running');
    if (running.some(timer => isTimerDone(timer, now))) {
      document.title = `🔔 Timer done! · ${baseTitle.current}`;
    } else if (running.length) {
      const soonest = Math.min(...running.map(timer => timer.endsAt));
      document.title = `⏱ ${formatCountdown(soonest - now)} · ${baseTitle.current}`;
    } else {
      document.title = baseTitle.current;
    }
  }, [timers, now]);

  return (
    <KitchenTimersContext.Provider value={api}>
      {children}
      <KitchenTimerDock />
      <span className="kitchen-timers-announcer" role="status" aria-live="assertive">{announcement}</span>
    </KitchenTimersContext.Provider>
  );
}
