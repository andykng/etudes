# ParcoursCongo Frontend

Application web pour accompagner les étudiants du Congo-Brazzaville dans leur candidature en BTS en France.

## 🚀 Technologies

- **React** 18 + **TypeScript**
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Styling moderne
- **React Router** - Navigation
- **Axios** - HTTP client
- **date-fns** - Manipulation de dates

## 📋 Fonctionnalités

### Pour les étudiants
- ✅ Inscription et authentification avec vérification email
- ✅ Tableau de bord personnalisé avec progression
- ✅ Checklist interactive des démarches Parcoursup & Campus France
- ✅ Catalogue des formations BTS avec filtres
- ✅ Calendrier avec rappels automatiques (J-7 et J-1)
- ✅ Calculateur de budget détaillé
- ✅ Formulaire de contact
- ✅ Suivi du statut du dossier

### Pour les administrateurs
- ✅ Connexion sécurisée avec OTP (2FA)
- ✅ Dashboard avec statistiques
- ✅ Gestion des utilisateurs
- ✅ Modification des statuts de dossiers
- ✅ Envoi manuel de rappels email
- ✅ Vue détaillée de la progression de chaque étudiant

## 🛠️ Installation locale

1. **Cloner le projet**
```bash
cd parcours-congo-frontend
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**

Créez un fichier `.env` à la racine :
```env
VITE_API_URL=https://parcours-congo-production.up.railway.app/api
```

4. **Lancer le serveur de développement**
```bash
npm run dev
```

L'application sera disponible sur `http://localhost:5173`

## 📦 Build pour la production

```bash
npm run build
```

Les fichiers optimisés seront dans le dossier `dist/`

## 🌐 Déploiement sur Netlify

### Méthode 1 : Via l'interface Netlify

1. Connectez-vous sur [netlify.com](https://netlify.com)
2. Cliquez sur "Add new site" > "Import an existing project"
3. Connectez votre dépôt Git
4. Configuration :
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Environment variables:**
     - `VITE_API_URL` = `https://parcours-congo-production.up.railway.app/api`
5. Cliquez sur "Deploy site"

### Méthode 2 : Via Netlify CLI

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Se connecter
netlify login

# Déployer
netlify deploy --prod
```

## 🔐 Variables d'environnement requises

| Variable | Description | Exemple |
|----------|-------------|---------|
| `VITE_API_URL` | URL de votre backend Railway | `https://parcours-congo-production.up.railway.app/api` |

⚠️ **Important :** Les variables d'environnement dans Vite doivent commencer par `VITE_` pour être exposées au client.

## 🎨 Structure du projet

```
src/
├── components/         # Composants réutilisables
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── PrivateRoute.tsx
├── contexts/          # Contextes React (AuthContext)
├── pages/             # Pages de l'application
│   ├── HomePage.tsx
│   ├── RegisterPage.tsx
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── FormationsPage.tsx
│   ├── CalendrierPage.tsx
│   ├── BudgetPage.tsx
│   ├── ContactPage.tsx
│   └── AdminPage.tsx
├── services/          # Services API
│   ├── api.ts
│   ├── authService.ts
│   ├── dataService.ts
│   └── adminService.ts
├── types/             # Types TypeScript
├── App.tsx            # Composant principal
└── main.tsx           # Point d'entrée
```

## 🔗 Liens utiles

- **Backend Railway:** https://parcours-congo-production.up.railway.app
- **Documentation API:** https://parcours-congo-production.up.railway.app/docs
- **Parcoursup:** https://www.parcoursup.gouv.fr
- **Campus France Congo:** https://www.congobrazzaville.campusfrance.org

## 👥 Support

Pour toute question ou assistance, contactez : contact@webspros.com

## 📄 Licence

© 2025 ParcoursCongo - Conçu par WebSpros pour les étudiants du Congo-Brazzaville
