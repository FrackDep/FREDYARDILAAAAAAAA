import React from 'react';

const Sidebar: React.FC = () => (
  <aside className="sidebar">
    <nav style={{ marginTop: '20px' }}>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e' }}>🏠 Inicio</li>
        <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e' }}>📦 Inventario</li>
        <li style={{ padding: '10px 0', borderBottom: '1px solid #34495e' }}>👥 Clientes</li>
      </ul>
    </nav>
  </aside>
);

export default Sidebar;