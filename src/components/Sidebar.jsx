import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">Cafeteria</h2>

      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/clientes">Clientes</Link>
        <Link to="/empleados">Empleados</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/crear-venta">Crear Venta</Link>
      </nav>
    </div>
  );
}