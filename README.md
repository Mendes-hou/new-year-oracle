# 岁签 · 2027 新年箴言抽签（GitHub Pages 版）

**在线地址：<https://mendes-hou.github.io/new-year-oracle/>**

一个纯静态、无需服务器的新年箴言抽签网页：填写昵称、星座、生肖，经过 4.4–7.7 秒随机时长的「深思」动画后，从 1000 句原创祝福、远景与向上生长类箴言中，抽出一张与个人信息相关的专属卡牌。

## 已包含的功能

- 昵称、星座、生肖三项专属档案，手机与桌面端自适应
- 随机等待动画：星盘旋转、匹配线索逐条点亮、进度百分比
- 1000 句原创箴言，优先同时匹配星座主题与生肖意象，再优先匹配昵称字面意象
- 乐道金色图形标识 + 原版三只羊插画的新年卡牌，带虹彩、流光与金色粒子
- 默认收起的「看不懂？点这里看白话解读」：白话释义、重点意象、带昵称的新岁祝愿
- 双面翻折签：正面保留原三羊卡；翻到背面是一只与签文相合的「守签羊」（12 只吉祥物全部接入），支持真 3D 左右拖动、正面 / 右侧 / 背面 / 左侧 / 转一圈，以及自动慢转、眨眼与摆尾
- 守签羊匹配：按签文主题 + 句中意象词 + 昵称意象综合打分，并在签意与结果标签里写明「为什么是它」
- 「收下这张签」按卡面布局绘制干净的 1080px 宽 PNG，不依赖 html2canvas
- 再抽一签、复制签文、重新填写档案

## 目录结构

```text
index.html                   # 页面入口（含内联 CSS、JS、1000 句箴言与 12 只守签羊数据）
assets/three-sheep.png       # 三只羊位图（卡牌正面）
assets/onvo-gold.png         # 金色乐道图形标识（无文字）
assets/three.min.js          # Three.js r160（3D 引擎依赖，同域加载）
assets/keepers-engine.js     # 守签羊真 3D 建模与姿态引擎
assets/keepers/01..12-*.webp # 12 只守签羊的三视图贴图（正 / 侧 / 背，按需加载）
.nojekyll                    # 关闭 Jekyll 处理，可选
README.md                    # 本说明
```

页面没有第三方 CDN、外部字体或跨域请求，所有脚本与图片均与本页面同域加载。

## 发布到 GitHub Pages

1. 登录 GitHub（没有账号先注册），点击右上角「+」→「New repository」。
2. 仓库名建议填 `new-year-oracle`，可见性选择 **Public**，点击「Create repository」。
3. 在新仓库页面点击「uploading an existing file」，把本目录中的 `index.html`、`assets` 文件夹和（可选）`.nojekyll` 拖进去，等待上传完成后点击「Commit changes」。
   - 请确保 `index.html` 在仓库根目录，而不是被放进某个子文件夹。
   - 网页里已经写的是相对路径 `assets/three-sheep.png` 和 `assets/onvo-gold.png`，不要改动目录层级。
4. 打开仓库的 **Settings → Pages**。
5. 在 **Build and deployment** 中：Source 选择 **Deploy from a branch**；Branch 选择 **main**，目录选择 **/(root)**，点击 **Save**。
6. 等待约 1–3 分钟，刷新 Pages 页面，顶部会出现访问地址：
   - `https://mendes-hou.github.io/new-year-oracle/`
7. 用这个地址打开并分享即可。电脑关机后仍然可访问。

## 本地预览

在 Windows PowerShell 中进入本目录后运行：

```powershell
python -m http.server 8130 --bind 127.0.0.1
```

然后打开 <http://127.0.0.1:8130/>。请使用本地 HTTP 预览，不要直接双击 HTML；浏览器对 `file://` 本地图片有跨域限制，直接双击时守签羊会退回静态立绘（不会 3D 转动），也影响「收下这张签」的 Canvas 导出。GitHub Pages 线上地址没有这个限制。

## 更新内容

以后要改箴言、匹配规则、样式或素材，直接修改 `index.html` 或替换 `assets` 中同名图片，提交到 GitHub 仓库的 `main` 分支，Pages 会自动重新部署。