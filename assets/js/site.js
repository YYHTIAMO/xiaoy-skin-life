import { articles, filterArticles, journeyEntries, methodCategories } from './content.js';

const fields = [
  ['经历', 'context'],
  ['行动', 'action'],
  ['变化', 'result'],
  ['体会', 'lesson']
];

export function renderJourney(target, entries) {
  const fragment = document.createDocumentFragment();

  entries.forEach((entry) => {
    const item = document.createElement('li');
    item.className = 'card';

    const stage = document.createElement('p');
    stage.className = 'eyebrow';
    stage.textContent = `${entry.year} · ${entry.age}`;
    item.append(stage);

    const title = document.createElement('h2');
    title.textContent = entry.title;
    item.append(title);

    for (const [label, key] of fields) {
      const paragraph = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = `${label}：`;
      paragraph.append(strong, entry[key]);
      item.append(paragraph);
    }

    fragment.append(item);
  });

  target.replaceChildren(fragment);
}

export function renderMethods(target, categories) {
  const fragment = document.createDocumentFragment();

  categories.forEach((category) => {
    const article = document.createElement('article');
    article.className = 'card method-card';
    article.id = category.id;

    const title = document.createElement('h2');
    title.textContent = category.title;
    const summary = document.createElement('p');
    summary.textContent = category.summary;
    const list = document.createElement('ul');
    for (const point of category.points) {
      const item = document.createElement('li');
      item.textContent = point;
      list.append(item);
    }
    const caution = document.createElement('p');
    caution.className = 'method-card__caution';
    const label = document.createElement('strong');
    label.textContent = '注意事项：';
    caution.append(label, category.caution);
    article.append(title, summary, list, caution);
    fragment.append(article);
  });

  target.replaceChildren(fragment);
}

const articleCategoryNames = { skincare: '护肤', emotion: '情绪', lifestyle: '生活' };

export function renderArticles(target, entries) {
  const fragment = document.createDocumentFragment();

  entries.forEach((entry) => {
    const article = document.createElement('article');
    article.className = 'card article-card';
    const category = document.createElement('p');
    category.className = 'eyebrow';
    category.textContent = articleCategoryNames[entry.category];
    const title = document.createElement('h2');
    title.textContent = entry.title;
    const excerpt = document.createElement('p');
    excerpt.textContent = entry.excerpt;
    article.append(category, title, excerpt);

    if (entry.status === 'published') {
      const link = document.createElement('a');
      link.className = 'text-link';
      link.href = `articles/${entry.slug}.html`;
      link.textContent = '阅读文章';
      article.append(link);
    } else {
      const status = document.createElement('span');
      status.className = 'article-card__status';
      status.textContent = '准备中';
      article.append(status);
    }
    fragment.append(article);
  });

  target.replaceChildren(fragment);
}

if (typeof document !== 'undefined') {
  const journey = document.querySelector('[data-journey]');
  if (journey) renderJourney(journey, journeyEntries);
  const methods = document.querySelector('[data-methods]');
  if (methods) renderMethods(methods, methodCategories);
  const articleList = document.querySelector('[data-articles]');
  const filters = document.querySelectorAll('[data-article-filter]');
  if (articleList) {
    renderArticles(articleList, articles);
    filters.forEach((button) => button.addEventListener('click', () => {
      filters.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      renderArticles(articleList, filterArticles(button.dataset.articleFilter));
    }));
  }
}
