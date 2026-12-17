import { tickToClock } from '../../engine/clock';

interface TopBarProps {
  readonly tick: number;
  readonly isPlaying: boolean;
  readonly onPlay: () => void;
  readonly onPause: () => void;
  readonly onStep: () => void;
}

const buttonClass =
  'rounded-md px-3 py-1.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40';

export function TopBar({ tick, isPlaying, onPlay, onPause, onStep }: TopBarProps) {
  const { day, hour } = tickToClock(tick);

  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-3">
      <h1 className="text-lg font-semibold tracking-tight">Regional Power Grid Simulator</h1>

      <div className="font-mono text-base tabular-nums" aria-live="polite">
        Day {day} · {String(hour).padStart(2, '0')}:00
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          className={`${buttonClass} bg-emerald-600 hover:bg-emerald-500`}
          onClick={onPlay}
          disabled={isPlaying}
        >
          Play
        </button>
        <button
          type="button"
          className={`${buttonClass} bg-amber-600 hover:bg-amber-500`}
          onClick={onPause}
          disabled={!isPlaying}
        >
          Pause
        </button>
        <button
          type="button"
          className={`${buttonClass} bg-slate-700 hover:bg-slate-600`}
          onClick={onStep}
          disabled={isPlaying}
        >
          Step +1h
        </button>
      </div>
    </header>
  );
}
