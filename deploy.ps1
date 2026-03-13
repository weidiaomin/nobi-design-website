# =========================================
#   GitHub Pages 部署脚本 (PowerShell版)
#   诺比创意(天津)设计有限公司
# =========================================

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "   GitHub Pages 部署脚本" -ForegroundColor Cyan
Write-Host "   诺比创意(天津)设计有限公司" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

# 检查是否安装了Git
try {
    $gitVersion = git --version
    Write-Host "✓ Git已安装: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ 错误: Git未安装" -ForegroundColor Red
    Write-Host "请先安装Git: https://git-scm.com/downloads" -ForegroundColor Yellow
    exit 1
}

# 检查是否安装了Node.js和npm
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js已安装: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ 错误: Node.js未安装" -ForegroundColor Red
    Write-Host "请先安装Node.js: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

try {
    $npmVersion = npm --version
    Write-Host "✓ npm已安装: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ 错误: npm未安装" -ForegroundColor Red
    exit 1
}

Write-Host "`n✓ 环境检查通过" -ForegroundColor Green

# 1. 安装依赖
Write-Host "`n步骤1: 安装项目依赖..." -ForegroundColor Cyan
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ 依赖安装失败" -ForegroundColor Red
    exit 1
}
Write-Host "✓ 依赖安装完成" -ForegroundColor Green

# 2. 安装部署工具
Write-Host "`n步骤2: 安装部署工具..." -ForegroundColor Cyan
npm install gh-pages --save-dev

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ 部署工具安装失败" -ForegroundColor Red
    exit 1
}
Write-Host "✓ 部署工具安装完成" -ForegroundColor Green

# 3. 构建项目
Write-Host "`n步骤3: 构建生产版本..." -ForegroundColor Cyan
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ 项目构建失败" -ForegroundColor Red
    exit 1
}
Write-Host "✓ 项目构建完成" -ForegroundColor Green

# 4. 配置Git
Write-Host "`n步骤4: 配置Git..." -ForegroundColor Cyan
if (!(Test-Path ".git")) {
    Write-Host "初始化Git仓库..." -ForegroundColor Yellow
    git init
    git add .
    git commit -m "初始提交: 诺比创意企业官网"
} else {
    Write-Host "更新Git仓库..." -ForegroundColor Yellow
    git add .
    git commit -m "更新: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
}

# 5. 检查远程仓库配置
Write-Host "`n步骤5: 检查远程仓库配置..." -ForegroundColor Cyan
try {
    $remoteUrl = git remote get-url origin
    Write-Host "✓ 远程仓库已配置: $remoteUrl" -ForegroundColor Green
} catch {
    Write-Host "✗ 未配置远程仓库" -ForegroundColor Red
    Write-Host "`n请先执行以下步骤：" -ForegroundColor Yellow
    Write-Host "1. 在GitHub创建仓库: nobi-design-website" -ForegroundColor Yellow
    Write-Host "2. 添加远程仓库: git remote add origin https://github.com/your-username/nobi-design-website.git" -ForegroundColor Yellow
    Write-Host "3. 推送代码: git push -u origin main" -ForegroundColor Yellow
    Write-Host "`n然后重新运行此脚本" -ForegroundColor Yellow
    exit 1
}

# 6. 部署到GitHub Pages
Write-Host "`n步骤6: 部署到GitHub Pages..." -ForegroundColor Cyan
Write-Host "即将部署到远程仓库..." -ForegroundColor Yellow
Write-Host "部署过程可能需要1-3分钟..." -ForegroundColor Yellow

$choice = Read-Host "`n是否继续部署？(y/n)"
if ($choice -eq 'y' -or $choice -eq 'Y') {
    Write-Host "执行部署命令..." -ForegroundColor Cyan
    npm run deploy
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "✗ 部署失败" -ForegroundColor Red
        Write-Host "请检查：" -ForegroundColor Yellow
        Write-Host "1. 是否配置了正确的homepage字段" -ForegroundColor Yellow
        Write-Host "2. 是否已经登录GitHub账号" -ForegroundColor Yellow
        Write-Host "3. 是否有仓库的推送权限" -ForegroundColor Yellow
        exit 1
    }
    
    Write-Host "`n✓ 部署成功！" -ForegroundColor Green
    Write-Host "=========================================" -ForegroundColor Cyan
    Write-Host "   部署完成！" -ForegroundColor Cyan
    Write-Host "   您的网站将在几分钟内可用" -ForegroundColor Cyan
    Write-Host "`n   访问地址:" -ForegroundColor Cyan
    Write-Host "   https://your-username.github.io/nobi-design-website/" -ForegroundColor Magenta
    Write-Host "=========================================" -ForegroundColor Cyan
} else {
    Write-Host "`n部署已取消" -ForegroundColor Yellow
}

# 7. 提示用户注意事项
Write-Host "`n部署后注意事项：" -ForegroundColor Yellow
Write-Host "1. 首次部署需要等待5-10分钟才能访问" -ForegroundColor Yellow
Write-Host "2. 确保GitHub仓库Settings → Pages中选择了gh-pages分支" -ForegroundColor Yellow
Write-Host "3. 如有自定义域名需求，可在GitHub Pages设置中配置" -ForegroundColor Yellow
Write-Host "4. 修改内容后重新运行此脚本即可更新网站" -ForegroundColor Yellow