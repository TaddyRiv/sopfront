import API_URL from "./config";

export const login = async (email, password) => {
  const res = await fetch(`${API_URL}empleados/login/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  return res.json();
};