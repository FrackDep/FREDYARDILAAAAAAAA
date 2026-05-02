import React from 'react';

const Button: React.FC<{ label: string }> = ({ label }) => (
  <button style={{ backgroundColor: '#2c3e50', color: 'white', padding: '8px 16px', borderRadius: '4px', border: 'none', cursor: 'pointer' }}>
    {label}
  </button>
);

export default Button;