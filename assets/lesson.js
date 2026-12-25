/* =========================================================================
   Mathy — lesson engine.
   One file drives every lesson page: the step card, the arrival animation,
   the dots, the side navigation, saved progress and the resume banner.
   A page supplies the content and the drawing:

     window.LESSON = {
       id:    "9-1",
       steps: [ {page, en, ar, math, whyEn, whyAr, html, hint}, ... ],
       draw:  function (k, animate, dir) { ... }   // optional: paint the figure
     };

   Nothing here talks to a server. Progress stays in this browser.
   ========================================================================= */
(function () {
  "use strict";

  var LESSON_ID = document.body.getAttribute("data-lesson");
  var LESSON = (window.LESSONS && window.LESSONS[LESSON_ID]) || window.LESSON;
  if (!LESSON || !LESSON.steps || !LESSON.steps.length) return;
  /* the side list is built here, not written into every page */
  if (window.MATHY_NAV) window.MATHY_NAV.render();
  /* the lesson's own figure module, if it has one */
  if (window.FIGURES && window.FIGURES[LESSON_ID])
    window.FIGURES[LESSON_ID](LESSON);
  var STEPS = LESSON.steps;
  var REDUCED =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(s, r) {
    return (r || document).querySelector(s);
  }
  function $$(s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  }

  var bodyEl = $("#body"),
    stepno = $("#stepno"),
    srcEl = $("#src"),
    counter = $("#counter"),
    railbar = $("#railbar"),
    figstep = $("#figstep"),
    btnPrev = $("#prev"),
    btnNext = $("#next"),
    btnPlay = $("#play"),
    btnReplay = $("#replay"),
    playIcon = $("#playicon"),
    cardEl = $(".card");

  /* ---------- the step card ---------- */
  var HINT_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .8 1.7V16h5.6v-.5c0-.7.3-1.3.8-1.7A6 6 0 0 0 12 3z"/></svg>';

  /* ---------- bidi ----------
     Arabic sentences carry Latin symbols and signed numbers. A leading minus in
     an RTL paragraph jumps to the other side of the number, so every math run
     inside Arabic text is wrapped in its own left-to-right isolate. */
  var MATH_RUN =
    /[A-Za-z0-9+\-\u2212=<>\u2264\u2265\u2032\u2033\u221a^\u00b2\u00b3\u2074\u2075\u2076\u00b7.()\/\[\]]+(?:[ ,]+[A-Za-z0-9+\-\u2212=<>\u2264\u2265\u2032\u2033\u221a^\u00b2\u00b3\u2074\u2075\u2076\u00b7.()\/\[\]]+)*/g;
  function isoAr(txt) {
    if (!txt || txt.indexOf("<") > -1) return txt;
    return txt.replace(MATH_RUN, function (m) {
      if (!/[A-Za-z0-9]/.test(m)) return m;
      var lead = m.match(/^ */)[0],
        trail = m.match(/ *$/)[0];
      var core = m.slice(lead.length, m.length - trail.length);
      return lead + '<span class="m">' + core + "</span>" + trail;
    });
  }

  window.MATHY_ISO = isoAr;

  function hintHTML(st) {
    return (
      '<div class="hintwrap">' +
      '<button class="hintbtn" type="button" aria-expanded="false" aria-controls="hintbox">' +
      HINT_ICON +
      "<span>مش واضح؟ خد تلميح</span>" +
      "</button>" +
      '<div class="hintbox" id="hintbox" hidden><span class="hlab">تلميح</span><p>' +
      isoAr(st.hint) +
      "</p></div>" +
      "</div>"
    );
  }

  function buildBody(st) {
    var h = "";
    if (st.type === "list") {
      if (st.en) h += '<p class="en" lang="en" dir="ltr">' + st.en + "</p>";
      if (st.ar) h += '<p class="ar">' + isoAr(st.ar) + "</p>";
      if (st.lead)
        h += '<p class="en en-lead" lang="en" dir="ltr">' + st.lead + "</p>";
      if (st.leadAr) h += '<p class="ar ar-lead">' + isoAr(st.leadAr) + "</p>";
      h += '<ol class="mlist">';
      st.items.forEach(function (it) {
        h +=
          '<li><div><div class="en" lang="en" dir="ltr">' +
          it.en +
          '</div><div class="ar">' +
          isoAr(it.ar) +
          "</div></div></li>";
      });
      h += "</ol>";
    } else {
      if (st.en) h += '<p class="en" lang="en" dir="ltr">' + st.en + "</p>";
      if (st.en2)
        h += '<p class="en en-2" lang="en" dir="ltr">' + st.en2 + "</p>";
      if (st.ar) h += '<p class="ar">' + isoAr(st.ar) + "</p>";
    }
    if (st.math) h += '<div class="math">' + st.math + "</div>";
    if (st.whyEn || st.whyAr) {
      h += '<div class="why"><span class="wlab">ليه؟</span>';
      if (st.whyEn)
        h += '<p class="en" lang="en" dir="ltr">' + st.whyEn + "</p>";
      if (st.whyAr) h += '<p class="ar">' + isoAr(st.whyAr) + "</p>";
      h += "</div>";
    }
    if (st.html) h += st.html;
    if (st.note) h += '<p class="cap-note">' + st.note + "</p>";
    if (st.hint) h += hintHTML(st);
    return h;
  }

  /* ---------- dots ---------- */
  var dotsEl = $("#dots"),
    dots = [];
  if (dotsEl) {
    STEPS.forEach(function (_, k) {
      var b = document.createElement("button");
      b.className = "dot";
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", "خطوة " + (k + 1));
      b.innerHTML = "<i></i>";
      b.addEventListener("click", function () {
        stopPlay();
        go(k, true);
      });
      dotsEl.appendChild(b);
    });
    dots = $$(".dot", dotsEl);
  }

  /* ---------- render one step ---------- */
  function render(k, animate, dir) {
    var st = STEPS[k];
    bodyEl.innerHTML = buildBody(st);

    bodyEl.classList.remove("arrive", "back");
    for (var c = 0; c < bodyEl.children.length; c++) {
      bodyEl.children[c].style.setProperty("--i", String(Math.min(c, 7)));
    }
    if (animate && !REDUCED && cardEl) {
      bodyEl.classList.add(dir < 0 ? "back" : "arrive");
      cardEl.classList.remove("sweeping", "pulse");
      void cardEl.offsetWidth;
      cardEl.classList.add("sweeping", "pulse");
    }

    if (stepno) stepno.textContent = k + 1 + " / " + STEPS.length;
    if (counter)
      counter.textContent = "خطوة " + (k + 1) + " من " + STEPS.length;
    if (srcEl) srcEl.textContent = st.page || "";
    if (railbar)
      railbar.style.width = ((k / (STEPS.length - 1)) * 100).toFixed(1) + "%";
    if (figstep) figstep.textContent = k + 1 + " / " + STEPS.length;

    if (typeof LESSON.draw === "function") LESSON.draw(k, animate, dir);
    if (typeof LESSON.chips === "function") {
      var on = LESSON.chips(k) || {};
      $$(".chip").forEach(function (c) {
        c.classList.toggle("on", !!on[c.getAttribute("data-chip")]);
      });
    }

    if (btnPrev) btnPrev.disabled = k === 0;
    if (btnNext) {
      btnNext.disabled = k === STEPS.length - 1;
      var lab = btnNext.querySelector("span");
      if (lab)
        lab.textContent = k === STEPS.length - 1 ? "خلصت" : "الخطوة اللي بعدها";
    }
    dots.forEach(function (d, n) {
      d.setAttribute("aria-current", n === k ? "true" : "false");
      d.classList.toggle("seen", n < k);
    });
  }

  function keepCardInView() {
    var card = $(".card"),
      head = $(".top");
    if (!card || !head) return;
    var top = card.getBoundingClientRect().top,
      h = head.offsetHeight;
    if (top < h - 2) {
      window.scrollTo({
        top: window.pageYOffset + top - h - 6,
        behavior: REDUCED ? "auto" : "smooth",
      });
    }
  }

  var i = 0,
    timer = null;

  function go(k, animate) {
    if (k < 0 || k >= STEPS.length) return;
    var dir = k >= i ? 1 : -1;
    i = k;
    render(i, animate !== false, dir);
    record(i + 1);
    paintNav();
    keepCardInView();
    try {
      history.replaceState(null, "", "#step-" + (i + 1));
    } catch (e) {}
  }

  if (btnNext)
    btnNext.addEventListener("click", function () {
      stopPlay();
      if (i < STEPS.length - 1) go(i + 1);
    });
  if (btnPrev)
    btnPrev.addEventListener("click", function () {
      stopPlay();
      if (i > 0) go(i - 1);
    });
  if (btnReplay)
    btnReplay.addEventListener("click", function () {
      stopPlay();
      go(0);
    });

  function stopPlay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    if (btnPlay) btnPlay.setAttribute("aria-pressed", "false");
    if (playIcon) playIcon.innerHTML = '<path d="M8 5.5v13l11-6.5z"/>';
  }
  function startPlay() {
    if (i === STEPS.length - 1) go(0);
    btnPlay.setAttribute("aria-pressed", "true");
    playIcon.innerHTML = '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>';
    timer = setInterval(function () {
      if (i >= STEPS.length - 1) {
        stopPlay();
        return;
      }
      go(i + 1);
    }, 6500);
  }
  if (btnPlay)
    btnPlay.addEventListener("click", function () {
      if (timer) stopPlay();
      else startPlay();
    });

  // keyboard: RTL — left goes forward, right goes back
  document.addEventListener("keydown", function (e) {
    if (document.body.classList.contains("nav-open")) return;
    if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
    if (e.key === "ArrowLeft" || e.key === " " || e.key === "PageDown") {
      e.preventDefault();
      stopPlay();
      if (i < STEPS.length - 1) go(i + 1);
    } else if (e.key === "ArrowRight" || e.key === "PageUp") {
      e.preventDefault();
      stopPlay();
      if (i > 0) go(i - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      stopPlay();
      go(0);
    } else if (e.key === "End") {
      e.preventDefault();
      stopPlay();
      go(STEPS.length - 1);
    }
  });

  // swipe on the figure (phone)
  var fig = $("#fig"),
    tx = 0,
    ty = 0;
  if (fig) {
    fig.addEventListener(
      "touchstart",
      function (e) {
        if (e.touches.length !== 1) return;
        tx = e.touches[0].clientX;
        ty = e.touches[0].clientY;
      },
      { passive: true },
    );
    fig.addEventListener(
      "touchend",
      function (e) {
        var t = e.changedTouches[0],
          dx = t.clientX - tx,
          dy = t.clientY - ty;
        if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
        stopPlay();
        if (dx < 0 && i < STEPS.length - 1) go(i + 1);
        if (dx > 0 && i > 0) go(i - 1);
      },
      { passive: true },
    );
  }

  /* ---------- hint toggle (delegated, survives every re-render) ---------- */
  document.addEventListener("click", function (e) {
    var btn =
      e.target && e.target.closest ? e.target.closest(".hintbtn") : null;
    if (!btn) return;
    var box = btn.parentNode.querySelector(".hintbox");
    var open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", open ? "false" : "true");
    if (box) box.hidden = open;
    var lab = btn.querySelector("span");
    if (lab) lab.textContent = open ? "مش واضح؟ خد تلميح" : "اقفل التلميح";
  });

  /* ---------- support: InstaPay address ----------
     One line to change when the address arrives. Empty = quiet placeholder,
     copy button disabled, nothing pretends to work. */
  /* =========================================================
     Saved progress — this browser only.
     ========================================================= */
  var PROG_KEY = "mathy.v1.progress";

  var store = (function () {
    try {
      var k = "__mathy_probe__";
      window.localStorage.setItem(k, "1");
      window.localStorage.removeItem(k);
      return window.localStorage;
    } catch (e) {
      return null;
    }
  })();

  function readProgress() {
    if (!store) return { lessons: {}, last: null };
    try {
      var raw = store.getItem(PROG_KEY);
      var p = raw ? JSON.parse(raw) : null;
      if (!p || typeof p !== "object" || !p.lessons)
        p = { lessons: {}, last: null };
      return p;
    } catch (e) {
      return { lessons: {}, last: null };
    }
  }
  function writeProgress(p) {
    if (!store) return;
    try {
      store.setItem(PROG_KEY, JSON.stringify(p));
    } catch (e) {}
  }
  function record(step) {
    if (!store) return;
    var p = readProgress();
    var rec = p.lessons[LESSON_ID] || { max: 1 };
    rec.step = step;
    rec.max = Math.max(rec.max || 1, step);
    rec.steps = STEPS.length;
    rec.done = step >= STEPS.length;
    rec.updated = Date.now();
    p.lessons[LESSON_ID] = rec;
    p.last = LESSON_ID;
    writeProgress(p);
  }

  var snbar = $("#snbar"),
    snpct = $("#snpct");
  function paintNav() {
    var p = readProgress();
    var rec = p.lessons[LESSON_ID];
    var max = rec && rec.max ? rec.max : 1;
    if (snbar) snbar.style.width = Math.round((max / STEPS.length) * 100) + "%";
    if (snpct)
      snpct.textContent =
        rec && rec.done
          ? "خلصت الدرس"
          : "وصلت لخطوة " + max + " من " + STEPS.length;
    $$(".sn-item").forEach(function (li) {
      var id = li.getAttribute("data-lesson");
      var r = p.lessons[id];
      var seen = !!(r && ((r.max && r.max > 1) || r.done));
      li.classList.toggle("visited", seen && id !== LESSON_ID);
    });
  }

  /* ---------- side nav / drawer ---------- */
  var navbtn = $("#navbtn"),
    scrim = $("#scrim"),
    snclose = $("#snclose"),
    sidenav = $("#sidenav");
  function openNav() {
    document.body.classList.add("nav-open");
    if (navbtn) navbtn.setAttribute("aria-expanded", "true");
    if (snclose) snclose.focus({ preventScroll: true });
  }
  function closeNav() {
    if (!document.body.classList.contains("nav-open")) return;
    document.body.classList.remove("nav-open");
    if (navbtn) {
      navbtn.setAttribute("aria-expanded", "false");
      navbtn.focus({ preventScroll: true });
    }
  }
  if (navbtn)
    navbtn.addEventListener("click", function () {
      if (document.body.classList.contains("nav-open")) closeNav();
      else openNav();
    });
  if (snclose) snclose.addEventListener("click", closeNav);
  if (scrim) scrim.addEventListener("click", closeNav);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("nav-open"))
      closeNav();
  });

  /* ---------- resume banner ---------- */
  var resumeEl = $("#resume"),
    resumeTxt = $("#resume-txt"),
    resumeGo = $("#resume-go"),
    resumeNew = $("#resume-new");

  function showResume(rec) {
    if (!resumeEl || !resumeTxt) return;
    var step = Math.max(1, Math.min(rec.step || 1, STEPS.length));
    resumeTxt.innerHTML = rec.done
      ? "خلّصت الدرس ده قبل كده. تقدر ترجع لأي خطوة من الشريط تحت."
      : "آخر مرة وقفت عند خطوة <b>" + step + "</b> من " + STEPS.length + ".";
    if (resumeGo)
      resumeGo.textContent = rec.done
        ? "ابدأ من الأول"
        : "كمّل من خطوة " + step;
    resumeEl.hidden = false;
  }
  if (resumeGo)
    resumeGo.addEventListener("click", function () {
      resumeEl.hidden = true;
      var rec = readProgress().lessons[LESSON_ID] || {};
      go(rec.done ? 0 : Math.max(0, (rec.step || 1) - 1));
    });
  if (resumeNew)
    resumeNew.addEventListener("click", function () {
      resumeEl.hidden = true;
      go(0);
    });

  (function initProgress() {
    var saved = readProgress().lessons[LESSON_ID];
    var deepLinked = /step-\d+/.test(location.hash);
    if (saved && !deepLinked && ((saved.max && saved.max > 1) || saved.done)) {
      showResume(saved);
    }
    paintNav();
  })();

  /* ---------- first paint ---------- */
  var deep = /step-(\d+)/.exec(location.hash);
  render(
    deep
      ? Math.min(STEPS.length - 1, Math.max(0, parseInt(deep[1], 10) - 1))
      : 0,
    false,
    1,
  );

  /* ---------- offline shell ---------- */
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
