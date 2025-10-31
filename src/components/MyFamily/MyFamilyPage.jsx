import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FamilyHeader from './FamilyHeader';
import NavigationTabs from './NavigationTabs';
import FamilyMembersList from './FamilyMembersList';
import FamilyTree from './FamilyTree';
import FamilyEvents from './FamilyEvents';
import Calendar from './Calendar';
import Photos from './Photos';
import Finance from './Finance';
import Header from '../Dashboard/Header/Header';
import Sidebar from '../Dashboard/Sidebar/Sidebar';
import { familyMembersData, addFamilyMember, updateFamilyMember, deleteFamilyMember } from '../../data/familyMembersData';
import { useSidebar } from '../../contexts/SidebarContext';

const MyFamilyPage = () => {
  const navigate = useNavigate();
  const { isSidebarOpen, toggleSidebar, closeSidebar } = useSidebar();
  const [activeTab, setActiveTab] = useState('family-members');
  const [familyMembers, setFamilyMembers] = useState(familyMembersData);

  const handleLogout = () => {
    navigate('/');
  };

  const handleAddMember = (memberData) => {
    const newMember = addFamilyMember(memberData);
    setFamilyMembers([...familyMembers, newMember]);
    console.log('New family member added:', newMember);
  };

  const handleEditMember = (member) => {
    console.log('Edit member:', member);
    // Here you would typically open an edit modal or navigate to edit page
  };

  const handleDeleteMember = (memberId) => {
    const deletedMember = deleteFamilyMember(memberId);
    setFamilyMembers(familyMembers.filter(member => member.id !== memberId));
    console.log('Family member deleted:', deletedMember);
  };

  return (
    <div className="min-h-screen bg-gray-50 ">
      <Header 
        onLogout={handleLogout} 
        onToggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />
      <div className={`${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'} pt-18 min-h-screen transition-all duration-300`}>
        <FamilyHeader onAddMember={handleAddMember} />
        <NavigationTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {/* Main content area */}
        <div className="p-4">
          {activeTab === 'family-members' && (
            <FamilyMembersList 
              familyMembers={familyMembers}
              onEditMember={handleEditMember}
              onDeleteMember={handleDeleteMember}
            />
          )}
          {activeTab === 'family-tree' && (
            <FamilyTree familyMembers={familyMembers} />
          )}
          {activeTab === 'family-events' && (
            <FamilyEvents />
          )}
          {activeTab === 'calendar' && (
            <Calendar />
          )}
          {activeTab === 'photos' && (
            <Photos />
          )}
          {activeTab === 'finance' && (
            <Finance />
          )}
        </div>
      </div>
    </div>
  );
};

export default MyFamilyPage;
