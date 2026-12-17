# Regional Power Grid & Energy Market Simulator

A localhost simulator of a regional power grid and wholesale energy market, built with
Vite, React, TypeScript (strict), Tailwind CSS and Vitest.

> **Status:** initial scaffold. The engine only advances the clock; market clearing,
> pricing, weather/demand curves and competitor logic arrive in later milestones.

## Getting started

```bash
npm install
npm run dev        # start the dev server
npm test           # run the Vitest suite once
npm run build      # type-check and build for production
```

## Layout

```
src/
  engine/                 UI-agnostic simulation core (never imports from ui/)
    types.ts              Zone, TransmissionLine, PowerPlant, Company, SimulationState
    clock.ts              tick -> day/hour helpers
    simulation.ts         stepSimulation(state): advances one hour
    scenarios/
      defaultRegion.ts    4 zones, 5 lines, 3 companies, 9 plants
  ui/                     React shell
    App.tsx
    hooks/useSimulation.ts  play / pause / step loop
    components/           TopBar, GridMap (SVG), Sidebar (placeholder)
  tests/                  Vitest specs
```

Supported plant types: solar, wind, hydro, geothermal, natural gas and grid-scale
battery. No nuclear.
