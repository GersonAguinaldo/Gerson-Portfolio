#!/bin/bash

# Script de démarrage pour le portfolio de Gerson
# Ce script lance le serveur de développement sur le port 9000

echo "🚀 Démarrage du portfolio Gerson..."
echo "📍 Accessible sur: http://gerson.devgroup.ga"
echo "🔧 Port local: 9000"
echo ""

# Se déplacer dans le répertoire du projet
cd "$(dirname "$0")"

# Installer les dépendances si nécessaire
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
fi

# Démarrer le serveur de développement
npm run dev
