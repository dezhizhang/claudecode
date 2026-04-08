# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 提供在本仓库中工作时的指导。

## 项目概述

这是一个使用 Next.js 14 构建的中文待办事项应用。它使用 App Router 并配置为静态导出部署。

## 常用命令

```bash
# 启动开发服务器（运行在 http://localhost:3000）
npm run dev

# 构建生产版本（输出到 `dist/` 目录）
npm run build

# 启动生产服务器
npm run start

# 运行 ESLint 检查
npm run lint
```

## 项目结构

```
src/
├── app/           # Next.js App Router（page.tsx、layout.tsx、globals.css）
├── components/    # React 组件（TodoApp.tsx、TodoItem.tsx）
├── hooks/         # 自定义 Hooks（useLocalStorage.ts）
└── types/         # TypeScript 类型定义（todo.ts）
public/            # 静态资源
dist/              # 构建输出（在 next.config.mjs 中配置）
```

## 架构说明

- **静态导出**：在 `next.config.mjs` 中配置了 `output: 'export'`。构建输出到 `dist/` 目录而非 `.next/`。
- **客户端组件**：所有交互组件都使用 `'use client'` 指令，因为应用使用静态导出且没有服务器。
- **状态管理**：使用自定义的 `useLocalStorage` Hook 将待办事项持久化到浏览器 localStorage。
- **路径别名**：`@/*` 映射到 `./src/*`（在 tsconfig.json 中配置）。
- **Tailwind CSS**：3.x 版本，使用自定义的紫罗兰/紫色配色方案。配置位于 `tailwind.config.ts`。

## 重要规则

- 本项目使用的 Next.js 与标准版本相比有一些破坏性变更。如果遇到不熟悉的 API，请阅读 `node_modules/next/dist/docs/` 中的相关指南。
- 所有 UI 文本均为简体中文。任何面向用户的字符串都应保持中文。
- 本应用纯客户端运行；不要添加服务端功能（如 API 路由、服务端组件）。
