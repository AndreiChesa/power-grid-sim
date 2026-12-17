/**
 * Core domain types for the grid & market simulator.
 *
 * The engine is UI-agnostic: nothing in `src/engine/` may import from `src/ui/`.
 */

export type ZoneId = string;
export type LineId = string;
export type PlantId = string;
export type CompanyId = string;

/** Layout coordinates for the zone on the map canvas (abstract units, not geography). */
export interface MapPosition {
  readonly x: number;
  readonly y: number;
}

/** A pricing/balancing area of the grid. */
export interface Zone {
  readonly id: ZoneId;
  readonly name: string;
  readonly position: MapPosition;
}

/** An interconnector between two zones. Treated as bidirectional. */
export interface TransmissionLine {
  readonly id: LineId;
  readonly from: ZoneId;
  readonly to: ZoneId;
  /** Maximum power transfer in either direction, in MW. */
  readonly capacityMW: number;
}

/** Supported technologies. Nuclear is intentionally out of scope. */
export type PlantType = 'solar' | 'wind' | 'hydro' | 'geothermal' | 'natural_gas' | 'battery';

export type GenerationPlantType = Exclude<PlantType, 'battery'>;

interface PlantBase {
  readonly id: PlantId;
  readonly name: string;
  readonly zoneId: ZoneId;
  readonly ownerId: CompanyId;
  /** Nameplate power rating, in MW (for batteries: max charge/discharge rate). */
  readonly capacityMW: number;
}

export interface GenerationPlant extends PlantBase {
  readonly type: GenerationPlantType;
}

/** Grid-scale battery: can both absorb and inject power, limited by stored energy. */
export interface BatteryPlant extends PlantBase {
  readonly type: 'battery';
  /** Total usable energy storage, in MWh. */
  readonly energyCapacityMWh: number;
}

export type PowerPlant = GenerationPlant | BatteryPlant;

/** A market participant that owns plants. */
export interface Company {
  readonly id: CompanyId;
  readonly name: string;
  /** Display colour (CSS colour string) used by the UI. */
  readonly color: string;
}

/** Full snapshot of the simulated world at a point in time. */
export interface SimulationState {
  /** Hours elapsed since the start of the simulation (tick 0 = Day 1, 00:00). */
  readonly tick: number;
  readonly zones: readonly Zone[];
  readonly lines: readonly TransmissionLine[];
  readonly plants: readonly PowerPlant[];
  readonly companies: readonly Company[];
}
