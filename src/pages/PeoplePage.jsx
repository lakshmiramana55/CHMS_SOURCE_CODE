import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Dashboard/Header/Header';
import Sidebar from '../components/Dashboard/Sidebar/Sidebar';
import { MemberDirectory } from '../components/MemberDirectory';
import { ChurchFamilies } from '../components/ChurchFamilies';
import { Follow } from '../components/Follow';
import { useSidebar } from '../contexts/SidebarContext';
import { 
  MdPeople, 
  MdHome, 
  MdPerson, 
  MdLink, 
  MdVisibility, 
  MdGroup 
} from 'react-icons/md';

const PeoplePage = () => {
  const navigate = useNavigate();
  const { isSidebarOpen, toggleSidebar, closeSidebar } = useSidebar();
  const [activeTab, setActiveTab] = useState('directory');

  // Tab name mapping
  const tabNames = {
    'directory': 'Directory',
    'families': 'Families',
    'profiles': 'Profiles',
    'relationships': 'Relationships',
    'follow': 'Follow',
    'groups': 'Groups'
  };

  const handleLogout = () => {
    navigate('/');
  };

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onLogout={handleLogout} 
        onToggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
        currentTabName={tabNames[activeTab]}
      />
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />
      <div className={`${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'} pt-18 min-h-screen transition-all duration-300`}>
        {/* People & Relationships Header */}
        <header className="bg-gradient-to-r from-blue-300 to-blue-100 text-white">
          <div className="w-full px-4 py-2">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
              <div className="flex items-center space-x-3">
                <div className="text-xl sm:text-xl"></div>
                <div>
                  <span className="text-xl sm:text-xl lg:text-xl font-semibold text-white">People & Relationships</span>
                  <p className="text-white text-xs sm:text-sm opacity-90 mt-1">
                    Search and connect with church members
                  </p>
                </div>
              </div>
              <button 
                onClick={() => handleTabClick('directory')}
                className="cursor-pointer flex items-center space-x-1 bg-white text-gray-800 px-3 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200"
              >
                <MdPeople className="h-4 w-4" />
                <span>View Directory</span>
              </button>
            </div>
          </div>
        </header>

        {/* Navigation Tabs */}
        <div className="bg-gray-50">
          <div className="w-full px-4 py-3 pb-0">
            <div className="flex flex-wrap gap-2 sm:gap-3 sm:flex-nowrap">
              <button
                onClick={() => handleTabClick('directory')}
                className={`flex cursor-pointer items-center space-x-2 px-3 py-2 sm:px-4 sm:py-3 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm ${
                  activeTab === 'directory'
                    ? 'bg-gradient-to-r from-blue-300 to-blue-300 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                }`}
              >
                <MdPeople className={`text-base sm:text-lg ${
                  activeTab === 'directory' ? 'text-white' : 'text-gray-600'
                }`} />
                <span className="hidden sm:inline">Directory</span>
                <span className="sm:hidden">Directory</span>
              </button>
              
              <button
                onClick={() => handleTabClick('families')}
                className={`flex cursor-pointer items-center space-x-2 px-3 py-2 sm:px-4 sm:py-3 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm ${
                  activeTab === 'families'
                    ? 'bg-gradient-to-r from-blue-300 to-blue-300 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                }`}
              >
                <MdHome className={`text-base sm:text-lg ${
                  activeTab === 'families' ? 'text-white' : 'text-gray-600'
                }`} />
                <span className="hidden sm:inline">Families</span>
                <span className="sm:hidden">Families</span>
              </button>
              
              <button
                onClick={() => handleTabClick('profiles')}
                className={`flex cursor-pointer items-center space-x-2 px-3 py-2 sm:px-4 sm:py-3 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm ${
                  activeTab === 'profiles'
                    ? 'bg-gradient-to-r from-blue-300 to-blue-300 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                }`}
              >
                <MdPerson className={`text-base sm:text-lg ${
                  activeTab === 'profiles' ? 'text-white' : 'text-gray-600'
                }`} />
                <span className="hidden sm:inline">Profiles</span>
                <span className="sm:hidden">Profiles</span>
              </button>
              
              <button
                onClick={() => handleTabClick('relationships')}
                className={`flex cursor-pointer items-center space-x-2 px-3 py-2 sm:px-4 sm:py-3 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm ${
                  activeTab === 'relationships'
                    ? 'bg-gradient-to-r from-blue-300 to-blue-300 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                }`}
              >
                <MdLink className={`text-base sm:text-lg ${
                  activeTab === 'relationships' ? 'text-white' : 'text-gray-600'
                }`} />
                <span className="hidden sm:inline">Relationships</span>
                <span className="sm:hidden">Relationships</span>
              </button>
              
              <button
                onClick={() => handleTabClick('follow')}
                className={`flex cursor-pointer items-center space-x-2 px-3 py-2 sm:px-4 sm:py-3 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm ${
                  activeTab === 'follow'
                    ? 'bg-gradient-to-r from-blue-300 to-blue-300 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                }`}
              >
                <MdVisibility className={`text-base sm:text-lg ${
                  activeTab === 'follow' ? 'text-white' : 'text-gray-600'
                }`} />
                <span className="hidden sm:inline">Follow</span>
                <span className="sm:hidden">Follow</span>
              </button>
              
              <button
                onClick={() => handleTabClick('groups')}
                className={`flex cursor-pointer items-center space-x-2 px-3 py-2 sm:px-4 sm:py-3 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm ${
                  activeTab === 'groups'
                    ? 'bg-gradient-to-r from-blue-300 to-blue-300 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
                }`}
              >
                <MdGroup className={`text-base sm:text-lg ${
                  activeTab === 'groups' ? 'text-white' : 'text-gray-600'
                }`} />
                <span className="hidden sm:inline">Groups</span>
                <span className="sm:hidden">Groups</span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Main content area */}
        <div className="p-4">
          {activeTab === 'directory' && (
            <MemberDirectory />
          )}
          
          {activeTab === 'families' && (
            <ChurchFamilies />
          )}
          
          {activeTab === 'profiles' && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👤</div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">Profiles</h3>
              <p className="text-gray-500">View detailed member profiles.</p>
            </div>
          )}
          
          {activeTab === 'relationships' && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔗</div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">Relationships</h3>
              <p className="text-gray-500">Explore member relationships and connections.</p>
            </div>
          )}
          
          {activeTab === 'follow' && (
            <Follow />
          )}
          
          {activeTab === 'groups' && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👥</div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">Groups</h3>
              <p className="text-gray-500">Join and manage church groups.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PeoplePage;
