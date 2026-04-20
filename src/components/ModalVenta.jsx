import { useEffect, useState } from "react";
import { getClientes } from "../api/clientes";
import { getEmpleados } from "../api/empleados";
import { getProductos } from "../api/productos";
import { createVenta } from "../api/ventas";

export default function ModalVenta({ onClose, onSuccess }) {
  const [clientes, setClientes] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [productos, setProductos] = useState([]);

  const [clienteId, setClienteId] = useState("");
  const [empleadoId, setEmpleadoId] = useState("");
  const [items, setItems] = useState([{ producto_id: "", cantidad: 1 }]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setClientes(await getClientes());
    setEmpleados(await getEmpleados());
    setProductos(await getProductos());
  };

  const handleItemChange = (i, field, value) => {
    const newItems = [...items];
    newItems[i][field] = value;
    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { producto_id: "", cantidad: 1 }]);
  };

  const removeItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  const getProducto = (id) =>
    productos.find((p) => p.id === Number(id));

  const total = items.reduce((acc, item) => {
    const prod = getProducto(item.producto_id);
    return acc + (prod ? prod.precio * item.cantidad : 0);
  }, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const venta = {
      cliente_id: Number(clienteId),
      empleado_id: Number(empleadoId),
      productos: items.map(i => ({
        producto_id: Number(i.producto_id),
        cantidad: Number(i.cantidad)
      }))
    };

    await createVenta(venta);

    onSuccess();
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        {/* HEADER */}
        <div className="modal-header">
          <h3>Nueva Venta</h3>
          <button className="close-btn" onClick={onClose}>✖</button>
        </div>

        <form onSubmit={handleSubmit}>

          {/* CLIENTE */}
          <label>Cliente</label>
          <select onChange={(e) => setClienteId(e.target.value)}>
            <option value="">Seleccione</option>
            {clientes.map(c => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>

          {/* EMPLEADO */}
          <label>Empleado</label>
          <select onChange={(e) => setEmpleadoId(e.target.value)}>
            <option value="">Seleccione</option>
            {empleados.map(e => (
              <option key={e.id} value={e.id}>{e.nombre_empleado}</option>
            ))}
          </select>

          {/* PRODUCTOS */}
          <h4>Productos</h4>

          {items.map((item, i) => (
            <div key={i} className="item-row">

              <select
                onChange={(e) =>
                  handleItemChange(i, "producto_id", e.target.value)
                }
              >
                <option value="">Producto</option>
                {productos.map(p => (
                  <option key={p.id} value={p.id}>{p.nombre}</option>
                ))}
              </select>

              <input
                type="number"
                min="1"
                value={item.cantidad}
                onChange={(e) =>
                  handleItemChange(i, "cantidad", e.target.value)
                }
              />

              <button
                type="button"
                className="remove-btn"
                onClick={() => removeItem(i)}
              >
                ✖
              </button>
            </div>
          ))}

          <button type="button" className="add-btn" onClick={addItem}>
            + Agregar producto
          </button>

          {/* TOTAL */}
          <h3 style={{ marginTop: "15px" }}>Total: ${total}</h3>

          {/* BOTONES */}
          <div className="modal-actions">
            <button type="submit" className="save-btn">
              Guardar
            </button>
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancelar
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}