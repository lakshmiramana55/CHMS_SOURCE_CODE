import React, { useState, useEffect } from 'react';
import { 
  MdPeople, 
  MdHome, 
  MdGroups, 
  MdVolunteerActivism,
  MdTrendingUp,
  MdPersonAdd,
  MdGroupAdd,
  MdEvent
} from 'react-icons/md';

const MemberDirectory = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [animatedNumbers, setAnimatedNumbers] = useState({
    totalMembers: 0,
    activeFamilies: 0,
    smallGroups: 0,
    ministryTeams: 0
  });

  const targetNumbers = {
    totalMembers: 1247,
    activeFamilies: 312,
    smallGroups: 28,
    ministryTeams: 15
  };

  useEffect(() => {
    // Trigger animation after component mounts
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    // Animate numbers
    const animateNumbers = () => {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepDuration = duration / steps;

      let step = 0;
      const interval = setInterval(() => {
        step++;
        const progress = step / steps;
        const easeOut = 1 - Math.pow(1 - progress, 3); // Ease out cubic

        setAnimatedNumbers({
          totalMembers: Math.floor(targetNumbers.totalMembers * easeOut),
          activeFamilies: Math.floor(targetNumbers.activeFamilies * easeOut),
          smallGroups: Math.floor(targetNumbers.smallGroups * easeOut),
          ministryTeams: Math.floor(targetNumbers.ministryTeams * easeOut)
        });

        if (step >= steps) {
          clearInterval(interval);
          setAnimatedNumbers(targetNumbers);
        }
      }, stepDuration);
    };

    const numberTimer = setTimeout(animateNumbers, 300);
    
    return () => {
      clearTimeout(timer);
      clearTimeout(numberTimer);
    };
  }, []);

  const statsCards = [
    {
      title: "Total Members",
      value: animatedNumbers.totalMembers,
      icon: MdPeople,
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
      borderColor: "border-blue-200",
      trend: "+12%",
      trendIcon: MdTrendingUp,
      description: "Active church members"
    },
    {
      title: "Active Families",
      value: animatedNumbers.activeFamilies,
      icon: MdHome,
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
      borderColor: "border-green-200",
      trend: "+8%",
      trendIcon: MdTrendingUp,
      description: "Registered families"
    },
    {
      title: "Small Groups",
      value: animatedNumbers.smallGroups,
      icon: MdGroups,
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
      borderColor: "border-purple-200",
      trend: "+3",
      trendIcon: MdGroupAdd,
      description: "Active small groups"
    },
    {
      title: "Ministry Teams",
      value: animatedNumbers.ministryTeams,
      icon: MdVolunteerActivism,
      color: "from-orange-500 to-orange-600",
      bgColor: "from-orange-50 to-orange-100",
      borderColor: "border-orange-200",
      trend: "+2",
      trendIcon: MdEvent,
      description: "Ministry teams"
    }
  ];

  return (
    <div className="w-full">
      {/* Member Directory Status Section - Compact */}
      <div className={`bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg shadow-md border border-gray-200 p-4 mb-4 transition-all duration-500 transform ${
        isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
      }`}>
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mr-2">
              <MdPeople className="text-white text-sm" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Member Directory</h2>
          </div>
          <p className="text-gray-600 text-sm mb-2">This component has been migrated to V2. Enhanced features are available.</p>
          <div className="inline-flex items-center px-3 py-1 bg-white rounded-full shadow-sm border border-gray-200">
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-1.5 animate-pulse"></div>
            <p className="text-gray-500 text-xs">No members found</p>
          </div>
        </div>
      </div>

      {/* Statistics Dashboard - Compact */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {statsCards.map((card, index) => {
          const IconComponent = card.icon;
          const TrendIcon = card.trendIcon;
          
          return (
            <div
              key={card.title}
              className={`bg-white rounded-lg shadow-md border border-gray-100 p-4 transition-all duration-400 transform hover:scale-102 hover:shadow-lg group cursor-pointer relative overflow-hidden ${
                isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {/* Animated Background */}
              <div className={`absolute inset-0 bg-gradient-to-r ${card.bgColor} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              {/* Card Header */}
              <div className="flex items-center justify-between mb-2">
                <div className={`w-8 h-8 bg-gradient-to-r ${card.bgColor} rounded-md flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  <IconComponent className={`text-sm bg-gradient-to-r ${card.color} bg-clip-text text-transparent`} />
                </div>
                <div className="flex items-center text-green-600 text-xs font-medium">
                  <TrendIcon className="w-3 h-3 mr-0.5" />
                  {card.trend}
                </div>
              </div>

              {/* Card Content */}
              <div className="mb-2">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  {card.title}
                </div>
                <div className={`text-2xl font-bold bg-gradient-to-r ${card.color} bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-200`}>
                  {card.value.toLocaleString()}
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-500 truncate">{card.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Action Cards - Compact */}
      {/* <div className={`mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 transition-all duration-500 transform ${
        isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
      }`} style={{ transitionDelay: '400ms' }}>
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-md p-4 text-white hover:shadow-lg transition-all duration-300 transform hover:scale-102 cursor-pointer group">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold mb-1">Add New Member</h3>
              <p className="text-blue-100 text-xs">Register a new church member</p>
            </div>
            <MdPersonAdd className="text-xl text-blue-200 group-hover:scale-110 transition-transform duration-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg shadow-md p-4 text-white hover:shadow-lg transition-all duration-300 transform hover:scale-102 cursor-pointer group">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold mb-1">Create Small Group</h3>
              <p className="text-green-100 text-xs">Start a new small group</p>
            </div>
            <MdGroupAdd className="text-xl text-green-200 group-hover:scale-110 transition-transform duration-200" />
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default MemberDirectory;
