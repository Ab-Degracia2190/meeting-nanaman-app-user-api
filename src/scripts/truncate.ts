import 'dotenv/config';
import mongoose from 'mongoose';

const mongoUri = process.env.APP_MONGO_URI;
if (!mongoUri) {
  throw new Error('APP_MONGO_URI environment variable is not set');
}

async function truncateDatabase() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(mongoUri!);
    console.log('MongoDB connected');
    
    console.log('Truncating database...');
    
    // Get all collections
    const db = mongoose.connection.db;
    if (!db) {
      throw new Error('Database connection not established');
    }
    
    const collections = await db.listCollections().toArray();
    
    if (collections.length === 0) {
      console.log('No collections found to truncate.');
    } else {
      // Drop each collection
      for (const collection of collections) {
        await db.dropCollection(collection.name);
        console.log(`Dropped collection: ${collection.name}`);
      }
    }
    
    console.log('Database truncated successfully!');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Error truncating database:', error);
    try {
      await mongoose.disconnect();
    } catch {}
    process.exit(1);
  }
}

truncateDatabase();