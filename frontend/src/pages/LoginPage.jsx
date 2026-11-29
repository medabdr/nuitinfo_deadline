import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  async function handleLogin(formData) {
    setIsLoading(true);
    setServerError("");
    setFieldErrors({});

    try {
      await login(formData);
      navigate("/", { replace: true });
    } catch (err) {
      setServerError(err.message || "Identifiants incorrects.");
      if (err.errors) {
        setFieldErrors(err.errors);
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <LoginForm
        onSubmit={handleLogin}
        isLoading={isLoading}
        serverError={serverError}
        fieldErrors={fieldErrors}
      />
    </div>
  );
}
