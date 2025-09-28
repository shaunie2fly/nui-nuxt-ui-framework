module.exports = {
  extends: ['stylelint-config-standard'],
  rules: {
    'selector-class-pattern': '^[a-z][a-zA-Z0-9-]+$',
    'selector-id-pattern': '^[a-z][a-zA-Z0-9-]+$',
    'custom-property-pattern': '^[a-z][a-zA-Z0-9-]+$',
    'declaration-block-no-redundant-longhand-properties': true,
    'value-no-vendor-prefix': true,
    'property-no-vendor-prefix': true,
    'selector-no-vendor-prefix': true,
    'media-feature-range-operator-space': 'never',
    'media-feature-parentheses-space-inside': 'never',
    'media-feature-name-no-vendor-prefix': true,
    'at-rule-no-vendor-prefix': true,
    'selector-max-universal': 0,
    'selector-max-attribute': 2,
    'selector-max-compound-selectors': 4,
    'selector-max-pseudo-class': 3,
    'selector-max-type': 2,
    'declaration-no-important': true,
    'comment-no-empty': true,
    'no-descending-specificity': true,
    'no-duplicate-selectors': true,
    'no-empty-source': true,
    'no-extra-semicolons': true,
    'no-invalid-position-at-import-rule': true,
    'declaration-block-no-duplicate-properties': true,
    'declaration-block-no-shorthand-property-overrides': true,
    'font-family-no-missing-generic-family-keyword': true,
    'function-calc-no-unspaced-operator': true,
    'function-no-unknown': [
      true,
      {
        ignoreFunctions: ['oklch', 'theme']
      }
    ],
    'color-function-notation': 'modern',
    'alpha-value-notation': 'number',
    'color-hex-length': 'short',
    'color-named': 'never',
    'declaration-block-trailing-semicolon': 'always',
    'no-eol-whitespace': true,
    'no-missing-end-of-source-newline': true,
    'block-no-empty': true,
    'unit-no-unknown': [
      true,
      {
        ignoreUnits: ['oklch']
      }
    ]
  },
  ignoreFiles: [
    'dist/**/*',
    '.nuxt/**/*',
    '.output/**/*',
    'node_modules/**/*',
    'coverage/**/*',
    'playwright-report/**/*'
  ]
}