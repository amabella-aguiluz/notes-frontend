import { register } from "../../services/auth.service";
import { useAuth } from "../../context/authContext";
import { useState } from "react";

export const useRegister = () => {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const handleRegister = async (email, password, passwordConfirm) => {
    setLoading(true);
    setError(null);
    try {
      await register(email, password, passwordConfirm);
      const loginData = await login(email, password);

      return loginData;
    } catch (err) {
      setError(err.response?.data?.error || err.message || "Registration failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { handleRegister, error, loading };
}