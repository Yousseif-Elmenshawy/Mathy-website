/* Mathy — figure for lesson 10-4 (determinants). */
window.FIGURES = window.FIGURES || {};
window.FIGURES["10-4"] = function(LESSON){
  var stage = document.getElementById("stage");
  var lbl = document.getElementById("figlbl");
  var W = 560;

  function title(ar){ DRAW.text(stage, W/2, 32, ar, {ar:true, size:16, cls:"fig-ar"}); }
  function note(ar, y){ DRAW.text(stage, W/2, y || 246, ar, {ar:true, size:14, cls:"fig-note"}); }
  function line(txt, y, o){
    o = o || {};
    DRAW.text(stage, o.x || W/2, y, txt, {size:o.size || 20, cls:"mx-t" + (o.hot ? " hot" : "")});
  }
  function result(txt){
    DRAW.rect(stage, 40, 306, W - 80, 52, {rx:12, cls:"slot on"});
    DRAW.text(stage, W/2, 340, txt, {size:23, cls:"mx-t hot"});
  }
  function twoResults(a, b){
    DRAW.rect(stage, 40, 306, 226, 52, {rx:12, cls:"slot on"});
    DRAW.text(stage, 153, 340, a, {size:21, cls:"mx-t hot"});
    DRAW.rect(stage, 294, 306, 226, 52, {rx:12, cls:"slot on"});
    DRAW.text(stage, 407, 340, b, {size:21, cls:"mx-t hot"});
  }
  function det(values, x, y, o){
    o = o || {};
    return DRAW.matrix(stage, {values:values, x:x, y:y, cw:o.cw || 54, ch:o.ch || 46});
  }
  function chips(list, y, o){
    o = o || {};
    var w = o.w || 150, h = o.h || 44, gap = 8, size = o.size || 15;
    var total = list.length * w + (list.length - 1) * gap, x = (W - total) / 2;
    for (var i = 0; i < list.length; i++){
      DRAW.rect(stage, x + i * (w + gap), y, w, h, {rx:9, cls:"slot"});
      DRAW.text(stage, x + i * (w + gap) + w/2, y + h/2 + 6, list[i], {size:size, cls:"mx-t"});
    }
  }

  LESSON.draw = function(k){
    DRAW.clear(stage);

    if (k === 0){
      title("محدد الرتبة التانية: قطرين بإشارتين");
      var P = [[196, 96], [300, 96], [196, 168], [300, 168]];
      DRAW.line(stage, P[0][0], P[0][1], P[3][0], P[3][1], {cls:"branch on"});
      DRAW.line(stage, P[1][0], P[1][1], P[2][0], P[2][1], {cls:"branch"});
      for (var q = 0; q < 4; q++) DRAW.rect(stage, P[q][0] - 15, P[q][1] - 15, 30, 30, {rx:4, cls:"cell-bg"});
      DRAW.text(stage, P[0][0], P[0][1] + 8, "a", {size:24, cls:"mx-t"});
      DRAW.text(stage, P[1][0], P[1][1] + 8, "b", {size:24, cls:"mx-t"});
      DRAW.text(stage, P[2][0], P[2][1] + 8, "c", {size:24, cls:"mx-t"});
      DRAW.text(stage, P[3][0], P[3][1] + 8, "d", {size:24, cls:"mx-t"});
      DRAW.text(stage, 160, 96, "a d  +", {size:15, anchor:"end", fill:"#0b5a4d"});
      DRAW.text(stage, 336, 168, "b c  −", {size:15, anchor:"start", fill:"#a83a2a"});
      DRAW.text(stage, 160, 200, "القطر الرئيسي", {ar:true, size:13, anchor:"end", cls:"fig-note"});
      DRAW.text(stage, 336, 128, "القطر التاني", {ar:true, size:13, anchor:"start", cls:"fig-note"});
      result("|a b; c d| = ad − bc");
    }
    if (k === 1){
      title("مثال 1 (أ) و(ب)");
      det([["2","5"],["3","9"]], 96, 104);
      DRAW.text(stage, 260, 144, "=", {size:22});
      DRAW.text(stage, 355, 144, "2×9 − 3×5 = 3", {size:19});
      det([["2","4"],["3","6"]], 96, 184);
      DRAW.text(stage, 260, 224, "=", {size:22});
      DRAW.text(stage, 370, 224, "12 − 12 = 0", {size:19});
      note("صفين متناسبين يعني محدد بصفر");
      result("3  ·  0");
    }
    if (k === 2){
      title("مثال 1 (ج) و(د): إشارة السالب");
      det([["2","−3"],["3","0"]], 150, 110);
      DRAW.text(stage, 300, 150, "=", {size:22});
      DRAW.text(stage, 390, 150, "0 + 9 = 9", {size:19});
      note("سالب في سالب بيطلع موجب");
      result("9");
    }
    if (k === 3){
      title("مثال 2 (أ): المحدد فيه مجهول");
      det([["x","7"],["1","2"]], 226, 100);
      line("2x − 7 = 3", 200, {size:20});
      note("فك المحدد الأول، وبعدها حل المعادلة");
      result("x = 5");
    }
    if (k === 4){
      title("مثال 2 (ب): معادلة من الدرجة التانية");
      det([["x","5"],["3","x"]], 226, 100);
      line("x² − 15 = 1", 200, {size:20});
      note("الأس التاني بيدي حلين، موجب وسالب");
      twoResults("x = 4", "x = −4");
    }
    if (k === 5){
      title("مثال 2 (ج): حلّل المعادلة");
      det([["x","x"],["3","x"]], 226, 96);
      line("x² − 3x − 10 = 0", 196, {size:19});
      note("عددين حاصل ضربهم سالب عشرة ومجموعهم سالب تلاتة");
      twoResults("x = 5", "x = −2");
    }
    if (k === 6){
      title("الرتبة التالتة: فك على الصف الأول");
      var m3 = det([["a","b","c"],["d","e","f"],["g","h","i"]], 200, 92, {cw:44, ch:38});
      m3.hot(0,0);
      DRAW.text(stage, 40, 96, "×", {size:18, anchor:"start"});
      DRAW.text(stage, 40, 134, "×", {size:18, anchor:"start"});
      DRAW.text(stage, 40, 172, "×", {size:18, anchor:"start"});
      note("كل عنصر في الصف الأول بيتضرب في المحدد الصغير اللي بيفضل");
      result("a(ei − fh) − b(di − fg) + c(dh − eg)");
    }
    if (k === 7){
      title("إشارات العوامل المرافقة: رقعة شطرنج");
      chips(["+  −  +"], 84, {w:150, size:20});
      chips(["−  +  −"], 134, {w:150, size:20});
      chips(["+  −  +"], 184, {w:150, size:20});
      note("تقدر تفك على أي صف أو عمود، بإشاراته هو");
      result("+ − +  /  − + −  /  + − +");
    }
    if (k === 8){
      title("مثال 3: تلات أقواس بإشاراتهم");
      var m4 = det([["3","4","−1"],["2","0","5"],["−3","1","−2"]], 200, 88, {cw:46, ch:38});
      m4.hot(0,0);
      line("3(−5) − 4(11) + (−1)(2)", 214, {size:18});
      note("اكتب كل قوس لوحده قبل الجمع");
      result("−61");
    }
    if (k === 9){
      title("حل النظام: تلات محددات");
      det([["a1","b1"],["a2","b2"]], 60, 110, {cw:48, ch:42});
      det([["c1","b1"],["c2","b2"]], 220, 110, {cw:48, ch:42});
      det([["a1","c1"],["a2","c2"]], 380, 110, {cw:48, ch:42});
      DRAW.text(stage, 178, 158, "Δ", {size:19});
      DRAW.text(stage, 338, 158, "Δx", {size:19});
      DRAW.text(stage, 498, 158, "Δy", {size:19});
      note("العمود اللي بتستبدله هو عمود المتغير");
      result("x = Δx / Δ   ·   y = Δy / Δ");
    }
    if (k === 10){
      title("مثال 4: النظام له حل وحيد");
      line("Δ = −3   Δx = −6   Δy = 15", 104, {size:19});
      line("x = 2   y = −5", 150, {size:21, hot:true});
      note("عوّض في المعادلتين تتأكد");
      result("S.S = {(2, −5)}");
    }
    if (k === 11){
      title("مثال 5: المحدد بصفر");
      line("Δ = 0   Δx = 14   Δy = −7", 104, {size:19});
      line("Δ = 0  and  Δx ≠ 0", 150, {size:19});
      note("القسمة على صفر مرفوضة، والخطين متوازيين");
      result("no solution");
    }
    if (k === 12){
      title("الحالات التلاتة");
      chips(["Δ ≠ 0"], 84, {w:200, size:17});
      chips(["Δ = 0, Δx ≠ 0"], 134, {w:230, size:16});
      chips(["Δ = Δx = Δy = 0"], 184, {w:230, size:16});
      note("حل وحيد، أو مفيش حل، أو عدد لا نهائي");
      result("احسب التلاتة الأول، وبعدها قرر");
    }
    if (k === 13){
      title("المحدد المثلثي: اضرب القطر وخلاص");
      var m5 = det([["2","1","4"],["0","5","1"],["0","0","1"]], 200, 92, {cw:46, ch:38});
      m5.hot(0,0); m5.hot(1,1); m5.hot(2,2);
      line("2 × 5 × 1 = 10", 214, {size:19});
      note("كل اللي تحت القطر أصفار");
      result("10");
    }

    if (lbl) lbl.textContent = ({
      0:"القاعدة", 1:"مثال 1 (أ، ب)", 2:"مثال 1 (ج، د)", 3:"مثال 2 (أ)",
      4:"مثال 2 (ب)", 5:"مثال 2 (ج)", 6:"الرتبة التالتة", 7:"الإشارات",
      8:"مثال 3", 9:"كرامر", 10:"مثال 4", 11:"مثال 5", 12:"الحالات", 13:"محدد مثلثي"
    })[k] || "";

    stage.classList.remove("fig-in");
    void stage.offsetWidth;
    stage.classList.add("fig-in");
  };
};
