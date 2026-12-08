import { describe, it, expect } from 'vitest';
import { createUnitFromCatalog } from './fighter';

describe('Окопный Паломник (Trench Pilgrim)', () => {
  it('должен иметь базовую стоимость в 30 дукатов', () => {
    const pilgrim = createUnitFromCatalog('Trench Pilgrim', 'ID');
    expect(pilgrim.ducats).toBe(30);
  });

  it('должен иметь корректные характеристики', () => {
    const pilgrim = createUnitFromCatalog('Trench Pilgrim', 'ID');
    expect(pilgrim.profile).toEqual({
      movement: '6"/Infantry',
      ranged: '+0 DICE',
      melee: '+0 DICE',
      armour: 0,
      base: '25mm',
    });
  });

  it('должен иметь категорию Troop и ключевое слово Pilgrim', () => {
    const pilgrim = createUnitFromCatalog('Trench Pilgrim', 'ID');
    expect(pilgrim.category).toBe('Troop');
    expect(pilgrim.keywords).toContain('PILGRIM');
  });
});
