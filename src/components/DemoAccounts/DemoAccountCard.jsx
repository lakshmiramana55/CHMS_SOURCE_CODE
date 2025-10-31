import React from 'react';

const DemoAccountCard = ({ role, description, email }) => {
  return (
    <div className="w-full px-6 py-3 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
      <div className="text-gray-900 font-medium text-sm mb-1">
        {role}
      </div>
      <div className="text-blue-600 text-xs mb-2">
        {description}
      </div>
      <div className="text-gray-600 text-xs">
        {email}
      </div>
    </div>
  );
};

export default DemoAccountCard;
