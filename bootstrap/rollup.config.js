import nodeResolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";
import copy from "rollup-plugin-copy";

const production = !process.env.ROLLUP_WATCH;

export default {
  input: "src/main.ts",
  output: {
    file: "dist/bootstrap.js",
    format: "es",
    sourcemap: !production,
  },
  plugins: [
    nodeResolve(),
    typescript(),
    // The Express server serves dist/, so the HTML shell must land there too.
    copy({
      targets: [{ src: "index.html", dest: "dist" }],
    }),
    // Minify production builds only.
    production && terser(),
  ],
};
