import API_URL from "./config";
import { getAccessToken } from "../utils/auth";

export const getClientes = async () => {
  const res = await fetch(`${API_URL}clientes/`, {
    headers: {
      Authorization: `Bearer ${getAccessToken()}`
    }
  });
  return res.json();
};

export const createCliente = async (cliente) => {
  const res = await fetch(`${API_URL}clientes/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(cliente)
  });
  return res.json();
};


export const updateCliente = async (id, data) => {
  const res = await fetch(`${API_URL}clientes/${id}/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAccessToken()}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteCliente = async (id) => {
  await fetch(`${API_URL}clientes/${id}/`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`
    }
  });
};