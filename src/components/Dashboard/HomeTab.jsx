import React, { useState, useEffect } from 'react';

const HomeTab = () => {
  const [counts, setCounts] = useState({
    users: 0,
    projects: 0,
    tasks: 0
  });

  useEffect(() => {
    // Animate counting from 0 to random numbers between 1-10
    const interval = setInterval(() => {
      setCounts(prev => ({
        users: prev.users < 8 ? prev.users + 1 : prev.users,
        projects: prev.projects < 5 ? prev.projects + 1 : prev.projects,
        tasks: prev.tasks < 10 ? prev.tasks + 1 : prev.tasks
      }));
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Dashboard Overview</h2>
      <p>Welcome to your dashboard! Here's a quick overview of your metrics.</p>
      
      <div className="dashboard-cards">
        <div className="card">
          <h3>Active Users</h3>
          <div className="count">{counts.users}</div>
          <p>Currently active users in the system</p>
        </div>
        
        <div className="card">
          <h3>Projects</h3>
          <div className="count">{counts.projects}</div>
          <p>Ongoing projects</p>
        </div>
        
        <div className="card">
          <h3>Tasks</h3>
          <div className="count">{counts.tasks}</div>
          <p>Tasks completed this week</p>
        </div>
      </div>
      
      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Quick Stats</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div>
            <strong>Performance:</strong> 85%
          </div>
          <div>
            <strong>Uptime:</strong> 99.9%
          </div>
          <div>
            <strong>Response Time:</strong> 120ms
          </div>
          <div>
            <strong>Data Usage:</strong> 2.5GB
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeTab;