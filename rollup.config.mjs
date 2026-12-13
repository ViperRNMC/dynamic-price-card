import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";

export default {
  input: "dynamic-price-card.js",
  output: {
    file: "dist/dynamic-price-card.js",
    format: "es"
  },
  plugins: [
    resolve(),
    commonjs()
  ]
};
