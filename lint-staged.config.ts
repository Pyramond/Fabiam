export default {
  "*.{js,jsx,ts,tsx}": [
    "eslint --fix --cache --max-warnings=0",
    "prettier --write --cache",
  ],

  "*.{json,css,scss,md,html,yml,yaml}": "prettier --write --cache",
};
