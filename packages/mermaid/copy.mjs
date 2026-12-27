import fs from 'fs';
import path from 'path';
import { mermaidBuilds, rootDir } from './targets.mjs';

for (const target of mermaidBuilds) {
  if (!fs.existsSync(target.outfile)) {
    throw new Error(
      `未找到构建产物 ${path.relative(rootDir, target.outfile)}，请先执行构建`,
    );
  }

  fs.mkdirSync(path.dirname(target.copyTo), { recursive: true });
  fs.copyFileSync(target.outfile, target.copyTo);
  console.log(
    `copied ${path.relative(rootDir, target.outfile)} -> ${path.relative(rootDir, target.copyTo)}`,
  );
}
