# 小Y的皮肤与生活

静态个人网站，内容分为历程、有效方法、文章和关于我。

## 本地预览

```bash
npm test
npm run serve
```

浏览器访问 `http://localhost:4173`。

## 更新文章目录

文章元数据统一维护在 `assets/js/content.js` 的 `articles` 数组中。栏目只能使用 `skincare`、`emotion` 或 `lifestyle`；正文未完成时保持 `status: 'draft'`，页面只显示“准备中”，不会生成链接。正文页面确实存在后，才可将状态改为 `published`，对应路径为 `articles/<slug>.html`。

新增或调整内容后运行 `npm test`，并在本地预览中检查全部栏目筛选结果和草稿状态。

## 上线前验证

1. 运行 `npm test`，确认五个页面及其本地 `href`、`src` 目标均有效。
2. 运行 `npm run serve`，分别以 360×800、768×1024、1440×900 视口检查导航、时间轴、文章筛选、图片替代文字和横向溢出。
3. 当前三类人物图均为明确标注的低饱和占位图；替换真实照片前需确认照片可公开，并保留准确的替代文字。

## GitHub Pages 发布

`.github/workflows/pages.yml` 会在 `main` 分支推送后上传仓库根目录并部署到 GitHub Pages。首次发布前，在仓库 **Settings → Pages** 中将 Source 设为 **GitHub Actions**；工作流成功后，逐页复查五个页面和移动端导航。
