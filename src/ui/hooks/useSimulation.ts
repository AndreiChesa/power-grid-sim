import { useCallback, useEffect, useState } from 'react';
import { createDefaultRegion } from '../../engine/scenarios/defaultRegion';
import { stepSimulation } from '../../engine/simulation';
import type { SimulationState } from '../../engine/types';

/** Real-time milliseconds per simulated hour while playing. */
const TICK_INTERVAL_MS = 1000;

export interface SimulationControls {
  readonly state: SimulationState;
  readonly isPlaying: boolean;
  readonly play: () => void;
  readonly pause: () => void;
  readonly step: () => void;
}

export function useSimulation(): SimulationControls {
  const [state, setState] = useState<SimulationState>(createDefaultRegion);
  const [isPlaying, setIsPlaying] = useState(false);

  const step = useCallback(() => setState(stepSimulation), []);
  const play = useCallback(() => setIsPlaying(true), []);
  const pause = useCallback(() => setIsPlaying(false), []);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(step, TICK_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [isPlaying, step]);

  return { state, isPlaying, play, pause, step };
}
