import React from 'react';
import { useDashboardStore } from '../../../stores';

const CountryCards = () => {
  const {
    statistics,
    loading,
    error,
    countryChurchesLoading,
    countryChurchesError,
    fetchChurchesByCountry,
  } = useDashboardStore();

  // Handle country card click
  const handleCountryClick = async (countryName) => {
    try {
      await fetchChurchesByCountry(countryName);
    } catch (err) {
      // Error is already handled in the store
      alert(`Error loading churches for ${countryName}. Please try again.`);
    }
  };

  // Group data by country
  const getGroupedData = () => {
    if (!statistics?.data?.stateStatistics) return {};
    
    const grouped = {};
    statistics.data.stateStatistics.forEach(item => {
      if (!grouped[item.country]) {
        grouped[item.country] = {
          country: item.country,
          states: [],
          totalChurches: 0,
          totalUsers: 0
        };
      }
      grouped[item.country].states.push(item);
      grouped[item.country].totalChurches += item.churchCount;
      grouped[item.country].totalUsers += item.userCount;
    });
    
    return grouped;
  };

  const groupedData = getGroupedData();
  const countries = Object.values(groupedData);

  if (loading) {
    return (
      <div className="mb-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Loading countries...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mb-6">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-center">
            <div className="text-red-600 mr-3">⚠️</div>
            <div>
              <h3 className="text-red-800 font-medium">Error Loading Countries</h3>
              <p className="text-red-600 text-sm mt-1">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!statistics?.data?.stateStatistics || statistics.data.stateStatistics.length === 0) {
    return (
      <div className="mb-6">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
          <div className="text-center">
            <div className="text-gray-400 text-4xl mb-2">🌍</div>
            <h3 className="text-gray-600 font-medium">No Country Data Available</h3>
            <p className="text-gray-500 text-sm mt-1">Country statistics will appear here once data is available.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6">
      {/* Countries Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {countries.map((country, index) => {
          // Generate unique gradient backgrounds
          const gradients = [
            'from-blue-400 via-blue-500 to-blue-600',
            'from-purple-400 via-purple-500 to-purple-600',
            'from-green-400 via-green-500 to-green-600',
            'from-pink-400 via-pink-500 to-pink-600',
            'from-orange-400 via-orange-500 to-orange-600',
            'from-teal-400 via-teal-500 to-teal-600',
            'from-indigo-400 via-indigo-500 to-indigo-600',
            'from-red-400 via-red-500 to-red-600'
          ];
          const gradient = gradients[index % gradients.length];
          
          return (
            <div 
              key={index} 
              onClick={() => handleCountryClick(country.country)}
              className={`relative overflow-hidden rounded-xl shadow-lg border-0 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 group animate-fade-in-up cursor-pointer`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r from-blue-300 to-blue-100 opacity-90`}></div>
              
              {/* Animated Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white to-transparent transform rotate-12 scale-150 animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-l from-white to-transparent transform -rotate-12 scale-150 animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute top-3 right-3 w-6 h-6 bg-white bg-opacity-20 rounded-full animate-bounce"></div>
              <div className="absolute bottom-3 left-3 w-5 h-5 bg-white bg-opacity-20 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
              
              {/* Loading Overlay */}
              {countryChurchesLoading === country.country && (
                <div className="absolute inset-0 bg-black bg-opacity-40 z-20 flex items-center justify-center rounded-xl">
                  <div className="bg-white rounded-lg p-3 shadow-xl">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                  </div>
                </div>
              )}
              
              {/* Card Content */}
              <div className="relative z-10 p-5 text-black">
                {/* Country Header */}
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-white bg-opacity-90 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <span className="text-lg font-bold text-gray-800">
                      {country.country.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors duration-300">
                      {country.country}
                    </h3>
                    
                  </div>
                </div>

                {/* Statistics */}
                {/* <div className="space-y-2">
                  <div className="flex items-center justify-between bg-white bg-opacity-80 backdrop-blur-sm rounded-lg px-3 py-2 group-hover:bg-opacity-90 transition-all duration-300">
                    <div className="flex items-center space-x-2">
                      <div className="w-7 h-7 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-gray-700 text-xs">⛪</span>
                      </div>
                      <span className="text-xs font-medium text-gray-800">Churches</span>
                    </div>
                    <span className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                      {country.totalChurches.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between bg-white bg-opacity-80 backdrop-blur-sm rounded-lg px-3 py-2 group-hover:bg-opacity-90 transition-all duration-300">
                    <div className="flex items-center space-x-2">
                      <div className="w-7 h-7 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-gray-700 text-xs">👥</span>
                      </div>
                      <span className="text-xs font-medium text-gray-800">Users</span>
                    </div>
                    <span className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                      {country.totalUsers.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between bg-white bg-opacity-80 backdrop-blur-sm rounded-lg px-3 py-2 group-hover:bg-opacity-90 transition-all duration-300 border-t border-gray-200">
                    <div className="flex items-center space-x-2">
                      <div className="w-7 h-7 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-gray-700 text-xs">📊</span>
                      </div>
                      <span className="text-xs font-medium text-gray-800">Total</span>
                    </div>
                    <span className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                      {(country.totalChurches + country.totalUsers).toLocaleString()}
                    </span>
                  </div>
                </div> */}

                {/* Progress Bar */}
                {/* <div className="mt-3">
                  <div className="w-full bg-white bg-opacity-60 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ 
                        width: `${Math.min(((country.totalChurches + country.totalUsers) / Math.max(...countries.map(c => c.totalChurches + c.totalUsers))) * 100, 100)}%`,
                        animationDelay: `${index * 200}ms`
                      }}
                    ></div>
                  </div>
                  <p className="text-[10px] text-gray-700 mt-1 text-center">
                    {(((country.totalChurches + country.totalUsers) / Math.max(...countries.map(c => c.totalChurches + c.totalUsers))) * 100).toFixed(1)}% of max
                  </p>
                </div> */}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default CountryCards;
