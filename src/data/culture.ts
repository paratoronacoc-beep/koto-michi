import type { CultureSimulation, CultureTopic } from '../types';
import { DAILY_AND_SOCIAL_TOPICS } from './culture/dailyAndSocial';
import { WASTE_AND_TRANSPORT_TOPICS } from './culture/wasteAndTransport';
import { DISASTER_AND_WORKPLACE_TOPICS } from './culture/disasterAndWorkplace';
import { CULTURE_SIMULATIONS } from './culture/simulations';

/**
 * Japanese Culture Academy — 26 source-verified articles across 6 categories
 * (Daily Life, Social Etiquette, Waste Management, Transportation, Disaster Preparedness, Workplace Culture)
 * preserving all 9 V1 topic IDs for seamless user progress migration.
 */
export const CULTURE_TOPICS: CultureTopic[] = [
  ...DAILY_AND_SOCIAL_TOPICS,
  ...WASTE_AND_TRANSPORT_TOPICS,
  ...DISASTER_AND_WORKPLACE_TOPICS,
];

export { CULTURE_SIMULATIONS };
export type { CultureSimulation, CultureTopic };
