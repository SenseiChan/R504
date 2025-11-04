/* eslint-env node */
module.exports = {
  root: true,
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:perfectionist/recommended-natural',
    'prettier'
  ],
  plugins: ['react', 'react-hooks', 'perfectionist'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: { jsx: true }
  },
  settings: {
    react: { version: 'detect' }
  },
  env: { browser: true, node: true, es2022: true },
  overrides: [
    {
      files: ['packages/frontend/**/*.{js,jsx,ts,tsx}'],
      env: { browser: true }
    },
    {
      files: ['packages/backend/**/*.js'],
      env: { node: true }
    },
    {
      // tests
      files: ['**/*.test.*', '**/__tests__/**/*.*'],
      env: { jest: true }
    }
  ],
  rules: {
    'react/react-in-jsx-scope': 'off', // inutile avec React 17+
    'perfectionist/sort-imports': ['error', { type: 'natural' }]
  }
};
