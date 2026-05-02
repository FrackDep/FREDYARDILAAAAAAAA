import React from 'react';

const Input: React.FC<{ label: string; placeholder: string }> = ({ label, placeholder }) => (
  <div style={{ marginBottom: '15px' }}>
    <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>{label}</label>
    <input type="text" placeholder={placeholder} style={{ width: '100%', padding: '10px', border: '1px solid #bdc3c7', borderRadius: '5px' }} />
  </div>
);

export default Input;