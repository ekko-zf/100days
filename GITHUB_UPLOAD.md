# 上传到 GitHub 指南

## 📋 步骤说明

### 第一步：在 GitHub 上创建仓库

1. 登录 GitHub：访问 https://github.com
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库信息：
   - **Repository name**: `learning-garden` (或你喜欢的名字)
   - **Description**: `小张的学习花园 - 个人笔记管理系统`
   - **Visibility**: 选择 Public（公开）或 Private（私有）
   - **不要**勾选 "Initialize this repository with a README"（我们已经有了）
4. 点击 "Create repository"

### 第二步：添加远程仓库并推送

创建仓库后，GitHub 会显示一个页面，上面有仓库的 URL，类似：
```
https://github.com/你的用户名/learning-garden.git
```

然后运行以下命令（将 URL 替换为你的实际仓库地址）：

```bash
# 添加远程仓库
git remote add origin https://github.com/你的用户名/learning-garden.git

# 推送代码到 GitHub
git push -u origin main
```

### 第三步：验证

推送成功后，刷新 GitHub 页面，你应该能看到所有代码文件。

---

## 🔐 如果遇到认证问题

如果推送时要求输入用户名和密码，你需要使用 **Personal Access Token** 而不是密码：

1. 访问：https://github.com/settings/tokens
2. 点击 "Generate new token" → "Generate new token (classic)"
3. 设置：
   - Note: `learning-garden`
   - Expiration: 选择过期时间（建议 90 天或更长）
   - 勾选 `repo` 权限
4. 点击 "Generate token"
5. 复制生成的 token（只显示一次，请保存好）
6. 推送时：
   - Username: 你的 GitHub 用户名
   - Password: 粘贴刚才复制的 token

---

## 📝 后续更新代码

以后每次修改代码后，使用以下命令更新 GitHub：

```bash
# 添加所有更改
git add .

# 提交更改
git commit -m "描述你的更改"

# 推送到 GitHub
git push
```

---

## ⚠️ 注意事项

1. **不要提交敏感信息**：`.env.local` 文件已经在 `.gitignore` 中，不会被上传
2. **API Key 安全**：确保 API Key 等敏感信息不会出现在代码中
3. **定期备份**：GitHub 是一个很好的备份方式

