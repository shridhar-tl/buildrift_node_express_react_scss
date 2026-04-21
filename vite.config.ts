import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');
    const useHttps = (env.USE_HTTPS ?? process.env.USE_HTTPS) === 'true';
    const devServerPort = Number(env.VITE_PORT ?? process.env.VITE_PORT ?? 5173);
    const certDir = '.cert';
    const keyPath = join(certDir, 'cert.key');
    const certPath = join(certDir, 'cert.crt');
    const httpsOptions =
        useHttps && existsSync(keyPath) && existsSync(certPath)
            ? { key: readFileSync(keyPath), cert: readFileSync(certPath) }
            : undefined;

    return {
        plugins: [react(), svgr()],
        resolve: {
            alias: {
                '@': new URL('./src', import.meta.url).pathname,
                '@services': new URL('./src/services', import.meta.url).pathname,
            },
        },
        build: { outDir: 'dist/web' },
        server: {
            port: devServerPort,
            strictPort: true,
            https: httpsOptions,
        },
    };
});
