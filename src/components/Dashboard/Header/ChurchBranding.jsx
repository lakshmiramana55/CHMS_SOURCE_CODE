import React from 'react';

const ChurchBranding = () => {
  return (
    <button className="bg-gradient-to-r from-purple-200 to-pink-200 text-purple-700 px-4 py-2 rounded-lg font-semibold hover:from-purple-300 hover:to-pink-300 transition-all duration-200 shadow-md hover:shadow-lg">
      <div className="text-left">
        <div className="text-sm font-bold">Grace Community Church</div>
        <div className="text-xs opacity-90">United in Faith, Growing in Love</div>
      </div>
    </button>
  );
};

export default ChurchBranding;
