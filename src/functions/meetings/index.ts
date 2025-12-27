import { Router } from 'express';
import { MeetingsController, authenticateToken } from '@organizasyon/meeting-nanaman-app-backend';

const router = Router();

// Apply auth middleware to all meeting routes
router.use(authenticateToken);

// Meeting routes
router.post('/meetings', MeetingsController.create);
router.post('/meetings/:meetingId/join', MeetingsController.join);
router.post('/meetings/:meetingId/leave', MeetingsController.leave);
router.get('/meetings/my-meetings', MeetingsController.getMyMeetings);
router.get('/meetings/:meetingId', MeetingsController.getMeeting);

export default router;