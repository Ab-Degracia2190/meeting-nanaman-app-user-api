import { Router } from 'express';
import { UsersController } from '@organizasyon/meeting-nanaman-app-backend';

const router = Router();
const usersController = new UsersController();

router.post('/auth/logout', usersController.logout.bind(usersController));

export default router;