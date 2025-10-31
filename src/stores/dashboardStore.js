/**
 * Dashboard Store
 * Manages dashboard statistics and filter state
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import ApiCalls from '../services/api/apiCalls';

const useDashboardStore = create(
  persist(
    (set, get) => ({
      // State
      statistics: null,
      loading: false,
      error: null,
      showFilterModal: false,
      selectedCountry: '',
      selectedState: '',
      selectedCity: '',
      sidebarPlaceSelection: null, // Track which place is active in sidebar
      countryChurches: null, // Stores churches data for selected country
      countryChurchesLoading: null, // Track which country is currently loading
      countryChurchesError: null, // Error for country churches fetch
      selectedCountryForChurches: null, // Track which country is selected for churches view
      selectedStateForChurches: null, // Track which state is selected for churches view
      stateChurches: null, // Stores churches data for selected state
      stateChurchesLoading: null, // Track which state is currently loading
      stateChurchesError: null, // Error for state churches fetch

      // Actions
      fetchChurchStatistics: async () => {
        set({ loading: true, error: null });
        
        try {
          const data = await ApiCalls.getChurchStatistics();
          set({
            statistics: data,
            loading: false,
            error: null,
          });
        } catch (err) {
          console.error('Failed to fetch church statistics:', err);
          set({
            loading: false,
            error: err.message || 'Failed to load church statistics',
          });
        }
      },

      // Filter Modal Actions
      openFilterModal: () => set({ showFilterModal: true }),
      closeFilterModal: () => set({ showFilterModal: false }),

      // Filter Selection Actions
      setSelectedCountry: (country) => set({ 
        selectedCountry: country,
        selectedState: '',
        selectedCity: '',
      }),

      setSelectedState: (state) => set({ 
        selectedState: state,
        selectedCity: '',
      }),

      setSelectedCity: (city) => set({ selectedCity: city }),

      clearAllFilters: () => set({
        selectedCountry: '',
        selectedState: '',
        selectedCity: '',
      }),

      // Sidebar place selection actions
      setSidebarPlaceSelection: (place) => set({ sidebarPlaceSelection: place }),
      clearSidebarPlaceSelection: () => set({ sidebarPlaceSelection: null }),

      // Utility Actions
      clearError: () => set({ error: null }),

      // Fetch churches by country
      fetchChurchesByCountry: async (countryName) => {
        set({ 
          countryChurchesLoading: countryName, 
          countryChurchesError: null,
          selectedCountryForChurches: countryName,
          selectedStateForChurches: null, // Clear state selection when new country is selected
          stateChurches: null, // Clear state churches
        });
        
        try {
          const data = await ApiCalls.getChurchesByCountry(countryName);
          set({
            countryChurches: {
              country: countryName,
              data: data
            },
            countryChurchesLoading: null,
            countryChurchesError: null,
          });
          console.log(`Churches data for ${countryName}:`, data);
          return data;
        } catch (err) {
          console.error(`Error fetching churches for ${countryName}:`, err);
          set({
            countryChurchesLoading: null,
            countryChurchesError: err.message || `Failed to load churches for ${countryName}`,
          });
          throw err;
        }
      },

      // Fetch churches by country and state
      fetchChurchesByState: async (countryName, stateName) => {
        set({ 
          stateChurchesLoading: stateName, 
          stateChurchesError: null,
          selectedStateForChurches: stateName,
        });
        
        try {
          const data = await ApiCalls.getChurchesByCountryAndState(countryName, stateName);
          set({
            stateChurches: {
              country: countryName,
              state: stateName,
              data: data
            },
            stateChurchesLoading: null,
            stateChurchesError: null,
          });
          console.log(`Churches data for ${countryName}, ${stateName}:`, data);
          return data;
        } catch (err) {
          console.error(`Error fetching churches for ${countryName}, ${stateName}:`, err);
          set({
            stateChurchesLoading: null,
            stateChurchesError: err.message || `Failed to load churches for ${stateName}`,
          });
          throw err;
        }
      },

      // Clear country churches data
      clearCountryChurches: () => set({ 
        countryChurches: null,
        countryChurchesError: null,
        selectedCountryForChurches: null,
        selectedStateForChurches: null,
        stateChurches: null,
        stateChurchesError: null,
      }),

      // Clear state churches data (go back to country view)
      clearStateChurches: () => set({ 
        stateChurches: null,
        stateChurchesError: null,
        selectedStateForChurches: null,
      }),

      // Get filtered statistics based on selections
      getFilteredStatistics: () => {
        const { statistics, selectedCountry, selectedState } = get();
        
        if (!statistics) return null;

        let filteredStats = { ...statistics };

        // Filter by country if selected
        if (selectedCountry) {
          filteredStats.countryStatistics = statistics.countryStatistics?.filter(
            countryData => countryData.country === selectedCountry
          ) || [];
          
          filteredStats.stateStatistics = statistics.stateStatistics?.filter(
            stateData => stateData.country === selectedCountry
          ) || [];
        }

        // Filter by state if selected
        if (selectedState) {
          filteredStats.stateStatistics = filteredStats.stateStatistics?.filter(
            stateData => stateData.state === selectedState
          ) || [];
        }

        return filteredStats;
      },

      // Get available states for selected country
      getAvailableStates: () => {
        const { statistics, selectedCountry } = get();
        
        if (!statistics?.stateStatistics || !selectedCountry) {
          return [];
        }

        return statistics.stateStatistics.filter(
          stateData => stateData.country === selectedCountry
        );
      },

      // Get available cities for selected state (placeholder for future implementation)
      getAvailableCities: () => {
        const { selectedState } = get();
        
        if (!selectedState) {
          return [];
        }

        // Placeholder - would be populated from API call
        return [
          { city: 'City 1', churchCount: 0, userCount: 0 },
          { city: 'City 2', churchCount: 0, userCount: 0 },
        ];
      },

      // Get all countries from API response
      getAllCountries: () => {
        const { statistics } = get();
        
        if (!statistics?.data?.countryStatistics) {
          return [];
        }

        return statistics.data.countryStatistics;
      },
    }),
    {
      name: 'dashboard-storage',
      partialize: (state) => ({
        selectedCountry: state.selectedCountry,
        selectedState: state.selectedState,
        selectedCity: state.selectedCity,
      }),
    }
  )
);

export default useDashboardStore;
