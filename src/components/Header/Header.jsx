import React, { useState } from 'react';
import NotificationDropdown from './NotificationDropdown';
import ProfileDropdown from './ProfileDropdown';

/**
 * Header Component
 * Contains: Menu toggle, Logo, Chatbot, Notifications, Profile
 */
const Header = ({ toggleSidebar, isSidebarOpen }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // TODO: Replace with actual notification count from API
  const notificationCount = 3;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 py-3 lg:px-6">
        
        {/* Left Section: Menu Toggle & Logo */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <i className={`fas ${isSidebarOpen ? 'fa-times' : 'fa-bars'} text-reboo8-dark-blue text-xl`}></i>
          </button>

          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-bold">
              <span className="text-reboo8-dark-blue">reboo</span>
              <span className="text-reboo8-blue">8</span>
            </span>
          </div>
        </div>

        {/* Right Section: Chatbot, Notifications, Profile */}
        <div className="flex items-center gap-2 lg:gap-4">
          
          {/* Chatbot Icon */}
          <button
            className="p-2 rounded-full hover:bg-blue-50 transition-colors relative"
            aria-label="Open chatbot"
            title="Chat with Reboo8 Assistant"
          >
            <i className="fas fa-comment-dots text-reboo8-blue text-xl"></i>
            {/* Online indicator */}
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></span>
          </button>

          {/* Notifications Icon */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-full hover:bg-blue-50 transition-colors relative"
              aria-label="Notifications"
            >
              <i className="fas fa-bell text-reboo8-blue text-xl"></i>
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  {notificationCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <NotificationDropdown 
                onClose={() => setShowNotifications(false)}
              />
            )}
          </div>

          {/* Profile Icon */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2 p-2 rounded-full hover:bg-blue-50 transition-colors"
              aria-label="Profile menu"
            >
              <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-reboo8-blue text-white flex items-center justify-center font-semibold">
                PT
              </div>
            </button>

            {/* Profile Dropdown */}
            {showProfile && (
              <ProfileDropdown 
                onClose={() => setShowProfile(false)}
              />
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
