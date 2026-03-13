import { readFileSync, existsSync, readdirSync } from 'fs';
import { execSync } from 'child_process';

console.log('🔍 检查GitHub Pages部署配置');
console.log('===============================\n');

// 检查package.json
try {
  const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
  
  console.log('1. 检查package.json:');
  
  // 检查homepage字段
  if (packageJson.homepage && !packageJson.homepage.includes('your-username')) {
    console.log('   ✅ homepage字段已配置:', packageJson.homepage);
  } else {
    console.log('   ⚠️  homepage字段需要修改:');
    console.log('      当前:', packageJson.homepage);
    console.log('      请修改为: https://您的用户名.github.io/nobi-design-website/');
  }
  
  // 检查部署脚本
  if (packageJson.scripts && packageJson.scripts.deploy) {
    console.log('   ✅ 部署脚本已配置');
  } else {
    console.log('   ❌ 缺少部署脚本');
  }
  
  // 检查gh-pages依赖
  if (packageJson.devDependencies && packageJson.devDependencies['gh-pages']) {
    console.log('   ✅ gh-pages依赖已安装');
  } else {
    console.log('   ❌ 缺少gh-pages依赖，请运行: npm install gh-pages --save-dev');
  }
  
  console.log();
} catch (error) {
  console.log('❌ 无法读取package.json:', error.message);
}

// 检查vite.config.js
try {
  const viteConfig = readFileSync('vite.config.js', 'utf8');
  
  console.log('2. 检查vite.config.js:');
  
  if (viteConfig.includes("base: '/nobi-design-website/'")) {
    console.log('   ✅ base路径已正确配置');
  } else if (viteConfig.includes('base:')) {
    console.log('   ⚠️  base路径已配置但可能需要调整');
  } else {
    console.log('   ❌ 缺少base路径配置');
    console.log('      请在vite.config.js中添加: base: \'/nobi-design-website/\'');
  }
  
  console.log();
} catch (error) {
  console.log('❌ 无法读取vite.config.js:', error.message);
}

// 检查main.tsx路由配置
try {
  const mainTsx = readFileSync('src/main.tsx', 'utf8');
  
  console.log('3. 检查路由配置:');
  
  if (mainTsx.includes('HashRouter')) {
    console.log('   ✅ 已使用HashRouter (适用于GitHub Pages)');
  } else if (mainTsx.includes('BrowserRouter')) {
    console.log('   ⚠️  检测到BrowserRouter，GitHub Pages可能需要HashRouter');
  } else {
    console.log('   ❓ 未检测到路由配置');
  }
  
  console.log();
} catch (error) {
  console.log('❌ 无法读取src/main.tsx:', error.message);
}

// 检查dist目录（构建后）
try {
  const distExists = existsSync('dist');
  
  console.log('4. 检查构建目录:');
  
  if (distExists) {
    console.log('   ✅ dist目录存在');
    
    // 检查dist目录内容
    const distFiles = readdirSync('dist');
    const hasIndexHtml = distFiles.includes('index.html');
    const hasAssets = distFiles.some(file => file.includes('assets'));
    
    if (hasIndexHtml) {
      console.log('   ✅ index.html存在');
    } else {
      console.log('   ⚠️  dist目录中缺少index.html');
    }
    
    if (hasAssets) {
      console.log('   ✅ 资源文件存在');
    } else {
      console.log('   ⚠️  dist目录中缺少资源文件');
    }
  } else {
    console.log('   ℹ️  dist目录不存在，请先运行: npm run build');
  }
  
  console.log();
} catch (error) {
  console.log('   ℹ️  无法检查dist目录:', error.message);
}

// 检查Git配置
try {
  console.log('5. 检查Git配置:');
  
  try {
    const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();
    console.log('   ✅ 远程仓库已配置:', remoteUrl);
  } catch (error) {
    console.log('   ⚠️  未配置远程仓库或Git未初始化');
    console.log('      请运行以下命令配置:');
    console.log('      git init');
    console.log('      git remote add origin https://github.com/您的用户名/nobi-design-website.git');
  }
  
  console.log();
} catch (error) {
  console.log('   ℹ️  无法检查Git配置:', error.message);
}

// 总结
console.log('===============================');
console.log('📋 部署准备检查完成');
console.log('\n下一步操作:');
console.log('1. 确保所有✅检查通过');
console.log('2. 如有⚠️警告，请先解决');
console.log('3. 运行部署脚本:');
console.log('   Windows: 右键deploy.ps1 → 使用PowerShell运行');
console.log('   macOS/Linux: ./deploy.sh');
console.log('4. 访问GitHub仓库设置中启用Pages');
console.log('\n访问地址: https://您的用户名.github.io/nobi-design-website/');