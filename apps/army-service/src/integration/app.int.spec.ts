import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { FastifyInstance } from 'fastify';
import { MongoDBContainer, StartedMongoDBContainer } from '@testcontainers/mongodb';
import { MongoClient, Db } from 'mongodb';
import { randomUUID } from 'node:crypto';
import { buildApp } from '../app';
import { MongoArmyRepository } from '../adapters/persistance/mongo-army-repository';

describe('Health route', () => {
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

  it('GET /health возвращает 200 и статус ok', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/health',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: 'ok' });
  });
});

describe('Fighter route', () => {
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

  it('GET /fighters/demo возвращает бойца', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/fighters/demo',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({
      name: 'Trench Pilgrim',
      ducats: 30,
    });
  });
});
