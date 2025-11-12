import React from 'react';

/**
 * Sidebar Component
 * Navigation menu with: Saved Jobs, Past Applications, Settings, FAQ
 */
const Sidebar = ({ isOpen, currentView, setCurrentView, toggleSidebar }) => {
  
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'fa-home',
      view: 'dashboard'
    },
    {
      id: 'saved-jobs',
      label: 'Saved Jobs',
      icon: 'fa-bookmark',
      view: 'saved-jobs'
    },
    {
      id: 'past-applications',
      label: 'Past Applications',
      icon: 'fa-file-alt',
      view: 'past-applications'
    },
    {
      id: 'ratings',
      label: 'Ratings & Feedback',
      icon: 'fa-star',
      view: 'ratings'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'fa-cog',
      view: 'settings'
    },
    {
      id: 'faq',
      label: 'FAQ',
      icon: 'fa-question-circle',
      view: 'faq'
    }
  ];

  const handleMenuClick = (view) => {
    setCurrentView(view);
    // Close sidebar on mobile after selection
    if (window.innerWidth < 1024) {
      toggleSidebar();
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:sticky top-0 left-0 h-screen bg-white shadow-lg z-50
          w-64 transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          lg:block
        `}
        style={{ top: '64px' }} // Account for header height
      >
        <nav className="p-4 h-full overflow-y-auto">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuClick(item.view)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-all duration-200
                    ${currentView === item.view 
                      ? 'bg-reboo8-blue text-white shadow-md' 
                      : 'text-gray-700 hover:bg-blue-50 hover:text-reboo8-blue'
                    }
                  `}
                >
                  <i className={`fas ${item.icon} w-5 text-center`}></i>
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>

          {/* Help Section */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-reboo8-dark-blue mb-2">
              Need Help?
            </h4>
            <p className="text-sm text-gray-600 mb-3">
              Chat with our AI assistant for instant support
            </p>
            <button className="w-full bg-reboo8-blue text-white py-2 rounded-lg hover:bg-reboo8-dark-blue transition-colors">
              <i className="fas fa-comment-dots mr-2"></i>
              Start Chat
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
