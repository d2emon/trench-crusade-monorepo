import { describe, it, expect } from 'vitest';
import { createUnitFromCatalog } from './fighter';

describe('Военный Пророк (War Prophet)', () => {
  it('должен иметь базовую стоимость в 80 дукатов', () => {
    const prophet = createUnitFromCatalog('War Prophet', 'ID');
    expect(prophet.ducats).toBe(80);
  });

  it('должен иметь корректные характеристики', () => {
    const prophet = createUnitFromCatalog('War Prophet', 'ID');
    expect(prophet.profile).toEqual({
      movement: '6"/Infantry',
      ranged: '+2 DICE',
      melee: '+2 DICE',
      armour: 0,
      base: '32mm',
    });
  });

  it('должен иметь категорию Elite и быть лидером', () => {
    const prophet = createUnitFromCatalog('War Prophet', 'ID');
    expect(prophet.category).toBe('Elite');
    expect(prophet.isLeader).toBe(true);
  });

  it('должен обладать способностью Memento Mori', () => {
    const prophet = createUnitFromCatalog('War Prophet', 'ID');
    expect(prophet.abilities).toContain('Memento Mori');
  });
});
