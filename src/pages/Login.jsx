import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import api from "../services/api";
import { loginSuccess } from "../redux/authSlice";

export default function Login() {
  const [email, setEmail] = useState("etudiant@polytecsousse.tn");
  const [password, setPassword] = useState("mern2026");
  const [erreur, setErreur] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErreur("");
    setLoading(true);

    try {
      // Appel au backend
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      // Enregistrer les informations dans Redux
      dispatch(
        loginSuccess({
          token: res.data.token,
          user: res.data.user,
        }),
      );

      // Redirection après connexion
      navigate("/articles");
    } catch (err) {
      setErreur(err.response?.data?.message || "Identifiants invalides.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Connexion</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Email :</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Mot de passe :</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {erreur && <p style={{ color: "red" }}>{erreur}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </div>
  );
}
