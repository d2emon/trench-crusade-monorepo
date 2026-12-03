import { createFighter, Fighter } from './fighter';
import { WAR_PROPHET_PROFILE } from './unit-profiles';

export function createWarProphet(id: string): Fighter {
  return createFighter({
    id,
    name: 'War Prophet',
    ducats: 80,
    profile: WAR_PROPHET_PROFILE,
    category: 'Elite',
    keywords: ['PILGRIM'],
    isLeader: true,
    abilities: [
      'Memento Mori',
      'Loudspeakers',
      'Laying on Hands',
    ],
  });
}
