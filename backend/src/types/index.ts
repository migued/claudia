import { Request } from 'express';

export interface AuthRequest extends Request {
  userId?: string;
}

export interface UserPayload {
  id: string;
  email: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface CreateConversationRequest {
  title?: string;
}

export interface SendMessageRequest {
  conversationId: string;
  content: string;
  model?: string;
}
