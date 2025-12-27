import { Router } from 'express';
import { HealthController } from '@organizasyon/meeting-nanaman-app-backend';

const healthController = new HealthController();
const router = Router();

// Health check routes for both root and /api endpoints
router.get('/health', healthController.healthCheck.bind(healthController));
router.get('/', healthController.healthCheck.bind(healthController));

export default router;