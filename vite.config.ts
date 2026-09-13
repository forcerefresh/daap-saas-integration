import { defineConfig } from "vite";
import path from "path";
import { createSharedConfig } from "../daap/vite.shared.config";

const saasRoot = __dirname;
const daapRoot = path.resolve(saasRoot, "../daap");

export default defineConfig({
  root: daapRoot,
  ...createSharedConfig({
    platformDir: saasRoot,
    daapSrcDir: path.join(daapRoot, "src"),
    envDir: saasRoot,
  }),
});
