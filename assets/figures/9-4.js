/* Mathy — figure for lesson 9-4. Called once by assets/lesson.js. */
window.FIGURES = window.FIGURES || {};
window.FIGURES["9-4"] = function(LESSON){

  var P = PLOT.mk({svg:"#fig", W:680, H:520, PL:46, PR:26, PT:26, PB:38});
  var curve = document.getElementById("curve");
  var gPts = document.getElementById("pts"), gGuides = document.getElementById("guides"), gEnds = document.getElementById("ends");

  var EX1 = function(x){ return x*x*x - 12*x + 12; };
  var EX2 = function(x){ return x*x - 4*x + 3; };
  var SQ  = function(x){ return x*x; };

  var V0 = {x0:-4,x1:4,y0:-8,y1:24,f:EX1,a:-3,b:3};
  var V1 = {x0:-0.6,x1:2.6,y0:-1,y1:5,f:SQ,a:0,b:2};
  var V2 = {x0:-4,x1:4,y0:-8,y1:34,f:EX1,a:-3,b:3};
  var V3 = {x0:-0.6,x1:3.6,y0:-2,y1:4,f:EX2,a:0,b:3};

  var LAB = [
    "قيمة عظمى وقيمة صغرى مطلقة على [a, b]",
    "المرشحين: النقاط الحرجة جوّه + الطرفين",
    "f(x) = x² على [0, 2] — العظمى عند الطرف",
    "الرسم f(x) — و f′(x) = 3x² − 12 = 3(x − 2)(x + 2)",
    "قيم الدالة عند الأربعة مرشحين",
    "28 عظمى مطلقة — −4 صغرى مطلقة",
    "f(x) = x² − 4x + 3 على [0, 3]",
    "3 عظمى مطلقة عند الطرف — −1 صغرى مطلقة",
    "الدرس كله في كارت",
    "الدرس كله في كارت"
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

  function ends(v){
    while (gEnds.firstChild) gEnds.removeChild(gEnds.firstChild);
    [v.a, v.b].forEach(function(x){
      P.el("line", {x1:P.X(x), y1:P.Y(v.y0), x2:P.X(x), y2:P.Y(v.y1), class:"guide on"}, gEnds);
      var t = P.el("text", {x:P.X(x), y:P.Y(v.y1)+16, "text-anchor":"middle", style:"font-size:13px;fill:#8b877c;direction:ltr"}, gEnds);
      t.textContent = x === v.a ? "a = " + x : "b = " + x;
    });
  }

  LESSON.draw = function(k){
    var v = k === 2 ? V1 : k >= 6 ? V3 : k >= 3 ? V2 : V0;
    P.setView(v);
    P.grid("#grid", "#axes");
    curve.setAttribute("d", P.pathFrom(v.f, v.a, v.b));
    while (gPts.firstChild) gPts.removeChild(gPts.firstChild);
    while (gGuides.firstChild) gGuides.removeChild(gGuides.firstChild);
    var lbl = document.getElementById("figlbl");
    if (lbl) lbl.innerHTML = (window.MATHY_ISO ? MATHY_ISO(LAB[k] || LAB[0]) : (LAB[k] || LAB[0]));
    ends(v);

    if (k >= 4 && k <= 5){
      mark(-3, EX1(-3), "21");
      mark(-2, EX1(-2), k >= 5 ? "28 — عظمى" : "28", "#a83a2a");
      mark(2, EX1(2), k >= 5 ? "−4 — صغرى" : "−4", "#1d6280");
      mark(3, EX1(3), "3");
    }
    if (k >= 7){
      mark(0, EX2(0), "3 — عظمى", "#a83a2a");
      mark(2, EX2(2), "−1 — صغرى", "#1d6280");
      mark(3, EX2(3), "0");
    }
  };

};
