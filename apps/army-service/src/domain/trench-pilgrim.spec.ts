import { describe, it, expect } from 'vitest';
import { createTrenchPilgrim } from './trench-pilgrim';

describe('Окопный Паломник (Trench Pilgrim)', () => {
  it('должен иметь базовую стоимость в 30 дукатов', () => {
    const pilgrim = createTrenchPilgrim('ID');
    expect(pilgrim.ducats).toBe(30);
  });

  it('должен иметь корректные характеристики', () => {
    const pilgrim = createTrenchPilgrim('ID');
    expect(pilgrim.profile).toEqual({
      movement: '6"/Infantry',
      ranged: '+0 DICE',
      melee: '+0 DICE',
      armour: 0,
      base: '25mm',
    });
  });

  it('должен иметь категорию Troop и ключевое слово Pilgrim', () => {
    const pilgrim = createTrenchPilgrim('ID');
    expect(pilgrim.category).toBe('Troop');
    expect(pilgrim.keywords).toContain('PILGRIM');
  });
});
