import axios from 'axios';
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  Conversation,
  Message,
  CreateConversationRequest,
} from '../types';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (data: RegisterRequest) =>
    api.post<AuthResponse>('/auth/register', data),

  login: (data: LoginRequest) =>
    api.post<AuthResponse>('/auth/login', data),

  getCurrentUser: () =>
    api.get('/auth/me'),
};

// Conversations API
export const conversationsAPI = {
  getAll: () =>
    api.get<Conversation[]>('/conversations'),

  getById: (id: string) =>
    api.get<Conversation>(`/conversations/${id}`),

  create: (data: CreateConversationRequest) =>
    api.post<Conversation>('/conversations', data),

  update: (id: string, title: string) =>
    api.patch<Conversation>(`/conversations/${id}`, { title }),

  delete: (id: string) =>
    api.delete(`/conversations/${id}`),
};

// Messages API
export const messagesAPI = {
  getByConversation: (conversationId: string) =>
    api.get<Message[]>(`/messages/${conversationId}`),
};

// Streaming message API
export const sendMessageStream = async (
  conversationId: string,
  content: string,
  model: string,
  onChunk: (chunk: string) => void,
  onDone: (message: Message) => void,
  onError: (error: string) => void
) => {
  const token = localStorage.getItem('token');

  try {
    const response = await fetch(`${API_URL}/messages/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ conversationId, content, model }),
    });

    if (!response.ok) {
      throw new Error('Failed to send message');
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();

    if (!reader) {
      throw new Error('No reader available');
    }

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = JSON.parse(line.slice(6));

          if (data.type === 'chunk') {
            onChunk(data.content);
          } else if (data.type === 'done') {
            onDone(data.message);
          } else if (data.type === 'error') {
            onError(data.error);
          }
        }
      }
    }
  } catch (error: any) {
    onError(error.message || 'Failed to send message');
  }
};

export default api;
