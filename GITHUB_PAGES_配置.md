# 🌐 GitHub Pages 配置指南

## ⚠️ 重要说明

你的项目使用了客户端功能（localStorage、动态路由等），GitHub Pages 只支持静态文件，所以：

### 推荐方案：使用 Vercel（更适合 Next.js）

**Vercel 的优势**：
- ✅ Next.js 官方推荐
- ✅ 自动 HTTPS
- ✅ 全球 CDN
- ✅ 完全免费
- ✅ 支持服务端功能
- ✅ 自动部署（GitHub 推送自动部署）

**快速部署到 Vercel**：
1. 访问：https://vercel.com
2. 使用 GitHub 账号登录
3. 点击 "Add New Project"
4. 选择你的仓库：`ekko-zf/100days`
5. 点击 "Deploy"
6. 完成！会自动生成一个 URL，如：`https://100days-xxx.vercel.app`

---

## GitHub Pages 配置（如果坚持使用）

### 第一步：在 GitHub 启用 Pages

1. **访问仓库设置**
   - 打开：https://github.com/ekko-zf/100days/settings
   - 或：仓库页面 → Settings → Pages

2. **配置 Pages**
   - **Source**: 选择 "GitHub Actions"
   - 点击 "Save"

### 第二步：推送配置

我已经创建了 GitHub Actions workflow 文件，现在推送代码：

```bash
cd /Users/jud/Documents/257a/learning-garden
git add .
git commit -m "feat: 配置 GitHub Pages 部署"
git push
```

### 第三步：等待部署

1. 推送后，GitHub Actions 会自动运行
2. 访问：https://github.com/ekko-zf/100days/actions
3. 查看部署进度
4. 部署完成后，访问：`https://ekko-zf.github.io/100days/`

---

## 📝 注意事项

### GitHub Pages 的限制

1. **静态文件 only**：只支持静态 HTML/CSS/JS
2. **无服务端功能**：API Routes 不会工作
3. **路由问题**：可能需要特殊处理客户端路由
4. **Base Path**：URL 会是 `https://用户名.github.io/仓库名/`

### 已配置的内容

- ✅ GitHub Actions workflow（自动构建和部署）
- ✅ Next.js 静态导出配置
- ✅ Base path 配置（`/100days`）

### 可能需要调整的地方

1. **API Routes**：如果使用了 `/api/optimize`，在静态导出中不会工作
2. **动态路由**：可能需要调整
3. **图片优化**：已设置为 `unoptimized: true`

---

## 🚀 推荐：使用 Vercel 部署

**为什么推荐 Vercel**：
- Next.js 官方平台
- 零配置部署
- 自动 HTTPS
- 更好的性能
- 支持所有 Next.js 功能

**部署步骤**：
1. 访问：https://vercel.com
2. 用 GitHub 登录
3. 导入仓库 `ekko-zf/100days`
4. 点击 Deploy
5. 完成！

**访问地址**：
- 自动生成：`https://100days-xxx.vercel.app`
- 可以绑定自定义域名

---

## 📋 两种方案对比

| 特性 | GitHub Pages | Vercel |
|------|-------------|--------|
| 部署难度 | 中等（需要配置） | 简单（零配置） |
| Next.js 支持 | 有限（静态导出） | 完整支持 |
| API Routes | ❌ 不支持 | ✅ 支持 |
| 自动部署 | ✅ 支持 | ✅ 支持 |
| HTTPS | ✅ 自动 | ✅ 自动 |
| 自定义域名 | ✅ 支持 | ✅ 支持 |
| 免费额度 | ✅ 无限 | ✅ 充足 |

---

## 🎯 建议

**对于你的项目，强烈推荐使用 Vercel**，因为：
1. 你的项目有登录系统、API 路由等功能
2. Vercel 对 Next.js 支持更好
3. 部署更简单，只需几分钟
4. 功能更完整

**如果一定要用 GitHub Pages**：
- 需要移除或调整 API Routes
- 可能需要调整路由配置
- 功能可能受限

---

## 📞 需要帮助？

如果选择 Vercel，我可以帮你配置。
如果坚持使用 GitHub Pages，我可以帮你调整代码以适配静态导出。

