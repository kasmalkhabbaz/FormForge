/* Form Forge — entrances, download control, phone menu, GitHub stars, problem report */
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

  // phone menu
  var nav = document.querySelector(".nav");
  var menu = document.getElementById("menu");
  var menuBtn = document.querySelector(".menu-btn");
  if (nav && menu && menuBtn) {
    var setMenu = function (open) {
      menu.classList.toggle("is-open", open);
      nav.classList.toggle("menu-open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    var isOpen = function () { return menu.classList.contains("is-open"); };
    menuBtn.addEventListener("click", function () { setMenu(!isOpen()); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("click", function (e) { if (isOpen() && !nav.contains(e.target)) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isOpen()) { setMenu(false); menuBtn.focus(); }
    });
    window.addEventListener("resize", function () { if (isOpen() && window.innerWidth > 600) setMenu(false); });
  }

  // GitHub stars: live count, kept for an hour because GitHub limits anonymous requests
  var REPO = "kasmalkhabbaz/FormForge";
  var KEY = "ff-stars";
  var HOUR = 60 * 60 * 1000;
  var showStars = function (n) {
    var text = n < 1000 ? String(n) : (Math.floor(n / 100) / 10) + "k";
    document.querySelectorAll("[data-stars-num]").forEach(function (el) { el.textContent = text; });
    document.querySelectorAll("[data-stars]").forEach(function (el) { el.hidden = false; });
    document.querySelectorAll(".gh-stars").forEach(function (el) {
      el.setAttribute("aria-label", "المشروع على GitHub، عدد النجوم: " + n);
    });
  };
  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* storage blocked */ }
  if (saved && typeof saved.n === "number") showStars(saved.n);
  if (window.fetch && !(saved && typeof saved.n === "number" && Date.now() - saved.t < HOUR)) {
    fetch("https://api.github.com/repos/" + REPO)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        if (typeof d.stargazers_count !== "number") return;
        showStars(d.stargazers_count);
        try { localStorage.setItem(KEY, JSON.stringify({ n: d.stargazers_count, t: Date.now() })); } catch (e) { /* storage blocked */ }
      })
      .catch(function () { /* offline or rate limited: the link stays, without a number */ });
  }

  // problem report: the form itself opens GitHub; this only checks the text first
  var form = document.getElementById("issue-form");
  if (form && window.URLSearchParams) {
    // a visitor who is not signed in goes through GitHub's login page, which drops the report when its address is too long
    var MAX_ADDRESS = 5000;
    var titleBox = document.getElementById("issue-title");
    var bodyBox = document.getElementById("issue-body");
    var errorBox = document.getElementById("issue-error");
    form.noValidate = true;
    var problem = function () {
      if (!titleBox.value.trim()) return [titleBox, "اكتب المشكلة باختصار أولًا."];
      if (!bodyBox.value.trim()) return [bodyBox, "اكتب ما حدث معك أولًا."];
      var query = new URLSearchParams({ title: titleBox.value, body: bodyBox.value.replace(/\n/g, "\r\n") });
      if (encodeURIComponent(form.action + "?" + query).length > MAX_ADDRESS) {
        return [bodyBox, "النص أطول مما يمكن نقله. اختصره هنا، ثم أضف بقية التفاصيل على GitHub."];
      }
      return null;
    };
    var clearError = function () {
      errorBox.hidden = true;
      titleBox.removeAttribute("aria-invalid");
      bodyBox.removeAttribute("aria-invalid");
    };
    form.addEventListener("input", clearError);
    form.addEventListener("submit", function (e) {
      clearError();
      var found = problem();
      if (!found) return;
      e.preventDefault();
      errorBox.textContent = found[1];
      errorBox.hidden = false;
      found[0].setAttribute("aria-invalid", "true");
      found[0].focus();
    });
  }
})();