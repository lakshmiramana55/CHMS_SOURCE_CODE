import React, { useState, useEffect, useRef } from 'react';
import { BellIcon } from '@heroicons/react/24/outline';

const Notifications = ({ hasNewNotifications = true, notificationCount = 3 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [localNotificationCount, setLocalNotificationCount] = useState(notificationCount);
  const [localHasNewNotifications, setLocalHasNewNotifications] = useState(hasNewNotifications);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Prayer Request",
      message: "Sarah Johnson requested prayers for her family",
      time: "2 minutes ago",
      type: "prayer",
      isRead: false
    },
    {
      id: 2,
      title: "Testimony Shared",
      message: "Michael Chen shared his testimony about God's provision",
      time: "15 minutes ago",
      type: "testimony",
      isRead: false
    },
    {
      id: 3,
      title: "Event Reminder",
      message: "Youth Group meeting starts in 1 hour",
      time: "1 hour ago",
      type: "event",
      isRead: true
    }
  ]);
  const [showAllNotifications, setShowAllNotifications] = useState(false);
  const popupRef = useRef(null);

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Clear notifications when popup is opened
  const handleOpenNotifications = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      // Clear the notification count and highlight when opening
      setLocalNotificationCount(0);
      setLocalHasNewNotifications(false);
    }
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications(prevNotifications => 
      prevNotifications.map(notification => ({
        ...notification,
        isRead: true
      }))
    );
    setLocalNotificationCount(0);
    setLocalHasNewNotifications(false);
  };

  // Show all notifications
  const handleViewAll = () => {
    setShowAllNotifications(true);
    // You can navigate to a full notifications page here
    console.log('Navigate to all notifications page');
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'prayer': return '🙏';
      case 'testimony': return '✨';
      case 'event': return '📅';
      case 'announcement': return '📢';
      default: return '📝';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'prayer': return 'text-blue-600 bg-blue-100';
      case 'testimony': return 'text-green-600 bg-green-100';
      case 'event': return 'text-purple-600 bg-purple-100';
      case 'announcement': return 'text-pink-600 bg-pink-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="relative">  
      <button 
        onClick={handleOpenNotifications}
        className={`relative cursor-pointer p-2 rounded-full transition-all duration-300 hover:scale-105 group ${
          localHasNewNotifications 
            ? 'bg-blue-200 text-blue-700 shadow-lg animate-pulse animate-notification-glow' 
            : 'bg-blue-200 text-blue-700 shadow-md hover:shadow-lg'
        } hover:bg-purple-300`}
      >
        <BellIcon className="h-4 w-4" />
        {localNotificationCount > 0 && (
          <span className={`absolute -top-1 -right-1 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center transition-all duration-300 ${
            localHasNewNotifications 
              ? 'bg-red-500 animate-bounce animate-notification-pulse shadow-lg' 
              : 'bg-blue-400'
          }`}>
            {localNotificationCount}
          </span>
        )}
        
        {/* Tooltip */}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-blue-200 text-black text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
          Notifications
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-blue-600"></div>
        </div>
      </button>

      {/* Notification Popup */}
      {isOpen && (
        <div ref={popupRef} className="absolute right-0 top-12 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
          {/* Header */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Notifications</h3>
              <button 
                onClick={() => setIsOpen(false)}
                className="cursor-pointer text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto scrollbar-hide">
            {notifications.map((notification, index) => (
              <div 
                key={notification.id}
                className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-all duration-200 hover:scale-[1.01] ${
                  !notification.isRead ? 'bg-blue-50' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-full ${getNotificationColor(notification.type)}`}>
                    <span className="text-sm">{getNotificationIcon(notification.type)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className={`text-sm font-medium truncate ${
                        notification.isRead ? 'text-gray-600' : 'text-gray-900'
                      }`}>
                        {notification.title}
                      </h4>
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      )}
                    </div>
                    <p className={`text-sm mt-1 line-clamp-2 ${
                      notification.isRead ? 'text-gray-500' : 'text-gray-600'
                    }`}>
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {notification.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Show message when all notifications are read */}
            {notifications.every(n => n.isRead) && (
              <div className="p-8 text-center">
                <div className="text-4xl mb-2">✅</div>
                <p className="text-gray-500 text-sm">All notifications have been read!</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex space-x-2">
              <button 
                onClick={markAllAsRead}
                className="flex-1 text-center text-sm text-gray-600 hover:text-gray-800 transition-all duration-200 font-medium py-2 px-3 rounded-lg hover:bg-gray-100 hover:scale-105"
              >
                Mark All Read
              </button>
              <button 
                onClick={handleViewAll}
                className="flex-1 text-center text-sm text-blue-600 hover:text-blue-800 transition-all duration-200 font-medium py-2 px-3 rounded-lg hover:bg-blue-50 hover:scale-105"
              >
                View All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;
