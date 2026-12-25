/* Mathy — lesson 10-8: the unit test (content only). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["10-8"] = (function(){
  var LETTERS = ["أ","ب","ج","د"];

  var RUN = /[A-Za-z0-9+\-\u2212=<>\u2264\u2265\u2032\u2033\u221a^\u00b2\u00b3\u2074\u2075\u2076\u00b7.()\/\[\]]+(?:[ ,]+[A-Za-z0-9+\-\u2212=<>\u2264\u2265\u2032\u2033\u221a^\u00b2\u00b3\u2074\u2075\u2076\u00b7.()\/\[\]]+)*/g;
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
      en: "A president and a vice president are chosen from 12 members. How many ways?",
      ar: "اختيار رئيس ونائب من 12 عضو. المنصبين مختلفين، فالترتيب بيفرق.",
      opts: ["24", "66", "132", "144"],
      ok: 2,
      fbEn: "12P2 = 12 × 11 = 132. It is a permutation because president and vice president are different posts.",
      fbAr: "12P2 = 12 × 11 = 132. ده تبديل لأن الرئيس والنائب منصبين مختلفين.",
      link: "lesson-10-1.html#step-4", lt: "10-1 التباديل"
    },
    {
      en: "If nC2 = 45, what is n?",
      ar: "لو nC2 = 45، فإيه قيمة n؟",
      opts: ["9", "10", "11", "45"],
      ok: 1,
      fbEn: "n(n − 1)/2 = 45, so n(n − 1) = 90 = 10 × 9, and n = 10.",
      fbAr: "n(n − 1)/2 = 45، يعني n(n − 1) = 90 = 10 × 9، و n = 10.",
      link: "lesson-10-2.html#step-6", lt: "10-2 التوافيق"
    },
    {
      en: "In the expansion of (x + a)¹⁰, which term is the middle one?",
      ar: "في فك (x + a)¹⁰، الحد الأوسط هو رقم كام؟",
      opts: ["الخامس", "السادس", "العاشر", "الحادي عشر"],
      ok: 1,
      fbEn: "n is even, so there is one middle term of order n/2 + 1 = 6.",
      fbAr: "الأس زوجي، ففيه حد أوسط واحد ترتيبه n/2 + 1 = 6.",
      link: "lesson-10-3.html#step-8", lt: "10-3 الحد الأوسط"
    },
    {
      en: "Find the value of the determinant |3 4; 2 5|.",
      ar: "احسب قيمة المحدد.",
      opts: ["7", "23", "15", "−7"],
      ok: 0,
      fbEn: "3×5 − 4×2 = 15 − 8 = 7.",
      fbAr: "3×5 − 4×2 = 15 − 8 = 7.",
      link: "lesson-10-4.html#step-2", lt: "10-4 المحددات"
    },
    {
      en: "If the determinant of a 2×2 matrix is zero, then the matrix …",
      ar: "لو محدد مصفوفة 2×2 بصفر، فالمصفوفة …",
      opts: ["ليها معكوس", "ملّهاش معكوس", "بتبقى مصفوفة وحدة", "كل عناصرها أصفار"],
      ok: 1,
      fbEn: "The inverse divides by the determinant, so a zero determinant means no inverse. The matrix is called singular.",
      fbAr: "المعكوس بيقسم على المحدد، فالمحدد الصفري معناه مفيش معكوس. المصفوفة اسمها منفردة.",
      link: "lesson-10-6.html#step-6", lt: "10-6 المعكوس"
    },
    {
      en: "Find the term free of x in the expansion of (x² + 1/x)⁹.",
      ar: "هات الحد الخالي من x في فك (x² + 1/x)⁹.",
      opts: ["9", "84", "126", "مفيش حد كده"],
      ok: 1,
      fbEn: "The power of x is 18 − 3r, so r = 6 and T7 = 9C6 = 84.",
      fbAr: "أس x هو 18 − 3r، يعني r = 6 و T7 = 9C6 = 84.",
      link: "lesson-10-3.html#step-11", lt: "10-3 الحد الخالي من x"
    },
    {
      en: "In how many ways can 5 people sit around a circular table?",
      ar: "كام طريقة يقعد 5 أشخاص حوالين ترابيزة دايرة؟",
      opts: ["120", "24", "20", "5"],
      ok: 1,
      fbEn: "Circular arrangements of n objects are (n − 1)!, so 4! = 24, not 5! = 120.",
      fbAr: "الترتيب في دايرة هو (n − 1)!، يعني 4! = 24 مش 5! = 120.",
      link: "lesson-10-1.html#step-13", lt: "10-1 الترتيب في دايرة"
    },
    {
      en: "The product AB exists only when …",
      ar: "حاصل الضرب AB موجود بس لما …",
      opts: ["عدد صفوف A = عدد صفوف B", "عدد أعمدة A = عدد صفوف B", "الرتبتين متساويتين", "المصفوفتين مربعتين"],
      ok: 1,
      fbEn: "The inner numbers must match: An×m × Bm×L. The answer then has order n × L.",
      fbAr: "الأرقام الداخلية لازم تتساوى: An×m × Bm×L. والناتج رتبته n × L.",
      link: "lesson-10-5.html#step-7", lt: "10-5 ضرب المصفوفات"
    },
    {
      en: "Solve x + y = 5 and x − y = 1.",
      ar: "حل النظام.",
      opts: ["(3, 2)", "(2, 3)", "(4, 1)", "(1, 4)"],
      ok: 0,
      fbEn: "Adding the two equations gives 2x = 6, so x = 3 and y = 2. Check: 3 + 2 = 5 and 3 − 2 = 1.",
      fbAr: "جمع المعادلتين بيدي 2x = 6، يعني x = 3 و y = 2. راجع: 3 + 2 = 5 و 3 − 2 = 1.",
      link: "lesson-10-7.html#step-4", lt: "10-7 حل النظام"
    },
    {
      en: "In the expansion of (1 + x)⁴, what is the coefficient of x²?",
      ar: "في فك (1 + x)⁴، إيه معامل x²؟",
      opts: ["4", "6", "10", "16"],
      ok: 1,
      fbEn: "(1 + x)⁴ = 1 + 4x + 6x² + 4x³ + x⁴, so the coefficient is 4C2 = 6.",
      fbAr: "(1 + x)⁴ = 1 + 4x + 6x² + 4x³ + x⁴، فالمعامل هو 4C2 = 6.",
      link: "lesson-10-3.html#step-3", lt: "10-3 (1 + x)ⁿ"
    }
  ];

  var steps = [{
    page: "ص 50",
    en: "Ten questions, covering the whole of Unit 10. Answer one, read the reason straight away, and go back to the lesson that explains it if you need to.",
    ar: "عشرة أسئلة على الوحدة 10 كلها. جاوب على سؤال، شوف السبب على طول، وارجع للدرس اللي بيشرحه لو محتاج.",
    html: '<ul class="recap">' +
      '<li><span class="k">10-1 · 10-2</span><span class="v">التباديل والتوافيق</span></li>' +
      '<li><span class="k">10-3</span><span class="v">نظرية ذات الحدين</span></li>' +
      '<li><span class="k">10-4</span><span class="v">المحددات</span></li>' +
      '<li><span class="k">10-5 · 10-6 · 10-7</span><span class="v">المصفوفات وحل الأنظمة</span></li>' +
    '</ul>',
    whyEn: "There is no timer and no mark that gets saved. The point is to find the one idea you cannot yet explain, while going back is still cheap.",
    whyAr: "مفيش مؤقّت ومفيش درجة بتتحفظ. الهدف إنك تلاقي الفكرة اللي لسه مش قادر تشرحها، وانت لسه تقدر ترجع.",
    hint: "لو مش متأكد، جاوب بأي حاجة وشوف السبب. الغلط هنا مش بيخصم حاجة.",
    view: 0
  }];

  QS.forEach(function(q, i){
    var opts = q.opts.map(function(t, j){
      return '<button class="opt" type="button" data-i="' + j + '" data-ok="' + (j === q.ok ? 1 : 0) + '">' +
             '<span class="k">' + LETTERS[j] + '</span><span>' + iso(t) + '</span></button>';
    }).join("");
    steps.push({
      page: "ص 50–52",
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
    page: "ص 52",
    en: "The end of the unit.",
    ar: "آخر الوحدة.",
    html: '<div id="scorebox"></div>',
    whyEn: "A score is only useful if it points at the next thing to do. Every wrong answer above links to the exact lesson that fixes it.",
    whyAr: "الدرجة مفيدة بس لو بتوريك الخطوة اللي بعدها. كل إجابة غلط فوق فيها لينك للدرس اللي بيصلّحها.",
    view: 0
  });

  return { id: "10-8", steps: steps, qs: QS, iso: iso };
})();
