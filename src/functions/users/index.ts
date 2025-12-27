import { Router } from 'express';
import { UsersController } from '@organizasyon/meeting-nanaman-app-backend';

const router = Router();
const usersController = new UsersController();

router.get('/users/search', usersController.searchUsers.bind(usersController));

export default router;
