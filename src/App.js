import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Clientes from "./pages/Clientes";
import Empleados from "./pages/Empleados";
import Productos from "./pages/Productos";
import Ventas from "./pages/Ventas";
import CrearVenta from "./pages/CrearVenta";
import DetalleVenta from "./pages/DetalleVenta";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/empleados" element={<Empleados />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/ventas" element={<Ventas />} />
        <Route path="/crear-venta" element={<CrearVenta />} />
        <Route path="/ventas/:id" element={<DetalleVenta />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;