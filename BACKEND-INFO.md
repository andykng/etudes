# 🔌 Informations de connexion Backend

## URL du backend Railway
```
https://parcours-congo-production.up.railway.app
```

## Endpoints API disponibles

### Base URL
```
https://parcours-congo-production.up.railway.app/api
```

### Documentation interactive (Swagger)
```
https://parcours-congo-production.up.railway.app/docs
```

## Variable d'environnement pour le frontend

Créez un fichier `.env` dans `parcours-congo-frontend/` :

```env
VITE_API_URL=https://parcours-congo-production.up.railway.app/api
```

## Configuration CORS requise sur Railway

Dans les variables d'environnement de votre backend Railway, ajoutez/modifiez :

```env
CORS_ORIGINS=https://votre-site.netlify.app,http://localhost:5173
FRONTEND_URL=https://votre-site.netlify.app
```

⚠️ **Important :** Remplacez `votre-site.netlify.app` par votre URL Netlify réelle une fois le frontend déployé.

## Tester la connexion

### Méthode 1 : Via le navigateur
Ouvrez : https://parcours-congo-production.up.railway.app/docs

### Méthode 2 : Via curl
```bash
curl https://parcours-congo-production.up.railway.app/api/health
```

Réponse attendue :
```json
{
  "status": "healthy",
  "service": "parcourscongo-api"
}
```

## Endpoints principaux

| Endpoint | Méthode | Description |
|----------|---------|-------------|
| `/api/auth/register` | POST | Inscription |
| `/api/auth/login` | POST | Connexion |
| `/api/auth/verify-email` | POST | Vérifier l'email |
| `/api/auth/me` | GET | Profil utilisateur |
| `/api/formations` | GET | Liste des BTS |
| `/api/calendrier` | GET | Calendrier Parcoursup |
| `/api/budget` | GET | Budget prévisionnel |
| `/api/suivi` | GET | Checklist utilisateur |
| `/api/admin/users` | GET | Liste utilisateurs (admin) |
| `/api/admin/stats` | GET | Statistiques (admin) |

## Authentification

Le frontend envoie automatiquement le token JWT dans le header :
```
Authorization: Bearer <TOKEN>
```

Le token est stocké dans `localStorage` après connexion réussie.

## Notes importantes

1. **HTTPS obligatoire** : L'API est accessible uniquement en HTTPS
2. **CORS** : Configure correctement CORS_ORIGINS pour éviter les erreurs
3. **Emails** : Vérifiez que RESEND_API_KEY est bien configuré dans Railway
4. **Base de données** : MongoDB Atlas doit être accessible
5. **OTP Admin** : Les admins reçoivent un code OTP par email

---

✅ Le backend est déjà déployé sur Railway
✅ Il suffit de déployer le frontend sur Netlify
✅ Puis configurer CORS pour connecter les deux
