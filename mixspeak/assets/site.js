// Mixspeak site: language switch, version line from download/version.json, the hero
// demo, and reveal-on-scroll. No tracking, no cookies; the language choice is kept in
// localStorage on this device only.
(function () {
  "use strict";
  var root = document.documentElement;

  // ---- Language -----------------------------------------------------------------
  var KEY = "mixspeak-lang";
  function pickLanguage() {
    var asked = new URLSearchParams(location.search).get("lang");
    if (asked === "vi" || asked === "en") return asked;
    try { var saved = localStorage.getItem(KEY); if (saved === "vi" || saved === "en") return saved; } catch (e) {}
    return "en";
  }
  function setLanguage(lang, remember) {
    root.dataset.lang = lang;
    root.lang = lang;
    var title = root.getAttribute("data-title-" + lang);
    if (title) document.title = title;
    var description = root.getAttribute("data-description-" + lang);
    var meta = document.querySelector('meta[name="description"]');
    if (description && meta) meta.setAttribute("content", description);
    document.querySelectorAll("[data-set-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
    });
    if (remember) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
    renderVersion();
    if (demo) demo.relabel();
  }
  document.querySelectorAll("[data-set-lang]").forEach(function (button) {
    button.addEventListener("click", function () { setLanguage(button.dataset.setLang, true); });
  });

  // ---- Version line ---------------------------------------------------------------
  // download/version.json is written by the app's release script next to the DMG. Its
  // "file" is the DMG named with its version, so the download keeps that name; the links
  // follow it in case the page itself was not updated with the release.
  var release = null;
  function size(bytes, lang) {
    var mb = bytes / 1048576;
    var text = mb.toFixed(1);
    return (lang === "vi" ? text.replace(".", ",") : text) + " MB";
  }
  function renderVersion() {
    if (!release) return;
    var lang = root.dataset.lang;
    var line = lang === "vi"
      ? "Phiên bản " + release.version + " · " + size(release.bytes, lang) + " · macOS " + release.minimumMacOS + " trở lên"
      : "Version " + release.version + " · " + size(release.bytes, lang) + " · macOS " + release.minimumMacOS + " or later";
    document.querySelectorAll("[data-version-line]").forEach(function (el) {
      el.querySelectorAll("[lang]").forEach(function (span) { span.textContent = line; });
    });
  }
  if (document.querySelector("[data-version-line]") && location.protocol !== "file:") {
    fetch("download/version.json", { cache: "no-cache" })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (json) {
        if (!json || !json.version) return;
        release = json;
        renderVersion();
        if (json.file) {
          document.querySelectorAll("[data-download-link]").forEach(function (link) {
            link.setAttribute("href", "download/" + json.file);
          });
        }
      })
      .catch(function () {});
  }

  // ---- Hero demo --------------------------------------------------------------------
  // One take as the app does it: shortcut, listening pill with a running clock,
  // shortcut again, processing, the whole sentence pasted at once, "Inserted", sent.
  var demo = (function () {
    var stage = document.querySelector(".stage");
    if (!stage) return null;
    var pill = stage.querySelector("[data-pill]");
    var keys = stage.querySelector("[data-keys]");
    var typed = stage.querySelector("[data-typed]");
    var placeholder = stage.querySelector("[data-placeholder]");
    var chat = stage.querySelector("[data-chat]");
    var clock = stage.querySelector("[data-clock]");
    var sentences = [
      "Meeting chiều nay dời sang 3 giờ nha.",
      "Em gửi file báo cáo trước deadline nhé.",
      "Cuối tuần đi cafe brunch không?"
    ];
    var replies = ["Ok em 👍", "Cảm ơn em nha!", "Đi luôn!"];
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var timers = [];
    var running = false;
    var index = 0;

    function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function press() { keys.classList.add("pressed"); later(220, function () { keys.classList.remove("pressed"); }); }
    function showPill(state) { pill.dataset.show = state; pill.classList.add("show"); }
    function setTyped(text) {
      typed.textContent = text;
      placeholder.style.display = text ? "none" : "";
    }
    function bubble(text, side) {
      var b = document.createElement("div");
      b.className = "bubble " + side;
      b.textContent = text;
      chat.appendChild(b);
      while (chat.children.length > 4) chat.removeChild(chat.firstElementChild);
    }

    function staticFrame() {
      setTyped(sentences[0]);
      showPill("inserted");
    }

    function take() {
      var sentence = sentences[index % sentences.length];
      var reply = replies[index % replies.length];
      index += 1;
      setTyped("");
      later(700, function () {
        press();
        clock.textContent = "0:00";
        showPill("listening");
      });
      later(1700, function () { clock.textContent = "0:01"; });
      later(2700, function () { clock.textContent = "0:02"; });
      later(3300, function () { press(); showPill("processing"); });
      later(4200, function () {
        setTyped(sentence);
        typed.classList.remove("flash"); void typed.offsetWidth; typed.classList.add("flash");
        showPill("inserted");
      });
      later(5300, function () { pill.classList.remove("show"); });
      later(6300, function () { setTyped(""); bubble(sentence, "out"); });
      later(7300, function () { bubble(reply, "in"); });
      later(8600, function () { if (running) take(); });
    }

    function start() { if (running || reduced) return; running = true; take(); }
    function stop() { running = false; clear(); pill.classList.remove("show"); }

    if (reduced) { staticFrame(); }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { entry.isIntersecting ? start() : stop(); });
      }, { threshold: 0.3 }).observe(stage);
    } else { start(); }
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });

    return { relabel: function () {} };   // pill labels switch through [lang] spans
  })();

  // ---- Video: our play button over the cover; native controls once it plays ----------
  // Without this script the video simply keeps its native controls.
  var player = document.querySelector("[data-player]");
  if (player) {
    var video = player.querySelector("video");
    var play = player.querySelector("[data-play]");
    video.removeAttribute("controls");
    play.hidden = false;
    play.addEventListener("click", function () {
      play.hidden = true;
      video.controls = true;
      video.focus();
      var started = video.play();
      if (started && started.catch) started.catch(function () {});
    });
  }

  // ---- Top bar: offer the download once the hero's own button has scrolled away -------
  var topbar = document.querySelector(".topbar");
  var heroDownload = document.querySelector("[data-hero-download]");
  if (topbar && heroDownload && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var above = entry.boundingClientRect.top < 0;
        topbar.classList.toggle("scrolled", !entry.isIntersecting && above);
      });
    }).observe(heroDownload);
  } else if (topbar) {
    topbar.classList.add("scrolled");
  }

  // ---- Reveal on scroll ---------------------------------------------------------------
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); observer.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  setLanguage(pickLanguage(), false);
})();
