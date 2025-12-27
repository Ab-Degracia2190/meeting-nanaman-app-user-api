import { Router } from 'express';
import { UsersController, authenticateToken } from '@organizasyon/meeting-nanaman-app-backend';

const router = Router();
const usersController = new UsersController();

router.get('/profile', authenticateToken, async (req: any, res: any) => {
  try {
    await usersController.getProfile(req, res);
  } catch (err: any) {
    console.error('Error in getProfile:', err);
    res.status(500).json({ message: 'Internal server error', error: String(err) });
  }
});

export default router;