/**
 * Member Directory Store
 * Manages member directory data and operations
 */

import { create } from 'zustand';
import { MemberAPI } from '../services/api';

const useMemberStore = create((set, get) => ({
  // State
  members: [],
  filteredMembers: [],
  selectedMember: null,
  isLoading: false,
  error: null,
  searchTerm: '',
  sortBy: 'name',
  filterBy: 'all',

  // Actions
  getMembers: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await MemberAPI.getMembers();
      
      set({
        members: response.members || response.data || response,
        filteredMembers: response.members || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch members',
      });
      throw error;
    }
  },

  getMemberById: async (id) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await MemberAPI.getMemberById(id);
      
      set({
        selectedMember: response.member || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch member',
      });
      throw error;
    }
  },

  searchMembers: async (searchTerm) => {
    set({ isLoading: true, error: null, searchTerm });
    
    try {
      const response = await MemberAPI.searchMembers(searchTerm);
      
      set({
        filteredMembers: response.members || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to search members',
      });
      throw error;
    }
  },

  addMember: async (memberData) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await MemberAPI.addMember(memberData);
      
      set({
        members: [...get().members, response.member || response.data || response],
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to add member',
      });
      throw error;
    }
  },

  updateMember: async (id, memberData) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await MemberAPI.updateMember(id, memberData);
      
      set({
        members: get().members.map(member => 
          member.id === id ? { ...member, ...memberData } : member
        ),
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to update member',
      });
      throw error;
    }
  },

  deleteMember: async (id) => {
    set({ isLoading: true, error: null });
    
    try {
      await MemberAPI.deleteMember(id);
      
      set({
        members: get().members.filter(member => member.id !== id),
        isLoading: false,
        error: null,
      });
      
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to delete member',
      });
      throw error;
    }
  },

  // Local filtering and sorting
  filterMembers: (filterBy) => {
    set({ filterBy });
    const { members } = get();
    
    let filtered = members;
    
    if (filterBy !== 'all') {
      filtered = members.filter(member => member.status === filterBy);
    }
    
    set({ filteredMembers: filtered });
  },

  sortMembers: (sortBy) => {
    set({ sortBy });
    const { filteredMembers } = get();
    
    const sorted = [...filteredMembers].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'email':
          return a.email.localeCompare(b.email);
        case 'joinDate':
          return new Date(b.joinDate) - new Date(a.joinDate);
        default:
          return 0;
      }
    });
    
    set({ filteredMembers: sorted });
  },

  clearError: () => set({ error: null }),
  clearSelectedMember: () => set({ selectedMember: null }),
}));

export default useMemberStore;
