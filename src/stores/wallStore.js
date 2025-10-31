/**
 * Wall of Wonder Store
 * Manages posts and content
 */

import { create } from 'zustand';
import { WallOfWonderAPI } from '../services/api';

const useWallStore = create((set, get) => ({
  // State
  posts: [],
  selectedPost: null,
  comments: [],
  isLoading: false,
  error: null,
  isUpdating: false,
  selectedCategory: 'all',

  // Actions
  getPosts: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await WallOfWonderAPI.getPosts();
      
      set({
        posts: response.posts || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch posts',
      });
      throw error;
    }
  },

  getPostById: async (id) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await WallOfWonderAPI.getPostById(id);
      
      set({
        selectedPost: response.post || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch post',
      });
      throw error;
    }
  },

  createPost: async (postData) => {
    set({ isUpdating: true, error: null });
    
    try {
      const response = await WallOfWonderAPI.createPost(postData);
      
      set({
        posts: [response.post || response.data || response, ...get().posts],
        isUpdating: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to create post',
      });
      throw error;
    }
  },

  updatePost: async (id, postData) => {
    set({ isUpdating: true, error: null });
    
    try {
      const response = await WallOfWonderAPI.updatePost(id, postData);
      
      set({
        posts: get().posts.map(post => 
          post.id === id ? { ...post, ...postData } : post
        ),
        isUpdating: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to update post',
      });
      throw error;
    }
  },

  deletePost: async (id) => {
    set({ isUpdating: true, error: null });
    
    try {
      await WallOfWonderAPI.deletePost(id);
      
      set({
        posts: get().posts.filter(post => post.id !== id),
        isUpdating: false,
        error: null,
      });
      
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to delete post',
      });
      throw error;
    }
  },

  likePost: async (id) => {
    set({ isUpdating: true, error: null });
    
    try {
      const response = await WallOfWonderAPI.likePost(id);
      
      set({
        posts: get().posts.map(post => 
          post.id === id 
            ? { 
                ...post, 
                isLiked: !post.isLiked,
                likes: post.isLiked ? post.likes - 1 : post.likes + 1
              } 
            : post
        ),
        isUpdating: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to like post',
      });
      throw error;
    }
  },

  getComments: async (postId) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await WallOfWonderAPI.getComments(postId);
      
      set({
        comments: response.comments || response.data || response,
        isLoading: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to fetch comments',
      });
      throw error;
    }
  },

  addComment: async (postId, commentData) => {
    set({ isUpdating: true, error: null });
    
    try {
      const response = await WallOfWonderAPI.addComment(postId, commentData);
      
      set({
        comments: [...get().comments, response.comment || response.data || response],
        isUpdating: false,
        error: null,
      });
      
      return response;
    } catch (error) {
      set({
        isUpdating: false,
        error: error.message || 'Failed to add comment',
      });
      throw error;
    }
  },

  // Local filtering
  filterPostsByCategory: (category) => {
    set({ selectedCategory: category });
    const { posts } = get();
    
    if (category === 'all') {
      set({ posts });
    } else {
      const filtered = posts.filter(post => post.type === category);
      set({ posts: filtered });
    }
  },

  clearError: () => set({ error: null }),
  clearSelectedPost: () => set({ selectedPost: null }),
  clearComments: () => set({ comments: [] }),
}));

export default useWallStore;
