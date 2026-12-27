export type Random = () => number;

/** Deterministic generator: the same seed always yields the same sequence. */
export function createRandom(seed: string): Random {
  let state = 2166136261;
  for (const character of seed) {
    state = Math.imul(state ^ character.charCodeAt(0), 16777619);
  }

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Rounded so prerendered and hydrated markup always match. */
export function randomBetween(random: Random, min: number, max: number): number {
  return Math.round((min + random() * (max - min)) * 10) / 10;
}

export function pickRandom<T>(random: Random, items: readonly T[]): T {
  return items[Math.floor(random() * items.length)];
}
