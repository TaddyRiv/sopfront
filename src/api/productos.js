import API_URL from "./config";
import { getAccessToken } from "../utils/auth";

export const getProductos = async () => {
  const res = await fetch(`${API_URL}productos/productos/`, {
    headers: {
      Authorization: `Bearer ${getAccessToken()}`
    }
  });

  return res.json();
};


export const createProducto = async (data) => {
  const res = await fetch(`${API_URL}productos/productos/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAccessToken()}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const updateProducto = async (id, data) => {
  const res = await fetch(`${API_URL}productos/productos/${id}/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAccessToken()}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteProducto = async (id) => {
  await fetch(`${API_URL}productos/productos/${id}/`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`
    }
  });
};