
# Create This

Create This est une application fullstack de gestion de liens raccourcis.
Le projet inclut un frontend React + TypeScript et un backend Node.js + Express avec une API REST sécurisée par JWT.

## 📌 Fonctionnalités clés

- Authentification utilisateur (Login / Signup)
- Tableau de bord utilisateur
- Gestion des liens courts (CRUD)
- Redirection publique via shortCode
- Protection de routes avec `ProtectedRoute`
- Panel admin pour la gestion des utilisateurs
- API backend compatible avec MySQL

## 📁 Structure du projet

```
Create this/
├── backend/                 # Backend Express + MySQL
│   ├── src/
│   ├── server.js
│   └── package.json
├── src/                     # Frontend React + TypeScript
│   ├── api/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── styles/
│   └── main.tsx
├── docs/                    # Documentation technique
├── README.md
└── .env.example
```

## 🚀 Démarrage rapide

### Installation

```bash
npm install
cd backend
npm install
cd ..
```

### Configuration

- Copier la configuration backend :

```bash
cp backend/.env.example backend/.env
```

- Copier la configuration frontend :

```bash
cp .env.example .env
```

- Mettre à jour les valeurs dans `backend/.env` et `.env` selon votre environnement.

### Démarrer le backend

```bash
cd backend
npm run dev
```

### Démarrer le frontend

```bash
npm run dev
```

### URLs

- Frontend : `http://localhost:5174`
- Backend API : `http://localhost:5000/api`
- Health check : `http://localhost:5000/health`

## 📚 Documentation

Consultez les guides techniques dans le dossier `docs/` :

- `docs/INDEX.md`
- `docs/GETTING_STARTED.md`
- `docs/API_DETAILED.md`
- `docs/FRONTEND_GUIDE.md`
- `docs/BACKEND_GUIDE.md`
- `docs/DEVELOPMENT.md`
- `docs/DEPLOYMENT.md`
  
