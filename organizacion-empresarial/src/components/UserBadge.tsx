import React from 'react';

const UserBadge: React.FC<{ name: string }> = ({ name }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
    <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#34495e' }}></div>
    <span style={{ fontWeight: '500' }}>{name}</span>
  </div>
);

export default UserBadge;