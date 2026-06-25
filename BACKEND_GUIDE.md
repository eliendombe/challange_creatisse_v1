# 📡 DOCUMENTATION API DÉTAILLÉE - CREATE THIS

## Table des matières

1. [Vue d'ensemble](#vue-densemble)
2. [Authentification](#authentification)
3. [Endpoints Auth](#endpoints-auth)
4. [Endpoints Utilisateur](#endpoints-utilisateur)
5. [Endpoints Liens](#endpoints-liens)
6. [Endpoints Admin](#endpoints-admin)
7. [Codes d'erreur](#codes-derreur)
8. [Exemples cURL](#exemples-curl)

---

### Étape 3: Installer les dépendances

**Frontend (racine):**
```bash
npm install
# ou
pnpm install
```

**Backend:**
```bash
cd backend
npm install
cd ..

## Vue d'ensemble

### Base URL

```
http://localhost:5000/api
```

### Format des réponses

Toutes les réponses sont en JSON:

**Succès:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Erreur:**
```json
{
  "success": false,
  "message": "Error message",
  "error": "Error details"
}
```

### Headers requis

```
Content-Type: application/json
Authorization: Bearer <JWT_TOKEN>  (sauf pour login/register)
```

---

## Authentification

### Système de tokens

L'API utilise **JSON Web Tokens (JWT)** pour l'authentification.

**Flux:**
1. Utilisateur se connecte → Reçoit un JWT
2. Inclut le JWT dans chaque requête protégée
3. Serveur valide le JWT
4. Accès accordé ou refusé

**Token JWT:**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJ1c2VySWQiOjEsImlhdCI6MTYxNjIzOTAyMn0.
SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```

**Durée d'expiration:** 7 jours (configurable dans `.env`)

### En-têtes d'authentification

Pour les requêtes protégées, ajouter:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Endpoints Auth

### 1. Créer un compte (Register)

**Endpoint:**
```
POST /api/auth/register
```

**Authentification:** Non requise

**Paramètres (Body):**
```json
{
  "email": "user@example.com",
  "username": "username",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Validations:**
- Email: format valide et unique
- Username: unique
- Password: min 6 caractères
- confirmPassword: doit correspondre à password

**Réponse (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username",
    "role": "user"
  }
}
```

**Erreurs possibles:**
- `400`: Email/username/password invalide
- `409`: Email ou username déjà existant

---

### 2. Se connecter (Login)

**Endpoint:**
```
POST /api/auth/login
```

**Authentification:** Non requise

**Paramètres (Body):**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Réponse (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username",
    "role": "user"
  }
}
```

**Erreurs possibles:**
- `400`: Email ou password manquant
- `401`: Email/password incorrect

---

### 3. Vérifier le token (Verify)

**Endpoint:**
```
GET /api/auth/verify
```

**Authentification:** ✅ Requise

**Réponse (200 OK):**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username",
    "role": "user",
    "createdAt": "2024-04-23T10:00:00Z",
    "updatedAt": "2024-04-23T10:00:00Z"
  }
}
```

**Erreurs possibles:**
- `401`: Token manquant ou invalide
- `404`: Utilisateur non trouvé

---

## Endpoints Utilisateur

### 1. Récupérer le profil

**Endpoint:**
```
GET /api/user/profile
```

**Authentification:** ✅ Requise

**Réponse (200 OK):**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username",
    "role": "user",
    "createdAt": "2024-04-23T10:00:00Z",
    "updatedAt": "2024-04-23T10:00:00Z"
  }
}
```

---

### 2. Mettre à jour le profil

**Endpoint:**
```
PUT /api/user/profile
```

**Authentification:** ✅ Requise

**Paramètres (Body):**
```json
{
  "email": "newemail@example.com",
  "username": "newusername"
}
```

**Réponse (200 OK):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": 1,
    "email": "newemail@example.com",
    "username": "newusername",
    "role": "user",
    "createdAt": "2024-04-23T10:00:00Z",
    "updatedAt": "2024-04-23T11:00:00Z"
  }
}
```

**Erreurs possibles:**
- `400`: Email/username manquant
- `409`: Email/username déjà utilisé par un autre utilisateur

---

## Endpoints Liens

### 1. Créer un lien

**Endpoint:**
```
POST /api/links
```

**Authentification:** ✅ Requise

**Paramètres (Body):**
```json
{
  "shortCode": "abc123",
  "longUrl": "https://www.example.com/very/long/url",
  "title": "Example Link"
}
```

**Validations:**
- shortCode: unique, alphanumériques
- longUrl: URL valide
- title: optionnel

**Réponse (201 Created):**
```json
{
  "success": true,
  "message": "Link created successfully",
  "link": {
    "id": 1,
    "shortCode": "abc123",
    "longUrl": "https://www.example.com/very/long/url",
    "title": "Example Link",
    "clicks": 0,
    "createdAt": "2024-04-23T10:00:00Z",
    "updatedAt": "2024-04-23T10:00:00Z"
  }
}
```

---

### 2. Récupérer mes liens

**Endpoint:**
```
GET /api/links?page=1&limit=10
```

**Authentification:** ✅ Requise

**Paramètres (Query):**
- `page`: numéro de page (défaut: 1)
- `limit`: liens par page (défaut: 10)

**Réponse (200 OK):**
```json
{
  "success": true,
  "links": [
    {
      "id": 1,
      "shortCode": "abc123",
      "longUrl": "https://example.com",
      "title": "Example",
      "clicks": 42,
      "createdAt": "2024-04-23T10:00:00Z",
      "updatedAt": "2024-04-23T10:00:00Z"
    },
    ...
  ],
  "pagination": {
    "page": 1,
    "limit": 10
  }
}
```

---

### 3. Récupérer un lien

**Endpoint:**
```
GET /api/links/:id
```

**Authentification:** ✅ Requise

**Réponse (200 OK):**
```json
{
  "success": true,
  "link": {
    "id": 1,
    "userId": 1,
    "shortCode": "abc123",
    "longUrl": "https://example.com",
    "title": "Example",
    "clicks": 42,
    "createdAt": "2024-04-23T10:00:00Z",
    "updatedAt": "2024-04-23T10:00:00Z"
  }
}
```

**Erreurs possibles:**
- `404`: Lien non trouvé
- `403`: Pas propriétaire du lien

---

### 4. Mettre à jour un lien

**Endpoint:**
```
PUT /api/links/:id
```

**Authentification:** ✅ Requise

**Paramètres (Body):**
```json
{
  "title": "New Title"
}
```

**Réponse (200 OK):**
```json
{
  "success": true,
  "message": "Link updated successfully",
  "link": {
    "id": 1,
    "shortCode": "abc123",
    "longUrl": "https://example.com",
    "title": "New Title",
    "clicks": 42,
    "createdAt": "2024-04-23T10:00:00Z",
    "updatedAt": "2024-04-23T11:00:00Z"
  }
}
```

---

### 5. Supprimer un lien

**Endpoint:**
```
DELETE /api/links/:id
```

**Authentification:** ✅ Requise

**Réponse (200 OK):**
```json
{
  "success": true,
  "message": "Link deleted successfully"
}
```

---

### 6. Redirection publique

**Endpoint:**
```
GET /api/links/redirect/:shortCode
```

**Authentification:** ❌ Pas requise

**Réponse (200 OK):**
```json
{
  "success": true,
  "longUrl": "https://www.example.com/very/long/url"
}
```

**Effets:**
- Incrémente le compteur de clics
- Le frontend redirige vers longUrl

---

## Endpoints Admin

### Prérequis Admin

Tous les endpoints admin nécessitent:
- ✅ Authentification
- ✅ Rôle = "admin"

### 1. Lister tous les utilisateurs

**Endpoint:**
```
GET /api/admin/users?page=1&limit=10
```

**Réponse (200 OK):**
```json
{
  "success": true,
  "users": [
    {
      "id": 1,
      "email": "user1@example.com",
      "username": "user1",
      "role": "user",
      "createdAt": "2024-04-23T10:00:00Z"
    },
    ...
  ],
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "pages": 3
  }
}
```

---

### 2. Récupérer un utilisateur

**Endpoint:**
```
GET /api/admin/users/:id
```

**Réponse (200 OK):**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "username",
    "role": "user",
    "createdAt": "2024-04-23T10:00:00Z",
    "updatedAt": "2024-04-23T10:00:00Z"
  }
}
```

---

### 3. Mettre à jour un utilisateur

**Endpoint:**
```
PUT /api/admin/users/:id
```

**Paramètres (Body):**
```json
{
  "email": "newemail@example.com",
  "username": "newusername",
  "role": "user"
}
```

**Réponse (200 OK):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "user": {
    "id": 1,
    "email": "newemail@example.com",
    "username": "newusername",
    "role": "user",
    "createdAt": "2024-04-23T10:00:00Z",
    "updatedAt": "2024-04-23T11:00:00Z"
  }
}
```

---

### 4. Supprimer un utilisateur

**Endpoint:**
```
DELETE /api/admin/users/:id
```

**Réponse (200 OK):**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

### 5. Récupérer les statistiques

**Endpoint:**
```
GET /api/admin/stats
```

Retourne:
- `totalUsers`, `totalLinks`, `totalClicks`
- `recentActivity` avec inscriptions et audit des liens (`link_created`, `link_updated`, `link_deleted`)
- `topUsers` triés par clics

**Réponse (200 OK):**
```json
{
  "success": true,
  "stats": {
    "totalUsers": 25,
    "timestamp": "2024-04-23T11:00:00Z"
  }
}
```

---

## Codes d'erreur

| Code | Signification | Cas d'usage |
|------|---------------|-----------|
| `200` | OK | Requête réussie (GET, PUT, DELETE) |
| `201` | Created | Ressource créée (POST) |
| `400` | Bad Request | Données invalides ou manquantes |
| `401` | Unauthorized | Token absent, invalide ou expiré |
| `403` | Forbidden | Pas d'autorisation (ex: pas admin) |
| `404` | Not Found | Ressource inexistante |
| `409` | Conflict | Conflit (ex: email déjà existant) |
| `500` | Server Error | Erreur serveur |

### Format d'erreur

```json
{
  "success": false,
  "message": "Error message",
  "error": "Error details"
}
```

---

## Exemples cURL

### Register

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "username": "username",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Récupérer profil (avec token)

```bash
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

curl -X GET http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer $TOKEN"
```

### Créer un lien

```bash
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

curl -X POST http://localhost:5000/api/links \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "shortCode": "abc123",
    "longUrl": "https://www.example.com/very/long/url",
    "title": "My Link"
  }'
```

### Récupérer mes liens

```bash
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

curl -X GET "http://localhost:5000/api/links?page=1&limit=10" \
  -H "Authorization: Bearer $TOKEN"
```

### Admin - Lister utilisateurs

```bash
ADMIN_TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

curl -X GET "http://localhost:5000/api/admin/users?page=1&limit=10" \
  -H "Authorization: Bearer $ADMIN_TOKEN"
```

---

## Tests avec Postman

1. Créer une nouvelle collection
2. Configurer les variables:
   - `base_url`: http://localhost:5000/api
   - `token`: (remplie après login)

3. Créer des requêtes:
   - POST /auth/register
   - POST /auth/login (copier le token)
   - GET /user/profile
   - POST /links
   - GET /links
   - etc.

---

**Pour plus d'aide:** Consulter les fichiers .md dans le dossier docs/
