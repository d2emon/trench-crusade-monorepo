import { loadUnitCatalog } from "../adapters/catalog/catalog-loader";
import { EquipmentItem } from "./equipment-item";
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
  battlekit: EquipmentItem[];
}

export interface createFighterDTO {
  id?: string;
  name?: string;
  ducats: number;
  profile?: UnitProfile;
  category?: FighterCategory;
  keywords?: string[];
  isLeader?: boolean;
  abilities?: string[];
  battlekit?: EquipmentItem[];
}

export function createFighter(input: createFighterDTO): Fighter {
  if (input.ducats <= 0) {
    throw new Error('Fighter cost must be positive');
  }
  return {
    id: input.id ?? '',
    name: input.name ?? '',
    ducats: input.ducats,
    profile: input.profile ?? {
      movement: '',
      ranged: '',
      melee: '',
      armour: 0,
      base: '',
    },
    category: input.category ?? 'Troop',
    keywords: input.keywords ?? [],
    isLeader: input.isLeader ?? false,
    abilities: input.abilities ?? [],
    battlekit: input.battlekit ?? [],
  };
}

export function calculateFighterCost(fighter: Fighter) {
  return fighter.battlekit.reduce((total, item) => (total + item.ducats), fighter.ducats);
}

export function createUnitFromCatalog(name: string, id: string): Fighter {
  const catalog = loadUnitCatalog();

  const unit = catalog.find((u) => u.name === name);
  if (!unit) {
    throw new Error(`Unit "${name}" not found`);
  }

  return {
    id,
    name: unit.name,
    ducats: unit.ducats,
    profile: unit.profile,
    category: unit.category,
    keywords: unit.keywords,
    isLeader: unit.isLeader,
    abilities: unit.abilities,
    battlekit: [],
  };
}
