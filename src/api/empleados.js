import API_URL from "./config";
import { getAccessToken } from "../utils/auth";

export const getEmpleados = async () => {
  const res = await fetch(`${API_URL}empleados/`, {
    headers: {
      Authorization: `Bearer ${getAccessToken()}`
    }
  });

  return res.json();
};


export const createEmpleado = async (data) => {
  const res = await fetch(`${API_URL}empleados/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAccessToken()}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const updateEmpleado = async (id, data) => {
  const res = await fetch(`${API_URL}empleados/${id}/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAccessToken()}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const deleteEmpleado = async (id) => {
  await fetch(`${API_URL}empleados/${id}/`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`
    }
  });
};