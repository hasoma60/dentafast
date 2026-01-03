import { create } from 'zustand';
import type { DashboardStats } from '../types';
import { mockApi } from '../services/mockData';

interface DashboardState {
  stats: DashboardStats | null;
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;

  // Actions
  fetchDashboardStats: () => Promise<void>;
  refreshStats: () => Promise<void>;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  stats: null,
  isLoading: false,
  error: null,
  lastUpdated: null,

  fetchDashboardStats: async () => {
    set({ isLoading: true, error: null });
    try {
      const stats = await mockApi.getDashboardStats();
      set({
        stats,
        isLoading: false,
        lastUpdated: new Date(),
      });
    } catch (error) {
      set({ error: 'Failed to fetch dashboard stats', isLoading: false });
    }
  },

  refreshStats: async () => {
    // Don't show loading state for refresh
    try {
      const stats = await mockApi.getDashboardStats();
      set({
        stats,
        lastUpdated: new Date(),
      });
    } catch (error) {
      console.error('Failed to refresh stats:', error);
    }
  },
}));
