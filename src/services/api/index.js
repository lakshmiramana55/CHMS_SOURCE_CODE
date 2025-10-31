/**
 * API Service Index
 * Main export for all API services
 */

import ApiCalls from './apiCalls';
import apiService from './httpMethods';
import { API_ENDPOINTS } from './config';
import BASE_URL from './config';

// Export everything
export default ApiCalls;
export { ApiCalls, apiService, API_ENDPOINTS, BASE_URL };

// Export individual API groups for convenience
export const AuthAPI = {
  login: ApiCalls.login,
  logout: ApiCalls.logout,
  register: ApiCalls.register,
  refreshToken: ApiCalls.refreshToken,
  forgotPassword: ApiCalls.forgotPassword,
  resetPassword: ApiCalls.resetPassword,
};

export const UserAPI = {
  getProfile: ApiCalls.getUserProfile,
  updateProfile: ApiCalls.updateUserProfile,
  changePassword: ApiCalls.changePassword,
  uploadAvatar: ApiCalls.uploadAvatar,
};

export const MemberAPI = {
  getMembers: ApiCalls.getMembers,
  getMemberById: ApiCalls.getMemberById,
  searchMembers: ApiCalls.searchMembers,
  addMember: ApiCalls.addMember,
  updateMember: ApiCalls.updateMember,
  deleteMember: ApiCalls.deleteMember,
};

export const FamilyAPI = {
  getMyFamily: ApiCalls.getMyFamily,
  getFamilyMembers: ApiCalls.getFamilyMembers,
  addFamilyMember: ApiCalls.addFamilyMember,
  updateFamilyMember: ApiCalls.updateFamilyMember,
  deleteFamilyMember: ApiCalls.deleteFamilyMember,
  getFamilyTree: ApiCalls.getFamilyTree,
  getFamilyEvents: ApiCalls.getFamilyEvents,
  getFamilyPhotos: ApiCalls.getFamilyPhotos,
  uploadFamilyPhoto: ApiCalls.uploadFamilyPhoto,
  getFamilyFinance: ApiCalls.getFamilyFinance,
};

export const WallOfWonderAPI = {
  getPosts: ApiCalls.getWallPosts,
  getPostById: ApiCalls.getWallPostById,
  createPost: ApiCalls.createWallPost,
  updatePost: ApiCalls.updateWallPost,
  deletePost: ApiCalls.deleteWallPost,
  likePost: ApiCalls.likeWallPost,
  getComments: ApiCalls.getPostComments,
  addComment: ApiCalls.addPostComment,
};

export const FollowAPI = {
  getFollowedMembers: ApiCalls.getFollowedMembers,
  followMember: ApiCalls.followMember,
  unfollowMember: ApiCalls.unfollowMember,
  getFollowers: ApiCalls.getFollowers,
  getFollowing: ApiCalls.getFollowing,
};

export const SpiritualPathAPI = {
  getContent: ApiCalls.getSpiritualContent,
  getProgress: ApiCalls.getSpiritualProgress,
  updateProgress: ApiCalls.updateSpiritualProgress,
  getResources: ApiCalls.getSpiritualResources,
};

export const CalendarAPI = {
  getEvents: ApiCalls.getCalendarEvents,
  getEventById: ApiCalls.getEventById,
  createEvent: ApiCalls.createEvent,
  updateEvent: ApiCalls.updateEvent,
  deleteEvent: ApiCalls.deleteEvent,
};

export const NotificationAPI = {
  getNotifications: ApiCalls.getNotifications,
  getUnreadNotifications: ApiCalls.getUnreadNotifications,
  markAsRead: ApiCalls.markNotificationAsRead,
  markAllAsRead: ApiCalls.markAllNotificationsAsRead,
  deleteNotification: ApiCalls.deleteNotification,
};
