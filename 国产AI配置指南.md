# 国产 AI API 配置指南

## 🚀 推荐使用国产 AI（国内访问更快）

系统支持多个 AI 服务商，优先使用国产 AI，国内访问速度更快！

---

## 方案一：通义千问（阿里云）- 推荐 ⭐

### 优点
- ✅ 国内访问速度快
- ✅ 有免费额度
- ✅ 响应速度快
- ✅ 中文理解好

### 获取 API Key

1. **访问阿里云控制台**
   - 打开：https://dashscope.console.aliyun.com/
   - 或搜索"阿里云百炼平台"

2. **注册/登录**
   - 使用阿里云账号登录
   - 如果没有账号，先注册（需要实名认证）

3. **开通服务**
   - 在控制台找到"模型服务灵积"
   - 开通"通义千问"服务

4. **获取 API Key**
   - 点击"API-KEY 管理"
   - 创建新的 API Key
   - 复制 API Key（格式类似：`sk-xxxxxxxxxxxxx`）

5. **配置到项目**
   - 在项目根目录创建 `.env.local` 文件
   - 添加：
     ```
     QWEN_API_KEY=你的通义千问API_Key
     ```

### 免费额度
- 新用户有免费额度
- 具体额度请查看阿里云控制台

---

## 方案二：智谱 AI（GLM）- 推荐 ⭐

### 优点
- ✅ 国内访问速度快
- ✅ 有免费额度
- ✅ API 简单易用

### 获取 API Key

1. **访问智谱 AI 官网**
   - 打开：https://open.bigmodel.cn/
   - 或搜索"智谱 AI 开放平台"

2. **注册/登录**
   - 使用手机号或邮箱注册
   - 完成注册

3. **获取 API Key**
   - 登录后进入"控制台"
   - 点击"API Keys"
   - 创建新的 API Key
   - 复制 API Key

4. **配置到项目**
   - 在项目根目录创建 `.env.local` 文件
   - 添加：
     ```
     ZHIPU_API_KEY=你的智谱AI_API_Key
     ```

### 免费额度
- 新用户有免费额度
- 具体额度请查看智谱 AI 控制台

---

## 方案三：Groq（备用）

如果国产 AI 不可用，可以使用 Groq（国外服务，可能较慢）

1. 访问：https://console.groq.com/
2. 使用 Google/GitHub 登录
3. 创建 API Key
4. 配置：
   ```
   GROQ_API_KEY=你的Groq_API_Key
   ```

---

## 📝 配置示例

在 `.env.local` 文件中，你可以配置多个 API Key（系统会按优先级使用）：

```bash
# 优先使用通义千问（推荐）
QWEN_API_KEY=sk-xxxxxxxxxxxxx

# 如果通义千问不可用，使用智谱 AI
ZHIPU_API_KEY=你的智谱AI_Key

# 如果都不行，使用 Groq（备用）
GROQ_API_KEY=你的Groq_Key
```

**系统会按以下顺序尝试：**
1. 通义千问（QWEN_API_KEY）
2. 智谱 AI（ZHIPU_API_KEY）
3. Groq（GROQ_API_KEY）
4. 如果都没有，使用基础格式化

---

## ⚙️ 使用步骤

1. **选择一个 AI 服务商**（推荐通义千问或智谱 AI）
2. **获取 API Key**（按照上面的步骤）
3. **创建 `.env.local` 文件**（在项目根目录）
4. **添加 API Key**（格式：`QWEN_API_KEY=你的key`）
5. **重启开发服务器**：
   ```bash
   npm run dev
   ```
6. **测试**：在编辑器中点击"AI 智能优化"

---

## 💡 提示

- **不配置也能用**：如果不配置任何 API Key，系统会自动使用基础格式化，效果相同
- **国内推荐**：通义千问或智谱 AI，访问速度快
- **免费使用**：这些服务都有免费额度，足够日常使用
- **安全提示**：`.env.local` 文件已在 `.gitignore` 中，不会被提交到 Git

---

## 🎯 快速开始

**最简单的配置方式：**

1. 访问 https://dashscope.console.aliyun.com/
2. 注册/登录阿里云账号
3. 开通通义千问服务
4. 获取 API Key
5. 在项目根目录创建 `.env.local`，添加：
   ```
   QWEN_API_KEY=你的key
   ```
6. 重启服务器，完成！

