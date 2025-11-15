# Groq API 配置说明

## 什么是 Groq？
Groq 提供免费的 AI API，速度快且完全免费，非常适合文档格式化这种简单任务。

## 获取免费 API Key

1. 访问 https://console.groq.com/
2. 使用 Google/GitHub 账号登录（无需信用卡）
3. 点击 "API Keys" 创建新的 API Key
4. 复制 API Key

## 配置步骤

1. 在项目根目录创建 `.env.local` 文件
2. 添加以下内容：
   ```
   GROQ_API_KEY=your_groq_api_key_here
   ```
3. 重启开发服务器：
   ```bash
   npm run dev
   ```

## 注意事项

- Groq API 完全免费，但有速率限制（通常足够使用）
- 如果不配置 API Key，系统会自动使用基础格式化功能
- API Key 请妥善保管，不要提交到 Git 仓库

## 免费额度

- 每分钟 30 次请求
- 每天足够用于文档格式化任务
