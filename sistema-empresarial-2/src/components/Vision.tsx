interface VisionProps {
  año: number;
  meta: string;
}

const Vision = ({ año, meta }: VisionProps) => {
  return (
    <div style={{ padding: '10px', border: '1px solid green' }}>
      <h2>Visión {año}</h2>
      <p>{meta}</p>
    </div>
  );
};

export default Vision;