// apps/army-service/src/domain/unit-profiles.ts
export interface UnitProfile {
  movement: string;
  ranged: string;
  melee: string;
  armour: number;
  base: string;
}

export const TRENCH_PILGRIM_PROFILE: UnitProfile = {
  movement: '6"/Infantry',
  ranged: '+0 DICE',
  melee: '+0 DICE',
  armour: 0,
  base: '25mm',
};

export const WAR_PROPHET_PROFILE: UnitProfile = {
  movement: '6"/Infantry',
  ranged: '+2 DICE',
  melee: '+2 DICE',
  armour: 0,
  base: '32mm',
};
