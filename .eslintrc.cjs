/* eslint-env node */
module.exports = {
  root: true,
  reportUnusedDisableDirectives: true,
  env: {
    browser: true,
    node: true,
    es2022: true
  },
  settings: {
    react: { version: 'detect' }
  },
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: { jsx: true }
  },
  extends: [
    'eslint:recommended',
    'plugin:import/recommended',
    'plugin:jsx-a11y/recommended',
    'plugin:prettier/recommended'
  ],

  plugins: ['import', 'jsx-a11y', 'prettier'],
  rules: {
    'react/react-in-jsx-scope': 'off',
    'prettier/prettier': 'warn'
  },
  // React rules are applied only to non-frontend files to avoid conflicts with CRA
  overrides: [
    {
      files: ['**/*.jsx', '**/*.tsx', 'packages/backend/**/*.js'],
      excludedFiles: 'packages/frontend/**',
      extends: ['plugin:react/recommended', 'plugin:react-hooks/recommended'],
      plugins: ['react', 'react-hooks'],
      rules: {
        'react/react-in-jsx-scope': 'off'
      }
    },

    // FRONTEND : JSX avec Babel parser
    {
      files: ['packages/frontend/**/*.{js,jsx}'],
      parser: '@babel/eslint-parser',
      parserOptions: {
        requireConfigFile: false,
        babelOptions: { presets: ['@babel/preset-react'] }
      },
      env: { browser: true }
    },

    // BACKEND : ignorer "next" non utilisé
    {
      files: ['packages/backend/src/routes/productRoutes.js', 'packages/backend/src/server.js'],
      rules: {
        'no-unused-vars': 'off'
      }
    },

    // FRONTEND : ignorer "routes" non utilisé dans App.js
    {
      files: ['packages/frontend/src/App.js'],
      rules: {
        'no-unused-vars': 'off'
      }
    },

    // FRONTEND : ignorer PropTypes manquants
    {
      files: [
        'packages/frontend/src/components/ErrorBoundary.js',
        'packages/frontend/src/components/Navigation.js',
        'packages/frontend/src/pages/Login.js'
      ],
      rules: {
        'react/prop-types': 'off'
      }
    },

    // FRONTEND : ignorer apostrophes non échappées dans Login.js
    {
      files: ['packages/frontend/src/pages/Login.js'],
      rules: {
        'react/no-unescaped-entities': 'off'
      }
    },

    // FRONTEND : ignorer regex avec \[ dans validation.js
    {
      files: ['packages/frontend/src/utils/validation.js'],
      rules: {
        'no-useless-escape': 'off'
      }
    },

    // BACKEND global
    { files: ['packages/backend/**/*.js'], env: { node: true } },

    // TESTS (frontend + backend)
    { files: ['**/*.test.*', '**/__tests__/**/*.*'], env: { jest: true } }
  ]
};
