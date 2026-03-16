import markdown from "@eslint/markdown";

export default [
  ...markdown.configs.processor,

  {
    files: ["**/*.md/**"],
    rules: {
      "no-unused-vars": "error",
    },
  },

  {
    files: ["**/*.md"],
    plugins: { markdown },
    language: "markdown/gfm",
    rules: {
      "markdown/heading-increment": "error",
      "markdown/no-empty-links": "error",
      "markdown/no-multiple-h1": "error",
    },
  },
];
