import { create } from 'zustand';
import type { ReactNode } from 'react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

interface Modal {
  id: string;
  isOpen: boolean;
  content: ReactNode;
  title?: string;
}

interface UIState {
  isLoading: boolean;
  toasts: Toast[];
  modals: Modal[];
  setLoading: (loading: boolean) => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  openModal: (modal: Omit<Modal, 'id' | 'isOpen'>) => void;
  closeModal: (id: string) => void;
  closeAllModals: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isLoading: false,
  toasts: [],
  modals: [],

  setLoading: (loading) => set({ isLoading: loading }),

  addToast: (toast) => {
    const id = Date.now().toString();
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id }]
    }));

    // Auto remove toast after duration
    const duration = toast.duration || 3000;
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id)
      }));
    }, duration);
  },

  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter((t) => t.id !== id)
  })),

  openModal: (modal) => {
    const id = Date.now().toString();
    set((state) => ({
      modals: [...state.modals, { ...modal, id, isOpen: true }]
    }));
  },

  closeModal: (id) => set((state) => ({
    modals: state.modals.map((m) =>
      m.id === id ? { ...m, isOpen: false } : m
    )
  })),

  closeAllModals: () => set({ modals: [] })
}));
