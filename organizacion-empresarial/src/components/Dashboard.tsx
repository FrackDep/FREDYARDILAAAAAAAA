import React from 'react';

// Usamos 'any' para que TypeScript no ponga problemas con el tipo de children
const Dashboard: React.FC<{ children?: any }> = ({ children }) => (
  <main className="dashboard-content">
    <h2>Panel de Control</h2>
    <div style={{ marginTop: '20px' }}>
      {children}
    </div>
  </main>
);

export default Dashboard;