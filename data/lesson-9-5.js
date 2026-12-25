/* Mathy — lesson 9-5: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
var T1 = '<div class="tables"><table class="sg">' +
  '<caption>إشارة f″ وفترات التقعر</caption>' +
  '<thead><tr><th></th><th dir="ltr">]−∞, −1[</th><th dir="ltr">]−1, ∞[</th></tr></thead>' +
  '<tbody><tr><th>f″(x)</th><td>−</td><td>+</td></tr>' +
  '<tr><th>f(x)</th><td>مقعر لأعلى</td><td>مقعر لأسفل</td></tr></tbody></table></div>';

var T2 = '<div class="tables"><table class="sg">' +
  '<caption>إشارة f″ للدالة 6/(x² + 3)</caption>' +
  '<thead><tr><th></th><th dir="ltr">]−∞, −1[</th><th dir="ltr">]−1, 1[</th><th dir="ltr">]1, ∞[</th></tr></thead>' +
  '<tbody><tr><th>f″(x)</th><td>+</td><td>−</td><td>+</td></tr>' +
  '<tr><th>f(x)</th><td>لأسفل</td><td>لأعلى</td><td>لأسفل</td></tr></tbody></table></div>';

window.LESSONS["9-5"] = {
  id: "9-5",
  steps: [
    {
      page: "ص 15",
      en: "The first derivative says whether the curve goes up or down. The second derivative says how it bends: whether it holds water or spills it.",
      ar: "المشتقة الأولى بتقول المنحنى بيطلع ولا ينزل. والمشتقة التانية بتقول بيتقوّس إزاي: يشيل ميه ولا يكبّها.",
      math: "f″(x) > 0 &nbsp;→&nbsp; convex downward (∪)<br>f″(x) < 0 &nbsp;→&nbsp; convex upward (∩)",
      whyEn: "The second derivative is the rate at which the slope changes. If the slope keeps increasing, the curve turns upwards like the inside of a cup.",
      whyAr: "المشتقة التانية هي سرعة تغيّر الميل. لو الميل بيكبر باستمرار، المنحنى بيتلف لفوق زي جوّه الكوباية.",
      hint: "شكل الكوباية ∪ معناه f″ > 0، وشكل الطاقية ∩ معناه f″ < 0. اربط الشكل بالإشارة.",
      view: 0
    },
    {
      page: "ص 15",
      en: "So the intervals of convexity come from the sign of f″ exactly as the intervals of increase and decrease came from the sign of f′. Differentiate twice, then study the sign.",
      ar: "ففترات التقعر بتيجي من إشارة f″ بالظبط زي ما فترات التزايد والتناقص جت من إشارة f′. اشتق مرتين، وبعدين ادرس الإشارة.",
      type: "list",
      items: [
        { en: "Differentiate twice to get f″(x).", ar: "اشتق مرتين عشان تجيب f″(x)." },
        { en: "Solve f″(x) = 0 and note where f″ is undefined.", ar: "حل f″(x) = 0 وسجّل اللي f″ مش موجودة عنده." },
        { en: "Test the sign of f″ in each interval.", ar: "اختبر إشارة f″ في كل فترة." },
        { en: "Translate the sign into convex upward or convex downward.", ar: "ترجم الإشارة لتقعر لأعلى أو لأسفل." }
      ],
      whyEn: "The second derivative is a function in its own right, so it gets exactly the same treatment the first derivative got.",
      whyAr: "المشتقة التانية دالة في حد ذاتها، فبتاخد نفس المعاملة اللي المشتقة الأولى خدتها.",
      hint: "نفس جدول الإشارة بتاع درس 9-3، بس المرة دي على f″ بدل f′.",
      view: 0
    },
    {
      page: "ص 15",
      en: "Example 1. Find the intervals on which the curve of f(x) = x³ + 3x² − 9x + 2 is convex upward or convex downward.",
      ar: "مثال 1. هات الفترات اللي المنحنى عندها مقعر لأعلى أو لأسفل للدالة f(x) = x³ + 3x² − 9x + 2.",
      math: "f′(x) = 3x² + 6x − 9<br>f″(x) = 6x + 6",
      whyEn: "The first derivative is only a stepping stone here. The question is about bending, so the answer lives in the second derivative.",
      whyAr: "المشتقة الأولى مجرد درجة سلم هنا. السؤال عن التقوّس، فالإجابة ساكنة في المشتقة التانية.",
      hint: "اشتق مرتين: مرة تجيب f′، ومرة تانية تجيب f″. متقفش عند الأولى.",
      view: 1
    },
    {
      page: "ص 15",
      en: "f″(x) = 0 gives x = −1. To the left of −1 the second derivative is negative, and to the right it is positive.",
      ar: "f″(x) = 0 بيدي x = −1. على شمال −1 المشتقة التانية سالبة، وعلى يمينها موجبة.",
      math: "f″(−2) = −6 (−) &nbsp;&nbsp; f″(0) = 6 (+)",
      whyEn: "One test value on each side is enough, because 6x + 6 is a straight line and a straight line changes sign only where it crosses zero.",
      whyAr: "قيمة اختبار واحدة على كل جنب كفاية، لأن 6x + 6 خط مستقيم، والخط المستقيم بيتغيّر إشارته بس عند الصفر.",
      hint: "جرّب −2 و 0. عوّض في f″ مش في f.",
      view: 2
    },
    {
      page: "ص 15",
      en: "So the curve is convex upward on ]−∞, −1[ and convex downward on ]−1, ∞[. At x = −1 the bending changes direction.",
      ar: "إذن المنحنى مقعر لأعلى على ]−∞, −1[ ومقعر لأسفل على ]−1, ∞[. وعند x = −1 التقوّس بيغيّر اتجاهه.",
      html: T1,
      whyEn: "Convex upward is the ∩ shape, where the slope is decreasing. That matches the negative sign on the left of the table.",
      whyAr: "المقعر لأعلى هو شكل ∩، والميل فيه بيقل. وده متوافق مع الإشارة السالبة على شمال الجدول.",
      hint: "الإشارة السالبة = ∩ = مقعر لأعلى. الموجبة = ∪ = مقعر لأسفل.",
      view: 3
    },
    {
      page: "ص 15",
      en: "Example 2. Do the same for f(x) = 6/(x² + 3). The second derivative here is a fraction, and it has two zeros.",
      ar: "مثال 2. اعمل نفس الحاجة للدالة f(x) = 6/(x² + 3). المشتقة التانية هنا كسر، وليها صفرين.",
      math: "f″(x) = 36(x² − 1) / (x² + 3)³",
      whyEn: "The denominator (x² + 3)³ is always positive, so it never changes the sign. The whole sign comes from the top, and the top is zero at x = ±1.",
      whyAr: "المقام (x² + 3)³ دايمًا موجب، فمش بيغيّر الإشارة أبدًا. الإشارة كلها جاية من البسط، والبسط بصفر عند x = ±1.",
      hint: "المقام موجب دايمًا، فمتشغّلش بالك بيه. بص على إشارة (x² − 1) بس.",
      view: 4
    },
    {
      page: "ص 16",
      en: "The sign is positive outside [−1, 1] and negative inside it, so the curve is convex downward on ]−∞, −1[ and ]1, ∞[, and convex upward on ]−1, 1[.",
      ar: "الإشارة موجبة برّه [−1, 1] وسالبة جوّاها، فالمنحنى مقعر لأسفل على ]−∞, −1[ و ]1, ∞[، ومقعر لأعلى على ]−1, 1[.",
      html: T2,
      whyEn: "Two changes of sign mean two changes of bending, so this curve has two places where its shape switches.",
      whyAr: "تغييرين في الإشارة معناهم تغييرين في التقوّس، فالمنحنى ده عنده مكانين بيتقلب شكلهم فيه.",
      hint: "المنحنى ده زي جرس: بيبدأ مقعر لأسفل، وبيتقوّس لفوق في النص، ويرجع لأسفل.",
      view: 5
    },
    {
      page: "ص 16",
      en: "An inflection point is a point on the curve where the bending changes from upward to downward or the other way round, and where the curve has a tangent.",
      ar: "نقطة الانعطاف هي نقطة على المنحنى التقوّس بيتغيّر عندها من لأعلى للأسفل أو العكس، ويكون للمنحنى مماس عندها.",
      math: "concavity changes at c &nbsp;+&nbsp; tangent exists at c",
      whyEn: "Both conditions are needed. A change of bending without a tangent is a corner, and a tangent without a change of bending is just a flat spot.",
      whyAr: "الشرطين مطلوبين. تغيّر تقوّس من غير مماس يبقى كسر، ومماس من غير تغيّر تقوّس يبقى مجرد تسطّح.",
      hint: "نقطة الانعطاف مش لازم تكون قمة ولا قاع — ممكن المنحنى يفضل طالع وهو بيتقلب من ∩ لـ ∪.",
      view: 6
    },
    {
      page: "ص 16",
      en: "Example 3. Find the inflection points of f(x) = x⁴ + x³ − 3x² + 1.",
      ar: "مثال 3. هات نقاط الانعطاف للدالة f(x) = x⁴ + x³ − 3x² + 1.",
      math: "f″(x) = 12x² + 6x − 6 = 6(2x − 1)(x + 1)",
      whyEn: "The second derivative is a quadratic here, so it can have two zeros, and two zeros mean two candidate inflection points.",
      whyAr: "المشتقة التانية هنا من الدرجة التانية، فينفع يكون ليها صفرين، والصفرين معناهم نقطتي انعطاف مرشحتين.",
      hint: "خد 6 عامل مشترك، وحلّل 2x² + x − 1. رقمين حاصل ضربهم −2 ومجموعهم 1.",
      view: 7
    },
    {
      page: "ص 16",
      en: "The zeros are x = 1/2 and x = −1, and the sign of f″ changes at both, so both are inflection points. Their y values come from the original function.",
      ar: "الأصفار هي x = 1/2 و x = −1، وإشارة f″ بتتغيّر عند الاتنين، فالاتنين نقاط انعطاف. وقيم y بتطلع من الدالة الأصلية.",
      math: "(1/2, 7/16) , (−1, −2)",
      whyEn: "A zero of f″ is only a candidate. Here the sign really does change at each one, which is what turns a candidate into an inflection point.",
      whyAr: "صفر المشتقة التانية مرشح بس. هنا الإشارة فعلًا بتتغيّر عند كل واحد، وده اللي بيحوّل المرشح لنقطة انعطاف.",
      hint: "عوّض في f: (1/2)⁴ = 1/16، و (−1)⁴ = 1.",
      view: 8
    },
    {
      page: "ص 15–17",
      en: "The lesson in one card.",
      ar: "الدرس في كارت واحد.",
      html: '<ul class="recap">' +
        '<li><span class="k">f″ &gt; 0</span><span class="v">مقعر لأسفل ∪</span></li>' +
        '<li><span class="k">f″ &lt; 0</span><span class="v">مقعر لأعلى ∩</span></li>' +
        '<li><span class="k">f″ = 0</span><span class="v">مرشح لنقطة انعطاف</span></li>' +
        '<li><span class="k">نقطة انعطاف</span><span class="v">تغيّر تقوّس + مماس</span></li>' +
        '<li><span class="k">f″ مش موجودة</span><span class="v">راجع النقطة برضه</span></li>' +
      '</ul>',
      whyEn: "When you sketch a curve in the next lesson, this is the card you will use to decide which way each piece bends.",
      whyAr: "لما ترسم منحنى في الدرس اللي بعده، ده الكارت اللي هتستخدمه عشان تقرر كل جزء بيتقوّس ناحية فين.",
      hint: "لو نسيت الاتجاه، ارسم كوباية ∪: دي f″ موجبة.",
      view: 8
    }
  ]
};
