import { useEffect, useState } from "react";
import { getEmpleados } from "../api/empleados";

export default function Empleados() {
  const [empleados, setEmpleados] = useState([]);

  useEffect(() => {
    loadEmpleados();
  }, []);

  const loadEmpleados = async () => {
    const data = await getEmpleados();
    setEmpleados(data);
  };

  return (
    <div>
      <h2>Empleados</h2>

      <ul>
        {empleados.map((e) => (
          <li key={e.id}>
            {e.nombre_empleado}
          </li>
        ))}
      </ul>
    </div>
  );
}