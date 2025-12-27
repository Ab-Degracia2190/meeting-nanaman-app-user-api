import { Router } from 'express';
import { UsersController } from '@organizasyon/meeting-nanaman-app-backend';

const router = Router();
const usersController = new UsersController();

router.post('/auth/login', usersController.login.bind(usersController));

export default router;