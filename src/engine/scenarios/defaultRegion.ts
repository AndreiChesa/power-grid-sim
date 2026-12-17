import type { Company, PowerPlant, SimulationState, TransmissionLine, Zone } from '../types';

const zones: readonly Zone[] = [
  { id: 'highlands', name: 'Highlands', position: { x: 200, y: 120 } },
  { id: 'coast', name: 'Coast', position: { x: 600, y: 120 } },
  { id: 'valley', name: 'Valley', position: { x: 200, y: 380 } },
  { id: 'metro', name: 'Metro', position: { x: 600, y: 380 } },
];

const lines: readonly TransmissionLine[] = [
  { id: 'highlands-coast', from: 'highlands', to: 'coast', capacityMW: 400 },
  { id: 'highlands-valley', from: 'highlands', to: 'valley', capacityMW: 500 },
  { id: 'highlands-metro', from: 'highlands', to: 'metro', capacityMW: 600 },
  { id: 'coast-metro', from: 'coast', to: 'metro', capacityMW: 800 },
  { id: 'valley-metro', from: 'valley', to: 'metro', capacityMW: 700 },
];

const companies: readonly Company[] = [
  { id: 'aurora', name: 'Aurora Renewables', color: '#22c55e' },
  { id: 'meridian', name: 'Meridian Power', color: '#3b82f6' },
  { id: 'ironclad', name: 'Ironclad Energy', color: '#f97316' },
];

const plants: readonly PowerPlant[] = [
  // Aurora Renewables
  { id: 'aurora-valley-solar', name: 'Sunfield Solar', type: 'solar', zoneId: 'valley', ownerId: 'aurora', capacityMW: 300 },
  { id: 'aurora-coast-wind', name: 'Breakwater Wind', type: 'wind', zoneId: 'coast', ownerId: 'aurora', capacityMW: 250 },
  { id: 'aurora-metro-battery', name: 'Metro Storage Hub', type: 'battery', zoneId: 'metro', ownerId: 'aurora', capacityMW: 100, energyCapacityMWh: 400 },

  // Meridian Power
  { id: 'meridian-highlands-hydro', name: 'Cascade Dam', type: 'hydro', zoneId: 'highlands', ownerId: 'meridian', capacityMW: 450 },
  { id: 'meridian-highlands-geo', name: 'Ridge Geothermal', type: 'geothermal', zoneId: 'highlands', ownerId: 'meridian', capacityMW: 120 },
  { id: 'meridian-coast-wind', name: 'Seacliff Wind', type: 'wind', zoneId: 'coast', ownerId: 'meridian', capacityMW: 200 },

  // Ironclad Energy
  { id: 'ironclad-metro-gas', name: 'Metro Combined Cycle', type: 'natural_gas', zoneId: 'metro', ownerId: 'ironclad', capacityMW: 600 },
  { id: 'ironclad-valley-gas', name: 'Valley Peaker', type: 'natural_gas', zoneId: 'valley', ownerId: 'ironclad', capacityMW: 150 },
  { id: 'ironclad-valley-battery', name: 'Valley Battery', type: 'battery', zoneId: 'valley', ownerId: 'ironclad', capacityMW: 50, energyCapacityMWh: 200 },
];

/** Build a fresh copy of the default 4-zone region at tick 0. */
export function createDefaultRegion(): SimulationState {
  return {
    tick: 0,
    zones: [...zones],
    lines: [...lines],
    plants: [...plants],
    companies: [...companies],
  };
}
