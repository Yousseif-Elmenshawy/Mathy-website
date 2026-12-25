/* Mathy — lesson 9-3: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
var TBL1 = '<div class="tables"><table class="sg">' +
  '<caption>إشارة المشتقة حوالين النقطتين</caption>' +
  '<thead><tr><th></th><th dir="ltr">]−∞, −3[</th><th dir="ltr">]−3, 1[</th><th dir="ltr">]1, ∞[</th></tr></thead>' +
  '<tbody><tr><th>f′(x)</th><td>+</td><td>−</td><td>+</td></tr>' +
  '<tr><th>f(x)</th><td>↑</td><td>↓</td><td>↑</td></tr></tbody></table></div>';

var TBL2 = '<div class="tables"><table class="sg">' +
  '<caption>إشارة المشتقة حوالين 0 و 1</caption>' +
  '<thead><tr><th></th><th dir="ltr">]−∞, 0[</th><th dir="ltr">]0, 1[</th><th dir="ltr">]1, ∞[</th></tr></thead>' +
  '<tbody><tr><th>f′(x)</th><td>+</td><td>−</td><td>+</td></tr>' +
  '<tr><th>f(x)</th><td>↑</td><td>↓</td><td>↑</td></tr></tbody></table></div>';

window.LESSONS["9-3"] = {
  id: "9-3",
  steps: [
    {
      page: "ص 9",
      en: "A function has a local maximum at x = c when its value there is the largest in some open interval around c. It has a local minimum when its value there is the smallest in some open interval around c.",
      ar: "الدالة ليها قيمة عظمى محلية عند x = c لما تكون قيمتها هناك أكبر قيمة في فترة مفتوحة حوالين c. وليها قيمة صغرى محلية لما تكون قيمتها هناك أصغر قيمة في فترة مفتوحة حوالين c.",
      math: "f(x) ≤ f(c) &nbsp;→&nbsp; local maximum<br>f(x) ≥ f(c) &nbsp;→&nbsp; local minimum",
      whyEn: "The word local matters: the comparison is only with the points nearby, not with the whole graph. A hill in a valley is still a local maximum.",
      whyAr: "كلمة «محلية» مهمة: المقارنة بس مع النقط اللي حوالينها، مش مع المنحنى كله. تلة جوّه وادي تفضل قيمة عظمى محلية.",
      hint: "لو الكلام عن «محلية» يبقى بنقارن بالجيران بس. ولو «مطلقة» يبقى بنقارن بكل المنحنى — وده درس 9-4.",
      view: 0
    },
    {
      page: "ص 9",
      en: "Where the function turns, the tangent is horizontal, so the derivative is zero. That is why the search for maxima and minima starts from the critical points of the last lesson.",
      ar: "المكان اللي الدالة بتلف فيه، المماس أفقي، فالمشتقة بصفر. عشان كده البحث عن العظمى والصغرى بيبدأ من النقاط الحرجة بتاعة الدرس اللي فات.",
      math: "local extremum at c<br>⇒ f′(c) = 0 or f′(c) undefined",
      whyEn: "The implication runs one way only. Every extremum is a critical point, but a critical point can be neither, so the critical points are candidates and not answers.",
      whyAr: "الاستنتاج في اتجاه واحد بس. كل قيمة عظمى أو صغرى هي نقطة حرجة، بس النقطة الحرجة ممكن متكونش لا دي ولا دي، فالنقاط الحرجة مرشحين مش إجابات.",
      hint: "يعني هتجيب النقاط الحرجة الأول، وبعدين تختبر كل واحدة: دي قمة ولا قاع ولا ولا؟",
      view: 0
    },
    {
      page: "ص 9",
      en: "The test looks at the sign of the derivative on both sides of the critical point. If it changes from positive to negative, the function was climbing and then started to fall: that is a local maximum.",
      ar: "الاختبار بيبص على إشارة المشتقة على جنبي النقطة الحرجة. لو اتغيّرت من موجب لسالب، يبقى الدالة كانت بتطلع وبعدين بدأت تنزل: دي قيمة عظمى محلية.",
      math: "+ &nbsp;→&nbsp; − &nbsp;&nbsp; local maximum<br>− &nbsp;→&nbsp; + &nbsp;&nbsp; local minimum",
      whyEn: "A positive derivative means the function is going up. If it turns negative just after c, then c is the last point of the climb, so it is the top.",
      whyAr: "المشتقة الموجبة معناها الدالة بتطلع. لو بقت سالبة بعد c على طول، يبقى c آخر نقطة في الطلوع، فهي القمة.",
      hint: "الترتيب مهم: موجب بعده سالب = قمة. سالب بعده موجب = قاع. متعكسهمش.",
      view: 1
    },
    {
      page: "ص 9",
      en: "If the sign does not change at all, the curve only flattens for a moment and keeps going the same way. Such a point is a critical point but not a maximum or a minimum.",
      ar: "لو الإشارة ما اتغيّرتش خالص، المنحنى بيتسطّح لحظة وبيكمّل في نفس الاتجاه. النقطة دي حرجة بس مش عظمى ولا صغرى.",
      whyEn: "The change of direction is what creates the top or the bottom. Without it there is nothing to be a top of.",
      whyAr: "تغيير الاتجاه هو اللي بيعمل القمة أو القاع. من غيره مفيش حاجة تبقى قمة أصلاً.",
      hint: "زي x³ عند الصفر: المشتقة بصفر، بس موجبة قبل وموجبة بعد، فمفيش قمة ولا قاع.",
      view: 1
    },
    {
      page: "ص 10",
      en: "So the work is: find the critical points, then take one test value from each interval between them, and write the sign of the derivative in a table.",
      ar: "فالشغل هو: هات النقاط الحرجة، وبعدين خد قيمة اختبار من كل فترة بينهم، واكتب إشارة المشتقة في جدول.",
      type: "list",
      items: [
        { en: "Differentiate and solve f′(x) = 0.", ar: "اشتق وحل f′(x) = 0." },
        { en: "Add the values where f′(x) is undefined.", ar: "ضيف القيم اللي f′(x) مش موجودة عندها." },
        { en: "Order them and take a test value between each two.", ar: "رتّبهم وخد قيمة اختبار بين كل اتنين." },
        { en: "Write the sign, then read the change at each point.", ar: "اكتب الإشارة، وبعدين اقرا التغيّر عند كل نقطة." }
      ],
      whyEn: "One test value is enough per interval because the derivative of a polynomial cannot change sign without passing through zero, and the zeros are already the points you found.",
      whyAr: "قيمة اختبار واحدة كفاية في كل فترة، لأن مشتقة كثيرة الحدود ما بتتغيّرش إشارتها إلا وهي بتعدّي على الصفر، والأصفار دي هي نفسها النقط اللي جبتها.",
      hint: "اختار أرقام سهلة للاختبار: −4 و 0 و 2 مثلًا. المهم الرقم يبقى جوّه الفترة.",
      view: 2
    },
    {
      page: "ص 10",
      en: "Example 1. Find the local maximum and minimum values of f(x) = x³ + 3x² − 9x − 7. Start with the critical points.",
      ar: "مثال 1. هات القيم العظمى والصغرى المحلية للدالة f(x) = x³ + 3x² − 9x − 7. ابدأ بالنقاط الحرجة.",
      math: "f′(x) = 3x² + 6x − 9 = 3(x + 3)(x − 1)",
      whyEn: "The function is a polynomial, so it is differentiable everywhere and the only critical points come from the derivative being zero.",
      whyAr: "الدالة كثيرة حدود، فهي قابلة للاشتقاق في كل مكان، والنقاط الحرجة بتيجي بس من إن المشتقة تساوي صفر.",
      hint: "خد 3 عامل مشترك، وبعدين دوّر على رقمين حاصل ضربهم −3 ومجموعهم 2.",
      view: 3
    },
    {
      page: "ص 10",
      en: "The critical values are x = −3 and x = 1. Substitute each into the original function to get the two points.",
      ar: "القيم الحرجة هي x = −3 و x = 1. عوّض كل واحدة في الدالة الأصلية عشان تجيب النقطتين.",
      math: "f(−3) = 20 &nbsp;&nbsp;&nbsp; f(1) = −12<br>(−3, 20) , (1, −12)",
      whyEn: "The sign test tells you which kind of point it is, but the value of the maximum or minimum is the y you get here.",
      whyAr: "اختبار الإشارة بيقولك نوع النقطة، لكن قيمة العظمى أو الصغرى هي الـ y اللي بتطلع من هنا.",
      hint: "عوّض في f مش في f′. (−3)³ = −27، و (−3)² = 9.",
      view: 4
    },
    {
      page: "ص 10",
      en: "Now test the sign in the three intervals. Take −4, 0 and 2, one from each interval, and substitute them into the derivative only.",
      ar: "دلوقتي اختبر الإشارة في التلات فترات. خد −4 و 0 و 2، واحد من كل فترة، وعوّضهم في المشتقة بس.",
      math: "f′(−4) = 15 (+)<br>f′(0) = −9 (−)<br>f′(2) = 15 (+)",
      whyEn: "The size of these numbers does not matter, only their sign. The derivative is used here as a question: is the function going up or down in this interval?",
      whyAr: "حجم الأرقام دي مش مهم، المهم إشارتها. المشتقة هنا بتتستخدم كسؤال: الدالة بتطلع ولا بتنزل في الفترة دي؟",
      hint: "لو عوّضت في f بدل f′ هتعرف الارتفاع مش الاتجاه. الاختبار في المشتقة.",
      view: 5
    },
    {
      page: "ص 10",
      en: "Put the three signs in a table under the intervals. The arrows underneath say what the function does: up where the derivative is positive, down where it is negative.",
      ar: "حط التلات إشارات في جدول تحت الفترات. الأسهم اللي تحتها بتقول الدالة بتعمل إيه: بتطلع لما المشتقة موجبة، وبتنزل لما سالبة.",
      html: TBL1,
      whyEn: "The table is the whole argument in one picture: the sign row is the cause and the arrow row is the effect, and the two critical points are where the arrows change.",
      whyAr: "الجدول هو الحجة كلها في صورة واحدة: صف الإشارة هو السبب وصف السهم هو النتيجة، والنقطتين الحرجتين هما مكان تغيّر الأسهم.",
      hint: "لو الإشارة + يبقى السهم لفوق ↑، ولو − يبقى لتحت ↓.",
      view: 6
    },
    {
      page: "ص 10",
      en: "At x = −3 the sign goes from + to −, so the function reaches a local maximum there, and its value is 20. At x = 1 the sign goes from − to +, so there is a local minimum, and its value is −12.",
      ar: "عند x = −3 الإشارة بتتغيّر من + لـ −، فالدالة بتوصل لقيمة عظمى محلية هناك، وقيمتها 20. وعند x = 1 الإشارة من − لـ +، ففيه قيمة صغرى محلية، وقيمتها −12.",
      math: "local maximum 20 at x = −3<br>local minimum −12 at x = 1",
      whyEn: "Read the table left to right: the arrows go up, then down, then up again. A peak sits between up and down, and a valley between down and up.",
      whyAr: "اقرا الجدول من اليمين للشمال: الأسهم بتطلع، وبعدين تنزل، وبعدين تطلع تاني. القمة بين طلوع ونزول، والقاع بين نزول وطلوع.",
      hint: "لو لخبطت، اسأل نفسك: قبل النقطة الدالة كانت بتطلع ولا بتنزل؟ وبعدها؟",
      view: 7
    },
    {
      page: "ص 11",
      en: "Example 2. Find the local maximum and minimum of f(x) = x^(2/3)(2x − 5). Here the derivative has x in a denominator, so undefined values enter the picture.",
      ar: "مثال 2. هات القيم العظمى والصغرى المحلية للدالة f(x) = x^(2/3)(2x − 5). هنا المشتقة فيها x في المقام، فالقيم اللي المشتقة مش موجودة عندها بتدخل الحساب.",
      math: "f′(x) = 10(x − 1) / (3 ∛x)",
      whyEn: "The denominator comes from differentiating x^(2/3). It is zero at x = 0, and that is exactly where the curve has a vertical tangent instead of a slope.",
      whyAr: "المقام جه من اشتقاق x^(2/3). بيبقى صفر عند x = 0، وده بالظبط المكان اللي المنحنى عنده مماس رأسي بدل ميل.",
      hint: "اقرا المقام: 3∛x = 0 عند x = 0 بس. وده مرشح تالت غير اللي طلع من البسط.",
      view: 8
    },
    {
      page: "ص 11",
      en: "The numerator gives x = 1, and the denominator gives x = 0. Test a value in each of the three intervals, and note that x = 0 is a critical point even though the derivative never equals zero there.",
      ar: "البسط بيدي x = 1، والمقام بيدي x = 0. اختبر قيمة في كل فترة من التلاتة، وخد بالك إن x = 0 نقطة حرجة رغم إن المشتقة مش بصفر عندها.",
      math: "x < 0 : f′ > 0 &nbsp;&nbsp; 0 < x < 1 : f′ < 0 &nbsp;&nbsp; x > 1 : f′ > 0",
      html: TBL2,
      whyEn: "The test still works at a point where the derivative does not exist, because the sign on each side is all the test needs.",
      whyAr: "الاختبار لسه شغال عند نقطة المشتقة مش موجودة فيها، لأن كل اللي الاختبار محتاجه هو الإشارة على كل جنب.",
      hint: "جرّب −1 و 0.5 و 2. متنساش إن ∛(−1) = −1 بالسالب، وده بيقلب إشارة الكسر.",
      view: 9
    },
    {
      page: "ص 11",
      en: "At x = 0 the sign goes from + to −, so the point (0, 0) is a local maximum. At x = 1 it goes from − to +, so (1, −3) is a local minimum.",
      ar: "عند x = 0 الإشارة من + لـ −، فالنقطة (0, 0) قيمة عظمى محلية. وعند x = 1 الإشارة من − لـ +، فالنقطة (1, −3) قيمة صغرى محلية.",
      math: "local maximum (0, 0)<br>local minimum (1, −3)",
      whyEn: "A maximum that sits at zero is still a maximum. Compare it with its neighbours only: just to the right the function is below zero.",
      whyAr: "القيمة العظمى اللي قيمتها صفر هي برضه عظمى. قارنها بجيرانها بس: على اليمين بشوية الدالة تحت الصفر.",
      hint: "عوّض في f الأصلية: f(0) = 0 و f(1) = −3.",
      view: 10
    },
    {
      page: "ص 9–11",
      en: "The whole lesson in one card: critical points first, then the sign of the derivative, then read the change.",
      ar: "الدرس كله في كارت واحد: النقاط الحرجة الأول، وبعدين إشارة المشتقة، وبعدين اقرا التغيّر.",
      html: '<ul class="recap">' +
        '<li><span class="k"><bdi>+</bdi> ثم <bdi>−</bdi></span><span class="v">قيمة عظمى محلية</span></li>' +
        '<li><span class="k"><bdi>−</bdi> ثم <bdi>+</bdi></span><span class="v">قيمة صغرى محلية</span></li>' +
        '<li><span class="k"><bdi>+</bdi> ثم <bdi>+</bdi> أو <bdi>−</bdi> ثم <bdi>−</bdi></span><span class="v">مش عظمى ولا صغرى</span></li>' +
        '<li><span class="k">f′ مش موجودة</span><span class="v">نقطة حرجة برضه</span></li>' +
        '<li><span class="k">القيمة</span><span class="v">f(c) مش f′(c)</span></li>' +
      '</ul>',
      whyEn: "If you can read the sign row aloud and say what the curve does between the points, you can answer any question of this kind.",
      whyAr: "لو تقدر تقرا صف الإشارة بصوت عالي وتقول المنحنى بيعمل إيه بين النقط، يبقى تقدر تحل أي سؤال من النوع ده.",
      hint: "ارجع للجدول في الخطوة 9 و 12 لو نسيت الترتيب.",
      view: 10
    }
  ]
};
