import { loadBattlekitCatalog } from '../adapters/catalog/catalog-loader';
import { EquipmentItem } from './equipment-item';
import { Fighter } from './fighter';

export function equipItem(fighter: Fighter, name: string): Fighter {
  const catalog = loadBattlekitCatalog();
  const item = catalog.find((e) => e.name === name);
  if (!item) {
    throw new Error(`Item "${name}" not found`);
  }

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
  const battlekit: EquipmentItem[] = [
    ...fighter.battlekit,
    {
      name: item.name,
      ducats: item.ducats,
      type: item.type,
      hands: item.hands,
    },
  ];
  return {
    ...fighter,
    ducats,
    battlekit,
  };
}
