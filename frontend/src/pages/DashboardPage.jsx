import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getCurrentUserApi } from "../api/authService";

export default function DashboardPage() {
  const { user, accessToken, refreshToken, logout, refreshAuthToken } = useAuth();
  const [apiResponse, setApiResponse] = useState(null);
  const [apiLoading, setApiLoading] = useState(false);
  const [refreshStatus, setRefreshStatus] = useState(null);

  async function handleTestProtectedEndpoint() {
    setApiLoading(true);
    setApiResponse(null);
    try {
      const data = await getCurrentUserApi(accessToken);
      setApiResponse({ success: true, data });
    } catch (err) {
      setApiResponse({ success: false, message: err.message });
    } finally {
      setApiLoading(false);
    }
  }

  async function handleRefreshToken() {
    setRefreshStatus("Rafraîchissement en cours...");
    const newToken = await refreshAuthToken();
    if (newToken) {
      setRefreshStatus("✓ Token JWT rafraîchi avec succès !");
    } else {
      setRefreshStatus("✗ Échec du rafraîchissement.");
    }
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="dashboard-logo">
          <h2>🛡️ Nuit d'Info — Espace Sécurisé</h2>
        </div>
        <div className="dashboard-user-bar">
          <span className="user-badge">
            👤 {user?.firstName} {user?.lastName} ({user?.role})
          </span>
          <button onClick={logout} className="logout-btn">
            Se déconnecter
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="cards-grid">
          {/* Carte Profil */}
          <div className="dashboard-card">
            <h3>Profil Utilisateur</h3>
            <div className="profile-details">
              <p><strong>Prénom :</strong> {user?.firstName}</p>
              <p><strong>Nom :</strong> {user?.lastName}</p>
              <p><strong>Email :</strong> {user?.email}</p>
              <p><strong>Rôle :</strong> <span className="role-tag">{user?.role}</span></p>
            </div>
          </div>

          {/* Carte Architecture & Sécurité */}
          <div className="dashboard-card">
            <h3>Architecture Technique Active</h3>
            <ul className="tech-list">
              <li>🔒 <strong>Spring Security 6+ :</strong> Authentification sans état (Stateless)</li>
              <li>🔑 <strong>BCrypt :</strong> Chiffrement robuste des mots de passe</li>
              <li>🎟️ <strong>JWT (Access Token) :</strong> Expiration 15 min</li>
              <li>🔄 <strong>Refresh Token :</strong> Stocké en base de données PostgreSQL</li>
              <li>🐘 <strong>PostgreSQL :</strong> Base relationnelle persistante</li>
              <li>⚛️ <strong>React Context API :</strong> Gestion globale d'état d'auth</li>
              <li>🛡️ <strong>Protected Routes :</strong> Accès conditionnel aux pages</li>
            </ul>
          </div>
        </div>

        {/* Section Tests API */}
        <div className="dashboard-card actions-card">
          <h3>Test des fonctionnalités de sécurité</h3>
          <p className="actions-desc">
            Vérifiez en direct le bon fonctionnement des routes protégées par JWT et du mécanisme de refresh token :
          </p>

          <div className="actions-buttons">
            <button
              onClick={handleTestProtectedEndpoint}
              className="action-btn"
              disabled={apiLoading}
            >
              {apiLoading ? "Chargement..." : "⚡ Tester la route protégée /api/user/me"}
            </button>

            <button
              onClick={handleRefreshToken}
              className="action-btn secondary-btn"
            >
              🔄 Rafraîchir l'Access Token (Refresh Token)
            </button>
          </div>

          {refreshStatus && <p className="status-message">{refreshStatus}</p>}

          {apiResponse && (
            <div className={`api-result ${apiResponse.success ? "success" : "error"}`}>
              <h4>Résultat de l'appel sécurisé :</h4>
              <pre>{JSON.stringify(apiResponse.data || apiResponse.message, null, 2)}</pre>
            </div>
          )}

          <div className="token-inspector">
            <h4>Inspecteur de Token (Aperçu)</h4>
            <p className="token-preview">
              <strong>Access Token (tronqué) :</strong> {accessToken ? `${accessToken.substring(0, 30)}...` : "Aucun"}
            </p>
            <p className="token-preview">
              <strong>Refresh Token :</strong> {refreshToken ? `${refreshToken.substring(0, 18)}...` : "Aucun"}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
