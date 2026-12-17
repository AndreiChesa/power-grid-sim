import { describe, expect, it } from 'vitest';
import { createDefaultRegion } from '../engine/scenarios/defaultRegion';
import { stepSimulation } from '../engine/simulation';

describe('stepSimulation', () => {
  it('advances the clock by one hour without mutating the input', () => {
    const initial = createDefaultRegion();

    const next = stepSimulation(initial);

    expect(next.tick).toBe(1);
    expect(stepSimulation(next).tick).toBe(2);
    expect(initial.tick).toBe(0);
  });
});
