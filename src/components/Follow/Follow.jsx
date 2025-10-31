import React, { useState, useEffect } from 'react';
import { 
  MdPerson, 
  MdGroup, 
  MdLocationOn, 
  MdEmail, 
  MdPhone,
  MdAdd,
  MdCheck,
  MdVisibility,
  MdFavorite,
  MdStar,
  MdTrendingUp,
  MdFilterList,
  MdSearch,
  MdNotifications,
  MdMoreVert,
  MdShare,
  MdMessage,
  MdRocket,
  MdFlashOn,
  MdTrendingFlat
} from 'react-icons/md';

const Follow = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('All');
  const [sortBy, setSortBy] = useState('Recent');
  const [followedMembers, setFollowedMembers] = useState(new Set());
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  const members = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Worship Leader',
      location: 'Downtown Campus',
      email: 'sarah.j@gracechurch.com',
      phone: '(555) 123-4567',
      avatar: 'SJ',
      avatarColor: 'bg-blue-500',
      status: 'Online',
      lastActive: '2 hours ago',
      followers: 45,
      following: 23,
      posts: 12,
      isFollowing: false,
      category: 'Leadership'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Youth Pastor',
      location: 'North Campus',
      email: 'michael.c@gracechurch.com',
      phone: '(555) 234-5678',
      avatar: 'MC',
      avatarColor: 'bg-green-500',
      status: 'Online',
      lastActive: '1 hour ago',
      followers: 38,
      following: 31,
      posts: 8,
      isFollowing: true,
      category: 'Ministry'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Small Group Leader',
      location: 'East Campus',
      email: 'emily.r@gracechurch.com',
      phone: '(555) 345-6789',
      avatar: 'ER',
      avatarColor: 'bg-purple-500',
      status: 'Away',
      lastActive: '4 hours ago',
      followers: 29,
      following: 42,
      posts: 15,
      isFollowing: false,
      category: 'Community'
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'Deacon',
      location: 'South Campus',
      email: 'david.t@gracechurch.com',
      phone: '(555) 456-7890',
      avatar: 'DT',
      avatarColor: 'bg-orange-500',
      status: 'Online',
      lastActive: '30 minutes ago',
      followers: 52,
      following: 28,
      posts: 6,
      isFollowing: true,
      category: 'Leadership'
    },
    {
      id: 5,
      name: 'Lisa Wang',
      role: 'Children\'s Ministry',
      location: 'West Campus',
      email: 'lisa.w@gracechurch.com',
      phone: '(555) 567-8901',
      avatar: 'LW',
      avatarColor: 'bg-pink-500',
      status: 'Offline',
      lastActive: '1 day ago',
      followers: 33,
      following: 19,
      posts: 9,
      isFollowing: false,
      category: 'Ministry'
    },
    {
      id: 6,
      name: 'James Wilson',
      role: 'Volunteer Coordinator',
      location: 'Central Campus',
      email: 'james.w@gracechurch.com',
      phone: '(555) 678-9012',
      avatar: 'JW',
      avatarColor: 'bg-indigo-500',
      status: 'Online',
      lastActive: '15 minutes ago',
      followers: 41,
      following: 35,
      posts: 11,
      isFollowing: true,
      category: 'Community'
    }
  ];

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    // Filter members based on search term and filter
    let filtered = members.filter(member => 
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Apply category filter
    if (filterBy !== 'All') {
      filtered = filtered.filter(member => member.category === filterBy);
    }

    // Sort members
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'Recent':
          return new Date(b.lastActive) - new Date(a.lastActive);
        case 'Followers':
          return b.followers - a.followers;
        case 'Name':
          return a.name.localeCompare(b.name);
        case 'Activity':
          return b.posts - a.posts;
        default:
          return 0;
      }
    });

    setFilteredMembers(sorted);
    
    return () => clearTimeout(timer);
  }, [searchTerm, filterBy, sortBy]);

  const handleFollowToggle = (memberId) => {
    setFollowedMembers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(memberId)) {
        newSet.delete(memberId);
      } else {
        newSet.add(memberId);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
      }
      return newSet;
    });
  };

  const handleMessageClick = (member) => {
    setSelectedMember(member);
    setShowMessageModal(true);
  };

  const handleShareClick = (member) => {
    setSelectedMember(member);
    setShowShareModal(true);
  };

  const handleSendMessage = (message) => {
    console.log('Sending message to', selectedMember.name, ':', message);
    setShowMessageModal(false);
    setSelectedMember(null);
  };

  const handleShare = (platform) => {
    console.log('Sharing', selectedMember.name, 'on', platform);
    setShowShareModal(false);
    setSelectedMember(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Online': return 'bg-green-500';
      case 'Away': return 'bg-yellow-500';
      case 'Offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="w-full relative">
      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed top-2 right-4 z-50 animate-slide-in-right">
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-lg shadow-lg flex items-center gap-2">
            <MdCheck className="w-5 h-5" />
            <span className="font-medium">Successfully followed!</span>
          </div>
        </div>
      )}

      {/* Header Section */}
      <div className={`transition-all duration-700 transform ${
        isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}>
        {/* Title Section */}
        <div className="text-center mb-2">
          <div className="flex items-center justify-center mb-2">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full flex items-center justify-center mr-3 shadow-lg animate-pulse">
              <MdRocket className="text-white text-lg animate-bounce" />
            </div>
            <span className="text-2xl font-bold text-gray-800">
              Follow Members
            </span>
          </div>
          <p className="text-gray-600 text-base">Connect and stay updated with church members</p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 mb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            {/* Search Section */}
            <div>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Search members..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="px-3 py-2 text-gray-700 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
                <button className="cursor-pointer bg-gradient-to-r from-blue-400 to-blue-300 text-white px-4 py-2 rounded-md transition-all duration-200 transform hover:scale-102 flex items-center gap-1.5 text-sm">
                  <MdSearch className="w-4 h-4" />
                  Search
                </button>
              </div>
            </div>

            {/* Filter and Sort Section */}
            <div className="flex items-center gap-1.5">
              <span className="text-gray-600 text-md">Filters:</span>
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="px-3 py-2 text-gray-700 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-200 min-w-[120px]"
              >
                <option value="All">All Categories</option>
                <option value="Leadership">Leadership</option>
                <option value="Ministry">Ministry</option>
                <option value="Community">Community</option>
              </select>
              
              <span className="text-gray-600 text-md">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 text-gray-700 text-sm border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-200 min-w-[120px]"
              >
                <option value="Recent">Recent Activity</option>
                <option value="Followers">Most Followers</option>
                <option value="Name">Name</option>
                <option value="Activity">Most Active</option>
              </select>
            </div>
          </div>

          {/* Stats */}
          {/* <div className="mt-2 text-xs text-gray-500">
            {filteredMembers.length} members found • {followedMembers.size} following
          </div> */}
        </div>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((member, index) => (
          <div
            key={member.id}
            className={`bg-gradient-to-br from-white via-gray-50 to-white rounded-xl shadow-lg border border-gray-200 p-5 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl group cursor-pointer relative overflow-hidden ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
            style={{ transitionDelay: `${index * 100}ms` }}
            onMouseEnter={() => setHoveredCard(member.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Animated Background */}
            <div className={` ${
              hoveredCard === member.id ? 'animate-pulse' : ''
            }`}></div>
            
            {/* Floating Elements */}
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              <div className="flex gap-1">
                <button 
                  onClick={() => handleShareClick(member)}
                  className="p-1.5 bg-white/80 rounded-full shadow-md hover:bg-blue-100 transition-colors duration-200 cursor-pointer"
                >
                  <MdShare className="w-3 h-3 text-gray-600" />
                </button>
                <button 
                  onClick={() => handleMessageClick(member)}
                  className="p-1.5 bg-white/80 rounded-full shadow-md hover:bg-green-100 transition-colors duration-200 cursor-pointer"
                >
                  <MdMessage className="w-3 h-3 text-gray-600" />
                </button>
              </div>
            </div>
            {/* Member Header */}
            <div className="relative z-10 flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="relative group/avatar">
                  <div className={`w-14 h-14 ${member.avatarColor} rounded-full flex items-center justify-center text-white text-lg font-bold group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                    {member.avatar}
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 ${getStatusColor(member.status)} rounded-full border-3 border-white shadow-md animate-pulse`}></div>
                  {/* Glow Effect */}
                  <div className={`absolute inset-0 ${member.avatarColor} rounded-full opacity-0 group-hover:opacity-30 blur-md transition-opacity duration-300`}></div>
                </div>
                <div className="ml-4">
                  <h3 className="text-base font-bold text-gray-800  transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-500 font-medium">{member.role}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <div className={`w-2 h-2 ${getStatusColor(member.status)} rounded-full animate-pulse`}></div>
                    <span className="text-xs text-gray-400">{member.status}</span>
                  </div>
                </div>
              </div>
              
              {/* Enhanced Follow Button */}
              <button
                onClick={() => handleFollowToggle(member.id)}
                className={`px-4 py-2 cursor-pointer rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-110 flex items-center gap-2 shadow-md hover:shadow-lg ${
                  followedMembers.has(member.id) || member.isFollowing
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700'
                    : 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:from-blue-100 hover:to-blue-200 hover:text-blue-700'
                }`}
              >
                {followedMembers.has(member.id) || member.isFollowing ? (
                  <>
                    <MdCheck className="w-4 h-4 animate-bounce cursor-pointer" />
                    Following
                  </>
                ) : (
                  <>
                    <MdAdd className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200 cursor-pointer" />
                    Follow
                  </>
                )}
              </button>
            </div>

            {/* Member Details */}
            <div className="relative z-10 space-y-3 mb-4">
              <div className="flex items-center text-sm text-gray-600 group-hover:text-gray-800 transition-colors duration-200">
                <MdLocationOn className="w-4 h-4 mr-2 text-blue-500 group-hover:scale-110 transition-transform duration-200" />
                <span className="font-medium">{member.location}</span>
              </div>
              
              <div className="flex items-center text-sm text-gray-600 group-hover:text-gray-800 transition-colors duration-200">
                <MdEmail className="w-4 h-4 mr-2 text-green-500 group-hover:scale-110 transition-transform duration-200" />
                <span className="truncate font-medium">{member.email}</span>
              </div>
              
              <div className="flex items-center text-sm text-gray-600 group-hover:text-gray-800 transition-colors duration-200">
                <MdPhone className="w-4 h-4 mr-2 text-purple-500 group-hover:scale-110 transition-transform duration-200" />
                <span className="font-medium">{member.phone}</span>
              </div>
            </div>

            {/* Enhanced Stats */}
            <div className="relative z-10 grid grid-cols-3 gap-3 mb-4">
              <div className="text-center p-2 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg group-hover:from-blue-100 group-hover:to-blue-200 transition-all duration-300">
                <div className="text-lg font-bold text-blue-600 group-hover:scale-110 transition-transform duration-200">{member.followers}</div>
                <div className="text-xs text-blue-500 font-medium">Followers</div>
              </div>
              <div className="text-center p-2 bg-gradient-to-br from-green-50 to-green-100 rounded-lg group-hover:from-green-100 group-hover:to-green-200 transition-all duration-300">
                <div className="text-lg font-bold text-green-600 group-hover:scale-110 transition-transform duration-200">{member.following}</div>
                <div className="text-xs text-green-500 font-medium cursor-pointer">Following</div>
              </div>
              <div className="text-center p-2 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg transition-all duration-300">
                <div className="text-lg font-bold text-purple-600 group-hover:scale-110 transition-transform duration-200">{member.posts}</div>
                <div className="text-xs text-purple-500 font-medium">Posts</div>
              </div>
            </div>

            {/* Enhanced Activity Status */}
            <div className="relative z-10 flex items-center justify-between pt-3 border-t border-gray-200 transition-colors duration-300">
              <div className="flex items-center text-sm text-gray-600">
                <div className={`w-3 h-3 ${getStatusColor(member.status)} rounded-full mr-2 animate-pulse shadow-sm`}></div>
                <span className="font-medium">{member.status}</span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <MdTrendingFlat className="w-3 h-3 mr-1 text-gray-400" />
                <span className="font-medium">{member.lastActive}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Empty State */}
      {filteredMembers.length === 0 && (
        <div className={`text-center py-12 transition-all duration-700 transform ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          <div className="relative mb-6">
            <div className="text-6xl mb-4 animate-bounce">👥</div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-xl animate-pulse"></div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No members found</h3>
          <p className="text-gray-500 text-base mb-4">Try adjusting your search criteria or filters.</p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
            <MdFlashOn className="w-4 h-4 text-yellow-500 animate-pulse" />
            <span>Live search updates</span>
          </div>
        </div>
      )}

      {/* Message Modal */}
      {showMessageModal && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 ${selectedMember.avatarColor} rounded-full flex items-center justify-center text-white font-bold`}>
                {selectedMember.avatar}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Send Message</h3>
                <p className="text-sm text-gray-600">to {selectedMember.name}</p>
              </div>
            </div>
            
            <textarea
              placeholder="Type your message here..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows="4"
            />
            
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setShowMessageModal(false)}
                className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSendMessage("Hello!")}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 ${selectedMember.avatarColor} rounded-full flex items-center justify-center text-white font-bold`}>
                {selectedMember.avatar}
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Share Profile</h3>
                <p className="text-sm text-gray-600">{selectedMember.name}</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => handleShare('Facebook')}
                className="w-full p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center gap-3"
              >
                <span>📘</span>
                <span>Share on Facebook</span>
              </button>
              <button
                onClick={() => handleShare('Twitter')}
                className="w-full p-3 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors duration-200 flex items-center gap-3"
              >
                <span>🐦</span>
                <span>Share on Twitter</span>
              </button>
              <button
                onClick={() => handleShare('WhatsApp')}
                className="w-full p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200 flex items-center gap-3"
              >
                <span>💬</span>
                <span>Share on WhatsApp</span>
              </button>
              <button
                onClick={() => handleShare('Copy Link')}
                className="w-full p-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors duration-200 flex items-center gap-3"
              >
                <span>📋</span>
                <span>Copy Profile Link</span>
              </button>
            </div>
            
            <button
              onClick={() => setShowShareModal(false)}
              className="w-full mt-4 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Follow;
