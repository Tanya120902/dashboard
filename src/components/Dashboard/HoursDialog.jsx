import React from 'react';

/**
 * HoursDialog Component
 * Shows hours worked in current month (Non-clickable for MVP)
 * TODO: Make interactive in future versions with detailed breakdown
 */
const HoursDialog = () => {
  // TODO: Fetch from API endpoint: /api/agent/hours
  const hoursData = {
    totalHours: 42.5,
    thisWeek: 12.5,
    thisMonth: 42.5,
    target: 160,
    percentage: 26.5
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 card-hover">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Hours Worked</h2>
        <div className="bg-blue-100 p-3 rounded-full">
          <i className="fas fa-clock text-reboo8-blue text-2xl"></i>
        </div>
      </div>

      {/* Main Hours Display */}
      <div className="mb-6">
        <div className="text-4xl font-bold text-reboo8-dark-blue mb-2">
          {hoursData.totalHours}
          <span className="text-lg text-gray-500 ml-2">hours</span>
        </div>
        <p className="text-sm text-gray-600">This month</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Progress</span>
          <span>{hoursData.percentage}% of {hoursData.target}h</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-reboo8-blue to-reboo8-light-blue h-3 rounded-full transition-all duration-500"
            style={{ width: `${hoursData.percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t">
        <div>
          <p className="text-sm text-gray-600">This Week</p>
          <p className="text-2xl font-semibold text-gray-800">{hoursData.thisWeek}h</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Monthly Target</p>
          <p className="text-2xl font-semibold text-gray-800">{hoursData.target}h</p>
        </div>
      </div>

      {/* MVP Note - Non-clickable */}
      <div className="mt-4 text-xs text-gray-400 italic">
        * Detailed breakdown coming soon
      </div>
    </div>
  );
};

export default HoursDialog;
