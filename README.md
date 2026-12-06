# 鱼窝深处 · 杀丁鱼的小窝文档站

VitePress 构建。本文档由腾讯智能文档迁移而来。

## 本地预览（可选）

1. 安装 Node.js LTS（nodejs.org）
2. 在本文件夹运行：npm install
3. npm run docs:dev → 打开 http://localhost:5173

## 上线（Cloudflare Pages）

1. 把整个文件夹推到 GitHub 仓库
2. Cloudflare 后台 → Workers 和 Pages → Pages → 创建项目 → 连接该仓库
3. 构建设置：
   - 构建命令：npm run docs:build
   - 输出目录：docs/.vitepress/dist
4. 项目设置 → 自定义域 → 添加 killerdine.com

以后改内容：直接在 GitHub 网页上编辑 docs/ 里的 .md 文件并提交，
Cloudflare 会自动重新构建，约一分钟后生效。
图片放在 docs/public/images/<页面名>/，正文引用 /images/<页面名>/xxx.png。

## 改站点结构（导航/侧边栏）

编辑 docs/.vitepress/config.mts，sidebar 数组里每项就是一组菜单，
改 text 改菜单名，改 link 改指向，整组换位置就整段搬。
