/* Mathy — figure for lesson 9-7. Called once by assets/lesson.js. */
window.FIGURES = window.FIGURES || {};
window.FIGURES["9-7"] = function(LESSON){

  var NS = "http://www.w3.org/2000/svg";
  var svg = document.getElementById("fig");
  var g = document.getElementById("scene");

  function el(tag, attrs, parent){
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    (parent || g).appendChild(e);
    return e;
  }
  function clear(){ while (g.firstChild) g.removeChild(g.firstChild); }
  function txt(x, y, s, size, fill, anchor){
    var t = el("text", {x:x, y:y, "text-anchor":anchor||"middle",
      style:"font-size:"+(size||15)+"px;fill:"+(fill||"#57544c")+";direction:ltr;unicode-bidi:isolate"}, g);
    t.textContent = s;
    return t;
  }
  function label(x, y, s){
    var t = el("text", {x:x, y:y, "text-anchor":"middle",
      style:"font-size:14px;fill:#0b5a4d;font-weight:600;direction:ltr;unicode-bidi:isolate"}, g);
    t.textContent = s;
    return t;
  }

  function dim(x1,y1,x2,y2,col){
    el("line",{x1:x1,y1:y1,x2:x2,y2:y2,stroke:col||"#c9962f","stroke-width":1.5,"stroke-dasharray":"4 4"},g);
  }
  function tick(x,y,col){
    el("circle",{cx:x,cy:y,r:2.6,fill:col||"#c9962f"},g);
  }

  /* isometric open box: square base of side x, height h */
  function box(xv, hv, showV){
    clear();
    var cx = 330, cy = 262;
    var a = 132, b = 66;                 // half width, depth offset
    var H = hv * 30;                     // height in pixels, to scale
    var pA = [cx-a, cy], pB = [cx, cy+b], pC = [cx+a, cy];
    var tA = [cx-a, cy-H], tB = [cx, cy+b-H], tC = [cx+a, cy-H];
    function poly(pts, fill, dash){
      el("path",{d:"M"+pts.map(q=>q[0]+" "+q[1]).join(" L")+" Z", fill:fill,
        stroke:"#0b5a4d","stroke-width":2,"stroke-linejoin":"round",
        "stroke-dasharray":dash||"none"},g);
    }
    // open top (the inside), drawn first
    poly([tA,tB,tC,[cx, cy-b-H]], "#e8e2d1");
    // the two visible sides
    poly([pA,pB,tB,tA], "#f7f3e7");
    poly([pC,pB,tB,tC], "#fbf8f0");
    // dashed rim of the opening
    el("path",{d:"M"+tA[0]+" "+tA[1]+" L"+[cx,cy-b-H].join(" ")+" L"+tC[0]+" "+tC[1],
      fill:"none",stroke:"#0b5a4d","stroke-width":1.3,"stroke-dasharray":"6 4"},g);
    // x along the front-left base edge
    dim(pA[0]-14, pA[1]+8, pB[0]-10, pB[1]+16);
    tick(pA[0]-14, pA[1]+8); tick(pB[0]-10, pB[1]+16);
    label((pA[0]+pB[0])/2-34, (pA[1]+pB[1])/2+30, "x = " + xv);
    // x along the front-right base edge
    dim(pC[0]+14, pC[1]+8, pB[0]+10, pB[1]+16);
    tick(pC[0]+14, pC[1]+8); tick(pB[0]+10, pB[1]+16);
    label((pC[0]+pB[0])/2+34, (pC[1]+pB[1])/2+30, "x = " + xv);
    // h along the left vertical edge
    dim(pA[0]-20, pA[1], tA[0]-20, tA[1]);
    tick(pA[0]-20, pA[1]); tick(tA[0]-20, tA[1]);
    label(pA[0]-58, (pA[1]+tA[1])/2+5, "h = " + hv);
    if (showV) label(cx, cy+b+62, "V = " + (xv*xv*hv) + " cm³");
  }

  /* ladder over a wall, drawn to scale: 52 px per metre */
  function ladder(xv, yv, showL){
    clear();
    var s = 52, gy = 392;
    var houseR = 130;                 // right face of the house
    var wallL = houseR + 2*s;         // the wall stands 2 m from the house
    var wallW = 16, wallH = 2*s;
    var foot = wallL + wallW + xv*s;
    var topX = houseR, topY = gy - yv*s;
    // ground
    el("line",{x1:56,y1:gy,x2:648,y2:gy,stroke:"#8b877c","stroke-width":2},g);
    for (var i=56;i<648;i+=14) el("line",{x1:i,y1:gy,x2:i-7,y2:gy+8,stroke:"#d9d3c4","stroke-width":1},g);
    // house
    el("rect",{x:74,y:gy-5.6*s,width:houseR-74,height:5.6*s,fill:"#efe9da",stroke:"#8b877c","stroke-width":1.8},g);
    for (var r=0;r<5;r++) el("line",{x1:74,y1:gy-40-r*46,x2:houseR,y2:gy-40-r*46,stroke:"#e3dcc9","stroke-width":1},g);
    // wall
    el("rect",{x:wallL,y:gy-wallH,width:wallW,height:wallH,fill:"#e6e0cd",stroke:"#57544c","stroke-width":1.8},g);
    // ladder, drawn from the foot over the wall top to the house
    el("line",{x1:foot,y1:gy,x2:topX,y2:topY,stroke:"#0b5a4d","stroke-width":3.6,"stroke-linecap":"round"},g);
    // the point where the ladder touches the wall top
    el("circle",{cx:wallL+wallW/2,cy:gy-wallH,r:4.2,fill:"#c9962f"},g);
    // x: from the wall to the foot
    dim(wallL+wallW, gy+22, foot, gy+22);
    tick(wallL+wallW, gy+22); tick(foot, gy+22);
    label((wallL+wallW+foot)/2, gy+44, "x = " + xv);
    // 2 m: from the house to the wall
    dim(houseR, gy+22, wallL, gy+22);
    label((houseR+wallL)/2, gy+44, "2");
    // the wall height
    dim(wallL-16, gy, wallL-16, gy-wallH);
    label(wallL-34, gy-wallH/2+5, "2");
    // y: the ladder's top, measured on the house
    dim(houseR+26, gy, houseR+26, topY);
    tick(houseR+26, gy); tick(houseR+26, topY);
    label(houseR+52, (gy+topY)/2+5, "y = " + yv);
    // labels
    label((74+houseR)/2, gy-5.6*s-16, "البيت");
    label(wallL+wallW/2+34, gy-wallH-26, "الحيطة");
    if (showL){
      var L = Math.sqrt((xv+2)*(xv+2) + yv*yv);
      label((foot+topX)/2+56, (gy+topY)/2-18, "L = " + (Math.round(L*100)/100));
    }
  }

  LESSON.draw = function(k){
    var lbl = document.getElementById("figlbl");
    if (k <= 5){
      if (lbl) lbl.textContent = "صندوق مفتوح، قاعدته مربعة ومساحة سطحه 108 سم²";
      box(6, 3, k >= 5);
    } else {
      if (lbl) lbl.textContent = "سلم على حيطة ارتفاعها 2 م وبعيدة 2 م عن البيت";
      ladder(2, 4, k >= 8);
    }
  };

};
