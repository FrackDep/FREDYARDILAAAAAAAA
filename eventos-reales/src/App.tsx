import React from "react";
import Formulario from "./components/Formulario";

function App() {

  const [formData, setFormData] = React.useState({
    nombre: "",
    telefono: "",
    correo: "",
    mensaje: ""
  });

  const manejarCambio = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const manejarEnvio = (e) => {
    e.preventDefault();

    // Solo mostrar los datos en un alert
    alert(
      `Nombre: ${formData.nombre}
Teléfono: ${formData.telefono}
Correo: ${formData.correo}
Mensaje: ${formData.mensaje}`
    );
  };

  return (
    <Formulario
      datos={formData}
      onChange={manejarCambio}
      onSubmit={manejarEnvio}
    />
  );
}

export default App;