import React from "react";
import { Routes, Route } from "react-router-dom";

import RootLayout from "./layouts/RootLayout";

import Accueil from "./pages/Accueil";
import ArticleList from "./pages/ArticleList";
import ArticleDetail from "./pages/ArticleDetail";
import ArticleCreate from "./pages/ArticleCreate";
import NotFound from "./pages/NotFound";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        {/* Pages publiques */}
        <Route index element={<Accueil />} />
        <Route path="articles" element={<ArticleList />} />
        <Route path="articles/:id" element={<ArticleDetail />} />

        {/* Pages d'authentification */}
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* Page privée : accessible uniquement après connexion */}
        <Route
          path="nouveau"
          element={
            <ProtectedRoute>
              <ArticleCreate />
            </ProtectedRoute>
          }
        />

        {/* Page introuvable */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
