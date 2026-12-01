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

  // Sortable tables. Each heading with data-sort becomes a button that sorts rows by that data- value on each row. Names sort A to Z first and numbers sort highest first, unless the heading sets data-sort-first="ascending" (for example, oldest year first). Selecting the same heading again reverses the order. Ties always fall back to name order.
  document.querySelectorAll("table[data-sortable]").forEach(function (table) {
    var tbody = table.tBodies[0];
    var heads = table.querySelectorAll("th[data-sort]");
    function byName(a, b) { return a.dataset.name.localeCompare(b.dataset.name); }
    heads.forEach(function (th) {
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = th.textContent;
      // Up and down arrows. CSS dims the one that isn't active, based on the heading's aria-sort.
      button.insertAdjacentHTML("beforeend", '<svg class="sort-icon" viewBox="0 0 10 14" width="10" height="14" aria-hidden="true" focusable="false"><path class="up" d="M5 1 9 6H1z"/><path class="down" d="M1 8h8l-4 5z"/></svg>');
      th.textContent = "";
      th.appendChild(button);
      button.addEventListener("click", function () {
        var key = th.dataset.sort;
        var current = th.getAttribute("aria-sort");
        var dir = current ? (current === "ascending" ? "descending" : "ascending") : (th.dataset.sortFirst || (key === "name" ? "ascending" : "descending"));
        var sign = dir === "ascending" ? 1 : -1;
        var rows = Array.prototype.slice.call(tbody.rows);
        rows.sort(function (a, b) {
          if (key === "name") return sign * byName(a, b);
          var diff = Number(a.dataset[key]) - Number(b.dataset[key]);
          return diff !== 0 ? sign * diff : byName(a, b);
        });
        rows.forEach(function (row) { tbody.appendChild(row); });
        heads.forEach(function (h) { h.removeAttribute("aria-sort"); });
        th.setAttribute("aria-sort", dir);
      });
    });
  });
})();
