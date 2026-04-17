import { useEffect, useState } from "react";
import { getClientes } from "../api/clientes";
import { getEmpleados } from "../api/empleados";
import { getProductos } from "../api/productos";
import { createVenta } from "../api/ventas";


export default function CrearVenta() {
  const [clientes, setClientes] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [productos, setProductos] = useState([]);

  const [clienteId, setClienteId] = useState("");
  const [empleadoId, setEmpleadoId] = useState("");

  const [items, setItems] = useState([
    { producto_id: "", cantidad: 1 }
  ]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setClientes(await getClientes());
    setEmpleados(await getEmpleados());
    setProductos(await getProductos());
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { producto_id: "", cantidad: 1 }]);
  };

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

    const res = await createVenta(venta);

    alert(res.mensaje || "Venta creada");

    // limpiar
    setItems([{ producto_id: "", cantidad: 1 }]);
  };

  return (
    <div>
      <h2>Crear Venta</h2>

      <form onSubmit={handleSubmit}>

        {/* Cliente */}
        <select onChange={(e) => setClienteId(e.target.value)}>
          <option value="">Seleccione cliente</option>
          {clientes.map(c => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>

        {/* Empleado */}
        <select onChange={(e) => setEmpleadoId(e.target.value)}>
          <option value="">Seleccione empleado</option>
          {empleados.map(e => (
            <option key={e.id} value={e.id}>
              {e.nombre_empleado}
            </option>
          ))}
        </select>

        <h3>Productos</h3>

        {items.map((item, index) => (
          <div key={index}>
            <select
              onChange={(e) =>
                handleItemChange(index, "producto_id", e.target.value)
              }
            >
              <option value="">Producto</option>
              {productos.map(p => (
                <option key={p.id} value={p.id}>
                  {p.nombre}
                </option>
              ))}
            </select>

            <input
              type="number"
              min="1"
              value={item.cantidad}
              onChange={(e) =>
                handleItemChange(index, "cantidad", e.target.value)
              }
            />
          </div>
        ))}

        <button type="button" onClick={addItem}>
          + Agregar producto
        </button>

        <br /><br />

        <button type="submit">Crear Venta</button>
      </form>
    </div>
  );
}