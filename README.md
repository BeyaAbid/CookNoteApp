# CookNote — Application mobile de recettes culinaires

## 1. Informations générales

- Réalisé par : Beya Abid
- Établissement : Institut International de Technologie (IIT)
- Année universitaire : 2026-2027
- Type de projet : Projet individuel
- Framework : React Native CLI
- Langage : TypeScript
- Plateforme testée : Android
- Version : CookNote V2 + Bonus X2

## 2. Présentation du projet

CookNote est une application mobile permettant de découvrir, créer,
organiser et enregistrer des recettes culinaires.

L'application permet également de gérer une liste de courses,
de conserver les recettes favorites et de créer un carnet
des plats réalisés.

CookNote fonctionne avec des données locales, sans serveur distant
et sans connexion Internet nécessaire pour ses fonctionnalités métier.

## 3. Fonctionnalités principales

### Authentification

- Inscription et connexion.
- Validation des informations saisies.
- Gestion de la session utilisateur.
- Séparation des données personnelles par utilisateur.
- Déconnexion.

### Découverte des recettes

- Catalogue local de 20 recettes.
- Cinq catégories : plat, entrée, dessert, soupe et snack.
- Recette du jour.
- Proposition aléatoire de recettes.
- Recherche par titre ou ingrédient.
- Filtrage selon la difficulté et la durée.
- Affichage des photos et des détails des recettes.

### Gestion des recettes personnelles

- Création d'une recette.
- Consultation des recettes.
- Modification des recettes.
- Suppression des recettes.
- Ajout d'une photo depuis la caméra ou la galerie.
- Gestion des favoris.
- Calcul automatique des quantités selon le nombre de portions.

### Liste de courses

- Ajout automatique des ingrédients.
- Regroupement des articles par recette.
- Marquage des articles achetés.
- Suppression des articles cochés.
- Vidage de la liste.
- Fusion des ingrédients identiques.

### Carnet de cuisine

- Enregistrement des plats réalisés.
- Ajout de photos.
- Sélection d'une recette par QR code.
- Ajout d'une date, d'une note et d'un commentaire.
- Consultation des plats enregistrés.

### Profil

- Informations utilisateur.
- Statistiques personnelles.
- Thème clair et sombre.
- Persistance des préférences.
- Simulation des erreurs de chargement.

## 4. Technologies utilisées

| Technologie | Rôle |
|---|---|
| React Native CLI | Développement mobile |
| TypeScript | Typage statique |
| React Navigation | Navigation entre les écrans |
| Zustand | Gestion d'état global |
| Context API | Gestion du thème |
| MMKV | Persistance locale |
| VisionCamera | Capture photo et scanner QR |
| React Native Image Picker | Sélection de photos |
| React Native FS | Gestion des fichiers locaux |
| React Native BootSplash | Écran de démarrage |
| Android Studio | Émulation Android |
| Metro | Bundler JavaScript |
| Gradle | Compilation Android |
| ADB | Communication avec l'émulateur |

## 5. Architecture du projet

Le projet adopte une architecture modulaire basée sur la séparation
des responsabilités.

Les composants graphiques sont organisés selon Atomic Design.

    CookNoteApp/
    ├── android/
    ├── ios/
    ├── assets/
    │   ├── data/
    │   ├── icons/
    │   └── images/
    ├── src/
    │   ├── components/
    │   │   ├── atoms/
    │   │   ├── molecules/
    │   │   ├── organisms/
    │   │   └── templates/
    │   ├── screens/
    │   ├── navigation/
    │   ├── store/
    │   ├── repositories/
    │   ├── hooks/
    │   ├── theme/
    │   ├── types/
    │   └── utils/
    ├── App.tsx
    ├── package.json
    └── README.md

### Atomic Design

| Niveau | Composants |
|---|---|
| Atoms | Button, Txt, Input, Badge, Busy |
| Molecules | RecipeCard, SearchBar, RatingStars, Options, CategoryCard |
| Organisms | Header, RecipeList |
| Templates | AppLayout |
| Pages | Discover, MyRecipes, Shopping, Journal, Profile |

Cette organisation favorise la réutilisation des composants,
la lisibilité et la maintenance du code.

## 6. Choix de navigation

CookNote utilise React Navigation avec plusieurs navigateurs imbriqués.

### Stack Navigator

Utilisé pour la navigation entre les écrans de connexion,
d'inscription, de détail et de création de recettes.

### Bottom Tabs Navigator

Le menu principal comporte quatre onglets :

1. Découvrir.
2. Mes recettes.
3. Courses.
4. Carnet.

### Navigation modale

Utilisée pour l'ouverture de la caméra.

### Routes protégées

L'accès aux écrans principaux dépend de la session utilisateur
gérée par Zustand.

### Justification

Cette combinaison permet une navigation intuitive, une séparation
des fonctionnalités et un accès rapide aux différents écrans.

## 7. Gestion d'état

CookNote utilise cinq stores Zustand :

