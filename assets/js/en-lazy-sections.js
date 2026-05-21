(function () {
  var sections = document.querySelectorAll(
    ".page-lang-en .en-lazy-section, .page-lang-zh-CN .en-lazy-section"
  );

  if (!sections.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    sections.forEach(function (section) {
      section.classList.add("is-visible");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -18% 0px",
      threshold: 0.08
    }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();
