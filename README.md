# Nuit d'Info — Plateforme Complète d'Authentification Sécurisée

Application complète intégrant une authentification moderne basée sur **Spring Security**, **JWT (Access & Refresh Tokens)**, **BCrypt**, **Bean Validation**, **PostgreSQL** et **React (Context API + Protected Routes)**.

---

## 🏛️ Architecture Technique

### Backend (Spring Boot 4.2 / Java 25)

```
backend/src/main/java/backend/
├── auth/
│   ├── AuthController.java          # Endpoints /api/auth (register, login, refresh-token, logout)
│   ├── AuthService.java             # Logique métier d'authentification et émission des tokens
│   ├── AuthResponse.java            # DTO contenant accessToken, refreshToken, profil utilisateur
│   ├── LoginRequest.java            # DTO validé (@NotBlank, @Email)
│   ├── RegisterRequest.java         # DTO validé (@NotBlank, @Email, @Size)
│   ├── RefreshToken.java            # Entité JPA persistée dans PostgreSQL
│   ├── RefreshTokenRepository.java  # Requêtes sur les refresh tokens
│   ├── RefreshTokenRequest.java     # DTO pour le renouvellement de token
│   ├── RefreshTokenService.java     # Gestion du cycle de vie et expiration des refresh tokens
│   └── TokenRefreshResponse.java    # DTO de retour après rafraîchissement
│
├── config/
│   ├── CorsConfig.java              # Configuration CORS (http://localhost:5173)
│   ├── GlobalExceptionHandler.java  # Capture centralisée des erreurs de validation et d'auth
│   ├── JwtAuthenticationFilter.java # Filtre OncePerRequest pour extraire et valider le JWT
│   ├── JwtService.java              # Signature HMAC-SHA256, génération et validation des JWT
│   └── SecurityConfig.java          # Configuration Spring Security sans état (Stateless)
│
├── user/
│   ├── Role.java                    # Enum des rôles (USER, ADMIN)
│   ├── User.java                    # Entité JPA implémentant UserDetails
│   ├── UserController.java          # Endpoint protégé /api/user/me
│   ├── UserRepository.java          # Requêtes JPA (findByEmail, existsByEmail)
│   └── UserService.java             # Implémente UserDetailsService
│
└── BackendApplication.java
```

### Frontend (React 19 / Vite 8)

```
frontend/src/
├── api/
│   └── authService.js      # Appels fetch (login, register, refresh-token, logout, user/me)
│
├── context/
│   └── AuthContext.jsx     # Context API globale (user, tokens, login, logout, refreshAuto)
│
├── components/
│   ├── ProtectedRoute.jsx  # Garde de route (redirige vers /login si non authentifié)
│   ├── LoginForm.jsx       # Formulaire de login avec retour d'erreurs en direct
│   └── RegisterForm.jsx    # Formulaire d'inscription avec validation client & serveur
│
├── pages/
│   ├── LoginPage.jsx       # Page de connexion
│   ├── RegisterPage.jsx    # Page d'inscription
│   └── DashboardPage.jsx   # Espace protégé avec profil, test API sécurisé et refresh token
│
├── router/
│   └── AppRouter.jsx       # Définition des routes et intégration du AuthProvider
│
├── auth.css                # Styles complets pour l'authentification et le Dashboard
└── main.jsx
```

---

## 🐘 Configuration PostgreSQL

1. Assurez-vous que PostgreSQL est démarré et que la base de données existe :
   ```powershell
   createdb nuitinfo
   ```
2. Par défaut, la configuration dans `backend/src/main/resources/application.properties` est :
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/nuitinfo
   spring.datasource.username=${SPRING_DATASOURCE_USERNAME:postgres}
   spring.datasource.password=${SPRING_DATASOURCE_PASSWORD:postgres}
   ```
   > Vous pouvez modifier les valeurs dans `application.properties` ou définir les variables d'environnement `SPRING_DATASOURCE_USERNAME` et `SPRING_DATASOURCE_PASSWORD`.

---

## 🚀 Démarrer l'Application

### 1. Démarrer le Backend (Spring Boot)

Depuis la racine du projet :

```powershell
.\backend\mvnw.cmd -f backend\pom.xml spring-boot:run
```

Le serveur écoute sur **http://localhost:8080**.

> 💡 **Si le port 8080 est déjà occupé** : fermez le processus qui l'utilise ou modifiez le port dans `application.properties` (`server.port=8081`).

### 2. Démarrer le Frontend (React + Vite)

Dans un **deuxième terminal** :

```powershell
cd frontend
npm run dev
```

L'application s'ouvre sur **http://localhost:5173**.

---

## 🔒 Fonctionnalités Implémentées

| Fonctionnalité | Description |
|----------------|-------------|
| **Chiffrement BCrypt** | Les mots de passe sont hachés avec `BCryptPasswordEncoder` avant enregistrement en base. |
| **Bean Validation** | Validation robuste (`@NotBlank`, `@Email`, `@Size`) avec renvoi précis des erreurs par champ au frontend. |
| **JWT Access Token** | Token signé en HMAC-SHA256, expiration fixée à 15 minutes, transmis dans l'en-tête `Authorization: Bearer <token>`. |
| **Refresh Token** | Token persistant UUID stocké dans la table PostgreSQL `refresh_tokens`, durée de validité 7 jours. |
| **Spring Security 6+** | Sécurité sans état (Stateless session) avec filtre `JwtAuthenticationFilter` en amont. |
| **Base de Données PostgreSQL** | Remplacement de H2 par PostgreSQL avec gestion automatique des tables via Hibernate (`ddl-auto=update`). |
| **Gestion Globale des Erreurs** | `GlobalExceptionHandler` pour formater les erreurs HTTP 400, 401 et 500 en JSON propre. |
| **React Context API** | `AuthContext` fournit l'état de l'utilisateur, les tokens et les méthodes d'action à toute l'application. |
| **Protected Routes** | Composant `<ProtectedRoute>` protégeant l'accès au tableau de bord (`/`) avec redirection automatique. |
| **Tableau de Bord Interactif** | Affiche le profil de l'utilisateur connecté, permet de tester la route protégée `/api/user/me`, de déclencher le rafraîchissement de token et de se déconnecter. |
