import { create } from 'zustand';
import type { Patient } from '../types';
import { mockApi } from '../services/mockData';

interface PatientState {
  patients: Patient[];
  selectedPatient: Patient | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;

  // Actions
  fetchPatients: () => Promise<void>;
  fetchPatient: (id: string) => Promise<void>;
  searchPatients: (query: string) => Promise<void>;
  setSearchQuery: (query: string) => void;
  clearSelectedPatient: () => void;
}

export const usePatientStore = create<PatientState>((set, get) => ({
  patients: [],
  selectedPatient: null,
  isLoading: false,
  error: null,
  searchQuery: '',

  fetchPatients: async () => {
    set({ isLoading: true, error: null });
    try {
      const patients = await mockApi.getPatients();
      set({ patients, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch patients', isLoading: false });
    }
  },

  fetchPatient: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const patient = await mockApi.getPatient(id);
      set({ selectedPatient: patient || null, isLoading: false });
    } catch (error) {
      set({ error: 'Failed to fetch patient', isLoading: false });
    }
  },

  searchPatients: async (query: string) => {
    if (query.length < 2) {
      const patients = await mockApi.getPatients();
      set({ patients, searchQuery: query });
      return;
    }

    set({ isLoading: true });
    try {
      const patients = await mockApi.searchPatients(query);
      set({ patients, isLoading: false, searchQuery: query });
    } catch (error) {
      set({ error: 'Search failed', isLoading: false });
    }
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  clearSelectedPatient: () => {
    set({ selectedPatient: null });
  },
}));
