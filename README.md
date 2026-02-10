# 📝 TaskFlow - Gestionnaire de Tâches

Application moderne de gestion de tâches (Todo List) développée avec **NestJS**, **TypeORM**, **React**, **TypeScript** et **Material-UI**.

## 🎯 Fonctionnalités

- ✅ **Ajouter** une tâche (titre, description, date)
- 📋 **Afficher** toutes les tâches
- ✏️ **Modifier** une tâche existante
- 🗑️ **Supprimer** une tâche
- 🎨 **Interface moderne** avec Material-UI
- 📱 **Responsive Design** (Mobile, Tablette, Desktop)
- 🔔 **Notifications** en temps réel
- 📊 **Statistiques** (total, aujourd'hui)

---

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** : Version 18.x ou supérieure ([Télécharger](https://nodejs.org/))
- **npm** : Version 9.x ou supérieure (inclus avec Node.js)

### Vérifier les versions

```bash
node --version    
npm --version     
```

---

## 🚀 Installation et Démarrage

### 🔧 Étape 1 : Installer le Backend

```bash
# Aller dans le dossier backend
cd backend

# Installer les dépendances
npm install


# La base de données SQLite sera créée automatiquement au démarrage
```

### 🎨 Étape 2 : Installer le Frontend

```bash
# Aller dans le dossier frontend (depuis la racine)
cd ../frontend

# Installer les dépendances
npm install


### ▶️ Étape 3 : Démarrer l'Application

**Démarrage Manuel (2 terminaux)**

Terminal 1 - Backend :
```bash
cd backend
npm run start:dev
```

Terminal 2 - Frontend :
```bash
cd frontend
npm run dev
```


### ✅ Étape 4 : Accéder à l'Application

- **Frontend** : http://localhost:5173
- **Backend API** : http://localhost:3000

L'application est maintenant fonctionnelle ! 🎉

---

## 📁 Structure du Projet

```
taskflow/
│
├── backend/                    # Backend NestJS
│   ├── src/
│   │   ├── modules/
│   │   │   └── tasks/         # Module Tasks
│   │   │       ├── dto/       # Data Transfer Objects
│   │   │       ├── entities/  # Entités TypeORM
│   │   │       ├── tasks.controller.ts
│   │   │       ├── tasks.service.ts
│   │   │       └── tasks.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── frontend/                   # Frontend React
│   ├── src/
│   │   ├── components/        # Composants React
│   │   │   ├── TaskCard.tsx
│   │   │   └── TaskDialog.tsx
│   │   ├── services/          # Services API
│   │   │   └── api.ts
│   │   ├── types/             # Types TypeScript
│   │   │   └── task.types.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── theme.ts
│   │   └── index.css
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
└── README.md                   # Ce fichier
```

---

## 🛠️ Technologies Utilisées

### Backend
- **NestJS** (v10) - Framework Node.js progressif
- **TypeORM** (v0.3) - ORM pour TypeScript
- **SQLite** (v5) - Base de données légère
- **class-validator** - Validation des données
- **class-transformer** - Transformation des données

### Frontend
- **React** (v18) - Bibliothèque UI
- **TypeScript** (v5) - Typage statique
- **Material-UI** (v5) - Composants UI
- **Vite** (v5) - Build tool ultra-rapide
- **Axios** - Client HTTP
- **date-fns** - Manipulation des dates

---

## 📡 API Endpoints

### Base URL
```
http://localhost:3001
```

### Endpoints Disponibles

| Méthode | Endpoint | Description | Body |
|---------|----------|-------------|------|
| GET | `/tasks` | Récupérer toutes les tâches | - |
| GET | `/tasks/:id` | Récupérer une tâche | - |
| POST | `/tasks` | Créer une tâche | `{title, description, date}` |
| PATCH | `/tasks/:id` | Modifier une tâche | `{title?, description?, date?}` |
| DELETE | `/tasks/:id` | Supprimer une tâche | - |

### Exemples avec cURL

**Créer une tâche :**
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Faire les courses",
    "description": "Acheter du pain et du lait",
    "date": "2024-12-31"
  }'
```

**Récupérer toutes les tâches :**
```bash
curl http://localhost:3000/tasks
```

**Modifier une tâche :**
```bash
curl -X PATCH http://localhost:3000/tasks/[ID] \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Faire les courses (urgent)"
  }'
```

**Supprimer une tâche :**
```bash
curl -X DELETE http://localhost:3000/tasks/[ID]
```

---

## 🔧 Configuration

### Backend - Variables d'Environnement

Fichier : `backend/.env`

```env
# Environment
NODE_ENV=development

# Base de données SQLite
DB_PATH=database.sqlite

# Port du serveur
PORT=3001

# URL du frontend (pour CORS)
FRONTEND_URL=http://localhost:5173
```

### Frontend - Variables d'Environnement

Fichier : `frontend/.env`

```env
# URL de l'API backend
VITE_API_URL=http://localhost:3001
```

---

## 🏗️ Build pour la Production

### Backend

```bash
cd backend

# Build
npm run build

# Démarrer en production
npm run start:prod
```

Les fichiers buildés se trouvent dans `backend/dist/`

### Frontend

```bash
cd frontend

# Build
npm run build

# Prévisualiser le build
npm run preview
```

Les fichiers buildés se trouvent dans `frontend/dist/`

---

## 📊 Base de Données

### SQLite

L'application utilise **SQLite** - une base de données légère qui ne nécessite aucune installation.

**Fichier** : `backend/database.sqlite`

**Avantages** :
- ✅ Aucune configuration requise
- ✅ Fichier unique portable
- ✅ Parfait pour le développement
- ✅ Créé automatiquement au démarrage


### Réinitialiser la Base de Données

```bash
cd backend

# Supprimer le fichier
rm database.sqlite

# Redémarrer le backend (la DB sera recréée)
npm run start:dev
```

---

## 📝 Scripts Disponibles

### Backend

```bash
npm run start        # Démarrer en production
npm run start:dev    # Démarrer en mode développement (watch)
npm run start:debug  # Démarrer en mode debug
npm run build        # Build pour la production
npm run test         # Lancer les tests
npm run lint         # Linter le code
```

### Frontend

```bash
npm run dev          # Démarrer le serveur de développement
npm run build        # Build pour la production
npm run preview      # Prévisualiser le build
npm run lint         # Linter le code
```

---

