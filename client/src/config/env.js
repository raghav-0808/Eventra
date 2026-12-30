export const clientEnv = Object.freeze({
  appName: import.meta.env.VITE_APP_NAME || 'Eventra',
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1').replace(
    /\/+$/,
    ''
  ),
});
