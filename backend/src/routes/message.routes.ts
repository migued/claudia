import { Router } from 'express';
import { MessageController } from '../controllers/message.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();
const messageController = new MessageController();

// All routes are protected
router.use(authenticateToken);

router.get('/:conversationId', (req, res) => messageController.getMessages(req, res));
router.post('/send', (req, res) => messageController.sendMessage(req, res));

export default router;
