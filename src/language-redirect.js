// Runs at the top of the English page (index.html) only.
// A language the visitor picked with EN / 中文 wins; otherwise the browser's
// first preferred language decides. index-zh.html is never redirected, so a
// shared Chinese link always opens in Chinese.
(function () {
  var saved = null;
  try { saved = localStorage.getItem('gie-language'); } catch (error) {}
  var preferred = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  var chinese = saved ? saved === 'zh' : /^zh\b/i.test(preferred);
  if (chinese) location.replace('index-zh.html' + location.search + location.hash);
})();
