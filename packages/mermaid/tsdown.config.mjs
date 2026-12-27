import { defineConfig } from 'tsdown';

const shared = {
  tsconfig: './tsconfig.json',
  outDir: 'dist',
  format: 'cjs',
  dts: false,
  minify: true,
  sourcemap: false,
  target: 'es2022',
  platform: 'neutral',
  inputOptions: {
    platform: 'browser',
  },
  outputOptions: {
    codeSplitting: false,
    entryFileNames: '[name].js',
  },
  fixedExtension: false,
  deps: {
    onlyBundle: false,
  },
};

export default defineConfig([
  {
    ...shared,
    entry: {
      mermaid: './base-entry.js',
    },
    clean: true,
  },
  {
    ...shared,
    entry: {
      diagrams: './full-entry.js',
    },
    clean: false,
  },
]);
