/**
 * Authentication Store
 * Manages authentication state and user data
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthAPI } from '../services/api';

const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Actions
      login: async (credentials) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await AuthAPI.login(credentials);
          
          // Extract token from response data
          const token = response.data?.token || response.token;
          const user = response.data?.user || response.user;
          
          // Store token in localStorage for httpMethods to use
          if (token) {
            localStorage.setItem('token', token);
          }
          
          set({
            user: user,
            token: token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          
          return response;
        } catch (error) {
          set({
            isLoading: false,
            error: error.message || 'Login failed',
          });
          throw error;
        }
      },

      logout: async () => {
        set({ isLoading: true });
        
        try {
          await AuthAPI.logout();
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          // Clear token from localStorage
          localStorage.removeItem('token');
          
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        }
      },

      register: async (userData) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await AuthAPI.register(userData);
          
          // Extract token from response data
          const token = response.data?.token || response.token;
          const user = response.data?.user || response.user;
          
          // Store token in localStorage for httpMethods to use
          if (token) {
            localStorage.setItem('token', token);
          }
          
          set({
            user: user,
            token: token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          
          return response;
        } catch (error) {
          set({
            isLoading: false,
            error: error.message || 'Registration failed',
          });
          throw error;
        }
      },

      refreshToken: async () => {
        set({ isLoading: true });
        
        try {
          const response = await AuthAPI.refreshToken();
          
          // Extract token from response data
          const token = response.data?.token || response.token;
          
          // Store token in localStorage for httpMethods to use
          if (token) {
            localStorage.setItem('token', token);
          }
          
          set({
            token: token,
            isLoading: false,
            error: null,
          });
          
          return response;
        } catch (error) {
          set({
            isLoading: false,
            error: error.message || 'Token refresh failed',
          });
          throw error;
        }
      },

      forgotPassword: async (email) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await AuthAPI.forgotPassword(email);
          set({ isLoading: false, error: null });
          return response;
        } catch (error) {
          set({
            isLoading: false,
            error: error.message || 'Password reset request failed',
          });
          throw error;
        }
      },

      resetPassword: async (token, newPassword) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await AuthAPI.resetPassword(token, newPassword);
          set({ isLoading: false, error: null });
          return response;
        } catch (error) {
          set({
            isLoading: false,
            error: error.message || 'Password reset failed',
          });
          throw error;
        }
      },

      clearError: () => set({ error: null }),

      // Initialize from localStorage
      initializeAuth: () => {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');
        
        if (token && user) {
          set({
            token,
            user: JSON.parse(user),
            isAuthenticated: true,
          });
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useAuthStore;
