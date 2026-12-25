/* Mathy — lesson 9-4: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
var T1 = '<div class="tables"><table class="sg">' +
  '<caption>قيم الدالة عند المرشحين الأربعة</caption>' +
  '<thead><tr><th>x</th><th dir="ltr">−3</th><th dir="ltr">−2</th><th dir="ltr">2</th><th dir="ltr">3</th></tr></thead>' +
  '<tbody><tr><th>f(x)</th><td>21</td><td><b>28</b></td><td>−4</td><td>3</td></tr></tbody></table></div>';

var T2 = '<div class="tables"><table class="sg">' +
  '<caption>قيم الدالة عند المرشحين التلاتة</caption>' +
  '<thead><tr><th>x</th><th dir="ltr">0</th><th dir="ltr">2</th><th dir="ltr">3</th></tr></thead>' +
  '<tbody><tr><th>f(x)</th><td><b>3</b></td><td>−1</td><td>0</td></tr></tbody></table></div>';

window.LESSONS["9-4"] = {
  id: "9-4",
  steps: [
    {
      page: "ص 13",
      en: "On a closed interval the question changes: not which point is the highest nearby, but which value is the highest on the whole interval. That value is the absolute maximum.",
      ar: "على فترة مغلقة السؤال بيتغيّر: مش أي نقطة أعلى من اللي حوالينها، لكن أي قيمة هي الأعلى على الفترة كلها. القيمة دي هي العظمى المطلقة.",
      math: "absolute maximum = the largest f(x) on [a, b]",
      whyEn: "On a closed interval the graph is a finished piece of curve with two ends, so there is a definite highest point and a definite lowest point.",
      whyAr: "على فترة مغلقة المنحنى قطعة مكتملة ليها طرفين، ففيه أعلى نقطة محددة وأوطى نقطة محددة.",
      hint: "«محلية» بتقارن بالجيران، و«مطلقة» بتقارن بكل الفترة. الفرق في نطاق المقارنة بس.",
      view: 0
    },
    {
      page: "ص 13",
      en: "The candidates are the critical points inside the interval and the two endpoints. Compute f at all of them, then compare the numbers.",
      ar: "المرشحين هم النقاط الحرجة اللي جوّه الفترة، وطرفي الفترة. احسب f عند كلهم، وبعدين قارن الأرقام.",
      type: "list",
      items: [
        { en: "Find f′(x) and the critical points.", ar: "هات f′(x) والنقاط الحرجة." },
        { en: "Keep only the critical points inside [a, b].", ar: "خد النقاط الحرجة اللي جوّه [a, b] بس." },
        { en: "Compute f(a), f(b) and f at each of those points.", ar: "احسب f(a) و f(b) و f عند كل نقطة منهم." },
        { en: "The largest is the absolute maximum, the smallest is the absolute minimum.", ar: "الأكبر هي العظمى المطلقة، والأصغر هي الصغرى المطلقة." }
      ],
      whyEn: "A critical point outside the interval is not part of the graph you were asked about, so it cannot win.",
      whyAr: "النقطة الحرجة اللي برّه الفترة مش جزء من المنحنى اللي اتسألت عنه، فمينفعش تكسب.",
      hint: "اتنين من الأربعة مرشحين مش نقط حرجة خالص — هما طرفي الفترة. متنساهمش.",
      view: 0
    },
    {
      page: "ص 13",
      en: "The endpoints are not a detail. On this interval the function only climbs, so its largest value is at the right end, where the derivative is not zero at all.",
      ar: "الطرفين مش تفصيلة. على الفترة دي الدالة بتطلع بس، فأكبر قيمة ليها عند الطرف اليمين، والمشتقة هناك مش بصفر خالص.",
      math: "f(x) = x² on [0, 2]<br>max = 4 at x = 2 &nbsp; (endpoint)",
      whyEn: "The rule that a maximum needs f′ = 0 holds inside an open interval. At an endpoint there is nothing to the right to turn towards, so the derivative has no say.",
      whyAr: "قاعدة إن العظمى محتاجة f′ = 0 بتنطبق جوّه الفترة المفتوحة. عند الطرف مفيش حاجة على الناحية التانية تلف ناحيتها، فالمشتقة مش ليها كلمة.",
      hint: "ارسم x² من 0 لـ 2: أعلى نقطة عند x = 2، والمشتقة هناك 4 مش صفر.",
      view: 1
    },
    {
      page: "ص 13",
      en: "Example 1. Find the absolute maximum and minimum of f(x) = x³ − 12x + 12 on [−3, 3]. Differentiate and solve.",
      ar: "مثال 1. هات القيمة العظمى والصغرى المطلقة للدالة f(x) = x³ − 12x + 12 على [−3, 3]. اشتق وحل.",
      math: "f′(x) = 3x² − 12 = 3(x − 2)(x + 2)<br>x = −2 , x = 2",
      whyEn: "Both values sit inside [−3, 3], so both are candidates. If one of them had been outside, it would have been dropped right here.",
      whyAr: "القيمتين جوّه [−3, 3]، فالاتنين مرشحين. لو واحدة منهم كانت برّه، كانت اتشالت من هنا على طول.",
      hint: "3x² − 12 = 0 يعني x² = 4. خد بالك من الحلين: موجب وسالب.",
      view: 2
    },
    {
      page: "ص 13",
      en: "Now compute the value of the function at the four candidates: the two critical points and the two endpoints.",
      ar: "دلوقتي احسب قيمة الدالة عند الأربعة مرشحين: النقطتين الحرجتين والطرفين.",
      math: "f(−3) = 21 &nbsp;&nbsp; f(−2) = 28<br>f(2) = −4 &nbsp;&nbsp; f(3) = 3",
      html: T1,
      whyEn: "The derivative is not used in this step at all. Once the candidates are chosen, everything is plain substitution into f.",
      whyAr: "المشتقة مش مستخدمة في الخطوة دي خالص. بعد ما المرشحين اتحددوا، كله تعويض عادي في f.",
      hint: "(−3)³ = −27 و (−2)³ = −8. خد بالك من الإشارات في الحد الأوسط −12x.",
      view: 3
    },
    {
      page: "ص 13",
      en: "Compare the four numbers: 28 is the largest and −4 is the smallest. So the absolute maximum is 28 at x = −2, and the absolute minimum is −4 at x = 2.",
      ar: "قارن الأربع أرقام: 28 أكبرهم و−4 أصغرهم. إذن العظمى المطلقة 28 عند x = −2، والصغرى المطلقة −4 عند x = 2.",
      math: "absolute maximum 28 at x = −2<br>absolute minimum −4 at x = 2",
      whyEn: "Notice that 21, the value at the left endpoint, is bigger than the value at the right endpoint 3, and both are smaller than 28. The comparison has to be made, not assumed.",
      whyAr: "لاحظ إن 21، قيمة الطرف الشمال، أكبر من قيمة الطرف اليمين 3، والاتنين أصغر من 28. المقارنة لازم تتعمل، مش تتفرض.",
      hint: "اكتب الأربعة أرقام على خط واحد من الأصغر للأكبر، وساعتها الإجابة بتبان.",
      view: 4
    },
    {
      page: "ص 14",
      en: "Example 2. Find the absolute extrema of f(x) = x² − 4x + 3 on [0, 3]. One critical point this time, plus the two ends.",
      ar: "مثال 2. هات القيم المطلقة للدالة f(x) = x² − 4x + 3 على [0, 3]. نقطة حرجة واحدة المرة دي، مع الطرفين.",
      math: "f′(x) = 2x − 4 = 0 &nbsp;⇒&nbsp; x = 2",
      whyEn: "x = 2 is inside [0, 3], so it stays. A parabola opens upward, so this critical point will be the bottom, but the answer still comes from comparing all three values.",
      whyAr: "x = 2 جوّه [0, 3]، فبتفضل. القطع المكافئ بيفتح لفوق، فالنقطة دي هتكون القاع، بس الإجابة لسه بتيجي من مقارنة التلات قيم.",
      hint: "اشتق، ساوي بصفر، وشوف الحل جوّه الفترة ولا لأ.",
      view: 5
    },
    {
      page: "ص 14",
      en: "Compare f(0) = 3, f(2) = −1 and f(3) = 0. The absolute maximum is 3 and it sits at the left endpoint, not at the critical point.",
      ar: "قارن f(0) = 3 و f(2) = −1 و f(3) = 0. العظمى المطلقة 3 ومكانها عند الطرف الشمال، مش عند النقطة الحرجة.",
      math: "absolute maximum 3 at x = 0<br>absolute minimum −1 at x = 2",
      html: T2,
      whyEn: "The critical point gave the minimum here and the endpoint gave the maximum. Which one wins is different in every question, and that is why you always compare.",
      whyAr: "النقطة الحرجة دّت الصغرى هنا، والطرف دّى العظمى. مين اللي بيكسب بيختلف من سؤال لسؤال، وعشان كده بتقارن دايمًا.",
      hint: "لو افترضت إن العظمى عند النقطة الحرجة، هتغلط في المثال ده. الطرف كسب.",
      view: 6
    },
    {
      page: "ص 13–14",
      en: "The lesson in one card.",
      ar: "الدرس في كارت واحد.",
      html: '<ul class="recap">' +
        '<li><span class="k">المرشحين</span><span class="v">النقاط الحرجة جوّه + الطرفين</span></li>' +
        '<li><span class="k">اللي برّه الفترة</span><span class="v">بيتشال</span></li>' +
        '<li><span class="k">المقارنة</span><span class="v">قيم f مش إشارات f′</span></li>' +
        '<li><span class="k">العظمى المطلقة</span><span class="v">أكبر قيمة</span></li>' +
        '<li><span class="k">الصغرى المطلقة</span><span class="v">أصغر قيمة</span></li>' +
      '</ul>',
      whyEn: "If you can list the candidates before touching the calculator, the arithmetic cannot mislead you afterwards.",
      whyAr: "لو قدرت تكتب المرشحين قبل ما تلمس الآلة، الحساب مش هيقدر يضلّلك بعدها.",
      hint: "ارجع للخطوة 2 لو نسيت الخطوات الأربعة.",
      view: 6
    }
  ]
};
