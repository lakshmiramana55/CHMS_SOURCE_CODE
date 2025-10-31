import React from 'react';

const WallOfWonderHeader = ({ stats }) => {
  return (
    <div className="bg-gradient-to-r from-blue-300 to-blue-300 text-gray-800">
      <div className="w-full px-4 py-2">
        <div className="mb-0">
          <div className="flex items-center space-x-3">
            <div className="text-xl">⭐</div>
            <span className="text-xl sm:text-2xl font-semibold text-white">Wall of Wonder</span>
          </div>
          <p className="text-white text-sm sm:text-base ml-8">
            Share prayers, testimonies, and spiritual insights with the church community
          </p>
        </div>
        
        {/* Stats */}
        {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mt-0">
          <div className="bg-white bg-opacity-70 rounded-lg p-2 sm:p-3 text-center shadow-sm border border-gray-200 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 ease-out">
            <div className="text-base sm:text-lg font-semibold text-gray-800">{stats.totalPosts}</div>
            <div className="text-xs text-gray-600">Total Posts</div>
          </div>
          <div className="bg-white bg-opacity-70 rounded-lg p-2 sm:p-3 text-center shadow-sm border border-gray-200 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 ease-out">
            <div className="text-base sm:text-lg font-semibold text-gray-800">{stats.totalLikes}</div>
            <div className="text-xs text-gray-600">Total Likes</div>
          </div>
          <div className="bg-white bg-opacity-70 rounded-lg p-2 sm:p-3 text-center shadow-sm border border-gray-200 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 ease-out">
            <div className="text-base sm:text-lg font-semibold text-gray-800">{stats.totalComments}</div>
            <div className="text-xs text-gray-600">Comments</div>
          </div>
          <div className="bg-white bg-opacity-70 rounded-lg p-2 sm:p-3 text-center shadow-sm border border-gray-200 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 ease-out">
            <div className="text-base sm:text-lg font-semibold text-gray-800">{stats.totalPrayers}</div>
            <div className="text-xs text-gray-600">Prayers</div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default WallOfWonderHeader;
