# 📚 CREATE THIS - DOCUMENTATION TECHNIQUE COMPLÈTE

## Table des matières

1. [Vue d'ensemble](#vue-densemble)
2. [Architecture générale](#architecture-générale)
3. [Guide de démarrage](#guide-de-démarrage)
4. [Documentation API](#documentation-api)
5. [Documentation frontend](#documentation-frontend)
6. [Documentation backend](#documentation-backend)
7. [Guide de développement](#guide-de-développement)
8. [Déploiement](#déploiement)
9. [Ressources](#ressources)

---

## Vue d'ensemble

**Create This** est une application fullstack de gestion de liens raccourcis avec tableau de bord administrateur.

### Caractéristiques principales

- ✅ Authentification JWT sécurisée
- ✅ Raccourcisseur de liens
- ✅ Tableau de bord utilisateur
- ✅ Panel administrateur
- ✅ Statistiques de clics
- ✅ Gestion des comptes

### Stack technologique

**Frontend:**
- React 18+
- TypeScript
- Vite
- TailwindCSS + shadcn/ui
- React Router

**Backend:**
- Node.js
- Express.js
- MySQL/MySQL2
- JWT (jsonwebtoken)
- bcryptjs

---

## Architecture générale

### Vue d'ensemble de l'architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     UTILISATEUR                               │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                  FRONTEND (Port 5174)                         │
│   React + TypeScript + Vite + TailwindCSS + shadcn/ui       │
├─────────────────────────────────────────────────────────────┤
│  Pages: Landing, Login, Signup, Dashboard, Admin             │
│  Components: Navbar, Cards, Modals, Forms                    │
│  Services: API Client, State Management                      │
└─────────────────────────────────────────────────────────────┘
                              ↓
                       HTTPS Requests
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                  BACKEND API (Port 5000)                     │
│   Express.js + Node.js                                       │
├─────────────────────────────────────────────────────────────┤
│  Routes:                                                      │
│  ├─ /api/auth      (Register, Login, Verify)                │
│  ├─ /api/user      (Profile, Update)                         │
│  ├─ /api/links     (CRUD Links)                             │
│  └─ /api/admin     (Users Management, Stats)                │
├─────────────────────────────────────────────────────────────┤
│  Middleware: Auth, CORS, Error Handler                       │
│  Controllers: Auth, User, Link, Admin                        │
│  Models: User, Link (ORM-like)                               │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                   MySQL Database                              │
│  ├─ Users Table (users)                                      │
│  └─ Links Table (links)                                      │
└─────────────────────────────────────────────────────────────┘
```

### Flux d'authentification

```
1. User Registration
   POST /api/auth/register
   └─→ Hash password → Create user → Generate JWT → Return token

2. User Login
   POST /api/auth/login
   └─→ Find user → Compare password → Generate JWT → Return token

3. Protected Request
   GET /api/user/profile
   Header: Authorization: Bearer <JWT>
   └─→ Verify JWT → Extract userId → Fetch user data → Return data

4. Admin Access
   GET /api/admin/users
   Header: Authorization: Bearer <ADMIN_JWT>
   └─→ Verify JWT → Check role === 'admin' → Fetch data → Return data
```

### Structure des fichiers

```
Create this/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── app.js
│   ├── server.js
│   ├── database.sql
│   ├── package.json
│   └── .env.example
├── src/
│   ├── api/
│   ├── app/
│   ├── components/
│   ├── contexts/
│   ├── hooks/
│   ├── styles/
│   └── main.tsx
├── docs/
├── .env.example
├── package.json
└── README.md
```

---

## Guide de démarrage

### Prérequis

- Node.js 16+ et npm/pnpm
- MySQL 5.7+
- Git
- Visual Studio Code (recommandé)

### Installation rapide

#### 1. Cloner le projet

```bash
git clone <your-repo>
cd "Create this"
```

#### 2. Configurer le Backend

```bash
cd backend

# Installer les dépendances
npm install

# Copier la configuration
cp .env.example .env

# Éditer .env avec vos paramètres MySQL
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=votre_mot_de_passe
# etc.
```

#### 3. Créer la base de données

```bash
# Accéder à MySQL
mysql -u root -p

# Exécuter le schéma
SOURCE backend/database.sql;
```

#### 4. Configurer le Frontend

```bash
cd ..

# Installer les dépendances
npm install

# Copier la configuration
cp .env.example .env

# Éditer .env si nécessaire
# VITE_API_URL=http://localhost:5000/api
```

#### 5. Démarrer les serveurs

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Server running on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
npm run dev
# Server running on http://localhost:5174
```

### Accès initial

**Application:**
- Frontend CLIENT: http://localhost:5174
- Frontend ADMIN: http://admin.localhost:5174
- Backend: http://localhost:5000

**Compte admin par défaut:**
- Email: `admin@example.com`
- Mot de passe: `admin123` 

---

## Documentation API

### Base URL

```
http://localhost:5000/api
```

### Authentification

Tous les endpoints protégés nécessitent un JWT dans l'en-tête:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

### Endpoints

Voir [API_DETAILED.md](API_DETAILED.md) pour la documentation complète.

---

## Documentation frontend

Voir [FRONTEND_GUIDE.md](FRONTEND_GUIDE.md) pour:
- Structure des composants
- Gestion de l'état
- Styles et thème
- Intégration API

---

## Documentation backend

Voir [BACKEND_GUIDE.md](BACKEND_GUIDE.md) pour:
- Architecture MVC
- Modèles et base de données
- Contrôleurs
- Middlewares
- Validation

---

## Guide de développement

Voir [DEVELOPMENT.md](DEVELOPMENT.md) pour:
- Workflow de développement
- Conventions de code
- Tests
- Débogage
- Bonnes pratiques

---

## Déploiement

Voir [DEPLOYMENT.md](DEPLOYMENT.md) pour:
- Déploiement frontend (Vercel, Netlify)
- Déploiement backend (Heroku, Railway)
- Configuration production
- Variables d'environnement

---

## Ressources

### Documentation externe

- [React Documentation](https://react.dev)
- [Express.js Documentation](https://expressjs.com)
- [MySQL Documentation](https://dev.mysql.com/doc)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [shadcn/ui Documentation](https://ui.shadcn.com)

### Fichiers importants

| Fichier | Description |
|---------|-------------|
| `backend/database.sql` | Schéma MySQL |
| `backend/.env.example` | Configuration exemple |
| `backend/src/routes/index.js` | Routes centralisées |
| `src/api/client.ts` | Client API frontend |

### Support et contribution

Pour toute question ou problème:
1. Consulter la documentation pertinente
2. Vérifier les fichiers `.md` dans le dossier docs/
3. Regarder les logs du serveur/navigateur

---

**Dernière mise à jour:** 23 avril 2026
**Version:** 1.0.0
