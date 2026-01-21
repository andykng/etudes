# Script de démarrage ParcoursCongo Frontend
# Ce script vérifie et démarre l'application

Write-Host "🇨🇬 ParcoursCongo Frontend - Démarrage" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier si on est dans le bon dossier
if (!(Test-Path "package.json")) {
    Write-Host "❌ Erreur : Ce script doit être exécuté depuis le dossier parcours-congo-frontend" -ForegroundColor Red
    Write-Host "Naviguez vers le dossier : cd parcours-congo-frontend" -ForegroundColor Yellow
    pause
    exit 1
}

# Vérifier node_modules
if (!(Test-Path "node_modules")) {
    Write-Host "📦 Installation des dépendances..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Erreur lors de l'installation" -ForegroundColor Red
        pause
        exit 1
    }
    Write-Host "✅ Dépendances installées" -ForegroundColor Green
}

# Vérifier le fichier .env
if (!(Test-Path ".env")) {
    Write-Host "⚠️  Fichier .env manquant !" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Création du fichier .env..." -ForegroundColor Cyan
    
    $envContent = "VITE_API_URL=https://parcours-congo-production.up.railway.app/api"
    
    # Note: On ne peut pas créer le fichier .env via PowerShell pour des raisons de sécurité
    # On demande à l'utilisateur de le créer manuellement
    
    Write-Host ""
    Write-Host "⚠️  IMPORTANT : Créez un fichier .env avec ce contenu :" -ForegroundColor Red
    Write-Host ""
    Write-Host "VITE_API_URL=https://parcours-congo-production.up.railway.app/api" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Appuyez sur une touche après avoir créé le fichier .env..." -ForegroundColor Cyan
    pause
    
    if (!(Test-Path ".env")) {
        Write-Host "❌ Le fichier .env n'a pas été créé. Abandon." -ForegroundColor Red
        pause
        exit 1
    }
}

Write-Host ""
Write-Host "✅ Tout est prêt !" -ForegroundColor Green
Write-Host ""
Write-Host "🚀 Démarrage du serveur de développement..." -ForegroundColor Cyan
Write-Host ""
Write-Host "L'application sera accessible sur :" -ForegroundColor White
Write-Host "👉 http://localhost:5173" -ForegroundColor Green
Write-Host ""
Write-Host "Appuyez sur Ctrl+C pour arrêter le serveur" -ForegroundColor Gray
Write-Host ""

# Démarrer le serveur
npm run dev
