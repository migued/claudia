import { Response } from 'express';
import { ConversationService } from '../services/conversation.service';
import { AuthRequest } from '../types';

const conversationService = new ConversationService();

export class ConversationController {
  async createConversation(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const { title } = req.body;
      const conversation = await conversationService.createConversation(req.userId, title);
      res.status(201).json(conversation);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async getConversations(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const conversations = await conversationService.getConversations(req.userId);
      res.json(conversations);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getConversationById(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const { id } = req.params;
      const conversation = await conversationService.getConversationById(id, req.userId);
      res.json(conversation);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  async updateConversation(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const { id } = req.params;
      const { title } = req.body;

      if (!title) {
        return res.status(400).json({ error: 'Title is required' });
      }

      const conversation = await conversationService.updateConversation(id, req.userId, title);
      res.json(conversation);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async deleteConversation(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const { id } = req.params;
      await conversationService.deleteConversation(id, req.userId);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
