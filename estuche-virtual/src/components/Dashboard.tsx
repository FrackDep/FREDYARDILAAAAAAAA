import React from 'react';

const Dashboard: React.FC<{ children?: any }> = ({ children }) => (
  <main className="dashboard-content">
    <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>Panel de Administración</h2>
    {children}
  </main>
);

export default Dashboard;