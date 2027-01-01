import { defineConfig } from 'tsdown';

export default defineConfig({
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
  entry: {
    pele: './entry.js',
  },
  clean: true,
});
