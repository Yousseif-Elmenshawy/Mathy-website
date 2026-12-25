/* Mathy — figure for lesson 10-1 (permutations). Called once by assets/lesson.js.
   Arabic labels in an SVG carry no Latin letters or operators: bidi flips a
   mixed run inside <text>, so every number or formula sits in its own
   left-to-right element (class "mx-t"). */
window.FIGURES = window.FIGURES || {};
window.FIGURES["10-1"] = function(LESSON){
  var stage = document.getElementById("stage");
  var lbl = document.getElementById("figlbl");
  var W = 560;

  function title(ar){ DRAW.text(stage, W/2, 34, ar, {ar:true, size:16, cls:"fig-ar", anchor:"middle"}); }
  function note(ar, y){ DRAW.text(stage, W/2, y || 232, ar, {ar:true, size:14, cls:"fig-note", anchor:"middle"}); }
  function result(txt){
    DRAW.rect(stage, 40, 306, W - 80, 52, {rx:12, cls:"slot on"});
    DRAW.text(stage, W/2, 340, txt, {size:23, cls:"mx-t hot", anchor:"middle"});
  }
  function row(parent, x, y, values, o){
    o = o || {};
    var w = o.w || 62, h = o.h || 56, gap = o.gap == null ? 10 : o.gap;
    for (var i = 0; i < values.length; i++){
      var cx = x + i * (w + gap);
      DRAW.rect(parent, cx, y, w, h, {rx:9, cls:"slot" + (o.hot ? " on" : "")});
      DRAW.text(parent, cx + w/2, y + h/2 + 8, values[i], {size:o.size || 21, cls:"mx-t" + (o.hot ? " hot" : ""), anchor:"middle"});
      if (o.times && i < values.length - 1)
        DRAW.text(parent, cx + w + gap/2, y + h/2 + 7, "×", {size:17, anchor:"middle"});
    }
  }
  function dots(parent, x, y, rows, cols, o){
    o = o || {};
    var step = o.step || 26, r = o.r || 5;
    for (var i = 0; i < rows; i++)
      for (var j = 0; j < cols; j++)
        DRAW.circle(parent, x + j * step, y + i * step, r, {cls:"node" + (o.on && o.on(i, j) ? " on" : "")});
  }

  LESSON.draw = function(k){
    DRAW.clear(stage);
    var g = DRAW.el("g", {}, stage);

    if (k === 0){
      title("قاعدة الضرب: واحد من الأول وواحد من التاني");
      dots(g, 230, 118, 3, 4, {step:32, r:5.5});
      DRAW.text(g, 200, 128, "m = 3", {size:16, anchor:"end"});
      DRAW.text(g, 230, 92, "n = 4", {size:16, anchor:"start"});
      DRAW.text(g, 170, 214, "تلات صفوف", {ar:true, size:14, anchor:"end"});
      DRAW.text(g, 380, 214, "أربع أعمدة", {ar:true, size:14, anchor:"start"});
      result("3 × 4 = 12");
    }

    if (k === 1){
      title("قاعدة الجمع: واحد من الأول أو واحد من التاني");
      DRAW.rect(g, 50, 116, 200, 100, {rx:12, cls:"slot"});
      dots(g, 82, 148, 1, 3, {step:44, r:7});
      DRAW.text(g, 150, 104, "m = 3", {size:16});
      DRAW.text(g, 280, 172, "+", {size:30});
      DRAW.rect(g, 310, 116, 200, 100, {rx:12, cls:"slot"});
      dots(g, 340, 148, 1, 5, {step:38, r:6});
      DRAW.text(g, 410, 104, "n = 5", {size:16});
      result("3 + 5 = 8");
    }

    if (k === 2){
      title("التبديلة: نفس العناصر بترتيب مختلف");
      row(g, 30, 100, ["A","B","C"], {w:70, h:60});
      DRAW.text(g, 280, 140, "≠", {size:30});
      row(g, 310, 100, ["A","C","B"], {w:70, h:60});
      note("نفس التلات حروف، وترتيب مختلف");
      result("ABC ≠ ACB");
    }

    if (k === 3){
      title("كل خانة بتقلل الاختيارات بواحد");
      row(g, 80, 108, ["5","4","·","·","·"], {w:64, h:58, times:true});
      note("الخانة الأولى من الكل، والتانية من اللي فاضل");
      result("⁵P₂ = 5 × 4 = 20");
    }

    if (k === 4){
      title("لو خدت كل العناصر، الناتج مضروب العدد");
      row(g, 78, 108, ["4","3","2","1"], {w:74, h:60, times:true});
      note("بننزل لحد الواحد، والناتج اسمه مضروب العدد");
      result("4! = 24");
    }

    if (k === 5){
      title("اقسم على مضروب الفرق بدل ما تحسب كل حاجة");
      DRAW.text(g, 175, 126, "7!", {size:26});
      DRAW.line(g, 125, 144, 225, 144, {cls:"mx-b"});
      DRAW.text(g, 175, 178, "4!", {size:26});
      DRAW.text(g, 245, 150, "=", {size:26});
      DRAW.text(g, 350, 148, "7 × 6 × 5 = 210", {size:22});
      note("المقام بيمسح آخر أربع عوامل من المضروب");
      result("⁷P₃ = 210");
    }

    if (k === 6){
      title("مثال 1 (أ): عاملين حاصل ضربهم تسعين");
      row(g, 190, 100, ["10","9"], {w:84, h:62, hot:true, times:true});
      note("عددين متتاليين، والأكبر هو العامل الأول");
      result("n − 3 = 10  ⇒  n = 13");
    }

    if (k === 7){
      title("مثال 1 (ب) و(ج): عدّ العوامل");
      row(g, 110, 92, ["11","10","9"], {w:70, h:54, times:true, hot:true});
      DRAW.text(g, 430, 126, "= 990", {size:18, anchor:"start"});
      row(g, 110, 188, ["15","14","13"], {w:70, h:54, times:true});
      DRAW.text(g, 430, 222, "= 2730", {size:18, anchor:"start"});
      result("11Pn = 990  ⇒  n = 3");
    }

    if (k === 8){
      title("مثال 1 (د): حوّل الرقم لمضروب");
      row(g, 70, 106, ["5","4","3","2","1"], {w:66, h:54, times:true, hot:true});
      note("المضروب بيتساوى لعددين متساويين بس");
      result("n − 2 = 5  ⇒  n = 7");
    }

    if (k === 9){
      title("مثال 2 (أ): خمس عوامل متنازلة");
      row(g, 60, 106, ["7","6","5","4","3"], {w:74, h:58, times:true, hot:true});
      note("آخر عامل هو الأساس ناقص أربعة");
      result("3n − 5 = 7  ⇒  n = 4");
    }

    if (k === 10){
      title("مثال 2 (ب): اقسم على العامل المشترك الأول");
      row(g, 86, 104, ["n+2","n+1","n"], {w:88, h:58, times:true, size:19});
      note("بعد القسمة: عددين متتاليين حاصل ضربهم تسعين");
      result("10 × 9 = 90  ⇒  n = 8");
    }

    if (k === 11){
      title("الترتيب في صف: مضروب عدد العناصر");
      row(g, 160, 82, ["A","B","C","D"], {w:60, h:50});
      dots(g, 128, 182, 4, 6, {step:26, r:6});
      DRAW.text(g, 330, 240, "24", {size:20});
      DRAW.text(g, 360, 240, "ترتيب", {ar:true, size:15, anchor:"start"});
      result("4! = 24");
    }

    if (k === 12){
      title("في الدايرة مفيش مكان أول");
      var cx = 190, cy = 186, R = 84;
      for (var i = 0; i < 4; i++){
        var a = -Math.PI/2 + i * Math.PI/2;
        DRAW.circle(g, cx + R*Math.cos(a), cy + R*Math.sin(a), 16, {cls:"node on"});
        DRAW.text(g, cx + R*Math.cos(a), cy + R*Math.sin(a) + 6, "ABCD"[i], {size:15, anchor:"middle", fill:"#fffdf8"});
      }
      DRAW.path(g, "M" + (cx-30) + " " + (cy-30) + " A 44 44 0 0 1 " + (cx+30) + " " + (cy-30), {cls:"branch on"});
      DRAW.text(g, 345, 170, "أربع ترتيبات بتدي نفس الشكل", {ar:true, size:14, cls:"fig-note", anchor:"start"});
      DRAW.text(g, 345, 196, "فبنقسم على عدد العناصر", {ar:true, size:14, cls:"fig-note", anchor:"start"});
      result("4! ÷ 4 = 6 = 3!");
    }

    if (k === 13){
      title("رئيس ونائب من لجنة فيها اثناشر عضو");
      dots(g, 118, 104, 2, 6, {step:30, r:7, on:function(i, j){ return i === 0 && (j === 0 || j === 1); }});
      DRAW.text(g, 118, 172, "رئيس", {ar:true, size:13});
      DRAW.text(g, 148, 172, "نائب", {ar:true, size:13});
      note("الرئيس أول، والنائب من اللي فاضل");
      result("¹²P₂ = 12 × 11 = 132");
    }

    if (lbl) lbl.textContent = ({
      0:"قاعدة الضرب", 1:"قاعدة الجمع", 2:"التبديلة", 3:"التبديل", 4:"المضروب",
      5:"قاعدة المضروب", 6:"مثال 1 (أ)", 7:"مثال 1 (ب، ج)", 8:"مثال 1 (د)",
      9:"مثال 2 (أ)", 10:"مثال 2 (ب)", 11:"ترتيب في صف", 12:"ترتيب في دايرة", 13:"اختبر نفسك"
    })[k] || "";

    stage.classList.remove("fig-in");
    void stage.offsetWidth;
    stage.classList.add("fig-in");
  };
};
