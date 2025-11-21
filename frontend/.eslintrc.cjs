module.exports = {
  root: true,
  env: {
    browser: true,
    es2020: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'plugin:react/recommended', // Add React recommended rules
    'plugin:jsx-a11y/recommended', // Accessibility rules for JSX
    'prettier', // Use prettier for formatting
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json'], // Specify project for type-aware linting
    ecmaFeatures: {
      jsx: true,
    },
  },
  settings: {
    react: {
      version: 'detect', // Automatically detect the React version
    },
  },
  plugins: ['react', 'react-hooks', '@typescript-eslint', 'jsx-a11y'],
  rules: {
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    // Disable prop-types as we're using TypeScript
    'react/prop-types': 'off',
    // Allow 'React' to be unused, as it's not strictly necessary for JSX with React 17+
    'react/react-in-jsx-scope': 'off',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    // Ensure all exported components have a display name for better debugging
    'react/display-name': 'off', // Can be useful, but often conflicts with SFCs
    // Prefer named exports over default exports
    'import/prefer-default-export': 'off',
    // Example: enforce specific naming conventions
    '@typescript-eslint/naming-convention': [
      'warn',
      {
        selector: 'interface',
        format: ['PascalCase'],
        custom: {
          regex: '^I[A-Z]',
          allow: true,
        },
      },
    ],
    // Relax rules for unused imports in modules that are just exporting
    '@typescript-eslint/no-unused-expressions': [
      'error',
      {
        allowShortCircuit: true,
        allowTernary: true,
      },
    ],
    // Turn off 'no-shadow' as it's handled by TypeScript's 'no-shadow'
    'no-shadow': 'off',
    '@typescript-eslint/no-shadow': 'warn',
  },
  ignorePatterns: ['dist', '.eslintrc.cjs', 'vite.config.ts', '**/*.js'],
};
