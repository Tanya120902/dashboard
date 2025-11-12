import React from 'react';
import HoursDialog from './HoursDialog';
import AssessmentScoreCard from './AssessmentScoreCard';
import EarningsCard from './EarningsCard';
import ActiveProjectsCard from './ActiveProjectsCard';
import TrainingCertificatesCard from './TrainingCertificatesCard';

/**
 * Main Dashboard Component
 * Displays all dashboard widgets and sections
 */
const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-reboo8-dark-blue to-reboo8-blue text-white rounded-lg p-6 shadow-lg">
        <h1 className="text-2xl lg:text-3xl font-bold mb-2">
          Welcome back, Piyush! 👋
        </h1>
        <p className="text-blue-100">
          Ready to make today productive? Check your tasks and continue your learning journey.
        </p>
      </div>

      {/* Top Row: Hours & Assessment Score */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HoursDialog />
        <AssessmentScoreCard />
      </div>

      {/* Earnings Card - Full Width */}
      <EarningsCard />

      {/* Active Projects Section */}
      <ActiveProjectsCard />

      {/* Training & Certificates */}
      <TrainingCertificatesCard />

      {/* Find Opportunity Button */}
      <div className="flex justify-center py-6">
        <button className="bg-reboo8-blue hover:bg-reboo8-dark-blue text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 flex items-center gap-3">
          <i className="fas fa-search text-xl"></i>
          <span className="text-lg">Find an Opportunity</span>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
