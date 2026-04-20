import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
  getClientes,
  createCliente,
  updateCliente,
  deleteCliente
} from "../api/clientes";

export default function Clientes() {
  const [clientes, setClientes] = useState([]);

  const [form, setForm] = useState({
    nombre: "",
    ci_o_nit: "",
    fecha_nacimiento: "",
    celular: "",
    email: "",
    direccion: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadClientes();
  }, []);

  const loadClientes = async () => {
    const data = await getClientes();
    setClientes(data);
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
      await updateCliente(editId, form);
    } else {
      await createCliente(form);
    }

    loadClientes();
    resetForm();
  };

  const handleEdit = (c) => {
    setForm({
      nombre: c.nombre,
      ci_o_nit: c.ci_o_nit,
      fecha_nacimiento: c.fecha_nacimiento,
      celular: c.celular,
      email: c.email,
      direccion: c.direccion
    });
    setEditId(c.id_cliente || c.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar cliente?")) {
      await deleteCliente(id);
      loadClientes();
    }
  };

  const resetForm = () => {
    setForm({
      nombre: "",
      ci_o_nit: "",
      fecha_nacimiento: "",
      celular: "",
      email: "",
      direccion: ""
    });
    setEditId(null);
  };

  return (
    <Layout>
      <h2>Clientes</h2>

      <div className="grid">

        {/* FORM */}
        <form className="form-card" onSubmit={handleSubmit}>
          <h3>{editId ? "Editar" : "Nuevo"} Cliente</h3>

          <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} />
          <input name="ci_o_nit" placeholder="CI / NIT" value={form.ci_o_nit} onChange={handleChange} />

          <input
            type="date"
            name="fecha_nacimiento"
            value={form.fecha_nacimiento}
            onChange={handleChange}
          />

          <input name="celular" placeholder="Celular" value={form.celular} onChange={handleChange} />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <input name="direccion" placeholder="Dirección" value={form.direccion} onChange={handleChange} />

          <button type="submit">
            {editId ? "Actualizar" : "Guardar"}
          </button>
        </form>

        {/* TABLA */}
        <div className="table-card">
          <h3>Lista de Clientes</h3>

          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>CI/NIT</th>
                <th>Nacimiento</th>
                <th>Celular</th>
                <th>Email</th>
                <th>Dirección</th>
                <th>Registro</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {clientes.map((c) => (
                <tr key={c.id}>
                  <td>
                    <strong>{c.nombre}</strong>
                  </td>

                  <td>{c.ci_o_nit}</td>

                  <td>
                    {new Date(c.fecha_nacimiento).toLocaleDateString()}
                  </td>

                  <td>{c.celular}</td>

                  <td>
                    <span className="email">{c.email}</span>
                  </td>

                  <td>{c.direccion}</td>

                  <td>
                    {new Date(c.fecha_registro).toLocaleString()}
                  </td>

                  <td>
                    <button onClick={() => handleEdit(c)}>✏️</button>
                    <button onClick={() => handleDelete(c.id)}>❌</button>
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