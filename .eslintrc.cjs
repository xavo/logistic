module.exports = {
    root: true,
    plugins: [
        '@typescript-eslint',
        'eslint-comments',
        'promise',
        'unicorn',
        'jest',
    ],
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:eslint-comments/recommended',
        'plugin:promise/recommended',
        'plugin:unicorn/recommended',
        'plugin:jest/recommended',
        'plugin:prettier/recommended',
    ],
    env: {
        node: true,
        browser: false,
        'jest/globals': true,
    },
    parser: '@typescript-eslint/parser',
    parserOptions: {
        project: ['./tsconfig.json'],
    },
    rules: {
        // https://basarat.gitbook.io/typescript/main-1/defaultisbad
        'import/prefer-default-export': 'off',
        'no-restricted-exports': [
            'error',
            {
                restrictDefaultExports: {
                    direct: true,
                    named: true,
                    defaultFrom: true,
                    namedFrom: true,
                    namespaceFrom: true,
                },
            },
        ],
        // Use function hoisting to improve code readability
        'no-use-before-define': [
            'error',
            {functions: false, classes: true, variables: true},
        ],
        // Allow most functions to rely on type inference. If the function is exported, then `@typescript-eslint/explicit-module-boundary-types` will ensure it's typed.
        '@typescript-eslint/explicit-function-return-type': 'off',
        '@typescript-eslint/no-use-before-define': [
            'error',
            {functions: false, classes: true, variables: true, typedefs: true},
        ],
        '@typescript-eslint/await-thenable': 'off',
        'class-methods-use-this': 'off',
        // Common abbreviations are known and readable
        'unicorn/prevent-abbreviations': 'off',
        // Airbnb prefers forEach
        'unicorn/no-array-for-each': 'off',
        // It's not accurate in the monorepo style
        'import/no-extraneous-dependencies': 'off',
        'unicorn/prefer-module': 'off',
        'unicorn/filename-case': [
            'error',
            {
                cases: {
                    camelCase: true,
                    pascalCase: true,
                },
            },
        ],
        'unicorn/no-static-only-class': 'off',
        'no-void': 'off',
        'unicorn/prefer-top-level-await': 'off',
        'unicorn/no-null': 'off',
        'eslint-comments/disable-enable-pair': 'off',
        '@typescript-eslint/no-non-null-assertion': 'off',
        '@typescript-eslint/no-empty-object-type': 'off',
    },
    overrides: [
        {
            files: ['**/*.steps.ts'],
            rules: {
                'func-names': 'off',
                'prefer-arrow-callback': 'off',
            },
        },
        {
            files: '**/*.cjs',
            parser: 'espree',
        },
    ],
    ignorePatterns: ['*.js', '*.cjs', 'commitlint.config.js'],
};
