import React from 'react';

const UserRole = () => {
  return (
    <button className="bg-purple-100 text-purple-600 px-3 py-2 rounded-lg font-medium hover:bg-purple-200 transition-colors flex items-center space-x-2 text-sm shadow-sm hover:shadow-md">
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
      </svg>
      <span className="text-xs">Church Member</span>
    </button>
  );
};

export default UserRole;
