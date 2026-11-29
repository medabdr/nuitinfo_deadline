# Nuit d'Info

Ce dépôt contient le backend de l'application, développé avec Java et Spring Boot, ainsi qu'un frontend React/Vite.

## Lancer le backend

### Prérequis

- Un JDK installé. Par défaut, le projet est configuré pour **Java 25** dans `backend/pom.xml`.
- Une connexion Internet lors de la première compilation, afin que Maven puisse télécharger Maven et les dépendances du projet.

Le dépôt inclut le **Maven Wrapper** (`mvnw` / `mvnw.cmd`) : il n'est pas nécessaire d'installer Maven séparément.

Vérifiez la version de Java active dans un terminal :

```shell
java -version
```

### Utiliser une autre version du JDK

Vous pouvez configurer le projet pour utiliser une autre version de Java installée sur votre ordinateur :

1. Ouvrez `backend/pom.xml`.
2. Modifiez la propriété `<java.version>25</java.version>` pour indiquer la version souhaitée, par exemple `<java.version>21</java.version>`.
3. Assurez-vous que votre terminal utilise bien un JDK correspondant (`java -version`), puis lancez les tests avec les commandes ci-dessous.

La version choisie doit être compatible avec Spring Boot 4 (Java 17 ou supérieur) et avec le code et les dépendances du projet. Une version plus ancienne peut nécessiter des changements supplémentaires; vérifiez que les tests passent avant de considérer la configuration compatible. Modifier `pom.xml` ne télécharge ni n'installe le JDK : chaque ordinateur doit disposer de la version sélectionnée.

### Démarrer en développement

Depuis la racine du dépôt, lancez la commande correspondant à votre système :

**Windows (PowerShell ou Invite de commandes)**

```powershell
.\backend\mvnw.cmd -f backend\pom.xml spring-boot:run
```

**macOS / Linux**

```shell
./backend/mvnw -f backend/pom.xml spring-boot:run
```

Au premier lancement, Maven Wrapper télécharge sa distribution Maven, puis les dépendances. Une fois le serveur démarré, ouvrez [http://localhost:8080/](http://localhost:8080/) : le backend répond `Hello Nuit d'Info`.

Arrêtez le serveur avec `Ctrl+C` dans le terminal.

### Compiler et tester

Depuis la racine du dépôt :

**Windows**

```powershell
.\backend\mvnw.cmd -f backend\pom.xml test
```

**macOS / Linux**

```shell
./backend/mvnw -f backend/pom.xml test
```

Pour générer le JAR après les tests, remplacez `test` par `package`. Le fichier généré se trouvera dans `backend/target/`.

## Dépannage

- **`java` n'est pas reconnu** : installez un JDK et ajoutez son dossier `bin` au `PATH` (ou configurez `JAVA_HOME`), puis ouvrez un nouveau terminal.
- **Version Java incorrecte** : vérifiez `java -version` et assurez-vous que le terminal utilise le JDK correspondant à la propriété `java.version` dans `backend/pom.xml`.
- **Le port 8080 est déjà utilisé** : arrêtez l'autre application qui l'utilise avant de démarrer le backend.
- **Échec de téléchargement** : vérifiez la connexion Internet et relancez la commande Maven Wrapper.
