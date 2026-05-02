import React from 'react';
import InfoBlock from './InfoBlock.tsx';
import UserBadge from './UserBadge.tsx';

const Usuarios: React.FC = () => (
  <div style={{ padding: '10px' }}>
    <h3 style={{ color: '#2980b9', marginBottom: '15px' }}>Gestión de Usuarios</h3>
    <div style={{ display: 'grid', gap: '15px' }}>
      <div style={{ padding: '10px', borderLeft: '4px solid #2980b9', background: '#f9f9f9' }}>
        <UserBadge name="Administrador" />
        <InfoBlock title="Rol: Admin" text="Control total de inventario y ventas." />
      </div>
      <div style={{ padding: '10px', borderLeft: '4px solid #7f8c8d', background: '#f9f9f9' }}>
        <UserBadge name="Vendedor" />
        <InfoBlock title="Rol: ventas" text="Registro de facturación y clientes." />
      </div>
    </div>
  </div>
);

export default Usuarios;