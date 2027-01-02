import { MongoClient, MongoClientOptions } from "mongodb";

if (!process.env.MONGODB_URI) {
  throw new Error('Invalid/Missing environment variable: "MONGODB_URI"');
}

const uri = process.env.MONGODB_URI;
const options: MongoClientOptions = {
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 5000,
  maxPoolSize: 10,
};

const globalWithMongo = global as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

export function getMongoClientPromise(): Promise<MongoClient> {
  if (!globalWithMongo._mongoClientPromise) {
    const client = new MongoClient(uri, options);
    const promise = client.connect().catch((err) => {
      // Clear cached promise on failure so subsequent requests retry cleanly
      globalWithMongo._mongoClientPromise = undefined;
      throw err;
    });
    globalWithMongo._mongoClientPromise = promise;
  }
  return globalWithMongo._mongoClientPromise;
}

const clientPromise = getMongoClientPromise();
export default clientPromise;
