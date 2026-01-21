# 🚀 Guide de déploiement ParcoursCongo

## ⚙️ Configuration requise avant le déploiement

### 1. Créer le fichier .env

Dans le dossier `parcours-congo-frontend`, créez un fichier `.env` avec :

```env
VITE_API_URL=https://parcours-congo-production.up.railway.app/api
```

⚠️ **Important :** Ne commitez JAMAIS ce fichier dans Git !

## 🌐 Déploiement sur Netlify

### Option A : Interface web Netlify (Recommandé)

1. **Préparer le code**
   ```bash
   cd parcours-congo-frontend
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push vers GitHub/GitLab**
   - Créez un nouveau repository sur GitHub
   - Push votre code :
   ```bash
   git remote add origin <VOTRE_REPO_URL>
   git push -u origin main
   ```

3. **Déployer sur Netlify**
   - Allez sur [app.netlify.com](https://app.netlify.com)
   - Cliquez "Add new site" → "Import an existing project"
   - Sélectionnez votre repository GitHub
   - **Configuration :**
     - Build command: `npm run build`
     - Publish directory: `dist`
     - Node version: `18`
   
4. **Ajouter les variables d'environnement**
   - Dans le dashboard Netlify, allez dans "Site settings" → "Environment variables"
   - Ajoutez :
     - Clé: `VITE_API_URL`
     - Valeur: `https://parcours-congo-production.up.railway.app/api`

5. **Déployer**
   - Cliquez "Deploy site"
   - Attendez la fin du build (2-3 minutes)
   - Votre site est en ligne ! 🎉

### Option B : Netlify CLI

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Se connecter
netlify login

# Déployer depuis le dossier parcours-congo-frontend
cd parcours-congo-frontend
netlify deploy --prod

# Suivre les instructions :
# - Build command: npm run build
# - Publish directory: dist
```

Puis ajoutez la variable d'environnement dans l'interface Netlify.

## ✅ Vérifications post-déploiement

1. **Tester l'authentification**
   - Créer un compte
   - Vérifier l'email (check les logs Railway pour le lien)
   - Se connecter

2. **Tester les fonctionnalités**
   - Navigation entre les pages
   - Voir les formations
   - Consulter le calendrier
   - Calculer le budget

3. **Tester l'admin**
   - Se connecter avec un email admin
   - Vérifier la réception de l'OTP
   - Accéder au dashboard admin

## 🐛 Problèmes courants

### "Network Error" ou "Failed to fetch"

**Cause :** Problème CORS ou backend inaccessible

**Solution :**
1. Vérifiez que votre backend Railway est bien déployé
2. Vérifiez la variable `CORS_ORIGINS` dans Railway :
   ```
   CORS_ORIGINS=https://votre-site.netlify.app,http://localhost:5173
   ```
3. Redéployez le backend après modification

### "404 Not Found" sur le refresh

**Cause :** Netlify ne redirige pas vers index.html

**Solution :** Le fichier `netlify.toml` est déjà configuré ✅

### Variables d'environnement non reconnues

**Cause :** Variables non préfixées par `VITE_`

**Solution :** Toutes les variables doivent commencer par `VITE_` dans Vite

## 📝 Checklist finale

- [ ] Backend Railway déployé et fonctionnel
- [ ] CORS configuré avec l'URL Netlify
- [ ] Frontend Netlify déployé
- [ ] Variable `VITE_API_URL` configurée dans Netlify
- [ ] Email RESEND configuré dans Railway
- [ ] Test de bout en bout réussi
- [ ] Compte admin créé et testé

## 🔗 URLs importantes

- **Backend API :** https://parcours-congo-production.up.railway.app
- **API Docs :** https://parcours-congo-production.up.railway.app/docs
- **Frontend Netlify :** https://[VOTRE-SITE].netlify.app

## 🆘 Support

En cas de problème, vérifiez :
1. Les logs Railway (backend)
2. Les logs de build Netlify (frontend)
3. La console navigateur (F12) pour les erreurs JS

---

**Créé par WebSpros pour ParcoursCongo** 🇨🇬 ➡️ 🇫🇷
