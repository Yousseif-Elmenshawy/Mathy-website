/* Mathy — figure for lesson 9-2. Called once by assets/lesson.js. */
window.FIGURES = window.FIGURES || {};
window.FIGURES["9-2"] = function(LESSON){

  var svg = document.getElementById("fig");
  var P = PLOT.mk({svg:svg, W:680, H:500, PL:46, PR:26, PT:26, PB:38});
  var gPts = document.getElementById("pts"), gGuides = document.getElementById("guides");
  var curve = document.getElementById("curve");

  var cbrt = function(v){ return Math.cbrt(v); };
  // the opening curve: a cusp at 0 and two flat points
  var F0 = function(x){ return cbrt(x*x) - 0.9*x*x; };
  var EX1 = function(x){ return x*x*x + 6*x*x - 15*x + 1; };
  var EX2 = function(x){ return cbrt(x*x - 4*x + 3); };
  var CUBE = function(x){ return x*x*x; };

  var VIEWS = [
    {x0:-2.6,x1:2.6,y0:-4.2,y1:1.6,f:F0,lbl:"نقاط حرجة على منحنى متصل"},
    {x0:-2.6,x1:2.6,y0:-4.2,y1:1.6,f:F0,lbl:"الرسم f(x) — والمماس أفقي عند c"},
    {x0:-1.4,x1:1.4,y0:-1.2,y1:1.2,f:F0,lbl:"الرسم f(x) — ومماس رأسي عند c"},
    {x0:-8,x1:4,y0:-70,y1:130,f:EX1,lbl:"f(x) = x³ + 6x² − 15x + 1"},
    {x0:-8,x1:4,y0:-70,y1:130,f:EX1,lbl:"الرسم f(x) — و f′(x) = 3x² + 12x − 15"},
    {x0:-8,x1:4,y0:-70,y1:130,f:EX1,lbl:"3(x + 5)(x − 1) = 0"},
    {x0:-8,x1:4,y0:-70,y1:130,f:EX1,lbl:"y عند x = −5 و x = 1"},
    {x0:-8,x1:4,y0:-70,y1:130,f:EX1,lbl:"(−5, 101) و (1, −7)"},
    {x0:0,x1:4,y0:-2.2,y1:2.2,f:EX2,lbl:"f(x) = ∛(x² − 4x + 3)"},
    {x0:0,x1:4,y0:-2.2,y1:2.2,f:EX2,lbl:"الرسم f(x) — و f′(x) = (2x − 4) / 3∛((x² − 4x + 3)²)"},
    {x0:0,x1:4,y0:-2.2,y1:2.2,f:EX2,lbl:"تلات نقاط حرجة"},
    {x0:-1.9,x1:1.9,y0:-2.4,y1:2.4,f:CUBE,lbl:"f(x) = x³ — حرجة وليست عظمى ولا صغرى"}
  ];

  function mark(g, x, y, label, cls){
    var grp = P.el("g", {class:"pt on " + (cls || ""), "data-x":x}, g);
    P.el("circle", {cx:P.X(x), cy:P.Y(y), r:6, fill:"#0b5a4d", stroke:"#fffdf8", "stroke-width":3}, grp);
    if (label){
      var t = P.el("text", {x:P.X(x)+12, y:P.Y(y)-12}, grp);
      t.textContent = label;
    }
    return grp;
  }

  LESSON.draw = function(k){
    var v = VIEWS[k] || VIEWS[0];
    P.setView(v);
    P.grid("#grid", "#axes");
    curve.setAttribute("d", P.path(v.f));
    while (gPts.firstChild) gPts.removeChild(gPts.firstChild);
    while (gGuides.firstChild) gGuides.removeChild(gGuides.firstChild);
    var lbl = document.getElementById("figlbl");
    if (lbl) lbl.innerHTML = (window.MATHY_ISO ? MATHY_ISO(v.lbl) : (v.lbl));

    if (k === 0){
      mark(gPts, 0, F0(0), "c₁");
      mark(gPts, -0.49, F0(-0.49), "c₂");
      mark(gPts, 0.49, F0(0.49), "c₃");
    }
    if (k === 1){
      P.tangent(gGuides, F0, 0.49, 0.55);
      gGuides.lastChild.classList.add("on");
      mark(gPts, 0.49, F0(0.49), "f′(c) = 0");
    }
    if (k === 2){
      P.vline(gGuides, 0).classList.add("on");
      mark(gPts, 0, F0(0), "مماس رأسي");
    }
    if (k >= 6 && k <= 7){
      mark(gPts, -5, EX1(-5), "(−5, 101)");
      mark(gPts, 1, EX1(1), "(1, −7)");
    }
    if (k >= 9 && k <= 10){
      mark(gPts, 1, 0, "(1, 0)");
      mark(gPts, 2, -1, "(2, −1)");
      mark(gPts, 3, 0, "(3, 0)");
    }
    if (k === 11){
      P.tangent(gGuides, CUBE, 0, 0.9);
      gGuides.lastChild.classList.add("on");
      mark(gPts, 0, 0, "f′(0) = 0");
    }
  };

};