| Store | Responsabilité |
|---|---|
| useAuthStore | Authentification et session |
| useRecipesStore | Catalogue et recettes personnelles |
| useFavoritesStore | Recettes favorites |
| useShoppingStore | Liste de courses |
| useJournalStore | Carnet de cuisine |

Le middleware persist et MMKV permettent de conserver les données
après la fermeture de l'application.

L'hydratation des stores est effectuée au démarrage avant
l'affichage de la navigation principale.

## 8. Installation et lancement

### Prérequis

- Node.js
- npm
- JDK 17
- Android Studio
- Android SDK
- ADB
- Émulateur Android

### Installation des dépendances

Ouvrir un terminal à la racine du projet :

```cmd
npm install
```

### Démarrer Metro

```cmd
npm start
```

### Lancer l'application Android

Dans un deuxième terminal :

```cmd
npm run android
```

### Vérifier les appareils connectés

```cmd
adb devices
```

### Vérifier les types TypeScript

```cmd
npx tsc --noEmit
```

## 9. Génération de l'APK Android

Depuis la racine du projet :

```cmd
cd android
gradlew.bat assembleDebug
```

L'APK debug est généré dans le dossier :

    android/app/build/outputs/apk/debug/app-debug.apk

Cette version debug peut nécessiter Metro pendant son utilisation.
Une version release signée est nécessaire pour une distribution
autonome appropriée.

## 10. Fonctionnalités natives

L'application utilise VisionCamera pour la capture de photos
et la lecture de QR codes.

Les permissions caméra sont gérées lors de l'exécution.

Les photos sont conservées localement avec React Native FS.
Seules leurs références URI sont enregistrées dans les stores.

Le format des QR codes reconnus est :

    cooknote://recipe/r-004

Le scanner vérifie le format du QR code et l'existence
de la recette correspondante.

## 11. Bonus réalisé — X2

Le bonus X2 consiste à fusionner les ingrédients identiques
dans la liste de courses.

Les ingrédients non achetés possédant le même nom et la même
unité sont automatiquement fusionnés et leurs quantités
sont additionnées.

Exemple :

| Avant la fusion | Après la fusion |
|---|---|
| 100 g de tomates | 250 g de tomates |
| 150 g de tomates | |

Les ingrédients ayant des unités différentes restent séparés.
Les articles déjà achetés sont conservés séparément.

Fichiers concernés :

- src/utils/mergeShoppingItems.ts
- src/store/useShoppingStore.ts

### État des bonus

| Bonus | État |
|---|---|
| X1 - Génération de QR codes | Non réalisé |
| X2 - Fusion des ingrédients | Réalisé |
| X3 - Import/export JSON | Non réalisé |
| X4 - Tests unitaires spécifiques | Non réalisé |

## 12. Améliorations de la version V2

- Ajout de 20 photos de recettes.
- Images pour les cinq catégories.
- Amélioration de la présentation des cartes.
- Ajout d'icônes dans le menu inférieur.
- Clavier numérique pour les champs de quantité.
- Fusion des ingrédients identiques.

## 13. Captures d'écran

Les captures d'écran de la version finale sont à ajouter
dans le dossier docs/screenshots.

<!-- Décommenter ces lignes après avoir ajouté les images.

![Connexion](docs/screenshots/connexion.png)
![Catalogue](docs/screenshots/catalogue.png)
![Détail](docs/screenshots/detail.png)
![Mes recettes](docs/screenshots/mes-recettes.png)
![Liste de courses](docs/screenshots/courses.png)
![Bonus X2](docs/screenshots/bonus-x2.png)
![Carnet](docs/screenshots/carnet.png)
![Profil](docs/screenshots/profil.png)

-->

## 14. Répartition des tâches

Le projet a été réalisé individuellement par Beya Abid.

Les différentes parties du projet comprennent :

- Analyse et conception.
- Configuration de l'environnement React Native.
- Architecture et organisation des composants.
- Développement des interfaces graphiques.
- Authentification et gestion des utilisateurs.
- Navigation et routes protégées.
- Gestion d'état et stockage local.
- Gestion des recettes personnelles.
- Gestion des favoris et des courses.
- Intégration de la caméra et du scanner QR.
- Intégration du bonus X2.
- Intégration et validation Android.
- Documentation et préparation de la démonstration.

## 15. État de validation et limites

L'application a été lancée sur un émulateur Android.

Le fonctionnement du bonus X2 a été validé sur l'environnement
de développement.

Les tests complets des fonctionnalités natives.

La compilation iOS n'a pas été réalisée. L'intégration de
l'icône iOS et des icônes adaptatives Android personnalisées
reste à vérifier.

Le projet fonctionne localement. Le mécanisme
d'authentification est pédagogique et ne constitue pas
une solution de sécurité de production.

Le projet est actuellement disponible sous forme de code
source local, sans dépôt Git distant.

## 16. Conclusion

CookNote est une application mobile développée avec React Native
CLI et TypeScript, combinant une architecture modulaire,
une navigation organisée, une gestion d'état globale et
une persistance locale.

Elle met en pratique les principales notions étudiées dans
le cours React Native.

---

**Réalisé par Beya Abid — IIT — 2026-2027**