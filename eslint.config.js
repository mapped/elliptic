'use strict';

const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  {
    ignores: [ 'test/lib/' ],
  },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.node,
        ...globals.es2015,
        Atomics: 'readonly',
        SharedArrayBuffer: 'readonly',
        BigInt: 'readonly',
      },
    },
    rules: {
      'indent': [ 'error', 2 ],
      'linebreak-style': [ 'error', 'unix' ],
      'semi': [ 'error', 'always' ],
      'array-bracket-spacing': [ 'error', 'always' ],
      'brace-style': [ 'error' ],
      'camelcase': [ 'error' ],
      'comma-spacing': [ 'error' ],
      'comma-style': [ 'error' ],
      'eol-last': [ 'error' ],
      'func-call-spacing': [ 'error' ],
      'func-name-matching': [ 'error' ],
      'no-multiple-empty-lines': [ 'error' ],
      'no-tabs': [ 'error' ],
      'no-trailing-spaces': [ 'error' ],
      'no-whitespace-before-property': [ 'error' ],
      'object-curly-newline': [ 'error' ],
      'object-curly-spacing': [ 'error', 'always' ],
      'padded-blocks': [ 'error', 'never' ],
      'quotes': [ 'error', 'single', { 'avoidEscape': true } ],
      'semi-spacing': [ 'error' ],
      'semi-style': [ 'error' ],
      'space-before-blocks': [ 'error' ],
      'space-in-parens': [ 'error' ],
      'space-infix-ops': [ 'error' ],
      'space-unary-ops': [ 'error' ],
      'switch-colon-spacing': [ 'error' ],
      'comma-dangle': [ 'error', 'always-multiline' ],
      'no-unused-vars': [ 'error', { 'caughtErrors': 'none' } ],
    },
  },
  {
    files: [ 'test/**/*.js' ],
    languageOptions: {
      globals: globals.mocha,
    },
  },
];
