module.exports = {
  root: true,
  parser: "@babel/eslint-parser",
  parserOptions: {
    sourceType: "module",
    requireConfigFile: false,
  },
  extends: "plugin:cypress/recommended",
  globals: { ENV: false },
};
