import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
  getProductos,
  createProducto,
  updateProducto,
  deleteProducto
} from "../api/productos";

export default function Productos() {
  const [productos, setProductos] = useState([]);

  const [form, setForm] = useState({
    nombre: "",
    precio: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadProductos();
  }, []);

  const loadProductos = async () => {
    const data = await getProductos();
    setProductos(data);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await updateProducto(editId, form);
    } else {
      await createProducto(form);
    }

    loadProductos();

    setForm({ nombre: "", precio: "" });
    setEditId(null);
  };

  const handleEdit = (p) => {
    setForm({
      nombre: p.nombre,
      precio: p.precio
    });
    setEditId(p.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar producto?")) {
      await deleteProducto(id);
      loadProductos();
    }
  };

  return (
    <Layout>
      <h2>Productos</h2>

      <div className="grid">

        {/* FORM */}
        <form className="form-card" onSubmit={handleSubmit}>
          <h3>{editId ? "Editar" : "Nuevo"} Producto</h3>

          <input
            name="nombre"
            placeholder="Nombre"
            value={form.nombre}
            onChange={handleChange}
          />

          <input
            name="precio"
            type="number"
            placeholder="Precio"
            value={form.precio}
            onChange={handleChange}
          />

          <button type="submit">
            {editId ? "Actualizar" : "Guardar"}
          </button>
        </form>

        {/* TABLA */}
        <div className="table-card">
          <h3>Lista de Productos</h3>

          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {productos.map((p) => (
                <tr key={p.id}>
                  <td>{p.nombre}</td>
                  <td>${p.precio}</td>
                  <td>
                    <button onClick={() => handleEdit(p)}>
                      ✏️
                    </button>

                    <button onClick={() => handleDelete(p.id)}>
                      ❌
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}