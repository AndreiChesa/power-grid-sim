export const HOURS_PER_DAY = 24;

export interface SimClock {
  /** 1-based day number. */
  readonly day: number;
  /** Hour of day, 0–23. */
  readonly hour: number;
}

export function tickToClock(tick: number): SimClock {
  return {
    day: Math.floor(tick / HOURS_PER_DAY) + 1,
    hour: tick % HOURS_PER_DAY,
  };
}
