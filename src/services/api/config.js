/**
 * API Base URL Configuration
 * Centralized base URL for all API calls
 */

// Base URL for Grace Community Church API
const BASE_URL = 'https://ccsubbu.vmaxtechservices.help/ccsubbuAPI/api';

// API endpoints
export const API_ENDPOINTS = {
  // Authentication
  LOGIN: '/Authentication/login',
  LOGOUT: '/Authentication/logout',
  REGISTER: '/Authentication/register',
  REFRESH_TOKEN: '/Authentication/refresh',
  FORGOT_PASSWORD: '/Authentication/forgot-password',
  RESET_PASSWORD: '/Authentication/reset-password',
  
  // User Management
  USER_PROFILE: '/User/profile',
  UPDATE_PROFILE: '/User/profile',
  CHANGE_PASSWORD: '/User/change-password',
  UPLOAD_AVATAR: '/User/avatar',
  
  // Church Families
  CHURCH_FAMILIES: '/ChurchFamilies',
  CHURCH_FAMILY_BY_ID: (id) => `/ChurchFamilies/${id}`,
  
  // Member Directory
  MEMBERS: '/Members',
  MEMBER_BY_ID: (id) => `/Members/${id}`,
  SEARCH_MEMBERS: '/Members/search',
  
  // Family Management
  MY_FAMILY: '/Family/my-family',
  FAMILY_MEMBERS: '/Family/members',
  FAMILY_MEMBER_BY_ID: (id) => `/Family/members/${id}`,
  FAMILY_TREE: '/Family/tree',
  FAMILY_EVENTS: '/Family/events',
  FAMILY_PHOTOS: '/Family/photos',
  FAMILY_FINANCE: '/Family/finance',
  
  // Wall of Wonder
  WALL_POSTS: '/WallOfWonder/posts',
  WALL_POST_BY_ID: (id) => `/WallOfWonder/posts/${id}`,
  LIKE_POST: (id) => `/WallOfWonder/posts/${id}/like`,
  POST_COMMENTS: (id) => `/WallOfWonder/posts/${id}/comments`,
  
  // Follow System
  FOLLOWED_MEMBERS: '/Follow/followed',
  FOLLOW_MEMBER: (id) => `/Follow/${id}`,
  FOLLOWERS: (id) => `/Follow/${id}/followers`,
  FOLLOWING: (id) => `/Follow/${id}/following`,
  
  // Spiritual Path
  SPIRITUAL_CONTENT: '/SpiritualPath/content',
  SPIRITUAL_PROGRESS: '/SpiritualPath/progress',
  SPIRITUAL_RESOURCES: '/SpiritualPath/resources',
  
  // Calendar & Events
  CALENDAR_EVENTS: '/Calendar/events',
  EVENT_BY_ID: (id) => `/Calendar/events/${id}`,
  
  // Notifications
  NOTIFICATIONS: '/Notifications',
  UNREAD_NOTIFICATIONS: '/Notifications/unread',
  MARK_NOTIFICATION_READ: (id) => `/Notifications/${id}/read`,
  MARK_ALL_READ: '/Notifications/read-all',
  
  // Church Statistics
  CHURCH_STATISTICS: '/Master/churches/statistics',
  CHURCHES_BY_COUNTRY: (countryName) => `/Master/churches/country/${countryName.toLowerCase()}`,
  CHURCHES_BY_COUNTRY_STATE: (countryName, stateName) => `/Master/churches/country/${countryName.toLowerCase()}/state/${stateName.toLowerCase()}`,
};

export default BASE_URL;
