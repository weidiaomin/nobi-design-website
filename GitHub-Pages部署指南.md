# GitHub Pages 部署指南

## 概述
本指南详细说明如何将诺比创意(天津)设计有限公司企业官网部署到GitHub Pages。GitHub Pages是完全免费的静态网站托管服务，适合展示型企业官网。

## 部署前准备

### 1. 注册GitHub账号
如果您还没有GitHub账号，请访问 [GitHub官网](https://github.com) 注册一个免费账号。

### 2. 安装Git工具
下载并安装Git工具：
- Windows: [Git for Windows](https://git-scm.com/download/win)
- macOS: `brew install git`
- Linux: `sudo apt install git`

### 3. 配置Git
```bash
# 设置用户名和邮箱
git config --global user.name "您的姓名"
git config --global user.email "您的邮箱@example.com"
```

## 部署步骤

### 步骤1：创建GitHub仓库
1. 登录GitHub账号
2. 点击右上角"+"号 → "New repository"
3. 填写仓库信息：
   - Repository name: `nobi-design-website` (或您喜欢的名称)
   - Description: 诺比创意(天津)设计有限公司企业官网
   - 选择Public（公开）
   - **重要：不要初始化README文件**
4. 点击"Create repository"

### 步骤2：配置项目部署设置

#### 修改package.json
```json
{
  "name": "nobi-design-website",
  "version": "1.0.0",
  "homepage": "https://您的用户名.github.io/nobi-design-website/",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

#### 安装gh-pages部署工具
```bash
npm install gh-pages --save-dev
```

### 步骤3：初始化Git仓库
```bash
# 进入项目目录
cd nobi-design-website

# 初始化Git仓库
git init

# 添加所有文件到暂存区
git add .

# 提交初始版本
git commit -m "初始提交：诺比创意企业官网"

# 连接到远程GitHub仓库
git remote add origin https://github.com/您的用户名/nobi-design-website.git

# 推送代码到GitHub
git push -u origin main
```

**注意**：如果GitHub默认分支是"master"而不是"main"，请使用：
```bash
git push -u origin master
```

### 步骤4：配置GitHub Pages
1. 在GitHub仓库页面，点击"Settings"（设置）
2. 在左侧菜单找到"Pages"选项
3. 在"Source"部分：
   - 选择"Deploy from a branch"
   - 选择"gh-pages"分支
   - 点击"Save"
4. 等待几分钟，GitHub会显示部署完成的URL

### 步骤5：执行部署
```bash
# 执行部署命令
npm run deploy
```

这个命令会：
1. 执行 `npm run build` 构建生产版本
2. 将构建好的 `dist` 目录推送到 `gh-pages` 分支
3. 触发GitHub Pages自动部署

### 步骤6：访问网站
部署完成后，您的网站将在以下地址访问：
```
https://您的用户名.github.io/nobi-design-website/
```

## 配置说明

### vite.config.js配置
需要配置base路径：
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/nobi-design-website/',
  plugins: [react()]
})
```

### 路由配置
由于GitHub Pages不支持客户端路由回退，需要配置Hash路由或使用404重定向。

当前项目已使用Hash路由配置：
```typescript
// src/main.tsx
import { HashRouter as Router } from 'react-router-dom'
```

## 内容修改指南

### 1. 修改公司信息
编辑文件：`src/config/companyInfo.ts`
```typescript
export const companyInfo = {
  name: "诺比创意(天津)设计有限公司",
  // 修改其他信息...
}
```

### 2. 修改后重新部署
```bash
# 修改内容后
git add .
git commit -m "更新公司信息"
git push origin main

# 重新部署
npm run deploy
```

## 常见问题解决

### 问题1：部署后页面空白
**原因**：路径配置不正确
**解决方案**：
1. 检查 `vite.config.js` 中的 `base` 配置
2. 确保package.json中的 `homepage` 字段正确
3. 重新执行 `npm run deploy`

### 问题2：CSS样式不加载
**原因**：资源路径问题
**解决方案**：
```javascript
// vite.config.js
export default defineConfig({
  base: '/nobi-design-website/',
  // ...
})
```

### 问题3：GitHub Pages不更新
**原因**：缓存或部署延迟
**解决方案**：
1. 等待5-10分钟
2. 清除浏览器缓存
3. 确认gh-pages分支有最新代码

### 问题4：图片不显示
**原因**：图片路径问题
**解决方案**：
1. 将图片放在 `public` 目录中
2. 使用绝对路径：`/nobi-design-website/images/xxx.jpg`

## 自动化部署脚本（可选）

创建 `deploy.sh` 脚本：
```bash
#!/bin/bash
echo "开始部署到GitHub Pages..."

# 构建项目
npm run build

# 部署到gh-pages分支
npm run deploy

echo "部署完成！"
echo "访问地址：https://您的用户名.github.io/nobi-design-website/"
```

## 优势与限制

### 优势
- ✅ 完全免费
- ✅ 无需服务器运维
- ✅ 自动SSL证书
- ✅ GitHub生态集成
- ✅ 支持自定义域名

### 限制
- ⚠️ 仅支持静态内容
- ⚠️ 每月有带宽限制（100GB）
- ⚠️ 不支持服务器端代码
- ⚠️ 需要GitHub账号

## 自定义域名

### 添加自定义域名
1. 在GitHub仓库Settings → Pages → Custom domain
2. 输入您的域名（如：www.nobi-design.com）
3. 在域名服务商添加CNAME记录：
   ```
   CNAME www → 您的用户名.github.io
   ```

### 配置HTTPS
GitHub Pages会自动为自定义域名提供免费的SSL证书。

## 技术支持

如果您遇到问题：
1. 检查GitHub Pages文档
2. 查看项目控制台输出
3. 确保所有配置步骤正确
4. 如有需要，可以联系开发者获取帮助

---

**部署状态**：等待配置和执行
**预计完成时间**：15-20分钟
**访问地址**：配置完成后将自动生成