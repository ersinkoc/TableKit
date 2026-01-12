import { defineConfig } from 'tsup'

export default defineConfig([
  {
    entry: ['src/index.ts'],
    format: ['esm', 'cjs'],
    dts: true,
    splitting: false,
    sourcemap: true,
    clean: true,
    minify: 'terser',
    terserOptions: {
      compress: {
        passes: 2,
        drop_console: false,
        drop_debugger: true
      },
      mangle: {
        safari10: true
      },
      format: {
        safari10: true
      }
    },
    bundle: true,
    treeshake: {
      moduleSideEffects: false,
      propertyReadSideEffects: false
    },
    external: ['react', 'react-dom'],
    onSuccess: 'npm run typecheck'
  },
  {
    entry: ['src/adapters/react/index.ts'],
    format: ['esm', 'cjs'],
    dts: true,
    splitting: false,
    sourcemap: true,
    clean: true,
    minify: 'terser',
    terserOptions: {
      compress: {
        passes: 2,
        drop_console: false,
        drop_debugger: true
      }
    },
    bundle: true,
    treeshake: true,
    external: ['react', 'react-dom'],
    outDir: 'dist/react',
    onSuccess: 'npm run typecheck'
  }
])
