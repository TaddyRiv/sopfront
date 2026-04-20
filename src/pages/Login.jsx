import { useState } from "react";
import { login } from "../api/auth";
import { setTokens } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";
export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await login(form.username, form.password);

    if (res.access) {
      setTokens(res);
      navigate("/dashboard");
    } else {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-box">
        <h2>Login</h2>

        <input
          placeholder="Usuario"
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Contraseña"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button>Ingresar</button>
      </form>
    </div>
  );
}