import { useEffect, useState } from "react";
import { getClientes, createCliente } from "../api/clientes";

export default function Clientes() {
  const [clientes, setClientes] = useState([]);

  const [form, setForm] = useState({
    nombre: "",
    ci_o_nit: "",
    celular: "",
    email: "",
    direccion: "",
    fecha_nacimiento: ""
  });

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

    await createCliente(form);

    alert("Cliente creado");

    loadClientes();

    // limpiar formulario
    setForm({
      nombre: "",
      ci_o_nit: "",
      celular: "",
      email: "",
      direccion: "",
      fecha_nacimiento: ""
    });
  };

  return (
    <div>
      <h2>Clientes</h2>

      <form onSubmit={handleSubmit}>
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} />
        <input name="ci_o_nit" placeholder="CI o NIT" value={form.ci_o_nit} onChange={handleChange} />
        <input name="celular" placeholder="Celular" value={form.celular} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="direccion" placeholder="Dirección" value={form.direccion} onChange={handleChange} />

        <input
          type="date"
          name="fecha_nacimiento"
          value={form.fecha_nacimiento}
          onChange={handleChange}
        />

        <button type="submit">Crear Cliente</button>
      </form>

      <hr />

      <h3>Lista de clientes</h3>

      <ul>
        {clientes.map((c) => (
          <li key={c.id}>
            {c.nombre} - {c.celular}
          </li>
        ))}
      </ul>
    </div>
  );
}