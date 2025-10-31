/**
 * Main Store Index
 * Centralized store exports
 */

import useAuthStore from './authStore';
import useUserStore from './userStore';
import useMemberStore from './memberStore';
import useFamilyStore from './familyStore';
import useWallStore from './wallStore';
import useFollowStore from './followStore';
import useDashboardStore from './dashboardStore';

// Export individual stores
export {
  useAuthStore,
  useUserStore,
  useMemberStore,
  useFamilyStore,
  useWallStore,
  useFollowStore,
  useDashboardStore,
};

// Export default as main store
export default {
  auth: useAuthStore,
  user: useUserStore,
  member: useMemberStore,
  family: useFamilyStore,
  wall: useWallStore,
  follow: useFollowStore,
  dashboard: useDashboardStore,
};
