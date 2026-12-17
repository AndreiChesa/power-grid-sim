import { GridMap } from './components/GridMap';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { useSimulation } from './hooks/useSimulation';

export function App() {
  const { state, isPlaying, play, pause, step } = useSimulation();

  return (
    <div className="flex h-screen flex-col">
      <TopBar tick={state.tick} isPlaying={isPlaying} onPlay={play} onPause={pause} onStep={step} />
      <div className="flex min-h-0 flex-1">
        <main className="flex min-w-0 flex-1 items-center justify-center p-6">
          <GridMap zones={state.zones} lines={state.lines} />
        </main>
        <Sidebar />
      </div>
    </div>
  );
}
