/* Mathy — figure for lesson 10-3 (binomial theorem).
   Arabic labels carry no Latin or operators; formulas sit in LTR elements. */
window.FIGURES = window.FIGURES || {};
window.FIGURES["10-3"] = function(LESSON){
  var stage = document.getElementById("stage");
  var lbl = document.getElementById("figlbl");
  var W = 560;

  function title(ar){ DRAW.text(stage, W/2, 34, ar, {ar:true, size:16, cls:"fig-ar"}); }
  function note(ar, y){ DRAW.text(stage, W/2, y || 240, ar, {ar:true, size:14, cls:"fig-note"}); }
  function line(txt, y, o){
    o = o || {};
    DRAW.text(stage, o.x || W/2, y, txt, {size:o.size || 20, cls:"mx-t" + (o.hot ? " hot" : "")});
  }
  function result(txt){
    DRAW.rect(stage, 40, 306, W - 80, 52, {rx:12, cls:"slot on"});
    DRAW.text(stage, W/2, 340, txt, {size:23, cls:"mx-t hot"});
  }
  function chips(list, y, o){
    o = o || {};
    var w = o.w || 100, h = o.h || 44, gap = o.gap || 8, size = o.size || 17;
    var total = list.length * w + (list.length - 1) * gap;
    var x = (W - total) / 2;
    for (var i = 0; i < list.length; i++){
      DRAW.rect(stage, x + i * (w + gap), y, w, h, {rx:9, cls:"slot" + (o.hot ? " on" : "")});
      DRAW.text(stage, x + i * (w + gap) + w/2, y + h/2 + 7, list[i], {size:size, cls:"mx-t"});
    }
  }
  function pascal(rows, hotRow, y0){
    var prev = [1];
    for (var i = 0; i < rows; i++){
      var row;
      if (i === 0) row = [1];
      else {
        row = [1];
        for (var k = 1; k < i; k++) row.push(prev[k-1] + prev[k]);
        row.push(1);
      }
      prev = row;
      var step = 34;
      for (var j = 0; j < row.length; j++){
        var x = W/2 + (j - (row.length - 1)/2) * step;
        DRAW.text(stage, x, y0 + i * 26, String(row[j]), {
          size: i === hotRow ? 15 : 13,
          cls: "mx-t" + (i === hotRow ? " hot" : ""),
          fill: i === hotRow ? "#0b5a4d" : "#a9a396"
        });
      }
    }
  }
  function termRow(n, hot, y){
    var w = Math.min(44, (W - 80) / n - 4), gap = 4;
    var total = n * w + (n - 1) * gap, x0 = (W - total) / 2;
    for (var i = 1; i <= n; i++){
      var isHot = hot.indexOf(i) > -1;
      DRAW.rect(stage, x0 + (i-1) * (w + gap), y, w, 34, {rx:7, cls:"slot" + (isHot ? " on" : "")});
      DRAW.text(stage, x0 + (i-1) * (w + gap) + w/2, y + 23, String(i), {size:13, cls:"mx-t" + (isHot ? " hot" : "")});
    }
  }

  LESSON.draw = function(k){
    DRAW.clear(stage);

    if (k === 0){
      title("كل حد بيطلع من اختيار أقواس");
      chips(["x³", "3x²a", "3xa²", "a³"], 96);
      pascal(4, 3, 176);
      result("(x + a)³ = x³ + 3x²a + 3xa² + a³");
    }
    if (k === 1){
      title("أربع حاجات تراجع بيها أي فك");
      chips(["n + 1", "n → 0", "0 → n", "sum = n"], 100, {w:112, size:15});
      note("عدد الحدود، واتجاه الأسين، ومجموع الأسين في أي حد");
      result("(x + a)⁴ فيه 5 حدود");
    }
    if (k === 2){
      title("الحالة الخاصة: قوس فيه واحد");
      chips(["1", "4x", "6x²", "4x³", "x⁴"], 92, {w:88, size:16});
      pascal(5, 4, 172);
      result("(1 + x)⁴ = 1 + 4x + 6x² + 4x³ + x⁴");
    }
    if (k === 3){
      title("عوّض بواحد تجيب مجموع المعاملات");
      chips(["1", "6x", "15x²", "20x³", "15x⁴", "6x⁵", "x⁶"], 100, {w:70, size:15});
      note("كل قوة بتتحول لواحد، والطرف الشمال يصبح اثنين أس ستة");
      result("2⁶ = 64");
    }
    if (k === 4){
      title("إشارات متبادلة لما يكون القوس فيه سالب");
      line("1 − 8x + 28x² − 56x³ + … + x⁸", 120, {size:19});
      note("بالتعويض بواحد: واحد ناقص واحد الكل مرفوع لأس زوجي");
      result("0");
    }
    if (k === 5){
      title("الحد العام يجيب أي حد لوحده");
      line("Tr+1 = nCr · xⁿ⁻ʳ · aʳ", 110, {size:22, hot:true});
      chips(["r = power of a", "order = r + 1"], 160, {w:180, size:14});
      note("الحد الخامس يعني r يساوي أربعة");
      result("T5 ⇒ r = 4");
    }
    if (k === 6){
      title("مثال 3: الحد التالت يساوي تلاتة أمثال السابع");
      line("T3 = 168x¹⁰", 96, {size:19});
      line("T7 = 7x² / 32", 132, {size:19});
      line("x⁸ = 1 / 256", 176, {size:19});
      note("الأس زوجي، فالجذرين الاتنين مقبولين");
      result("x = ± 1 / 2");
    }
    if (k === 7){
      title("الحد الأوسط حسب الأس");
      DRAW.text(stage, 34, 74, "n = 10", {size:15, anchor:"start"});
      termRow(11, [6], 84);
      DRAW.text(stage, 34, 158, "n = 9", {size:15, anchor:"start"});
      termRow(10, [5, 6], 168);
      note("زوجي: حد واحد. فردي: حدين");
      result("n = 10 ⇒ T6   ·   n = 9 ⇒ T5 , T6");
    }
    if (k === 8){
      title("مثال 4: إشارة القوس السالب");
      line("T6 = 10C5 · (2x²)⁵ · (−1/2x)⁵", 100, {size:18});
      line("= 252 × 32x¹⁰ × (−1/32x⁵)", 140, {size:18});
      note("الأس فردي، فالإشارة السالبة بتفضل");
      result("−252x⁵");
    }
    if (k === 9){
      title("مثال 5: ساوي أس x بالأس المطلوب");
      line("20 − 3r = 8", 104, {size:21});
      line("r = 4", 146, {size:21, hot:true});
      note("الحد الخامس هو اللي فيه القوة المطلوبة");
      result("T5 = 13440x⁸");
    }
    if (k === 10){
      title("الحد الخالي من x: أس x بصفر");
      line("18 − 3r = 0", 104, {size:21});
      line("r = 6", 146, {size:21, hot:true});
      note("الحد السابع خالي من x");
      result("T7 = 9C6 = 84");
    }
    if (k === 11){
      title("لو المؤشر طلع كسر، يبقى الحد مش موجود");
      line("22 − 5r = 0", 104, {size:21});
      line("r = 22 / 5", 146, {size:21});
      note("المؤشر لازم يكون عدد صحيح من صفر لحد الأس");
      result("no term free of x");
    }
    if (k === 12){
      title("الحد الأوسط في قوس أس زوجي");
      line("T8 = 14C7 · (3x)⁷ · (−1/x)⁷", 104, {size:18});
      line("= 3432 × 2187 × (−1)", 146, {size:18});
      note("قوى x بتتشال، والباقي عدد بإشارة سالبة");
      result("−7505784");
    }

    if (lbl) lbl.textContent = ({
      0:"الفك", 1:"ملاحظات", 2:"(1 + x)ⁿ", 3:"مثال 1", 4:"مثال 2", 5:"الحد العام",
      6:"مثال 3", 7:"الحد الأوسط", 8:"مثال 4", 9:"مثال 5", 10:"حد خالٍ من x",
      11:"إثبات", 12:"اختبر نفسك"
    })[k] || "";

    stage.classList.remove("fig-in");
    void stage.offsetWidth;
    stage.classList.add("fig-in");
  };
};
