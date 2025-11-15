# 📚 将项目推送到 GitHub 的标准流程

## 完整流程步骤

### 第一步：在 GitHub 上创建仓库

1. **登录 GitHub**
   - 访问：https://github.com
   - 登录你的账号

2. **创建新仓库**
   - 点击右上角 "+" 按钮
   - 选择 "New repository"

3. **填写仓库信息**
   - **Repository name**: 输入仓库名称（如：`learning-garden`）
   - **Description**: 填写描述（可选）
   - **Visibility**: 
     - Public（公开）- 所有人都能看到
     - Private（私有）- 只有你能看到
   - **重要**：❌ **不要**勾选以下选项：
     - ❌ Add a README file
     - ❌ Add .gitignore
     - ❌ Choose a license
   （因为这些你已经有了）

4. **创建仓库**
   - 点击绿色的 "Create repository" 按钮
   - GitHub 会显示一个页面，包含仓库的 URL

---

### 第二步：准备本地代码

#### 2.1 检查 .gitignore 文件

确保 `.gitignore` 文件包含了应该忽略的文件：

```gitignore
# 依赖文件
node_modules/

# 构建文件
.next/
out/
build/

# 环境变量（重要！）
.env*
.env.local

# 系统文件
.DS_Store

# IDE 配置（可选）
.vscode/
.idea/

# 日志文件
*.log

# 其他
.vercel
*.tsbuildinfo
```

#### 2.2 初始化 Git 仓库（如果还没初始化）

```bash
cd /Users/jud/Documents/257a/learning-garden
git init
```

#### 2.3 添加文件到 Git

```bash
# 添加所有文件
git add .

# 或者添加特定文件
git add src/ public/ package.json
```

#### 2.4 提交代码

```bash
git commit -m "feat: 初始提交 - 学习花园项目"
```

**提交信息规范**：
- `feat:` - 新功能
- `fix:` - 修复bug
- `docs:` - 文档更新
- `style:` - 代码格式
- `refactor:` - 重构
- `test:` - 测试
- `chore:` - 构建/工具

---

### 第三步：添加远程仓库

#### 3.1 查看远程仓库（如果有）

```bash
git remote -v
```

#### 3.2 添加远程仓库

**方法一：使用 HTTPS（需要认证）**

```bash
git remote add origin https://github.com/你的用户名/仓库名.git
```

**方法二：使用 SSH（推荐，更安全）**

```bash
git remote add origin git@github.com:你的用户名/仓库名.git
```

#### 3.3 如果远程仓库已存在，更新它

```bash
git remote set-url origin https://github.com/你的用户名/仓库名.git
# 或
git remote set-url origin git@github.com:你的用户名/仓库名.git
```

---

### 第四步：推送代码到 GitHub

#### 4.1 使用 HTTPS 推送（需要认证）

**如果使用 HTTPS，推送时会要求认证：**

```bash
# 推送代码
git push -u origin main

# 或者如果分支名是 master
git push -u origin master
```

**认证方式**：
1. **用户名**：你的 GitHub 用户名
2. **密码**：使用 **Personal Access Token**（不是账号密码）

#### 4.2 使用 SSH 推送（推荐）

**需要先配置 SSH 密钥**：

1. **检查是否已有 SSH 密钥**
   ```bash
   ls -al ~/.ssh
   ```

2. **生成 SSH 密钥（如果没有）**
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   # 按回车接受默认路径
   # 可以设置密码（可选，推荐）
   ```

3. **复制公钥**
   ```bash
   cat ~/.ssh/id_ed25519.pub
   # 复制输出的内容
   ```

4. **添加到 GitHub**
   - 访问：https://github.com/settings/keys
   - 点击 "New SSH key"
   - Title: 填写名称（如：`MacBook`）
   - Key: 粘贴刚才复制的公钥
   - 点击 "Add SSH key"

5. **测试 SSH 连接**
   ```bash
   ssh -T git@github.com
   # 应该显示：Hi 你的用户名! You've successfully authenticated...
   ```

6. **推送代码**
   ```bash
   git push -u origin main
   ```

---

### 第五步：验证上传

1. **访问仓库页面**
   - 打开：`https://github.com/你的用户名/仓库名`
   - 应该能看到所有代码文件

