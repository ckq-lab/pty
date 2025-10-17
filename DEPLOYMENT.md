# 🚀 GitHub 部署指南

## 步骤 1: 创建 GitHub 仓库

1. 访问 [GitHub](https://github.com) 并登录你的账户
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 输入仓库名称（例如：`minesweeper-game`）
4. 选择 "Public"（公开）以便使用 GitHub Pages
5. 勾选 "Add a README file"（可选）
6. 点击 "Create repository"

## 步骤 2: 上传项目文件

### 方法一：通过 GitHub 网页界面

1. 在仓库页面，点击 "uploading an existing file"
2. 将以下文件拖拽到上传区域：
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
3. 在底部输入提交信息，例如："Initial commit: 扫雷游戏"
4. 点击 "Commit changes"

### 方法二：使用 Git 命令行

```bash
# 初始化 Git 仓库
git init

# 添加文件
git add .

# 提交更改
git commit -m "Initial commit: 扫雷游戏"

# 添加远程仓库（替换为你的仓库URL）
git remote add origin https://github.com/你的用户名/仓库名.git

# 推送到 GitHub
git push -u origin main
```

## 步骤 3: 启用 GitHub Pages

1. 在仓库页面，点击 "Settings" 标签
2. 在左侧菜单中，找到 "Pages" 选项
3. 在 "Source" 部分，选择 "Deploy from a branch"
4. 选择分支（通常是 `main` 或 `master`）
5. 选择文件夹（选择 `/ (root)`）
6. 点击 "Save"

## 步骤 4: 访问你的游戏

等待几分钟后，你的扫雷游戏将在以下地址可用：
```
https://你的用户名.github.io/仓库名
```

## 📝 注意事项

- 确保所有文件都在仓库的根目录下
- 主页面必须命名为 `index.html`
- GitHub Pages 通常需要几分钟时间来部署
- 如果遇到问题，可以检查仓库的 "Actions" 标签页查看部署状态

## 🔧 自定义域名（可选）

如果你有自己的域名，可以在 GitHub Pages 设置中配置自定义域名：

1. 在 Pages 设置中，输入你的域名
2. 在你的域名服务商处添加 CNAME 记录，指向 `你的用户名.github.io`
3. 在仓库根目录创建 `CNAME` 文件，内容为你的域名

## 🎉 完成！

你的扫雷游戏现在已经成功部署到 GitHub Pages 上了！可以分享给朋友一起游玩。
