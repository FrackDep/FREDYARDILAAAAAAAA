import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside style={{ width: '250px', background: '#ecf0f1', padding: '1rem', borderRight: '1px solid #e0e0e0' }}>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '10px' }}>📊 Inicio</li>
          <li style={{ marginBottom: '10px' }}>👥 Usuarios</li>
          <li style={{ marginBottom: '10px' }}>⚙️ Configuración</li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;