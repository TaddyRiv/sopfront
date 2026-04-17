export const setTokens = (data) => {
  localStorage.setItem("access", data.access);
  localStorage.setItem("refresh", data.refresh);
  localStorage.setItem("usuario", data.usuario);
};

export const getAccessToken = () => {
  return localStorage.getItem("access");
};

export const logout = () => {
  localStorage.clear();
};