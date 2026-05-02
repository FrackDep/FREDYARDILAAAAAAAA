import React from 'react';

const Dashboard: React.FC = () => {
  return (
    <main style={{ flex: 1, padding: '20px' }}>
      <h2>Panel de Control</h2>
      <p style={{ marginBottom: '20px' }}>Bienvenido al resumen general de la empresa.</p>
      
      <div style={{ display: 'flex', gap: '1rem' }}>
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', flex: 1, backgroundColor: 'white' }}>
          <h3>Ventas</h3>
          <p>$15,000</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', flex: 1, backgroundColor: 'white' }}>
          <h3>Proyectos</h3>
          <p>12 Activos</p>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;