/* Form Forge — entrances + segmented download control */
(function () {
  "use strict";

  // staggered entrances: heading first, then text, then media
  document.querySelectorAll("section, footer").forEach(function (scope) {
    var i = 0;
    scope.querySelectorAll(".reveal").forEach(function (el) {
      el.style.transitionDelay = i * 80 + "ms";
      i++;
    });
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".reveal, .mark").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal, .mark").forEach(function (el) { el.classList.add("in"); });
  }

  // segmented control: installer / portable
  var segBtns = Array.prototype.slice.call(document.querySelectorAll(".seg-btn"));
  var note = document.getElementById("dl-note");
  var link = document.getElementById("dl-link");
  segBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      segBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (note) note.textContent = btn.getAttribute("data-note");
      if (link) link.setAttribute("href", btn.getAttribute("data-href") || "#");
    });
  });
})();