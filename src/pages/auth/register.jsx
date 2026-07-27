import React, { useState } from "react";
import RegisterInput from "./components/register_input";
import AuthPage from "./components/auth_page";
import { useRegister } from "../../hooks/auth/useRegister";
import { useNavigate } from "react-router-dom";

export const RegisterPage = () => {
  const { handleRegister, error, loading } = useRegister();;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await handleRegister(email, password, passwordConfirm);

      navigate("/notes", { replace: true });
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

  return (
    <AuthPage
      type="Register"
      typeInput={
        <RegisterInput
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          passwordConfirm={passwordConfirm}
          setPasswordConfirm={setPasswordConfirm}
          onSubmit={onSubmit}
          error={error}
          loading={loading}
        />
      }
    />
  );
};

export default RegisterPage;
