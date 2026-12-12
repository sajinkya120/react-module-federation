
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
    plugins: [
        react(),

        federation({
            name: 'shell',

            remotes: {
                billing: {
                    type: 'module',
                    name: 'billing',
                    entry: 'http://localhost:3001/remoteEntry.js',
                    entryGlobalName: 'billing',
                    shareScope: 'default',
                },
            },

            shared: {
                react: {
                    singleton: true,
                },
                'react-dom': {
                    singleton: true,
                },
                'react-router': {
                    singleton: true,
                },
                'react-router-dom': {
                    singleton: true,
                },
            },

            dts: false,
        }),
    ],

    server: {
        port: 3000,
        strictPort: true,
    },
});
