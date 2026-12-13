import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faCheck, faPause, faPlay, faPlus, faRotateRight, faXmark } from '@fortawesome/free-solid-svg-icons';
import {
  formatCountdown,
  formatDurationShort,
  isTimerDone,
  remainingMs,
  useKitchenTimers,
  type KitchenTimer,
} from './kitchen-timers-context';
import './KitchenTimers.css';

const oneMinute = 60 * 1000;

function TimerRow({ timer }: { timer: KitchenTimer }) {
  const { now, pause, resume, restart, addTime, remove } = useKitchenTimers();
  const done = isTimerDone(timer, now);
  const left = remainingMs(timer, now);
  const progress = done ? 100 : Math.min(100, Math.max(0, (1 - left / timer.runMs) * 100));
  // A range ('12 to 15 min') goes off at the low end; offer the rest as the snooze
  const snoozeMs = timer.extraMs || oneMinute;

  return (
    <li className={`kitchen-timer ${done ? 'done' : ''} ${timer.status === 'paused' ? 'paused' : ''}`}>
      <span className="kitchen-timer-fill" style={{ width: `${progress}%` }} aria-hidden="true" />
      <div className="kitchen-timer-info">
        {timer.href
          ? <Link className="kitchen-timer-title" to={timer.href}>{timer.title}</Link>
          : <span className="kitchen-timer-title">{timer.title}</span>}
        <span className="kitchen-timer-label" title={timer.label}>
          {done && timer.extraMs
            ? `Check it! Up to ${formatDurationShort(timer.extraMs)} more`
            : timer.label}
        </span>
      </div>
      <span className="kitchen-timer-time" role="timer">
        {done
          ? <><FontAwesomeIcon icon={faBell} /> Done</>
          : formatCountdown(left)}
      </span>
      <div className="kitchen-timer-controls">
        {done ? (
          <button type="button" onClick={() => addTime(timer.id, snoozeMs)}
            aria-label={`Add ${formatDurationShort(snoozeMs)}`} title={`Add ${formatDurationShort(snoozeMs)}`}>
            <FontAwesomeIcon icon={faPlus} />
            <span className="kitchen-timer-snooze">{formatDurationShort(snoozeMs)}</span>
          </button>
        ) : timer.status === 'running' ? (
          <button type="button" onClick={() => pause(timer.id)} aria-label="Pause" title="Pause">
            <FontAwesomeIcon icon={faPause} />
          </button>
        ) : (
          <button type="button" onClick={() => resume(timer.id)} aria-label="Resume" title="Resume">
            <FontAwesomeIcon icon={faPlay} />
          </button>
        )}
        <button type="button" onClick={() => restart(timer.id)}
          aria-label={`Restart at ${formatDurationShort(timer.durationMs)}`} title="Restart">
          <FontAwesomeIcon icon={faRotateRight} />
        </button>
        <button type="button" onClick={() => remove(timer.id)}
          aria-label={done ? 'Dismiss' : 'Cancel'} title={done ? 'Dismiss' : 'Cancel'}>
          <FontAwesomeIcon icon={done ? faCheck : faXmark} />
        </button>
      </div>
    </li>
  );
}

// Pinned to the bottom of the screen so the recipe stays readable above it
export default function KitchenTimerDock() {
  const { timers } = useKitchenTimers();
  const dockRef = useRef<HTMLElement>(null);

  // Publish the dock's height so the page can leave room to scroll past it
  const hasTimers = timers.length > 0;
  useLayoutEffect(() => {
    const dock = dockRef.current;
    const root = document.documentElement;
    if (!dock) {
      root.style.removeProperty('--kitchen-timers-height');
      return;
    }
    const observer = new ResizeObserver(() => {
      root.style.setProperty('--kitchen-timers-height', `${dock.offsetHeight}px`);
    });
    observer.observe(dock);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--kitchen-timers-height');
    };
  }, [hasTimers]);

  if (!hasTimers) return null;

  return (
    <aside className="kitchen-timers" aria-label="Timers" ref={dockRef}>
      <ul>
        {timers.map(timer => <TimerRow key={timer.id} timer={timer} />)}
      </ul>
    </aside>
  );
}
