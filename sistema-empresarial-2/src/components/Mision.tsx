interface MisionProps {
  texto: string;
}

const Mision = ({ texto }: MisionProps) => {
  return (
    <div style={{ padding: '10px', border: '1px solid blue' }}>
      <h2>Nuestra Misión</h2>
      <p>{texto}</p>
    </div>
  );
};

export default Mision;