interface ProductoProps {
  nombre: string;
  precio: number;
}

function Producto({ nombre, precio }: ProductoProps) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      margin: "10px",
      borderRadius: "8px",
      display: "inline-block",
      minWidth: "200px"
    }}>
      <h3>{nombre}</h3>
      <p>Precio: ${precio}</p>
    </div>
  );
}

export default Producto;