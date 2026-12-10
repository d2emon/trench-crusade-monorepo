// apps/army-service/src/integration/catalog-routes.int.spec.mts
import { FastifyInstance } from 'fastify';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
// import { MongoDBContainer, StartedMongoDBContainer } from '@testcontainers/mongodb';
// import { MongoClient, Db } from 'mongodb';
// import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { buildApp } from '../app';
import { MongoArmyRepository } from '../adapters/persistance/mongo-army-repository';
import { BattlekitItemSchema, UnitCatalogEntrySchema } from '../schemas/catalog.schemas';

describe('Catalog routes (integration)', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = buildApp({ armyRepository: {} as MongoArmyRepository });
    await app.ready();
  }, 60_000);

  afterAll(async () => {
    await app?.close();
  });

  it('GET /catalog/units возвращает непустой массив валидных юнитов', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/catalog/units',
    });

    expect(response.statusCode).toBe(200);

    const body = response.json();
    const parsed = z.array(UnitCatalogEntrySchema).safeParse(body);

    expect(parsed.success).toBe(true);
    if (!parsed.success) {
      console.error(parsed.error.format());
    }

    expect(parsed.data!.length).toBeGreaterThan(0);
    expect(parsed.data!.some((u) => u.category === 'Troop')).toBe(true);
    expect(parsed.data!.some((u) => u.category === 'Elite')).toBe(true);
  });

  it('GET /catalog/battlekit возвращает непустой массив валидного снаряжения', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/catalog/battlekit',
    });

    expect(response.statusCode).toBe(200);

    const body = response.json();
    const parsed = z.array(BattlekitItemSchema).safeParse(body);

    expect(parsed.success).toBe(true);
    if (!parsed.success) {
      console.error(parsed.error.format());
    }

    expect(parsed.data!.length).toBeGreaterThan(0);
    expect(parsed.data!.some((u) => u.type === 'Melee')).toBe(true);
    expect(parsed.data!.some((u) => u.type === 'Equipment')).toBe(true);
  });
});
