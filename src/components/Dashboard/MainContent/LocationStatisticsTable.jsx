import React, { useState, useEffect } from 'react';
import { useDashboardStore } from '../../../stores';
import ReusableTable from './ReusableTable';

const LocationStatisticsTable = () => {
  const {
    statistics,
    loading,
    error,
    selectedCountry,
    selectedState,
    selectedCity,
    getAvailableStates,
    getAvailableCities,
  } = useDashboardStore();

  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [filterConfig, setFilterConfig] = useState({ 
    showActiveOnly: false,
    searchTerm: ''
  });

  // Sort function
  const sortData = (data, key, direction) => {
    if (!key) return data;
    
    return [...data].sort((a, b) => {
      let aVal = a[key];
      let bVal = b[key];
      
      // Handle numeric values
      if (key === 'churchCount' || key === 'userCount') {
        aVal = Number(aVal);
        bVal = Number(bVal);
      }
      
      if (aVal < bVal) return direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return direction === 'asc' ? 1 : -1;
      return 0;
    });
  };

  // Filter function
  const filterData = (data) => {
    let filtered = data;
    
    // Filter by active status
    if (filterConfig.showActiveOnly) {
      filtered = filtered.filter(item => item.userCount > 0);
    }
    
    // Filter by search term
    if (filterConfig.searchTerm) {
      const searchLower = filterConfig.searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.country.toLowerCase().includes(searchLower) ||
        item.state.toLowerCase().includes(searchLower)
      );
    }
    
    return filtered;
  };

  // Handle sort
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Handle filter changes
  const handleFilterChange = (filterType, value) => {
    setFilterConfig(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  // Get processed data
  const getProcessedData = () => {
    if (!statistics?.data?.stateStatistics) return [];
    
    let data = statistics.data.stateStatistics;
    
    // Apply filters
    data = filterData(data);
    
    // Apply sorting
    if (sortConfig.key) {
      data = sortData(data, sortConfig.key, sortConfig.direction);
    }
    
    return data;
  };

  const processedData = getProcessedData();


  // Define table columns
  const columns = [
    {
      header: 'Country',
      key: 'country',
      render: (row) => (
        <div className="flex items-center">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
            <span className="text-xs font-medium text-blue-600">
              {row.country.charAt(0)}
            </span>
          </div>
          <div className="text-sm font-medium text-gray-900">
            {row.country}
          </div>
        </div>
      )
    },
    {
      header: 'State/Province',
      key: 'state',
      render: (row) => (
        <div className="text-sm text-gray-900 font-medium">
          {row.state}
        </div>
      )
    },
    {
      header: 'Churches',
      key: 'churchCount',
      render: (row) => (
        <div className="flex items-center">
          <div className="text-sm font-semibold text-blue-600">
            {row.churchCount.toLocaleString()}
          </div>
          <div className="ml-2 text-xs text-gray-500">
            churches
          </div>
        </div>
      )
    },
    {
      header: 'Users',
      key: 'userCount',
      render: (row) => (
        <div className="flex items-center">
          <div className="text-sm font-semibold text-green-600">
            {row.userCount.toLocaleString()}
          </div>
          <div className="ml-2 text-xs text-gray-500">
            users
          </div>
        </div>
      )
    },
    {
      header: 'Total Members',
      key: 'totalMembers',
      render: (row) => {
        const totalMembers = row.churchCount + row.userCount;
        return (
          <div className="text-sm font-semibold text-gray-900">
            {totalMembers.toLocaleString()}
          </div>
        );
      }
    },

  ];

  if (loading) {
    return (
      <div className="mb-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Loading location statistics...</span>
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
              <h3 className="text-red-800 font-medium">Error Loading Location Data</h3>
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
            <div className="text-gray-400 text-4xl mb-2">📍</div>
            <h3 className="text-gray-600 font-medium">No Location Data Available</h3>
            <p className="text-gray-500 text-sm mt-1">Location statistics will appear here once data is available.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6">
      {/* Filter Controls */}
      <div className="mb-2 flex flex-col sm:flex-row gap-3">
        <div>
           <input
             type="text"
             placeholder="Search by country or state..."
             value={filterConfig.searchTerm}
             onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
             className="w-60 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 text-base text-black font-medium"
           />
        </div>

      </div>

      {/* Reusable Table */}
      <ReusableTable
        columns={columns}
        data={processedData}
        showSerialNumber={true}
         headerColor="bg-gradient-to-r from-blue-300 to-blue-300"
        className="min-w-[800px]"
      />
      

    </div>
  );
};

export default LocationStatisticsTable;