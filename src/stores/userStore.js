/**
 * User Management Store
 * Manages user profile and settings
 */

import { create } from 'zustand';
import { UserAPI } from '../services/api';

const useUserStore = create((set, get) => ({
  // State
  profile: null,
  isLoading: false,
  error: null,
  isUpdating: false,

  // Actions
  getUserProfile: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await UserAPI.getProfile();
      
      set({
        profile: response.user || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch profile',
      });
      throw error;
    }
  },

  updateProfile: async (profileData) => {
    set({ isUpdating: true, error: null });
    
    try {
      const response = await UserAPI.updateProfile(profileData);
      
      set({
        profile: { ...get().profile, ...profileData },
        isUpdating: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to update profile',
      });
      throw error;
    }
  },

  changePassword: async (passwordData) => {
    set({ isUpdating: true, error: null });
    
    try {
      const response = await UserAPI.changePassword(passwordData);
      set({ isUpdating: false, error: null });
      return response;
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to change password',
      });
      throw error;
    }
  },

  uploadAvatar: async (file) => {
    set({ isUpdating: true, error: null });
    
    try {
      const response = await UserAPI.uploadAvatar(file);
      
      set({
        profile: { ...get().profile, avatar: response.avatar || response.data?.avatar },
        isUpdating: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to upload avatar',
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
  clearProfile: () => set({ profile: null }),
}));

export default useUserStore;
