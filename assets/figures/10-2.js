/* Mathy — figure for lesson 10-2 (combinations).
   Arabic labels carry no Latin or operators; numbers live in "mx-t" elements. */
window.FIGURES = window.FIGURES || {};
window.FIGURES["10-2"] = function(LESSON){
  var stage = document.getElementById("stage");
  var lbl = document.getElementById("figlbl");
  var W = 560;

  function title(ar){ DRAW.text(stage, W/2, 34, ar, {ar:true, size:16, cls:"fig-ar"}); }
  function note(ar, y){ DRAW.text(stage, W/2, y || 236, ar, {ar:true, size:14, cls:"fig-note"}); }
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
  /* a row of formula chips, left to right */
  function chips(list, y, o){
    o = o || {};
    var w = o.w || 108, h = o.h || 46, gap = o.gap || 10;
    var total = list.length * w + (list.length - 1) * gap;
    var x = (W - total) / 2;
    for (var i = 0; i < list.length; i++){
      DRAW.rect(stage, x + i * (w + gap), y, w, h, {rx:10, cls:"slot"});
      DRAW.text(stage, x + i * (w + gap) + w/2, y + h/2 + 8, list[i], {size:o.size || 18, cls:"mx-t"});
    }
  }
  function dots(n, selected, y){
    var step = 34, x0 = (W - (n - 1) * step) / 2;
    for (var i = 0; i < n; i++)
      DRAW.circle(stage, x0 + i * step, y, 9, {cls:"node" + (selected && selected.indexOf(i) > -1 ? " on" : "")});
  }
  function frac(top, bottom, x, y, w){
    w = w || 170;
    DRAW.text(stage, x, y - 14, top, {size:21});
    DRAW.line(stage, x - w/2, y + 4, x + w/2, y + 4, {cls:"mx-b"});
    DRAW.text(stage, x, y + 34, bottom, {size:21});
  }

  LESSON.draw = function(k){
    DRAW.clear(stage);

    if (k === 0){
      title("بتختار مجموعة، والترتيب جواها مش مهم");
      dots(5, [1, 2, 4], 150);
      note("نفس التلات عناصر بأي ترتيب، نفس المجموعة");
      result("⁵C₃ = 10");
    }
    if (k === 1){
      title("تبديل ولا توفيق؟");
      DRAW.rect(stage, 40, 92, 226, 128, {rx:12, cls:"slot"});
      DRAW.text(stage, 153, 118, "الترتيب بيفرق", {ar:true, size:14, cls:"fig-ar"});
      DRAW.text(stage, 153, 150, "ABC", {size:17, cls:"mx-t"});
      DRAW.text(stage, 153, 174, "ACB", {size:17, cls:"mx-t"});
      DRAW.text(stage, 153, 198, "BAC", {size:17, cls:"mx-t"});
      DRAW.rect(stage, 294, 92, 226, 128, {rx:12, cls:"slot on"});
      DRAW.text(stage, 407, 118, "الترتيب مش بيفرق", {ar:true, size:14, cls:"fig-ar"});
      DRAW.text(stage, 407, 164, "ABC", {size:17, cls:"mx-t hot"});
      DRAW.text(stage, 407, 198, "مجموعة واحدة", {ar:true, size:13, cls:"fig-note"});
      result("⁵P₃ = 60   ⁄  ⁵C₃ = 10");
    }
    if (k === 2){
      title("التوفيق هو التبديل مقسوم على مضروب العدد المختار");
      frac("⁵P₂ = 20", "2! = 2", 160, 150, 160);
      DRAW.text(stage, 262, 158, "=", {size:24});
      DRAW.text(stage, 380, 158, "⁵C₂ = 10", {size:24});
      note("كل مجموعة اتحسبت مرتين بترتيبين");
      result("ⁿCᵣ = ⁿPᵣ ⁄ r!");
    }
    if (k === 3){
      title("خمسة عناصر، بنختار منهم اتنين");
      dots(5, [], 130);
      note("كل زوج بيتحسب مرة واحدة، مش مرتين");
      result("⁵C₂ = 20 ⁄ 2 = 10");
    }
    if (k === 4){
      title("خصائص بتحل نص المسائل");
      chips(["ⁿC₀ = 1", "ⁿC₁ = n"], 96);
      chips(["ⁿCₙ = 1", "ⁿCᵣ = ⁿCₙ₋ᵣ"], 158);
      note("آخر واحدة هي اللي بتوفر الحساب");
      result("¹⁰C₈ = ¹⁰C₂ = 45");
    }
    if (k === 5){
      title("مثال 1 (أ): حوّل الرقم لعددين متتاليين");
      frac("n(n − 1) = 110", "2", 170, 140, 200);
      DRAW.text(stage, 285, 148, "=", {size:24});
      DRAW.text(stage, 400, 148, "11 × 10", {size:24});
      note("الكتاب كتب الحل غلط هنا، والصح إحداشر مش اتنين");
      result("n = 11");
    }
    if (k === 6){
      title("مثال 1 (ب): التوفيق بيدي حلين");
      chips(["n − 1 = 2", "n − 1 = 6"], 130);
      note("المؤشرين الاتنين بيحلوا، لأن التوفيقين متساويين");
      twoResults("n = 3", "n = 7");
    }
    if (k === 7){
      title("مثال 1 (ج): تلات عوامل فوق وتلات تحت");
      frac("10 × 9 × 8 = 720", "3 × 2 × 1 = 6", 170, 140, 210);
      DRAW.text(stage, 295, 148, "=", {size:24});
      DRAW.text(stage, 400, 148, "120", {size:26});
      note("الباقي من المضروب بيتشال مع بعضه");
      result("n = 120");
    }
    if (k === 8){
      title("مثال 1 (د): تساوي المؤشرين أو مجموعهم");
      chips(["n = 2n − 3", "n + 2n − 3 = 9"], 130, {w:150});
      note("الحالتين بيتحلوا، وكل واحدة بتدي قيمة");
      twoResults("n = 3", "n = 4");
    }
    if (k === 9){
      title("اختيار لجنة: الترتيب مش مطلوب");
      dots(5, [0, 2, 3], 140);
      note("تلات أعضاء من خمسة، مهما كان ترتيبهم");
      result("⁵C₃ = 10");
    }
    if (k === 10){
      title("كل ماتش زوج لاعبين");
      dots(7, [], 140);
      note("عدد الأزواج من سبعة لاعيبة");
      result("⁷C₂ = 21");
    }
    if (k === 11){
      title("لجنة من مجموعتين: كل مجموعة لوحدها وبعدين اضرب");
      chips(["¹⁰C₃ = 120", "⁸C₂ = 28"], 120);
      DRAW.text(stage, W/2, 200, "×", {size:26});
      result("120 × 28 = 3360");
    }
    if (k === 12){
      title("اختار اللي تسيبه بدل اللي تاخده");
      chips(["¹⁰C₈", "¹⁰C₂ = 45"], 130, {w:140});
      note("اختيار ثمانية زي اختيار اتنين تسيبهم");
      result("⁴⁵ = ¹⁰C₈");
    }

    if (lbl) lbl.textContent = ({
      0:"التوفيق", 1:"الفرق عن التبديل", 2:"القانون", 3:"مثال", 4:"الخصائص",
      5:"مثال 1 (أ)", 6:"مثال 1 (ب)", 7:"مثال 1 (ج)", 8:"مثال 1 (د)",
      9:"لجنة", 10:"بطولة شطرنج", 11:"لجنة من مجموعتين", 12:"اختبر نفسك"
    })[k] || "";

    stage.classList.remove("fig-in");
    void stage.offsetWidth;
    stage.classList.add("fig-in");
  };
};
