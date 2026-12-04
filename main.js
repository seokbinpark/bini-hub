(() => {
  const texts = [...document.querySelectorAll("[data-ko]")].map(el => [el, el.textContent]);
  const labels = [...document.querySelectorAll("[data-ko-label]")].map(el => [el, el.getAttribute("aria-label")]);
  const description = document.querySelector('meta[name="description"]');
  const englishDescription = description.content;
  const buttons = document.querySelectorAll("[data-lang]");

  function setLanguage(lang) {
    const korean = lang === "ko";
    document.documentElement.lang = lang;
    for (const [el, english] of texts) el.textContent = korean ? el.dataset.ko : english;
    for (const [el, english] of labels) el.setAttribute("aria-label", korean ? el.dataset.koLabel : english);
    description.content = korean ? description.dataset.koContent : englishDescription;
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  }

  for (const button of buttons) {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  }

  const root = document.documentElement;
  const banner = document.querySelector(".cover");
  const end = document.querySelector(".page-end");
  const footer = document.querySelector("footer");
  const theme = document.querySelector('meta[name="theme-color"]');
  const palette = getComputedStyle(root);

  function syncPageEdges() {
    const atBanner = banner.getBoundingClientRect().bottom > 0
      && footer.getBoundingClientRect().top > root.clientHeight;
    const lavenderEdge = atBanner || end.getBoundingClientRect().top <= root.clientHeight;
    root.toggleAttribute("data-lavender-edge", lavenderEdge);
    theme.content = palette.getPropertyValue(lavenderEdge ? "--lavender" : "--paper").trim();
  }

  syncPageEdges();
  const edgeObserver = new IntersectionObserver(syncPageEdges);
  edgeObserver.observe(banner);
  edgeObserver.observe(footer);
  edgeObserver.observe(end);
})();
