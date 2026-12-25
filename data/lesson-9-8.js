/* Mathy — lesson 9-8: the questions and the step list (content only). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["9-8"] = (function(){
  var LETTERS = ["أ","ب","ج","د"];

  /* A signed number at the start of an Arabic sentence jumps to the other side
     of the number in RTL. Each math run gets its own left-to-right isolate. */
  var RUN = /[A-Za-z0-9+\-\u2212=<>\u2264\u2265\u2032\u2033\u221a^\u00b2\u00b3\u2074\u00b7.()\/\[\]]+(?:[ ,]+[A-Za-z0-9+\-\u2212=<>\u2264\u2265\u2032\u2033\u221a^\u00b2\u00b3\u2074\u00b7.()\/\[\]]+)*/g;
  function iso(t){
    if (!t) return t;
    return t.replace(RUN, function(m){
      if (!/[A-Za-z0-9]/.test(m)) return m;
      var lead = m.match(/^ */)[0], trail = m.match(/ *$/)[0];
      var core = m.slice(lead.length, m.length - trail.length);
      return lead + '<span class="m">' + core + '</span>' + trail;
    });
  }

  var QS = [
    {
      en: "How many critical points does f(x) = x³ − 3x have inside the closed interval [−2, 4]?",
      ar: "كم عدد النقاط الحرجة للدالة f(x) = x³ − 3x جوّه الفترة المغلقة المعطاة؟",
      opts: ["واحدة", "اتنين", "تلاتة", "أربعة"],
      ok: 1,
      fbEn: "f′(x) = 3x² − 3 = 0 gives x = 1 and x = −1, and both sit inside [−2, 4]. The endpoints of the interval are not critical points, because f′ does not vanish there.",
      fbAr: "f′(x) = 3x² − 3 = 0 بتدي x = 1 و x = −1، والاتنين جوّه [−2, 4]. طرفي الفترة مش نقاط حرجة، لأن المشتقة مش بتساوي صفر عندهم.",
      link: "lesson-9-2.html#step-6", lt: "9-2 النقاط الحرجة"
    },
    {
      en: "Which of these functions has a local minimum at x = 0?",
      ar: "أنهي دالة من دول ليها قيمة صغرى محلية عند x = 0؟",
      opts: ["2x + 1", "x² − 1", "x³", "−x³"],
      ok: 1,
      fbEn: "f′(0) = 0 for x² − 1 and f″(0) = 2 > 0, so the curve is convex downward there: a cup, so a local minimum. For x³ and −x³ the derivative does not change sign at 0, so there is no extremum at all.",
      fbAr: "في x² − 1: f′(0) = 0 و f″(0) = 2 > 0، يعني المنحنى مقعر لأسفل عندها: كوباية، يعني قيمة صغرى محلية. أما x³ و −x³ فالمشتقة مش بتتغير إشارتها عند 0، فمفيش قيمة عظمى ولا صغرى أصلًا.",
      link: "lesson-9-3.html#step-5", lt: "9-3 القيم المحلية"
    },
    {
      en: "Which curve is convex downward on all of ℝ?",
      ar: "أنهي منحنى مقعر لأسفل على كل الأعداد الحقيقية؟",
      opts: ["3 − x²", "3 − x³", "3 − x⁴", "3 + x⁴"],
      ok: 3,
      fbEn: "The second derivative of 3 + x⁴ is 12x², which is never negative, so the curve is convex downward everywhere. The other three have a second derivative that is negative for some x, so they are convex upward there.",
      fbAr: "المشتقة التانية لـ 3 + x⁴ هي 12x²، ومش بتطلع سالبة أبدًا، فالمنحنى مقعر لأسفل في كل مكان. التلاتة التانيين مشتقتهم التانية سالبة عند بعض قيم x، يعني مقعرين لأعلى هناك.",
      link: "lesson-9-5.html#step-4", lt: "9-5 التقعر"
    },
    {
      en: "The curve of f(x) = x³ + Kx² + 4 has an inflection point at x = 2. What is K?",
      ar: "منحنى f(x) = x³ + Kx² + 4 ليه نقطة انعطاف عند x = 2. إيه قيمة K؟",
      opts: ["−6", "6", "3", "−3"],
      ok: 0,
      fbEn: "f″(x) = 6x + 2K. At an inflection point the second derivative vanishes: 12 + 2K = 0, so K = −6. It also has to change sign there, and it does, because f″ is linear.",
      fbAr: "f″(x) = 6x + 2K. عند نقطة الانعطاف المشتقة التانية بتساوي صفر: 12 + 2K = 0، يعني K = −6. ولازم كمان تتغير إشارتها عندها، وده بيحصل لأن f″ خطية.",
      link: "lesson-9-5.html#step-7", lt: "9-5 نقاط الانعطاف"
    },
    {
      en: "Where does f(x) = x⁴ − 2x² have a local maximum?",
      ar: "فين للدالة f(x) = x⁴ − 2x² قيمة عظمى محلية؟",
      opts: ["عند x = 0", "عند x = 1", "عند x = −1", "مفيش قيمة عظمى"],
      ok: 0,
      fbEn: "f′(x) = 4x³ − 4x = 4x(x − 1)(x + 1), so the critical points are 0, 1 and −1. At x = 0 the second derivative is −4 < 0, a peak. At ±1 it is 8 > 0, so those two are minima.",
      fbAr: "f′(x) = 4x³ − 4x = 4x(x − 1)(x + 1)، يعني النقاط الحرجة 0 و 1 و −1. عند x = 0 المشتقة التانية = −4 < 0، قمة. وعند ±1 بتساوي 8 > 0، فدول قيمتين صغرى.",
      link: "lesson-9-3.html#step-9", lt: "9-3 القيم المحلية"
    },
    {
      en: "Find the absolute maximum and minimum of f(x) = x² − 2x on the closed interval [0, 3].",
      ar: "هات القيمة العظمى والصغرى المطلقة لـ f(x) = x² − 2x على الفترة المغلقة المعطاة.",
      opts: ["صغرى −1، عظمى 3", "صغرى 0، عظمى 3", "صغرى −1، عظمى 0", "صغرى 0، عظمى 9"],
      ok: 0,
      fbEn: "f′(x) = 2x − 2 = 0 at x = 1, and f(1) = −1. The endpoints give f(0) = 0 and f(3) = 3. So the smallest value on the interval is −1 and the largest is 3. Leaving out the endpoints would have given 0 instead of 3.",
      fbAr: "f′(x) = 2x − 2 = 0 عند x = 1، و f(1) = −1. طرفي الفترة بيدّوا f(0) = 0 و f(3) = 3. يعني أصغر قيمة على الفترة −1 وأكبر قيمة 3. لو سبت الأطراف كنت هتطلع 0 بدل 3.",
      link: "lesson-9-4.html#step-6", lt: "9-4 القيم المطلقة"
    },
    {
      en: "Two numbers add up to 30. What are they if their product is as large as possible?",
      ar: "عددين مجموعهم 30. إيه هما لو حاصل ضربهم أكبر ما يمكن؟",
      opts: ["15 و 15", "10 و 20", "5 و 25", "12 و 18"],
      ok: 0,
      fbEn: "Write the product as P = x(30 − x) = 30x − x². Then P′ = 30 − 2x = 0 gives x = 15, and P″ = −2 < 0, so it is a maximum. The two numbers are 15 and 15, and the product is 225.",
      fbAr: "اكتب حاصل الضرب P = x(30 − x) = 30x − x². بعدها P′ = 30 − 2x = 0 بتدي x = 15، و P″ = −2 < 0، يعني عظمى. العددين 15 و 15، وحاصل الضرب 225.",
      link: "lesson-9-7.html#step-2", lt: "9-7 التطبيقات"
    },
    {
      en: "A rectangle is fenced with 120 m of wire and no side is left open. What is the largest area it can have?",
      ar: "مستطيل متسيّج بـ 120 متر سلك ومفيش ضلع مفتوح. إيه أكبر مساحة ممكنة؟",
      opts: ["900 م²", "800 م²", "600 م²", "1200 م²"],
      ok: 0,
      fbEn: "The perimeter gives 2x + 2y = 120, so y = 60 − x and A = x(60 − x) = 60x − x². Then A′ = 60 − 2x = 0 gives x = 30, and y = 30 too. The shape is a square and the area is 900 m².",
      fbAr: "المحيط بيدي 2x + 2y = 120، يعني y = 60 − x والمساحة A = x(60 − x) = 60x − x². بعدها A′ = 60 − 2x = 0 بتدي x = 30، و y = 30 كمان. الشكل مربع والمساحة 900 م².",
      link: "lesson-9-7.html#step-2", lt: "9-7 التطبيقات"
    }
  ];

  var steps = [{
    page: "ص 25",
    en: "Eight questions, one from each idea in the unit. Answer one, see the reason straight away, and go back to the lesson that explains it if you need to.",
    ar: "تمانية أسئلة، سؤال من كل فكرة في الوحدة. جاوب على سؤال، شوف السبب على طول، وارجع للدرس اللي بيشرحه لو محتاج.",
    html: '<ul class="recap">' +
      '<li><span class="k">9-1 · 9-2</span><span class="v">المشتقة والنقاط الحرجة</span></li>' +
      '<li><span class="k">9-3 · 9-4</span><span class="v">القيم المحلية والمطلقة</span></li>' +
      '<li><span class="k">9-5 · 9-6</span><span class="v">التقعر والانعطاف والرسم</span></li>' +
      '<li><span class="k">9-7</span><span class="v">المسائل الكلامية</span></li>' +
    '</ul>',
    whyEn: "There is no timer and no mark that gets saved. The point of a self-check is to find the one idea you cannot yet explain, while it is still cheap to go back and fix it.",
    whyAr: "مفيش مؤقّت ومفيش درجة بتتحفظ. الهدف من المراجعة الذاتية إنك تلاقي الفكرة اللي لسه مش قادر تشرحها، وانت لسه تقدر ترجع تصلّحها بسهولة.",
    hint: "لو مش متأكد، جاوب بأي حاجة وشوف السبب. الغلط هنا مش بيخصم حاجة.",
    view: 0
  }];

  QS.forEach(function(q, i){
    var opts = q.opts.map(function(t, j){
      return '<button class="opt" type="button" data-i="' + j + '" data-ok="' + (j === q.ok ? 1 : 0) + '">' +
             '<span class="k">' + LETTERS[j] + '</span><span>' + iso(t) + '</span></button>';
    }).join("");
    steps.push({
      page: "ص 25",
      en: q.en,
      ar: q.ar,
      html: '<div class="quiz"><div class="q" data-q="' + i + '">' +
            '<div class="opts">' + opts + '</div>' +
            '<div class="fb"><p dir="ltr" lang="en" class="fben">' + q.fbEn + '</p><p>' + iso(q.fbAr) + '</p>' +
            '<p class="fblink">راجع: <a href="' + q.link + '">' + q.lt + '</a></p></div>' +
            '</div></div>',
      hint: "شيل الإجابات اللي مستحيلة الأول، وبعدها اختبر اللي فاضل. ولو محتاج، ارجع للدرس من القايمة اللي على اليمين.",
      view: 0
    });
  });

  steps.push({
    page: "ص 26",
    en: "The end of the unit.",
    ar: "آخر الوحدة.",
    html: '<div id="scorebox"></div>',
    whyEn: "A score is only useful if it points at the next thing to do. Every wrong answer above links to the exact lesson and step that fixes it.",
    whyAr: "الدرجة مفيدة بس لو بتوريك الخطوة اللي بعدها. كل إجابة غلط فوق فيها لينك للدرس والخطوة اللي بتصلّحها بالظبط.",
    view: 0
  });


  return { id: "9-8", steps: steps, qs: QS, iso: iso };
})();
