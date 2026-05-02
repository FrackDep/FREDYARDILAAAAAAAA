import React from 'react';
import InfoBlock from './InfoBlock';
import Button from './Button';

const Productos: React.FC = () => (
  <div style={{ padding: '10px' }}>
    <h3 style={{ color: '#2980b9', marginBottom: '15px' }}>Catálogo de Papelería</h3>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
      
      {/* Producto 1: Cuadernos */}
      <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', width: '250px', background: 'white' }}>
        <InfoBlock title="Cuaderno Universitario" text="Tipo: Cuadriculado - Stock: 85 unidades" />
        <Button label="Añadir a Pedido" />
      </div>

      {/* Producto 2: Bolígrafos */}
      <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', width: '250px', background: 'white' }}>
        <InfoBlock title="Caja de Bolígrafos" text="Color: Negro (12 und) - Stock: 30 cajas" />
        <Button label="Añadir a Pedido" />
      </div>

      {/* Producto 3: Carpetas */}
      <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', width: '250px', background: 'white' }}>
        <InfoBlock title="Carpeta Oficio" text="Material: Plástico - Stock: 150 unidades" />
        <Button label="Añadir a Pedido" />
      </div>

    </div>
  </div>
);

export default Productos;