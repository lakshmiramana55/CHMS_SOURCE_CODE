/**
 * Follow System Store
 * Manages follow/unfollow functionality
 */

import { create } from 'zustand';
import { FollowAPI } from '../services/api';

const useFollowStore = create((set, get) => ({
  // State
  followedMembers: [],
  followers: [],
  following: [],
  isLoading: false,
  error: null,
  isUpdating: false,

  // Actions
  getFollowedMembers: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await FollowAPI.getFollowedMembers();
      
      set({
        followedMembers: response.members || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch followed members',
      });
      throw error;
    }
  },

  followMember: async (id) => {
    set({ isUpdating: true, error: null });
    
    try {
      const response = await FollowAPI.followMember(id);
      
      set({
        followedMembers: [...get().followedMembers, response.member || response.data || response],
        isUpdating: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to follow member',
      });
      throw error;
    }
  },

  unfollowMember: async (id) => {
    set({ isUpdating: true, error: null });
    
    try {
      await FollowAPI.unfollowMember(id);
      
      set({
        followedMembers: get().followedMembers.filter(member => member.id !== id),
        isUpdating: false,
        error: null,
      });
      
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to unfollow member',
      });
      throw error;
    }
  },

  getFollowers: async (id) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await FollowAPI.getFollowers(id);
      
      set({
        followers: response.followers || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch followers',
      });
      throw error;
    }
  },

  getFollowing: async (id) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await FollowAPI.getFollowing(id);
      
      set({
        following: response.following || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch following',
      });
      throw error;
    }
  },

  // Helper methods
  isFollowing: (id) => {
    return get().followedMembers.some(member => member.id === id);
  },

  clearError: () => set({ error: null }),
}));

export default useFollowStore;
