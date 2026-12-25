/* Mathy — figure for lesson 10-7 (solving a system with the inverse). */
window.FIGURES = window.FIGURES || {};
window.FIGURES["10-7"] = function(LESSON){
  var stage = document.getElementById("stage");
  var lbl = document.getElementById("figlbl");
  var W = 560;

  function title(ar){ DRAW.text(stage, W/2, 32, ar, {ar:true, size:16, cls:"fig-ar"}); }
  function note(ar, y){ DRAW.text(stage, W/2, y || 252, ar, {ar:true, size:14, cls:"fig-note"}); }
  function line(txt, y, o){
    o = o || {};
    DRAW.text(stage, o.x || W/2, y, txt, {size:o.size || 19, cls:"mx-t" + (o.hot ? " hot" : "")});
  }
  function result(txt){
    DRAW.rect(stage, 40, 306, W - 80, 52, {rx:12, cls:"slot on"});
    DRAW.text(stage, W/2, 340, txt, {size:22, cls:"mx-t hot"});
  }
  function m(values, x, y, o){
    o = o || {};
    return DRAW.matrix(stage, {values:values, x:x, y:y, cw:o.cw || 44, ch:o.ch || 36});
  }
  function op(txt, x, y){ DRAW.text(stage, x, y, txt, {size:20}); }

  LESSON.draw = function(k){
    DRAW.clear(stage);

    if (k === 0){
      title("النظام كله في معادلة واحدة");
      m([["a1","b1"],["a2","b2"]], 40, 92);
      op("×", 148, 120);
      m([["x"],["y"]], 172, 92, {cw:40});
      op("=", 240, 120);
      m([["c1"],["c2"]], 266, 92, {cw:44});
      DRAW.text(stage, 360, 108, "A", {size:16});
      DRAW.text(stage, 400, 108, "X", {size:16});
      DRAW.text(stage, 440, 108, "C", {size:16});
      note("المعاملات، والمجهولات، والثوابت");
      result("(A)(X) = (C)");
    }
    if (k === 1){
      title("شرط الحل الوحيد: محدد مش صفر");
      line("|A| ≠ 0", 116, {size:22, hot:true});
      DRAW.text(stage, 280, 168, "لو المحدد صفر مفيش معكوس", {ar:true, size:14, cls:"fig-note"});
      DRAW.text(stage, 280, 196, "والطريقة بتقف قبل ما تبدأ", {ar:true, size:14, cls:"fig-note"});
      note("احسب المحدد في أول سطر");
      result("|A| ≠ 0 ⇒ unique solution");
    }
    if (k === 2){
      title("الحل: اضرب المعكوس في الثوابت");
      line("X = A⁻¹ × C", 112, {size:22, hot:true});
      DRAW.text(stage, 280, 164, "المعكوس الأول وبعدها الثوابت", {ar:true, size:14, cls:"fig-note"});
      note("الترتيب العكسي بيدي إجابة غلط");
      result("(x; y) = A⁻¹ (c1; c2)");
    }
    if (k === 3){
      title("مثال 1: نظام بمحدد تلاتة");
      line("A = (1 −1; 2 1)   |A| = 3", 100, {size:18});
      line("X = (1/3)(1 1; −2 1)(1; 5)", 140, {size:18});
      note("الحاصل قبل القسمة ستة وتلاتة");
      result("x = 2  ·  y = 1");
    }
    if (k === 4){
      title("مثال 2: المحدد سبعة");
      line("A = (1 −3; 2 1)   |A| = 7", 100, {size:18});
      line("X = (1/7)(35; 7)", 140, {size:18});
      note("الخانتين قابلين للقسمة على سبعة");
      result("x = 5  ·  y = 1");
    }
    if (k === 5){
      title("مثال 3: المحدد صفر");
      line("A = (1 −2; 2 −4)   |A| = 0", 100, {size:18});
      line("A⁻¹ does not exist", 144, {size:18});
      note("الطرفين الشمال متناسبين والثوابت لأ");
      result("no solution");
    }
    if (k === 6){
      title("راجع بالتعويض");
      line("2 − 1 = 1", 100, {size:19});
      line("2(2) + 1 = 5", 136, {size:19});
      note("التعويض في المعادلتين الأصليتين");
      result("(2, 1) صحيحة");
    }
    if (k === 7){
      title("تمرين (ب): الحل بالسالب");
      line("A = (2 −1; 3 1)   |A| = 5", 100, {size:18});
      line("X = (1/5)(10; −15)", 140, {size:18});
      note("جمع المعادلتين بيشيل y على طول");
      result("x = 2  ·  y = −3");
    }
    if (k === 8){
      title("تمرين (ج): المحدد سالب واحد");
      line("A = (1 2; 1 1)   |A| = −1", 100, {size:18});
      line("X = (−1)(1 −2; −1 1)(5; 8)", 140, {size:17});
      note("القسمة على سالب واحد بتقلب الإشارات");
      result("x = 11  ·  y = −3");
    }
    if (k === 9){
      title("تمرين (د): مفيش حل");
      line("A = (2 −1; 4 −2)   |A| = 0", 100, {size:18});
      line("4x − 2y = 12 ≠ 3", 144, {size:18});
      note("الخطين متوازيين ومش هيتقابلوا");
      result("no solution");
    }
    if (k === 10){
      title("تمرين (هـ): عدد لا نهائي من الحلول");
      line("|A| = 0", 100, {size:19});
      line("Δx = 0   Δy = 0", 138, {size:19});
      note("المعادلتين بيوصفوا نفس الخط");
      result("infinitely many solutions");
    }
    if (k === 11){
      title("المعكوس وكرامر بيدّوا نفس الحل");
      line("X = A⁻¹C", 104, {size:20});
      line("x = Δx / Δ   ·   y = Δy / Δ", 144, {size:20});
      note("نفس المحدد في الطريقتين، اختار الأسرع");
      result("نفس الزوج (x, y)");
    }

    if (lbl) lbl.textContent = ({
      0:"AX = C", 1:"الشرط", 2:"الحل", 3:"مثال 1", 4:"مثال 2", 5:"مثال 3",
      6:"المراجعة", 7:"تمرين (ب)", 8:"تمرين (ج)", 9:"تمرين (د)", 10:"تمرين (هـ)", 11:"مقارنة"
    })[k] || "";

    stage.classList.remove("fig-in");
    void stage.offsetWidth;
    stage.classList.add("fig-in");
  };
};
