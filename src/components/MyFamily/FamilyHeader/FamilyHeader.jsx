import React, { useState } from 'react';
import AddFamilyMemberModal from '../AddFamilyMemberModal';

const FamilyHeader = ({ householdName = "Smith Household", onAddMember }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddMember = (memberData) => {
    if (onAddMember) {
      onAddMember(memberData);
    }
    console.log('New family member added:', memberData);
  };

  return (
    <header className="bg-gradient-to-r from-blue-300 to-blue-100 text-white">
      <div className="w-full px-4 py-2">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="text-xl sm:text-xl">👨‍👩‍👧‍👦</div>
            <div>
              <span className="text-xl sm:text-xl lg:text-xl font-semibold text-white">My Family - {householdName}</span>
              <p className="text-white text-xs sm:text-sm opacity-90 mt-1">
                Manage your family members and relationships
              </p>
            </div>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="cursor-pointer flex items-center space-x-1 bg-white text-gray-800 px-3 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 4c4.41 0 8 3.59 8 8s-3.59 8-8 8-8-3.59-8-8 3.59-8 8-8m0-2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10-4.48-10-10-10zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
            </svg>
            
            Add Family Member
          </button>
        </div>
      </div>
      
      <AddFamilyMemberModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddMember={handleAddMember}
      />
    </header>
  );
};

export default FamilyHeader;
