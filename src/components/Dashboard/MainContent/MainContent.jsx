import React, { useEffect } from 'react';
import { useDashboardStore } from '../../../stores';
import CountryCards from './CountryCards';
import ChurchCards from './ChurchCards';

const MainContent = () => {
  // Zustand store
  const {
    statistics,
    loading,
    error,
    showFilterModal,
    selectedCountry,
    selectedState,
    selectedCity,
    sidebarPlaceSelection,
    countryChurches,
    stateChurches,
    fetchChurchStatistics,
    openFilterModal,
    closeFilterModal,
    setSelectedCountry,
    setSelectedState,
    setSelectedCity,
    clearAllFilters,
    getAvailableStates,
    getAvailableCities,
    getAllCountries,
  } = useDashboardStore();


  useEffect(() => {
    fetchChurchStatistics();
  }, [fetchChurchStatistics]);

  return (
    <main className="p-6 md:p-8 w-full">
      <div className="w-full">


        {/* Church Statistics Section */}
        {loading && (
          <div className="mb-8">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-3 text-gray-600">Loading church statistics...</span>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-8">
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <div className="flex items-center">
                <div className="text-red-600 mr-3">⚠️</div>
                <div>
                  <h3 className="text-red-800 font-medium">Error Loading Statistics</h3>
                  <p className="text-red-600 text-sm mt-1">{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Show Church Cards when a country or state is selected, otherwise show Country Cards */}
        {(countryChurches || stateChurches) ? (
          <div className="mb-8">
            <div >
              <ChurchCards />
            </div>
          </div>
        ) : statistics && (
          <div className="mb-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Countries Overview</h2>
              <CountryCards />
            </div>
          </div>
        )}


        {/* Mobile-specific content */}
        <div className="mt-6 lg:hidden">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
            <h3 className="text-lg font-semibold text-purple-700 mb-2">Mobile Navigation</h3>
            <p className="text-sm text-purple-600">Use the menu button in the header to access navigation.</p>
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      {showFilterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Filter by Location</h2>
                <button
                  onClick={closeFilterModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                {/* Country Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                  <select
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="w-full px-3 text-black py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Country</option>
                    {statistics?.data?.countryStatistics?.map((countryData, index) => (
                      <option key={index} value={countryData.country}>
                        {countryData.country}
                      </option>
                    ))}
                  </select>
                </div>

                {/* State Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    disabled={!selectedCountry}
                    className="w-full px-3 py-2 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                  >
                    <option value="">Select State</option>
                    {getAvailableStates().map((stateData, index) => (
                        <option key={index} value={stateData.state}>
                          {stateData.state} ({stateData.churchCount} churches, {stateData.userCount} users)
                        </option>
                      ))}
                  </select>
                </div>

                {/* City Dropdown - Placeholder for future implementation */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    disabled={!selectedState}
                    className="w-full px-3 py-2 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                  >
                    <option value="">Select City</option>
                    {getAvailableCities().map((cityData, index) => (
                      <option key={index} value={cityData.city}>
                        {cityData.city} ({cityData.churchCount} churches, {cityData.userCount} users)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={clearAllFilters}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Clear All
                </button>
                <button
                  onClick={closeFilterModal}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                >
                  Apply Filter
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default MainContent;
