import React from 'react';

const Sidebar: React.FC = () => (
  <aside className="sidebar" style={{ padding: '1rem' }}>
    <nav>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li style={{ marginBottom: '10px' }}>📊 Inicio</li>
        <li style={{ marginBottom: '10px' }}>👥 Usuarios</li>
      </ul>
    </nav>
  </aside>
);

export default Sidebar;