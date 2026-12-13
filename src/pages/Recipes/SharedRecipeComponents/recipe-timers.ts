// Finds cook times written into step text ('simmer for 5 minutes',
// 'bake 12 to 15 mins', '1.5-2 hours', '4+ hours') so they can become timers.

export type StepTime = {
  start: number; // index of the match within the step text
  end: number;
  text: string;
  lowMs: number; // when to check (the low end of a range)
  highMs: number; // when it's surely done; equals lowMs for a single time
};

const unicodeFractions: Record<string, number> = {
  '½': 1/2, '⅓': 1/3, '⅔': 2/3, '¼': 1/4, '¾': 3/4,
};
const wordNumbers: Record<string, number> = {
  a: 1, an: 1, another: 1, one: 1, two: 2, three: 3, four: 4, five: 5,
  six: 6, seven: 7, eight: 8, nine: 9, ten: 10, fifteen: 15, twenty: 20, thirty: 30,
};
const fractionChars = Object.keys(unicodeFractions).join('');
const number = `\\d+(?:\\.\\d+)?|\\d*[${fractionChars}]|\\b(?:${Object.keys(wordNumbers).join('|')})\\b`;
const unit = `sec(?:ond)?s?|min(?:ute)?s?|h(?:ou)?rs?`;
// '5 min', '12 to 15 minutes', '4+ hours', '5-ish mins', '1-2 more mins', 'another minute'.
// The \b at the end keeps 'minced' from counting.
const timePattern = new RegExp(
  `(?<![\\d.])(${number})(?:\\s*(?:-|–|to)\\s*(${number}))?\\+?(?:-?ish)?(?:\\s+more)?\\s*(${unit})\\b`,
  'gi'
);

function parseNumber(text: string): number {
  const word = wordNumbers[text.toLowerCase()];
  if (word !== undefined) return word;
  const fraction = unicodeFractions[text.slice(-1)];
  if (fraction === undefined) return Number(text);
  const whole = text.slice(0, -1);
  return (whole ? Number(whole) : 0) + fraction;
}

function unitToMs(unitText: string): number {
  const u = unitText.toLowerCase();
  if (u.startsWith('h')) return 60 * 60 * 1000;
  if (u.startsWith('m')) return 60 * 1000;
  return 1000;
}

export function findStepTimes(text: string): StepTime[] {
  return Array.from(text.matchAll(timePattern), match => {
    const [whole, low, high, unitText] = match;
    const unitMs = unitToMs(unitText);
    const lowMs = Math.round(parseNumber(low) * unitMs);
    const highMs = high ? Math.round(parseNumber(high) * unitMs) : lowMs;
    const start = match.index ?? 0;
    // 'a second' is almost always 'a second time' or 'a second batch', not a duration
    const ordinal = unitMs === 1000 && !high && /^(a|an|another)$/i.test(low);
    return { start, end: start + whole.length, text: whole, lowMs: ordinal ? 0 : lowMs, highMs: Math.max(lowMs, highMs) };
  }).filter(time => time.lowMs > 0);
}

// The sentence holding a time, used as the timer's label: 'Simmer on low for 5 minutes.'
export function sentenceAround(text: string, start: number, end: number): string {
  const boundary = /[.!?](?=\s)/g;
  let sentenceStart = 0;
  let sentenceEnd = text.length;
  for (const match of text.matchAll(boundary)) {
    const index = match.index ?? 0;
    if (index < start) {
      sentenceStart = index + 1;
    } else if (index >= end) {
      sentenceEnd = index + 1;
      break;
    }
  }
  return text.slice(sentenceStart, sentenceEnd).trim();
}
