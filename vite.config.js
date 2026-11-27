
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react(), tailwindcss()],

    server: {
      proxy: {
        "/coingecko": {
          target: "https://api.coingecko.com",
          changeOrigin: true,
          secure: true,

          rewrite: (path) =>
            path.replace(/^\/coingecko/, ""),

          configure: (proxy) => {
            proxy.on("proxyReq", (proxyReq) => {
              proxyReq.setHeader(
                "x-cg-demo-api-key",
                env.COINGECKO_API_KEY
              );
            });
          },
        },
      },
    },
  };
});
