# Nuit d'Info

Ce dépôt contient une application complète composée de :

- **Backend** — API Java / Spring Boot 4 (Maven, base H2 embarquée)
- **Frontend** — Interface React 19 avec Vite 8

---

## Prérequis

| Outil | Version minimum | Remarque |
|-------|-----------------|----------|
| **JDK** | 17+ (configuré sur 25 par défaut) | Nécessaire pour le backend. Vérifiez avec `java -version`. |
| **Node.js** | 18+ | Nécessaire pour le frontend. Vérifiez avec `node -v`. |
| **npm** | 9+ | Installé avec Node.js. Vérifiez avec `npm -v`. |

> **Note :** Maven n'a pas besoin d'être installé : le projet inclut le **Maven Wrapper** (`mvnw` / `mvnw.cmd`).

---

## Structure du projet

```
nuitinfo_deadline/
├── backend/            # API Spring Boot
│   ├── src/
│   ├── pom.xml         # Configuration Maven
│   ├── mvnw            # Maven Wrapper (Linux/macOS)
│   └── mvnw.cmd        # Maven Wrapper (Windows)
├── frontend/           # Application React + Vite
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 🚀 Lancer le Backend

### 1. Vérifier Java

```shell
java -version
```

Assurez-vous que la version affichée correspond à la propriété `<java.version>` dans `backend/pom.xml` (par défaut **Java 25**).

### 2. Utiliser une autre version du JDK (optionnel)

1. Ouvrez `backend/pom.xml`.
2. Modifiez `<java.version>25</java.version>` par la version souhaitée (ex. `21`).
3. Vérifiez que `java -version` affiche bien cette version.

> La version choisie doit être **Java 17 ou supérieur** (exigence Spring Boot 4).

### 3. Démarrer le serveur backend

Depuis **la racine du dépôt** :

**Windows (PowerShell ou CMD)**

```powershell
.\backend\mvnw.cmd -f backend\pom.xml spring-boot:run
```

**macOS / Linux**

```shell
./backend/mvnw -f backend/pom.xml spring-boot:run
```

Au premier lancement, Maven Wrapper télécharge sa distribution Maven puis les dépendances du projet. Une fois le serveur démarré, ouvrez :

👉 **http://localhost:8080/** — le backend répond `Hello Nuit d'Info`.

Arrêtez le serveur avec `Ctrl+C`.

### 4. Compiler et tester le backend

**Windows**

```powershell
.\backend\mvnw.cmd -f backend\pom.xml test
```

**macOS / Linux**

```shell
./backend/mvnw -f backend/pom.xml test
```

Pour générer le JAR exécutable, remplacez `test` par `package`. Le fichier se trouvera dans `backend/target/`.

---

## 🎨 Lancer le Frontend

### 1. Installer les dépendances

Depuis **la racine du dépôt** :

```shell
cd frontend
npm install
```

Cette commande télécharge toutes les dépendances listées dans `package.json` dans le dossier `node_modules/`.

### 2. Démarrer le serveur de développement

```shell
npm run dev
```

Le serveur Vite démarre et affiche l'URL dans le terminal, par défaut :

👉 **http://localhost:5173/**

Le **Hot Module Replacement (HMR)** est actif : chaque modification d'un fichier source se reflète instantanément dans le navigateur.

Arrêtez le serveur avec `Ctrl+C`.

### 3. Construire pour la production (optionnel)

```shell
npm run build
```

Les fichiers optimisés sont générés dans `frontend/dist/`.

Pour prévisualiser le build de production :

```shell
npm run preview
```

### 4. Lancer le linter (optionnel)

```shell
npm run lint
```

---

## ⚡ Lancer Backend + Frontend ensemble

Pour que l'application complète fonctionne, les **deux serveurs** doivent tourner en même temps, chacun dans son propre terminal :

| Terminal | Commande | URL |
|----------|----------|-----|
| **Terminal 1** — Backend | `.\backend\mvnw.cmd -f backend\pom.xml spring-boot:run` | http://localhost:8080 |
| **Terminal 2** — Frontend | `cd frontend && npm run dev` | http://localhost:5173 |

1. Ouvrez un **premier terminal** et lancez le backend.
2. Ouvrez un **second terminal** et lancez le frontend.
3. Accédez à **http://localhost:5173** dans votre navigateur.

---

## 🔧 Dépannage

| Problème | Solution |
|----------|----------|
| `java` n'est pas reconnu | Installez un JDK et ajoutez son dossier `bin` au `PATH` (ou configurez `JAVA_HOME`), puis ouvrez un nouveau terminal. |
| Version Java incorrecte | Vérifiez `java -version` et assurez-vous qu'elle correspond à `java.version` dans `backend/pom.xml`. |
| Le port 8080 est déjà utilisé | Arrêtez l'application qui l'utilise, ou changez le port dans `backend/src/main/resources/application.properties` avec `server.port=XXXX`. |
| `node` ou `npm` n'est pas reconnu | Installez Node.js depuis [nodejs.org](https://nodejs.org/) et redémarrez votre terminal. |
| Le port 5173 est déjà utilisé | Vite choisira automatiquement un autre port (affiché dans le terminal). |
| Échec de téléchargement Maven | Vérifiez votre connexion Internet et relancez la commande. |
| Erreur `npm install` | Supprimez `node_modules/` et `package-lock.json`, puis relancez `npm install`. |
