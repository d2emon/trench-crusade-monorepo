import { calculateFighterCost, Fighter } from './fighter';

export interface Army {
  ducats: number;
  fighters: Fighter[];
}

export interface CreateArmyDTO {
  ducats: number;
  fighters?: Fighter[];
};

export interface RecruitFighterResultDTO {
  success: boolean;
  army: Army;
  totalCost: number;
};

export interface ValidateArmyResultDTO {
  isValid: boolean;
  errors: string[];
};

export function calculateArmyCost(army: Army) {
  return army.fighters.reduce((cost, f) => (cost + calculateFighterCost(f)), 0);
}

export function createArmy(createArmyDTO: CreateArmyDTO): Army {
  const fighters = createArmyDTO.fighters ?? [];
  return {
    ducats: createArmyDTO.ducats,
    fighters,
  };
}

export function recruitFighter(army: Army, fighter: Fighter): RecruitFighterResultDTO {
  const prevTotalCost = calculateArmyCost(army);
  const ducats = calculateFighterCost(fighter);
  const totalCost = prevTotalCost + ducats;
  if (totalCost > army.ducats) {
    return {
      success: false,
      army,
      totalCost: prevTotalCost,
    };
  }

  const fighters = [
    ...army.fighters,
    fighter,
  ];

  return {
    success: true,
    army: createArmy({
      ducats: army.ducats,
      fighters,
    }),
    totalCost,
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
