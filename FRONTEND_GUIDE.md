# 🔧 DOCUMENTATION BACKEND - CREATE THIS

## Table des matières

1. [Vue d'ensemble](#vue-densemble)
2. [Architecture MVC](#architecture-mvc)
3. [Structure des fichiers](#structure-des-fichiers)
4. [Configuration](#configuration)
5. [Base de données](#base-de-données)
6. [Modèles](#modèles)
7. [Contrôleurs](#contrôleurs)
8. [Routes](#routes)
9. [Middlewares](#middlewares)
10. [Utilitaires](#utilitaires)

---

## Vue d'ensemble

Le backend est une API REST construite avec:
- **Framework:** Express.js
- **Runtime:** Node.js
- **Database:** MySQL
- **Authentication:** JWT
- **Pattern:** Model-View-Controller (MVC)

**Port:** 5000  
**Environnement:** development (configurable)

---

## Architecture MVC

### Pattern MVC

L'architecture suit le pattern Model-View-Controller:

```
Request HTTP
    ↓
Route (routes/)
    ↓
Middleware (middleware/)
    ↓
Controller (controllers/)
    ↓
Model (models/)
    ↓
Database (MySQL)
    ↓
Response JSON
```

### Responsabilités

| Couche | Responsabilité |
|--------|-----------------|
| Routes | Mapper endpoints HTTP → Contrôleurs |
| Middleware | Authentification, CORS, erreurs |
| Controllers | Logique métier, validation |
| Models | Accès données, requêtes SQL |
| Database | Stockage données |

---

## Structure des fichiers

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js          # Pool MySQL
│   │   └── constants.js         # Variables config
│   │
│   ├── models/
│   │   ├── User.js              # Model utilisateur
│   │   └── Link.js              # Model lien
│   │
│   ├── controllers/
│   │   ├── authController.js    # Auth (register, login, verify)
│   │   ├── userController.js    # Profil utilisateur
│   │   ├── adminController.js   # Gestion admin
│   │   └── linkController.js    # Gestion liens
│   │
│   ├── routes/
│   │   ├── authRoutes.js        # POST /auth/*
│   │   ├── userRoutes.js        # GET/PUT /user/*
│   │   ├── adminRoutes.js       # GET/PUT/DELETE /admin/*
│   │   ├── linkRoutes.js        # CRUD /links/*
│   │   └── index.js             # Export toutes routes
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js    # JWT verification, authorize
│   │   └── errorHandler.js      # Global error handling
│   │
│   ├── utils/
│   │   ├── jwt.js               # generateToken, verifyToken
│   │   └── password.js          # hashPassword, comparePassword
│   │
│   └── app.js                   # Configuration Express
│
├── server.js                    # Point d'entrée
├── package.json                 # Dépendances
├── .env.example                 # Configuration exemple
├── .env                         # Configuration (local)
├── database.sql                 # Schéma MySQL
└── README.md
```

---

## Configuration

### Fichier .env

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=create_this
DB_PORT=3306

# JWT
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=http://localhost:5174
```

### Chargement de la configuration

Fichier: `src/config/constants.js`

```javascript
import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET,
  jwtExpire: process.env.JWT_EXPIRE || '7d',
  corsOrigin: process.env.CORS_ORIGIN,
  db: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    name: process.env.DB_NAME,
    port: process.env.DB_PORT,
  },
};
```

---

## Base de données

### Schéma

**Table: users**
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Table: links**
```sql
CREATE TABLE links (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  shortCode VARCHAR(10) UNIQUE NOT NULL,
  longUrl TEXT NOT NULL,
  title VARCHAR(255),
  clicks INT DEFAULT 0,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

### Connexion à MySQL

Fichier: `src/config/database.js`

```javascript
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default pool;
```

**Paramètres du pool:**
- `connectionLimit`: 10 connexions max
- `waitForConnections`: attend si aucune connexion disponible
- `queueLimit`: 0 = queue illimitée

---

## Modèles

### Pattern Model

Les modèles définissent l'accès aux données:

```javascript
export class Model {
  static async create(data) { /* ... */ }
  static async findById(id) { /* ... */ }
  static async findAll(limit, offset) { /* ... */ }
  static async update(id, data) { /* ... */ }
  static async delete(id) { /* ... */ }
}
```

### Exemple: Model User

Fichier: `src/models/User.js`

```javascript
import pool from '../config/database.js';

export class User {
  static async create(userData) {
    const { email, username, password, role } = userData;
    const query = 'INSERT INTO users (email, username, password, role) VALUES (?, ?, ?, ?)';
    const [result] = await pool.query(query, [email, username, password, role || 'user']);
    return result;
  }

  static async findById(id) {
    const query = 'SELECT id, email, username, role, createdAt, updatedAt FROM users WHERE id = ?';
    const [rows] = await pool.query(query, [id]);
    return rows[0];
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await pool.query(query, [email]);
    return rows[0];
  }

  // ... autres méthodes
}
```

**Avantages:**
- Centralisé et réutilisable
- Requêtes paramétrées (prévient SQL injection)
- Retourne des données brutes

---

## Contrôleurs

### Pattern Controller

Les contrôleurs contiennent la logique métier:

```javascript
export class AuthController {
  static async register(req, res) {
    try {
      // 1. Valider les données
      // 2. Vérifier les doublons
      // 3. Hasher le mot de passe
      // 4. Appeler le modèle
      // 5. Générer JWT
      // 6. Retourner la réponse
    } catch (error) {
      // Gérer l'erreur
    }
  }
}
```

### Exemple: AuthController

Fichier: `src/controllers/authController.js`

```javascript
export class AuthController {
  static async register(req, res) {
    try {
      const { email, username, password, confirmPassword } = req.body;

      // Validation
      if (!email || !username || !password) {
        return res.status(400).json({ message: 'All fields required' });
      }

      if (password !== confirmPassword) {
        return res.status(400).json({ message: 'Passwords do not match' });
      }

      // Vérifier les doublons
      const existingEmail = await User.findByEmail(email);
      if (existingEmail) {
        return res.status(409).json({ message: 'Email already exists' });
      }

      // Hasher le mot de passe
      const hashedPassword = await hashPassword(password);

      // Créer l'utilisateur
      const result = await User.create({
        email,
        username,
        password: hashedPassword,
      });

      // Générer JWT
      const token = generateToken(result.insertId);

      // Répondre
      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        token,
        user: {
          id: result.insertId,
          email,
          username,
          role: 'user',
        },
      });
    } catch (error) {
      console.error('Register error:', error);
      return res.status(500).json({
        message: 'Registration failed',
        error: error.message,
      });
    }
  }
}
```

### Contrôleurs disponibles

1. **authController.js**
   - `register()` - Créer un compte
   - `login()` - Se connecter
   - `verifyToken()` - Vérifier JWT

2. **userController.js**
   - `getProfile()` - Récupérer profil
   - `updateProfile()` - Mettre à jour profil

3. **linkController.js**
   - `createLink()` - Créer lien
   - `getUserLinks()` - Récupérer mes liens
   - `getLinkById()` - Détails lien
   - `updateLink()` - Mettre à jour lien
   - `deleteLink()` - Supprimer lien
   - `redirectLink()` - Redirection publique

4. **adminController.js**
   - `getAllUsers()` - Lister utilisateurs
   - `getUserById()` - Détails utilisateur
   - `updateUser()` - Mettre à jour utilisateur
   - `deleteUser()` - Supprimer utilisateur
   - `getStats()` - Statistiques

---

## Routes

### Pattern Route

Les routes mappent les endpoints aux contrôleurs:

```javascript
import express from 'express';
import Controller from '../controllers/controller.js';

const router = express.Router();

router.post('/', Controller.create);
router.get('/', Controller.getAll);
router.get('/:id', Controller.getById);
router.put('/:id', Controller.update);
router.delete('/:id', Controller.delete);

export default router;
```

### Routes disponibles

**Auth:**
```
POST   /api/auth/register          - Register
POST   /api/auth/login             - Login
GET    /api/auth/verify            - Verify token (protected)
```

**User:**
```
GET    /api/user/profile           - Get profile (protected)
PUT    /api/user/profile           - Update profile (protected)
```

**Links:**
```
POST   /api/links                  - Create link (protected)
GET    /api/links                  - Get my links (protected)
GET    /api/links/:id              - Get link (protected)
PUT    /api/links/:id              - Update link (protected)
DELETE /api/links/:id              - Delete link (protected)
GET    /api/links/redirect/:code   - Redirect (public)
```

**Admin:**
```
GET    /api/admin/users            - List users (admin only)
GET    /api/admin/users/:id        - Get user (admin only)
PUT    /api/admin/users/:id        - Update user (admin only)
DELETE /api/admin/users/:id        - Delete user (admin only)
GET    /api/admin/stats            - Get stats + activity feed + top users (admin only)
```

### Export centralisé

Fichier: `src/routes/index.js`

```javascript
import express from 'express';
import authRoutes from './authRoutes.js';
import userRoutes from './userRoutes.js';
import linkRoutes from './linkRoutes.js';
import adminRoutes from './adminRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/user', userRoutes);
router.use('/links', linkRoutes);
router.use('/admin', adminRoutes);

export default router;
```

---

## Middlewares

### Middleware d'authentification

Fichier: `src/middleware/authMiddleware.js`

```javascript
export const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Token not provided' });
    }

    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    req.user = decoded;  // Disponible pour les contrôleurs
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Authentication failed' });
  }
};

export const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    if (roles.length && !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    next();
  };
};
```

**Utilisation dans les routes:**

```javascript
// Route protégée
router.get('/profile', authenticate, UserController.getProfile);

// Route admin seulement
router.get('/users', authenticate, authorize(['admin']), AdminController.getAllUsers);
```

### Middleware de gestion d'erreurs

Fichier: `src/middleware/errorHandler.js`

```javascript
export const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  console.error(`[${new Date().toISOString()}] ${status}: ${message}`);

  res.status(status).json({
    success: false,
    status,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Resource not found',
    path: req.originalUrl,
  });
};
```

### Initialisation dans app.js

```javascript
// Middlewares généraux
app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());

// Routes
app.use('/api', routes);

// Handlers
app.use(notFoundHandler);
app.use(errorHandler);
```

---

## Utilitaires

### JWT Utils

Fichier: `src/utils/jwt.js`

```javascript
import jwt from 'jsonwebtoken';
import { config } from '../config/constants.js';

export const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    config.jwtSecret,
    { expiresIn: config.jwtExpire }
  );
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, config.jwtSecret);
  } catch (error) {
    return null;
  }
};

