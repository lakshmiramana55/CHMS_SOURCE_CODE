import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SpiritualPath from '../components/SpiritualPath/SpiritualPath';
import Header from '../components/Dashboard/Header/Header';
import Sidebar from '../components/Dashboard/Sidebar/Sidebar';
import { useSidebar } from '../contexts/SidebarContext';

const SpiritualPathPage = () => {
  const navigate = useNavigate();
  const { isSidebarOpen, toggleSidebar, closeSidebar } = useSidebar();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onLogout={handleLogout} 
        onToggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
        currentTabName="Spiritual Path"
      />
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />
      <div className={`${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'} pt-18 min-h-screen transition-all duration-300`}>
        <div className="p-0">
          <SpiritualPath />
        </div>
      </div>
    </div>
  );
};

export default SpiritualPathPage;
