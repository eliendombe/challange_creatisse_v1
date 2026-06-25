# 🎨 DOCUMENTATION FRONTEND - CREATE THIS

## Table des matières

1. [Vue d'ensemble](#vue-densemble)
2. [Architecture](#architecture)
3. [Technologies](#technologies)
4. [Structure des fichiers](#structure-des-fichiers)
5. [Composants](#composants)
6. [Pages](#pages)
7. [Gestion de l'état](#gestion-de-létat)
8. [Styles](#styles)
9. [API Client](#api-client)
10. [Routing](#routing)

---

## Vue d'ensemble

Le frontend est une application React moderne avec:
- **Framework:** React 18+
- **Langage:** TypeScript
- **Build tool:** Vite
- **Styles:** TailwindCSS + shadcn/ui
- **Routing:** React Router
- **API Client:** Fetch API avec localStorage

**Port:** 5174  
**Déploiement:** Vite build → dist/

---

## Architecture

### Flux de données

```
User Interaction
      ↓
Component
      ↓
State Management (localStorage + React state)
      ↓
API Client (src/api/client.ts)
      ↓
Backend API (http://localhost:5000/api)
      ↓
Response
      ↓
Component Update
      ↓
UI Render
```

### Architecture des composants

```
App
├── Router
│   ├── Landing (public)
│   ├── Login (public)
│   ├── Signup (public)
│   ├── Dashboard (protected)
│   ├── AdminDashboard (protected, admin)
│   ├── AdminUsers (protected, admin)
│   └── NotFound
└── Navbar (global)
    ├── Navigation
    ├── Authentication (conditional)
    └── User Menu
```

---

## Technologies

| Technologie | Version | Usage |
|-------------|---------|-------|
| React | 18+ | UI Framework |
| TypeScript | 4+ | Type Safety |
| Vite | 4+ | Build Tool |
| TailwindCSS | 3+ | Styling |
| shadcn/ui | latest | UI Components |
| React Router | 6+ | Routing |
| Lucide React | latest | Icons |

### Dépendances principales

```json
{
  "@radix-ui/react-*": "UI primitives",
  "class-variance-authority": "Component styling",
  "clsx": "Conditional classnames",
  "tailwind-merge": "Merge tailwind classes",
  "lucide-react": "Icons library"
}
```

---

## Structure des fichiers

```
src/
├── app/
│   ├── App.tsx              # Main App component
│   └── routes.tsx           # React Router setup
│
├── components/
│   ├── CreateLinkModal.tsx  # Modal to create links
│   ├── LinkCard.tsx         # Link card component
│   ├── LinkStatsModal.tsx   # Link stats modal
│   ├── Navbar.tsx           # Navigation bar
│   ├── StatsCard.tsx        # Stats card component
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   └── ui/
│       ├── button.tsx       # shadcn/ui Button
│       ├── card.tsx         # shadcn/ui Card
│       ├── dialog.tsx       # shadcn/ui Dialog
│       ├── input.tsx        # shadcn/ui Input
│       ├── label.tsx        # shadcn/ui Label
│       ├── alert-dialog.tsx # shadcn/ui Alert Dialog
│       └── ... (40+ components)
│
├── pages/
│   ├── Landing.tsx          # Home page
│   ├── Login.tsx            # Login page
│   ├── Signup.tsx           # Signup page
│   ├── Dashboard.tsx        # User dashboard
│   ├── AdminDashboard.tsx   # Admin dashboard
│   ├── AdminUsers.tsx       # Admin users list
│   └── NotFound.tsx         # 404 page
│
├── api/
│   └── client.ts            # API client
│
├── styles/
│   ├── index.css            # Global styles
│   ├── fonts.css            # Font definitions
│   ├── tailwind.css         # TailwindCSS imports
│   └── theme.css            # Theme colors
│
├── main.tsx                 # Entry point
└── ... (autres fichiers)
```

---

## Composants

### Composants principaux

#### 1. Navbar

Fichier: `src/components/Navbar.tsx`

**Props:**
- `onLogout` - Callback logout
- `isAuthenticated` - User logged in?
- `username` - Current username

**Fonctionnalités:**
- Navigation links
- User menu
- Logout button
- Responsive design

```tsx
<Navbar 
  isAuthenticated={isLoggedIn}
  username={user?.username}
  onLogout={handleLogout}
/>
```

#### 2. CreateLinkModal

Fichier: `src/components/CreateLinkModal.tsx`

**Props:**
- `open` - Modal visibility
- `onClose` - Close handler
- `onSuccess` - Success callback

**Formulaire:**
- Short Code (text)
- Long URL (text)
- Title (text)

```tsx
<CreateLinkModal
  open={modalOpen}
  onClose={() => setModalOpen(false)}
  onSuccess={handleLinkCreated}
/>
```

#### 3. LinkCard

Fichier: `src/components/LinkCard.tsx`

**Props:**
- `link` - Link data object
- `onDelete` - Delete handler
- `onStats` - Stats handler

**Affichage:**
- Short code
- Long URL (truncated)
- Stats button
- Delete button

```tsx
<LinkCard
  link={link}
  onDelete={handleDelete}
  onStats={handleViewStats}
/>
```

#### 4. StatsCard

Fichier: `src/components/StatsCard.tsx`

**Props:**
- `title` - Stat title
- `value` - Stat value
- `icon` - Icon component

```tsx
<StatsCard
  title="Total Links"
  value={linkCount}
  icon={<LinkIcon />}
/>
```

### Composants UI (shadcn/ui)

Tous les composants UI sont importés de `src/components/ui/`:

```tsx
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Dialog } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
// ... etc
```

**Composants disponibles:** 40+ components (button, card, input, dialog, etc.)

---

## Pages

### 1. Landing.tsx

Page d'accueil publique.

**Fonctionnalités:**
- Hero section
- Features
- CTA buttons (Login/Signup)

**Route:** `/`

### 2. Signup.tsx

Page d'inscription.

**Formulaire:**
- Email
- Username
- Password
- Confirm Password

**Actions:**
- POST /api/auth/register
- Redirect to dashboard on success

**Route:** `/signup`

### 3. Login.tsx

Page de connexion.

**Formulaire:**
- Email
- Password

**Actions:**
- POST /api/auth/login
- Save token to localStorage
- Redirect to dashboard

**Route:** `/login`

### 4. Dashboard.tsx

Tableau de bord utilisateur.

**Fonctionnalités:**
- User profile info
- Create link button
- Links list
- Stats display

**Protégé:** ✅ (require auth)

**Route:** `/dashboard`

**Composants:**
- Navbar
- StatsCard (multiple)
- CreateLinkModal
- LinkCard (list)

### 5. AdminDashboard.tsx

Tableau de bord administrateur.

**Fonctionnalités:**
- System stats
- Activité récente issue du backend
- Top utilisateurs calculé depuis les clics réels
- Quick actions
- Admin navigation

**Protégé:** ✅ (require admin role)

**Route:** `/admin`

### 6. AdminUsers.tsx

Gestion des utilisateurs.

**Fonctionnalités:**
- Users list with pagination
- Search
- Edit user
- Delete user
- Role management

**Protégé:** ✅ (require admin role)

**Route:** `/admin/users`

### 7. NotFound.tsx

Page 404.

**Affichage:**
- Error message
- Home link

**Route:** `*` (catch-all)

---

## Gestion de l'état

### localStorage

Token JWT stocké:
```javascript
localStorage.getItem('authToken')     // Récupérer
localStorage.setItem('authToken', token)  // Stocker
localStorage.removeItem('authToken')  // Supprimer
localStorage.clear()                  // Vider tout
```

### React State

Exemple dans Dashboard.tsx:

```tsx
const [links, setLinks] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  fetchLinks();
}, []);

const fetchLinks = async () => {
  try {
    setLoading(true);
    const data = await apiClient.getUserLinks();
    setLinks(data.links);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
```

### Contexte (optionnel)

Pour un état global, créer un contexte:

```tsx
// src/context/AuthContext.tsx
import { createContext, useState } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('authToken'));

  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('authToken', authToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('authToken');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
```

---

## Routing

Le projet utilise React Router pour gérer les pages.

- `Landing` - page d’accueil
- `Login` - page de connexion
- `Signup` - page d’inscription
- `Dashboard` - tableau de bord utilisateur protégé
- `AdminDashboard` - tableau de bord admin protégé
- `AdminUsers` - gestion des utilisateurs protégée
- `NotFound` - page 404

### Routes protégées

La protection des routes est gérée par le composant `ProtectedRoute` situé dans `src/app/components/ProtectedRoute.tsx`.

- `/dashboard` : accessible uniquement aux utilisateurs connectés
- `/admin` et `/admin/users` : accessibles uniquement aux utilisateurs ayant le rôle `admin`

Le contexte d’authentification est fourni par `src/contexts/AuthContext.tsx`.
Il expose le hook `useAuthContext()` pour accéder à l’état utilisateur et aux fonctions `login`, `register` et `logout`.

### Hooks d’authentification et de données

- `src/hooks/useAuth.ts` : gère l’authentification et l’état de connexion
- `src/hooks/useUser.ts` : récupère et met à jour le profil utilisateur
- `src/hooks/useLinks.ts` : gère les liens courts et les opérations CRUD
- `src/hooks/useAdmin.ts` : gère les opérations admin et la récupération des utilisateurs

---

## Styles

### TailwindCSS

Classes utilitaires pour le styling:

```tsx
<div className="flex flex-col gap-4 p-4 rounded-lg bg-white shadow-md">
  <h1 className="text-2xl font-bold text-gray-900">Title</h1>
  <p className="text-gray-600">Description</p>
</div>
```

### Thème personnalisé

Fichier: `src/styles/theme.css`

```css
:root {
  --primary: #1f2937;
  --secondary: #3b82f6;
  --accent: #10b981;
  --background: #f9fafb;
  --foreground: #111827;
}
```

### shadcn/ui Classes

Combining TailwindCSS with shadcn/ui:

```tsx
import { cn } from "@/lib/utils"

export const CustomButton = ({ className, ...props }) => (
  <button
    className={cn(
      "px-4 py-2 rounded-lg bg-blue-500 text-white",
      className
    )}
    {...props}
  />
);
```

---

## API Client

Fichier: `src/api/client.ts`

### Initialisation

```typescript
class ApiClient {
  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  async request(endpoint: string, options = {}) {
    const token = localStorage.getItem('authToken');
    
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${this.baseURL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) throw new Error('API Error');
    return response.json();
  }
}
```

### Utilisation

```tsx
import { apiClient } from '@/api/client';

// Login
const data = await apiClient.login({
  email: 'user@example.com',
  password: 'password123'
});

// Get profile
const user = await apiClient.getUserProfile();

// Create link
const link = await apiClient.createLink({
  shortCode: 'abc',
  longUrl: 'https://...',
  title: 'My Link'
});
```

---

## Routing

Fichier: `src/app/routes.tsx`

```typescript
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
    // Component: ProtectedRoute, // Para proteger
  },
  {
    path: "/admin",
    Component: AdminDashboard,
  },
  {
    path: "/admin/users",
    Component: AdminUsers,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
```

### Protected Routes

Créer un composant ProtectedRoute:

```tsx
function ProtectedRoute({ Component, requiredRole }) {
  const token = localStorage.getItem('authToken');
  
  if (!token) {
    return <Navigate to="/login" />;
  }

  // Optionally check role for admin routes
  if (requiredRole === 'admin') {
    // Check user role...
  }

  return <Component />;
}

// Utilisation dans routes.tsx
{
  path: "/dashboard",
  Component: ProtectedRoute,
  loader: () => ({
    Component: Dashboard,
    requiredRole: 'user'
  })
}
```

---

## Configuration Vite

Fichier: `vite.config.ts`

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5174,
    open: true,
  },
})
```

---

## Commandes

```bash
# Développement
npm run dev           # Démarrer dev server

# Production
npm run build         # Build pour production
npm run preview       # Prévisualiser build

# Utilitaires
npm run lint          # Linter le code
```

---

## Bonnes pratiques

✅ **À faire:**
- Utiliser les composants shadcn/ui
- Stocker tokens dans localStorage (développement)
- Gérer les erreurs de l'API
- Afficher les loading states
- Valider les formulaires
- Utiliser TypeScript pour la type safety

❌ **À éviter:**
- Stocker les mots de passe
- Oublier la gestion d'erreur
- Ignorer les états loading
- Requêtes à chaque render (useEffect)
- Variables d'environnement en dur
- Oublier les protections de route

---

Pour plus de détails, voir les fichiers source!
