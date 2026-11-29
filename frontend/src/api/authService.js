const API_URL = "http://localhost:8080/api";

export async function registerApi(userData) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.message || "Erreur lors de l'inscription.");
    error.errors = data.errors;
    throw error;
  }
  return data;
}

export async function loginApi(credentials) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.message || "Erreur lors de la connexion.");
    error.errors = data.errors;
    throw error;
  }
  return data;
}

export async function refreshTokenApi(refreshToken) {
  const response = await fetch(`${API_URL}/auth/refresh-token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Impossible de rafraîchir le token.");
  }
  return data;
}

export async function getCurrentUserApi(accessToken) {
  const response = await fetch(`${API_URL}/user/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error("Impossible de récupérer les informations utilisateur.");
  }

  return await response.json();
}

export async function logoutApi(accessToken) {
  try {
    await fetch(`${API_URL}/auth/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  } catch (err) {
    console.error("Erreur lors de la déconnexion backend :", err);
  }
}
