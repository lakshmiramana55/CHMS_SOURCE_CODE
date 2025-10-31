import React, { useState } from 'react';
import ChurchBranding from './ChurchBranding';
import SearchBar from './SearchBar';
import UserRole from './UserRole';
import Notifications from './Notifications';
import UserProfile from './UserProfile';
import gracechurchlogo from '../../../../public/assets/images/Grace Community Church Logo.png'
const Header = ({ onLogout, onToggleSidebar, isSidebarOpen, currentTabName }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    // <header className="dashboard-header fixed top-0 left-0 right-0 bg-gradient-to-r from-blue-300 to-blue-300 shadow-lg border-b border-blue-200 px-4 md:px-8 py-4 z-50 h-18">
         <header className={`${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'} dashboard-header fixed top-0 left-0 right-0 bg-gradient-to-r from-blue-300 to-blue-100 shadow-lg border-b border-blue-200 px-4 md:px-8 py-4 z-50 h-18`}>
      <div className="flex items-center justify-between mx-auto h-full">
        {/* Left Section - Grace Community */}
        <div className="flex items-center space-x-2">
          {/* Desktop Sidebar Toggle Button */}
          <button
            onClick={onToggleSidebar}
            className="hidden lg:block p-2.5 cursor-pointer text-white  transition-all duration-200 hover:scale-105"
          >
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          {/* Mobile Menu Button */}
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2.5 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition-all duration-200 hover:scale-105 shadow-sm"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          

          
          <div className="hidden md:block">
            <SearchBar />
          </div>
          
        </div>
        
        {/* Right Section - Search + User Actions */}
        <div className="flex items-center space-x-3 md:space-x-4">
          {/* Search Bar - Desktop */}
       
          {/* Mobile Search Button */}
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="md:hidden p-2.5 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition-all duration-200 hover:scale-105 shadow-sm"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          
           {/* Notifications */}
           <Notifications hasNewNotifications={true} notificationCount={3} />
       
          {/* User Profile */}
          <UserProfile onLogout={onLogout} />
         
          
        </div>
      </div>
      
      {/* Mobile Search Popup */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden">
          <div className="fixed top-0 left-0 right-0 bg-white p-4 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search here..."
                  className="w-full text-black pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-lg"
                  autoFocus
                />
              </div>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
