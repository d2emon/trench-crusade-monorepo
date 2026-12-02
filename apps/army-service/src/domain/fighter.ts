export interface Fighter { name: string; ducats: number; }

export interface createFighterDTO {
  name: string;
  ducats: number;
}

export function createFighter(input: createFighterDTO): Fighter {
  if (input.ducats <= 0) {
    throw new Error('Fighter cost must be positive');
  }
  return { name: input.name, ducats: input.ducats };
}
