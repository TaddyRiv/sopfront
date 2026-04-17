import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getVentaDetalle } from "../api/ventas";

export default function DetalleVenta() {
  const { id } = useParams();
  const [venta, setVenta] = useState(null);

  useEffect(() => {
    const loadDetalle = async () => {
      const data = await getVentaDetalle(id);
      setVenta(data);
    };

    loadDetalle();
  }, [id]);

  if (!venta) return <p>Cargando...</p>;

  return (
    <div>
      <h2>Detalle de Venta #{venta.id}</h2>

      <p><strong>Cliente:</strong> {venta.cliente_nombre}</p>
      <p><strong>Empleado:</strong> {venta.empleado_nombre}</p>
      <p><strong>Fecha:</strong> {venta.fecha}</p>
      <p><strong>Estado:</strong> {venta.estado}</p>

      <h3>Productos</h3>

      <ul>
        {venta.detalles.map((d, i) => (
          <li key={i}>
            {d.producto_nombre} | Cant: {d.cantidad} | ${d.precio_unitario} | Subtotal: ${d.subtotal}
          </li>
        ))}
      </ul>

      <h3>Total: ${venta.total}</h3>
    </div>
  );
}