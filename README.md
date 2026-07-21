# Portfolio Gerson 🚀

Portfolio personnel moderne et responsive développé avec React, TypeScript et Tailwind CSS.

## 🌐 Accès en ligne
**URL**: [https://gerson.devgroup.ga](https://gerson.devgroup.ga)

## ✨ Fonctionnalités

- **Design Moderne**: Interface élégante et professionnelle
- **Responsive**: S'adapte à tous les écrans (mobile, tablette, desktop)
- **Dark Mode**: Support natif du mode sombre
- **Navigation Fluide**: Scroll smooth entre les sections
- **Animations**: Transitions et effets visuels avec Tailwind CSS
- **Performance**: Build optimisé avec Vite

## 📋 Sections

1. **Accueil (Hero)**: Présentation avec photo et CTA
2. **À propos**: Description professionnelle et valeurs
3. **Compétences**: Technologies maîtrisées avec barres de progression
4. **Projets**: Showcase de projets avec images et descriptions
5. **Contact**: Formulaire de contact et informations

## 🛠️ Technologies

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS 3
- **Build Tool**: Vite 7
- **Déploiement**: Nginx + PM2

## 🚀 Installation locale

```bash
# Cloner le projet
cd /home/coder/Gerson

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Le site est accessible sur http://localhost:9000
```

## 📦 Build de production

```bash
# Créer le build
npm run build

# Prévisualiser le build
npm run preview
```

## 🌍 Déploiement

Consultez le fichier [DEPLOIEMENT.md](./DEPLOIEMENT.md) pour les instructions complètes de déploiement sur **gerson.devgroup.ga**.

### Démarrage rapide avec le script

```bash
# Rendre le script exécutable
chmod +x start-portfolio.sh

# Lancer le portfolio
./start-portfolio.sh
```

### Avec PM2 (Production)

```bash
# Installer PM2 globalement
npm install -g pm2

# Démarrer avec PM2
pm2 start ecosystem.config.js

# Sauvegarder la configuration
pm2 save

# Activer le démarrage automatique
pm2 startup
```

## 📁 Structure du projet

```
Gerson/
├── src/
│   ├── components/         # Composants React
│   │   ├── Header.tsx     # Navigation
│   │   ├── Hero.tsx       # Section d'accueil
│   │   ├── About.tsx      # À propos
│   │   ├── Skills.tsx     # Compétences
│   │   ├── Projects.tsx   # Projets
│   │   └── Contact.tsx    # Contact
│   ├── App.tsx            # Composant principal
│   ├── main.tsx           # Point d'entrée
│   └── index.css          # Styles Tailwind
├── public/                # Fichiers statiques
├── dist/                  # Build de production
├── vite.config.ts         # Configuration Vite
├── tailwind.config.js     # Configuration Tailwind
├── ecosystem.config.js    # Configuration PM2
├── nginx-gerson.conf      # Configuration Nginx
├── start-portfolio.sh     # Script de démarrage
├── DEPLOIEMENT.md         # Guide de déploiement
└── README.md              # Ce fichier
```

## 🎨 Personnalisation

### Modifier les informations personnelles

Les composants sont modulaires et faciles à personnaliser:

- **Nom et titre**: Modifier dans `src/components/Hero.tsx`
- **Bio et présentation**: Modifier dans `src/components/About.tsx`
- **Compétences**: Modifier les tableaux dans `src/components/Skills.tsx`
- **Projets**: Modifier les données dans `src/components/Projects.tsx`
- **Contact**: Modifier dans `src/components/Contact.tsx`

### Changer les couleurs

Les couleurs principales sont définies dans Tailwind. Pour changer le thème bleu:
- Rechercher `blue-` dans les fichiers et remplacer par une autre couleur (ex: `purple-`, `green-`)

### Ajouter des sections

1. Créer un nouveau composant dans `src/components/`
2. L'importer dans `src/App.tsx`
3. Ajouter un lien dans `src/components/Header.tsx`

## 📝 Scripts disponibles

```bash
npm run dev       # Démarrer le serveur de développement
npm run build     # Créer le build de production
npm run preview   # Prévisualiser le build
npm run lint      # Vérifier le code avec ESLint
```

## 🔧 Configuration

### Port de développement
Le serveur tourne par défaut sur le port **9000**. Pour changer:
- Modifier `server.port` dans `vite.config.ts`

### Domaine autorisé
Le projet est configuré pour accepter les requêtes de:
- `gerson.devgroup.ga`
- `*.devgroup.ga`

## 📊 Performance

- **Build Size**: ~237 KB (gzippé: ~70 KB)
- **Temps de build**: ~2-3 secondes
- **Lighthouse Score**: 90+

## 🐛 Dépannage

### Le port 9000 est déjà utilisé
```bash
# Trouver le processus
lsof -i :9000

# Tuer le processus
kill -9 <PID>
```

### Problèmes de build
```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📞 Support

Pour toute question ou problème:
- Email: gerson.sacama@devgroup.ga
- GitHub: [github.com/gerson](https://github.com)

## 📄 Licence

© 2026 Gerson. Tous droits réservés.

---

**Développé avec ❤️ par Gerson**
