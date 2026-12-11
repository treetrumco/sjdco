import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
    site: "https://www.sjd.co",
    output: "static",
    trailingSlash: "never",
    build: { format: "file" },
    fonts: [
        {
            // Self-hosted from node_modules, so builds don't hit the network.
            provider: fontProviders.npm({ remote: false }),
            name: "Inter Variable",
            cssVariable: "--font-inter",
            weights: ["100 900"],
            styles: ["normal"],
            fallbacks: ["sans-serif"],
            options: { package: "@fontsource-variable/inter" },
        },
    ],
});
