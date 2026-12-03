import { describe, it, expect } from 'vitest';
import { loadUnitCatalog } from './catalog-loader';

describe('Unit catalog loader', () => {
  it('должен загружать Trench Pilgrim из справочника', () => {
    const catalog = loadUnitCatalog();
    const pilgrim = catalog.find((u) => u.name === 'Trench Pilgrim');

    expect(pilgrim).toBeDefined();
    expect(pilgrim!.ducats).toBe(30);
    expect(pilgrim!.category).toBe('Troop');
    expect(pilgrim!.profile).toEqual({
      movement: '6"/Infantry',
      ranged: '+0 DICE',
      melee: '+0 DICE',
      armour: 0,
      base: '25mm',
    });
  });

  it('должен загружать War Prophet из справочника', () => {
    const catalog = loadUnitCatalog();
    const prophet = catalog.find((u) => u.name === 'War Prophet');

    expect(prophet).toBeDefined();
    expect(prophet!.ducats).toBe(80);
    expect(prophet!.category).toBe('Elite');
    expect(prophet!.isLeader).toBe(true);
    expect(prophet!.abilities).toContain('Memento Mori');
  });

  it('должен возвращать пустой массив, если справочник пуст', () => {
    // Этот тест можно реализовать позже, если понадобится параметризация пути
  });
});
