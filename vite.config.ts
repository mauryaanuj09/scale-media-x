import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Connect, type Plugin } from "vite";

// Same rewrites as vercel.json, for local use.
const demoLinks: Connect.NextHandleFunction = (req, _res, next) => {
  if (req.url?.startsWith("/demo/assets/")) req.url = req.url.slice(5);
  else if (req.url && /^\/demo\/[^/?]+(\?.*)?$/.test(req.url)) req.url = "/demo.html";
  next();
};
const rewrites: Plugin = {
  name: "demo-links",
  configureServer: (s) => void s.middlewares.use(demoLinks),
  configurePreviewServer: (s) => void s.middlewares.use(demoLinks),
};

export default defineConfig({
  plugins: [rewrites, react(), tailwindcss()],
  build: { rolldownOptions: { input: ["index.html", "work.html"] } }, // the two pages made with React
  server: { port: 5173, strictPort: true },
});
