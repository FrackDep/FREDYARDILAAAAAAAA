function BotonMensaje({ onClic }: { onClic: () => void }) {
  return <button onClick={onClic}>Enviar mensaje</button>;
}

export default BotonMensaje;