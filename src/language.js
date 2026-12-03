function bindLanguageLinks(applyLanguage) {
  const links = [...document.querySelectorAll('a[data-language]')];
  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.button > 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const language = link.dataset.language;
      const chinese = language === 'zh';
      // Remembered so index.html stops choosing a language from the browser setting.
      try { localStorage.setItem('gie-language', language); } catch {}
      applyLanguage?.(language);
      for (const text of document.querySelectorAll('[data-text-en][data-text-zh]')) {
        text.textContent = chinese ? text.dataset.textZh : text.dataset.textEn;
      }
      for (const choice of links) {
        if (choice === link) choice.setAttribute('aria-current', 'true');
        else choice.removeAttribute('aria-current');
      }
      for (const target of document.querySelectorAll('[data-event-target]')) {
        target.href = (chinese ? 'index-zh.html' : 'index.html') + target.dataset.eventTarget;
      }
      document.documentElement.lang = chinese ? 'zh-CN' : 'en';
      event.preventDefault();
    });
  }
}
