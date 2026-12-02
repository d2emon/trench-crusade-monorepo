// fighter.spec.ts или army.spec.ts
import { describe, it, expect } from 'vitest';
import { createArmy, recruitFighter } from './army'; // предполагаем, что создадим army.ts

describe('Army recruitment', () => {
  it('не должен позволять нанять бойца, если дукатов недостаточно', () => {
    // Варбанда с бюджетом 20 дукатов
    const army = createArmy({ ducats: 20 });
    const expensiveFighter = { name: 'Pilgrim', ducats: 30 };

    const result = recruitFighter(army, expensiveFighter);

    expect(result.success).toBe(false);
    expect(result.army.fighters).toHaveLength(0); // боец не добавлен
  });
});
