import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  // GitHub Pages（https://mmotegi4649.github.io/egogram/）用のベースパス
  base: "/egogram/",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon-32.png", "apple-touch-icon.png"],
      manifest: {
        name: "エゴグラム診断（教育用）",
        short_name: "エゴグラム",
        description: "教育用エゴグラム診断アプリ",
        lang: "ja",
        theme_color: "#4CAF50",
        background_color: "#ffffff",
        display: "standalone",
        // 先頭に「/」を付けるとドメイン直下を指してしまうので、相対パスで書く
        start_url: "./",
        scope: "./",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
    }),
  ],
});
