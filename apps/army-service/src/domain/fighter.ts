export interface Fighter { name: string; ducats: number; }

export function createFighter(input: { name: string; ducats: number }): Fighter {
  return { name: input.name, ducats: input.ducats };
}
