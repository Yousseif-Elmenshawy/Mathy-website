/* Mathy — figure for lesson 9-3. Called once by assets/lesson.js. */
window.FIGURES = window.FIGURES || {};
window.FIGURES["9-3"] = function(LESSON){

  var P = PLOT.mk({svg:"#fig", W:680, H:520, PL:46, PR:26, PT:26, PB:38});
  var curve = document.getElementById("curve");
  var gPts = document.getElementById("pts"), gGuides = document.getElementById("guides"), gStrip = document.getElementById("strip");

  var EX1 = function(x){ return x*x*x + 3*x*x - 9*x - 7; };
  var EX2 = function(x){ return Math.cbrt(x*x) * (2*x - 5); };

  var V1 = {x0:-5,x1:3,y0:-30,y1:30,f:EX1};
  var V2 = {x0:-2.2,x1:3,y0:-9,y1:3,f:EX2};
  var LAB = [
    "قيمة عظمى وقيمة صغرى محلية",
    "من + إلى − قمة، ومن − إلى + قاع",
    "بدون تغيير إشارة: لا قمة ولا قاع",
    "f(x) = x³ + 3x² − 9x − 7",
    "الرسم f(x) — والشريط إشارة f′(x) = 3(x + 3)(x − 1)",
    "(−3, 20) و (1, −12)",
    "قيم الاختبار: −4 , 0 , 2",
    "جدول الإشارة على الرسم",
    "عظمى محلية 20 — صغرى محلية −12",
    "f(x) = x^(2/3)(2x − 5)",
    "الرسم f(x) — والشريط إشارة f′(x) = 10(x − 1) / 3∛x",
    "عظمى (0, 0) — صغرى (1, −3)",
    "الدرس كله: النقاط الحرجة ثم الإشارة",
    "الدرس كله: النقاط الحرجة ثم الإشارة"
  ];

  function mark(x, y, label, color){
    var g = P.el("g", {class:"pt on", "data-x":x}, gPts);
    P.el("circle", {cx:P.X(x), cy:P.Y(y), r:6, fill:color||"#0b5a4d", stroke:"#fffdf8", "stroke-width":3}, g);
    if (label){
      var t = P.el("text", {x:P.X(x)+12, y:P.Y(y)-12}, g);
      t.textContent = label;
    }
    return g;
  }

  /* the sign strip: the intervals and what the derivative does in each */
  function strip(v, cuts, signs){
    while (gStrip.firstChild) gStrip.removeChild(gStrip.firstChild);
    var yTop = P.Y(v.y0) - 26, h = 20;
    var edges = [v.x0].concat(cuts).concat([v.x1]);
    for (var i = 0; i < signs.length; i++){
      var a = P.X(edges[i]), b = P.X(edges[i+1]);
      P.el("rect", {x:a+2, y:yTop, width:Math.max(0,b-a-4), height:h, rx:5,
        fill: signs[i] === "+" ? "rgba(11,90,77,.10)" : "rgba(168,58,42,.10)",
        stroke: signs[i] === "+" ? "rgba(11,90,77,.30)" : "rgba(168,58,42,.28)"}, gStrip);
      var t = P.el("text", {x:(a+b)/2, y:yTop+15, "text-anchor":"middle", style:"font-size:15px;font-weight:700;direction:ltr",
        fill: signs[i] === "+" ? "#0b5a4d" : "#a83a2a"}, gStrip);
      t.textContent = signs[i];
    }
    cuts.forEach(function(c){
      var l = P.el("line", {x1:P.X(c), y1:yTop-4, x2:P.X(c), y2:yTop+h+4, class:"guide on"}, gStrip);
    });
  }

  LESSON.draw = function(k){
    var v = (k <= 9) ? V1 : V2;
    P.setView(v);
    P.grid("#grid", "#axes");
    curve.setAttribute("d", P.path(v.f));
    while (gPts.firstChild) gPts.removeChild(gPts.firstChild);
    while (gGuides.firstChild) gGuides.removeChild(gGuides.firstChild);
    while (gStrip.firstChild) gStrip.removeChild(gStrip.firstChild);
    var lbl = document.getElementById("figlbl");
    if (lbl) lbl.innerHTML = (window.MATHY_ISO ? MATHY_ISO(LAB[k] || LAB[0]) : (LAB[k] || LAB[0]));

    if (k >= 6 && k <= 9){
      mark(-3, EX1(-3), k >= 9 ? "عظمى 20" : "(−3, 20)", "#a83a2a");
      mark(1, EX1(1), k >= 9 ? "صغرى −12" : "(1, −12)", "#1d6280");
    }
    if (k === 8 || k === 9) strip(v, [-3, 1], ["+", "−", "+"]);

    if (k >= 11){
      strip(v, [0, 1], ["+", "−", "+"]);
      mark(0, EX2(0), "عظمى (0, 0)", "#a83a2a");
      mark(1, EX2(1), "صغرى (1, −3)", "#1d6280");
    }
  };

};
