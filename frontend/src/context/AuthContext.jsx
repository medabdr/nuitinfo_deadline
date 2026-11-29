import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { loginApi, registerApi, refreshTokenApi, logoutApi, getCurrentUserApi } from "../api/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [accessToken, setAccessToken] = useState(() => localStorage.getItem("accessToken") || null);
  const [refreshToken, setRefreshToken] = useState(() => localStorage.getItem("refreshToken") || null);
  const [isLoading, setIsLoading] = useState(true);

  // Synchronisation avec le localStorage
  const saveAuthData = (data) => {
    const userInfo = {
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: data.role,
    };
    setUser(userInfo);
    setAccessToken(data.accessToken);
    setRefreshToken(data.refreshToken);

    localStorage.setItem("user", JSON.stringify(userInfo));
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);
  };

  const clearAuthData = useCallback(() => {
    setUser(null);
    setAccessToken(null);
    setRefreshToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  }, []);

  // Déconnexion
  const logout = useCallback(async () => {
    if (accessToken) {
      await logoutApi(accessToken);
    }
    clearAuthData();
  }, [accessToken, clearAuthData]);

  // Rafraîchissement automatique du token
  const refreshAuthToken = useCallback(async () => {
    const storedRefresh = localStorage.getItem("refreshToken");
    if (!storedRefresh) {
      clearAuthData();
      return null;
    }

    try {
      const data = await refreshTokenApi(storedRefresh);
      setAccessToken(data.accessToken);
      localStorage.setItem("accessToken", data.accessToken);
      if (data.refreshToken) {
        setRefreshToken(data.refreshToken);
        localStorage.setItem("refreshToken", data.refreshToken);
      }
      return data.accessToken;
    } catch (err) {
      console.warn("Échec du refresh token :", err);
      clearAuthData();
      return null;
    }
  }, [clearAuthData]);

  // Initialisation au chargement de l'app
  useEffect(() => {
    async function initAuth() {
      const storedToken = localStorage.getItem("accessToken");
      if (storedToken) {
        try {
          const profile = await getCurrentUserApi(storedToken);
          setUser({
            id: profile.id,
            email: profile.email,
            firstName: profile.firstName,
            lastName: profile.lastName,
            role: profile.role,
          });
          localStorage.setItem("user", JSON.stringify(profile));
        } catch {
          // Token expiré ou invalide, tentative de refresh
          const newToken = await refreshAuthToken();
          if (newToken) {
            try {
              const profile = await getCurrentUserApi(newToken);
              setUser(profile);
            } catch {
              clearAuthData();
            }
          }
        }
      }
      setIsLoading(false);
    }

    initAuth();
  }, [clearAuthData, refreshAuthToken]);

  // Connexion
  const login = async (credentials) => {
    const data = await loginApi(credentials);
    saveAuthData(data);
    return data;
  };

  // Inscription
  const register = async (userData) => {
    const data = await registerApi(userData);
    saveAuthData(data);
    return data;
  };

  const value = {
    user,
    accessToken,
    refreshToken,
    isAuthenticated: !!user && !!accessToken,
    isLoading,
    login,
    register,
    logout,
    refreshAuthToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
