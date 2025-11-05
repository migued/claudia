import { Response } from 'express';
import { MessageService } from '../services/message.service';
import { AuthRequest } from '../types';
import { LLMService } from '../services/llm.service';

const messageService = new MessageService();
const llmService = new LLMService();

export class MessageController {
  async getMessages(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const { conversationId } = req.params;
      const messages = await messageService.getMessages(conversationId, req.userId);
      res.json(messages);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async sendMessage(req: AuthRequest, res: Response) {
    try {
      if (!req.userId) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const { conversationId, content, model } = req.body;

      if (!conversationId || !content) {
        return res.status(400).json({ error: 'Conversation ID and content are required' });
      }

      // Create user message
      const userMessage = await messageService.createMessage(
        conversationId,
        'user',
        content
      );

      // Get conversation history
      const messages = await messageService.getMessages(conversationId, req.userId);

      // Set up SSE headers for streaming
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      let assistantMessageContent = '';

      // Stream response from LLM
      await llmService.streamCompletion(
        messages.map(m => ({ role: m.role as 'user' | 'assistant', content: m.content })),
        model || 'gpt-3.5-turbo',
        (chunk) => {
          assistantMessageContent += chunk;
          res.write(`data: ${JSON.stringify({ type: 'chunk', content: chunk })}\n\n`);
        }
      );

      // Save assistant message
      const assistantMessage = await messageService.createMessage(
        conversationId,
        'assistant',
        assistantMessageContent,
        model
      );

      // Send completion event
      res.write(`data: ${JSON.stringify({ type: 'done', message: assistantMessage })}\n\n`);
      res.end();
    } catch (error: any) {
      console.error('Error sending message:', error);
      res.write(`data: ${JSON.stringify({ type: 'error', error: error.message })}\n\n`);
      res.end();
    }
  }
}
