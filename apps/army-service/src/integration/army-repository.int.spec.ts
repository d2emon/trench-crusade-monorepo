import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { MongoDBContainer, StartedMongoDBContainer } from '@testcontainers/mongodb';
import { MongoClient, Db } from 'mongodb';
import { randomUUID } from 'node:crypto';
import { MongoArmyRepository } from '../adapters/persistance/mongo-army-repository';
import { createArmy, recruitFighter } from '../domain/army';
import { createUnitFromCatalog } from '../domain/fighter';

describe('MongoArmyRepository (integration)', () => {
  let container: StartedMongoDBContainer;
  let client: MongoClient;
  let db: Db;
  let repository: MongoArmyRepository;

  beforeAll(async () => {
    // Запускаем реальный MongoDB в Docker
    container = await new MongoDBContainer('mongo:7').start();
    const uri = `${container.getConnectionString()}?directConnection=true`;
    client = new MongoClient(uri);
    await client.connect();
    // Случайная БД для изоляции от других тестов
    db = client.db(randomUUID());
    repository = new MongoArmyRepository(db);
  }, 60_000); // таймаут на запуск контейнера

  afterAll(async () => {
    await client?.close();
    await container?.stop();
  });

  it('должен сохранять армию и загружать её по ID с теми же данными', async () => {
    // 1. Создаём армию через use-case (как в вашем домене)
    let army = createArmy({ ducats: 700 });
    const recruitResult = recruitFighter(army, createUnitFromCatalog('Trench Pilgrim', 'Trench Pilgrim'));
    army = recruitResult.army;

    // 2. Сохраняем в MongoDB
    const saved = await repository.save(army);
    expect(saved.id).toBeDefined();

    // 3. Загружаем по ID
    const loaded = await repository.findById(saved.id);

    // 4. Проверяем, что данные совпадают
    expect(loaded).not.toBeNull();
    expect(loaded!.ducats).toBe(700);
    expect(loaded!.fighters).toHaveLength(1);
    expect(loaded!.fighters[0].name).toBe('Trench Pilgrim');
    expect(loaded!.fighters[0].ducats).toBe(30);
  });
});
