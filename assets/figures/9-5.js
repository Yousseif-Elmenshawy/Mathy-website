/* Mathy — figure for lesson 9-5. Called once by assets/lesson.js. */
window.FIGURES = window.FIGURES || {};
window.FIGURES["9-5"] = function(LESSON){

  var P = PLOT.mk({svg:"#fig", W:680, H:520, PL:46, PR:26, PT:26, PB:38});
  var curve = document.getElementById("curve");
  var gPts = document.getElementById("pts"), gGuides = document.getElementById("guides"), gStrip = document.getElementById("strip");

  var EX1 = function(x){ return x*x*x + 3*x*x - 9*x + 2; };
  var EX2 = function(x){ return 6/(x*x + 3); };
  var EX3 = function(x){ return x*x*x*x + x*x*x - 3*x*x + 1; };
  var BEND = function(x){ return 0.5*x*x*x - 1.5*x; };   // a plain S for the idea

  var V0 = {x0:-3,x1:3,y0:-6,y1:6,f:BEND};
  var V1 = {x0:-5,x1:3,y0:-30,y1:34,f:EX1};
  var V2 = {x0:-4,x1:4,y0:-0.6,y1:2.6,f:EX2};
  var V3 = {x0:-2.4,x1:2,y0:-3.4,y1:4,f:EX3};

  var LAB = [
    "f″ > 0 يعني ∪ — f″ < 0 يعني ∩",
    "اشتق مرتين: f″ هي اللي بتحدد التقعر",
    "الرسم f(x) — و f″(x) = 6x + 6",
    "f″ سالبة شمال −1 وموجبة على يمينها",
    "مقعر لأعلى على ]−∞, −1[ ولأسفل على ]−1, ∞[",
    "الرسم f(x) — والشريط إشارة f″(x) = 36(x² − 1)/(x² + 3)³",
    "لأسفل برّه [−1, 1] ولأعلى جوّاها",
    "نقطة الانعطاف: تغيّر تقوّس + مماس",
    "الرسم f(x) — و f″(x) = 6(2x − 1)(x + 1)",
    "نقطتا انعطاف: (1/2, 7/16) و (−1, −2)",
    "الدرس في كارت"
  ];

  function mark(x, y, label, color){
    var g = P.el("g", {class:"pt on", "data-x":x}, gPts);
    P.el("circle", {cx:P.X(x), cy:P.Y(y), r:6, fill:color||"#8a6a17", stroke:"#fffdf8", "stroke-width":3}, g);
    if (label){
      var t = P.el("text", {x:P.X(x)+12, y:P.Y(y)-12}, g);
      t.textContent = label;
    }
    return g;
  }

  function strip(v, cuts, signs){
    while (gStrip.firstChild) gStrip.removeChild(gStrip.firstChild);
    var yTop = P.Y(v.y0) - 26, h = 20;
    var edges = [v.x0].concat(cuts).concat([v.x1]);
    for (var i = 0; i < signs.length; i++){
      var a = P.X(edges[i]), b = P.X(edges[i+1]);
      P.el("rect", {x:a+2, y:yTop, width:Math.max(0,b-a-4), height:h, rx:5,
        fill: signs[i] === "+" ? "rgba(29,98,128,.10)" : "rgba(138,106,23,.12)",
        stroke: signs[i] === "+" ? "rgba(29,98,128,.30)" : "rgba(138,106,23,.30)"}, gStrip);
      var t = P.el("text", {x:(a+b)/2, y:yTop+15, "text-anchor":"middle", style:"font-size:15px;font-weight:700;direction:ltr",
        fill: signs[i] === "+" ? "#1d6280" : "#8a6a17"}, gStrip);
      t.textContent = signs[i];
    }
    cuts.forEach(function(c){
      P.el("line", {x1:P.X(c), y1:yTop-4, x2:P.X(c), y2:yTop+h+4, class:"guide on"}, gStrip);
    });
  }

  LESSON.draw = function(k){
    var v = k <= 1 ? V0 : k <= 5 ? (k === 5 ? V2 : V1) : k === 6 ? V2 : V3;
    P.setView(v);
    P.grid("#grid", "#axes");
    curve.setAttribute("d", P.path(v.f));
    while (gPts.firstChild) gPts.removeChild(gPts.firstChild);
    while (gGuides.firstChild) gGuides.removeChild(gGuides.firstChild);
    while (gStrip.firstChild) gStrip.removeChild(gStrip.firstChild);
    var lbl = document.getElementById("figlbl");
    if (lbl) lbl.innerHTML = (window.MATHY_ISO ? MATHY_ISO(LAB[k] || LAB[0]) : (LAB[k] || LAB[0]));

    if (k === 0){
      var t1 = P.el("text", {x:P.X(-2), y:P.Y(4.6), "text-anchor":"middle", style:"font-size:22px;fill:#8a6a17;direction:ltr"}, gPts);
      t1.textContent = "∩";
      var t2 = P.el("text", {x:P.X(2), y:P.Y(-4.6), "text-anchor":"middle", style:"font-size:22px;fill:#1d6280;direction:ltr"}, gPts);
      t2.textContent = "∪";
    }
    if (k === 4) strip(v, [-1], ["−", "+"]);
    if (k === 5 || k === 6) strip(v, [-1, 1], ["+", "−", "+"]);
    if (k >= 4 && k <= 5) mark(-1, EX1(-1), "(−1, 13)", "#8a6a17");
    if (k === 6 || k === 7){
      mark(-1, EX2(-1), "(−1, 1.5)", "#8a6a17");
      mark(1, EX2(1), "(1, 1.5)", "#8a6a17");
    }
    if (k >= 8){
      mark(0.5, EX3(0.5), k >= 9 ? "(1/2, 7/16)" : "", "#8a6a17");
      mark(-1, EX3(-1), k >= 9 ? "(−1, −2)" : "", "#8a6a17");
    }
  };

};
