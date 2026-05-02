import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import Button from './components/Button.tsx';
import Input from './components/Input';
import InfoBlock from './components/InfoBlock';
import UserBadge from './components/UserBadge';

function App() {
  return (
    <div className="app-container">
      <Header />
      
      <div className="main-layout">
        <Sidebar />
        
        <Dashboard>
          {/* Componente de Perfil */}
          <UserBadge name="Administrador del Sistema" />
          
          <hr style={{ margin: '20px 0', border: '0.5px solid #eee' }} />
          
          {/* Bloque de Información Reutilizable */}
          <InfoBlock 
            title="Resumen de Actividad" 
            text="Bienvenido a la plataforma de gestión empresarial. Aquí puedes administrar tus proyectos." 
          />
          
          {/* Formulario de ejemplo usando componentes reutilizables */}
          <div style={{ maxWidth: '400px', background: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
            <Input label="Nuevo Proyecto" placeholder="Nombre del proyecto..." />
            <Button label="Crear Proyecto" />
          </div>
        </Dashboard>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;