# 发布指南

## 📋 发布前准备

### 1. 修改 package.json

将以下信息替换为你的实际信息：

```json
{
  "name": "@your-username/augment-skills",  // 改为你的 npm 用户名
  "author": "Your Name <your.email@example.com>",  // 改为你的信息
  "repository": {
    "url": "https://github.com/YOUR_USERNAME/augment-skills.git"  // 改为你的仓库地址
  }
}
```

### 2. 修改 LICENSE

将 `[Your Name]` 替换为你的真实姓名。

### 3. 修改 README.md

将所有 `YOUR_USERNAME` 替换为你的 GitHub 用户名。

---

## 🚀 发布到 GitHub

### 步骤 1: 初始化 Git 仓库

```bash
cd augment-skills-publish
git init
git add .
git commit -m "Initial commit: Augment Skills Collection"
```

### 步骤 2: 创建 GitHub 仓库

1. 访问 https://github.com/new
2. 仓库名称: `augment-skills`
3. 描述: `一套用于 AI 辅助开发的 Augment Skills 集合`
4. 选择 Public
5. 不要勾选 "Initialize with README"（我们已经有了）
6. 点击 "Create repository"

### 步骤 3: 推送到 GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/augment-skills.git
git branch -M main
git push -u origin main
```

---

## 📦 发布到 npm

### 步骤 1: 登录 npm

```bash
npm login
```

输入你的 npm 用户名、密码和邮箱。

### 步骤 2: 发布

```bash
npm publish --access public
```

如果包名不带 `@` 前缀，可以直接：

```bash
npm publish
```

### 步骤 3: 验证发布

访问 https://www.npmjs.com/package/@your-username/augment-skills

---

## 🔄 更新版本

修改代码后，更新版本并重新发布：

```bash
# 补丁版本（bug 修复）
npm version patch

# 次要版本（新功能）
npm version minor

# 主要版本（破坏性更改）
npm version major

# 推送到 GitHub
git push --follow-tags

# 发布到 npm
npm publish
```

---

## ✅ 发布后的使用方式

### 从 npm 安装

```bash
# 安装单个 skill
npx @your-username/augment-skills install accessibility-checker

# 安装所有 skills
npx @your-username/augment-skills install-all
```

### 从 GitHub 安装

```bash
# 克隆仓库
git clone https://github.com/YOUR_USERNAME/augment-skills.git

# 手动复制
cp -r augment-skills/skills/accessibility-checker .augment/skills/
```

---

## 📝 维护建议

1. **版本管理**: 遵循语义化版本规范
2. **更新日志**: 在 README.md 中添加 CHANGELOG 部分
3. **问题跟踪**: 及时回复 GitHub Issues
4. **文档完善**: 为每个 skill 添加详细的使用示例
5. **社区贡献**: 欢迎其他开发者提交 PR

---

## 🎯 推广建议

1. 在 Augment 社区分享
2. 在 Reddit/Twitter 发布
3. 写一篇博客介绍这些 skills
4. 在相关项目的 README 中提及

