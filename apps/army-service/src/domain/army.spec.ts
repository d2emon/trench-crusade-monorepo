// fighter.spec.ts или army.spec.ts
import { describe, it, expect } from 'vitest';
import {
  createArmy,
  recruitFighter,
  validateArmy,
} from './army'; // предполагаем, что создадим army.ts
import { createTrenchPilgrim } from './trench-pilgrim';
import { createWarProphet } from './war-prophet';

describe('Army recruitment', () => {
  it('не должен позволять нанять бойца, если дукатов недостаточно', () => {
    // Варбанда с бюджетом 20 дукатов
    const army = createArmy({ ducats: 20 });
    const expensiveFighter = createTrenchPilgrim('Pilgrim');

    const result = recruitFighter(army, expensiveFighter);

    expect(result.success).toBe(false);
    expect(result.army.fighters).toHaveLength(0); // боец не добавлен
  });

  it('должен отклонять рекрутинг, если суммарная стоимость превысит 700 дукатов', () => {
    // Создаём армию с бюджетом 700
    let army = createArmy({ ducats: 700 });

    // Нанимаем бойцов, пока не останется мало денег
    // Например, 23 бойца по 30 дукатов = 690, остаётся 10
    for (let i = 0; i < 23; i++) {
      const result = recruitFighter(army, createTrenchPilgrim(`Pilgrim ${i}`));
      army = result.army;
    }

    // Пытаемся нанять ещё одного за 30, хотя осталось только 10
    const finalResult = recruitFighter(army, createTrenchPilgrim('Extra Pilgrim'));

    expect(finalResult.success).toBe(false);
    expect(army.fighters).toHaveLength(23); // состав не изменился
  });

  it('должен считать варбанду невалидной, если в ней нет обязательного лидера (War Prophet)', () => {
    // Создаём армию и добавляем только обычных бойцов
    let army = createArmy({ ducats: 700 });
    army = recruitFighter(army, createTrenchPilgrim('Pilgrim 1')).army;
    army = recruitFighter(army, createTrenchPilgrim('Pilgrim 2')).army;

    // Проверяем валидацию
    const validation = validateArmy(army);

    expect(validation.isValid).toBe(false);
    expect(validation.errors).toContain('Warband must include a War Prophet');
  });

  it('должен считать варбанду валидной, если War Prophet присутствует', () => {
    let army = createArmy({ ducats: 700 });
    // Предположим, War Prophet стоит 80 дукатов (базовая стоимость)
    army = recruitFighter(army, createWarProphet('War Prophet')).army;
    army = recruitFighter(army, createTrenchPilgrim('Trench Pilgrim')).army;

    const validation = validateArmy(army);

    expect(validation.isValid).toBe(true);
  });
});
