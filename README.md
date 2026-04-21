# Augment Skills Collection

一套用于 AI 辅助开发的 Augment Skills 集合，涵盖代码质量、文档生成、RAG 优化、UI 设计等多个方面。

## 📦 包含的 Skills

| Skill | 描述 | 适用场景 |
|-------|------|----------|
| [accessibility-checker](./skills/accessibility-checker) | UI 可访问性检查清单 | React/Vue 项目 UI 开发 |
| [auto-doc-generator](./skills/auto-doc-generator) | 自动文档生成规则 | 任何需要维护文档的项目 |
| [mcp-debugger](./skills/mcp-debugger) | MCP 增强调试指南 | 使用 MCP 的项目 |
| [mcp-skills-guide](./skills/mcp-skills-guide) | MCP 技能包使用指南 | MCP 集成项目 |
| [module-navigator](./skills/module-navigator) | 模块导航地图 | 大型 Python 项目 |
| [project-checklist](./skills/project-checklist) | 项目检查清单 | 任何项目的开发流程规范 |
| [rag-standards](./skills/rag-standards) | RAG 架构强制规范 | RAG/向量数据库项目 |
| [rag-tuner](./skills/rag-tuner) | RAG 系统调优指南 | RAG 性能优化 |
| [ui-design-system](./skills/ui-design-system) | UI 设计规范 | TailwindCSS 项目 |

## 🚀 快速安装

### 安装所有 skills（推荐）

```bash
# 克隆仓库
git clone https://github.com/juzhang-sama/juzhangskills.git

# 运行安装脚本
cd juzhangskills
npm run install-all
```

### 安装单个 skill

```bash
# 安装到当前项目（workspace）
npx @juzhang-sama/juzhangskills install accessibility-checker

# 安装到全局（user）
npx @juzhang-sama/juzhangskills install accessibility-checker --global
```

### 手动安装

```bash
# 复制到项目
cp -r skills/accessibility-checker .augment/skills/

# 或复制到全局
cp -r skills/accessibility-checker ~/.augment/skills/
```

## 📖 使用方法

安装后，AI 会自动读取这些 skills 并在相关场景下应用规范。例如：

- 修改 UI 组件时，会自动检查 `accessibility-checker` 规范
- 提交代码前，会根据 `project-checklist` 进行检查
- 编写 RAG 代码时，会遵循 `rag-standards` 的强制规范

## 🛠️ 自定义

每个 skill 都可以根据项目需求修改：

1. 复制 skill 到项目的 `.augment/skills/` 目录
2. 编辑 `SKILL.md` 文件
3. AI 会优先使用项目级别的 skill

## 📝 贡献指南

欢迎提交 PR 添加新的 skills 或改进现有 skills！

### 创建新 skill

1. 在 `skills/` 目录下创建新文件夹
2. 添加 `SKILL.md` 文件，包含以下结构：

```markdown
---
name: Skill Name
description: 简短描述
---

# Skill 标题

> 详细说明

## 使用场景

## 规范内容
```

3. 提交 PR

## 📄 许可证

MIT License

## 🔗 相关链接

- [Augment 官方文档](https://docs.augmentcode.com)
- [问题反馈](https://github.com/juzhang-sama/juzhangskills/issues)

