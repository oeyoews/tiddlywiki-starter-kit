import path from 'path';
import { fileURLToPath } from 'url';

export const packageDir = path.dirname(fileURLToPath(import.meta.url));
export const rootDir = path.resolve(packageDir, '../..');
export const distDir = path.join(packageDir, 'dist');

export const mermaidBuilds = [
  {
    entry: path.join(packageDir, 'base-entry.js'),
    outfile: path.join(distDir, 'mermaid.js'),
    copyTo: path.join(rootDir, 'plugins/oeyoews/mermaid/files/mermaid.js'),
  },
  {
    entry: path.join(packageDir, 'full-entry.js'),
    outfile: path.join(distDir, 'diagrams.js'),
    copyTo: path.join(rootDir, 'plugins/oeyoews/mermaid-full/files/diagrams.js'),
  },
];
