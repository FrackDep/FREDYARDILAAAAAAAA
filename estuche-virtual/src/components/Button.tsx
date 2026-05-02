import React from 'react';

const Button: React.FC<{ label: string }> = ({ label }) => (
  <button style={{ backgroundColor: '#2980b9', color: 'white', padding: '10px 20px', borderRadius: '5px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
    {label}
  </button>
);

export default Button;