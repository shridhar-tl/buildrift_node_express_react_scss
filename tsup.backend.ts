import { cpSync, readFileSync, writeFileSync } from 'node:fs';
import module from 'node:module';

import { defineConfig } from 'tsup';

const sourcePkg = JSON.parse(readFileSync('package.json', 'utf-8'));
const allDeps: Record<string, string> = { ...sourcePkg.dependencies, ...sourcePkg.devDependencies };

const runtimeExternals = ['express', 'cors', 'morgan', 'dotenv', 'jsonwebtoken'];
const nodeBuiltins = module.builtinModules.flatMap((name) => [name, `node:${name}`]);

const escapeForRegex = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const noExternalRegex = new RegExp(`^(?!(${runtimeExternals.map(escapeForRegex).join('|')})($|/|\\\\))`);

function makeRuntimePackageJson(): { name: string; type: 'module'; dependencies: Record<string, string> } {
    const dependencies: Record<string, string> = {};
    for (const name of runtimeExternals) {
        const version = allDeps[name];
        if (version) dependencies[name] = version;
    }
    return { name: sourcePkg.name, type: 'module', dependencies };
}

const banner = {
    js: "import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url'; import { dirname as __dirname_fn } from 'node:path'; const require = createRequire(import.meta.url); const __filename = fileURLToPath(import.meta.url); const __dirname = __dirname_fn(__filename);",
};

export default defineConfig({
    entry: { server: 'backend/server.ts' },
    bundle: true,
    platform: 'node',
    format: ['esm'],
    target: 'node22',
    outDir: 'dist/backend',
    outExtension: () => ({ js: '.mjs' }),
    splitting: false,
    sourcemap: true,
    dts: false,
    clean: true,
    minify: false,
    banner,
    noExternal: [noExternalRegex],
    external: [...runtimeExternals, ...nodeBuiltins],
    onSuccess: async () => {
        writeFileSync('dist/backend/package.json', JSON.stringify(makeRuntimePackageJson(), null, 4));
        try {
            cpSync('dist/web', 'dist/backend/public', { recursive: true });
        } catch {
            /* frontend not yet built — skip copying static assets */
        }
    },
});
