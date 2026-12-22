document.addEventListener("DOMContentLoaded", function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll("nav.tabs button"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".tab-panel"));

  function showTab(id, updateHash) {
    panels.forEach(function (p) { p.classList.toggle("active", p.id === id); });
    buttons.forEach(function (b) {
      var isActive = b.dataset.tab === id;
      b.classList.toggle("active", isActive);
      if (isActive) {
        b.style.setProperty("--tab-color", b.dataset.color);
      }
    });
    if (updateHash !== false) {
      history.replaceState(null, "", "#" + id);
    }
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { showTab(b.dataset.tab); });
  });

  document.querySelectorAll("[data-goto]").forEach(function (el) {
    el.addEventListener("click", function () { showTab(el.dataset.goto); });
  });

  window.addEventListener("hashchange", function () {
    var id = location.hash.slice(1);
    if (panels.some(function (p) { return p.id === id; })) showTab(id, false);
  });

  var initial = (location.hash || "").replace("#", "");
  var valid = panels.some(function (p) { return p.id === initial; });
  showTab(valid ? initial : "inicio", false);
});
