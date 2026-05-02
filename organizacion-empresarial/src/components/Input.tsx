import React from 'react';

const Input: React.FC<{ label: string; placeholder: string }> = ({ label, placeholder }) => (
  <div style={{ marginBottom: '1rem' }}>
    <label style={{ display: 'block', marginBottom: '5px' }}>{label}</label>
    <input type="text" placeholder={placeholder} style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }} />
  </div>
);

export default Input;