// apps/army-service/src/schemas/catalog.schemas.ts
import { z } from 'zod';

export const UnitProfileSchema = z.object({
  movement: z.string(),
  ranged: z.string(),
  melee: z.string(),
  armour: z.number(),
  base: z.string(),
});

export const UnitCatalogEntrySchema = z.object({
  name: z.string().min(1),
  ducats: z.number().positive(),
  profile: UnitProfileSchema,
  category: z.enum(['Troop', 'Elite']),
  keywords: z.array(z.string()),
  isLeader: z.boolean(),
  abilities: z.array(z.string()),
});

export const BattlekitItemSchema = z.object({
  name: z.string().min(1),
  ducats: z.number().positive(),
  type: z.enum(['Melee', 'Equipment']),
});
