import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
    plugins: [
        react(),

        federation({
            name: "billing",
            filename: "remoteEntry.js",

            exposes: {
                "./BillingApp": "./src/BillingApp.tsx",
            },

            shared: {
                react: {
                    singleton: true,
                },
                "react-dom": {
                    singleton: true,
                },
                "react-router": {
                    singleton: true,
                },
                "react-router-dom": {
                    singleton: true,
                },
            },
        }),
    ],

    server: {
        port: 3001,
        strictPort: true,
    },

    preview: {
        port: 3001,
    },
});