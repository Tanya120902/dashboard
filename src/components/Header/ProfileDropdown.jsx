import React from 'react';

/**
 * ProfileDropdown Component
 * Contains: View Profile, Edit Profile, Logout
 * TODO: Connect to authentication and profile API
 */
const ProfileDropdown = ({ onClose }) => {
  // TODO: Fetch user data from API
  const userData = {
    name: 'Piyush Tiwari',
    email: 'piyush.tiwari@reboo8.com',
    role: 'Customer Support Specialist',
    avatar: 'PT'
  };

  const handleViewProfile = () => {
    // TODO: Navigate to profile view page
    console.log('View Profile clicked');
    onClose();
  };

  const handleEditProfile = () => {
    // TODO: Navigate to profile edit page
    console.log('Edit Profile clicked');
    onClose();
  };

  const handleLogout = () => {
    // TODO: Call logout API and clear session
    console.log('Logout clicked');
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
      ></div>

      {/* Dropdown */}
      <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl z-50 overflow-hidden">
        
        {/* Profile Info */}
        <div className="bg-gradient-to-r from-reboo8-dark-blue to-reboo8-blue text-white p-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-white text-reboo8-dark-blue flex items-center justify-center font-bold text-xl">
              {userData.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg truncate">{userData.name}</h3>
              <p className="text-sm text-blue-100 truncate">{userData.email}</p>
              <p className="text-xs text-blue-200 mt-1">{userData.role}</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="py-2">
          <button
            onClick={handleViewProfile}
            className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 text-gray-700"
          >
            <i className="fas fa-user w-5 text-reboo8-blue"></i>
            <span>View Profile</span>
          </button>

          <button
            onClick={handleEditProfile}
            className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 text-gray-700"
          >
            <i className="fas fa-edit w-5 text-reboo8-blue"></i>
            <span>Edit Profile</span>
          </button>

          <hr className="my-2" />

          <button
            onClick={handleLogout}
            className="w-full px-4 py-3 text-left hover:bg-red-50 transition-colors flex items-center gap-3 text-red-600"
          >
            <i className="fas fa-sign-out-alt w-5"></i>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default ProfileDropdown;
