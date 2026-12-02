import { UnitProfile } from "./unit-profiles";

export type FighterCategory = 'Troop' | 'Elite';

export interface Fighter {
  id: string;
  name: string;
  ducats: number;
  profile: UnitProfile;
  category: FighterCategory;
  keywords: string[];
  isLeader: boolean;
  abilities: string[];
}

export interface createFighterDTO {
  name: string;
  ducats: number;
}

export function createFighter(input: createFighterDTO): Fighter {
  if (input.ducats <= 0) {
    throw new Error('Fighter cost must be positive');
  }
  return {
    id: '',
    name: input.name,
    ducats: input.ducats,
    profile: {
      movement: '',
      ranged: '',
      melee: '',
      armour: 0,
      base: '',
    },
    category: 'Troop',
    keywords: [],
    isLeader: false,
    abilities: [],
  };
}
