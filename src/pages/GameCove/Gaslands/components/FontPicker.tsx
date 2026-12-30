import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { fontPreviewStyle, teamFonts } from '../lib/gaslands-style';

interface FontPickerProps {
  label: string;
  value?: string;
  onChange: (fontId: string) => void;
}

/** A dropdown with each font's name set in that font. Not a <select>: phones and macOS ignore fonts on its options. */
export default function FontPicker({ label, value, onChange }: FontPickerProps) {
  const id = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const selected = Math.max(0, teamFonts.findIndex(f => f.id === value));
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(selected);

  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const show = () => {
    setActive(selected);
    setOpen(true);
  };

  const pick = (index: number) => {
    setOpen(false);
    if (index !== selected) onChange(teamFonts[index].id);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const last = teamFonts.length - 1;
    if (!open) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; // Enter and Space already click the button
      show();
    } else if (e.key === 'ArrowDown') setActive(Math.min(last, active + 1));
    else if (e.key === 'ArrowUp') setActive(Math.max(0, active - 1));
    else if (e.key === 'Home') setActive(0);
    else if (e.key === 'End') setActive(last);
    else if (e.key === 'Enter' || e.key === ' ') pick(active);
    else if (e.key === 'Escape') setOpen(false);
    else return;
    e.preventDefault();
  };

  return (
    <div className="gl-font-picker gl-span-2">
      <span id={`${id}-label`}>{label}</span>
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={e => {
          e.currentTarget.focus(); // Safari doesn't focus clicked buttons, and closing relies on blur
          if (open) setOpen(false);
          else show();
        }}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
      >
        <span id={`${id}-value`} style={fontPreviewStyle(teamFonts[selected])}>{teamFonts[selected].name}</span>
        <FontAwesomeIcon icon={faChevronDown} />
      </button>
      {/* Preventing mousedown keeps focus on the button, so its blur doesn't close the list before the click lands */}
      <ul ref={listRef} id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} hidden={!open} onMouseDown={e => e.preventDefault()}>
        {teamFonts.map((f, i) => (
          <li
            key={f.id}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === selected}
            className={i === active ? 'active' : ''}
            style={fontPreviewStyle(f)}
            onMouseEnter={() => setActive(i)}
            onClick={() => pick(i)}
          >
            {f.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
