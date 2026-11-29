import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import RegisterForm from "../components/RegisterForm";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  async function handleRegister(formData) {
    setIsLoading(true);
    setServerError("");
    setFieldErrors({});

    try {
      await register(formData);
      navigate("/", { replace: true });
    } catch (err) {
      setServerError(err.message || "Erreur lors de l'inscription.");
      if (err.errors) {
        setFieldErrors(err.errors);
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <RegisterForm
        onSubmit={handleRegister}
        isLoading={isLoading}
        serverError={serverError}
        fieldErrors={fieldErrors}
      />
    </div>
  );
}
