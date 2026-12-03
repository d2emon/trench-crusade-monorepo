import { describe, it, expect } from 'vitest';
import { loadBattlekitCatalog } from './catalog-loader';

describe('Battlekit catalog loader', () => {
  it('должен загружать Trench Club из справочника', () => {
    const catalog = loadBattlekitCatalog();
    const club = catalog.find((i) => i.name === 'Trench Club');

    expect(club).toBeDefined();
    expect(club!.ducats).toBe(3);
    expect(club!.type).toBe('Melee');
  });

  it('должен загружать Medi-kit из справочника', () => {
    const catalog = loadBattlekitCatalog();
    const kit = catalog.find((i) => i.name === 'Medi-kit');

    expect(kit).toBeDefined();
    expect(kit!.ducats).toBe(5);
    expect(kit!.type).toBe('Equipment');
  });

  it('должен содержать хотя бы одно оружие и один предмет снаряжения', () => {
    const catalog = loadBattlekitCatalog();
    expect(catalog.some((i) => i.type === 'Melee')).toBe(true);
    expect(catalog.some((i) => i.type === 'Equipment')).toBe(true);
  });
});
