import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { articles, filterArticles, journeyEntries, methodCategories } from '../assets/js/content.js';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

const hexToRgb = (hex) => hex.match(/[\da-f]{2}/gi).map((value) => Number.parseInt(value, 16) / 255);
const luminance = (hex) => {
  const [r, g, b] = hexToRgb(hex).map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (foreground, background) => {
  const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
};

test('首页包含已确认的品牌文案与五个导航入口', async () => {
  const html = await read('index.html');
  assert.match(html, /小Y的皮肤与生活/);
  assert.match(html, /一位30岁女建筑师的8年战痘记录/);
  assert.match(html, /从压力痘，到重新喜欢自己的脸/);
  for (const path of ['index.html', 'journey.html', 'methods.html', 'articles.html', 'about.html']) {
    assert.match(html, new RegExp(`href=["']${path.replace('.', '\\.')}["']`));
  }
});

test('首页稳定期肖像使用本地 SVG 占位图', async () => {
  const svg = await read('assets/images/portrait-current-placeholder.svg');
  assert.match(svg, /<svg[\s>]/);
  assert.match(svg, /稳定期肖像/);
});

test('普通文字、链接与按钮颜色组合至少达到 WCAG AA 4.5:1', async () => {
  const css = await read('assets/css/tokens.css');
  const tokens = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[\da-f]{6})/gi)].map((match) => [match[1], match[2]]));
  for (const [foreground, background] of [
    ['ink', 'paper'], ['muted', 'paper'], ['rose', 'paper'], ['sage', 'paper'],
    ['white', 'rose'], ['white', 'sage'], ['ink', 'white'], ['muted', 'white'],
  ]) assert.ok(contrast(tokens[foreground], tokens[background]) >= 4.5, `${foreground} on ${background} contrast is ${contrast(tokens[foreground], tokens[background]).toFixed(2)}:1`);
});

test('首页只采用已确认的23岁以来经历表述', async () => {
  const html = await read('index.html');
  assert.match(html, /23岁—现在/);
  for (const experience of ['考研', '读研', '论文', '失眠', '情感压力']) assert.match(html, new RegExp(experience));
  assert.doesNotMatch(html, /2018—现在|项目加班后(?:的)?第一次爆痘/);
});

test('首页展示稳定期、23岁阶段与调整期三张本地阶段图片', async () => {
  const html = await read('index.html');
  for (const [path, label] of [
    ['assets/images/portrait-current-placeholder.svg', '稳定期'],
    ['assets/images/portrait-age-23-placeholder.svg', '23岁阶段'],
    ['assets/images/portrait-adjustment-placeholder.svg', '调整期'],
  ]) {
    assert.match(html, new RegExp(`<img[^>]+src=["']${path.replaceAll('/', '\\/')}["'][^>]+alt=["'][^"']+`));
    assert.match(html, new RegExp(`<figcaption[^>]*>[^<]*${label}`));
    await assert.doesNotReject(() => read(path));
  }
});

test('有序卡片网格重置默认列表缩进', async () => {
  const css = await read('assets/css/pages.css');
  assert.match(css, /ol\.card-grid\s*\{[^}]*padding(?:-inline|-left)\s*:\s*0\s*;/s);
});

test('依赖脚本渲染的历程与方法页提供 noscript 降级提示', async () => {
  for (const page of ['journey.html', 'methods.html']) {
    const html = await read(page);
    assert.match(html, /<noscript>[\s\S]*?请启用 JavaScript[\s\S]*?<\/noscript>/);
  }
});

test('时间轴覆盖23岁开始与三个改善维度', () => {
  assert.equal(journeyEntries[0].age, '23岁');
  assert.ok(journeyEntries.length >= 5);
  const text = JSON.stringify(journeyEntries);
  assert.match(text, /刷酸/);
  assert.match(text, /压力|情绪/);
  assert.match(text, /饮食|运动/);
  for (const entry of journeyEntries) {
    for (const key of ['year', 'age', 'title', 'context', 'action', 'result', 'lesson']) assert.ok(entry[key]);
  }
});

