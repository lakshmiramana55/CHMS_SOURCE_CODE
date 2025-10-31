import React from 'react';

const ChurchLogo = () => {
  return (
    <div className="text-center animate-fade-in-up">
      <div className="relative">
        {/* Cross icon */}
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 animate-float">
          <div className="w-6 h-6 relative">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-0.5 h-4 bg-yellow-500"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-0.5 bg-yellow-500"></div>
          </div>
        </div>
        <div className="text-2xl font-semibold text-slate-800 mb-1 pt-2">
          Our Church
        </div>
      </div>
      <div className="text-xs font-medium text-slate-600 tracking-widest uppercase">
        CHRISTIAN CROSS
      </div>
    </div>
  );
};

export default ChurchLogo;
