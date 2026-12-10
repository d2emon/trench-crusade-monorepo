import Fastify, { FastifyInstance } from 'fastify';
import { calculateFighterCost, createFighter } from './domain/fighter';
import { MongoArmyRepository } from './adapters/persistance/mongo-army-repository';
import { calculateArmyCost, createArmy, recruitFighter } from './domain/army';
import { loadBattlekitCatalog, loadUnitCatalog } from './adapters/catalog/catalog-loader';

export interface AppDependencies {
  armyRepository: MongoArmyRepository;
}

export function buildApp(deps: AppDependencies): FastifyInstance {
  const app = Fastify({ logger: false });

  app.get('/health', async () => ({ status: 'ok' }));

  // Пример: возвращает демо-бойца
  app.get('/fighters/demo', async () => {
    const fighter = createFighter({
      id: 'P1',
      name: 'Trench Pilgrim',
      ducats: 30,
    });
    return fighter;
  });

  app.post('/armies', async (request, reply) => {
    const army = createArmy({ ducats: 700 });
    const result = await deps.armyRepository.save(army)
    return reply.status(200).send(result);
  });

  app.get<{
    Params: { id: string },
  }>('/armies/:id', async (request, reply) => {
    const armyId = request.params.id;

    const army = await deps.armyRepository.findById(armyId);
    if (!army) {
      return reply.status(404).send({ message: 'Army not found' });
    }

    const totalCost = calculateArmyCost(army);

    return reply.status(200).send({
      ...army,
      totalCost,
      remainingDucats: army.ducats - totalCost,
    });
  });

  app.post<{
    Params: { id: string },
    Body: {
      name: string;
      ducats: number;
    },
  }>('/armies/:id/fighter', async (request, reply) => {
    const armyId = request.params.id;

    const fighterData = request.body;
    const fighter = createFighter(fighterData);

    const army = await deps.armyRepository.findById(armyId);
    if (!army) {
      return reply.status(404).send({ message: 'Army not found' });
    }

    const totalCost = calculateArmyCost(army)
    const ducats = calculateFighterCost(fighter);
    if (totalCost + ducats > army.ducats) {
      return reply.status(400).send({ message: 'Insufficent budget' });
    }

    const recruitResult = recruitFighter(army, fighter);
    if (!recruitResult.success) {
      return reply.status(400).send({ message: 'Cannot recruit fighter' });
    }

    await deps.armyRepository.update(armyId, recruitResult.army)
    return reply.status(201).send({
      ...recruitResult.army,
      totalCost: recruitResult.totalCost,
    });
  });

  app.get('/catalog/units', async (request, reply) => {
    const catalog = loadUnitCatalog();
    return reply.status(200).send(catalog);
  });

  app.get('/catalog/battlekit', async (request, reply) => {
    const catalog = loadBattlekitCatalog();
    return reply.status(200).send(catalog);
  });

  return app;
}