2. **检查文件**
   - 确认所有重要文件都已上传
   - 确认 `.env*` 文件没有上传（安全！）
   - 确认 `node_modules/` 没有上传

---

## 🔐 Personal Access Token 创建方法（HTTPS 方式）

如果使用 HTTPS 推送，需要创建 Personal Access Token：

1. **访问 Token 设置**
   - 访问：https://github.com/settings/tokens
   - 或：Settings → Developer settings → Personal access tokens → Tokens (classic)

2. **创建新 Token**
   - 点击 "Generate new token" → "Generate new token (classic)"

3. **设置 Token**
   - **Note**: 填写描述（如：`learning-garden-repo`）
   - **Expiration**: 选择过期时间（建议 90 天或更长）
   - **权限**：勾选 `repo`（完整权限）
     - ✅ repo（完整权限）
     - ✅ workflow（如果需要 Actions）

4. **生成并复制 Token**
   - 点击 "Generate token"
   - **重要**：立即复制 token（只显示一次！）
   - 格式类似：`ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

5. **使用 Token**
   - 推送时，**密码**输入框粘贴 token
   - 不是输入 GitHub 账号密码！

---

## 📋 完整的命令清单

### 第一次推送

```bash
# 1. 进入项目目录
cd /Users/jud/Documents/257a/learning-garden

# 2. 检查 git 状态
git status

# 3. 添加所有文件
git add .

# 4. 提交代码
git commit -m "feat: 初始提交"

# 5. 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/仓库名.git

# 6. 推送代码
git push -u origin main
```

### 后续更新

```bash
# 1. 查看更改
git status

# 2. 添加更改
git add .

# 3. 提交更改
git commit -m "feat: 添加新功能"

# 4. 推送到 GitHub
git push
```

---

## ⚠️ 常见问题

### 1. 分支名不匹配

如果提示分支名不匹配：

```bash
# 查看当前分支
git branch

# 如果当前是 master，推送到 main
git push -u origin master:main

# 或者重命名分支
git branch -M main
git push -u origin main
```

### 2. 认证失败（403 错误）

**可能原因**：
- Token 权限不足（需要 `repo` 权限）
- Token 已过期
- 使用了错误的 token

**解决方法**：
- 创建新的 token，确保勾选 `repo` 权限
- 检查 token 是否过期

### 3. 推送冲突

如果远程仓库有内容（如 README），需要先拉取：

```bash
git pull origin main --allow-unrelated-histories
# 解决冲突后
git push -u origin main
```

### 4. 大文件问题

如果文件太大，GitHub 不允许：

```bash
# 检查大文件
find . -type f -size +50M

# 添加到 .gitignore
echo "大文件名" >> .gitignore
git rm --cached 大文件名
git commit -m "chore: 移除大文件"
```

---

## 🎯 推荐流程总结

### 最简单的流程（推荐）

1. **在 GitHub 创建空仓库**
2. **本地执行**：
   ```bash
   cd 项目目录
   git init
   git add .
   git commit -m "初始提交"
   git branch -M main
   git remote add origin https://github.com/用户名/仓库名.git
   git push -u origin main
   ```
3. **输入用户名和 token（如果使用 HTTPS）**

### 最安全的流程（推荐）

1. **配置 SSH 密钥**（一次性设置）
2. **后续推送都用 SSH**，无需每次输入密码

---

## 📝 检查清单

推送前确认：

- [ ] `.gitignore` 已配置正确
- [ ] `.env*` 文件已忽略
- [ ] `node_modules/` 已忽略
- [ ] 敏感信息已移除
- [ ] 代码已提交（`git commit`）
- [ ] 远程仓库地址正确
- [ ] Token 权限正确（或 SSH 已配置）

---

## 🎉 完成！

推送成功后，你的代码就安全地保存在 GitHub 上了！

每次更新代码：
```bash
git add .
git commit -m "描述你的更改"
git push
```

