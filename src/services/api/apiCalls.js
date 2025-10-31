/**
 * API Service - Centralized API calls
 * This service provides all API methods for the application
 */

import apiService from './httpMethods';
import { API_ENDPOINTS } from './config';

class ApiCalls {
  // Authentication APIs
  static async login(credentials) {
    return await apiService.post(API_ENDPOINTS.LOGIN, credentials);
  }

  static async logout() {
    return await apiService.post(API_ENDPOINTS.LOGOUT);
  }

  static async register(userData) {
    return await apiService.post(API_ENDPOINTS.REGISTER, userData);
  }

  static async refreshToken() {
    return await apiService.post(API_ENDPOINTS.REFRESH_TOKEN);
  }

  static async forgotPassword(email) {
    return await apiService.post(API_ENDPOINTS.FORGOT_PASSWORD, { email });
  }

  static async resetPassword(token, newPassword) {
    return await apiService.post(API_ENDPOINTS.RESET_PASSWORD, { token, newPassword });
  }

  // User Management APIs
  static async getUserProfile() {
    return await apiService.get(API_ENDPOINTS.USER_PROFILE);
  }

  static async updateUserProfile(profileData) {
    return await apiService.put(API_ENDPOINTS.UPDATE_PROFILE, profileData);
  }

  static async changePassword(passwordData) {
    return await apiService.put(API_ENDPOINTS.CHANGE_PASSWORD, passwordData);
  }

  static async uploadAvatar(file) {
    return await apiService.uploadFile(API_ENDPOINTS.UPLOAD_AVATAR, file);
  }

  // Church Families APIs
  static async getChurchFamilies() {
    return await apiService.get(API_ENDPOINTS.CHURCH_FAMILIES);
  }

  static async getChurchFamilyById(id) {
    return await apiService.get(API_ENDPOINTS.CHURCH_FAMILY_BY_ID(id));
  }

  static async createChurchFamily(familyData) {
    return await apiService.post(API_ENDPOINTS.CHURCH_FAMILIES, familyData);
  }

  static async updateChurchFamily(id, familyData) {
    return await apiService.put(API_ENDPOINTS.CHURCH_FAMILY_BY_ID(id), familyData);
  }

  static async deleteChurchFamily(id) {
    return await apiService.delete(API_ENDPOINTS.CHURCH_FAMILY_BY_ID(id));
  }

  // Member Directory APIs
  static async getMembers() {
    return await apiService.get(API_ENDPOINTS.MEMBERS);
  }

  static async getMemberById(id) {
    return await apiService.get(API_ENDPOINTS.MEMBER_BY_ID(id));
  }

  static async searchMembers(searchTerm) {
    return await apiService.get(`${API_ENDPOINTS.SEARCH_MEMBERS}?q=${searchTerm}`);
  }

  static async addMember(memberData) {
    return await apiService.post(API_ENDPOINTS.MEMBERS, memberData);
  }

  static async updateMember(id, memberData) {
    return await apiService.put(API_ENDPOINTS.MEMBER_BY_ID(id), memberData);
  }

  static async deleteMember(id) {
    return await apiService.delete(API_ENDPOINTS.MEMBER_BY_ID(id));
  }

  // Family Management APIs
  static async getMyFamily() {
    return await apiService.get(API_ENDPOINTS.MY_FAMILY);
  }

  static async getFamilyMembers() {
    return await apiService.get(API_ENDPOINTS.FAMILY_MEMBERS);
  }

  static async addFamilyMember(memberData) {
    return await apiService.post(API_ENDPOINTS.FAMILY_MEMBERS, memberData);
  }

  static async updateFamilyMember(id, memberData) {
    return await apiService.put(API_ENDPOINTS.FAMILY_MEMBER_BY_ID(id), memberData);
  }

  static async deleteFamilyMember(id) {
    return await apiService.delete(API_ENDPOINTS.FAMILY_MEMBER_BY_ID(id));
  }

  static async getFamilyTree() {
    return await apiService.get(API_ENDPOINTS.FAMILY_TREE);
  }

  static async getFamilyEvents() {
    return await apiService.get(API_ENDPOINTS.FAMILY_EVENTS);
  }

  static async getFamilyPhotos() {
    return await apiService.get(API_ENDPOINTS.FAMILY_PHOTOS);
  }

  static async uploadFamilyPhoto(file, additionalData = {}) {
    return await apiService.uploadFile(API_ENDPOINTS.FAMILY_PHOTOS, file, additionalData);
  }

