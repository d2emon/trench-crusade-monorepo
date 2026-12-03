import { Db, ObjectId } from 'mongodb';
import { Army, createArmy } from '../../domain/army';
import { Fighter } from '../../domain/fighter';

interface ArmyDocument {
  _id?: ObjectId;
  ducats: number;
  fighters: Array<Fighter>;
}

export class MongoArmyRepository {
  private collection;

  constructor(db: Db) {
    this.collection = db.collection<ArmyDocument>('armies');
  }

  async save(army: Army): Promise<Army & { id: string }> {
    const doc: ArmyDocument = {
      ducats: army.ducatsLeft,
      fighters: army.fighters,
    };
    const result = await this.collection.insertOne(doc);
    return {
      ...army,
      id: result.insertedId.toHexString(),
    };
  }

  async findById(id: string): Promise<Army | null> {
    const doc = await this.collection.findOne({ _id: new ObjectId(id) });
    if (!doc) return null;
    return createArmy({
      ducats: doc.ducats,
      fighters: doc.fighters,
    });
  }
};
