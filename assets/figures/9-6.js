/* Mathy — figure for lesson 9-6. Builds its own axes, points and guides inside
   the empty <svg id="fig"><g id="scene"></g></svg> of the page, then paints the
   state each step asks for. Called once by assets/lesson.js. */
window.FIGURES = window.FIGURES || {};
window.FIGURES["9-6"] = function(LESSON){
  "use strict";
  var G = LESSON.geo;
  var F = G.F, A = G.A, B = G.B, INFL = G.INFL, CRIT = G.CRIT, XINTS = G.XINTS,
      VIEW = G.VIEW, W = G.W, H = G.H, PL = G.PL, PR = G.PR, PT = G.PT, PB = G.PB,
      SX = G.SX, SY = G.SY, num = G.num, ON_AXIS_ID = G.ON_AXIS_ID;
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(s, r){ return (r || document).querySelector(s); }
  function $$(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var NS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs, parent){
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs.hasOwnProperty(k)) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  /* the drawing surface, built here so the page markup stays empty */
  var fig = document.getElementById("fig");
  var scene = document.getElementById("scene");
  scene.innerHTML =
    '<defs>' +
      '<clipPath id="plot"><rect x="' + PL + '" y="' + PT + '" width="' + (W - PL - PR) + '" height="' + (H - PT - PB) + '"/></clipPath>' +
      '<marker id="arw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
        '<path d="M0 1 L9 5 L0 9 z" fill="#4a473f"/></marker>' +
    '</defs>' +
    '<g id="shade"></g><g id="grid"></g><g id="axes"></g><g id="guides"></g>' +
    '<path id="curve" clip-path="url(#plot)" d=""></path><g id="pts"></g>';
  fig.setAttribute("viewBox", "0 0 " + W + " " + H);
  fig.setAttribute("aria-label", "الرسم البياني لمنحنى الدالة f(x) = x³ − 3x² + 4 مع النقاط الحرجة ونقطة الانعطاف");

  var chipsHost = document.createElement("div");
  chipsHost.className = "chips";
  chipsHost.id = "chips";
  chipsHost.innerHTML = '<span class="chip" data-chip="crit">نقاط حرجة</span>' +
    '<span class="chip" data-chip="max">عظمى محلية</span>' +
    '<span class="chip" data-chip="min">صغرى محلية</span>' +
    '<span class="chip" data-chip="infl">نقطة انعطاف</span>' +
    '<span class="chip" data-chip="xint">تقاطع المحاور</span>';
  fig.parentNode.insertBefore(chipsHost, fig.nextSibling);

  var lbl = document.getElementById("figlbl");
  if (lbl) lbl.textContent = "f(x) = x³ − 3x² + 4";

  /* =========================================================
     PART 3 — DRAWING
     ========================================================= */
  var fig = $("#fig");
  var gGrid = $("#grid"), gAxes = $("#axes"), gGuides = $("#guides"),
      gPts = $("#pts"), gShade = $("#shade"), curveEl = $("#curve");

  fig.setAttribute("viewBox", "0 0 " + W + " " + H);
  var clipRect = $("#plot rect");
  if (clipRect) clipRect.setAttribute("height", H - PT - PB);

  (function drawFrame(){
    var x, y, i;
    // grid
    for (x = Math.ceil(VIEW.xMin); x <= VIEW.xMax; x++){
      if (x === 0) continue;
      svg("line", {x1:SX(x), y1:SY(VIEW.yMax), x2:SX(x), y2:SY(VIEW.yMin), "class":"grid-l"}, gGrid);
    }
    for (y = Math.ceil(VIEW.yMin); y <= VIEW.yMax; y++){
      if (y === 0) continue;
      svg("line", {x1:SX(VIEW.xMin), y1:SY(y), x2:SX(VIEW.xMax), y2:SY(y), "class":"grid-l"}, gGrid);
    }
    // axes
    var ax = SY(0), ay = SX(0);
    svg("line", {x1:SX(VIEW.xMin), y1:ax, x2:SX(VIEW.xMax), y2:ax, "class":"axis", "marker-end":"url(#arw)"}, gAxes);
    svg("line", {x1:ay, y1:SY(VIEW.yMin), x2:ay, y2:SY(VIEW.yMax), "class":"axis", "marker-end":"url(#arw)"}, gAxes);
    // tick labels
    for (x = Math.ceil(VIEW.xMin); x <= VIEW.xMax; x++){
      if (x === 0) continue;
      var t = svg("text", {x:SX(x), y:ax + 16, "class":"tick", "text-anchor":"middle", "data-x":String(x)}, gAxes);
      t.textContent = num(x);
    }
    for (y = Math.ceil(VIEW.yMin); y <= VIEW.yMax; y++){
      if (y === 0) continue;
      var t2 = svg("text", {x:ay - 9, y:SY(y) + 4, "class":"tick", "text-anchor":"end"}, gAxes);
      t2.textContent = num(y);
    }
    var ox = svg("text", {x:ay - 9, y:ax + 16, "class":"tick", "text-anchor":"end"}, gAxes); ox.textContent = "0";
    var xn = svg("text", {x:SX(VIEW.xMax) - 4, y:ax - 9, "class":"axis-name", "text-anchor":"end"}, gAxes); xn.textContent = "x";
    var yn = svg("text", {x:ay, y:SY(VIEW.yMax) - 5, "class":"axis-name", "text-anchor":"middle"}, gAxes); yn.textContent = "y";

    // shades for increasing / decreasing
    var bands = [[VIEW.xMin, A.x, "inc"], [A.x, B.x, "dec"], [B.x, VIEW.xMax, "inc"]];
    bands.forEach(function(b){
      svg("rect", {x:SX(b[0]), y:SY(VIEW.yMax), width:SX(b[1])-SX(b[0]), height:SY(VIEW.yMin)-SY(VIEW.yMax),
        fill: b[2]==="inc" ? "rgba(11,90,77,.055)" : "rgba(168,58,42,.06)", "class":"shade", "data-shade":b[2]}, gShade);
    });

    // guides
    [[A.x,"g0"],[INFL.x,"g1"],[B.x,"g2"]].forEach(function(p){
      if (Math.abs(p[0]) < 1e-9) return;           // coincides with the y-axis
      svg("line", {x1:SX(p[0]), y1:SY(0), x2:SX(p[0]), y2:SY(VIEW.yMax)-8,
        "class":"guide", "data-guide":num(p[0])}, gGuides);
    });

    // tangents (horizontal, at f' = 0)
    [A.x, B.x].forEach(function(xv){
      var yy = SY(F.f(xv));
      svg("line", {x1:SX(xv)-52, y1:yy, x2:SX(xv)+52, y2:yy, "class":"tangent", "data-tan":num(xv)}, gGuides);
    });

    // points
    var POINTS = [
      { id:"A", x:A.x, y:A.y, dx: 12, dy:-10, anchor:"start", r:6, fill:"#a83a2a" },
      { id:"B", x:B.x, y:B.y, dx: 16, dy: 24, anchor:"start", r:6, fill:"#1d6280" },
      { id:"C", x:INFL.x, y:INFL.y, dx: 26, dy:-2, anchor:"start", r:5, fill:"#8a6a17", open:true },
      { id:"D", x:XINTS[0], y:0, dx:-9, dy:-11, anchor:"end", r:5, fill:"#57544c" },
      { id:"E", x:3, y:F.f(3), dx:-9, dy:-11, anchor:"end", r:5, fill:"#57544c" }
    ];
    POINTS.forEach(function(p){
      if (Math.abs(p.y) < 1e-9) ON_AXIS_ID[String(Math.round(p.x))] = p.id;
      var g = svg("g", {"class":"pt" + (p.open ? " open" : ""), "data-pt":p.id}, gPts);
      svg("circle", {cx:SX(p.x), cy:SY(p.y), r:p.r, fill:p.fill}, g);
      var t = svg("text", {x:SX(p.x)+p.dx, y:SY(p.y)+p.dy, "text-anchor":p.anchor}, g);
      t.textContent = "(" + num(p.x) + ", " + num(p.y) + ")";
    });

    // Arabic annotations near max / min / inflection
    var ANNOTS = [
      { id:"max",  x:A.x, y:A.y, dx:11, dy:-34, anchor:"end", txt:"قيمة عظمى", cls:"max" },
      { id:"min",  x:B.x, y:B.y, dx:16, dy: 50, anchor:"end", txt:"قيمة صغرى", cls:"min" },
      { id:"infl", x:INFL.x, y:INFL.y, dx:-16, dy: 20, anchor:"start", txt:"انعطاف", cls:"infl" }
    ];
    ANNOTS.forEach(function(a){
      var t = svg("text", {x:SX(a.x)+a.dx, y:SY(a.y)+a.dy, "text-anchor":a.anchor,
        "class":"annot lbl-ar", "data-annot":a.id, fill: a.cls==="max" ? "#a83a2a" : (a.cls==="min" ? "#1d6280" : "#8a6a17"),
        "font-size":"17.5", "font-weight":"600", direction:"rtl"}, gPts);
      t.textContent = a.txt;
    });
  })();

  function pathTo(xEnd){
    var d = "", started = false, N = 260;
    for (var i=0; i<=N; i++){
      var x = VIEW.xMin + (xEnd - VIEW.xMin) * i/N;
      var y = F.f(x);
      if (y > VIEW.yMax + 1.2 || y < VIEW.yMin - 1.2) { started = false; continue; }
      d += (started ? "L" : "M") + SX(x).toFixed(2) + " " + SY(y).toFixed(2) + " ";
      started = true;
    }
    return d;
  }

  function setCurve(frac, animate){
    if (frac <= 0){ curveEl.setAttribute("d",""); curveEl.style.strokeDasharray="none"; return; }
    var xEnd = VIEW.xMin + (VIEW.xMax - VIEW.xMin) * frac;
    curveEl.setAttribute("d", pathTo(xEnd));
    if (!animate || REDUCED){
      curveEl.style.transition = "none";
      curveEl.style.strokeDasharray = "none";
      curveEl.style.strokeDashoffset = "0";
      return;
    }
    var L = curveEl.getTotalLength();
    curveEl.style.transition = "none";
    curveEl.style.strokeDasharray = L + " " + L;
    curveEl.style.strokeDashoffset = L;
    void curveEl.getBoundingClientRect();
    curveEl.style.transition = "stroke-dashoffset 950ms cubic-bezier(.3,.5,.3,1)";
    curveEl.style.strokeDashoffset = "0";
  }

  /* what each step asks the figure to show */
  LESSON.draw = function(k, animate){
    var st = LESSON.steps[k];
    var v = st.view;
    var figEl = document.querySelector(".figure");
    if (figEl) figEl.classList.toggle("idle", v.pts.length === 0 && v.guides.length === 0);
    setCurve(v.curve, animate && k > 0 && v.curve === 1);

    $$(".pt", gPts).forEach(function(g){
      g.classList.toggle("on", v.pts.indexOf(g.getAttribute("data-pt")) > -1);
    });
    $$(".annot", gPts).forEach(function(t){
      t.classList.toggle("on", v.labels.indexOf(t.getAttribute("data-annot")) > -1);
    });
    $$(".guide", gGuides).forEach(function(l){
      l.classList.toggle("on", v.guides.some(function(x){ return num(x) === l.getAttribute("data-guide"); }));
    });
    $$(".tangent", gGuides).forEach(function(l){
      l.classList.toggle("on", v.tangents.some(function(x){ return num(x) === l.getAttribute("data-tan"); }));
    });
    $$(".shade", gShade).forEach(function(r){ r.classList.toggle("on", !!v.shade); });
    $$(".tick[data-x]", gAxes).forEach(function(t){
      var owner = ON_AXIS_ID[t.getAttribute("data-x")];
      t.style.display = (owner && v.pts.indexOf(owner) > -1) ? "none" : "";
    });

    var chipOn = { crit: k >= 6, max: k >= 8, min: k >= 9, infl: k >= 11, xint: k >= 13 };
    $$(".chip").forEach(function(c){ c.classList.toggle("on", !!chipOn[c.getAttribute("data-chip")]); });
  };
};
