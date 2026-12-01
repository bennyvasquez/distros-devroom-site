// Theme toggle and important-date highlighting. No tracking, no external requests.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  function label() {
    if (!btn) return;
    var dark = root.getAttribute("data-theme") !== "light";
    btn.textContent = dark ? "Light" : "Dark";
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }
  if (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      label();
    });
  }
  label();

  // Until the reader picks a theme with the toggle, follow their system setting as it changes.
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: light)");
    var follow = function (e) {
      var saved = null;
      try { saved = localStorage.getItem("theme"); } catch (err) {}
      if (saved === "light" || saved === "dark") return;
      root.setAttribute("data-theme", e.matches ? "light" : "dark");
      label();
    };
    if (mq.addEventListener) { mq.addEventListener("change", follow); } else if (mq.addListener) { mq.addListener(follow); }
  }

  // Mark dates that have passed, and the next one coming up, using the reader's clock.
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var marked = false;
  document.querySelectorAll(".dates li[data-date]").forEach(function (li) {
    var parts = li.getAttribute("data-date").split("-");
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (d < today) {
      li.classList.add("past");
    } else if (!marked) {
      li.classList.add("next");
      marked = true;
    }
  });
})();
