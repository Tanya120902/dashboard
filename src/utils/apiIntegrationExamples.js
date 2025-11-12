/**
 * EXAMPLE: How to integrate API calls into components
 * This file demonstrates best practices for API integration
 * Copy these patterns into actual components
 */

import React, { useState, useEffect } from 'react';
import { agentAPI } from '../utils/api';

/**
 * Example: Fetching data on component mount
 */
const ExampleComponentWithAPI = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Call API
        const result = await agentAPI.getHours();
        
        // Update state
        setData(result);
      } catch (err) {
        setError(err.message || 'Failed to fetch data');
        console.error('Error fetching hours:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty dependency array = run once on mount

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <i className="fas fa-spinner fa-spin text-4xl text-reboo8-blue"></i>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700">
          <i className="fas fa-exclamation-circle mr-2"></i>
          {error}
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-2 text-reboo8-blue hover:text-reboo8-dark-blue"
        >
          Retry
        </button>
      </div>
    );
  }

  // Success state
  return (
    <div>
      <h2>Hours Worked: {data?.totalHours}</h2>
      {/* Render your component with data */}
    </div>
  );
};

/**
 * Example: Handling button click with API call
 */
const ExampleButtonWithAPI = () => {
  const [loading, setLoading] = useState(false);

  const handleGenerateInvoice = async () => {
    try {
      setLoading(true);
      
      const currentDate = new Date();
      const month = currentDate.getMonth() + 1;
      const year = currentDate.getFullYear();
      
      const result = await agentAPI.generateInvoice(month, year);
      
      // Handle success
      alert('Invoice generated successfully!');
      
      // Download file if URL provided
      if (result.downloadUrl) {
        window.open(result.downloadUrl, '_blank');
      }
    } catch (error) {
      console.error('Error generating invoice:', error);
      alert('Failed to generate invoice. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleGenerateInvoice}
      disabled={loading}
      className="bg-reboo8-blue text-white px-4 py-2 rounded disabled:opacity-50"
    >
      {loading ? (
        <>
          <i className="fas fa-spinner fa-spin mr-2"></i>
          Generating...
        </>
      ) : (
        <>
          <i className="fas fa-download mr-2"></i>
          Generate Invoice
        </>
      )}
    </button>
  );
};

/**
 * Example: Using multiple API calls
 */
const ExampleDashboardWithMultipleAPIs = () => {
  const [dashboardData, setDashboardData] = useState({
    hours: null,
    earnings: null,
    projects: null
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);

        // Fetch multiple endpoints in parallel
        const [hoursData, earningsData, projectsData] = await Promise.all([
          agentAPI.getHours(),
          agentAPI.getEarnings(),
          agentAPI.getProjects()
        ]);

        setDashboardData({
          hours: hoursData,
          earnings: earningsData,
          projects: projectsData
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Dashboard</h1>
      {/* Render all data */}
    </div>
  );
};

/**
 * Example: Polling for real-time updates
 */
const ExamplePollingComponent = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Fetch notifications immediately
    const fetchNotifications = async () => {
      try {
        const data = await agentAPI.getNotifications();
        setNotifications(data);
      } catch (error) {
        console.error('Error fetching notifications:', error);
      }
    };

    fetchNotifications();

    // Poll every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);

    // Cleanup on unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Render notifications */}
    </div>
  );
};

/**
 * INTEGRATION STEPS:
 * 
 * 1. Import API functions:
 *    import { agentAPI } from '../utils/api';
 * 
 * 2. Add state management:
 *    const [data, setData] = useState(null);
 *    const [loading, setLoading] = useState(true);
 *    const [error, setError] = useState(null);
 * 
 * 3. Fetch data in useEffect:
 *    useEffect(() => {
 *      const fetchData = async () => {
 *        try {
 *          const result = await agentAPI.getYourEndpoint();
 *          setData(result);
 *        } catch (err) {
 *          setError(err.message);
 *        } finally {
 *          setLoading(false);
 *        }
 *      };
 *      fetchData();
 *    }, []);
 * 
 * 4. Handle loading/error states in render
 * 
 * 5. Update component to use fetched data instead of mock data
 */

export {
  ExampleComponentWithAPI,
  ExampleButtonWithAPI,
  ExampleDashboardWithMultipleAPIs,
  ExamplePollingComponent
};
