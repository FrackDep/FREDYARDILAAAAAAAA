import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import Usuarios from './components/Usuarios';
import Productos from './components/Productos';

function App() {
  // Lógica de la imagen: definimos qué página mostrar ('usuarios' o 'productos')
  const [pagina, setPagina] = useState<string>('usuarios');

  return (
    <div className="app-container">
      <Header />
      
      <div className="main-layout">
        <Sidebar />
        
        <Dashboard>
          {/* Navegación interna dentro del Dashboard (basada en la imagen) */}
          <nav style={{ marginBottom: '20px' }}>
            <button 
              onClick={() => setPagina('usuarios')}
              style={{ 
                padding: '10px', 
                cursor: 'pointer', 
                backgroundColor: pagina === 'usuarios' ? '#6c29b9' : '#eee',
                color: pagina === 'usuarios' ? 'white' : 'black',
                border: '1px solid #ccc',
                borderRadius: '4px'
              }}
            >
              Ver Usuarios
            </button>
            
            <button 
              onClick={() => setPagina('productos')} 
              style={{ 
                marginLeft: '10px', 
                padding: '10px', 
                cursor: 'pointer',
                backgroundColor: pagina === 'productos' ? '#9a0f0f' : '#eee',
                color: pagina === 'productos' ? 'white' : 'black',
                border: '1px solid #ccc',
                borderRadius: '4px'
              }}
            >
              Ver Productos
            </button>
          </nav>

          <hr style={{ border: '0', borderTop: '1px solid #eee', margin: '20px 0' }} />

          {/* Lógica para mostrar un componente u otro (Renderizado Condicional) */}
          <main>
            {pagina === 'usuarios' && <Usuarios />}
            {pagina === 'productos' && <Productos />}
          </main>
        </Dashboard>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;