import { Fighter } from './fighter';

export interface Army {
  ducats: number;
  ducatsLeft: number;
  fighters: Fighter[];
}

export interface CreateArmyDTO {
  ducats: number;
  fighters?: Fighter[];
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
  const fighters = createArmyDTO.fighters ?? [];
  const ducats = fighters.reduce((result, fighter) => (result + fighter.ducats), createArmyDTO.ducats);
  return {
    ducats,
    ducatsLeft: createArmyDTO.ducats,
    fighters: createArmyDTO.fighters ?? [],
  };
}

export function recruitFighter(army: Army, fighter: Fighter): RecruitFighterResultDTO {
  const ducats = fighter.battlekit.reduce((total, item) => (total + item.ducats), fighter.ducats);
  if (ducats > army.ducatsLeft) {
    return {
      success: false,
      army,
    };
  }

  const fighters = [
    ...army.fighters,
    fighter,
  ];

  return {
    success: true,
    army: createArmy({
      ducats: army.ducatsLeft - fighter.ducats,
      fighters,
    }),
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
