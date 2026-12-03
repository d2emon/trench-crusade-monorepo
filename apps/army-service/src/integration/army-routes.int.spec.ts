// apps/army-service/src/integration/army-routes.int.spec.mts
import { FastifyInstance } from 'fastify';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { MongoDBContainer, StartedMongoDBContainer } from '@testcontainers/mongodb';
import { MongoClient, Db } from 'mongodb';
import { randomUUID } from 'node:crypto';
import { buildApp } from '../app';
import { MongoArmyRepository } from '../adapters/persistance/mongo-army-repository';
import { TRENCH_PILGRIM_PROFILE, WAR_PROPHET_PROFILE } from '../domain/unit-profiles';

describe('Army routes (integration)', () => {
  let container: StartedMongoDBContainer;
  let client: MongoClient;
  let db: Db;
  let repository: MongoArmyRepository;
  let app: FastifyInstance;

  beforeAll(async () => {
    // 1. Запускаем MongoDB с directConnection для обхода проблемы с replica set
    container = await new MongoDBContainer('mongo:7').start();
    client = new MongoClient(container.getConnectionString() + '?directConnection=true');
    await client.connect();
    db = client.db(randomUUID()); // изоляция тестов
    repository = new MongoArmyRepository(db);

    // 2. Собираем приложение, внедряя репозиторий
    app = buildApp({ armyRepository: repository });
    await app.ready();
  }, 60_000);

  afterAll(async () => {
    await app?.close();
    await client?.close();
    await container?.stop();
  });

  it('POST /armies создать пустую варбанду с бюджетом 700', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/armies',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({
      ducats: 700,
      fighters: [],
    });
  });

  // === POST /armies/:id/fighter ===
  it('должен добавлять бойца в армию и обновлять общую стоимость', async () => {
    // Сначала создаём армию напрямую через репозиторий (или через POST /armies, если есть)
    const army = {
      ducats: 700,
      ducatsLeft: 700,
      fighters: [],
    };
    const saved = await repository.save(army);

    const response = await app.inject({
      method: 'POST',
      url: `/armies/${saved.id}/fighter`,
      payload: { name: 'Trench Pilgrim', ducats: 30 },
    });

    expect(response.statusCode).toBe(201);
    const body = response.json();
    expect(body.fighters).toHaveLength(1);
    expect(body.fighters[0].name).toBe('Trench Pilgrim');
    // Общая стоимость = сумма ducats бойцов (если так задумано в вашем домене)
    expect(body.totalCost).toBe(30);
  });

  it('должен возвращать 400, если бюджета недостаточно', async () => {
    // Армия с бюджетом 20, боец стоит 30
    const saved = await repository.save({ ducats: 700, ducatsLeft: 20, fighters: [] });

    const response = await app.inject({
      method: 'POST',
      url: `/armies/${saved.id}/fighter`,
      payload: { name: 'Trench Pilgrim', ducats: 30 },
    });

    expect(response.statusCode).toBe(400);
    expect(response.json().message).toMatch(/budget|ducats/i);
  });

  it('должен возвращать 404 для несуществующей армии', async () => {
    const response = await app.inject({
      method: 'POST',
      url: `/armies/000000000000000000000000/fighter`,
      payload: { name: 'Trench Pilgrim', ducats: 30 },
    });

    expect(response.statusCode).toBe(404);
  });

  // === GET /armies/:id ===
  it('должен возвращать армию с общей стоимостью и списком бойцов', async () => {
    const saved = await repository.save({
      ducats: 700,
      ducatsLeft: 700,
      fighters: [
        {
          id: 'P1',
          name: 'Trench Pilgrim',
          ducats: 30,
          profile: TRENCH_PILGRIM_PROFILE,
          category: 'Troop',
          keywords: [],
          isLeader: false,
          abilities: [],
          battlekit: [],
        },
        {
          id: 'P2',
          name: 'War Prophet',
          ducats: 80,
          profile: WAR_PROPHET_PROFILE,
          category: 'Elite',
          keywords: [],
          isLeader: true,
          abilities: [],
          battlekit: [],
        },
      ],
    });

    const response = await app.inject({
      method: 'GET',
      url: `/armies/${saved.id}`,
    });

    expect(response.statusCode).toBe(200);
    const body = response.json();
    expect(body.fighters).toHaveLength(2);
    expect(body.fighters[0].name).toBe('Trench Pilgrim');
    expect(body.fighters[1].name).toBe('War Prophet');
    expect(body.totalCost).toBe(110); // 30 + 80
    expect(body.remainingDucats).toBe(590); // 700 - 110
  });

  it('должен возвращать 404 для несуществующей армии', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/armies/000000000000000000000000',
    });

    expect(response.statusCode).toBe(404);
  });
});
