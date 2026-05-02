import React from 'react';

const InfoBlock: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div style={{ margin: '10px 0' }}>
    <p style={{ fontWeight: 'bold', color: '#2c3e50', margin: 0 }}>{title}</p>
    <p style={{ margin: '3px 0', color: '#7f8c8d', fontSize: '0.9rem' }}>{text}</p>
  </div>
);

export default InfoBlock;