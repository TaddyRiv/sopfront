import API_URL from "./config";
import { getAccessToken } from "../utils/auth";

export const getVentas = async () => {
  const res = await fetch(`${API_URL}ventas/`, {
    headers: {
      Authorization: `Bearer ${getAccessToken()}`
    }
  });

  return res.json();
};

export const createVenta = async (venta) => {
  const res = await fetch(`${API_URL}ventas/comprar/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(venta)
  });

  return res.json();
};

export const getVentaDetalle = async (id) => {
  const res = await fetch(`${API_URL}ventas/${id}/`, {
    headers: {
      Authorization: `Bearer ${getAccessToken()}`
    }
  });

  return res.json();
};