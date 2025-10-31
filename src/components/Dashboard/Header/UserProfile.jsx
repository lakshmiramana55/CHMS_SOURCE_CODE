import React, { useState } from "react";
import { UserCircleIcon } from "@heroicons/react/24/outline";

const UserProfile = ({ onLogout }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className={`relative cursor-pointer p-1.5 rounded-full transition-all duration-300 hover:scale-105 group ${
          showDropdown
            ? "bg-blue-200 text-blue-700 shadow-lg animate-pulse animate-notification-glow"
            : "bg-blue-200 text-blue-700 shadow-md hover:shadow-lg"
        } hover:bg-blue-300`}
        // title="User Profile"
      >
        <UserCircleIcon className="h-6 w-6 text-blue-600" />

        {/* Tooltip */}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-blue-200 text-black text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
          User Profile
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-blue-200"></div>
        </div>
      </button>

      {showDropdown && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-3 z-50">
          <div className="px-4 py-2 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="bg-purple-300 text-purple-700 rounded-full h-10 w-10 flex items-center justify-center font-semibold text-sm">
                CA
              </div>
              <div>
                <div className="font-medium text-gray-900">
                  Church Administrator
                </div>
                <div className="text-sm text-gray-500">
                  admin@gracechurch.com
                </div>
              </div>
            </div>
          </div>
          <div className="py-1">
            <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              Profile Settings
            </button>
            <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              Account Preferences
            </button>
            <button
              onClick={onLogout}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
