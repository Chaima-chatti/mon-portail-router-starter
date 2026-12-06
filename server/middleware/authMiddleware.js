
import jwt from "jsonwebtoken";

export const JWT_SECRET =
  process.env.JWT_SECRET || "polytech_mern_2026_secret_key";

export function protect(req, res, next) {
  // Récupérer le header Authorization
  const authHeader = req.headers.authorization;

  // Vérifier la présence du Bearer Token
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Accès refusé : jeton JWT manquant."
    });
  }

  // Extraire le token
  const token = authHeader.split(" ")[1];

  try {
    // Vérifier la signature et l'expiration
    req.user = jwt.verify(token, JWT_SECRET);

    // Passer à la route suivante
    next();

  } catch (error) {
    return res.status(401).json({
      message: "Jeton JWT invalide ou expiré."
    });
  }
}