  static async getFamilyFinance() {
    return await apiService.get(API_ENDPOINTS.FAMILY_FINANCE);
  }

  // Wall of Wonder APIs
  static async getWallPosts() {
    return await apiService.get(API_ENDPOINTS.WALL_POSTS);
  }

  static async getWallPostById(id) {
    return await apiService.get(API_ENDPOINTS.WALL_POST_BY_ID(id));
  }

  static async createWallPost(postData) {
    return await apiService.post(API_ENDPOINTS.WALL_POSTS, postData);
  }

  static async updateWallPost(id, postData) {
    return await apiService.put(API_ENDPOINTS.WALL_POST_BY_ID(id), postData);
  }

  static async deleteWallPost(id) {
    return await apiService.delete(API_ENDPOINTS.WALL_POST_BY_ID(id));
  }

  static async likeWallPost(id) {
    return await apiService.post(API_ENDPOINTS.LIKE_POST(id));
  }

  static async getPostComments(id) {
    return await apiService.get(API_ENDPOINTS.POST_COMMENTS(id));
  }

  static async addPostComment(id, commentData) {
    return await apiService.post(API_ENDPOINTS.POST_COMMENTS(id), commentData);
  }

  // Follow System APIs
  static async getFollowedMembers() {
    return await apiService.get(API_ENDPOINTS.FOLLOWED_MEMBERS);
  }

  static async followMember(id) {
    return await apiService.post(API_ENDPOINTS.FOLLOW_MEMBER(id));
  }

  static async unfollowMember(id) {
    return await apiService.delete(API_ENDPOINTS.FOLLOW_MEMBER(id));
  }

  static async getFollowers(id) {
    return await apiService.get(API_ENDPOINTS.FOLLOWERS(id));
  }

  static async getFollowing(id) {
    return await apiService.get(API_ENDPOINTS.FOLLOWING(id));
  }

  // Spiritual Path APIs
  static async getSpiritualContent() {
    return await apiService.get(API_ENDPOINTS.SPIRITUAL_CONTENT);
  }

  static async getSpiritualProgress() {
    return await apiService.get(API_ENDPOINTS.SPIRITUAL_PROGRESS);
  }

  static async updateSpiritualProgress(progressData) {
    return await apiService.put(API_ENDPOINTS.SPIRITUAL_PROGRESS, progressData);
  }

  static async getSpiritualResources() {
    return await apiService.get(API_ENDPOINTS.SPIRITUAL_RESOURCES);
  }

  // Calendar & Events APIs
  static async getCalendarEvents() {
    return await apiService.get(API_ENDPOINTS.CALENDAR_EVENTS);
  }

  static async getEventById(id) {
    return await apiService.get(API_ENDPOINTS.EVENT_BY_ID(id));
  }

  static async createEvent(eventData) {
    return await apiService.post(API_ENDPOINTS.CALENDAR_EVENTS, eventData);
  }

  static async updateEvent(id, eventData) {
    return await apiService.put(API_ENDPOINTS.EVENT_BY_ID(id), eventData);
  }

  static async deleteEvent(id) {
    return await apiService.delete(API_ENDPOINTS.EVENT_BY_ID(id));
  }

  // Notifications APIs
  static async getNotifications() {
    return await apiService.get(API_ENDPOINTS.NOTIFICATIONS);
  }

  static async getUnreadNotifications() {
    return await apiService.get(API_ENDPOINTS.UNREAD_NOTIFICATIONS);
  }

  static async markNotificationAsRead(id) {
    return await apiService.put(API_ENDPOINTS.MARK_NOTIFICATION_READ(id));
  }

  static async markAllNotificationsAsRead() {
    return await apiService.put(API_ENDPOINTS.MARK_ALL_READ);
  }

  static async deleteNotification(id) {
    return await apiService.delete(API_ENDPOINTS.MARK_NOTIFICATION_READ(id));
  }

  // Church Statistics APIs
  static async getChurchStatistics() {
    return await apiService.get(API_ENDPOINTS.CHURCH_STATISTICS);
  }

  static async getChurchesByCountry(countryName) {
    return await apiService.get(API_ENDPOINTS.CHURCHES_BY_COUNTRY(countryName));
  }

  static async getChurchesByCountryAndState(countryName, stateName) {
    return await apiService.get(API_ENDPOINTS.CHURCHES_BY_COUNTRY_STATE(countryName, stateName));
  }
}

export default ApiCalls;
