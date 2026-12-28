// Ming Tech Lab — category filter tabs + footer year
(function () {
  "use strict";

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".filter-tab"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".product-card"));
  var status = document.getElementById("filter-status");
  var grid = document.getElementById("product-grid");

  function applyFilter(filter, tab) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = filter === "all" || card.getAttribute("data-category") === filter;
      card.hidden = !match;
      if (match) shown++;
    });
    tabs.forEach(function (t) {
      var active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
      t.tabIndex = active ? 0 : -1;
    });
    if (grid && tab) grid.setAttribute("aria-labelledby", tab.id);
    if (status) status.textContent = "Showing " + shown + (shown === 1 ? " kit" : " kits");
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      applyFilter(tab.getAttribute("data-filter"), tab);
    });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (next) {
        e.preventDefault();
        next.focus();
        applyFilter(next.getAttribute("data-filter"), next);
      }
    });
  });

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
