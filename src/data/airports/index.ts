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

export function pickRegistrationUrl(
  airport: Pick<AirportRecord, 'registrationUrl' | 'registrationUrls'>
): string {
  const urls = airport.registrationUrls;
  if (urls && urls.length > 0) {
    return urls[Math.floor(Math.random() * urls.length)];
  }
  return airport.registrationUrl;
}

export function applyRandomRegistrationUrl(
  event: MouseEvent,
  airport: Pick<AirportRecord, 'registrationUrl' | 'registrationUrls'>
): void {
  const urls = airport.registrationUrls;
  if (!urls || urls.length === 0) return;
  const target = event.currentTarget as HTMLAnchorElement | null;
  if (target) {
    target.href = pickRegistrationUrl(airport);
  }
}
