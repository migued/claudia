import { create } from 'zustand';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

// Initialize from localStorage
const token = localStorage.getItem('token');
const userString = localStorage.getItem('user');
const initialUser = userString ? JSON.parse(userString) : null;

export const useAuthStore = create<AuthState>((set) => ({
  user: initialUser,
  token: token,
  isAuthenticated: !!token,
  setAuth: (user: User, token: string) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    set({ user, token, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ user: null, token: null, isAuthenticated: false });
  },
}));
