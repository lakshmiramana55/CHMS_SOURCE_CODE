import React from 'react';
import { useDashboardStore } from '../../../stores';

const ChurchCards = () => {
  const {
    countryChurches,
    stateChurches,
    stateChurchesLoading,
    fetchChurchesByState,
    clearCountryChurches,
    clearStateChurches,
  } = useDashboardStore();

  // If state churches exist, show cities grouped by churches
  if (stateChurches && stateChurches.data) {
    const responseData = stateChurches.data;
    const churches = Array.isArray(responseData?.data) 
      ? responseData.data 
      : Array.isArray(responseData) 
      ? responseData 
      : [];

    if (churches.length === 0) {
      return (
        <div className="mb-6">
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
            <div className="text-center">
              <div className="text-gray-400 text-4xl mb-2">⛪</div>
              <h3 className="text-gray-600 font-medium">No Churches Found</h3>
              <p className="text-gray-500 text-sm mt-1">
                No churches available for {stateChurches.state}, {stateChurches.country}
              </p>
              <button
                onClick={clearStateChurches}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                ← Back to {stateChurches.country}
              </button>
            </div>
          </div>
        </div>
      );
    }

    // Group churches by city
    const citiesMap = {};
    churches.forEach(church => {
      const city = church.city || 'Unknown';
      if (!citiesMap[city]) {
        citiesMap[city] = {
          city: city,
          churches: [],
          churchCount: 0,
          userCount: 0
        };
      }
      citiesMap[city].churches.push(church);
      citiesMap[city].churchCount += 1;
      citiesMap[city].userCount += (church.userCount || 0);
    });

    const cities = Object.values(citiesMap);

    return (
      <div className="mb-6">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Cities in {stateChurches.state}, {stateChurches.country}
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              {cities.length} cit{cities.length !== 1 ? 'ies' : 'y'} with {churches.length} church{churches.length !== 1 ? 'es' : ''}
            </p>
          </div>
          <button
            onClick={clearStateChurches}
            className="px-4 py-2 cursor-pointer bg-blue-300 text-gray-700 rounded-lg hover:bg-blue-400 transition-colors text-sm font-medium"
          >
            ← Back to {stateChurches.country}
          </button>
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-6">
          {cities.map((cityData, index) => {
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
                key={cityData.city}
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

                {/* Card Content */}
                <div className="relative z-10 p-5 text-black">
                  {/* City Header */}
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-white bg-opacity-90 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <span className="text-lg font-bold text-gray-800">
                        {cityData.city.charAt(0) || '🏙️'}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors duration-300">
                        {cityData.city}
                      </h3>
                      <p className="text-xs text-gray-700 truncate">
                        {cityData.churchCount} church{cityData.churchCount !== 1 ? 'es' : ''}
                      </p>
                    </div>
                  </div>

                  {/* City Details */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between bg-white bg-opacity-80 backdrop-blur-sm rounded-lg px-3 py-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-700 text-xs">⛪</span>
                        <span className="text-xs font-medium text-gray-800">Churches</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">
                        {cityData.churchCount}
                      </span>
                    </div>

                    <div className="flex items-center justify-between bg-white bg-opacity-80 backdrop-blur-sm rounded-lg px-3 py-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-700 text-xs">👥</span>
                        <span className="text-xs font-medium text-gray-800">Users</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">
                        {cityData.userCount}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Show country churches with states
  if (!countryChurches) {
    return null;
  }

  // Handle different response structures
  const responseData = countryChurches.data;
  const churches = Array.isArray(responseData?.data) 
    ? responseData.data 
    : Array.isArray(responseData) 
    ? responseData 
    : [];

  // Get unique states from churches
  const uniqueStates = [...new Set(churches.map(church => church.state).filter(Boolean))];
  
  const handleStateClick = async (stateName) => {
    try {
      await fetchChurchesByState(countryChurches.country, stateName);
    } catch (err) {
      alert(`Error loading churches for ${stateName}. Please try again.`);
    }
  };

  if (churches.length === 0) {
    return (
      <div className="mb-6">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
          <div className="text-center">
            <div className="text-gray-400 text-4xl mb-2">⛪</div>
            <h3 className="text-gray-600 font-medium">No Churches Found</h3>
            <p className="text-gray-500 text-sm mt-1">
              No churches available for {countryChurches.country}
            </p>
            <button
              onClick={clearCountryChurches}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              ← Back to Countries
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Churches in {countryChurches.country}
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            {churches.length} church{churches.length !== 1 ? 'es' : ''} found across {uniqueStates.length} state{uniqueStates.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={clearCountryChurches}
          className="px-4 py-2 cursor-pointer bg-blue-300 text-gray-700 rounded-lg hover:bg-blue-400 transition-colors text-sm font-medium"
        >
          ← Back
        </button>
      </div>

      {/* States Section */}
      {uniqueStates.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Filter by State</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {uniqueStates.map((state, index) => {
              const stateChurchesCount = churches.filter(c => c.state === state).length;
              const isLoading = stateChurchesLoading === state;
              
              return (
                <button
                  key={state}
                  onClick={() => handleStateClick(state)}
                  disabled={isLoading}
                  className={`relative overflow-hidden rounded-lg shadow-md border-0 hover:shadow-lg transition-all duration-300 hover:scale-105 group animate-fade-in-up p-4 ${
                    isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-300 to-blue-100 opacity-90"></div>
                  
                  {/* Content */}
                  <div className="relative z-10 text-center">
                    <div className="text-lg font-bold text-gray-900 mb-1">{state}</div>
                    <div className="text-xs text-gray-700">
                      {stateChurchesCount} church{stateChurchesCount !== 1 ? 'es' : ''}
                    </div>
                  </div>

                  {/* Loading Overlay */}
                  {isLoading && (
                    <div className="absolute inset-0 bg-black bg-opacity-30 z-20 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

 
    </div>
  );
};

export default ChurchCards;

