import { useState } from "react";
import { Link } from "react-router-dom";

export default function RegisterForm({ onSubmit, isLoading, serverError, fieldErrors }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [clientErrors, setClientErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (clientErrors[name]) {
      setClientErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function validate() {
    const errors = {};
    if (!formData.firstName.trim()) errors.firstName = "Le prénom est obligatoire.";
    if (!formData.lastName.trim()) errors.lastName = "Le nom est obligatoire.";
    if (!formData.email.trim()) errors.email = "L'email est obligatoire.";
    if (!formData.password) {
      errors.password = "Le mot de passe est obligatoire.";
    } else if (formData.password.length < 6) {
      errors.password = "Le mot de passe doit comporter au moins 6 caractères.";
    }
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Les mots de passe ne correspondent pas.";
    }
    return errors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setClientErrors(errors);
      return;
    }

    const { confirmPassword, ...dataToSend } = formData;
    onSubmit(dataToSend);
  }

  const mergedErrors = { ...clientErrors, ...fieldErrors };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <h2>Inscription</h2>
      <p className="auth-subtitle">Créez votre compte en quelques instants</p>

      {serverError && <div className="auth-error">{serverError}</div>}

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="firstName">Prénom</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            placeholder="Jean"
            value={formData.firstName}
            onChange={handleChange}
            className={mergedErrors.firstName ? "input-error" : ""}
          />
          {mergedErrors.firstName && <span className="field-error-text">{mergedErrors.firstName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Nom</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
            placeholder="Dupont"
            value={formData.lastName}
            onChange={handleChange}
            className={mergedErrors.lastName ? "input-error" : ""}
          />
          {mergedErrors.lastName && <span className="field-error-text">{mergedErrors.lastName}</span>}
        </div>
      </div>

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
          className={mergedErrors.email ? "input-error" : ""}
        />
        {mergedErrors.email && <span className="field-error-text">{mergedErrors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="password">Mot de passe</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="new-password"
          placeholder="Min. 6 caractères"
          value={formData.password}
          onChange={handleChange}
          className={mergedErrors.password ? "input-error" : ""}
        />
        {mergedErrors.password && <span className="field-error-text">{mergedErrors.password}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          required
          autoComplete="new-password"
          placeholder="••••••••"
          value={formData.confirmPassword}
          onChange={handleChange}
          className={mergedErrors.confirmPassword ? "input-error" : ""}
        />
        {mergedErrors.confirmPassword && (
          <span className="field-error-text">{mergedErrors.confirmPassword}</span>
        )}
      </div>

      <button type="submit" className="auth-button" disabled={isLoading}>
        {isLoading ? (
          <span className="btn-spinner-wrap">
            <span className="spinner-sm"></span> Inscription en cours...
          </span>
        ) : (
          "Créer mon compte"
        )}
      </button>

      <p className="auth-link">
        Vous avez déjà un compte ? <Link to="/login">Se connecter</Link>
      </p>
    </form>
  );
}
