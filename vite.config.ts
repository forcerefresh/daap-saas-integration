import { defineConfig, Plugin } from "vite";
import path from "path";
import { createSharedConfig } from "../../vite.shared.config";

const daapRoot = path.resolve(__dirname, "../../");

function rootRedirect(): Plugin {
  return {
    name: "root-redirect",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === "/" || req.url === "/?") {
          req.url = "/integration/saas/";
        }
        next();
      });
    },
  };
}

const { plugins: sharedPlugins, ...sharedConfig } = createSharedConfig({
  platformDir: __dirname,
  daapSrcDir: path.join(daapRoot, "src"),
  envDir: __dirname,
  inputHtml: path.join(__dirname, "index.html"),
});

export default defineConfig({
  root: daapRoot,
  ...sharedConfig,
  plugins: [rootRedirect(), ...(sharedPlugins as Plugin[])],
});
