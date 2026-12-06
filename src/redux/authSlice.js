
import { createSlice } from "@reduxjs/toolkit";

// Récupérer les données sauvegardées
const savedUser = localStorage.getItem("user");

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  token: localStorage.getItem("token") || null
};

export const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    // Connexion réussie
    loginSuccess: (state, action) => {
      const { token, user } = action.payload;

      state.token = token;
      state.user = user;

      // Sauvegarde dans localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    },

    // Déconnexion
    logout: (state) => {
      state.token = null;
      state.user = null;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }
});

export const { loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;
