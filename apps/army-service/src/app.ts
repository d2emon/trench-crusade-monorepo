import Fastify, { FastifyInstance } from 'fastify';
import { createFighter } from './domain/fighter';

export function buildApp(): FastifyInstance {
  const app = Fastify({ logger: false });

  app.get('/health', async () => ({ status: 'ok' }));

  // Пример: возвращает демо-бойца
  app.get('/fighters/demo', async () => {
    const fighter = createFighter({ name: 'Trench Pilgrim', ducats: 30 });
    return fighter;
  });

  return app;
}
