import { Router } from 'express';
import { connectDB } from '@organizasyon/meeting-nanaman-app-backend';
import mongoose from 'mongoose';

const router = Router();

router.post('/scripts/truncate', async (req, res) => {
  try {
    await connectDB();
    
    // Get all collections
    const db = mongoose.connection.db;
    if (!db) {
      throw new Error('Database connection not established');
    }
    
    const collections = await db.listCollections().toArray();
    
    // Drop each collection
    for (const collection of collections) {
      await db.dropCollection(collection.name);
      console.log(`Dropped collection: ${collection.name}`);
    }
    
    res.json({
      success: true,
      message: 'All collections truncated successfully'
    });
  } catch (error) {
    console.error('Error truncating database:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to truncate database',
      error: String(error)
    });
  }
});

export default router;