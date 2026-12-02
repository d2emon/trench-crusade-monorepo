import { Fighter } from './fighter';

export interface Army {
  ducats: number;
  fighters: Fighter[];
}

export interface CreateArmyDTO {
  ducats: number;
};

export interface RecruitFighterResultDTO {
  success: boolean;
  army: Army;
};

export interface ValidateArmyResultDTO {
  isValid: boolean;
  errors: string[];
};

export function createArmy(createArmyDTO: CreateArmyDTO): Army {
  return {
    ducats: createArmyDTO.ducats,
    fighters: [],
  };
}

export function recruitFighter(army: Army, fighter: Fighter): RecruitFighterResultDTO {
  const ducats = fighter.battlekit.reduce((total, item) => (total + item.ducats), fighter.ducats);
  if (ducats > army.ducats) {
    return {
      success: false,
      army,
    };
  }

  army.ducats -= fighter.ducats;
  army.fighters.push(fighter);

  return {
    success: true,
    army,
  };
}

export function validateArmy(army: Army): ValidateArmyResultDTO {
  const errors = [];

  const hasLeader = army.fighters.some(fighter => fighter.isLeader)
  if (!hasLeader) {
    errors.push('Warband must include a War Prophet');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
