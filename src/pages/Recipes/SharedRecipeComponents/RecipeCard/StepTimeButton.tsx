import type { MouseEvent } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faPause, faStopwatch } from '@fortawesome/free-solid-svg-icons';
import {
  formatCountdown,
  formatDurationShort,
  isTimerDone,
  remainingMs,
  useKitchenTimers,
  type StartTimerInput,
} from '../../../../components/KitchenTimers';

type Props = {
  text: string; // The time as written in the step, e.g. '12 to 15 minutes'
  timer: StartTimerInput;
};

// A time inside a recipe step that starts a timer when tapped, then shows its countdown
export default function StepTimeButton({ text, timer: input }: Props) {
  const { timers, now, start, pause, resume, remove } = useKitchenTimers();
  const timer = timers.find(t => t.id === input.id);
  const done = timer ? isTimerDone(timer, now) : false;

  // Sits inside the step's checkbox label, so keep taps from ticking the step off
  const onClick = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (!timer) {
      start(input);
    } else if (done) {
      remove(timer.id);
    } else if (timer.status === 'running') {
      pause(timer.id);
    } else {
      resume(timer.id);
    }
  };

  const action = !timer ? `Start a ${formatDurationShort(input.durationMs)} timer`
    : done ? 'Dismiss finished timer'
    : timer.status === 'running' ? 'Pause timer'
    : 'Resume timer';

  const state = !timer ? '' : done ? 'done' : timer.status;

  return (
    <button type="button" className={`step-time ${state}`} onClick={onClick}
      title={action} aria-label={`${text}: ${action}`}>
      <FontAwesomeIcon icon={faStopwatch} className="step-time-icon" />
      {text}
      {timer && (
        <span className="step-time-countdown">
          <FontAwesomeIcon icon={done ? faBell : faPause} className="step-time-status" aria-hidden="true" />
          <span>{done ? 'Done' : formatCountdown(remainingMs(timer, now))}</span>
        </span>
      )}
    </button>
  );
}
