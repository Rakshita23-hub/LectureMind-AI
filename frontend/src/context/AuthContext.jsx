import { useCallback, useEffect, useMemo, useState } from "react";

import { getProfile, loginUser, registerUser, setAuthToken } from "../services/api";
import { AuthContext } from "./authContextValue";

const ACCESS_TOKEN_KEY = "lecturemind_access_token";
const REFRESH_TOKEN_KEY = "lecturemind_refresh_token";
const USER_KEY = "lecturemind_user";

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(() =>
    localStorage.getItem(ACCESS_TOKEN_KEY)
  );
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(USER_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  const [initializing, setInitializing] = useState(true);

  const persistSession = useCallback((payload) => {
    localStorage.setItem(ACCESS_TOKEN_KEY, payload.access_token);
    localStorage.setItem(REFRESH_TOKEN_KEY, payload.refresh_token);
    localStorage.setItem(USER_KEY, JSON.stringify(payload.user));
    setAuthToken(payload.access_token);
    setAccessToken(payload.access_token);
    setUser(payload.user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setAuthToken(null);
    setAccessToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    const bootstrap = async () => {
      if (!accessToken) {
        setInitializing(false);
        return;
      }

      setAuthToken(accessToken);

      try {
        const response = await getProfile();
        const profile = response.user || response.data?.user;
        setUser(profile);
        localStorage.setItem(USER_KEY, JSON.stringify(profile));
      } catch {
        logout();
      } finally {
        setInitializing(false);
      }
    };

    bootstrap();
  }, [accessToken, logout]);

  const login = useCallback(async (values) => {
    const response = await loginUser(values);
    persistSession(response);
    return response;
  }, [persistSession]);

  const register = useCallback(async (values) => registerUser(values), []);

  const value = useMemo(
    () => ({
      accessToken,
      user,
      initializing,
      isAuthenticated: Boolean(accessToken && user),
      login,
      logout,
      register,
    }),
    [accessToken, user, initializing, login, logout, register]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
