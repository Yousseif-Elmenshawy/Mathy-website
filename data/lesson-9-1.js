/* Mathy — lesson 9-1: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["9-1"] = {
  id: "9-1",
  steps: [
    {
      page: "ص 3",
      en: "A function can be differentiated more than once. Each new derivative is the derivative of the one before it, and the notation carries the count.",
      ar: "الدالة ينفع تشتقها أكتر من مرة. كل مشتقة جديدة هي مشتقة اللي قبلها، والرمز بيحمل عدد المرات.",
      math: "y′ = dy/dx = f′(x)<br>y″ = d²y/dx² = f″(x)<br>y‴ = d³y/dx³",
      whyEn: "The derivative is a function itself, so it can be differentiated again. The second derivative measures how the slope itself is changing.",
      whyAr: "المشتقة نفسها دالة، فينفع تشتقها تاني. المشتقة التانية بتقيس معدّل تغيّر الميل نفسه، مش تغيّر الدالة.",
      hint: "الرقم اللي فوق في الرمز هو عدد مرات الاشتقاق، واللي تحت هو المتغيّر اللي بتشتق بالنسبة له. y″ يعني اشتقيت مرتين.",
      view: 0
    },
    {
      page: "ص 3",
      en: "The derivative of a constant is zero, because a constant never changes.",
      ar: "مشتقة أي ثابت بصفر، لأن الثابت ما بيتغيّرش.",
      math: "d/dx (c) = 0",
      whyEn: "Its graph is a horizontal line, and a horizontal line has slope 0 at every point. The derivative is that slope.",
      whyAr: "الرسم بتاعه خط أفقي، والخط الأفقي ميله صفر في كل نقطة. والمشتقة هي الميل.",
      hint: "لو الدالة رقم لوحده زي 7 أو −3، مشتقتها صفر. متخلطش بينها وبين xⁿ اللي فيها متغيّر.",
      view: 1
    },
    {
      page: "ص 3",
      en: "For a power of x, bring the exponent down as a multiplier and reduce the exponent by one.",
      ar: "لأي قوة لـ x، نزّل الأس برّه مضروب، وقلّل الأس واحد.",
      math: "d/dx (xⁿ) = n xⁿ⁻¹",
      whyEn: "A higher power starts flat and then climbs faster, so its slope has to grow too. That is what the dropped exponent does: it sets how fast the slope grows.",
      whyAr: "القوة الكبيرة بتبدأ مسطّحة وبعدين تطلع بسرعة، فالميل لازم يكبر معاها. والأس اللي بينزل هو اللي بيحدّد سرعة كبر الميل.",
      hint: "الأس بينزل مضروب، وبعدين يقلّ واحد. يعني x⁵ تبقى 5x⁴، والـ 5 بتفضل مضروبة.",
      view: 2
    },
    {
      page: "ص 3",
      en: "A sum or a difference is differentiated term by term, and each term keeps its own sign.",
      ar: "المجموع أو الفرق بيتشتق حد حد، وكل حد بياخد إشارته معاه.",
      math: "d/dx (f(x) ± g(x)) = f′(x) ± g′(x)",
      whyEn: "The slope of a sum is the sum of the slopes: where one term adds height, the other adds to the slope by the same amount.",
      whyAr: "ميل المجموع هو مجموع الميول: اللي حد بيضيفه في الارتفاع، التاني بيضيفه في الميل بنفس المقدار.",
      hint: "اشتق كل حد لوحده، وسيب علامة + أو − بينهم زي ما هي. الحد الثابت مشتقته صفر فبيختفي.",
      view: 3
    },
    {
      page: "ص 3",
      en: "For a product, differentiate the first factor and keep the second, then keep the first and differentiate the second, and add the two results.",
      ar: "في الضرب: اشتق الأول وسيب التاني، وبعدين سيب الأول واشتق التاني، واجمع الناتجين.",
      math: "d/dx (f(x)·g(x)) = f′(x)·g(x) + f(x)·g′(x)",
      whyEn: "Both factors change at the same time, so the change in the product has two parts: one from each factor moving while the other stands still.",
      whyAr: "الاتنين بيتغيّروا في نفس اللحظة، فتغيّر الحاصل ليه جزئين: جزء من حركة الأول والتاني ثابت، وجزء من العكس.",
      hint: "أشهر غلطة إنك تضرب المشتقتين في بعض. القاعدة بتقول: (الأول′ × التاني) + (الأول × التاني′).",
      view: 4
    },
    {
      page: "ص 3",
      en: "For a quotient, the bottom times the derivative of the top, minus the top times the derivative of the bottom, all over the bottom squared.",
      ar: "في القسمة: المقام × مشتقة البسط، ناقص البسط × مشتقة المقام، والكل على المقام تربيع.",
      math: "d/dx (f/g) =<br>[ g·f′ − f·g′ ] / g²",
      whyEn: "The order matters: swapping the two products flips the sign. Squaring the bottom is what keeps the slope the right size when the denominator changes.",
      whyAr: "الترتيب مهم: لو بدّلت الضربين بتتقلب الإشارة. وتربيع المقام هو اللي بيخلّي الميل بمقاسه الصح لما المقام يتغيّر.",
      hint: "ابدأ بالمقام دايمًا: (المقام × مشتقة البسط) ناقص (البسط × مشتقة المقام)، وتحتها المقام تربيع.",
      view: 5
    },
    {
      page: "ص 3",
      en: "When one function sits inside another, differentiate the outside first and multiply by the derivative of the inside.",
      ar: "لما دالة تكون جوّه دالة، اشتق اللي برّه الأول، واضرب في مشتقة اللي جوّه.",
      math: "h(x) = f(g(x)) &nbsp;⇒&nbsp; h′(x) = f′(g(x))·g′(x)",
      whyEn: "x is being changed twice over: the inside function changes first, then the outside changes at its own rate. Two rates that happen one after the other multiply.",
      whyAr: "الـ x بتتغيّر مرتين: الدالة الداخلية بتتغيّر الأول، وبعدين الخارجية بتتغيّر بمعدّلها. معدّلين ورا بعض بيتضربوا.",
      hint: "خد اللي جوّه كأنه حرف واحد u، اشتق برّه بالنسبة ليه، وبعدين اضرب في مشتقة u بالنسبة لـ x.",
      view: 6
    },
    {
      page: "ص 3",
      en: "The six trigonometric functions have fixed derivatives. They are worth knowing by heart because they come back in every later lesson.",
      ar: "الدوال المثلثية الستة مشتقاتها ثابتة. تستاهل تحفظها لأنها بترجع في كل الدروس اللي بعدها.",
      math: "(sin x)′ = cos x &nbsp;&nbsp;&nbsp; (cos x)′ = −sin x<br>(tan x)′ = sec²x",
      whyEn: "Each one follows from the shape of its curve: where sin x is climbing fastest, cos x is at its largest.",
      whyAr: "كل واحدة بتطلع من شكل المنحنى: عند النقطة اللي sin x بيطلع فيها بأسرع ما يمكن، cos x بتكون في أكبر قيمة ليها.",
      hint: "خد بالك من الإشارات: cos بتروح لـ −sin (بالسالب)، و tan بتروح لـ sec² مش sec.",
      view: 7
    },
    {
      page: "ص 3",
      en: "The other three follow the same pattern, with the sign carried in front.",
      ar: "التلاتة التانيين بنفس النمط، والإشارة بتتكتب قدام.",
      type: "list",
      items: [
        { en: "(sec x)′ = sec x · tan x", ar: "مشتقة القاطع = القاطع × الظل" },
        { en: "(csc x)′ = −csc x · cot x", ar: "مشتقة قاطع التمام = سالب قاطع التمام × ظل التمام" },
        { en: "(cot x)′ = −csc²x", ar: "مشتقة ظل التمام = سالب مربع قاطع التمام" }
      ],
      whyEn: "The minus signs belong to the functions that decrease as the angle grows: cos, csc and cot all fall where sin, sec and tan rise.",
      whyAr: "الإشارات السالبة للدوال اللي بتقل لما الزاوية تكبر: cos و csc و cot بتقل في المكان اللي sin و sec و tan بتزيد فيه.",
      hint: "اللي بيبدأ بحرف c في المشتقة غالبًا معاه سالب: cos و csc و cot. و sec و tan من غير سالب.",
      view: 7
    },
    {
      page: "ص 3",
      en: "If the angle is a function of x and not x itself, the derivative gains one more factor: the derivative of the angle.",
      ar: "لو الزاوية دالة في x ومش x نفسها، المشتقة بتكسب مضروب زيادة: مشتقة الزاوية.",
      math: "d/dx sin(g(x)) = cos(g(x))·g′(x)",
      whyEn: "The angle is moving faster or slower than x, so the rate of the sine has to be scaled by how fast the angle itself moves.",
      whyAr: "الزاوية بتتحرك أسرع أو أبطأ من x، فمعدّل تغيّر الجيب لازم يتظبط بمعدّل حركة الزاوية نفسها.",
      hint: "اشتق الزاوية الأول، وخلّيها مضروبة في آخر الخطوة. دي نفس فكرة السلسلة بالظبط.",
      view: 8
    },
    {
      page: "ص 4",
      en: "Take y = sin(2x). The inside is 2x, so the derivative of the outside is cos(2x), and it is multiplied by the derivative of 2x.",
      ar: "خد y = sin(2x). اللي جوّه 2x، فمشتقة اللي برّه cos(2x)، ومضروبة في مشتقة 2x.",
      math: "y = sin 2x &nbsp;⇒&nbsp; y′ = 2 cos 2x",
      whyEn: "The 2 is not decoration: the angle 2x moves twice as fast as x, so the sine changes twice as fast as well.",
      whyAr: "الـ 2 مش زينة: الزاوية 2x بتتحرك ضعف سرعة x، فالجيب بيتغيّر بضعف السرعة كمان.",
      hint: "لما تشتق sin(2x) لازم تضرب في مشتقة 2x. ومشتقة 2x هي 2.",
      view: 9
    },
    {
      page: "ص 4",
      en: "Differentiate again. cos(2x) gives −sin(2x), the inner 2 comes out once more, and the 2 already in front multiplies too.",
      ar: "اشتق تاني. cos(2x) بتروح لـ −sin(2x)، والـ 2 اللي جوّه بتطلع كمان مرة، والـ 2 اللي قدام بتتضرب هي كمان.",
      math: "y″ = −4 sin 2x",
      whyEn: "Each differentiation adds one more factor of 2, so the size of the derivative grows with the order of the derivative.",
      whyAr: "كل اشتقاق بيضيف ×2 زيادة، فحجم المشتقة بيكبر مع ترتيبها.",
      hint: "الـ 2 اللي قدام تعامل معاها كثابت، واشتق cos(2x) لوحدها، وبعدين اضرب الناتجين.",
      view: 10
    },
    {
      page: "ص 4",
      en: "Two more differentiations. The third gives −8cos(2x), and the fourth brings sin(2x) back with a factor of 16.",
      ar: "اشتق مرتين كمان. التالتة بتدي −8cos(2x)، والرابعة بترجّع sin(2x) بمعامل 16.",
      math: "y‴ = −8 cos 2x &nbsp;&nbsp;&nbsp; y⁗ = 16 sin 2x = 16y",
      whyEn: "Four differentiations multiply by 2 four times, and 2⁴ = 16. The 16 comes from the number of differentiations, not from the numbers in the question.",
      whyAr: "أربع اشتقاقات بتضرب في 2 أربع مرات، و2⁴ = 16. الـ 16 جاية من عدد الاشتقاقات، مش من أرقام المسألة.",
      hint: "عدّ مرات الاشتقاق، واضرب 2 في نفسها بعدد المرات دي. وبعد الرابعة قارن الناتج بـ y نفسه.",
      view: 11
    },
    {
      page: "ص 4",
      en: "The same method proves the second identity: for y = cos x, two differentiations bring back −cos x, which is −y.",
      ar: "نفس الطريقة تثبت المتطابقة التانية: لو y = cos x، مشتقتين بيرجّعوا −cos x، يعني −y.",
      math: "y = cos x &nbsp;⇒&nbsp; y′ = −sin x<br>y″ = −cos x = −y &nbsp;⇒&nbsp; y″ + y = 0",
      whyEn: "Adding y to both sides cancels it and leaves zero. A statement that holds for every x is what an identity is.",
      whyAr: "لما تنقل y على الناحية التانية بتتشال وتسيب صفر. والكلام اللي بيصح لأي x هو معنى المتطابقة.",
      hint: "البرهان معناه توصّل لصفر: خد y″، ضيف عليه y، وشوف الطرف الشمال بقى إيه.",
      view: 12
    },
    {
      page: "ص 3–4",
      en: "Everything in this lesson in one place. When a question says find the second derivative, the rule is the same: differentiate, then differentiate the answer.",
      ar: "كل حاجة في الدرس ده في مكان واحد. لما السؤال يقول هات المشتقة التانية، القاعدة واحدة: اشتق، وبعدين اشتق الناتج.",
      math: "c → 0 &nbsp;&nbsp; xⁿ → n xⁿ⁻¹<br>f ± g → f′ ± g′ &nbsp;&nbsp; f·g → f′g + f·g′",
      html: '<ul class="recap">' +
        '<li><span class="k">قسمة</span><span class="v" dir="ltr">(g f′ − f g′)/g²</span></li>' +
        '<li><span class="k">سلسلة</span><span class="v" dir="ltr">f′(g(x))·g′(x)</span></li>' +
        '<li><span class="k">جيب وجيب تمام</span><span class="v" dir="ltr">sin′ = cos , cos′ = −sin</span></li>' +
        '<li><span class="k">ظل</span><span class="v" dir="ltr">tan′ = sec²</span></li>' +
        '<li><span class="k">المشتقة التانية</span><span class="v" dir="ltr">y″ = (y′)′</span></li>' +
        '<li><span class="k">المشتقة النونية</span><span class="v" dir="ltr">y⁽ⁿ⁾ = (y⁽ⁿ⁻¹⁾)′</span></li>' +
      '</ul>',
      whyEn: "Every rule here answers the same question: how fast is this changing? The notation only records how many times you asked.",
      whyAr: "كل قاعدة هنا بترد على نفس السؤال: ده بيتغيّر بأي سرعة؟ والرمز بس بيسجّل سألت كام مرة.",
      hint: "لو نسيت قاعدة، ارجع للخطوة اللي فيها. القواعد دي بترجع في كل درس في الوحدة.",
      view: 12
    }
  ],

  /* the figure is drawn by the small plotter below */
};

/* ---------------- figure: the function and its derivative ---------------- */
