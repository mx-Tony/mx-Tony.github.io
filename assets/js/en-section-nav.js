(function () {
  var navItems = Array.prototype.slice.call(
    document.querySelectorAll(
      ".page-lang-en .masthead__menu-item a[href^='#'], .page-lang-zh-CN .masthead__menu-item a[href^='#']"
    )
  )
    .map(function (link) {
      var id = link.getAttribute("href").slice(1);
      var target = document.getElementById(id);

      if (!target) {
        return null;
      }

      return {
        link: link,
        item: link.closest(".masthead__menu-item"),
        target: target
      };
    })
    .filter(Boolean);

  if (!navItems.length) {
    return;
  }

  function setActive(activeItem) {
    navItems.forEach(function (navItem) {
      navItem.item.classList.toggle("is-active", navItem === activeItem);
    });
  }

  function updateActiveNav() {
    var current = navItems[0];
    var activationLine = 140;

    navItems.forEach(function (navItem) {
      if (navItem.target.getBoundingClientRect().top <= activationLine) {
        current = navItem;
      }
    });

    setActive(current);
  }

  navItems.forEach(function (navItem) {
    navItem.link.addEventListener("click", function () {
      setActive(navItem);
    });
  });

  updateActiveNav();
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  window.addEventListener("resize", updateActiveNav);
})();
