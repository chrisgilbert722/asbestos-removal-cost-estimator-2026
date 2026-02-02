export type AsbestosLocation = 'flooring' | 'popcorn-ceiling' | 'insulation' | 'pipe-insulation' | 'siding' | 'whole-structure';
export type AreaSize = 'small' | 'medium' | 'large' | 'extensive';
export type PropertyType = 'apartment' | 'single-family' | 'commercial';
export type Accessibility = 'easy' | 'moderate' | 'difficult';
export type Urgency = 'standard' | 'urgent';

export interface AsbestosInput {
  asbestosLocation: AsbestosLocation;
  areaSize: AreaSize;
  propertyType: PropertyType;
  testingRequired: boolean;
  accessibility: Accessibility;
  urgency: Urgency;
}

export interface AsbestosResult {
  totalLow: number;
  totalHigh: number;
  removalLow: number;
  removalHigh: number;
  testingCostLow: number;
  testingCostHigh: number;
  disposalContainmentLow: number;
  disposalContainmentHigh: number;
  timelineEstimate: string;
  regulatoryNote: string;
}

const BASE_COSTS: Record<AreaSize, { low: number; high: number }> = {
  'small': { low: 1500, high: 4000 },
  'medium': { low: 4000, high: 12000 },
  'large': { low: 12000, high: 30000 },
  'extensive': { low: 30000, high: 75000 }
};

const LOCATION_MODIFIERS: Record<AsbestosLocation, number> = {
  'flooring': 1.0,
  'popcorn-ceiling': 1.25,
  'insulation': 1.4,
  'pipe-insulation': 1.5,
  'siding': 1.6,
  'whole-structure': 1.8
};

const PROPERTY_MODIFIERS: Record<PropertyType, number> = {
  'apartment': 0.9,
  'single-family': 1.0,
  'commercial': 1.4
};

const ACCESSIBILITY_MODIFIERS: Record<Accessibility, number> = {
  'easy': 1.0,
  'moderate': 1.15,
  'difficult': 1.35
};

const URGENCY_MODIFIERS: Record<Urgency, number> = {
  'standard': 1.0,
  'urgent': 1.2
};

const TIMELINES: Record<AreaSize, string> = {
  'small': '1–3 days',
  'medium': '3–7 days',
  'large': '1–3 weeks',
  'extensive': '3–8 weeks'
};

export function calculateAsbestosCost(input: AsbestosInput): AsbestosResult {
  const base = BASE_COSTS[input.areaSize];
  const locationMod = LOCATION_MODIFIERS[input.asbestosLocation];
  const propertyMod = PROPERTY_MODIFIERS[input.propertyType];
  const accessMod = ACCESSIBILITY_MODIFIERS[input.accessibility];
  const urgencyMod = URGENCY_MODIFIERS[input.urgency];

  // Calculate base removal cost with modifiers
  let removalLow = Math.round(base.low * locationMod * propertyMod * accessMod * urgencyMod);
  let removalHigh = Math.round(base.high * locationMod * propertyMod * accessMod * urgencyMod);

  // Testing costs: $400–$1,200 if required
  let testingCostLow = 0;
  let testingCostHigh = 0;
  if (input.testingRequired) {
    testingCostLow = 400;
    testingCostHigh = 1200;
  }

  // Disposal & containment estimate (included in removal but shown separately)
  // Approximately 20-30% of removal cost
  const disposalContainmentLow = Math.round(removalLow * 0.20);
  const disposalContainmentHigh = Math.round(removalHigh * 0.30);

  // Total costs
  const totalLow = removalLow + testingCostLow;
  const totalHigh = removalHigh + testingCostHigh;

  // Regulatory note based on property type
  let regulatoryNote = 'Asbestos removal is regulated by federal, state, and local laws. Licensed contractors are required.';
  if (input.propertyType === 'commercial') {
    regulatoryNote = 'Commercial properties face additional OSHA and EPA regulations. Notification to authorities may be required.';
  }

  return {
    totalLow,
    totalHigh,
    removalLow,
    removalHigh,
    testingCostLow,
    testingCostHigh,
    disposalContainmentLow,
    disposalContainmentHigh,
    timelineEstimate: TIMELINES[input.areaSize],
    regulatoryNote
  };
}
