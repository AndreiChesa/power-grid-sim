import type { SimulationState } from './types';

/**
 * Advance the simulation by one hour.
 *
 * Stub: only the clock moves for now. Demand, dispatch, market clearing and
 * company behaviour will be layered in here in later milestones.
 * Returns a new state object; the input is never mutated.
 */
export function stepSimulation(state: SimulationState): SimulationState {
  return { ...state, tick: state.tick + 1 };
}
