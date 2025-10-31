import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Dashboard/Header/Header';
import Sidebar from '../components/Dashboard/Sidebar/Sidebar';
import MainContent from '../components/Dashboard/MainContent/MainContent';
import { useSidebar } from '../contexts/SidebarContext';

const DashboardPage = () => {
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
        currentTabName="Dashboard"
      />
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />
      <div className={`${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'} pt-18 min-h-screen transition-all duration-300`}>
        <MainContent />
      </div>
    </div>
  );
};

export default DashboardPage;
