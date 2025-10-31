import React, { useState, useEffect } from 'react';
import { 
  MdSearch, 
  MdSort, 
  MdArrowUpward, 
  MdArrowDownward,
  MdHome,
  MdPerson,
  MdGroup,
  MdLocationOn,
  MdVisibility
} from 'react-icons/md';

const ChurchFamilies = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('Household Name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [filteredFamilies, setFilteredFamilies] = useState([]);

  const families = [
    {
      id: 1,
      name: 'Brown Family',
      household: 'Brown Household',
      primaryMember: 'Emily Brown',
      memberCount: 2,
      address: '321 Elm Drive, Anytown, ST 12345',
      avatar: 'EB',
      avatarColor: 'bg-red-500'
    },
    {
      id: 2,
      name: 'Davis Family',
      household: 'Davis Household',
      primaryMember: 'Robert Davis',
      memberCount: 3,
      address: '456 Oak Street, Anytown, ST 12345',
      avatar: 'RD',
      avatarColor: 'bg-purple-500'
    },
    {
      id: 3,
      name: 'Johnson Family',
      household: 'Johnson Household',
      primaryMember: 'Sarah Johnson',
      memberCount: 4,
      address: '789 Pine Avenue, Anytown, ST 12345',
      avatar: 'SJ',
      avatarColor: 'bg-green-500'
    },
    {
      id: 4,
      name: 'Smith Family',
      household: 'Smith Household',
      primaryMember: 'John Smith',
      memberCount: 2,
      address: '123 Maple Lane, Anytown, ST 12345',
      avatar: 'JS',
      avatarColor: 'bg-blue-500'
    },
    {
      id: 5,
      name: 'Williams Family',
      household: 'Williams Household',
      primaryMember: 'Michael Williams',
      memberCount: 3,
      address: '654 Cedar Road, Anytown, ST 12345',
      avatar: 'MW',
      avatarColor: 'bg-orange-500'
    }
  ];

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    // Filter families based on search term
    const filtered = families.filter(family => 
      family.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      family.household.toLowerCase().includes(searchTerm.toLowerCase()) ||
      family.primaryMember.toLowerCase().includes(searchTerm.toLowerCase()) ||
      family.address.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort families
    const sorted = [...filtered].sort((a, b) => {
      const aValue = a[sortBy.toLowerCase().replace(' ', '')] || a.name;
      const bValue = b[sortBy.toLowerCase().replace(' ', '')] || b.name;
      
      if (sortOrder === 'asc') {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    });

    setFilteredFamilies(sorted);
    
    return () => clearTimeout(timer);
  }, [searchTerm, sortBy, sortOrder]);

  const handleSortToggle = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="w-full">
      {/* Header Section - Compact */}
      <div className={`transition-all duration-500 transform ${
        isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
      }`}>
        {/* Title Section - Compact */}
        <div className="text-center mb-3">
          <div className="flex items-center justify-center mb-1">
            <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mr-1.5">
              <span className="text-white text-xs font-bold">👥</span>
            </div>
            <span className="text-2xl font-bold text-gray-800">All Church Families</span>
          </div>
          <p className="text-gray-600 text-xs">Browse and connect with families in your church community.</p>
        </div>

        {/* Search and Sort Section - Ultra Compact */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 mb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            {/* Search Section */}
            <div>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Search families..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="px-3 py-2 text-gray-700 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
                <button className="cursor-pointer bg-blue-300 text-white px-4 py-2 rounded-md transition-all duration-200 transform hover:scale-102 flex items-center gap-1.5 text-sm">
                  <MdSearch className="w-4 h-4" />
                  Search
                </button>
              </div>
            </div>

            {/* Sort Section */}
            <div className="flex items-center gap-1.5">
              <span className="text-gray-600 text-md">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 text-gray-700 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-200 min-w-[120px]"
              >
                <option value="Household Name">Household</option>
                <option value="Family Name">Family</option>
                <option value="Primary Member">Member</option>
                <option value="Member Count">Count</option>
              </select>
              <button
                onClick={handleSortToggle}
                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-all duration-200 transform hover:scale-102"
              >
                {sortOrder === 'asc' ? (
                  <MdArrowUpward className="w-4 h-4 text-gray-600" />
                ) : (
                  <MdArrowDownward className="w-4 h-4 text-gray-600" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Family Cards Grid - Compact */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFamilies.map((family, index) => (
          <div
            key={family.id}
            className={`bg-white rounded-lg shadow-md border border-gray-100 p-4 transition-all duration-400 transform hover:scale-102 hover:shadow-lg group cursor-pointer ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: `${index * 80}ms` }}
          >
            {/* Family Avatar */}
            <div className="flex justify-center mb-3">
              <div className={`w-12 h-12 ${family.avatarColor} rounded-full flex items-center justify-center text-white text-sm font-bold group-hover:scale-110 transition-transform duration-200`}>
                {family.avatar}
              </div>
            </div>

            {/* Family Name */}
            <h3 className="text-base font-bold text-gray-800 text-center mb-2 group-hover:text-blue-600 transition-colors duration-200">
              {family.name}
            </h3>

            {/* Family Details */}
            <div className="space-y-1.5 mb-3">
              <div className="flex items-center text-xs text-gray-600">
                <MdHome className="w-3 h-3 mr-1.5 text-gray-400" />
                <span className="truncate">{family.household}</span>
              </div>
              
              <div className="flex items-center text-xs text-gray-600">
                <MdPerson className="w-3 h-3 mr-1.5 text-gray-400" />
                <span className="truncate">{family.primaryMember}</span>
              </div>
              
              <div className="flex items-center text-xs text-gray-600">
                <MdGroup className="w-3 h-3 mr-1.5 text-gray-400" />
                <span>{family.memberCount} members</span>
              </div>
              
              <div className="flex items-start text-xs text-gray-500">
                <MdLocationOn className="w-3 h-3 mr-1.5 text-gray-400 mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed truncate">{family.address}</span>
              </div>
            </div>

            {/* View Details Button */}
            <div className="flex justify-center">
            <button className="cursor-pointer bg-blue-300 text-white  py-1.5 px-3 rounded-lg hover:bg-blue-300 transition-all duration-200 transform hover:scale-102 flex items-center justify-center gap-1.5 text-xs group/btn">
              <MdVisibility className="w-3 h-3 group-hover/btn:scale-110 transition-transform duration-200" />
              View Details
            </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State - Compact */}
      {filteredFamilies.length === 0 && (
        <div className={`text-center py-8 transition-all duration-500 transform ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}>
          <div className="text-4xl mb-3">🏠</div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">No families found</h3>
          <p className="text-gray-500 text-sm">Try adjusting your search criteria.</p>
        </div>
      )}
    </div>
  );
};

export default ChurchFamilies;
