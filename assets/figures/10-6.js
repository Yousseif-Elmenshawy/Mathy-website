/* Mathy — figure for lesson 10-6 (the inverse matrix). */
window.FIGURES = window.FIGURES || {};
window.FIGURES["10-6"] = function(LESSON){
  var stage = document.getElementById("stage");
  var lbl = document.getElementById("figlbl");
  var W = 560;

  function title(ar){ DRAW.text(stage, W/2, 32, ar, {ar:true, size:16, cls:"fig-ar"}); }
  function note(ar, y){ DRAW.text(stage, W/2, y || 250, ar, {ar:true, size:14, cls:"fig-note"}); }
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
    return DRAW.matrix(stage, {values:values, x:x, y:y, cw:o.cw || 48, ch:o.ch || 38});
  }
  function op(txt, x, y){ DRAW.text(stage, x, y, txt, {size:21}); }

  LESSON.draw = function(k){
    DRAW.clear(stage);

    if (k === 0){
      title("المعكوس: الضرب بيرجّع الوحدة");
      m([["a","b"],["c","d"]], 60, 100);
      op("×", 168, 128);
      m([["e","f"],["g","h"]], 196, 100);
      op("=", 306, 128);
      var I = m([["1","0"],["0","1"]], 334, 100);
      I.hot(0,0); I.hot(1,1);
      note("الوحدة على قطرها واحدات والباقي أصفار");
      result("A × A⁻¹ = I");
    }
    if (k === 1){
      title("وصفة المعكوس: بدّل القطر واقلب الإشارة");
      m([["a","b"],["c","d"]], 50, 96);
      DRAW.arrow(stage, 150, 118, 216, 118);
      var B = m([["d","−b"],["−c","a"]], 240, 96);
      B.hot(0,0); B.hot(1,1);
      line("/ |A|", 210, {size:18});
      note("a و d بيتبدلوا، و b و c إشارتهم بتتقلب");
      result("A⁻¹ = (1/|A|)(d −b; −c a)");
    }
    if (k === 2){
      title("مثال 1 (أ): المحدد مش صفر");
      m([["2","3"],["1","4"]], 60, 92);
      line("|A| = 5", 200, {size:19});
      line("A⁻¹ = (1/5)(4 −3; −1 2)", 232, {size:18, hot:true});
      result("A⁻¹ = (4/5 −3/5; −1/5 2/5)");
    }
    if (k === 3){
      title("مثال 1 (ب): المحدد صفر");
      m([["3","2"],["6","4"]], 60, 92);
      line("|A| = 12 − 12 = 0", 196, {size:19});
      note("الصف التاني ضعف الأول، فمفيش معكوس");
      result("A⁻¹ does not exist");
    }
    if (k === 4){
      title("مثال 1 (ج): المحدد بواحد");
      m([["2","5"],["1","3"]], 60, 92);
      line("|A| = 1", 196, {size:19});
      line("A⁻¹ = (3 −5; −1 2)", 228, {size:18, hot:true});
      result("A⁻¹ = (3 −5; −1 2)");
    }
    if (k === 5){
      title("المحدد الصفري هو المانع الوحيد");
      line("|A| = 0  ⇒  A⁻¹ does not exist", 116, {size:19, hot:true});
      DRAW.text(stage, 280, 168, "المصفوفة في الحالة دي اسمها منفردة", {ar:true, size:14, cls:"fig-note"});
      DRAW.text(stage, 280, 196, "الكتاب بيسميها invertible وده غلط", {ar:true, size:14, cls:"fig-note"});
      note("القسمة على المحدد هي اللي بتقفل القانون");
      result("singular = no inverse");
    }
    if (k === 6){
      title("راجع بالضرب: لازم تطلع الوحدة");
      m([["2","5"],["1","3"]], 50, 88);
      op("×", 160, 116);
      m([["3","−5"],["−1","2"]], 190, 88);
      op("=", 300, 116);
      var I2 = m([["1","0"],["0","1"]], 330, 88);
      I2.hot(0,0); I2.hot(1,1);
      note("أي إشارة غلط هتظهر هنا فورًا");
      result("(1 0; 0 1)");
    }
    if (k === 7){
      title("تمرين: الحاصل مضاعف للوحدة");
      line("(5 6; 2 3)(3 −6; −2 5) = 3I", 104, {size:18});
      line("A⁻¹ = (1/3)(3 −6; −2 5)", 148, {size:18, hot:true});
      note("اقسم المصفوفة التانية على نفس المضاعف");
      result("A⁻¹ = (1 −2; −2/3 5/3)");
    }
    if (k === 8){
      title("إمتى المعكوس موجود؟");
      m([["2","4"],["5","x"]], 60, 92);
      line("|A| = 2x − 20", 196, {size:19});
      line("2x − 20 ≠ 0", 228, {size:19});
      note("كل القيم ماعدا اللي بتصفّر المحدد");
      result("x ≠ 10");
    }
    if (k === 9){
      title("معادلة مصفوفية: اضرب من الشمال");
      line("A X = B  ⇒  X = A⁻¹ B", 104, {size:20, hot:true});
      line("A = (2 5; 1 3)   B = (1; 2)", 148, {size:18});
      note("الضرب مش تبديلي، فالترتيب مهم");
      result("X = (−7; 3)");
    }

    if (lbl) lbl.textContent = ({
      0:"التعريف", 1:"الوصفة", 2:"مثال 1 (أ)", 3:"مثال 1 (ب)", 4:"مثال 1 (ج)",
      5:"المحدد الصفري", 6:"المراجعة", 7:"تمرين", 8:"وجود المعكوس", 9:"معادلة مصفوفية"
    })[k] || "";

    stage.classList.remove("fig-in");
    void stage.offsetWidth;
    stage.classList.add("fig-in");
  };
};
