# Groq API Key 获取指南

## 📝 详细步骤

### 第一步：访问 Groq 官网
1. 打开浏览器，访问：**https://console.groq.com/**
2. 或者直接搜索 "Groq Console"

### 第二步：注册/登录账号
1. 点击页面右上角的 **"Sign In"** 或 **"Get Started"** 按钮
2. 选择登录方式：
   - **Google 账号登录**（推荐，最简单）
   - **GitHub 账号登录**
   - 或者使用邮箱注册
3. **重要**：无需信用卡，完全免费！

### 第三步：创建 API Key
1. 登录后，点击左侧菜单的 **"API Keys"**（API 密钥）
2. 或者直接访问：**https://console.groq.com/keys**
3. 点击 **"Create API Key"** 或 **"创建 API 密钥"** 按钮
4. 输入一个名称（比如：learning-garden）
5. 点击 **"Submit"** 或 **"提交"**
6. **重要**：立即复制 API Key！它只会显示一次，关闭后就看不到了
7. 如果忘记了，可以删除旧的，重新创建一个

### 第四步：配置到项目中
1. 在项目根目录（`learning-garden` 文件夹）创建 `.env.local` 文件
2. 在文件中添加：
   ```
   GROQ_API_KEY=你刚才复制的API_Key
   ```
   例如：
   ```
   GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
3. 保存文件

### 第五步：重启开发服务器
1. 停止当前的开发服务器（按 `Ctrl + C`）
2. 重新启动：
   ```bash
   npm run dev
   ```
   或
   ```bash
   pnpm dev
   ```

### 第六步：测试
1. 打开编辑器页面
2. 输入一些文本
3. 点击"优化格式" → 选择"AI 智能优化"
4. 点击"AI 智能优化"按钮
5. 如果配置成功，会使用 AI 优化；如果未配置，会自动使用基础格式化

---

## ⚠️ 注意事项

1. **API Key 安全**：
   - 不要将 API Key 提交到 Git 仓库
   - `.env.local` 文件已经在 `.gitignore` 中，不会被提交
   - 不要分享你的 API Key 给他人

2. **免费额度**：
   - Groq 提供免费使用
   - 每分钟 30 次请求（足够使用）
   - 每天有足够的免费额度

3. **如果遇到问题**：
   - 检查 `.env.local` 文件是否在项目根目录
   - 检查 API Key 是否正确（没有多余空格）
   - 确保重启了开发服务器
   - 检查控制台是否有错误信息

---

## 🎯 快速检查清单

- [ ] 已访问 https://console.groq.com/
- [ ] 已登录/注册账号
- [ ] 已创建 API Key
- [ ] 已复制 API Key
- [ ] 已创建 `.env.local` 文件
- [ ] 已在文件中添加 `GROQ_API_KEY=你的key`
- [ ] 已重启开发服务器
- [ ] 已测试 AI 优化功能

---

## 💡 提示

- 如果不配置 API Key，AI 优化功能会自动使用基础格式化，效果相同
- 配置 API Key 后，可以获得更好的 AI 优化效果
- API Key 是免费的，可以随时创建和删除

