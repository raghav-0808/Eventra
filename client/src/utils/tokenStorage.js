const TOKEN_STORAGE_KEY = 'eventra_auth_token';

/**
 * Stores only the session JWT in sessionStorage (cleared automatically when tab closes,
 * never stores passwords, secrets, or client-trusted role flags).
 * For maximum XSS hardening, migrate token delivery to HttpOnly Secure cookies server-side.
 */
export const tokenStorage = {
  get() {
    try {
      return window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
    } catch {
      return null;
    }
  },
  set(token) {
    try {
      if (token) {
        window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
      }
    } catch {
      // Ignore storage quota/privacy-mode errors gracefully
    }
  },
  clear() {
    try {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // Ignore storage errors gracefully
    }
  },
};
