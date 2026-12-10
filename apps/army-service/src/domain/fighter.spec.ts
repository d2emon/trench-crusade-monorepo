import { describe, it, expect } from 'vitest';
import { createFighter, createUnitFromCatalog } from './fighter';

describe('Сущность Fighter', () => {
  it('должна создавать бойца с именем и стоимостью', () => {
    const fighter = createFighter({ id: 'ID', name: 'Pilgrim', ducats: 50 });
    expect(fighter.name).toBe('Pilgrim');
    expect(fighter.ducats).toBe(50);
  });

  it('должна отклонять бойца с отрицательной стоимостью', () => {
    expect(() => createFighter({ id: 'ID', name: 'Pilgrim', ducats: -10 }))
      .toThrow('Fighter cost must be positive');
  });

  it('должен отклонять бойца не из каталога', () => {
    expect(() => createUnitFromCatalog('Unknown', 'ID'))
      .toThrow('Unit "Unknown" not found');
  });
});
