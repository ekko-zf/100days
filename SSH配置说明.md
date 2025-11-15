# 🔐 SSH 密钥配置指南

## 你的 SSH 公钥

请复制下面的公钥内容，添加到 GitHub：

---

## 📋 添加到 GitHub 的步骤

### 1. 复制公钥

公钥内容应该在上面显示了，格式类似：
```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ekko-zf@github
```

### 2. 访问 GitHub 设置

1. 访问：https://github.com/settings/keys
2. 点击 "New SSH key" 按钮（右上角）

### 3. 填写信息

- **Title**: 填写一个描述性的名称，如：`MacBook Pro` 或 `开发电脑`
- **Key type**: 选择 `Authentication Key`（默认）
- **Key**: 粘贴刚才复制的公钥内容（整个内容，包括 `ssh-ed25519` 开头）

### 4. 添加密钥

点击 "Add SSH key" 按钮

### 5. 验证连接

添加成功后，回到终端运行：

```bash
ssh -T git@github.com
```

如果看到：
```
Hi ekko-zf! You've successfully authenticated, but GitHub does not provide shell access.
```

说明配置成功！

---

## 🚀 配置远程仓库并推送

添加 SSH 密钥到 GitHub 后，运行：

```bash
cd /Users/jud/Documents/257a/learning-garden

# 将远程仓库改为 SSH 地址
git remote set-url origin git@github.com:ekko-zf/100days.git

# 推送代码
git push -u origin main
```

---

## ✅ 验证步骤

1. ✅ SSH 密钥已生成
2. ⏳ 公钥已添加到 GitHub（需要你手动操作）
3. ⏳ SSH 连接已验证
4. ⏳ 代码已推送

