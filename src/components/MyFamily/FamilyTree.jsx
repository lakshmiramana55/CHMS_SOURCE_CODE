import React, { useState } from 'react';

const FamilyTree = ({ familyMembers = [] }) => {
  const [expandedMember, setExpandedMember] = useState(null);
  const [showDetails, setShowDetails] = useState({});
  // Sample family data matching the reference image
  const sampleFamilyData = [
    // Root generation (Mary Smith)
    { 
      id: 1, 
      firstName: 'Mary', 
      lastName: 'Smith', 
      relationship: 'Spouse', 
      gender: 'Female', 
      birthDate: '1982-01-15',
      isRoot: true,
      avatarColor: 'bg-green-500',
      initials: 'MS'
    },
    // Children generation
    { 
      id: 2, 
      firstName: 'Michael', 
      lastName: 'Smith', 
      relationship: 'Son', 
      gender: 'Male', 
      birthDate: '2005-03-20',
      isParent: true,
      avatarColor: 'bg-yellow-400',
      initials: 'MS'
    },
    { 
      id: 3, 
      firstName: 'Sarah', 
      lastName: 'Smith', 
      relationship: 'Daughter', 
      gender: 'Female', 
      birthDate: '2008-07-10',
      isParent: true,
      avatarColor: 'bg-pink-400',
      initials: 'SS'
    }
  ];

  // Transform familyMembers data to match our expected structure
  const transformFamilyData = (members) => {
    return members.map((member, index) => ({
      id: member.id,
      firstName: member.firstName,
      lastName: member.lastName,
      relationship: member.relationship,
      gender: member.gender,
      birthDate: member.birthDate,
      isRoot: member.relationship === 'Spouse',
      isParent: member.relationship === 'Child',
      avatarColor: index === 0 ? 'bg-green-500' : index === 1 ? 'bg-yellow-400' : 'bg-pink-400',
      initials: `${member.firstName.charAt(0)}${member.lastName.charAt(0)}`
    }));
  };

  const familyData = familyMembers.length > 0 ? transformFamilyData(familyMembers) : sampleFamilyData;

  // Get birth year from birthDate
  const getBirthYear = (birthDate) => {
    if (!birthDate) return '';
    return `b. ${new Date(birthDate).getFullYear()}`;
  };

  // Get avatar color class
  const getAvatarColor = (member) => {
    return member.avatarColor || 'bg-blue-500';
  };

  // Handle arrow click to expand/collapse (accordion style - only one open at a time)
  const handleArrowClick = (memberId) => {
    if (expandedMember === memberId) {
      setExpandedMember(null); // Close if already open
    } else {
      setExpandedMember(memberId); // Open this one, close others
    }
  };

  // Handle details toggle for specific member
  const handleDetailsToggle = (memberId) => {
    setShowDetails(prev => ({
      ...prev,
      [memberId]: !prev[memberId]
    }));
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h2 className="text-3xl font-semibold text-gray-800 mb-2">Family Tree</h2>
        <p className="text-gray-600">Visual representation of your family relationships</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4 md:p-8 overflow-hidden">
        {familyData.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌳</div>
            <h3 className="text-xl font-medium text-gray-700 mb-2">No Family Members Yet</h3>
            <p className="text-gray-500">Add family members to start building your family tree</p>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-8 animate-in fade-in duration-700 ease-out">
            {/* Root Generation - Mary Smith */}
            <div className="relative max-w-4xl mx-auto">
              <div className="flex items-center justify-center">
                {/* Root Card */}
                <div className="bg-white border border-blue-200 rounded-lg p-4 shadow-sm w-full max-w-[400px] transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-blue-300">
                  <div className="flex items-center space-x-4">
                    {/* Avatar */}
                    <div className={`w-16 h-16 ${getAvatarColor(familyData[0])} rounded-full flex items-center justify-center text-white font-bold text-xl transition-all duration-300 hover:scale-110 hover:shadow-lg`}>
                      {familyData[0].initials}
                </div>
                
                    {/* Name and Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                        <h3 className="text-lg font-bold text-gray-800 truncate">
                          {familyData[0].firstName} {familyData[0].lastName}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          <span className="text-sm text-gray-500">{familyData[0].relationship}</span>
                          <span className="text-sm text-gray-500">{getBirthYear(familyData[0].birthDate)}</span>
                        </div>
                      </div>
                      
                      {/* Root Badge */}
                      <div className="mt-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-teal-100 text-teal-800 transition-all duration-300 hover:bg-teal-200 hover:scale-105">
                          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" clipRule="evenodd" />
                          </svg>
                          Root (Oldest Generation)
                        </span>
                        </div>
                    </div>
                    
                    {/* Expand Icon */}
                    <button 
                      onClick={() => handleArrowClick(familyData[0].id)}
                      className="text-green-500 hover:text-green-700 transition-colors duration-200 cursor-pointer"
                    >
                      <svg 
                        className={`w-4 h-4 transition-transform duration-200 ${
                          expandedMember === familyData[0].id ? 'rotate-180' : ''
                        }`} 
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
                </div>
                
              {/* Expanded Content - Inside the card */}
              {expandedMember === familyData[0].id && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200 animate-in slide-in-from-top-2 duration-300 ease-out">
                  <h4 className="font-semibold text-blue-800 mb-2">Family Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Full Name:</span>
                      <span className="ml-2 text-gray-600">{familyData[0].firstName} {familyData[0].lastName}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Relationship:</span>
                      <span className="ml-2 text-gray-600">{familyData[0].relationship}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Birth Date:</span>
                      <span className="ml-2 text-gray-600">{familyData[0].birthDate}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Gender:</span>
                      <span className="ml-2 text-gray-600">{familyData[0].gender}</span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <button 
                      onClick={() => handleDetailsToggle(familyData[0].id)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      {showDetails[familyData[0].id] ? 'Hide' : 'Show'} Additional Details
                    </button>
                    {showDetails[familyData[0].id] && (
                      <div className="mt-2 p-3 bg-white rounded border animate-in fade-in duration-200 ease-out">
                        <p className="text-sm text-gray-600">
                          This is the root member of the family tree. As the oldest generation, 
                          they serve as the foundation for the entire family structure.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {/* Connection Lines */}
              <div className="flex justify-center mt-4">
                <div className="w-0.5 h-8 bg-gray-300 border-dashed border-l-2 border-gray-300 animate-pulse"></div>
              </div>
              
              <div className="flex justify-center mt-2">
                <div className="w-0.5 h-4 bg-gray-300 border-dashed border-l-2 border-gray-300 animate-pulse"></div>
              </div>
              
              <div className="flex justify-center mt-2">
                <div className="text-green-500 animate-bounce">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              
              <div className="flex justify-center mt-2">
                <div className="w-32 h-0.5 bg-gray-300 border-dashed border-t-2 border-gray-300 animate-pulse"></div>
              </div>
            </div>

            {/* Children Generation */}
            <div className="flex justify-center flex-wrap gap-4 max-w-6xl mx-auto px-4">
              {familyData.slice(1).map((member, index) => (
                <div 
                  key={member.id} 
                  className="relative w-full sm:w-auto sm:max-w-[280px] flex-shrink-0 animate-in slide-in-from-bottom-4 duration-500 ease-out"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Child Card */}
                  <div className="bg-white border border-blue-200 rounded-lg p-4 shadow-sm w-full transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-blue-300">
                    <div className="flex items-center space-x-3">
                      {/* Avatar */}
                      <div className={`w-16 h-16 ${getAvatarColor(member)} rounded-full flex items-center justify-center text-white font-bold text-xl transition-all duration-300 hover:scale-110 hover:shadow-lg`}>
                        {member.initials}
                      </div>
                      
                      {/* Name and Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                          <h3 className="text-lg font-bold text-gray-800 truncate">
                            {member.firstName} {member.lastName}
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            <span className="text-sm text-gray-500">{member.relationship}</span>
                            <span className="text-sm text-gray-500">{getBirthYear(member.birthDate)}</span>
                          </div>
                        </div>
                        
                        {/* Parent Badge */}
                        <div className="mt-2">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-teal-100 text-teal-800 transition-all duration-300 hover:bg-teal-200 hover:scale-105">
                            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                            </svg>
                            Parent
                          </span>
                        </div>
                      </div>
                      
                      {/* Expand Icon for Children */}
                      <button 
                        onClick={() => handleArrowClick(member.id)}
                        className="text-green-500 hover:text-green-700 transition-colors duration-200 cursor-pointer"
                      >
                        <svg 
                          className={`w-4 h-4 transition-transform duration-200 ${
                            expandedMember === member.id ? 'rotate-180' : ''
                          }`} 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  
                  {/* Expanded Content for Children - Inside the card */}
                  {expandedMember === member.id && (
                    <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200 animate-in slide-in-from-top-2 duration-300 ease-out">
                      <h4 className="font-semibold text-green-800 mb-2">Child Details</h4>
                      <div className="grid grid-cols-1 gap-2 text-sm">
                        <div>
                          <span className="font-medium text-gray-700">Full Name:</span>
                            <span className="ml-2 text-gray-600">{member.firstName} {member.lastName}</span>
                      </div>
                        <div>
                          <span className="font-medium text-gray-700">Relationship:</span>
                          <span className="ml-2 text-gray-600">{member.relationship}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Birth Date:</span>
                          <span className="ml-2 text-gray-600">{member.birthDate}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Gender:</span>
                          <span className="ml-2 text-gray-600">{member.gender}</span>
                        </div>
                      </div>
                      <div className="mt-3">
                        <button 
                          onClick={() => handleDetailsToggle(member.id)}
                          className="text-green-600 hover:text-green-800 text-sm font-medium"
                        >
                          {showDetails[member.id] ? 'Hide' : 'Show'} Additional Info
                        </button>
                        {showDetails[member.id] && (
                          <div className="mt-2 p-3 bg-white rounded border animate-in fade-in duration-200 ease-out">
                            <p className="text-sm text-gray-600">
                              This is a child member of the family. They are part of the younger generation 
                              and may have their own children in the future.
                            </p>
                          </div>
                        )}
                    </div>
                  </div>
                )}
              </div>
            ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 bg-blue-50 rounded-lg p-4">
        <h4 className="font-medium text-blue-800 mb-2">Family Tree Features</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Clean, minimalist card design with rounded corners</li>
          <li>• Color-coded avatars with initials</li>
          <li>• Dashed connection lines between generations</li>
          <li>• Role badges for root and parent members</li>
        </ul>
      </div>
    </div>
  );
};

export default FamilyTree;
