export type RecommendationLevel = 'S' | 'A' | 'B';

export interface AirportPlan {
  name: string;
  priceDisplay: string;
  trafficDisplay: string;
  billingCycle: string;
  note: string;
}

export interface AirportRecord {
  id: string;
  name: string;
  englishName?: string;
  monogram: string;
  accentColor: string;
  logo: string;
  logoIsPlaceholder: boolean;
  isFeatured: boolean;
  slug: string;
  promoCode?: string;
  protocols?: string;
  devices?: string;
  aiSupport?: string;
  badgeText?: string;
  introduction: string;
  officialUrl: string;
  registrationUrl: string;
  registrationUrls?: string[];
  plans: AirportPlan[];
  traffic: string;
  price: string;
  routeType: string;
  supportedClients: string[];
  advantages: string[];
  limitations: string[];
  scenarios: string[];
  purchaseNotes: string[];
  sourceNote: string;
  lastVerified: string;
  recommendationLevel: RecommendationLevel;
  rankingReason: string;
  disclosure: string;
}
