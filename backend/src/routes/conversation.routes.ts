import { Router } from 'express';
import { ConversationController } from '../controllers/conversation.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();
const conversationController = new ConversationController();

// All routes are protected
router.use(authenticateToken);

router.post('/', (req, res) => conversationController.createConversation(req, res));
router.get('/', (req, res) => conversationController.getConversations(req, res));
router.get('/:id', (req, res) => conversationController.getConversationById(req, res));
router.patch('/:id', (req, res) => conversationController.updateConversation(req, res));
router.delete('/:id', (req, res) => conversationController.deleteConversation(req, res));

export default router;
