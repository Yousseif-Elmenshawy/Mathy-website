/* Mathy — figure for lesson 9-1. Called once by assets/lesson.js. */
window.FIGURES = window.FIGURES || {};
window.FIGURES["9-1"] = function(LESSON){

  function $(s){ return document.querySelector(s); }
  var W = 680, H = 430, PL = 44, PR = 24, PT = 22, PB = 34;

  var X3 = function(x){ return x*x*x; };
  var VIEWS = window.VIEWS = [
    { x0:-3.4, x1:3.4, y0:-7, y1:7, f:function(x){ return X3(x) - 3*x*x + 4; }, d:function(x){ return 3*x*x - 6*x; }, lab:"f(x) = x³ − 3x² + 4   /   f′(x) = 3x² − 6x" },
    { x0:-3.4, x1:3.4, y0:-4, y1:6, f:function(){ return 3; }, d:function(){ return 0; }, lab:"f(x) = 3   /   f′(x) = 0" },
    { x0:-2.6, x1:2.6, y0:-8, y1:8, f:function(x){ return X3(x); }, d:function(x){ return 3*x*x; }, lab:"f(x) = x³   /   f′(x) = 3x²" },
    { x0:-3.4, x1:3.4, y0:-7, y1:7, f:function(x){ return X3(x) - 3*x*x + 4; }, d:function(x){ return 3*x*x - 6*x; }, lab:"f(x) = x³ − 3x² + 4   /   f′(x) = 3x² − 6x" },
    { x0:-2.2, x1:3.2, y0:-7, y1:7, f:function(x){ return x*x*(x-2); }, d:function(x){ return 3*x*x - 4*x; }, lab:"f(x) = x²(x − 2)   /   f′(x) = 3x² − 4x" },
    { x0:-4.2, x1:4.2, y0:-1.2, y1:1.2, f:function(x){ return x/(x*x+1); }, d:function(x){ return (1 - x*x)/Math.pow(x*x+1,2); }, lab:"f(x) = x/(x² + 1)   /   f′(x) = (1 − x²)/(x² + 1)²" },
    { x0:-1.9, x1:1.9, y0:-2.2, y1:7.5, f:function(x){ return Math.pow(x*x-1,3); }, d:function(x){ return 6*x*Math.pow(x*x-1,2); }, lab:"f(x) = (x² − 1)³   /   f′(x) = 6x(x² − 1)²" },
    { x0:-6.6, x1:6.6, y0:-1.6, y1:1.6, f:function(x){ return Math.sin(x); }, d:function(x){ return Math.cos(x); }, lab:"f(x) = sin x   /   f′(x) = cos x" },
    { x0:-6.6, x1:6.6, y0:-2.6, y1:2.6, f:function(x){ return Math.sin(2*x); }, d:function(x){ return 2*Math.cos(2*x); }, lab:"f(x) = sin 2x   /   f′(x) = 2 cos 2x" },
    { x0:-6.6, x1:6.6, y0:-2.6, y1:2.6, f:function(x){ return Math.sin(2*x); }, d:function(x){ return 2*Math.cos(2*x); }, lab:"y = sin 2x   /   y′ = 2 cos 2x" },
    { x0:-6.6, x1:6.6, y0:-4.6, y1:4.6, f:function(x){ return 2*Math.cos(2*x); }, d:function(x){ return -4*Math.sin(2*x); }, lab:"y′ = 2 cos 2x   /   y″ = −4 sin 2x" },
    { x0:-6.6, x1:6.6, y0:-8.6, y1:8.6, f:function(x){ return -4*Math.sin(2*x); }, d:function(x){ return -8*Math.cos(2*x); }, lab:"y″ = −4 sin 2x   /   y‴ = −8 cos 2x" },
    { x0:-6.6, x1:6.6, y0:-16.5, y1:16.5, f:function(x){ return -8*Math.cos(2*x); }, d:function(x){ return 16*Math.sin(2*x); }, lab:"y‴ = −8 cos 2x   /   y⁗ = 16 sin 2x" }
  ];

  function sx(x, v){ return PL + (x - v.x0)/(v.x1 - v.x0) * (W - PL - PR); }
  function sy(y, v){ return H - PB - (y - v.y0)/(v.y1 - v.y0) * (H - PT - PB); }

  var lastKey = "";
  function drawGrid(v){
    var key = [v.x0,v.x1,v.y0,v.y1].join(",");
    if (key === lastKey) return;
    lastKey = key;
    var NS = "http://www.w3.org/2000/svg";
    var g = $("#grid"), a = $("#axes");
    g.innerHTML = ""; a.innerHTML = "";
    function el(tag, attrs, parent){
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      parent.appendChild(e); return e;
    }
    var stepX = 1, stepY = (v.y1 - v.y0) > 12 ? 4 : ((v.y1 - v.y0) > 5 ? 2 : 1);
    if ((v.x1 - v.x0) > 9) stepX = 2;
    for (var x = Math.ceil(v.x0/stepX)*stepX; x <= v.x1; x += stepX){
      if (Math.abs(x) < 1e-9) continue;
      el("line", {x1:sx(x,v), y1:sy(v.y0,v), x2:sx(x,v), y2:sy(v.y1,v), class:"grid-l"}, g);
      el("text", {x:sx(x,v), y:sy(0,v)+18, class:"tick", "text-anchor":"middle"}, a).textContent = String(x).replace("-","−");
    }
    for (var y = Math.ceil(v.y0/stepY)*stepY; y <= v.y1; y += stepY){
      if (Math.abs(y) < 1e-9) continue;
      el("line", {x1:sx(v.x0,v), y1:sy(y,v), x2:sx(v.x1,v), y2:sy(y,v), class:"grid-l"}, g);
      el("text", {x:sx(0,v)-9, y:sy(y,v)+6, class:"tick", "text-anchor":"end"}, a).textContent = String(y).replace("-","−");
    }
    el("line", {x1:sx(v.x0,v), y1:sy(0,v), x2:sx(v.x1,v), y2:sy(0,v), class:"axis"}, a);
    el("line", {x1:sx(0,v), y1:sy(v.y0,v), x2:sx(0,v), y2:sy(v.y1,v), class:"axis"}, a);
    el("text", {x:sx(v.x1,v)-6, y:sy(0,v)-8, class:"axis-name", "text-anchor":"end"}, a).textContent = "x";
    el("text", {x:sx(0,v)+9, y:sy(v.y1,v)+14, class:"axis-name"}, a).textContent = "y";
  }

  function pathOf(fn, v){
    var N = 420, d = "", started = false;
    for (var n = 0; n <= N; n++){
      var x = v.x0 + (v.x1 - v.x0) * n / N;
      var y = fn(x);
      if (!isFinite(y)){ started = false; continue; }
      var px = sx(x, v), py = sy(y, v);
      d += (started ? "L" : "M") + px.toFixed(1) + " " + py.toFixed(1) + " ";
      started = true;
    }
    return d;
  }
  /* the page's draw hook: called by the engine on every step */
  LESSON.draw = function(k){
    var v = VIEWS[LESSON.steps[k].view] || VIEWS[0];
    drawGrid(v);
    document.getElementById("cv1").setAttribute("d", pathOf(v.f, v));
    document.getElementById("cv2").setAttribute("d", pathOf(v.d, v));
    var parts = v.lab.split(/\s+\/\s+/);
    var l1 = document.getElementById("lg1"), l2 = document.getElementById("lg2");
    if (l1 && parts[0]) l1.textContent = parts[0];
    if (l2 && parts[1]) l2.textContent = parts[1];
  };

};
