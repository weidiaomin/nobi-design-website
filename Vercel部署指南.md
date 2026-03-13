# Vercel部署详细指南

本文档提供将诺比创意设计有限公司官网部署到Vercel的完整步骤。

## 🚀 **前置准备**

### 1. 需要的账号
- [ ] GitHub 账号
- [ ] Vercel 账号

### 2. 准备代码
- [ ] 确保项目代码完整
- [ ] 确保 `package.json` 文件存在
- [ ] 确保有 `.gitignore` 文件

## 📁 **步骤一：创建GitHub仓库**

### 1. 登录GitHub
访问 [github.com](https://github.com) 并登录

### 2. 创建新仓库
- 点击右上角 "+" → "New repository"
- 仓库名：`nobi-design-website`
- 描述：`诺比创意(天津)设计有限公司官网`
- 选择 **Public**（公开）
- **不要**勾选 "Initialize this repository with a README"
- 点击 "Create repository"

### 3. 获取仓库URL
创建成功后，复制仓库的HTTPS URL：
```
https://github.com/您的用户名/nobi-design-website.git
```

## 💻 **步骤二：推送代码到GitHub**

### 1. 在本地项目目录执行以下命令：

```bash
# 1. 初始化Git仓库（如果未初始化）
git init

# 2. 添加所有文件
git add .

# 3. 提交代码
git commit -m "初始提交: 诺比创意设计有限公司官网"

# 4. 添加远程仓库（替换下面的URL）
git remote add origin https://github.com/您的用户名/nobi-design-website.git

# 5. 推送代码
git branch -M main
git push -u origin main
```

### 2. 验证推送成功
- 刷新GitHub仓库页面
- 应该能看到所有项目文件
- 确认有 `package.json`、`src/`、`index.html` 等文件

## 🌐 **步骤三：Vercel部署**

### 1. 登录Vercel
访问 [vercel.com](https://vercel.com)
- 使用GitHub账号登录
- 授权Vercel访问GitHub仓库

### 2. 导入项目
- 点击 "Add New..." → "Project"
- 选择 "Import Git Repository"
- 选择 `nobi-design-website` 仓库
- 点击 "Import"

### 3. 配置项目
Vercel会自动检测项目类型：
- **框架预设**：Vite（应该自动识别）
- **构建命令**：`npm run build`
- **输出目录**：`dist`

**重要配置**：
- **Root Directory**：`./`（保持默认）
- **Build Command**：`npm run build`（保持默认）
- **Output Directory**：`dist`（保持默认）
- **Install Command**：`npm install`（保持默认）

### 4. 环境变量
通常不需要额外配置环境变量，保持默认即可。

### 5. 部署
- 点击 "Deploy"
- 等待3-5分钟构建完成

## ✅ **步骤四：验证部署**

### 1. 访问网站
部署完成后，Vercel会提供临时域名：
```
https://nobi-design-website.vercel.app
```

### 2. 测试功能
访问网站并测试：
- [ ] 首页加载正常
- [ ] 导航菜单工作正常
- [ ] 所有页面可访问
- [ ] 响应式设计正常
- [ ] 联系表单显示正常

### 3. 检查控制台
按F12打开开发者工具，检查：
- [ ] 没有JavaScript错误
- [ ] 没有404资源错误
- [ ] 控制台日志正常

## 🔗 **步骤五：自定义域名（可选）**

### 1. 购买域名
- 在阿里云、腾讯云、GoDaddy等购买域名
- 建议域名：`nobidesign.com` 或类似

### 2. 在Vercel添加域名
1. 进入Vercel项目仪表板
2. 点击 "Domains"
3. 输入您的域名（如 `nobidesign.com`）
4. 点击 "Add"

### 3. 配置DNS
Vercel会显示DNS配置信息：
- **方法A**：添加A记录指向Vercel的IP地址
- **方法B**：添加CNAME记录指向Vercel提供的地址

**推荐使用CNAME记录**：
- 记录类型：CNAME
- 主机记录：`www` 或 `@`
- 记录值：`cname.vercel-dns.com`

### 4. 等待DNS生效
DNS变更通常需要几分钟到几小时生效。

### 5. 配置HTTPS
Vercel会自动为自定义域名申请SSL证书。

## 🔄 **步骤六：持续部署（CI/CD）**

### 自动部署配置
每次向GitHub仓库推送代码时，Vercel会自动：
1. 拉取最新代码
2. 安装依赖
3. 构建项目
4. 部署到生产环境

### 手动触发部署
如果需要手动重新部署：
1. 进入Vercel项目仪表板
2. 点击 "Deployments"
3. 选择最新的部署
4. 点击 "Redeploy"

## 🛠 **常见问题解决**

### 问题1：构建失败
**可能原因**：
- 缺少依赖包
- TypeScript编译错误
- 配置文件错误

**解决方法**：
1. 查看Vercel构建日志
2. 本地运行 `npm run build` 测试
3. 确保 `package.json` 中所有依赖正确

### 问题2：网站空白
**可能原因**：
- 路由配置错误
- 资源路径错误
- JavaScript错误

**解决方法**：
1. 检查浏览器控制台错误
2. 确保 `vite.config.js` 配置正确
3. 检查路由配置

### 问题3：样式丢失
**可能原因**：
- CSS文件未正确加载
- Tailwind CSS配置错误

**解决方法**：
1. 检查CSS文件路径
2. 验证Tailwind配置
3. 检查构建输出中的CSS文件

### 问题4：图片不显示
**可能原因**：
- 图片路径错误
- 图片文件缺失
- 构建时未包含图片

**解决方法**：
1. 使用相对路径
2. 将图片放在 `public/` 目录
3. 检查构建后的 `dist/` 目录

## 📈 **高级配置**

### 1. 环境变量
在Vercel中设置环境变量：
- 进入项目设置 → "Environment Variables"
- 添加开发和生产环境变量

### 2. 性能优化
Vercel自动提供：
- ✅ 全球CDN
- ✅ 自动压缩
- ✅ 缓存优化
- ✅ HTTP/2支持

### 3. 监控和分析
- **Vercel Analytics**：内置流量分析
- **Google Analytics**：添加GA跟踪代码
- **Error Tracking**：集成Sentry等错误监控

### 4. 预览部署
每个Pull Request都会生成预览部署：
- 访问预览URL测试更改
- 不影响生产环境
- 团队成员可评论

## 🔒 **安全建议**

### 1. 保护敏感信息
- 不要在代码中硬编码API密钥
- 使用环境变量存储敏感信息
- 定期更新依赖包

### 2. 访问控制
- 限制GitHub仓库访问权限
- 定期审查Vercel团队成员
- 启用双因素认证

### 3. 备份策略
- 定期备份代码到本地
- 使用GitHub的代码保护功能
- 导出Vercel项目配置

## 📞 **技术支持**

### Vercel官方支持
- 文档：https://vercel.com/docs
- 社区：https://vercel.com/community
- 支持邮箱：support@vercel.com

### 国内替代方案
如果Vercel访问速度慢，可以考虑：
1. **腾讯云静态网站托管**
2. **阿里云OSS + CDN**
3. **Netlify**（类似Vercel）

### 开发团队支持
如需技术协助，可联系：
- 前端开发团队
- 网站维护服务商
- 云服务技术支持

## 📋 **部署检查清单**

部署前：
- [ ] 代码已推送到GitHub
- [ ] `package.json` 配置正确
- [ ] 本地 `npm run build` 成功
- [ ] 所有页面本地测试正常

部署后：
- [ ] 网站可访问
- [ ] 所有功能正常
- [ ] 移动端适配正常
- [ ] 性能符合预期
- [ ] 监控工具配置完成