test('时间轴准确区分考研下巴痘、研一反复和论文刷酸爆发期', () => {
  const text = JSON.stringify(journeyEntries);
  assert.match(text, /考研[\s\S]*下巴痘/);
  assert.match(text, /被录取|研一/);
  assert.match(text, /写论文|论文写作/);
  assert.match(text, /刷酸后的爆发期/);
  assert.doesNotMatch(text, /考研爆痘/);
});

test('历程页展示七张研一照片和一张论文刷酸爆发期照片', async () => {
  const html = await read('journey.html');
  const graduatePaths = Array.from({ length: 7 }, (_, index) =>
    `assets/images/journey/graduate-year-one-${String(index + 1).padStart(2, '0')}.jpg`
  );
  for (const path of graduatePaths) {
    assert.match(html, new RegExp(path.replaceAll('/', '\\/')));
    await assert.doesNotReject(() => read(path));
  }
  const flarePath = 'assets/images/journey/thesis-acid-flare.jpg';
  assert.match(html, new RegExp(flarePath.replaceAll('/', '\\/')));
  assert.match(html, /刷酸后的爆发期/);
  await assert.doesNotReject(() => read(flarePath));
});

test('时间轴渲染函数可作为模块接口导入', async () => {
  const { renderJourney } = await import('../assets/js/site.js');
  assert.equal(typeof renderJourney, 'function');
});

test('方法页包含三个维度且每类都有注意事项', async () => {
  assert.deepEqual(methodCategories.map((item) => item.id), ['skincare', 'emotion', 'lifestyle']);
  assert.ok(methodCategories.every((item) => item.caution.length > 20));
  const about = await read('about.html');
  assert.match(about, /个人经历/);
  assert.match(about, /不能替代|不替代/);
  assert.match(about, /皮肤科|就医/);
});

test('文章只使用允许的栏目并可正确筛选', () => {
  const allowed = new Set(['skincare', 'emotion', 'lifestyle']);
  assert.ok(articles.length >= 6);
  assert.ok(articles.every((article) => allowed.has(article.category)));
  assert.ok(filterArticles('emotion').every((article) => article.category === 'emotion'));
  assert.deepEqual(filterArticles('all'), articles);
});

test('未完成文章标记为草稿且文章页不产生失效链接', async () => {
  assert.ok(articles.every((article) => article.status === 'draft'));
  const html = await read('articles.html');
  assert.match(html, /data-article-filter/);
  assert.match(html, /准备中/);
  assert.doesNotMatch(html, /href=["'][^"']*articles\//);
});

test('五个页面存在且本地 href 和 src 目标有效', async () => {
  const pages = ['index.html', 'journey.html', 'methods.html', 'articles.html', 'about.html'];
  for (const page of pages) {
    const html = await read(page);
    const refs = [...html.matchAll(/(?:href|src)=["'](?!https?:|#|mailto:)([^"']+)["']/g)].map((m) => m[1]);
    for (const ref of refs) {
      const clean = ref.split('#')[0].split('?')[0];
      if (clean) await assert.doesNotReject(() => read(clean));
    }
  }
});

test('三类照片占位图均明确标注且 Pages 工作流上传仓库根目录', async () => {
  const placeholders = [
    ['assets/images/portrait-current-placeholder.svg', '稳定期肖像'],
    ['assets/images/portrait-age-23-placeholder.svg', '23岁阶段照片'],
    ['assets/images/portrait-adjustment-placeholder.svg', '调整期照片'],
  ];
  for (const [path, label] of placeholders) assert.match(await read(path), new RegExp(label));

  const workflow = await read('.github/workflows/pages.yml');
  for (const action of [
    'actions/checkout@v4',
    'actions/configure-pages@v5',
    'actions/upload-pages-artifact@v3',
    'actions/deploy-pages@v4',
  ]) assert.match(workflow, new RegExp(action));
  assert.match(workflow, /path:\s*\.\/?(?:\s|$)/);
});
