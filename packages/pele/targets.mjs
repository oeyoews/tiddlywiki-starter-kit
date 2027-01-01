import path from 'path';
import { fileURLToPath } from 'url';

export const packageDir = path.dirname(fileURLToPath(import.meta.url));
export const rootDir = path.resolve(packageDir, '../..');
export const distDir = path.join(packageDir, 'dist');

export const peleBuilds = [
  {
    entry: path.join(packageDir, 'entry.js'),
    outfile: path.join(distDir, 'pele.js'),
    copyTo: path.join(rootDir, 'plugins/oeyoews/pele/files/pele.js'),
  },
];
