/**
 * Family Management Store
 * Manages family data and operations
 */

import { create } from 'zustand';
import { FamilyAPI } from '../services/api';

const useFamilyStore = create((set, get) => ({
  // State
  myFamily: null,
  familyMembers: [],
  familyTree: null,
  familyEvents: [],
  familyPhotos: [],
  familyFinance: null,
  isLoading: false,
  error: null,
  isUpdating: false,

  // Actions
  getMyFamily: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await FamilyAPI.getMyFamily();
      
      set({
        myFamily: response.family || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch family data',
      });
      throw error;
    }
  },

  getFamilyMembers: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await FamilyAPI.getFamilyMembers();
      
      set({
        familyMembers: response.members || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch family members',
      });
      throw error;
    }
  },

  addFamilyMember: async (memberData) => {
    set({ isUpdating: true, error: null });
    
    try {
      const response = await FamilyAPI.addFamilyMember(memberData);
      
      set({
        familyMembers: [...get().familyMembers, response.member || response.data || response],
        isUpdating: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to add family member',
      });
      throw error;
    }
  },

  updateFamilyMember: async (id, memberData) => {
    set({ isUpdating: true, error: null });
    
    try {
      const response = await FamilyAPI.updateFamilyMember(id, memberData);
      
      set({
        familyMembers: get().familyMembers.map(member => 
          member.id === id ? { ...member, ...memberData } : member
        ),
        isUpdating: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to update family member',
      });
      throw error;
    }
  },

  deleteFamilyMember: async (id) => {
    set({ isUpdating: true, error: null });
    
    try {
      await FamilyAPI.deleteFamilyMember(id);
      
      set({
        familyMembers: get().familyMembers.filter(member => member.id !== id),
        isUpdating: false,
        error: null,
      });
      
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to delete family member',
      });
      throw error;
    }
  },

  getFamilyTree: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await FamilyAPI.getFamilyTree();
      
      set({
        familyTree: response.tree || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch family tree',
      });
      throw error;
    }
  },

  getFamilyEvents: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await FamilyAPI.getFamilyEvents();
      
      set({
        familyEvents: response.events || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch family events',
      });
      throw error;
    }
  },

  getFamilyPhotos: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await FamilyAPI.getFamilyPhotos();
      
      set({
        familyPhotos: response.photos || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch family photos',
      });
      throw error;
    }
  },

  uploadFamilyPhoto: async (file, additionalData = {}) => {
    set({ isUpdating: true, error: null });
    
    try {
      const response = await FamilyAPI.uploadFamilyPhoto(file, additionalData);
      
      set({
        familyPhotos: [...get().familyPhotos, response.photo || response.data || response],
        isUpdating: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to upload family photo',
      });
      throw error;
    }
  },

  getFamilyFinance: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await FamilyAPI.getFamilyFinance();
      
      set({
        familyFinance: response.finance || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch family finance',
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));

export default useFamilyStore;
