# 🚀 Portail React Router & Axios - MERN Stack

> Application Single Page (SPA) construite avec React Router v6 et Axios pour la communication avec une API Express.

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)](https://reactjs.org/)
[![React Router](https://img.shields.io/badge/React_Router-6.23.0-CA4245?logo=react-router)](https://reactrouter.com/)
[![Axios](https://img.shields.io/badge/Axios-1.7.2-5A29E4?logo=axios)](https://axios-http.com/)
[![Express](https://img.shields.io/badge/Express-4.19.2-000000?logo=express)](https://expressjs.com/)
[![Vite](https://img.shields.io/badge/Vite-5.2.8-646CFF?logo=vite)](https://vitejs.dev/)

## 📋 Table des Matières

- [À Propos](#à-propos)
- [Fonctionnalités](#fonctionnalités)
- [Technologies](#technologies)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Structure du Projet](#structure-du-projet)
- [API Endpoints](#api-endpoints)
- [Architecture](#architecture)

## 📖 À Propos

Application web moderne démontrant :
- **Navigation SPA** sans rechargement de page avec React Router v6
- **Communication HTTP** asynchrone avec Axios
- **Architecture 3-Tiers** (Client React / API Express / Données)
- **Gestion CORS** pour les requêtes cross-origin

## ✨ Fonctionnalités

- ✅ **Navigation Instantanée** : Transitions entre pages sans rechargement
- ✅ **Chargement Dynamique** : Récupération des articles depuis l'API Express
- ✅ **Routes Dynamiques** : Affichage de détails avec paramètres URL (`/articles/:id`)
- ✅ **Création d'Articles** : Formulaire avec validation et redirection automatique
- ✅ **Gestion d'Erreurs** : États de chargement et messages d'erreur
- ✅ **Layout Persistant** : Navbar et Footer fixes, contenu dynamique
- ✅ **Page 404** : Gestion des routes inexistantes

## 🛠️ Technologies

### Frontend
- **React** 18.3.1 - Bibliothèque UI
- **React Router DOM** 6.23.0 - Routage SPA
- **Axios** 1.7.2 - Client HTTP
- **Vite** 5.2.8 - Build tool

### Backend
- **Express** 4.19.2 - Serveur API REST
- **CORS** 2.8.5 - Gestion Cross-Origin

## 📦 Installation

```bash
# Cloner le repository
git clone <votre-repo-url>
cd mon-portail-router-starter

# Installer les dépendances
npm install
```

## 🚀 Utilisation

### Démarrage en Développement

Vous devez lancer **deux terminaux** simultanément :

#### Terminal 1 : Serveur API Express (Port 5000)
```bash
npm run server
```

Sortie attendue :
```
[API Express + CORS] Serveur actif sur http://localhost:5000/api/articles
```

#### Terminal 2 : Client React Vite (Port 5173)
```bash
npm run dev
```

Sortie attendue :
```
VITE v5.2.8  ready in 450 ms
➜  Local:   http://localhost:5173/
```

### Accès à l'Application

Ouvrir dans le navigateur : **http://localhost:5173**

### Scripts Disponibles

```bash
npm run dev      # Démarre le client React (port 5173)
npm run server   # Démarre l'API Express (port 5000)
npm run build    # Build de production
npm run preview  # Prévisualisation du build
```

## 📁 Structure du Projet

```
mon-portail-router-starter/
├── server/
│   └── server.js                 # API Express + CORS
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation avec NavLink
│   │   └── Footer.jsx           # Pied de page
│   ├── layouts/
│   │   └── RootLayout.jsx       # Layout persistant avec Outlet
│   ├── pages/
│   │   ├── Accueil.jsx          # Page d'accueil (/)
│   │   ├── ArticleList.jsx      # Liste des articles (/articles)
│   │   ├── ArticleDetail.jsx    # Détail d'un article (/articles/:id)
│   │   ├── ArticleCreate.jsx    # Création d'article (/nouveau)
│   │   └── NotFound.jsx         # Page 404 (*)
│   ├── services/
│   │   └── api.js               # Instance Axios centralisée
│   ├── App.jsx                  # Déclaration des routes
│   ├── main.jsx                 # Point d'entrée + BrowserRouter
│   └── index.css                # Styles globaux
├── package.json
├── vite.config.js
└── README.md
```

## 🔌 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Routes Disponibles

| Méthode | Endpoint | Description | Réponse |
|---------|----------|-------------|---------|
| `GET` | `/articles` | Liste tous les articles | `200 OK` + Array |
| `GET` | `/articles/:id` | Récupère un article | `200 OK` + Object |
| `POST` | `/articles` | Crée un nouvel article | `201 Created` + Object |
| `DELETE` | `/articles/:id` | Supprime un article | `200 OK` + Message |

### Exemple de Requête POST

```javascript
// Corps de la requête
{
  "titre": "Titre de l'article",
  "categorie": "Architecture",
  "contenu": "Contenu de l'article..."
}

// Réponse 201 Created
{
  "id": 1733011234567,
  "titre": "Titre de l'article",
  "categorie": "Architecture",
  "auteur": "Etudiant Polytechnique",
  "contenu": "Contenu de l'article..."
}
```

## 🏗️ Architecture

### Architecture 3-Tiers

```
┌────────────────────────────────────────┐
│   COUCHE PRÉSENTATION                  │
│   Client React SPA                     │
│   http://localhost:5173                │
│   - React Router (Navigation)          │
│   - Axios (Requêtes HTTP)              │
└──────────────┬─────────────────────────┘
               │ HTTP JSON (CORS)
               ▼
┌────────────────────────────────────────┐
│   COUCHE MÉTIER                        │
│   Serveur Express API                  │
│   http://localhost:5000                │
│   - Middleware CORS                    │
│   - Routes REST /api/articles          │
└──────────────┬─────────────────────────┘
               │ Lecture/Écriture
               ▼
┌────────────────────────────────────────┐
│   COUCHE DONNÉES                       │
│   Collection articles (Mémoire)        │
│   - Simulation MongoDB                 │
└────────────────────────────────────────┘
```

### Flux de Navigation React Router

```
URL Change → React Router → <Routes> → <Route> match
                                           ↓
                                      <RootLayout>
                                           ↓
                        ┌──────────────────┴──────────────────┐
                        │                                     │
                   <Navbar />                            <Footer />
                   (Persistant)                         (Persistant)
                        │                                     │
                        └──────────────┬──────────────────────┘
                                       ↓
                                  <Outlet />
                                (Zone dynamique)
                                       ↓
                    ┌──────────────────┼──────────────────┐
                    │                  │                  │
              <Accueil />      <ArticleList />    <ArticleDetail />
```

### Triptyque Asynchrone (Axios)

```javascript
// État initial
[data, loading, error] = [[], true, null]
           ↓
      useEffect()
           ↓
    api.get('/articles')
           ↓
    ┌──────┴──────┐
    │             │
 Succès 200    Erreur
    │             │
setData()     setError()
    │             │
    └──────┬──────┘
           ↓
   setLoading(false)
```

## 🎯 Routes de l'Application

| URL | Composant | Description |
|-----|-----------|-------------|
| `/` | `<Accueil />` | Page d'accueil |
| `/articles` | `<ArticleList />` | Liste des articles |
| `/articles/:id` | `<ArticleDetail />` | Détail d'un article |
| `/nouveau` | `<ArticleCreate />` | Formulaire de création |
| `/*` | `<NotFound />` | Page 404 |

## 🔑 Concepts Clés

### React Router v6

```javascript
// 1. Activer le routeur (src/main.jsx)
<BrowserRouter>
  <App />
</BrowserRouter>

// 2. Déclarer les routes (src/App.jsx)
<Routes>
  <Route path="/" element={<RootLayout />}>
    <Route index element={<Accueil />} />
    <Route path="articles/:id" element={<ArticleDetail />} />
  </Route>
</Routes>

// 3. Utiliser les hooks
const { id } = useParams();           // Lire les paramètres URL
const navigate = useNavigate();       // Rediriger programmatiquement
```

### Instance Axios Centralisée

```javascript
// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export default api;

// Utilisation dans les composants
import api from '../services/api';
const res = await api.get('/articles');
```

## 📝 Licence

Ce projet est un exercice pédagogique de l'École Polytechnique de Sousse.

## 👨‍🏫 Auteur

**Dr. Abdelweheb GUEDDES**  
École Polytechnique de Sousse  
Cours MERN Stack - Séance 7

---

**Note :** Ce projet nécessite Node.js et npm installés sur votre machine.
