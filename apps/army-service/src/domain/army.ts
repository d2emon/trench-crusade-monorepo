import { Fighter } from './fighter';

export interface Army {
  ducats: number;
  fighters: Fighter[];
}

export interface CreateArmyDTO {
  ducats: number;
};

export interface RecruitFighterDTO {
  success: boolean;
  army: Army;
};

export function createArmy(createArmyDTO: CreateArmyDTO): Army {
  return {
    ducats: createArmyDTO.ducats,
    fighters: [],
  };
}

export function recruitFighter(army: Army, fighter: Fighter): RecruitFighterDTO {
  if (fighter.ducats > army.ducats) {
    return {
      success: false,
      army,
    };
  }

  army.fighters.push(fighter);
  return {
    success: true,
    army,
  };
}
