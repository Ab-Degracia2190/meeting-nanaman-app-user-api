import { Router } from 'express';
import healthRoutes from './health';
import modulesRoutes from './modules';
import scriptsRoutes from './scripts';
import seedersRoutes from './seeders';
import authRoutes from './auth';
import profileRoutes from './profile';
import meetingsRoutes from './meetings';
import usersRoutes from './users';

const router = Router();

// Routes
router.use(healthRoutes);
router.use(modulesRoutes);
router.use(scriptsRoutes);
router.use(seedersRoutes);
router.use(authRoutes);
router.use(profileRoutes);
router.use(meetingsRoutes);
router.use(usersRoutes);

export default router;