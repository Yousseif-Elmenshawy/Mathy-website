/* Mathy — lesson 10-8: the answering behaviour and the progress ring. */
window.FIGURES = window.FIGURES || {};
window.FIGURES["10-8"] = function(LESSON){
  var QS = LESSON.qs, iso = LESSON.iso;
  /* ---------- answering ---------- */
  var ans = {};          // index -> {ok:bool, i:int}

  function apply(qEl){
    var i = +qEl.getAttribute("data-q");
    var a = ans[i];
    if (!a) return;
    var opts = qEl.querySelectorAll(".opt");
    for (var j = 0; j < opts.length; j++){
      var o = opts[j];
      o.disabled = true;
      if (+o.getAttribute("data-i") === a.i) o.classList.add(a.ok ? "right" : "wrong");
      if (!a.ok && +o.getAttribute("data-ok") === 1) o.classList.add("right");
      o.setAttribute("aria-pressed", +o.getAttribute("data-i") === a.i ? "true" : "false");
    }
    var fb = qEl.querySelector(".fb");
    if (fb) fb.classList.add("on");
  }

  function answered(){
    var n = 0, right = 0;
    for (var k in ans){ n++; if (ans[k].ok) right++; }
    return {n: n, right: right};
  }

  document.addEventListener("click", function(e){
    var o = e.target.closest ? e.target.closest(".opt") : null;
    if (o){
      var qEl = o.closest(".q");
      var i = +qEl.getAttribute("data-q");
      if (ans[i]) return;
      ans[i] = {ok: o.getAttribute("data-ok") === "1", i: +o.getAttribute("data-i")};
      apply(qEl);
      if (LESSON.draw) LESSON.draw(currentStep(), false, 0);
      return;
    }
    var rs = e.target.closest ? e.target.closest("#quizrestart") : null;
    if (rs){
      ans = {};
      var dots = document.querySelectorAll(".dot");
      if (dots[1]) dots[1].click();
      if (LESSON.draw) LESSON.draw(1, false, 0);
    }
  });

  function currentStep(){
    var dots = document.querySelectorAll(".dot");
    for (var i = 0; i < dots.length; i++) if (dots[i].classList.contains("on")) return i;
    return 0;
  }

  /* ---------- figure: a ring of ten answers ---------- */
  var NS = "http://www.w3.org/2000/svg";
  var g = document.getElementById("stage");
  var CX = 280, CY = 180, R = 112;

  function arc(a0, a1, col, w){
    var p0 = [CX + R * Math.cos(a0), CY + R * Math.sin(a0)];
    var p1 = [CX + R * Math.cos(a1), CY + R * Math.sin(a1)];
    var big = (a1 - a0) > Math.PI ? 1 : 0;
    var e = document.createElementNS(NS, "path");
    e.setAttribute("d", "M" + p0[0] + " " + p0[1] + " A" + R + " " + R + " 0 " + big + " 1 " + p1[0] + " " + p1[1]);
    e.setAttribute("fill", "none");
    e.setAttribute("stroke", col);
    e.setAttribute("stroke-width", w || 12);
    e.setAttribute("stroke-linecap", "round");
    g.appendChild(e);
    return e;
  }

  LESSON.draw = function(k){
    while (g.firstChild) g.removeChild(g.firstChild);
    var n = QS.length, gap = 0.13;
    var start = -Math.PI / 2;
    for (var i = 0; i < n; i++){
      var a0 = start + i * (2 * Math.PI / n) + gap / 2;
      var a1 = start + (i + 1) * (2 * Math.PI / n) - gap / 2;
      var col = "#e4ded0";
      if (ans[i]) col = ans[i].ok ? "#0b5a4d" : "#c08a7f";
      arc(a0, a1, col);
    }
    var t = document.createElementNS(NS, "text");
    t.setAttribute("x", CX); t.setAttribute("y", CY + 4);
    t.setAttribute("text-anchor", "middle");
    t.setAttribute("style", "font-size:40px;font-weight:700;fill:#0b5a4d;direction:ltr;unicode-bidi:isolate");
    t.textContent = answered().right + " / " + n;
    g.appendChild(t);
    var t2 = document.createElementNS(NS, "text");
    t2.setAttribute("x", CX); t2.setAttribute("y", CY + 38);
    t2.setAttribute("text-anchor", "middle");
    t2.setAttribute("style", "font-size:15px;fill:#57544c");
    t2.textContent = "إجابات صح";
    g.appendChild(t2);

    var box = document.getElementById("scorebox");
    if (box){
      var a = answered();
      var missed = [];
      for (var j = 0; j < n; j++) if (!ans[j] || !ans[j].ok) missed.push(j);
      var h = '<p class="quiz-score" style="font-size:17px">جبت <b>' + a.right + '</b> من <b>' + n + '</b> صح، وجاوبت على <b>' + a.n + '</b> سؤال.</p>';
      if (a.n < n) h += '<p style="margin-top:8px;font-size:14px;color:#57544c">لسه فيه ' + (n - a.n) + ' سؤال مش مجاوب عليه. تقدر ترجع لهم من النقط اللي تحت.</p>';
      if (missed.length){
        h += '<ul class="recap" style="margin-top:12px">';
        missed.forEach(function(j){
          h += '<li><span class="k">سؤال ' + (j + 1) + '</span><span class="v"><a href="' + QS[j].link + '">' + QS[j].lt + '</a></span></li>';
        });
        h += '</ul>';
      } else {
        h += '<p style="margin-top:10px;font-size:14px;color:#0b5a4d">كل الإجابات صح. جرّب امتحان تاني بعد كده.</p>';
      }
      h += '<div class="quiz-bar"><button class="btn" id="quizrestart" type="button">جرّب تاني من الأول</button></div>';
      box.innerHTML = h;
    }

    var fl = document.getElementById("figlbl");
    if (fl) fl.textContent = k >= LESSON.steps.length - 1 ? "نتيجة الامتحان" : "تقدّمك في الامتحان";
  };

};
