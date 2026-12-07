import next from "eslint-config-next";
import prettierConfig from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";

// These rules are new in eslint-plugin-react-hooks v6 (pulled in by
// eslint-config-next 16). They flag intentional client-only patterns in this
// site (mount detection and scroll-position state) that predate the rules.
const config = [
  ...next,
  {
    ignores: ["public/**"]
  },
  prettierConfig,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: {
      prettier: prettierPlugin
    },
    rules: {
      "@next/next/no-img-element": "off",
      "prettier/prettier": "warn",
      "comma-dangle": ["error", "never"],
      "import/prefer-default-export": "warn",
      "no-unused-vars": "warn",
      "max-len": ["warn", 100],
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/globals": "off"
    }
  }
];

export default config;
