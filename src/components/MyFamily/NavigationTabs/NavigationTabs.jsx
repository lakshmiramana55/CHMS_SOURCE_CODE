import React, { useState } from 'react';
import { 
  FaUsers, 
  FaSitemap, 
  FaCalendarAlt, 
  FaCalendar, 
  FaCamera, 
  FaDollarSign 
} from 'react-icons/fa';

const NavigationTabs = ({ activeTab, setActiveTab }) => {

  const tabs = [
    {
      id: 'family-members',
      label: 'Family Members',
      icon: FaUsers,
      gradient: 'from-blue-300 to-blue-300'
    },
    {
      id: 'family-tree',
      label: 'Family Tree',
      icon: FaSitemap,
      gradient: 'from-blue-300 to-blue-300' 
    },
    {
      id: 'family-events',
      label: 'Family Events',
      icon: FaCalendarAlt,
      gradient: 'from-blue-300 to-blue-300'
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: FaCalendar,
      gradient: 'from-blue-300 to-blue-300'
    },
    {
      id: 'photos',
      label: 'Photos',
      icon: FaCamera,
      gradient: 'from-blue-300 to-blue-300'
    },
    {
      id: 'finance',
      label: 'Finance',
      icon: FaDollarSign,
      gradient: 'from-blue-300 to-blue-300'
    }
  ];

  return (
    <div className="bg-gray-50">
      <div className="w-full px-4 py-3 pb-0">
        <div className="flex flex-wrap gap-2 sm:gap-3 sm:flex-nowrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex cursor-pointer items-center space-x-2 px-3 py-2 sm:px-4 sm:py-3 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm ${
                activeTab === tab.id
                  ? `bg-gradient-to-r ${tab.gradient} text-white shadow-lg`
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
              }`}
            >
              <tab.icon className={`text-base sm:text-lg transition-colors duration-200 ${
                activeTab === tab.id ? 'text-white' : 'text-gray-600'
              }`} />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NavigationTabs;
