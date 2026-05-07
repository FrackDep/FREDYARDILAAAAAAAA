interface ContactoProps {
  email: string;
  telefono: string;
}

const Contacto = ({ email, telefono }: ContactoProps) => {
  return (
    <div style={{ padding: '10px', border: '1px solid red' }}>
      <h2>Contacto de Soporte</h2>
      <p>Email: {email}</p>
      <p>Tel: {telefono}</p>
    </div>
  );
};

export default Contacto;