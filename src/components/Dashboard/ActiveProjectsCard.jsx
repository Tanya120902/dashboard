import React from 'react';

/**
 * ActiveProjectsCard Component
 * Shows active, upcoming, and recent projects
 * Includes "Start Work on CCASS Platform" button for active projects
 * TODO: Connect to API for project data
 */
const ActiveProjectsCard = () => {
  // TODO: Fetch from API endpoint: /api/agent/projects
  const projectsData = {
    activeCount: 2,
    upcomingCount: 1,
    projects: [
      {
        id: 1,
        title: 'Customer Support - E-commerce',
        client: 'TechMart Solutions',
        status: 'active',
        progress: 65,
        dueDate: '2025-11-20',
        type: 'hourly',
        rate: 450,
        hoursWorked: 26,
        totalHours: 40,
        priority: 'high',
        ccassLink: 'https://ccass.reboo8.com/project/1'
      },
      {
        id: 2,
        title: 'Data Entry - Insurance Claims',
        client: 'SecureLife Insurance',
        status: 'active',
        progress: 40,
        dueDate: '2025-11-25',
        type: 'task',
        tasksCompleted: 45,
        totalTasks: 120,
        priority: 'medium',
        ccassLink: 'https://ccass.reboo8.com/project/2'
      },
      {
        id: 3,
        title: 'Virtual Assistant - Healthcare',
        client: 'MediCare Group',
        status: 'upcoming',
        startDate: '2025-11-15',
        type: 'project',
        budget: 15000,
        priority: 'high'
      }
    ]
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'upcoming': return 'bg-blue-100 text-blue-700';
      case 'completed': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Active Projects</h2>
          <p className="text-sm text-gray-600">
            {projectsData.activeCount} active • {projectsData.upcomingCount} upcoming
          </p>
        </div>
        <div className="bg-blue-100 p-3 rounded-full">
          <i className="fas fa-briefcase text-reboo8-blue text-2xl"></i>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="space-y-4">
        {projectsData.projects.map((project) => (
          <div 
            key={project.id}
            className="border rounded-lg p-5 hover:shadow-lg transition-all duration-300 card-hover"
          >
            {/* Project Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold text-gray-800">{project.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(project.status)}`}>
                    {project.status.toUpperCase()}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(project.priority)}`}>
                    {project.priority.toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-gray-600 flex items-center gap-2">
                  <i className="fas fa-building"></i>
                  {project.client}
                </p>
              </div>
            </div>

            {/* Project Details */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              {project.status === 'active' && project.type === 'hourly' && (
                <>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Hours Worked</p>
                    <p className="font-semibold text-gray-800">{project.hoursWorked}/{project.totalHours}h</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Hourly Rate</p>
                    <p className="font-semibold text-gray-800">₹{project.rate}/hr</p>
                  </div>
                </>
              )}
              
              {project.status === 'active' && project.type === 'task' && (
                <>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Tasks Done</p>
                    <p className="font-semibold text-gray-800">{project.tasksCompleted}/{project.totalTasks}</p>
                  </div>
                </>
              )}

              <div>
                <p className="text-xs text-gray-500 mb-1">
                  {project.status === 'upcoming' ? 'Start Date' : 'Due Date'}
                </p>
                <p className="font-semibold text-gray-800">
                  {project.status === 'upcoming' ? project.startDate : project.dueDate}
                </p>
              </div>
            </div>

            {/* Progress Bar (for active projects) */}
            {project.status === 'active' && (
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Action Button */}
            {project.status === 'active' && (
              <button 
                onClick={() => window.open(project.ccassLink, '_blank')}
                className="w-full bg-reboo8-blue hover:bg-reboo8-dark-blue text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <i className="fas fa-play-circle"></i>
                Start Work on CCASS Platform
              </button>
            )}

            {project.status === 'upcoming' && (
              <button 
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <i className="fas fa-clock"></i>
                Starts {project.startDate}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* View All Projects Link */}
      <div className="mt-6 text-center">
        <button className="text-reboo8-blue hover:text-reboo8-dark-blue font-semibold">
          View All Projects →
        </button>
      </div>
    </div>
  );
};

export default ActiveProjectsCard;
