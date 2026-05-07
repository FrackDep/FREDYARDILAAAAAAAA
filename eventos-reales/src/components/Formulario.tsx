function Formulario({ datos, onChange, onSubmit }) {

  return (
    <form onSubmit={onSubmit}>

      <input
        type="text"
        name="nombre"
        value={datos.nombre}
        onChange={onChange}
        placeholder="Nombre"
      />

      <input
        type="tel"
        name="telefono"
        value={datos.telefono}
        onChange={onChange}
        placeholder="Teléfono"
      />

      <input
        type="email"
        name="correo"
        value={datos.correo}
        onChange={onChange}
        placeholder="Correo"
      />

      <textarea
        name="mensaje"
        value={datos.mensaje}
        onChange={onChange}
        placeholder="Mensaje"
      />

      <button type="submit">
        Enviar
      </button>

    </form>
  );

}

export default Formulario;