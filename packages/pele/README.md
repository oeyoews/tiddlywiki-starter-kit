# Pele Bundle

把 Pele 打成 TiddlyWiki 插件可用的 CJS 单文件。构建产物先写到本目录 `dist/`，再复制到插件目录。

打包依赖安装在本包内，构建工具使用 [tsdown](https://tsdown.dev/)。

## 产物

| 入口 | 产物 | 复制目标 | 用途 |
| --- | --- | --- | --- |
| `entry.js` | `dist/pele.js` | `plugins/oeyoews/pele/files/pele.js` | 渲染 Mermaid 语法图表 |

Pele 主入口已包含全部图种，不需要再拆 base / full 插件。

`$:/plugins/oeyoews/pele` 与 `$:/plugins/oeyoews/mermaid`、`$:/plugins/oeyoews/mermaid-full` 冲突，不能同时启用。

## 目录

```plaintext
packages/pele/
├── entry.js           # 打包入口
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
npm run build:pele   # 构建并复制到插件目录
npm run copy:pele    # 仅复制已有 dist 产物
```

也可以在本目录执行：

```bash
npm run build
npm run copy
```

tsdown 打包入口，关闭代码分割，输出 `cjs`、`es2022`、压缩后的浏览器单文件。`entry.js` 直接引用本包声明的 `pele` 依赖。

## 插件

- `$:/plugins/oeyoews/pele`：加载 `pele.js`
