import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
  getEmpleados,
  createEmpleado,
  updateEmpleado,
  deleteEmpleado
} from "../api/empleados";

export default function Empleados() {
  const [empleados, setEmpleados] = useState([]);

  const [form, setForm] = useState({
  nombre_empleado: "",
  ci: "",
  tel_fijo: "",
  cel: "",
  tel_contacto: "",
  nombre_contacto: "",
  email: "",
  direccion: "",
  fecha_ingreso: "",

  id_turno: "",
  id_estado_civil: "",
  id_nacionalidad: "",
  id_estado: "",
  id_tipo_contacto: "",
  id_salario: ""
});

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadEmpleados();
  }, []);

  const loadEmpleados = async () => {
    const data = await getEmpleados();
    setEmpleados(data);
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
      await updateEmpleado(editId, form);
    } else {
      await createEmpleado(form);
    }

    loadEmpleados();
    setForm({ nombre_empleado: "" });
    setEditId(null);
  };

  const handleEdit = (emp) => {
    setForm({
      nombre_empleado: emp.nombre_empleado,
      ci: emp.ci,
      tel_fijo: emp.tel_fijo,
      cel: emp.cel,
      tel_contacto: emp.tel_contacto,
      nombre_contacto: emp.nombre_contacto,
      email: emp.email,
      direccion: emp.direccion,
      fecha_ingreso: emp.fecha_ingreso,
      id_turno: emp.id_turno,
      id_estado_civil: emp.id_estado_civil,
      id_nacionalidad: emp.id_nacionalidad,
      id_estado: emp.id_estado,
      id_tipo_contacto: emp.id_tipo_contacto,
      id_salario: emp.id_salario
    });
    setEditId(emp.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Eliminar empleado?")) {
      await deleteEmpleado(id);
      loadEmpleados();
    }
  };

  return (
    <Layout>
      <h2>Empleados</h2>

      <div className="grid">

        {/* FORM */}
       <form className="form-card" onSubmit={handleSubmit}>
  <h3>{editId ? "Editar" : "Nuevo"} Empleado</h3>

  {/* DATOS PERSONALES */}
  <input name="nombre_empleado" placeholder="Nombre" value={form.nombre_empleado} onChange={handleChange} />
  <input name="ci" placeholder="CI" value={form.ci} onChange={handleChange} />
  <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />

  {/* CONTACTO */}
  <input name="cel" placeholder="Celular" value={form.cel} onChange={handleChange} />
  <input name="tel_fijo" placeholder="Teléfono fijo" value={form.tel_fijo} onChange={handleChange} />
  <input name="tel_contacto" placeholder="Teléfono contacto" value={form.tel_contacto} onChange={handleChange} />
  <input name="nombre_contacto" placeholder="Nombre contacto" value={form.nombre_contacto} onChange={handleChange} />

  {/* OTROS */}
  <input name="direccion" placeholder="Dirección" value={form.direccion} onChange={handleChange} />
  <input type="date" name="fecha_ingreso" value={form.fecha_ingreso} onChange={handleChange} />

  {/* RELACIONES (puedes luego traerlas dinámicas) */}
  <input name="id_turno" placeholder="ID Turno" value={form.id_turno} onChange={handleChange} />
  <input name="id_estado_civil" placeholder="Estado Civil" value={form.id_estado_civil} onChange={handleChange} />
  <input name="id_nacionalidad" placeholder="Nacionalidad" value={form.id_nacionalidad} onChange={handleChange} />
  <input name="id_estado" placeholder="Estado" value={form.id_estado} onChange={handleChange} />
  <input name="id_tipo_contacto" placeholder="Tipo Contacto" value={form.id_tipo_contacto} onChange={handleChange} />
  <input name="id_salario" placeholder="Salario" value={form.id_salario} onChange={handleChange} />

  <button type="submit">
    {editId ? "Actualizar" : "Guardar"}
  </button>
</form>

        {/* TABLA */}
        <div className="table-card">
          <h3>Lista de Empleados</h3>

          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {empleados.map((e) => (
                <tr key={e.id}>
                  <td>{e.nombre_empleado}</td>
                  <td>
                    <button onClick={() => handleEdit(e)}>
                      ✏️
                    </button>

                    <button onClick={() => handleDelete(e.id)}>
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