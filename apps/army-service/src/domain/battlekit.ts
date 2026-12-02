import { EquipmentItem } from './equipment-item';
import { Fighter } from './fighter';

export function equipItem(fighter: Fighter, item: EquipmentItem): Fighter {
  if (fighter.battlekit.some(i => i.name === item.name)) {
    throw new Error(`Fighter already has ${item.name}`);
  }

  const freeHands = fighter.battlekit.reduce((hands, i) => {
    if (!i.hands) {
      return hands;
    }

    return hands - i.hands;
  }, 2);

  if (item.hands && (freeHands < item.hands)) {
    throw new Error('Cannot equip more than one Melee weapon');
  }

  const ducats = fighter.ducats + item.ducats;
  const battlekit = [
    ...fighter.battlekit,
    item,
  ];
  return {
    ...fighter,
    ducats,
    battlekit,
  };
}
