import Producto from "./components/Producto";
import BotonMensaje from "./components/BotonMensaje";

function App() {
  function mostrarMensaje() {
    alert("¡Botón clickeado!");
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Mi Tienda</h1>
      <Producto nombre="Laptop" precio={800} />
      <Producto nombre="Mouse" precio={20} />
      <Producto nombre="Teclado" precio={50} />
      <BotonMensaje onClic={mostrarMensaje} />
    </div>
  );
}

export default App;