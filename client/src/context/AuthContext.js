import React, {
  createContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import authService from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const logoutTimer = useRef(null);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
    setIsLoggedIn(false);
    clearTimeout(logoutTimer.current);
  }, []);

  const startAutoLogout = useCallback(() => {
    clearTimeout(logoutTimer.current);
    logoutTimer.current = setTimeout(() => {
      logout();
      alert("You have been logged out due to inactivity (4 hours)");
    }, 4 * 60 * 60 * 1000);
  }, [logout]);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setIsLoggedIn(true);
      startAutoLogout();
    }
    setLoading(false);
  }, [startAutoLogout]);

  useEffect(() => {
    if (isLoggedIn) {
      const resetTimer = () => startAutoLogout();

      window.addEventListener("mousemove", resetTimer);
      window.addEventListener("keypress", resetTimer);
      window.addEventListener("click", resetTimer);
      window.addEventListener("scroll", resetTimer);

      return () => {
        window.removeEventListener("mousemove", resetTimer);
        window.removeEventListener("keypress", resetTimer);
        window.removeEventListener("click", resetTimer);
        window.removeEventListener("scroll", resetTimer);
        clearTimeout(logoutTimer.current);
      };
    }
  }, [isLoggedIn, startAutoLogout]);

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    setUser(data.user);
    setIsLoggedIn(true);
    startAutoLogout();
    return data;
  };

  const register = async (userData) => {
    const data = await authService.register(userData);
    setUser(data.user);
    setIsLoggedIn(true);
    startAutoLogout();
    return data;
  };

  const value = {
    user,
    isLoggedIn,
    loading,
    login,
    register,
    logout,
    isAdmin: user?.isAdmin || false,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
