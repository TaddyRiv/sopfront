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