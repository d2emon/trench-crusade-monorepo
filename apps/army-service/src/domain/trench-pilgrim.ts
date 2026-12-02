import { createFighter, Fighter } from './fighter';
import { TRENCH_PILGRIM_PROFILE } from './unit-profiles';

export function createTrenchPilgrim(id: string): Fighter {
  return createFighter({
    id,
    name: 'Trench Pilgrim',
    ducats: 30,
    profile: TRENCH_PILGRIM_PROFILE,
    category: 'Troop',
    keywords: ['PILGRIM'],
    isLeader: false,
    abilities: [],
  });
}
