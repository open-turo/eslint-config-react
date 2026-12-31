import openTuroConfig from "@open-turo/eslint-config-typescript";

export default [
  ...openTuroConfig({ typescript: true }),
  // oxfmt formats this repo (`npm run format`), so ESLint no longer runs Prettier on it.
  { rules: { "prettier/prettier": "off" } },
];
