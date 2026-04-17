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