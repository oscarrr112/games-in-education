const fs = require('node:fs');
const path = require('node:path');
const eventSite = require('./src/app.js');

const read = file => fs.readFileSync(path.join(__dirname, 'src', file), 'utf8');
// Images are copied next to the pages (assets/) and loaded as separate files,
// so the browser can cache them and both language pages share them.
const outputAssets = path.join(__dirname, 'assets');
fs.rmSync(outputAssets, {recursive: true, force: true});
fs.mkdirSync(outputAssets);
const image = file => {
  fs.copyFileSync(path.join(__dirname, 'src', 'assets', file), path.join(outputAssets, file));
  return 'assets/' + file;
};
const inlineJSON = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const siteData = JSON.parse(read('content.json'));
const style = read('styles.css');
const assets = {
  hero: image('hero.jpg', 'jpeg'),
  notebook: image('notebook.jpg', 'jpeg'),
  building: image('building.jpg', 'jpeg'),
  portraits: {
    liu: image('liu.jpg', 'jpeg'),
    daniel: image('daniel.jpg', 'jpeg'),
    antti: image('antti.jpg', 'jpeg'),
    mette: image('mette.jpg', 'jpeg'),
    polina: image('polina.jpg', 'jpeg')
  },
  cartridges: [
    image('book_12404351.png', 'png'),
    image('magic-book_2778520.png', 'png'),
    image('videogame_14750515.png', 'png'),
    image('study_7252829.png', 'png')
  ],
  venue: image('stamp_4352499.png', 'png')
};
const localizedText = (language, {en, zh}) => `<span data-text-en="${escapeHTML(en)}" data-text-zh="${escapeHTML(zh)}">${escapeHTML(language === 'zh' ? zh : en)}</span>`;
const localeCodes = {en: 'en', zh: 'zh-CN'};
const eventPages = {en: 'index.html', zh: 'index-zh.html'};
const studentPages = {en: 'student-research.html', zh: 'student-research-zh.html'};
const languageScript = read('language.js');
const universityLogo = image('uppsala-university.svg', 'svg+xml');
const conferenceLogo = image('conference.png', 'png');

// Text and poster shown when the link is shared (Discord, WhatsApp, ...).
// Those services need full URLs, not relative paths.
const siteUrl = 'https://oscarrr112.github.io/games-in-education/';
const shareImage = {url: siteUrl + image('share.jpg'), width: 1200, height: 800};
const share = {
  en: {
    title: 'Games in Education: Can games really help us learn?',
    description: 'Friday 11 December, 09:00–12:00 CET / 16:00–19:00 Beijing. Online via Zoom, or in person: Auditorium E22, Uppsala University, Campus Gotland, Cramérgatan 3, Visby, Sweden.',
    url: siteUrl,
    locale: 'en_GB'
  },
  zh: {
    title: '游戏与教育：游戏能不能真正帮助学习？',
    description: '12 月 11 日（周五）北京时间 16:00–19:00 / CET 09:00–12:00。线上：腾讯会议和 Zoom 直播；线下：瑞典维斯比，乌普萨拉大学哥特兰校区 E22 报告厅。',
    url: siteUrl + eventPages.zh,
    locale: 'zh_CN'
  }
};

function shareMeta(language) {
  const {title, description, url, locale} = share[language];
  const tag = (attribute, name, content) => `<meta ${attribute}="${name}" content="${escapeHTML(content)}">`;
  return [
    tag('name', 'description', description),
    tag('property', 'og:type', 'website'),
    tag('property', 'og:title', title),
    tag('property', 'og:description', description),
    tag('property', 'og:url', url),
    tag('property', 'og:locale', locale),
    tag('property', 'og:image', shareImage.url),
    tag('property', 'og:image:width', shareImage.width),
    tag('property', 'og:image:height', shareImage.height),
    tag('property', 'og:image:alt', 'Games in Education event poster'),
    tag('name', 'twitter:card', 'summary_large_image')
  ].join('\n');
}

function headerMarkup(language) {
  const bilingual = text => localizedText(language, text);
  return `<header class="header bar">
  <div class="wrap header-inner">
    <a class="brand" href="#classroom">
      <img class="university" src="${universityLogo}" alt="Uppsala University" width="84" height="84">
      <img class="conference" src="${conferenceLogo}" alt="Paradigms of Play" width="72" height="61">
    </a>
    <nav aria-label="Main navigation" data-aria-copy="主要导航">
      <a href="#games">${bilingual({en:'Explore', zh:'探索主题'})}</a>
      <a href="#speakers">${bilingual({en:'Speakers', zh:'演讲者'})}</a>
      <a href="#schedule">${bilingual({en:'Programme', zh:'日程'})}</a>
    </nav>
    <div class="header-end">
      <a class="button nav-cta" href="#register"><span class="play" aria-hidden="true"></span>${bilingual({en:'Watch live', zh:'观看直播'})}</a>
      <div class="languages" role="group" aria-label="Language / 语言">
        <a class="language" data-language="en" href="${eventPages.en}" lang="en" aria-label="English"${language === 'en' ? ' aria-current="true"' : ''}>EN</a>
        <a class="language" data-language="zh" href="${eventPages.zh}" lang="zh-CN"${language === 'zh' ? ' aria-current="true"' : ''}>中文</a>
      </div>
    </div>
  </div>
  <div class="progress" aria-hidden="true"></div>
</header>`;
}

// The student research now lives in the Speakers section. The old student pages
// only redirect there, so links that were already shared keep working.
function redirectPage(language) {
  const target = eventPages[language] + '#speaker-student';
  return `<!doctype html>
<html lang="${localeCodes[language]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0; url=${target}">
<title>Games in Education</title>
</head>
<body>
<p><a href="${target}">${language === 'zh' ? '学生演讲者介绍已移至“演讲者”部分' : 'The student speakers are now listed under Speakers'} →</a></p>
</body>
</html>
`;
}

const template = read('template.html');
const siteApp = read('app.js');
for (const language of Object.keys(localeCodes)) {
  const event = eventSite(siteData, assets, language);
  const replacements = {
    __LANG__: localeCodes[language],
    __LANGUAGE_REDIRECT__: language === 'en' ? `<script>${read('language-redirect.js')}</script>` : '',
    __SHARE_META__: shareMeta(language),
    __STYLE__: style,
    __HEADER__: headerMarkup(language),
    __CONTENT__: inlineJSON(siteData),
    __ASSETS__: inlineJSON(assets),
    __EVENT_CONTENT__: event.eventMarkup(),
    __EVENT_DETAILS__: event.detailsMarkup(),
    __LANGUAGE_SCRIPT__: languageScript,
    __APP__: siteApp
  };
  const html = template.replace(/__[A-Z_]+__/g, marker => {
    if (!Object.hasOwn(replacements, marker)) throw new Error('Unknown marker: ' + marker);
    return replacements[marker];
  });
  fs.writeFileSync(path.join(__dirname, eventPages[language]), html);

  fs.writeFileSync(path.join(__dirname, studentPages[language]), redirectPage(language));
}
