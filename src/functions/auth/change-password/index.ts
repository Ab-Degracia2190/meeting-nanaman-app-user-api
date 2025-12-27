import { Router } from 'express';
import { AuthController, authenticateToken } from '@organizasyon/meeting-nanaman-app-backend';

const router = Router();
const authController = new AuthController();

router.post('/change-password', authenticateToken, async (req: any, res: any) => {
  try {
    await authController.changePassword(req, res);
  } catch (err: any) {
    console.error('Error in changePassword:', err);
    res.status(500).json({ message: 'Internal server error', error: String(err) });
  }
});

export default router;