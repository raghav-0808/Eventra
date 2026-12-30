import { useCallback, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/auth.service.js';
import { extractApiError, setUnauthorizedHandler } from '../services/http.js';
import { tokenStorage } from '../utils/tokenStorage.js';
import { AuthContext } from './authContext.js';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(() => Boolean(tokenStorage.get()));

  const clearSession = useCallback(() => {
    tokenStorage.clear();
    setUser(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
    });

    return () => setUnauthorizedHandler(null);
  }, []);

  // Hydrate authoritative user profile & role from backend on refresh
  useEffect(() => {
    const existingToken = tokenStorage.get();
    if (!existingToken) {
      setIsInitializing(false);
      return;
    }

    let cancelled = false;

    authService
      .getCurrentUser()
      .then((currentUser) => {
        if (!cancelled) {
          setUser(currentUser ?? null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          clearSession();
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsInitializing(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [clearSession]);

  const login = useCallback(async (credentials) => {
    const result = await authService.login(credentials);
    if (!result?.token || !result?.user) {
      throw new Error('Unexpected response from authentication server.');
    }
    tokenStorage.set(result.token);
    setUser(result.user);
    return result.user;
  }, []);

  const register = useCallback(async (payload) => {
    const result = await authService.register(payload);
    if (!result?.token || !result?.user) {
      throw new Error('Unexpected response from registration server.');
    }
    tokenStorage.set(result.token);
    setUser(result.user);
    return result.user;
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const updatedUser = await authService.updateProfile(updates);
    if (updatedUser) {
      setUser(updatedUser);
    }
    return updatedUser;
  }, []);

  const refreshUser = useCallback(async () => {
    if (!tokenStorage.get()) {
      setUser(null);
      return null;
    }
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser ?? null);
      return currentUser ?? null;
    } catch (error) {
      const parsed = extractApiError(error);
      if (parsed.status === 401) {
        clearSession();
      }
      throw error;
    }
  }, [clearSession]);

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const value = useMemo(
    () => ({
      user,
      role: user?.role ?? null,
      isAuthenticated: Boolean(user),
      isInitializing,
      login,
      register,
      logout,
      updateProfile,
      refreshUser,
    }),
    [user, isInitializing, login, register, logout, updateProfile, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
