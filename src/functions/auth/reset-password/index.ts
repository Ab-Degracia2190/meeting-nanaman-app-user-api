import { Router } from 'express';
import { AuthController } from '@organizasyon/meeting-nanaman-app-backend';

const router = Router();
const authController = new AuthController();

router.post('/reset-password', authController.resetPassword.bind(authController));

export default router;