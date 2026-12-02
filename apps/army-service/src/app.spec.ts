import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { FastifyInstance } from 'fastify';
import { buildApp } from './app';

describe('Health route', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = buildApp();
    await app.ready(); // дожидаемся загрузки всех плагинов и маршрутов
  });

  afterAll(async () => {
    await app.close(); // закрываем соединения после тестов
  });

  it('GET /health возвращает 200 и статус ok', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/health',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: 'ok' });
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
