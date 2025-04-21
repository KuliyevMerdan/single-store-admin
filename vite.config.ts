import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// import basicSsl from "@vitejs/plugin-basic-ssl";
import svgr from "vite-plugin-svgr";
// import { resolve } from "node:path";
// import { readFileSync } from "node:fs";
// import { version } from "./package.json";

//https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // basicSsl(),
    svgr({
      // svgr options: https://react-svgr.com/docs/options/
      svgrOptions: {
        exportType: "default",
        ref: true,
        svgo: false,
        titleProp: true,
      },
      include: "**/*.svg",
    }),
  ],
  server: {
    host: "0.0.0.0",
    // https: {
    //   cert: readFileSync(resolve("./cert/localhost.pem")),
    //   key: readFileSync(resolve("./cert/localhost-key.pem")),
    // },
  },
  // build: {
  //   outDir: `ecom-admin-v${version}`, // Use the version number for the output directory
  // },
});

// export default defineConfig({
//   plugins: [react()],
// })
