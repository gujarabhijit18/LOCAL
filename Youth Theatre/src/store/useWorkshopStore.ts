import { create } from 'zustand';
import type { Workshop } from '../types';

interface WorkshopState {
  workshops: Workshop[];
  selectedWorkshop: Workshop | null;
  isLoading: boolean;
  error: string | null;
  setWorkshops: (workshops: Workshop[]) => void;
  setSelectedWorkshop: (workshop: Workshop | null) => void;
  addWorkshop: (workshop: Workshop) => void;
  updateWorkshop: (id: string, updates: Partial<Workshop>) => void;
  deleteWorkshop: (id: string) => void;
  filterWorkshops: (city?: string, type?: string) => Workshop[];
}

export const useWorkshopStore = create<WorkshopState>((set, get) => ({
  workshops: [],
  selectedWorkshop: null,
  isLoading: false,
  error: null,

  setWorkshops: (workshops) => set({ workshops }),

  setSelectedWorkshop: (workshop) => set({ selectedWorkshop: workshop }),

  addWorkshop: (workshop) => set((state) => ({
    workshops: [...state.workshops, workshop]
  })),

  updateWorkshop: (id, updates) => set((state) => ({
    workshops: state.workshops.map((w) =>
      w.id === id ? { ...w, ...updates } : w
    )
  })),

  deleteWorkshop: (id) => set((state) => ({
    workshops: state.workshops.filter((w) => w.id !== id)
  })),

  filterWorkshops: (city) => {
    const { workshops } = get();
    return workshops.filter((workshop) => {
      if (city && workshop.city !== city) return false;
      return true;
    });
  }
}));
