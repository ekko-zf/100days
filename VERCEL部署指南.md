# 🚀 Vercel 部署指南

## 📋 部署步骤

### 第一步：访问 Vercel 并登录

1. **访问 Vercel 官网**
   - 打开：https://vercel.com
   - 点击右上角 "Sign Up" 或 "Log In"

2. **使用 GitHub 登录（推荐）**
   - 点击 "Continue with GitHub"
   - 授权 Vercel 访问你的 GitHub 账号
   - 这样之后可以自动部署

---

### 第二步：导入项目

1. **添加新项目**
   - 登录后，在 Dashboard 页面
   - 点击 "Add New Project" 或 "Import Project" 按钮

2. **选择仓库**
   - 在仓库列表中找到 `ekko-zf/100days`
   - 如果没有显示，点击 "Adjust GitHub App Permissions" 调整权限
   - 点击仓库旁边的 "Import" 按钮

---

### 第三步：配置项目

1. **项目设置**
   - **Project Name**: `100days`（或你喜欢的名字）
   - **Framework Preset**: 应该自动检测为 "Next.js"
   - **Root Directory**: 保持默认（`./`）
   - **Build Command**: `npm run build`（自动填充）
   - **Output Directory**: `.next`（自动填充）
   - **Install Command**: `npm install`（自动填充）

2. **环境变量（可选）**
   - 如果你的项目需要 API Key，可以在这里添加：
   - 点击 "Environment Variables"
   - 添加：
     - Name: `GROQ_API_KEY`（如果需要）
     - Value: 你的 API Key
     - 选择环境：Production、Preview、Development

3. **其他设置**
   - 其他保持默认即可
   - 点击 "Deploy" 按钮

---

### 第四步：等待部署

1. **部署过程**
   - Vercel 会自动开始构建和部署
   - 你可以看到实时的构建日志
   - 通常需要 1-3 分钟

2. **部署成功**
   - 看到 "Congratulations" 页面
   - 会显示你的网站地址，如：`https://100days-xxx.vercel.app`
   - 点击 "Visit" 按钮即可访问

---

### 第五步：访问网站

部署完成后，你会获得：

- **生产环境地址**：`https://100days-xxx.vercel.app`
- **自定义域名**：可以绑定自己的域名（可选）

---

## 🔄 自动部署

配置完成后，**每次你推送代码到 GitHub**，Vercel 会自动：
1. 检测到新的提交
2. 自动构建新版本
3. 部署到生产环境
4. 发送通知（如果配置了）

---

## 🎯 后续操作

### 查看部署状态

- 访问：https://vercel.com/dashboard
- 点击项目 `100days`
- 可以看到所有的部署记录

### 查看部署日志

- 在项目页面，点击某个部署
- 可以查看详细的构建日志
- 如果有错误，日志会显示问题

### 回滚到旧版本

- 在部署列表中，找到之前的版本
- 点击 "..." → "Promote to Production"
- 可以快速回滚

---

## ⚙️ 环境变量配置

如果需要配置 API Key 等敏感信息：

1. **在 Vercel Dashboard**
   - 项目 → Settings → Environment Variables
   - 添加变量：
     - Name: `GROQ_API_KEY`
     - Value: 你的 API Key
     - Environment: 选择适用的环境

2. **重新部署**
   - 添加环境变量后，需要重新部署
   - 点击 "Deployments" → "Redeploy"

---

## 🌐 自定义域名（可选）

### 添加自定义域名

1. **在 Vercel Dashboard**
   - 项目 → Settings → Domains
   - 点击 "Add Domain"
   - 输入你的域名（如：`learning-garden.com`）

2. **配置 DNS**
   - 按照 Vercel 的提示配置 DNS 记录
   - 通常是添加 CNAME 记录
   - 等待 DNS 生效（可能需要几分钟到几小时）

3. **SSL 证书**
   - Vercel 会自动为你的域名申请 SSL 证书
   - 通常是免费的，自动续期

---

## 📊 监控和分析

### 查看访问统计

- 项目 → Analytics
- 可以看到访问量、性能等数据
- 需要开启（可能需要升级到 Pro，但免费版也有基础功能）

---

## 🆘 常见问题

### 构建失败

1. **检查构建日志**
   - 在部署详情页面查看错误信息
   - 常见问题：
     - 依赖安装失败
     - 类型错误
     - 构建配置错误

2. **本地测试构建**
   ```bash
   npm run build
   ```
   - 如果本地构建失败，Vercel 上也会失败
   - 先在本地修复问题

### 环境变量未生效

- 确保变量名称正确
- 确保选择了正确的环境（Production/Preview/Development）
- 添加环境变量后需要重新部署

### 网站无法访问

- 检查域名是否正确
- 检查 DNS 配置
- 查看部署状态是否为 "Ready"

---

## ✅ 部署清单

部署前确认：

- [ ] 代码已推送到 GitHub
- [ ] 本地可以正常构建：`npm run build`
- [ ] 没有构建错误
- [ ] 环境变量已配置（如果需要）
- [ ] Vercel 账号已注册并登录

---

## 🎉 完成！

部署成功后，你的网站就可以通过 Vercel 提供的 URL 访问了！

**访问地址示例**：
- `https://100days-xxx.vercel.app`

以后每次推送代码，Vercel 会自动部署新版本！

---

## 💡 小贴士

1. **预览部署**：每次 Pull Request 也会自动创建预览部署
2. **分支部署**：可以配置不同分支部署到不同环境
3. **性能优化**：Vercel 自动优化图片、代码分割等
4. **全球 CDN**：网站自动部署到全球节点，访问速度更快

