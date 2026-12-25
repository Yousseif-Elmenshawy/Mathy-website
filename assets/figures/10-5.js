/* Mathy — figure for lesson 10-5 (matrices and their operations). */
window.FIGURES = window.FIGURES || {};
window.FIGURES["10-5"] = function(LESSON){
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
    return DRAW.matrix(stage, {values:values, x:x, y:y, cw:o.cw || 46, ch:o.ch || 38, gap:o.gap == null ? 4 : o.gap});
  }
  function op(txt, x, y){ DRAW.text(stage, x, y, txt, {size:22}); }

  LESSON.draw = function(k){
    DRAW.clear(stage);

    if (k === 0){
      title("الرتبة: صفوف في أعمدة");
      m([["a11","a12","a13"],["a21","a22","a23"]], 180, 96, {cw:58, ch:40});
      DRAW.text(stage, 168, 88, "3 أعمدة", {ar:true, size:13, anchor:"end", cls:"fig-note"});
      DRAW.text(stage, 168, 148, "صفّين", {ar:true, size:13, anchor:"end", cls:"fig-note"});
      line("order 2 × 3", 210, {size:18});
      note("الصفوف الأول وبعدها الأعمدة");
      result("2 × 3");
    }
    if (k === 1){
      title("أنواع المصفوفات بالشكل");
      m([["1","−2","3"]], 70, 100, {cw:44, ch:34});
      DRAW.text(stage, 118, 168, "صف 1 × 3", {ar:true, size:12, cls:"fig-note"});
      m([["4"],["0"],["7"]], 250, 84, {cw:40, ch:34});
      DRAW.text(stage, 268, 200, "عمود 3 × 1", {ar:true, size:12, cls:"fig-note"});
      m([["2","0"],["0","−5"]], 400, 100, {cw:44, ch:34});
      DRAW.text(stage, 432, 168, "قطرية 2 × 2", {ar:true, size:12, cls:"fig-note"});
      note("الاسم من الشكل مش من الأرقام");
      result("row · column · diagonal");
    }
    if (k === 2){
      title("مصفوفتين متساويتين: خانة بخانة");
      m([["2x+5","4"],["3","3y+12"]], 60, 92, {cw:66, ch:40});
      op("=", 236, 134);
      m([["25","4"],["3","y+18"]], 290, 92, {cw:66, ch:40});
      line("2x + 5 = 25   ·   3y + 12 = y + 18", 196, {size:17});
      note("كل خانة مع اللي في نفس مكانها");
      result("x = 10  ·  y = 3");
    }
    if (k === 3){
      title("ضرب عدد في مصفوفة: كل خانة");
      m([["2","−1","3"],["1","4","0"]], 150, 96, {cw:48, ch:40});
      op("× 2", 400, 130);
      line("(4 −2 6; 2 8 0)", 214, {size:18});
      note("العدد بيلف على كل الخانات");
      result("2A = (4 −2 6; 2 8 0)");
    }
    if (k === 4){
      title("المنقول: الصفوف تبقى أعمدة");
      m([["2","5"],["7","3"]], 100, 100, {cw:48, ch:40});
      DRAW.arrow(stage, 226, 140, 296, 140);
      m([["2","7"],["5","3"]], 320, 100, {cw:48, ch:40});
      note("الصف الأول بقى العمود الأول");
      result("At = (2 7; 5 3)");
    }
    if (k === 5){
      title("الجمع والطرح خانة بخانة");
      m([["1","3"],["5","0"]], 40, 92, {cw:42, ch:36});
      op("+", 148, 128);
      m([["2","1"],["−3","2"]], 176, 92, {cw:42, ch:36});
      op("=", 288, 128);
      m([["3","4"],["2","2"]], 316, 92, {cw:42, ch:36});
      line("5 − (−3) = 8", 190, {size:17});
      note("الرتبة لازم تكون واحدة");
      result("A + B = (3 4; 2 2)");
    }
    if (k === 6){
      title("شرط الضرب: الأعمدة تساوي الصفوف");
      line("(2 × 3) × (3 × 2) = (2 × 2)", 116, {size:20, hot:true});
      DRAW.text(stage, 280, 160, "الأرقام الداخلية لازم تتساوى", {ar:true, size:13, cls:"fig-note"});
      DRAW.text(stage, 280, 186, "والخارجية بتدي الرتبة", {ar:true, size:13, cls:"fig-note"});
      note("لو الداخلية مختلفة، الضرب مرفوض");
      result("An×m × Bm×L = Cn×L");
    }
    if (k === 7){
      title("صف في عمود: رقم واحد");
      m([["3","4","2"]], 70, 96, {cw:44, ch:38});
      op("×", 236, 126);
      m([["6"],["10"],["5"]], 262, 66, {cw:42, ch:34});
      op("=", 340, 126);
      DRAW.text(stage, 400, 134, "68", {size:26, cls:"mx-t hot"});
      note("اضرب المتناظرين واجمع");
      result("3×6 + 4×10 + 2×5 = 68");
    }
    if (k === 8){
      title("كل خانة: صف من الأولى وعمود من التانية");
      m([["2","1"],["3","4"]], 60, 92, {cw:44, ch:36});
      m([["0","5"],["1","2"]], 190, 92, {cw:44, ch:36});
      op("=", 300, 128);
      m([["1","12"],["4","23"]], 330, 92, {cw:50, ch:36});
      note("أربع خانات، كل واحدة عملية صف في عمود");
      result("(2 1; 3 4)(0 5; 1 2) = (1 12; 4 23)");
    }
    if (k === 9){
      title("تمرين: A + B و B + C");
      line("A + B = (0 4; 7 2)", 100, {size:19});
      line("B + C = (−1 1; −1 5)", 140, {size:19});
      line("A + B + C = (−1 5; 4 4)", 180, {size:19, hot:true});
      note("الجمع ترابطي، فترتيب الجمع مش مهم");
      result("كل النواتج 2 × 2");
    }
    if (k === 10){
      title("تمرين: اضرب في العدد الأول");
      line("2A = (4 6; 10 −2)", 96, {size:18});
      line("2C = (2 0; −6 4)", 132, {size:18});
      line("2A + B − 2C = (0 7; 18 −3)", 176, {size:18, hot:true});
      note("بعد الضرب، اجمع واطرح خانة بخانة");
      result("A − 3B = (8 0; −1 −10)");
    }
    if (k === 11){
      title("مساواة مصفوفتين بمجهولين");
      m([["2","x+y"],["5","3"]], 80, 92, {cw:56, ch:40});
      op("=", 240, 134);
      m([["2","7"],["x−y","3"]], 290, 92, {cw:56, ch:40});
      line("x + y = 7   ·   x − y = 5", 196, {size:18});
      note("جمع المعادلتين بيشيل المجهول التاني");
      result("x = 6  ·  y = 1");
    }
    if (k === 12){
      title("ينفع الضرب ولا لأ؟");
      line("(2 × 3)(3 × 2)  ✓", 96, {size:19});
      line("(2 × 3)(2 × 3)  ✗", 136, {size:19});
      line("(3 × 1)(1 × 3)  ✓", 176, {size:19});
      note("الرقمين الداخليين هما الحكم");
      result("(2×3)(3×2) = 2×2");
    }

    if (lbl) lbl.textContent = ({
      0:"الرتبة", 1:"الأنواع", 2:"التساوي", 3:"الضرب في عدد", 4:"المنقول",
      5:"الجمع والطرح", 6:"شرط الضرب", 7:"مثال الشراء", 8:"ضرب 2×2",
      9:"تمرين الجمع", 10:"تمرين 2A + B", 11:"تمرين المساواة", 12:"اختبر نفسك"
    })[k] || "";

    stage.classList.remove("fig-in");
    void stage.offsetWidth;
    stage.classList.add("fig-in");
  };
};
