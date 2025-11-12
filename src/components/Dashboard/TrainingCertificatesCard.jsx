import React, { useState } from 'react';

/**
 * TrainingCertificatesCard Component
 * Shows all certifications achieved by the agent
 * TODO: Connect to API for certificate data
 */
const TrainingCertificatesCard = () => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // TODO: Fetch from API endpoint: /api/agent/certifications
  const certificatesData = [
    {
      id: 1,
      title: 'Customer Service Excellence',
      issuer: 'Reboo8 Academy',
      issueDate: '2025-09-15',
      expiryDate: '2026-09-15',
      credentialId: 'RB8-CSE-2025-001234',
      status: 'active',
      skills: ['Communication', 'Problem Solving', 'Empathy'],
      certificateUrl: '#'
    },
    {
      id: 2,
      title: 'Data Entry Specialist',
      issuer: 'Reboo8 Academy',
      issueDate: '2025-08-20',
      expiryDate: null,
      credentialId: 'RB8-DES-2025-005678',
      status: 'active',
      skills: ['Typing Speed', 'Accuracy', 'MS Excel'],
      certificateUrl: '#'
    },
    {
      id: 3,
      title: 'Professional Communication',
      issuer: 'Reboo8 Academy',
      issueDate: '2025-07-10',
      expiryDate: null,
      credentialId: 'RB8-PCM-2025-009012',
      status: 'active',
      skills: ['Email Writing', 'Business Communication'],
      certificateUrl: '#'
    },
    {
      id: 4,
      title: 'Time Management & Productivity',
      issuer: 'Reboo8 Academy',
      issueDate: '2025-06-05',
      expiryDate: null,
      credentialId: 'RB8-TMP-2025-003456',
      status: 'active',
      skills: ['Organization', 'Priority Setting', 'Efficiency'],
      certificateUrl: '#'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Training & Certificates</h2>
          <p className="text-sm text-gray-600">
            {certificatesData.length} certifications earned
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* View Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1 rounded transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-white text-reboo8-blue shadow-sm' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <i className="fas fa-th"></i>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded transition-colors ${
                viewMode === 'list' 
                  ? 'bg-white text-reboo8-blue shadow-sm' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <i className="fas fa-list"></i>
            </button>
          </div>

          <div className="bg-blue-100 p-3 rounded-full">
            <i className="fas fa-certificate text-reboo8-blue text-2xl"></i>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certificatesData.map((cert) => (
            <div 
              key={cert.id}
              className="border rounded-lg p-5 hover:shadow-lg transition-all duration-300 card-hover"
            >
              {/* Certificate Icon & Title */}
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-3 rounded-lg flex-shrink-0">
                  <i className="fas fa-award text-white text-2xl"></i>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 mb-1">{cert.title}</h3>
                  <p className="text-sm text-gray-600">{cert.issuer}</p>
                </div>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {cert.skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-blue-50 text-reboo8-blue text-xs rounded-full font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Issue Date */}
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                <i className="fas fa-calendar-alt"></i>
                <span>Issued: {new Date(cert.issueDate).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'short', 
                  day: 'numeric' 
                })}</span>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 bg-reboo8-blue hover:bg-reboo8-dark-blue text-white py-2 rounded-lg transition-colors text-sm font-medium">
                  <i className="fas fa-eye mr-2"></i>
                  View
                </button>
                <button className="flex-1 border border-reboo8-blue text-reboo8-blue hover:bg-blue-50 py-2 rounded-lg transition-colors text-sm font-medium">
                  <i className="fas fa-download mr-2"></i>
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="space-y-3">
          {certificatesData.map((cert) => (
            <div 
              key={cert.id}
              className="border rounded-lg p-4 hover:shadow-md transition-all duration-300 flex items-center gap-4"
            >
              {/* Icon */}
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-3 rounded-lg">
                <i className="fas fa-award text-white text-xl"></i>
              </div>

              {/* Details */}
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 mb-1">{cert.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>{cert.issuer}</span>
                  <span>•</span>
                  <span>Issued: {new Date(cert.issueDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short' 
                  })}</span>
                  <span>•</span>
                  <span className="text-reboo8-blue">ID: {cert.credentialId}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-reboo8-blue hover:bg-reboo8-dark-blue text-white rounded-lg transition-colors text-sm">
                  <i className="fas fa-eye"></i>
                </button>
                <button className="px-4 py-2 border border-reboo8-blue text-reboo8-blue hover:bg-blue-50 rounded-lg transition-colors text-sm">
                  <i className="fas fa-download"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Explore More Training */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-gray-800 mb-1">
              <i className="fas fa-graduation-cap text-reboo8-blue mr-2"></i>
              Want to learn more?
            </h4>
            <p className="text-sm text-gray-600">Explore additional training programs and certifications</p>
          </div>
          <button className="bg-reboo8-blue hover:bg-reboo8-dark-blue text-white px-6 py-2 rounded-lg transition-colors font-medium whitespace-nowrap">
            Browse Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrainingCertificatesCard;
