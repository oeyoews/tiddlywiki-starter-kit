# Mermaid Bundle

把 Mermaid 13 打成 TiddlyWiki 插件可用的 CJS 单文件。构建产物先写到本目录 `dist/`，再复制到对应插件目录。

打包依赖安装在本包内，构建工具使用 [tsdown](https://tsdown.dev/)。

## 产物

| 入口 | 产物 | 复制目标 | 用途 |
| --- | --- | --- | --- |
| `base-entry.js` | `dist/mermaid.js` | `plugins/oeyoews/mermaid/files/mermaid.js` | base 插件：flowchart、state、pie、info、sequence |
| `full-entry.js` | `dist/diagrams.js` | `plugins/oeyoews/mermaid-full/files/diagrams.js` | 全量图插件：其余官方图种 |

`mermaid-full` 依赖 `mermaid`，运行时通过 `mermaid.registerPlugins()` 注册额外图种。

## 目录

```plaintext
packages/mermaid/
├── base-entry.js      # base 打包入口
├── full-entry.js      # 全量图打包入口
├── tsdown.config.mjs  # tsdown 配置
├── tsconfig.json      # 避免继承仓库根目录 paths
├── targets.mjs        # 构建与复制路径
├── copy.mjs           # 复制到插件目录
├── package.json       # 本包打包依赖
└── dist/              # 构建产物
```

## 使用

在仓库根目录执行：

```bash
pnpm install
npm run build:mermaid   # 构建并复制到插件目录
npm run copy:mermaid    # 仅复制已有 dist 产物
```

也可以在本目录执行：

```bash
npm run build
npm run copy
```

tsdown 分别打包两个入口，关闭代码分割，输出 `cjs`、`es2022`、压缩后的浏览器单文件。`base-entry.js` 和 `full-entry.js` 直接引用本包声明的 `@mermaid-js/*` 依赖。

## 插件

- `$:/plugins/oeyoews/mermaid`：加载 `mermaid.js`
- `$:/plugins/oeyoews/mermaid-full`：加载 `diagrams.js`
