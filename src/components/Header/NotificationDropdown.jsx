import React from 'react';

/**
 * NotificationDropdown Component
 * Displays: New tasks, Breach warnings, Payment notifications
 * TODO: Connect to backend API for real-time notifications
 */
const NotificationDropdown = ({ onClose }) => {
  // TODO: Replace with actual data from API endpoint
  const notifications = [
    {
      id: 1,
      type: 'task',
      title: 'New Task Available',
      message: 'Customer Support - High Priority',
      time: '5 minutes ago',
      icon: 'fa-tasks',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      isUnread: true
    },
    {
      id: 2,
      type: 'payment',
      title: 'Payment Received',
      message: 'INR 5,000 credited to your account',
      time: '2 hours ago',
      icon: 'fa-wallet',
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      isUnread: true
    },
    {
      id: 3,
      type: 'warning',
      title: 'Security Alert',
      message: 'New login detected from different location',
      time: '1 day ago',
      icon: 'fa-shield-alt',
      color: 'text-red-500',
      bgColor: 'bg-red-50',
      isUnread: false
    }
  ];

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
      ></div>

      {/* Dropdown */}
      <div className="absolute right-0 mt-2 w-80 lg:w-96 bg-white rounded-lg shadow-xl z-50 overflow-hidden">
        
        {/* Header */}
        <div className="bg-reboo8-dark-blue text-white px-4 py-3 flex items-center justify-between">
          <h3 className="font-semibold text-lg">Notifications</h3>
          <button 
            className="text-white hover:text-gray-200"
            onClick={onClose}
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        {/* Notifications List */}
        <div className="max-h-96 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <i className="fas fa-bell-slash text-4xl mb-3"></i>
              <p>No new notifications</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 border-b hover:bg-gray-50 cursor-pointer transition-colors ${
                  notification.isUnread ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex gap-3">
                  <div className={`w-10 h-10 rounded-full ${notification.bgColor} flex items-center justify-center flex-shrink-0`}>
                    <i className={`fas ${notification.icon} ${notification.color}`}></i>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-gray-800 text-sm">
                        {notification.title}
                      </h4>
                      {notification.isUnread && (
                        <span className="w-2 h-2 bg-reboo8-blue rounded-full flex-shrink-0 mt-1"></span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {notification.time}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-4 py-3 text-center">
          <button className="text-reboo8-blue hover:text-reboo8-dark-blue font-semibold text-sm">
            View All Notifications
          </button>
        </div>
      </div>
    </>
  );
};

export default NotificationDropdown;
