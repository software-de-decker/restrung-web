import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTs,
    prettier,
    {
        // eslint-plugin-react's 'detect' calls context.getFilename(), which ESLint 10 removed.
        // Pin the version until the plugin supports ESLint 10. Keep in sync with package.json.
        settings: { react: { version: '19.3' } },
    },
    {
        plugins: { prettier: prettierPlugin },
        rules: { 'prettier/prettier': 'warn' },
    },
    // Override default ignores of eslint-config-next.
    globalIgnores([
        // Default ignores of eslint-config-next:
        '.next/**',
        'out/**',
        'build/**',
        'next-env.d.ts',
    ]),
]);

export default eslintConfig;
