# Projet MERN Final - Séances 7, 8 & 9

Application Full-Stack MERN avec authentification JWT, Redux Toolkit et IA Google Gemini.

## 🚀 Technologies

### Frontend
- **React** 18 + **Vite**
- **React Router** v6 (navigation SPA)
- **Redux Toolkit** (gestion d'état authSlice)
- **Axios** (intercepteur Bearer automatique)

### Backend
- **Express.js** (API REST)
- **JWT** (authentification stateless)
- **bcryptjs** (hachage de mots de passe)
- **Google Gemini** (@google/genai) - Modèle `gemini-3.5-flash-lite` (Free Tier)

### Infrastructure Cloud
- **Frontend** : Vercel (CDN Edge)
- **Backend** : Render (Node.js PaaS)
- **Database** : MongoDB Atlas (Cluster M0 gratuit)

## 📦 Installation Locale

```bash
# Installer les dépendances
npm install

# Créer le fichier .env à la racine
GEMINI_API_KEY=votre_cle_google_ai_studio
GEMINI_MODEL=gemini-3.5-flash-lite
JWT_SECRET=votre_secret_jwt
CORS_ORIGINS=http://localhost:5173,http://localhost:5175

# Démarrer le serveur Express (port 5000)
npm run server

# Démarrer Vite (port 5173)
npm run dev
```

## 🔐 Authentification

### Compte de test
- **Email** : `etudiant@polytecsousse.tn`
- **Mot de passe** : `mern2026`

## 🤖 Fonctionnalités IA Gemini

### 1. Génération de brouillon (ArticleCreate)
- Route protégée : `POST /api/ai/draft` (JWT requis)
- Prompt structuré en 5 piliers (ROLE, PUBLIC, FORMAT, TÂCHE, SÉCURITÉ)
- Génère 3 paragraphes (90-130 mots, texte brut sans Markdown)

### 2. Synthèse en 3 points clés (ArticleDetail)
- Route publique : `POST /api/ai/summarize`
- Sortie JSON structurée avec schéma
- Retourne `{ points: string[], tempsLecture: number }`

## 🌐 URLs de Production

- **Frontend (Vercel)** : [À compléter après déploiement]
- **Backend (Render)** : [À compléter après déploiement]
- **Sonde santé** : `GET /api/health`

## 📝 Structure du Projet

```
mon-portail-router-starter/
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js    # Middleware protect (JWT)
│   ├── routes/
│   │   ├── authRoutes.js        # POST /api/auth/login
│   │   └── aiRoutes.js          # POST /api/ai/draft & /summarize
│   ├── services/
│   │   └── geminiService.js     # Fonctions IA Gemini
│   └── server.js                # Serveur Express principal
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation avec état auth
│   │   ├── Footer.jsx
│   │   └── ProtectedRoute.jsx   # Garde pour routes privées
│   ├── pages/
│   │   ├── Accueil.jsx
│   │   ├── ArticleList.jsx      # GET /api/articles
│   │   ├── ArticleDetail.jsx    # GET /api/articles/:id + IA
│   │   ├── ArticleCreate.jsx    # POST /api/articles + IA
│   │   ├── Login.jsx            # POST /api/auth/login
│   │   ├── Register.jsx
│   │   └── NotFound.jsx
│   ├── layouts/
│   │   └── RootLayout.jsx
│   ├── redux/
│   │   ├── authSlice.js         # Slice Redux (loginSuccess, logout)
│   │   └── store.js             # Configuration du store
│   ├── services/
│   │   └── api.js               # Instance Axios + intercepteur Bearer
│   ├── App.jsx                  # Routes React Router
│   ├── main.jsx                 # Point d'entrée + Provider Redux
│   └── index.css
├── .env                         # Variables d'environnement (non versionné)
├── .gitignore
├── package.json
├── vercel.json                  # Réécriture SPA pour Vercel
└── vite.config.js
```

## 🔒 Sécurité

- ✅ Clé Gemini jamais exposée côté client (architecture BFF)
- ✅ Routes IA protégées par middleware JWT
- ✅ CORS configuré avec liste blanche dynamique
- ✅ Fichier `.env` exclu de Git
- ✅ Prompt structuré avec balises anti-injection

## 🎓 Auteur

**Dr. Abdelweheb GUEDDES**  
École Polytechnique de Sousse – 2026-2027  
Cours MERN Stack – Séances 7, 8 & 9
