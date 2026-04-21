const viteEnv = import.meta.env as Record<string, string | undefined>;

const useHttps = (viteEnv.VITE_USE_HTTPS ?? 'true') === 'true';
const backendUrl = viteEnv.VITE_APP_BACKEND_URL ?? 'http://localhost:5005';

export { useHttps, backendUrl };
