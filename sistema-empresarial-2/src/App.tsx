import Mision from "./components/Mision";
import Vision from "./components/vision.tsx";
import Contacto from "./components/Contacto";

function App() {
  return (
    <div style={{ textAlign: 'center'}}>
      <h1>Estuche Virtual</h1>
      
      <Mision texto="Crear un manejo de inventario eficiente y practico" />
      <Vision año={2027} meta="Manejar no una, si no expandirnos a varias papelerias como software" />
      <Contacto email="EstucheVirtual@pacif.com" telefono="+57 313 270 0280" />
      
    </div>
  );
}

export default App;