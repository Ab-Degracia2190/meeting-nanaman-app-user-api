import { Router } from 'express';
import { AuthController } from '@organizasyon/meeting-nanaman-app-backend';

const router = Router();
const authController = new AuthController();

// Passkey registration
router.post('/auth/passkeys/register/initiate', authController.registerPasskey.bind(authController));
router.post('/auth/passkeys/register/complete', authController.completePasskeyRegistration.bind(authController));

// Passkey authentication
router.post('/auth/passkeys/login/initiate', authController.authenticatePasskey.bind(authController));
router.post('/auth/passkeys/login/complete', authController.verifyPasskey.bind(authController));

// Passkey management
router.get('/auth/passkeys/:user_id', authController.getPasskeys.bind(authController));
router.delete('/auth/passkey/:passkeyId', authController.deletePasskey.bind(authController));

export default router;