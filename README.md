# 🌸 小张的学习花园

一个专为女朋友精心打造的个人学习笔记管理系统，包含笔记管理、文件夹分类、打卡奖励、娱乐放松等功能。

## ✨ 功能特性

### 📝 笔记管理
- 富文本编辑器（基于 TipTap）
- 笔记分类和文件夹管理
- 笔记拖拽整理
- 笔记删除功能
- 自动保存

### 📁 文件夹系统
- 创建、重命名、删除文件夹
- 支持嵌套文件夹
- 笔记拖拽到文件夹
- 文件夹内新建笔记

### 🎮 娱乐中心
- 雨天放松功能
- 实时生成的雨声
- 雨景动画
- 轻音乐播放（可配置）

### 🏆 奖励系统
- 每日打卡
- 连续打卡记录
- 打卡热力图
- 奖励机制

### 🔐 登录系统
- 浪漫的登录界面
- 认识天数显示
- 密码保护

## 🚀 快速开始

### 安装依赖

```bash
npm install
# 或
pnpm install
```

### 运行开发服务器

```bash
npm run dev
# 或
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 登录信息

- 用户名：`xiaozhang`
- 密码：`20250807`

## 📦 技术栈

- **框架**: Next.js 16 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **编辑器**: TipTap
- **动画**: Framer Motion
- **UI组件**: Radix UI + shadcn/ui
- **状态管理**: Zustand
- **存储**: LocalStorage

## 📁 项目结构

```
learning-garden/
├── src/
│   ├── app/              # Next.js 页面
│   │   ├── editor/       # 编辑器页面
│   │   ├── entertainment/ # 娱乐中心
│   │   ├── login/        # 登录页面
│   │   └── rewards/      # 奖励系统
│   ├── components/       # React 组件
│   │   ├── auth/         # 认证组件
│   │   ├── editor/       # 编辑器组件
│   │   ├── folder/       # 文件夹组件
│   │   └── ...
│   ├── lib/              # 工具函数
│   │   ├── storage/      # 存储管理
│   │   └── ...
│   └── types/            # TypeScript 类型
└── public/               # 静态资源
```

## 🔧 配置

### AI 功能（可选）

如果需要使用 AI 格式化功能，需要配置 API Key：

1. 创建 `.env.local` 文件
2. 添加以下内容之一：
   ```
   GROQ_API_KEY=你的Groq_API_Key
   # 或
   QWEN_API_KEY=你的通义千问API_Key
   # 或
   ZHIPU_API_KEY=你的智谱AI_API_Key
   ```

详细配置指南请查看：
- `GROQ_SETUP.md` - Groq API 配置
- `国产AI配置指南.md` - 国产 AI 配置

### 轻音乐配置

在 `src/components/entertainment/RainyRelax.tsx` 中配置音乐 URL：

```typescript
const musicList = [
  {
    id: 1,
    title: '轻柔钢琴',
    url: '/music/piano.mp3', // 将音乐文件放在 public/music/ 目录
    artist: '放松音乐',
  },
  // ...
];
```

## 📝 使用说明

### 创建笔记
1. 点击侧边栏的"新建笔记"按钮
2. 或在文件夹的"..."菜单中选择"新建文件"

### 整理笔记
1. 拖拽笔记到文件夹进行分类
2. 点击文件夹展开/折叠
3. 使用文件夹菜单管理文件夹

### 删除笔记
1. 悬停在笔记上
2. 点击"..."按钮
3. 选择"删除"

## 🎨 设计特点

- **简约大气**：Apple 风格设计
- **浪漫元素**：粉色主题，100天纪念
- **流畅动画**：Framer Motion 动画效果
- **响应式设计**：适配各种屏幕尺寸

## 📄 许可证

本项目为个人项目，仅供学习使用。

## 💝 特别说明

这个项目是专为女朋友打造的学习笔记系统，包含了浪漫的元素和贴心的功能设计。

---

Made with ❤️ for 小张
