// apps/army-service/src/domain/battlekit.spec.mts
import { describe, it, expect } from 'vitest';
import { equipItem } from './battlekit';
import { createUnitFromCatalog } from './fighter';

describe('Battlekit assignment', () => {
  it('не должен позволять надеть на бойца предмет не из каталога', () => {
    const fighter = createUnitFromCatalog('Trench Pilgrim', 'p1');
    expect(() => equipItem(fighter, 'Not In Catalog'))
      .toThrow('Item "Not In Catalog" not found');
  });

  it('должен позволять надеть Trench Club на бойца', () => {
    const fighter = createUnitFromCatalog('Trench Pilgrim', 'p1');
    const updated = equipItem(fighter, 'Trench Club');

    expect(updated.battlekit).toContainEqual({
      name: 'Trench Club',
      ducats: 3,
      type: 'Melee',
      hands: 2,
    });
    expect(updated.ducats).toBe(30 + 3); // базовая стоимость + снаряжение
  });

  it('должен отклонять повторную установку одного и того же Medi-kit', () => {
    const fighter = createUnitFromCatalog('Trench Pilgrim', 'p1');
    const withMediKit = equipItem(fighter, 'Medi-kit');

    expect(() => equipItem(withMediKit, 'Medi-kit'))
      .toThrow('Fighter already has Medi-kit');
  });

  it('должен позволять надеть Trench Club на бойца при наличии Medi-kit', () => {
    const fighter = createUnitFromCatalog('Trench Pilgrim', 'p1');
    const withMediKit = equipItem(fighter, 'Medi-kit');
    const updated = equipItem(withMediKit, 'Trench Club');

    expect(updated.battlekit).toContainEqual({
      name: 'Medi-kit',
      ducats: 5,
      type: 'Equipment',
    });
    expect(updated.battlekit).toContainEqual({
      name: 'Trench Club',
      ducats: 3,
      type: 'Melee',
      hands: 2,
    });
    expect(updated.ducats).toBe(30 + 5 + 3); // базовая стоимость + снаряжение
  });

  it('должен отклонять установку второго Melee-оружия, если у бойца уже есть двуручное', () => {
    // Предположим, у нас есть правило: у бойца может быть только одно Melee-оружие (упрощение)
    const fighter = createUnitFromCatalog('Trench Pilgrim', 'p1');
    const withClub = equipItem(fighter, 'Trench Club');

    // В реальных правилах можно взять два одноручных, но для теста лимита упростим
    // Если хотите проверить правило "двух рук", логика будет сложнее
    expect(() => equipItem(withClub, 'Another Trench Club'))
      .toThrow('Cannot equip more than one Melee weapon');
  });
});
