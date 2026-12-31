(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- 实时时钟 ---------------- */
  var clockEl = document.getElementById("liveClock");
  var dateEl = document.getElementById("liveDate");
  var weekdays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

  function pad(num) {
    return String(num).padStart(2, "0");
  }

  function updateClock() {
    var now = new Date();
    if (clockEl) {
      clockEl.textContent = pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());
    }
    if (dateEl) {
      dateEl.textContent =
        now.getFullYear() + "年" + (now.getMonth() + 1) + "月" + now.getDate() + "日 " + weekdays[now.getDay()];
    }
  }

  updateClock();
  window.setInterval(updateClock, 1000);

  /* ---------------- 深浅主题 ---------------- */
  var themeBtn = document.getElementById("themeToggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    if (themeBtn) {
      var isDark = theme === "dark";
      var label = isDark ? "切换到浅色模式" : "切换到深色模式";
      themeBtn.setAttribute("aria-label", label);
      themeBtn.setAttribute("title", label);
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#151310" : "#f4efe6");
    }
  }

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("xlgp-theme", next);
      } catch (e) {}
    });
  }

  /* ---------------- 顶部导航状态 ---------------- */
  var header = document.querySelector(".site-header");

  function updateHeader() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------------- 移动端菜单 ---------------- */
  var menuBtn = document.getElementById("menuBtn");
  var mobileNav = document.getElementById("mobileNav");

  function setMenu(open) {
    if (!menuBtn || !mobileNav) return;
    mobileNav.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    if (header) header.classList.toggle("menu-open", open);
  }

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      setMenu(mobileNav.hidden);
    });

    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("click", function (event) {
      if (mobileNav.hidden) return;
      if (!mobileNav.contains(event.target) && !menuBtn.contains(event.target)) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileNav.hidden) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && !mobileNav.hidden) setMenu(false);
    });
  }

  /* ---------------- 项目筛选 ---------------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll(".filter"));
  var projectGrid = document.getElementById("projectGrid");
  var projects = Array.prototype.slice.call(document.querySelectorAll("#projectGrid .project"));
  var filterResult = document.getElementById("filterResult");

  function applyFilter(filter) {
    var shown = 0;
    var flatCards = [];

    projects.forEach(function (card) {
      var categories = (card.getAttribute("data-categories") || "").split(/\s+/);
      var match = filter === "all" || categories.indexOf(filter) !== -1;
      card.classList.toggle("is-hidden", !match);
      card.classList.remove("is-solo");
      if (match) {
        shown += 1;
        card.classList.remove("is-entering");
        // 重新触发入场动画
        void card.offsetWidth;
        if (!reduceMotion) card.classList.add("is-entering");
        card.classList.add("is-inview");
        card.classList.remove("reveal-pending");
        card.style.opacity = "";
        card.style.transform = "";
        if (!card.classList.contains("project--feature")) flatCards.push(card);
      }
    });

    if (projectGrid) {
      projectGrid.classList.toggle("is-filtered", filter !== "all");
      // 筛选后普通卡片按两列排布，若落单则让最后一张横向铺满
      if (filter !== "all" && flatCards.length % 2 === 1) {
        flatCards[flatCards.length - 1].classList.add("is-solo");
      }
    }

    filterBtns.forEach(function (btn) {
      var active = btn.getAttribute("data-filter") === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (filterResult) {
      filterResult.textContent = "显示 " + shown + " 个项目";
    }
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  projects.forEach(function (card) {
    card.addEventListener("animationend", function (event) {
      if (event.target === card) card.classList.remove("is-entering");
    });
  });

  /* ---------------- 回到顶部 ---------------- */
  var topLinks = Array.prototype.slice.call(document.querySelectorAll('a[href="#top"]'));

  topLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      try {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      } catch (e) {}
      if (header) header.classList.remove("is-scrolled");
      var brand = document.querySelector(".brand");
      if (brand && brand.focus) {
        brand.focus({ preventScroll: true });
      }
    });
  });

  /* ---------------- 滚动显现 ---------------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            entry.target.classList.remove("reveal-pending");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    revealEls.forEach(function (el) {
      // 首屏内的内容直接显示；首屏外的内容等滚动到附近再做轻微上浮
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("reveal-pending");
      }
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-inview");
    });
  }

  /* ---------------- 导航高亮 ---------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var sections = navLinks
    .map(function (link) {
      return document.getElementById(link.getAttribute("data-nav"));
    })
    .filter(Boolean);

  function clearActiveNav() {
    navLinks.forEach(function (link) {
      link.classList.remove("is-active");
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var visible = {};
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible[entry.target.id] = entry.isIntersecting;
        });
        var current = null;
        sections.forEach(function (section) {
          if (visible[section.id]) current = section.id;
        });
        clearActiveNav();
        if (current) {
          navLinks.forEach(function (link) {
            if (link.getAttribute("data-nav") === current) link.classList.add("is-active");
          });
        }
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }
})();
