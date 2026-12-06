
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../middleware/authMiddleware.js";

const router = express.Router();

// Utilisateur de test
const users = [
  {
    id: "u1",
    name: "Etudiant Polytech",
    email: "etudiant@polytecsousse.tn",
    passwordHash: bcrypt.hashSync("mern2026", 10),
    role: "author"
  }
];

// ROUTE LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Vérifier l'existence de l'utilisateur
    const user = users.find((u) => u.email === email);

    if (!user) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect."
      });
    }

    // Comparer le mot de passe avec le hash
    const isMatch = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Email ou mot de passe incorrect."
      });
    }

    // Générer le JWT
    const token = jwt.sign(
      {
        id: user.id,
        name: user.name,
        role: user.role
      },
      JWT_SECRET,
      { expiresIn: "2h" }
    );

    // Retourner le token et les informations utilisateur
    res.status(200).json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Erreur serveur lors de la connexion."
    });
  }
});

export default router;
