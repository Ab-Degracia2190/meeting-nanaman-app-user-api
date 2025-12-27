import { Router } from 'express';
import { connectDB, runSeeders } from '@organizasyon/meeting-nanaman-app-backend';

const router = Router();

router.post('/seeders/run', async (req, res) => {
  try {
    console.log('Running seeders via API call...');
    await connectDB();
    await runSeeders();
    
    res.json({
      success: true,
      message: 'Seeders executed successfully'
    });
  } catch (error) {
    console.error('Error running seeders:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to run seeders',
      error: String(error)
    });
  }
});

export default router;