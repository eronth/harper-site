import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faCarSide, faCrosshairs, faMinus, faPlus, faSackDollar, faStar, faTriangleExclamation, faWrench,
} from '@fortawesome/free-solid-svg-icons';
import { lineKindNames, ownerNames, type LineKind, type Owner } from '../../../../types/gaslands-types';
import type { Origin } from '../garage/garage-context';
import { parseDescriptors } from '../lib/gaslands-storage';

const kindIcons: Record<LineKind, IconDefinition> = {
  weapon: faCrosshairs,
  upgrade: faWrench,
  perk: faStar,
  special: faCarSide,
  sponsor: faSackDollar,
};

export function KindIcon({ kind, title = lineKindNames[kind] }: { kind: LineKind; title?: string }) {
  return (
    <span className={`gl-kind gl-kind-${kind}`} title={title}>
      <FontAwesomeIcon icon={kindIcons[kind]} fixedWidth />
    </span>
  );
}

export function OwnerBadge({ owner, short }: { owner: Owner; short?: boolean }) {
  return (
    <span className={`gl-owner gl-owner-${owner}`} title={`${ownerNames[owner]}'s`}>
      {short ? ownerNames[owner][0] : ownerNames[owner]}
    </span>
  );
}

const originLabels: Record<Origin, string> = {
  builtin: 'Rulebook',
  homebrew: 'Homebrew',
  shared: 'Shared',
  modified: 'Edited here',
  local: 'This device',
};

const originHelp: Record<Origin, string> = {
  builtin: 'Built into the builder',
  homebrew: 'Built into the builder, but not from the rulebook',
  shared: 'From the shared garage file in the project',
  modified: 'A shared entry with changes saved only on this device',
  local: 'Saved only on this device. Export it to get it into the shared garage.',
};

export function OriginBadge({ origin }: { origin: Origin }) {
  return <span className={`gl-origin gl-origin-${origin}`} title={originHelp[origin]}>{originLabels[origin]}</span>;
}

/** soft is for things that are allowed but worth knowing. */
export function Warnings({ warnings, soft }: { warnings: string[]; soft?: boolean }) {
  if (!warnings.length) return null;
  return (
    <ul className={`gl-warnings ${soft ? 'gl-warnings-soft' : ''}`}>
      {warnings.map(w => (
        <li key={w}><FontAwesomeIcon icon={faTriangleExclamation} /> {w}</li>
      ))}
    </ul>
  );
}

/** A dismissable notice, e.g. why a vehicle couldn't join a team. */
export function ProblemToast({ problem, onDismiss }: { problem: string | null; onDismiss: () => void }) {
  if (!problem) return null;
  return (
    <div className="gl-toast" role="alert">
      <FontAwesomeIcon icon={faTriangleExclamation} /> {problem}
      <button type="button" className="gl-btn gl-btn-small" onClick={onDismiss}>OK</button>
    </div>
  );
}

interface StepperProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  /** Shown after the value, e.g. "/ 12". */
  suffix?: string;
  className?: string;
}

/** Big −/+ buttons sized for thumbs, for play mode. */
export function Stepper({ label, value, onChange, min = 0, max = Infinity, suffix, className }: StepperProps) {
  return (
    <div className={`gl-stepper ${className ?? ''}`}>
      <button type="button" aria-label={`${label} down`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
        <FontAwesomeIcon icon={faMinus} />
      </button>
      <div className="gl-stepper-value" aria-live="polite">
        <span className="gl-stepper-label">{label}</span>
        <span className="gl-stepper-number">{value}{suffix && <small> {suffix}</small>}</span>
      </div>
      <button type="button" aria-label={`${label} up`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
        <FontAwesomeIcon icon={faPlus} />
      </button>
    </div>
  );
}

/** Comma-separated text input for a list. Keeps the text as typed, so a trailing comma or space isn't eaten. */
export function DescriptorInput({ value, placeholder, onChange }: {
  value?: string[]; placeholder?: string; onChange: (v: string[] | undefined) => void;
}) {
  const [text, setText] = useState(() => (value ?? []).join(', '));
  return (
    <input
      value={text}
      placeholder={placeholder}
      onChange={e => {
        setText(e.target.value);
        const parsed = parseDescriptors(e.target.value);
        onChange(parsed.length ? parsed : undefined);
      }}
    />
  );
}

/** Number input that has to be filled in. Can be blank mid-edit, or a minus sign would turn into 0 before its digits are typed. */
export function RequiredNumber({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [blank, setBlank] = useState(false);
  return (
    <input
      type="number"
      inputMode="numeric"
      required
      value={blank ? '' : value}
      onChange={e => {
        setBlank(e.target.value === '');
        onChange(Number(e.target.value));
      }}
    />
  );
}

/** Number input that stays empty (and reports undefined) when cleared, so a catalog default shows through. */
export function OptionalNumber({ value, placeholder, onChange, label }: {
  value?: number; placeholder?: number | string; onChange: (v: number | undefined) => void; label: string;
}) {
  return (
    <input
      type="number"
      inputMode="numeric"
      aria-label={label}
      value={value ?? ''}
      placeholder={placeholder === undefined ? '' : String(placeholder)}
      onChange={e => onChange(e.target.value === '' ? undefined : Number(e.target.value))}
    />
  );
}
