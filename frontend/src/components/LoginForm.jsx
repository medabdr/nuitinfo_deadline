import { useState } from "react";
import { Link } from "react-router-dom";

export default function LoginForm({ onSubmit, isLoading, serverError, fieldErrors }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(formData);
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <h2>Connexion</h2>
      <p className="auth-subtitle">Accédez à votre espace sécurisé</p>

      {serverError && <div className="auth-error">{serverError}</div>}

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="exemple@email.com"
          value={formData.email}
          onChange={handleChange}
          className={fieldErrors?.email ? "input-error" : ""}
        />
        {fieldErrors?.email && <span className="field-error-text">{fieldErrors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="password">Mot de passe</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          className={fieldErrors?.password ? "input-error" : ""}
        />
        {fieldErrors?.password && <span className="field-error-text">{fieldErrors.password}</span>}
      </div>

      <button type="submit" className="auth-button" disabled={isLoading}>
        {isLoading ? (
          <span className="btn-spinner-wrap">
            <span className="spinner-sm"></span> Connexion en cours...
          </span>
        ) : (
          "Se connecter"
        )}
      </button>

      <p className="auth-link">
        Pas encore de compte ? <Link to="/register">Créer un compte</Link>
      </p>
    </form>
  );
}