export const decodeToken = (token) => {
  try {
    return jwt.decode(token);
  } catch (error) {
    return null;
  }
};
```

### Password Utils

Fichier: `src/utils/password.js`

```javascript
import bcrypt from 'bcryptjs';

export const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);  // 10 rounds
  return bcrypt.hash(password, salt);
};

export const comparePassword = async (password, hashedPassword) => {
  return bcrypt.compare(password, hashedPassword);
};
```

---

## Application Express

Fichier: `src/app.js`

```javascript
import express from 'express';
import cors from 'cors';
import { config } from './config/constants.js';
import routes from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

// Middlewares
app.use(cors({
  origin: config.corsOrigin,
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// API Routes
app.use('/api', routes);

// Error Handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
```

## Point d'entrée

Fichier: `server.js`

```javascript
import app from './src/app.js';
import { config } from './src/config/constants.js';

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`Environment: ${config.nodeEnv}`);
});
```

---

## Commandes

```bash
# Développement
npm run dev          # Avec nodemon (auto-reload)

# Production
npm start            # Sans nodemon

# Tests
npm test             # Exécuter tests
```

---

## Bonnes pratiques

✅ **À faire:**
- Valider les entrées dans le contrôleur
- Utiliser des requêtes paramétrées (prévient SQL injection)
- Centraliser les erreurs
- Documenter les endpoints
- Hasher les mots de passe
- Utiliser des variables d'environnement

❌ **À éviter:**
- Requêtes SQL directes (risque injection)
- Retourner les mots de passe hashés
- Stocker les secrets en dur
- Oublier la validation
- Ignorer les erreurs

---

Pour plus de détails, consulter les fichiers source!
