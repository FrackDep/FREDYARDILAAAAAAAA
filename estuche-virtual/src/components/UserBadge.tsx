import React from 'react';

const UserBadge: React.FC<{ name: string }> = ({ name }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
    <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: '#2980b9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
      {name.charAt(0).toUpperCase()}
    </div>
    <span style={{ fontWeight: '600', color: '#2c3e50' }}>{name}</span>
  </div>
);

export default UserBadge;