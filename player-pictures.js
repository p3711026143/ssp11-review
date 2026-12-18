/* SSP 1.1 screens 2.1 and 2.2: the five pictures of the course player follow the lesson language (LOC row 9).
   The lesson's own pictures are in English; in Arabic the same file name is taken from images-ar/. */
(() => {
  const me = document.currentScript;
  const FILES = new Set(((me && me.dataset.files) || '').split(',').map(s => s.trim()).filter(Boolean));
  if (!FILES.size) return;
  const fix = () => {
    const ar = (document.documentElement.lang || 'en').startsWith('ar');
    document.querySelectorAll('img').forEach(im => {
      const src = im.getAttribute('src') || '', name = src.split('/').pop();
      if (!FILES.has(name)) return;
      const want = (ar ? 'images-ar/' : 'images/') + name;
      if (src !== want) im.setAttribute('src', want);
    });
  };
  new MutationObserver(fix).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['lang', 'src'] });
  fix();
})();
