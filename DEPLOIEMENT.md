# Guide de Déploiement - Portfolio Gerson

## 🌐 Domaine cible
**gerson.devgroup.ga**

## 📋 Prérequis
- Serveur avec accès SSH
- Nginx installé
- Node.js installé (v18 ou supérieur)
- Accès au DNS pour devgroup.ga

---

## 🚀 Option 1: Déploiement avec Nginx (Recommandé)

### Étape 1: Configuration DNS
Ajoutez un enregistrement DNS de type A ou CNAME:
```
Type: A
Nom: gerson
Valeur: [IP de votre serveur]
TTL: 3600
```

Ou avec CNAME:
```
Type: CNAME
Nom: gerson
Valeur: devgroup.ga
TTL: 3600
```

### Étape 2: Installation du projet sur le serveur
```bash
# Copier le projet sur le serveur
scp -r /home/coder/Gerson user@serveur:/var/www/

# Se connecter au serveur
ssh user@serveur

# Aller dans le dossier
cd /var/www/Gerson

# Installer les dépendances
npm install

# Builder le projet
npm run build
```

### Étape 3: Configuration Nginx
```bash
# Copier la configuration Nginx
sudo cp nginx-gerson.conf /etc/nginx/sites-available/gerson

# Créer un lien symbolique
sudo ln -s /etc/nginx/sites-available/gerson /etc/nginx/sites-enabled/

# Tester la configuration
sudo nginx -t

# Redémarrer Nginx
sudo systemctl restart nginx
```

### Étape 4: Lancer le portfolio
```bash
# Option A: Mode développement (pour test)
npm run dev

# Option B: Mode production avec PM2 (recommandé)
npm install -g pm2
pm2 start npm --name "gerson-portfolio" -- run dev
pm2 save
pm2 startup
```

---

## 🔒 Ajouter SSL/HTTPS avec Let's Encrypt

```bash
# Installer Certbot
sudo apt install certbot python3-certbot-nginx

# Obtenir un certificat SSL
sudo certbot --nginx -d gerson.devgroup.ga

# Le renouvellement automatique est configuré par défaut
```

---

## 📦 Option 2: Déploiement Statique

Si vous préférez servir les fichiers statiques directement:

### Build et déploiement
```bash
# Builder le projet
npm run build

# Le dossier dist/ contient les fichiers statiques
# Copier vers le serveur
scp -r dist/* user@serveur:/var/www/gerson/
```

### Configuration Nginx pour fichiers statiques
```nginx
server {
    listen 80;
    server_name gerson.devgroup.ga;

    root /var/www/gerson;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## 🐳 Option 3: Déploiement avec Docker

Créez un `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 9000

CMD ["npm", "run", "preview"]
```

Puis:
```bash
docker build -t gerson-portfolio .
docker run -d -p 9000:9000 gerson-portfolio
```

---

## 🔧 Commandes utiles

```bash
# Démarrer le serveur
./start-portfolio.sh

# Builder pour production
npm run build

# Prévisualiser le build
npm run preview

# Vérifier les logs (avec PM2)
pm2 logs gerson-portfolio

# Redémarrer (avec PM2)
pm2 restart gerson-portfolio
```

---

## 📝 Notes importantes

1. **Port 9000**: Le portfolio tourne sur le port 9000 par défaut
2. **Nginx**: Fait le proxy du port 9000 vers le domaine public
3. **Firewall**: Assurez-vous que les ports 80 et 443 sont ouverts
4. **DNS**: La propagation DNS peut prendre jusqu'à 48h

---

## 🆘 Dépannage

### Le site n'est pas accessible
```bash
# Vérifier que le serveur tourne
curl http://localhost:9000

# Vérifier Nginx
sudo nginx -t
sudo systemctl status nginx

# Vérifier les logs Nginx
sudo tail -f /var/log/nginx/error.log
```

### DNS ne résout pas
```bash
# Tester la résolution DNS
nslookup gerson.devgroup.ga
dig gerson.devgroup.ga
```

---

## 📞 Contact
Pour toute question concernant le déploiement, contactez l'administrateur système de DevGroup.
