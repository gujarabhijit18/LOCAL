import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        
        // Mock authentication
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (email === 'admin@youththeatre.org' && password === 'admin123') {
          set({
            user: { id: '1', email, name: 'Admin User', role: 'admin' },
            isAuthenticated: true,
            isLoading: false
          });
          return true;
        } else if (email && password.length >= 6) {
          set({
            user: { id: '2', email, name: 'User', role: 'user' },
            isAuthenticated: true,
            isLoading: false
          });
          return true;
        }
        
        set({ isLoading: false });
        return false;
      },

      register: async (name: string, email: string, _password: string) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        set({
          user: { id: Date.now().toString(), email, name, role: 'user' },
          isAuthenticated: true,
          isLoading: false
        });
        return true;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      }
    }),
    {
      name: 'auth-storage'
    }
  )
);
