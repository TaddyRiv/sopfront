import { Fragment, useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getVentas } from "../api/ventas";
import ModalVenta from "../components/ModalVenta";

export default function CrearVenta() {
  const [ventas, setVentas] = useState([]);
  const [ventaActiva, setVentaActiva] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    loadVentas();
  }, []);

  const loadVentas = async () => {
    const data = await getVentas();
    setVentas(data);
  };

  return (
    <Layout>
      <h2>Ventas</h2>

      {/* TABLA */}
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Empleado</th>
              <th>Fecha</th>
              <th>Total</th>
              <th>Estado</th>
            </tr>
          </thead>

          <tbody>
            {ventas.map((v) => (
              <Fragment key={v.id}>
                {/* FILA PRINCIPAL */}
                <tr
                  onClick={() => setVentaActiva(ventaActiva === v.id ? null : v.id)}
                  style={{ cursor: "pointer" }}
                >
                  <td>{v.id}</td>
                  <td>{v.cliente_nombre}</td>
                  <td>{v.empleado_nombre}</td>
                  <td>{new Date(v.fecha).toLocaleString()}</td>
                  <td>${v.total}</td>
                  <td>{v.estado}</td>
                </tr>

                {/* DETALLE */}
                {ventaActiva === v.id && (
                  <tr>
                    <td colSpan="6">
                      <div className="detalle-box">
                        <h4>Productos</h4>

                        <table className="inner-table">
                          <thead>
                            <tr>
                              <th>Producto</th>
                              <th>Cantidad</th>
                              <th>Precio</th>
                              <th>Subtotal</th>
                            </tr>
                          </thead>

                          <tbody>
                            {v.detalles?.map((d) => (
                              <tr key={d.id}>
                                <td>{d.producto_nombre}</td>
                                <td>{d.cantidad}</td>
                                <td>${d.precio_unitario}</td>
                                <td>${d.subtotal}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* BOTÓN FLOTANTE */}
      <button className="floating-btn" onClick={() => setOpenModal(true)}>
        + Nueva Venta
      </button>

      {/* MODAL */}
      {openModal && (
        <ModalVenta
          onClose={() => setOpenModal(false)}
          onSuccess={loadVentas}
        />
      )}
    </Layout>
  );
}