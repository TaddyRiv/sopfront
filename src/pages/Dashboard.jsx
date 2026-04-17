import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div>
      <h1>Panel</h1>

      <Link to="/clientes">Clientes</Link>
      <br />
      <Link to="/empleados">Empleados</Link>
      <br />
      <Link to="/productos">Productos</Link>
      <br />
      <Link to="/crear-venta">Crear Venta</Link>
      <br />
      <Link to="/ventas">Ventas</Link>
      <br />



      <button onClick={() => {
        localStorage.clear();
        window.location.href = "/";
      }}>
        Cerrar sesión
      </button>
    </div>
  );

}
