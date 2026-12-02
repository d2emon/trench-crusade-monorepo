// apps/army-service/src/domain/battlekit.spec.mts
import { describe, it, expect } from 'vitest';
import { createTrenchPilgrim } from './trench-pilgrim';
import { equipItem } from './battlekit';
import { EquipmentItem } from './equipment-item';

describe('Battlekit assignment', () => {
  const trenchClub: EquipmentItem = {
    name: 'Trench Club',
    ducats: 3,
    type: 'Melee',
    hands: 2,
  };

  const mediKit: EquipmentItem = {
    name: 'Medi-kit',
    ducats: 5,
    type: 'Equipment',
  };

  it('должен позволять надеть Trench Club на бойца', () => {
    const fighter = createTrenchPilgrim('p1');
    const updated = equipItem(fighter, trenchClub);

    expect(updated.battlekit).toContainEqual(trenchClub);
    expect(updated.ducats).toBe(30 + 3); // базовая стоимость + снаряжение
  });

  it('должен отклонять повторную установку одного и того же Medi-kit', () => {
    const fighter = createTrenchPilgrim('p1');
    const withMediKit = equipItem(fighter, mediKit);

    expect(() => equipItem(withMediKit, mediKit))
      .toThrow('Fighter already has Medi-kit');
  });

  it('должен отклонять установку второго Melee-оружия, если у бойца уже есть двуручное', () => {
    // Предположим, у нас есть правило: у бойца может быть только одно Melee-оружие (упрощение)
    const fighter = createTrenchPilgrim('p1');
    const withClub = equipItem(fighter, trenchClub);

    const anotherClub: EquipmentItem = {
      name: 'Another Trench Club',
      ducats: 3,
      type: 'Melee',
      hands: 2,
    };

    // В реальных правилах можно взять два одноручных, но для теста лимита упростим
    // Если хотите проверить правило "двух рук", логика будет сложнее
    expect(() => equipItem(withClub, anotherClub))
      .toThrow('Cannot equip more than one Melee weapon');
  });
});
