import { create } from 'zustand';
import type { Appointment, Provider } from '../types';
import { mockApi } from '../services/mockData';

interface AppointmentState {
  appointments: Appointment[];
  providers: Provider[];
  selectedDate: Date;
  selectedProvider: string | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchAppointments: () => Promise<void>;
  fetchAppointmentsByDate: (date: Date) => Promise<void>;
  fetchProviders: () => Promise<void>;
  setSelectedDate: (date: Date) => void;
  setSelectedProvider: (providerId: string | null) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
}

export const useAppointmentStore = create<AppointmentState>((set, get) => ({
  appointments: [],
  providers: [],
  selectedDate: new Date(),
  selectedProvider: null,
  isLoading: false,
  error: null,

  fetchAppointments: async () => {
    set({ isLoading: true, error: null });
    try {
      const appointments = await mockApi.getAppointments();
      set({ appointments, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch appointments', isLoading: false });
    }
  },

  fetchAppointmentsByDate: async (date: Date) => {
    set({ isLoading: true, error: null });
    try {
      const appointments = await mockApi.getAppointmentsByDate(date);
      set({ appointments, isLoading: false, selectedDate: date });
    } catch (error) {
      set({ error: 'Failed to fetch appointments', isLoading: false });
    }
  },

  fetchProviders: async () => {
    try {
      const providers = await mockApi.getProviders();
      set({ providers });
    } catch (error) {
      console.error('Failed to fetch providers:', error);
    }
  },

  setSelectedDate: (date: Date) => {
    set({ selectedDate: date });
    get().fetchAppointmentsByDate(date);
  },

  setSelectedProvider: (providerId: string | null) => {
    set({ selectedProvider: providerId });
  },

  updateAppointmentStatus: (id: string, status: Appointment['status']) => {
    set((state) => ({
      appointments: state.appointments.map((apt) =>
        apt.id === id ? { ...apt, status } : apt
      ),
    }));
  },
}));
