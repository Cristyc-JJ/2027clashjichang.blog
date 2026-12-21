export type { AirportPlan, AirportRecord, RecommendationLevel } from './types';
import { edgenova } from './edgenova';
import {
  jilianyun,
  guangnianti,
  sujie,
  kuaili,
  kexinyun,
  yunjiexian,
  dalaoyun,
  huanqiuti,
  shandianshu,
  liulianyun,
  shenxing,
} from './pending';
import type { AirportRecord } from './types';

export const airports: AirportRecord[] = [
  edgenova,
  jilianyun,
  guangnianti,
  sujie,
  kuaili,
  kexinyun,
  yunjiexian,
  dalaoyun,
  huanqiuti,
  shandianshu,
  liulianyun,
  shenxing,
];

export const featuredAirport = edgenova;

export const airportById: Record<string, AirportRecord> = Object.fromEntries(
  airports.map((item) => [item.id, item])
);

export const airportsByLevel = {
  S: airports.filter((a) => a.recommendationLevel === 'S'),
  A: airports.filter((a) => a.recommendationLevel === 'A'),
  B: airports.filter((a) => a.recommendationLevel === 'B'),
};
