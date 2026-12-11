import { defineConfig } from "astro/config";

export default defineConfig({
    site: "https://www.sjd.co",
    output: "static",
    trailingSlash: "never",
    build: { format: "file" },
});
