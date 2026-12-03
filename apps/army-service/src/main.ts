import { MongoClient } from 'mongodb';
import { buildApp } from './app';
import { MongoArmyRepository } from './adapters/persistance/mongo-army-repository';

async function start() {
  const client = new MongoClient(process.env.MONGO_URL ?? 'mongodb://localhost:27017');
  await client.connect();
  const db = client.db(process.env.MONGO_DB ?? 'trench-crusade');

  const armyRepository = new MongoArmyRepository(db);
  const app = buildApp({ armyRepository });
  try {
    await app.listen({ port: 3000, host: '0.0.0.0' });
    console.log('Army Service listening on port 3000');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();
