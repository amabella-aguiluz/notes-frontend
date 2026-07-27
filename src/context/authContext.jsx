import { createContext, useContext, useState } from "react";
import { login as loginService } from "../services/auth.service";


const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    return token ? { token } : null;
  });

  const login = async (email, password) => {
    const data = await loginService(email, password);
    setUser(data.user || { user_id: data.user_id }); // or decode token if backend only returns token
    return data;
  };

  const setAuthUser = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser: setAuthUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);