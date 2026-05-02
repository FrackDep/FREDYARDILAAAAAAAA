import React from 'react';

const InfoBlock: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div style={{ marginBottom: '15px' }}>
    <p style={{ fontWeight: 'bold', margin: 0 }}>{title}</p>
    <p style={{ margin: '5px 0', color: '#555' }}>{text}</p>
  </div>
);

export default InfoBlock;