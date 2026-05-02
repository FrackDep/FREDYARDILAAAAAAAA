import React from 'react';

const MainContent: React.FC = () => {
  return (
    <main
      style={{
        padding: '2rem',
        minHeight: '60vh',
        backgroundColor: '#e01818',
      }}
    >
      <h2 style={{ color: '#282c34', marginBottom: '1rem' }}>
        Contenido Principal
      </h2>

      <p style={{ lineHeight: '1.6', color: '#333' }}>
        Este es el contenido principal de nuestra aplicación.
      </p>

      <p style={{ lineHeight: '1.6', color: '#333' }}>
        Estamos usando React con TypeScript para mayor seguridad y productividad.
      </p>
    </main>
  );
};

export default MainContent;