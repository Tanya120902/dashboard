import React, { useState } from 'react';

/**
 * EarningsCard Component
 * Shows earnings breakdown with expandable sections
 * Initial view: Total earnings of the month
 * Expandable: Task basis, Hour basis, Project basis, Pending payments, etc.
 * TODO: Connect to API for real-time earnings data
 */
const EarningsCard = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  // TODO: Fetch from API endpoint: /api/agent/earnings
  const earningsData = {
    totalEarnings: 45750,
    currency: '₹',
    currentMonth: 'November 2025',
    breakdown: {
      taskBasis: 12500,
      hourBasis: 18750,
      projectBasis: 14500
    },
    pendingPayments: 8250,
    payoutSchedule: '15th of every month',
    bonusCommissions: 2500,
    nextPayout: '2025-11-15'
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      
      {/* Header - Always Visible */}
      <div 
        className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={toggleExpand}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-4 rounded-full">
              <i className="fas fa-coins text-green-600 text-3xl"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-1">Total Earnings</h2>
              <p className="text-sm text-gray-600">{earningsData.currentMonth}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-4xl font-bold text-green-600">
                {earningsData.currency}{earningsData.totalEarnings.toLocaleString()}
              </div>
            </div>
            <button className="text-gray-400 hover:text-reboo8-blue transition-colors">
              <i className={`fas fa-chevron-${isExpanded ? 'up' : 'down'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-6 pb-6 space-y-4 border-t bg-gray-50">
          
          {/* Earnings Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            
            {/* Task Basis */}
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <i className="fas fa-tasks text-blue-600"></i>
                <h3 className="font-semibold text-gray-700">Task Basis</h3>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                {earningsData.currency}{earningsData.breakdown.taskBasis.toLocaleString()}
              </p>
            </div>

            {/* Hour Basis */}
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <i className="fas fa-clock text-purple-600"></i>
                <h3 className="font-semibold text-gray-700">Hour Basis</h3>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                {earningsData.currency}{earningsData.breakdown.hourBasis.toLocaleString()}
              </p>
            </div>

            {/* Project Basis */}
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <i className="fas fa-project-diagram text-green-600"></i>
                <h3 className="font-semibold text-gray-700">Project Basis</h3>
              </div>
              <p className="text-2xl font-bold text-gray-800">
                {earningsData.currency}{earningsData.breakdown.projectBasis.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            
            {/* Pending Payments */}
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Pending Payments</p>
                  <p className="text-2xl font-bold text-yellow-700">
                    {earningsData.currency}{earningsData.pendingPayments.toLocaleString()}
                  </p>
                </div>
                <i className="fas fa-hourglass-half text-yellow-600 text-2xl"></i>
              </div>
            </div>

            {/* Bonus & Commissions */}
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Bonus & Incentives</p>
                  <p className="text-2xl font-bold text-green-700">
                    {earningsData.currency}{earningsData.bonusCommissions.toLocaleString()}
                  </p>
                </div>
                <i className="fas fa-gift text-green-600 text-2xl"></i>
              </div>
            </div>
          </div>

          {/* Payout Info */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  <i className="fas fa-calendar-alt text-reboo8-blue mr-2"></i>
                  Next Payout Schedule
                </p>
                <p className="font-semibold text-gray-800">{earningsData.payoutSchedule}</p>
              </div>
              <button className="bg-reboo8-blue text-white px-4 py-2 rounded-lg hover:bg-reboo8-dark-blue transition-colors">
                <i className="fas fa-download mr-2"></i>
                Generate Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EarningsCard;
