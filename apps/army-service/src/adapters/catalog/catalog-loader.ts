import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { FighterCategory } from '../../domain/fighter';
import { UnitProfile } from '../../domain/unit-profiles';

export interface UnitCatalogEntry {
  name: string;
  ducats: number;
  profile: UnitProfile;
  category: FighterCategory;
  keywords: string[];
  isLeader: boolean;
  abilities: string[];
}

export interface BattlekitCatalogEntry {
  name: string;
  ducats: number;
  type: 'Melee' | 'Equipment';
  hands?: number;
}

const CATALOG_DIR = join(__dirname, 'data');

export function loadUnitCatalog(): UnitCatalogEntry[] {
  const raw = readFileSync(join(CATALOG_DIR, 'units.json'), 'utf-8');
  return JSON.parse(raw) as UnitCatalogEntry[];
}

export function loadBattlekitCatalog(): BattlekitCatalogEntry[] {
  const raw = readFileSync(join(CATALOG_DIR, 'battlekit.json'), 'utf-8');
  return JSON.parse(raw) as BattlekitCatalogEntry[];
}
