# 诺比创意(天津)设计有限公司企业官网

## 项目概述
这是诺比创意(天津)设计有限公司的企业官方网站，采用现代Web技术栈构建，具备响应式设计和优雅的用户体验。

## 技术栈
- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **样式框架**: Tailwind CSS
- **UI组件**: Lucide图标
- **路由**: React Router 6
- **部署**: GitHub Pages

## 功能特性
✅ 响应式设计 - 适配所有设备尺寸  
✅ 现代UI设计 - 简约大气的企业风格  
✅ 四个核心页面 - 首页、关于我们、产品服务、联系我们  
✅ 快速加载 - 优化的性能表现  
✅ 易于维护 - 模块化组件结构  

## 页面结构
1. **首页** - 公司简介、核心服务、成功案例
2. **关于我们** - 公司历史、团队介绍、企业文化
3. **产品服务** - 平面设计、广告设计、室内设计等服务详情
4. **联系我们** - 联系表单、公司地址、联系方式

## 快速开始

### 1. 本地开发
```bash
# 克隆项目
git clone https://github.com/your-username/nobi-design-website.git

# 进入项目目录
cd nobi-design-website

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 2. 构建生产版本
```bash
# 构建项目
npm run build

# 预览构建结果
npm run preview
```

### 3. 部署到GitHub Pages
```bash
# 安装部署工具
npm install gh-pages --save-dev

# 配置部署脚本
# 确保package.json中包含正确的homepage字段

# 执行部署
npm run deploy
```

## 项目结构
```
nobi-design-website/
├── src/
│   ├── components/     # 可复用组件
│   │   ├── Navbar.tsx  # 导航栏
│   │   └── Footer.tsx  # 页脚
│   ├── pages/          # 页面组件
│   │   ├── HomePage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── ServicesPage.tsx
│   │   └── ContactPage.tsx
│   ├── config/         # 配置文件
│   │   └── companyInfo.ts
│   ├── styles/         # 样式文件
│   │   └── index.css
│   ├── App.tsx         # 主应用组件
│   └── main.tsx        # 应用入口
├── public/             # 静态资源
├── index.html          # HTML模板
├── package.json        # 项目配置
├── vite.config.js      # Vite配置
├── tailwind.config.js  # Tailwind配置
└── tsconfig.json       # TypeScript配置
```

## 配置说明

### 公司信息配置
所有公司信息集中配置在 `src/config/companyInfo.ts` 文件中：
```typescript
export const companyInfo = {
  name: "诺比创意(天津)设计有限公司",
  address: "天津市滨海新区开发区第三大街XX号",
  phone: "022-1234-5678",
  email: "contact@nobi-design.com",
  // ...其他配置
}
```

### 部署配置
GitHub Pages部署需要配置：
1. `package.json` 中的 `homepage` 字段
2. `vite.config.js` 中的 `base` 路径
3. 使用 `HashRouter` 而不是 `BrowserRouter`

## 自定义内容

### 修改公司信息
1. 编辑 `src/config/companyInfo.ts` 文件
2. 修改对应的字段值
3. 重新构建和部署

### 添加新页面
1. 在 `src/pages/` 目录创建新的页面组件
2. 在 `App.tsx` 中添加路由配置
3. 在导航栏中添加对应的链接

### 修改样式
1. 编辑 `src/styles/index.css` 文件
2. 修改Tailwind类名或添加自定义CSS
3. 使用响应式设计类名

## 部署指南

### GitHub Pages部署步骤
1. 在GitHub创建名为 `nobi-design-website` 的仓库
2. 将代码推送到GitHub仓库
3. 在GitHub仓库设置中启用GitHub Pages
4. 选择 `gh-pages` 分支作为部署源
5. 执行 `npm run deploy` 部署网站

### 访问地址
部署成功后，网站可通过以下地址访问：
```
https://your-username.github.io/nobi-design-website/
```

## 开发规范

### 代码规范
- 使用TypeScript进行类型检查
- 遵循React函数组件最佳实践
- 使用ES6+语法特性
- 保持组件单一职责原则

### 样式规范
- 优先使用Tailwind CSS类名
- 遵循响应式设计原则
- 保持颜色和间距的一致性
- 使用rem单位进行字体大小设置

### 提交规范
- 提交信息使用中文描述
- 遵循语义化版本控制
- 确保每次提交都是可构建的

## 技术支持

### 常见问题
1. **部署后页面空白** - 检查base路径配置
2. **样式不加载** - 确认CSS文件路径正确
3. **路由不工作** - 确保使用HashRouter
4. **图片不显示** - 将图片放在public目录中

### 获取帮助
- 查看GitHub Pages文档
- 参考Vite官方文档
- 查阅React官方指南
- 查看项目中的部署指南文档

## 许可证
MIT License

## 联系信息
如有问题或建议，请联系：
- 公司邮箱: contact@nobi-design.com
- 联系电话: 022-1234-5678
- 公司地址: 天津市滨海新区开发区第三大街XX号