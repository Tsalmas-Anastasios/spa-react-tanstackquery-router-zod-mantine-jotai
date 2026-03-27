import { fileURLToPath, URL } from 'node:url';

import { devtools } from '@tanstack/devtools-vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
// eslint-disable-next-line import-x/no-rename-default -- Exports only default _default
import tsconfigPaths from 'vite-tsconfig-paths';

const config = defineConfig({
    optimizeDeps: {
        esbuildOptions: {
            tsconfig: 'tsconfig.json',
        },
    },
    resolve: {
        alias: {
            '~': fileURLToPath(new URL('src', import.meta.url)),
        },
    },

    plugins: [
        devtools(),
        tsconfigPaths(),
        tanstackRouter({
            target: 'react',
            autoCodeSplitting: true,
            routesDirectory: 'src/routes',
            generatedRouteTree: './routeTree.gen.ts',
        }),
        viteReact(),
    ],
});

export default config;