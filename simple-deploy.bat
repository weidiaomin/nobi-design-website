@echo off
echo =========================================
echo   GitHub Pages 快速部署脚本
echo   诺比创意(天津)设计有限公司
echo =========================================
echo.

echo 步骤1: 构建项目...
call npm run build
if errorlevel 1 (
    echo 构建失败!
    pause
    exit /b 1
)

echo.
echo 步骤2: 检查构建结果...
if not exist "dist\index.html" (
    echo 错误: dist目录中没有index.html文件
    pause
    exit /b 1
)

echo.
echo 步骤3: 部署到GitHub Pages...
echo 注意: 部署需要以下条件:
echo 1. 您已创建GitHub仓库: nobi-design-website
echo 2. 您已配置远程仓库: git remote add origin https://github.com/weidiaomin/nobi-design-website.git
echo 3. 您已登录GitHub账号
echo.
echo 是否已经满足以上条件? (Y/N)
set /p choice=
if /i "%choice%" neq "Y" (
    echo.
    echo 请先完成以下步骤:
    echo 1. 访问 https://github.com 并登录
    echo 2. 创建名为 nobi-design-website 的仓库
    echo 3. 运行以下命令配置远程仓库:
    echo    git remote add origin https://github.com/weidiaomin/nobi-design-website.git
    echo    git push -u origin main
    echo.
    pause
    exit /b 0
)

echo.
echo 正在部署...
call npm run deploy

if errorlevel 1 (
    echo.
    echo 部署失败! 可能的原因:
    echo 1. 没有配置远程仓库
    echo 2. GitHub账号未登录
    echo 3. 没有仓库的推送权限
    echo.
    pause
    exit /b 1
)

echo.
echo =========================================
echo   部署成功!
echo   您的网站将在几分钟内可用
echo.
echo   访问地址:
echo   https://weidiaomin.github.io/nobi-design-website/
echo =========================================
echo.
pause