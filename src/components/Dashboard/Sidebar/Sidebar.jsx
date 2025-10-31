import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  MdDashboard, 
  MdAutoAwesome, 
  MdFamilyRestroom, 
  MdPeople, 
  MdEvent, 
  MdFavorite, 
  MdMenuBook, 
  MdPerson, 
  MdSecurity,
  MdKeyboardArrowDown
} from 'react-icons/md';
import { useSidebar } from '../../../contexts/SidebarContext';
import { useDashboardStore } from '../../../stores';

import gracechurchlogo from '../../../../public/assets/images/Grace Community Church Logo.png'
const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { closeSidebar } = useSidebar();
  const { 
    sidebarPlaceSelection, 
    setSidebarPlaceSelection, 
    clearSidebarPlaceSelection,
    getAllCountries 
  } = useDashboardStore();
  const [activeItem, setActiveItem] = useState('Dashboard');
  const [expandedSections, setExpandedSections] = useState({
    'Main': true,
    'Places': false,
    'Ministry': false,
    'Account': false
  });

  // Check if device is mobile
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItems = {
    'Main': [
      { name: 'Dashboard', icon: MdDashboard, path: '/dashboard' },
      { name: 'Wall of Wonder', icon: MdAutoAwesome, path: '/wall-of-wonder' },
      { name: 'My Family', icon: MdFamilyRestroom, path: '/my-family' }
    ],
    'Places': getAllCountries().map(country => ({
      name: country.country,
      icon: MdDashboard, // You can use a location icon here
      isPlace: true,
      data: country
    })),
    'Ministry': [
      { name: 'People', icon: MdPeople, path: '/people' },
      { name: 'Events', icon: MdEvent, path: '/events' },
      { name: 'Spiritual Path', icon: MdFavorite, path: '/spiritual-path' },
      { name: 'Bible Study', icon: MdMenuBook, path: '/bible-study' }
    ],
    'Account': [
      { name: 'Profile', icon: MdPerson, path: '/profile' },
      { name: 'Privacy & Security', icon: MdSecurity, path: '/privacy-and-security' }
    ]
  };

  // Update active item based on current location
  useEffect(() => {
    const currentPath = location.pathname;
    
    // Find the menu item that matches the current path and auto-expand its section
    let foundActiveItem = null;
    let foundSection = null;
    
    Object.entries(menuItems).forEach(([section, items]) => {
      items.forEach(item => {
        if (item.path === currentPath) {
          foundActiveItem = item.name;
          foundSection = section;
        }
      });
    });

    if (foundActiveItem) {
      setActiveItem(foundActiveItem);
      
      // Close all sections first, then open only the section containing the active item
      setExpandedSections(prev => {
        const newState = {};
        Object.keys(prev).forEach(key => {
          newState[key] = false;
        });
        if (foundSection) {
          newState[foundSection] = true;
        }
        return newState;
      });
    }
  }, [location.pathname]);

  const toggleSection = (sectionName) => {
    setExpandedSections(prev => {
      const newState = { ...prev };
      // Close all other sections
      Object.keys(newState).forEach(key => {
        newState[key] = false;
      });
      // Toggle the clicked section
      newState[sectionName] = !prev[sectionName];
      return newState;
    });
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 bottom-0 w-64 bg-gradient-to-b from-blue-300 to-blue-50 overflow-y-auto z-40 border-r border-gray-200 shadow-lg transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Header */}
        <div className="pt-2 mb-0">
          <div className="flex items-center justify-center">
            <img src={gracechurchlogo} alt="Grace Community Church Logo" className="w-16 h-16 border-2 border-gray-200 rounded-2xl" />
          </div>
        </div>

        {/* Navigation */}
        <div className="p-4">
          {/* Show selected place details when a place is active */}
          {sidebarPlaceSelection && (
            <div className="mb-4">
              <div className="bg-gradient-to-r from-blue-300 to-blue-100 text-gray-900 font-medium shadow-xl rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-blue-600">
                      {sidebarPlaceSelection.country.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-medium">{sidebarPlaceSelection.country}</div>
                    <div className="text-xs text-gray-600">
                      {sidebarPlaceSelection.churchCount} churches, {sidebarPlaceSelection.userCount} users
                    </div>
                  </div>
                </div>
                <button
                  onClick={clearSidebarPlaceSelection}
                  className="mt-2 w-full text-xs text-gray-600 hover:text-gray-800 transition-colors"
                >
                  ← Back to all places
                </button>
              </div>
            </div>
          )}

          {/* Always show all menu items */}
          {Object.entries(menuItems).map(([section, items]) => (
            <div key={section} className="mb-2">
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section)}
                className="w-full cursor-pointer flex items-center justify-between text-gray-800 text-base font-medium mb-3 py-2 px-3 bg-white rounded-lg hover:bg-white transition-colors"
              >
                <span className="text-left">{section}</span>
                <MdKeyboardArrowDown 
                  className={`w-4 h-4 text-black transition-transform duration-200 ${
                    expandedSections[section] ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {/* Section Items */}
              {expandedSections[section] && (
                <div >
                  {items.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => {
                        setActiveItem(item.name);
                        
                        // Handle place selection
                        if (item.isPlace) {
                          setSidebarPlaceSelection(item.data);
                          // Keep all sections open when a place is selected
                        } else if (item.path) {
                          // Clear place selection when navigating to other pages
                          clearSidebarPlaceSelection();
                          navigate(item.path);
                          // Close all sections except the current one
                          setExpandedSections(prev => {
                            const newState = {};
                            Object.keys(prev).forEach(key => {
                              newState[key] = false;
                            });
                            newState[section] = true;
                            return newState;
                          });
                        }
                      }}
                      className={`w-full cursor-pointer flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                        activeItem === item.name
                          ? 'bg-gradient-to-r from-blue-300 to-blue-100 text-gray-900 font-medium shadow-xl'
                          : 'text-gray-900 hover:text-gray-900'
                      }`}
                    >
                      <item.icon className="text-lg text-white flex-shrink-0" />
                      <span className="font-medium text-sm">{item.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </>
  );
};

export default Sidebar;
