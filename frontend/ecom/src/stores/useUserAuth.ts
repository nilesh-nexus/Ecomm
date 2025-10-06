import { create } from 'zustand';

interface AuthState {
  user: any;
  isAuthenticated: boolean;
  setUser: (userData: any) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,

  setUser: (userData) => set({
    user: userData,
    isAuthenticated: true
  }),
  
  clearUser: () => set({
    user: null,
    isAuthenticated: false
  }),
}));
