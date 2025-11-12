import React, { useState } from 'react';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import './App.css';

/**
 * Main App Component
 * Manages the overall layout and navigation state
 */
function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Component */}
      <Header 
        toggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />

      <div className="flex">
        {/* Sidebar Component - Hidden on mobile by default */}
        <Sidebar 
          isOpen={isSidebarOpen}
          currentView={currentView}
          setCurrentView={setCurrentView}
          toggleSidebar={toggleSidebar}
        />

        {/* Main Content Area */}
        <main className="flex-1 p-6 lg:ml-0">
          {currentView === 'dashboard' && <Dashboard />}
          {/* TODO: Add other views (Saved Jobs, Past Applications, etc.) */}
        </main>
      </div>
    </div>
  );
}

export default App;
