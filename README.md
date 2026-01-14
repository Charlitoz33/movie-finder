# 🎬 Movie Finder

Application web React permettant de rechercher des films et de gérer sa watchlist personnalisée.

## 📋 Thème choisi

**Movie Finder** - Explorateur de films avec gestion de watchlist

## 🔌 API utilisée

**OMDb API** (Open Movie Database)
- Documentation : [http://www.omdbapi.com/](http://www.omdbapi.com/)
- Fournit des informations détaillées sur des milliers de films (synopsis, acteurs, notes, affiches...)

## 🚀 Comment lancer le projet

### Prérequis
- Node.js installé (v14 ou supérieur)
- npm installé

### Installation

1. Cloner le repository
```bash
git clone [URL_DE_TON_REPO]
cd movie-finder
```

2. Installer les dépendances
```bash
npm install
```

3. Lancer le serveur de développement
```bash
npm run dev
```

4. Ouvrir dans le navigateur
```
http://localhost:5173
```

## ✨ Fonctionnalités

### Page Home (Liste)
- 🔍 Barre de recherche dynamique pour trouver des films
- 📜 Affichage de la liste des résultats de recherche
- 🎯 Recherche par défaut au chargement (Batman)
- ⚠️ Gestion des erreurs et états de chargement

### Page Détail
- 📊 Informations complètes du film (synopsis, acteurs, réalisateur, notes...)
- ⭐ Affichage de la note IMDb
- ➕ Bouton pour ajouter/retirer de la watchlist
- 🏆 Affichage des récompenses si disponibles
- 🔙 Bouton retour vers la page précédente

### Page Watchlist
- 📋 Liste personnalisée des films sauvegardés
- 🔢 Compteur du nombre de films
- 🗑️ Suppression individuelle ou totale
- 💾 Sauvegarde locale (localStorage)
- 🎯 Accès rapide aux détails de chaque film

### Page À propos (Bonus)
- 📖 Informations sur le projet
- 🛠️ Technologies utilisées
- 📚 Documentation de l'API

## 🛠️ Technologies utilisées

- **React 18** - Framework JavaScript
- **React Router DOM** - Navigation multi-pages
- **Vite** - Build tool et serveur de développement
- **OMDb API** - Source de données
- **LocalStorage** - Persistance des données
- **CSS3** - Styling personnalisé

## 📁 Structure du projet

```
movie-finder/
├── src/
│   ├── components/          # Composants réutilisables
│   │   ├── MovieCard.jsx
│   │   ├── SearchBar.jsx
│   │   └── Navbar.jsx
│   ├── pages/              # Pages de l'application
│   │   ├── Home.jsx
│   │   ├── Detail.jsx
│   │   ├── Watchlist.jsx
│   │   └── About.jsx
│   ├── services/           # Services API
│   │   └── api.js
│   ├── App.jsx            # Routing principal
│   └── main.jsx           # Point d'entrée
├── package.json
└── README.md
```

## 🎯 Respect des contraintes du projet

✅ React uniquement  
✅ 4 pages (Home, Detail, Watchlist, About)  
✅ React Router pour la navigation  
✅ Appels API distants (OMDb)  
✅ Éléments dynamiques sur chaque page (recherche, favoris, compteur)  
✅ Code lisible et structuré  
✅ useState et useEffect utilisés  
✅ Composants avec props  
✅ Gestion d'erreur API  
✅ README complet

## 👨‍💻 Auteur

Projet réalisé dans le cadre du cours Framework JS - React