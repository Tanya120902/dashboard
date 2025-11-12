import React from 'react';

/**
 * AssessmentScoreCard Component
 * Displays L1 Assessment Score
 * TODO: Connect to API endpoint for real-time scores
 */
const AssessmentScoreCard = () => {
  // TODO: Fetch from API endpoint: /api/agent/assessment-score
  const assessmentData = {
    level: 'L1',
    score: 87,
    maxScore: 100,
    grade: 'A',
    category: 'Customer Support',
    completedDate: '2025-10-15',
    nextAssessment: 'L2',
    status: 'Passed'
  };

  // Determine grade color
  const getGradeColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-orange-600 bg-orange-100';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 card-hover">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Assessment Score</h2>
        <div className="bg-green-100 p-3 rounded-full">
          <i className="fas fa-award text-green-600 text-2xl"></i>
        </div>
      </div>

      {/* Score Display */}
      <div className="flex items-end gap-4 mb-6">
        <div className="text-5xl font-bold text-reboo8-dark-blue">
          {assessmentData.score}
        </div>
        <div className="text-2xl text-gray-400 mb-2">
          / {assessmentData.maxScore}
        </div>
        <div className={`px-4 py-2 rounded-full font-bold text-lg mb-2 ${getGradeColor(assessmentData.score)}`}>
          {assessmentData.grade}
        </div>
      </div>

      {/* Assessment Details */}
      <div className="space-y-3 pt-4 border-t">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Level</span>
          <span className="font-semibold text-gray-800 bg-blue-50 px-3 py-1 rounded-full">
            {assessmentData.level}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Category</span>
          <span className="font-semibold text-gray-800">{assessmentData.category}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Status</span>
          <span className="flex items-center gap-2 text-green-600 font-semibold">
            <i className="fas fa-check-circle"></i>
            {assessmentData.status}
          </span>
        </div>
      </div>

      {/* Next Assessment Info */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-gray-600 mb-2">
          <i className="fas fa-info-circle text-reboo8-blue mr-2"></i>
          Ready for the next level?
        </p>
        <button className="text-reboo8-blue font-semibold text-sm hover:text-reboo8-dark-blue transition-colors">
          Take {assessmentData.nextAssessment} Assessment →
        </button>
      </div>
    </div>
  );
};

export default AssessmentScoreCard;
