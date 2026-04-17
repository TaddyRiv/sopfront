import { useEffect, useState } from "react";
import { getVentas } from "../api/ventas";
import { useNavigate } from "react-router-dom";

export default function Ventas() {
  const [ventas, setVentas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadVentas();
  }, []);

  const loadVentas = async () => {
    const data = await getVentas();
    setVentas(data);
  };

  return (
    <div>
      <h2>Ventas</h2>

      <ul>
        {ventas.map((v) => (
          <li
            key={v.id}
            onClick={() => navigate(`/ventas/${v.id}`)}
            style={{ cursor: "pointer", marginBottom: "10px" }}
          >
            {v.cliente_nombre} - {v.total} - {v.estado}
          </li>
        ))}
      </ul>
    </div>
  );
}