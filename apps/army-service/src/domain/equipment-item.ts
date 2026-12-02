export interface EquipmentItem {
  name: string;
  ducats: number;
  type: string;
  hands?: number;
}

export const TRENCH_CLUB_PROFILE: EquipmentItem = {
  name: 'Trench Club',
  ducats: 3,
  type: 'Melee',
  hands: 2,
};

export const MEDI_KIT_PROFILE: EquipmentItem = {
  name: 'Medi-kit',
  ducats: 5,
  type: 'Equipment',
};
