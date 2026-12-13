import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";

const litElementUrl = "https://unpkg.com/lit-element/lit-element.js?module";
const bundleLitElement = {
  name: "bundle-lit-element",
  resolveId(source) {
    if (source === litElementUrl) {
      return this.resolve("lit-element", undefined, { skipSelf: true });
    }
    return null;
  },
};

export default {
  input: "dynamic-price-card.js",
  output: {
    file: "dist/dynamic-price-card.js",
    format: "es"
  },
  plugins: [
    bundleLitElement,
    resolve(),
    commonjs()
  ]
};
