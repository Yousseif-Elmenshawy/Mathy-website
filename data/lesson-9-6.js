/* Mathy — lesson 9-6: content only (meta + steps) and the numbers the figure needs.
   Built once at load; the engine in assets/lesson.js does the rest. */
window.LESSONS = window.LESSONS || {};
window.LESSONS["9-6"] = (function(){
  "use strict";

  var Cubic = function(a, b, c, d){
    var C = { a:a, b:b, c:c, d:d };
    var self = {};

    self.f   = function(x){ return ((C.a*x + C.b)*x + C.c)*x + C.d; };
    self.df  = function(x){ return (3*C.a*x + 2*C.b)*x + C.c; };
    self.d2f = function(x){ return 6*C.a*x + 2*C.b; };

    var EPS = 1e-9;

    function quadRoots(A,B,Cc){
      var out = [];
      if (Math.abs(A) < EPS){
        if (Math.abs(B) > EPS) out.push(-Cc/B);
        return out;
      }
      var disc = B*B - 4*A*Cc;
      if (disc < -EPS) return out;
      if (Math.abs(disc) <= EPS){ out.push(-B/(2*A)); return out; }
      var s = Math.sqrt(disc);
      out.push((-B - s)/(2*A), (-B + s)/(2*A));
      out.sort(function(p,q){ return p - q; });
      return out;
    }

    // Critical points: f'(x) = 0, classified by f''.
    self.critical = function(){
      return quadRoots(3*C.a, 2*C.b, C.c).map(function(x){
        var s = self.d2f(x);
        return {
          x: x, y: self.f(x),
          kind: s < -EPS ? "max" : (s > EPS ? "min" : "saddle"),
          second: s
        };
      });
    };

    // Inflection: f''(x) = 0 for a cubic is a single x, when a ≠ 0.
    self.inflection = function(){
      if (Math.abs(6*C.a) < EPS) return null;
      var x = -2*C.b/(6*C.a);
      return { x:x, y:self.f(x), second:self.d2f(x - 1e-4) * self.d2f(x + 1e-4) < 0 };
    };

    // Sign of f' / f'' on each open interval cut by its own zeros.
    self.signIntervals = function(which){
      var g = which === "df" ? self.df : self.d2f;
      var roots = which === "df"
        ? quadRoots(3*C.a, 2*C.b, C.c)
        : (Math.abs(6*C.a) < EPS ? [] : [ -2*C.b/(6*C.a) ]);
      var cuts = roots.slice();
      var lo = -Infinity, hi = Infinity, out = [];
      var edges = [lo].concat(cuts, [hi]);
      for (var i=0; i<edges.length-1; i++){
        var L = edges[i], R = edges[i+1];
        var mid = (L === -Infinity ? (R === Infinity ? 0 : R - 1) : (R === Infinity ? L + 1 : (L+R)/2));
        out.push({ from:L, to:R, sign: g(mid) > 0 ? 1 : (g(mid) < 0 ? -1 : 0) });
      }
      return out;
    };

    // Roots of f by sign change + bisection, plus tangential (double) roots.
    self.roots = function(lo, hi){
      var N = 4000, step = (hi-lo)/N, found = [], prevX = lo, prevY = self.f(lo);
      function bis(a,b){
        for (var k=0;k<80;k++){
          var m = (a+b)/2;
          if (self.f(a)*self.f(m) <= 0) b = m; else a = m;
        }
        return (a+b)/2;
      }
      for (var i=1;i<=N;i++){
        var x = lo + i*step, y = self.f(x);
        if (prevY === 0) found.push(prevX);
        else if (prevY*y < 0) found.push(bis(prevX, x));
        else if (i < N){
          // tangential root: local extremum sitting on the axis
          var y2 = self.f(x + step);
          if (prevY*y > 0 && Math.abs(y) < 1e-6 && y*y2 > 0) found.push(x);
        }
        prevX = x; prevY = y;
      }
      var clean = [];
      found.sort(function(p,q){return p-q;}).forEach(function(r){
        r = Math.round(r*1e4)/1e4;
        if (!clean.length || Math.abs(r - clean[clean.length-1]) > 1e-3) clean.push(r);
      });
      return clean;
    };

    return self;
  };


  function $(s, r){ return (r||document).querySelector(s); }
  function $$(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
  var NS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs, parent){
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs.hasOwnProperty(k)) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function num(v){
    if (!isFinite(v)) return "∞";
    var r = Math.round(v*1e4)/1e4;
    return String(r === 0 ? 0 : r).replace("-", "−");
  }
  function pt(x,y){ return "(" + num(x) + ", " + num(y) + ")"; }
  function iv(from, to){
    var L = from === -Infinity ? "−∞" : num(from);
    var R = to === Infinity ? "∞" : num(to);
    return "]" + L + ", " + R + "[";
  }


  /* =========================================================
     PART 2 — THE LESSON
     Change these four numbers and the whole page re-derives.
     ========================================================= */
  var F = Cubic(1, -3, 0, 4);
  var CRIT = F.critical();          // [{x:0,y:4,kind:'max'},{x:2,y:0,kind:'min'}]
  var INFL = F.inflection();        // {x:1,y:2}
  var XINTS = F.roots(-6, 6);       // [-1, 2]
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Plot window, in world units. A phone gets a shorter canvas so the step text
  // keeps most of the screen; the desktop figure stays taller.
  var COMPACT = window.matchMedia("(max-width: 900px)").matches;
  var VIEW = COMPACT
    ? { xMin:-1.3, xMax:3.2, yMin:-2.35, yMax:4.85 }
    : { xMin:-1.3, xMax:3.2, yMin:-2.5,  yMax:5.2  };
  var W=680, H= COMPACT ? 500 : 560, PL=46, PR=26, PT=26, PB=38;
  function SX(x){ return PL + (x - VIEW.xMin)/(VIEW.xMax - VIEW.xMin) * (W-PL-PR); }
  function SY(y){ return H - PB - (y - VIEW.yMin)/(VIEW.yMax - VIEW.yMin) * (H-PT-PB); }

  var A = CRIT[0], B = CRIT[1];
  // tick label -> point id, for points that sit on the x-axis (their own label replaces the tick)
  var ON_AXIS_ID = {};

  /* Each step is a complete state, so jumping backwards is exact. */
  var STEPS = [

    /* 1 — the plan, in our own words */
    { page:"الخطة", type:"list",
      en:"In this lesson we sketch the curve of a polynomial function of degree three at most, written in the form f(x) = ax³ + bx² + cx + d.",
      ar:"في الدرس ده بنرسم منحنى دالة كثيرة الحدود من الدرجة الثالثة على الأكثر، وصورتها العامة <span class='m'>f(x) = ax³ + bx² + cx + d</span>.",
      lead:"For a function y = f(x), the five checks below turn the algebra into a curve. They are done in this order because each one uses what the one before it produced.",
      leadAr:"عشان ترسم منحنى الدالة <span class='m'>y = f(x)</span>، الخمس فحوصات دي هي اللي بتحوّل الجبر لرسم. بنعملها بالترتيب ده لأن كل خطوة بتستخدم نتيجة اللي قبلها:",
      items:[
        { en:"Check the symmetry first: if the function is even, its curve is symmetric about the y-axis, and if it is odd, it is symmetric about the origin. When symmetry exists, it saves you half the drawing.",
          ar:"نفحص التماثل الأول: لو الدالة زوجية، منحناها متماثل حول محور الصادات، ولو فردية فهو متماثل حول نقطة الأصل. ولما يكون فيه تماثل، بيوفر عليك نص الرسم." },
        { en:"Study how the function changes: where it increases, where it decreases, where it is convex upwards or downwards, and whether it has a local maximum, a local minimum or an inflection point.",
          ar:"ندرس تغيّر الدالة: فين بتزيد وفين بتقل، وفين تقعرها لأعلى أو لأسفل، وهل ليها قيمة عظمى أو صغرى محلية أو نقطة انعطاف." },
        { en:"Collect those results in one increasing, decreasing and convexity table, so the shape of the curve and the positions of the critical points can be read at a glance.",
          ar:"بنجمع النتايج دي في جدول واحد للتزايد والتناقص والتقعر، عشان شكل المنحنى ومواضع النقاط الحرجة يبانوا في نظرة واحدة." },
        { en:"Find the points where the curve meets the two axes, when that can be done exactly.",
          ar:"بنلاقي نقاط تقاطع المنحنى مع المحورين، لو الحل بيطلع بأرقام مضبوطة." },
        { en:"Draw the curve through those points, and add a point or two beyond them to fix the two ends.",
          ar:"بنرسم المنحنى من خلال النقط دي، ونضيف نقطة أو اتنين برّاها عشان نثبّت طرفي المنحنى." }
      ],
      note:"الدالة عندنا ليست زوجية ولا فردية، فبنبدأ من الخطوة التانية.",
      view:{ pts:[], guides:[], tangents:[], curve:0, shade:false, labels:[] } },

    /* 2 — the problem */
    { page:"المسألة", type:"math",
      en:"This is the function to sketch: f(x) = x³ − 3x² + 4. Nothing is known about the curve yet, so every fact that follows is worked out from this one expression.",
      ar:"دي الدالة المطلوب رسمها: <span class='m'>f(x) = x³ − 3x² + 4</span>. لسه مفيش أي معلومة عن شكل المنحنى، وكل حاجة هنعرفها هتطلع من التعبير الواحد ده.",
      math:"f(x) = x³ − 3x² + 4",
      view:{ pts:[], guides:[], tangents:[], curve:0, shade:false, labels:[] } },

    /* 3 — first derivative */
    { page:"المشتقة الأولى", type:"math",
      en:"Differentiate once. The derivative f′(x) = 3x² − 6x gives the slope of the curve at every x, so it is what tells us where the curve stops climbing and starts falling.",
      ar:"بنشتق مرة واحدة. المشتقة <span class='m'>f′(x) = 3x² − 6x</span> بتدينا ميل المنحنى عند أي <span class='m'>x</span>، فهي اللي هتقولنا المنحنى بيقف يطلع منين ويبدأ ينزل منين. اشتقينا حد حد: <span class='m'>x³</span> بقت <span class='m'>3x²</span>، و<span class='m'>−3x²</span> بقت <span class='m'>−6x</span>، والثابت <span class='m'>4</span> مشتقته صفر.",
      math:"f′(x) = 3x² − 6x",
      view:{ pts:[], guides:[], tangents:[], curve:0, shade:false, labels:[] } },

    /* 4 — solve f' = 0 */
    { page:"النقاط الحرجة", type:"math",
      en:"Set f′(x) = 0. A zero slope means the curve is neither rising nor falling there, so those x-values are the only candidates for a maximum or a minimum: 3x(x − 2) = 0 gives x = 0 or x = 2.",
      ar:"بنحط <span class='m'>f′(x) = 0</span>. الميل لما يساوي صفر معناه إن المنحنى عند النقطة دي مش طالع ولا نازل، فالقيم دي هي المرشحة الوحيدة لقيمة عظمى أو صغرى. بتحليل المقدار: <span class='m'>3x(x − 2) = 0</span>، يعني <span class='m'>x = 0</span> أو <span class='m'>x = 2</span>.",
      math:"3x(x − 2) = 0  →  x = 0 ,  x = 2",
      view:{ pts:[], guides:[A.x, B.x], tangents:[], curve:0, shade:false, labels:[] } },

    /* 5 — y at x = 0 */
    { page:"قيمة y", type:"math",
      en:"The derivative gave us x only. To place the point on the curve we substitute back into f itself, not into f′: at x = 0, y = 4.",
      ar:"المشتقة أدتنا قيمة <span class='m'>x</span> بس. عشان نحدد النقطة على المنحنى بنعوّض في الدالة الأصلية <span class='m'>f</span>، مش في المشتقة: عند <span class='m'>x = 0</span>، الناتج <span class='m'>y = 4</span>.",
      math:"y = (0)³ − 3(0)² + 4 = 4",
      view:{ pts:["A"], guides:[A.x, B.x], tangents:[], curve:0, shade:false, labels:[] } },

    /* 6 — y at x = 2 */
    { page:"قيمة y", type:"math",
      en:"The same substitution at x = 2 gives y = 0, so the second candidate sits on the x-axis itself.",
      ar:"نفس التعويض عند <span class='m'>x = 2</span> بيدي <span class='m'>y = 0</span>، يعني النقطة التانية واقعة على محور السينات نفسه.",
      math:"y = (2)³ − 3(2)² + 4 = 0",
      view:{ pts:["A","B"], guides:[A.x, B.x], tangents:[], curve:0, shade:false, labels:[] } },

    /* 7 — two critical points */
    { page:"نقطتان حرجتان", type:"math",
      en:"So the curve has two critical points, (0, 4) and (2, 0). At each of them the tangent is horizontal, which is what the dashed lines mark. Which one is the maximum is still unknown, and that is what the second derivative settles.",
      ar:"إذن عندنا نقطتان حرجتان: <span class='m'>(0, 4)</span> و<span class='m'>(2, 0)</span>. عند كل واحدة منهم المماس أفقي، وده اللي الخطين المتقطعين بيوضحوه. لسه ما نعرفش أنهي واحدة عظمى وأنهي واحدة صغرى — ده اللي المشتقة التانية هتحسمه.",
      math:"f′(0) = 0 ,  f′(2) = 0",
      view:{ pts:["A","B"], guides:[A.x, B.x], tangents:[A.x, B.x], curve:0, shade:false, labels:[] } },

    /* 8 — second derivative */
    { page:"المشتقة التانية", type:"math",
      en:"Differentiate again to get f″(x) = 6x − 6. The second derivative measures how the slope itself is changing, so its sign decides whether the curve is bending upwards or downwards.",
      ar:"بنشتق مرة تانية فنحصل على <span class='m'>f″(x) = 6x − 6</span>. المشتقة التانية بتقيس تغيّر الميل نفسه، فإشارتها هي اللي بتحدد المنحنى بيتقوّس لفوق ولا لتحت. المشتقة التانية هي مشتقة المشتقة: <span class='m'>3x²</span> بقت <span class='m'>6x</span>، و<span class='m'>−6x</span> بقت <span class='m'>−6</span>.",
      math:"f″(x) = 6x − 6",
      view:{ pts:["A","B"], guides:[A.x, B.x], tangents:[A.x, B.x], curve:0, shade:false, labels:[] } },

    /* 9 — maximum */
    { page:"قيمة عظمى", type:"math",
      en:"At x = 0 the second derivative is negative, so the curve is convex upward there: the curve rises into (0, 4) and falls away after it, which makes that point a local maximum.",
      ar:"عند <span class='m'>x = 0</span> المشتقة التانية سالبة (<span class='m'>−6 &lt; 0</span>)، يعني المنحنى مقعّر لأعلى عند النقطة دي: بيطلع لحد <span class='m'>(0, 4)</span> وبعدها ينزل، فالنقطة دي قيمة عظمى محلية.",
      math:"f″(0) = 6(0) − 6 = −6 &lt; 0",
      view:{ pts:["A","B"], guides:[A.x, B.x], tangents:[A.x, B.x], curve:0, shade:false, labels:["max"] } },

    /* 10 — minimum */
    { page:"قيمة صغرى", type:"math",
      en:"At x = 2 it is positive, so the curve is convex downward there: it falls into (2, 0) and rises away after it, which makes that point a local minimum.",
      ar:"وعند <span class='m'>x = 2</span> المشتقة التانية موجبة (<span class='m'>6 &gt; 0</span>)، يعني المنحنى مقعّر لأسفل: بينزل لحد <span class='m'>(2, 0)</span> وبعدها يطلع، فالنقطة دي قيمة صغرى محلية.",
      math:"f″(2) = 6(2) − 6 = 6 &gt; 0",
      view:{ pts:["A","B"], guides:[A.x, B.x], tangents:[A.x, B.x], curve:0, shade:false, labels:["max","min"] } },

    /* 11 — f'' = 0 */
    { page:"نقطة انعطاف", type:"math",
      en:"A zero second derivative marks the place where the bending may change direction. Solving 6x − 6 = 0 leaves x = 1 as the only candidate.",
      ar:"المشتقة التانية لما تساوي صفر بتحدد المكان اللي ممكن يتغيّر فيه اتجاه التقعر. بحل <span class='m'>6x − 6 = 0</span> بيفضل <span class='m'>x = 1</span> كمرشح وحيد.",
      math:"6x − 6 = 0  →  x = 1",
      view:{ pts:["A","B"], guides:[A.x, INFL.x, B.x], tangents:[A.x, B.x], curve:0, shade:false, labels:["max","min"] } },

    /* 12 — inflection point */
    { page:"نقطة انعطاف", type:"math",
      en:"At x = 1, y = 2, and the sign of f″ really does change there, so (1, 2) is a genuine inflection point: the convexity switches from upward to downward at that point.",
      ar:"عند <span class='m'>x = 1</span> الناتج <span class='m'>y = 2</span>، وإشارة <span class='m'>f″</span> بتتغير فعلاً عند القيمة دي، فالنقطة <span class='m'>(1, 2)</span> نقطة انعطاف حقيقية: التقعر بيتحول فيها من أعلى لأسفل.",
      math:"y = (1)³ − 3(1)² + 4 = 2",
      view:{ pts:["A","B","C"], guides:[A.x, INFL.x, B.x], tangents:[A.x, B.x], curve:0, shade:false, labels:["max","min","infl"] } },

    /* 13 — the sign tables */
    { page:"الجداول", type:"tables",
      en:"Both tables are read straight off the signs: f′ tells us where the curve rises and falls, f″ tells us where it bends upwards and downwards. Together they describe the shape before a single line is drawn.",
      ar:"الجدولان مبنيان على الإشارات نفسها: <span class='m'>f′</span> بتقولنا المنحنى بيزيد ولا بيقل، و<span class='m'>f″</span> بتقولنا بيتقوّس لأعلى ولا لأسفل. الاتنين مع بعض بيرسموا شكل المنحنى قبل ما نرسم أي خط.",
      view:{ pts:["A","B","C"], guides:[A.x, INFL.x, B.x], tangents:[A.x, B.x], curve:0, shade:true, labels:["max","min","infl"] } },

    /* 14 — helping points */
    { page:"نقاط مساعدة", type:"math",
      en:"Two extra points, one on each side of the critical points, fix the two ends of the curve: at x = −1, y = 0, and at x = 3, y = 4.",
      ar:"نقطتين إضافيتين، واحدة على كل جانب من النقط الحرجة، بتثبّتوا طرفي المنحنى: عند <span class='m'>x = −1</span> الناتج <span class='m'>0</span>، وعند <span class='m'>x = 3</span> الناتج <span class='m'>4</span>. لاحظ إن <span class='m'>x = −1</span> كمان نقطة تقاطع مع محور السينات.",
      math:"f(−1) = 0 ,  f(3) = 4",
      view:{ pts:["A","B","C","D","E"], guides:[A.x, INFL.x, B.x], tangents:[A.x, B.x], curve:0, shade:false, labels:["max","min","infl"] } },

    /* 15 — draw the curve */
    { page:"الرسم", type:"math",
      en:"Joining those points in the order the tables gave us produces the curve of f. The curve here is computed from the function itself, point by point, so it is the real graph and not a guess between the marked points.",
      ar:"لما نوصل النقط دي بالترتيب اللي الجداول حددته، بيطلع منحنى <span class='m'>f</span>. المنحنى هنا محسوب من الدالة نفسها نقطة نقطة، فالشكل اللي قدامك هو الرسم الحقيقي، مش تخمين بين النقط.",
      math:"f(x) = x³ − 3x² + 4",
      view:{ pts:["A","B","C","D","E"], guides:[A.x, INFL.x, B.x], tangents:[A.x, B.x], curve:1, shade:false, labels:["max","min","infl"] } },

    /* 16 — recap */
    { page:"خلاصة", type:"recap",
      en:"",
      ar:"دي خلاصة المثال، وهي نفس الإجابات اللي المفروض تكتبها في الامتحان. كل رقم فيها طالع من خطوة قبلها، فلو حد سألك منين، تقدر ترجع وتوريه.",
      view:{ pts:["A","B","C","D","E"], guides:[A.x, INFL.x, B.x], tangents:[A.x, B.x], curve:1, shade:false, labels:["max","min","infl"] } }
  ];

  /* A hint for each step: enough to unstick a student, never the answer
     of a step they have not reached yet. */
  var HINTS = [
    "الخطوات دي ترتيبها مش اعتباطي، كل واحدة بتجهّز اللي بعدها. أول خطوة (التماثل) بتنفع لو الدالة زوجية أو فردية — والدالة اللي عندنا مش كده، فبنعدّيها ونبدأ من دراسة التغيّرات.",
    "الصيغة اللي قدامك هي المسألة نفسها. أول حاجة محتاجينها هي المشتقة، لأنها اللي بتقولنا ميل المنحنى في أي نقطة، ومنها بنلاقي النقاط الحرجة.",
    "المشتقة بتتحسب حد حد: كل حد من الدرجة n مشتقته n مضروبة في الحد بعد ما الأس ينقص واحد. والثابت لوحده مشتقته صفر.",
    "حاصل ضرب بصفر معناه إن واحد من العاملين بصفر. عندك <span class=\"m\">3x</span> مضروبة في <span class=\"m\">(x − 2)</span>، فإما الأول بصفر أو التاني.",
    "بعد ما طلعت <span class=\"m\">x</span>، لازم تجيب <span class=\"m\">y</span>. التعويض دايماً في الدالة الأصلية <span class=\"m\">f</span>، مش في المشتقة.",
    "نفس الفكرة عند <span class=\"m\">x = 2</span>. جرّب تحسبها بإيدك: <span class=\"m\">8 − 12 + 4</span>.",
    "المشتقة بصفر معناها إن المماس أفقي عند النقطة دي — الخط المتقطع اللي على الرسم. ده اللي بيخليها نقطة حرجة، مش أي نقطة تانية.",
    "المشتقة التانية هي مشتقة المشتقة. إشارتها بتقولك شكل المنحنى: موجبة = مقعر لأسفل، سالبة = مقعر لأعلى.",
    "عوّض <span class=\"m\">x = 0</span> في المشتقة التانية وشوف الإشارة. سالبة معناها إن المنحنى كان طالع وبقى نازل — يعني قمة.",
    "نفس الخطوة عند <span class=\"m\">x = 2</span>، بس المرة دي الإشارة موجبة: المنحنى كان نازل وبقى طالع، يعني قاع.",
    "نقطة الانعطاف بتبقى عند <span class=\"m\">f″(x) = 0</span>. المعادلة خطية وبسيطة، افصل <span class=\"m\">x</span> لوحده.",
    "بعد ما تطلع <span class=\"m\">y</span>، اتأكد إن إشارة <span class=\"m\">f″</span> بتتغيّر فعلاً حوالين <span class=\"m\">x = 1</span>. لو ما اتغيّرتش، مش نقطة انعطاف.",
    "الجدول مش حفظ: كل خانة جواها إشارة <span class=\"m\">f′</span> أو <span class=\"m\">f″</span> في الفترة اللي فوقها. من الإشارة تعرف المنحنى طالع ولا نازل، ومقعر إزاي.",
    "نقطتين بعيد عن النقط الحرجة كفاية عشان تثبّت شكل أطراف المنحنى. جرّب <span class=\"m\">x = −1</span> و <span class=\"m\">x = 3</span> بنفسك.",
    "البرنامج بيرسم الدالة نفسها نقطة نقطة، فالشكل اللي قدامك هو المنحنى الحقيقي، مش خطوط موصولة بالتخمين.",
    "دي خلاصة الإجابة اللي المفروض تتكتب في الامتحان. ولو حابب، ارجع لأي خطوة من النقط اللي تحت وشوف كل رقم جاي منين."
  ];
  STEPS.forEach(function(st, k){ st.hint = HINTS[k]; });


  /* the two steps whose card is a table or a summary, built here from the
     numbers above so the content file stays the only place they are written */
  function signCell(s){
    return s > 0 ? '<span class="pos">+</span>' : (s < 0 ? '<span class="neg">−</span>' : '<span class="zero">0</span>');
  }
  function incArrow(s){
    return s > 0 ? '<span class="arrow">&#8599;</span>' : (s < 0 ? '<span class="arrow">&#8600;</span>' : '<span class="arrow">&#8212;</span>');
  }
  function tableA(){
    return '<table class="sg"><caption>التزايد والتناقص</caption>' +
      '<thead><tr><th></th><th dir="ltr">]−∞, ' + num(A.x) + '[</th><th dir="ltr">]' + num(A.x) + ', ' + num(B.x) + '[</th><th dir="ltr">]' + num(B.x) + ', ∞[</th></tr></thead>' +
      '<tbody><tr><th>f′(x)</th><td>+</td><td>−</td><td>+</td></tr>' +
      '<tr><th>f(x)</th><td>' + incArrow(1) + ' متزايدة</td><td>' + incArrow(-1) + ' متناقصة</td><td>' + incArrow(1) + ' متزايدة</td></tr>' +
      '</tbody></table>';
  }
  function tableB(){
    return '<table class="sg"><caption>التقعر</caption>' +
      '<thead><tr><th></th><th dir="ltr">]−∞, ' + num(INFL.x) + '[</th><th dir="ltr">]' + num(INFL.x) + ', ∞[</th></tr></thead>' +
      '<tbody><tr><th>f″(x)</th><td>−</td><td>+</td></tr>' +
      '<tr><th>f(x)</th><td>مقعر لأعلى</td><td>مقعر لأسفل</td></tr></tbody></table>';
  }

  STEPS.forEach(function(st){
    if (st.type === "tables"){
      st.html = '<div class="tables">' + tableA() + tableB() + '</div>' +
        '<p class="cap-note">عند <span class="m">x = 0</span> الدالة بتتحول من التزايد للتناقص، وعند <span class="m">x = 2</span> العكس. والتقعر بيتحول عند <span class="m">x = 1</span> — ودي بالظبط نقطة الانعطاف.</p>';
      st.type = null;
    } else if (st.type === "recap"){
      st.html = '<h2 class="recap-h">خلاصة المثال</h2>' +
        '<p class="ar recap-lede">' + st.ar + '</p>' +
        '<ul class="recap">' +
          '<li><span class="k">القيمة العظمى المحلية</span><span class="v" dir="ltr">' + pt(A.x, A.y) + '</span></li>' +
          '<li><span class="k">القيمة الصغرى المحلية</span><span class="v" dir="ltr">' + pt(B.x, B.y) + '</span></li>' +
          '<li><span class="k">نقطة الانعطاف</span><span class="v" dir="ltr">' + pt(INFL.x, INFL.y) + '</span></li>' +
          '<li><span class="k">تزايد</span><span class="v" dir="ltr">' + iv(-Infinity, A.x) + ' , ' + iv(B.x, Infinity) + '</span></li>' +
          '<li><span class="k">تناقص</span><span class="v" dir="ltr">' + iv(A.x, B.x) + '</span></li>' +
          '<li><span class="k">مقعر لأسفل</span><span class="v" dir="ltr">' + iv(INFL.x, Infinity) + '</span></li>' +
          '<li><span class="k">مقعر لأعلى</span><span class="v" dir="ltr">' + iv(-Infinity, INFL.x) + '</span></li>' +
          '<li><span class="k">تقاطع مع المحورين</span><span class="v" dir="ltr">(−1, 0) , (0, 4) , (2, 0)</span></li>' +
        '</ul>';
      st.type = null;
      st.ar = null;      /* already inside the card above */
      st.en = null;
    }
  });

  return {
    id: "9-6",
    steps: STEPS,
    geo: { F: F, A: A, B: B, INFL: INFL, XINTS: XINTS, CRIT: CRIT,
           VIEW: VIEW, W: W, H: H, PL: PL, PR: PR, PT: PT, PB: PB,
           SX: SX, SY: SY, ON_AXIS_ID: ON_AXIS_ID, num: num, pt: pt, iv: iv }
  };
})();
