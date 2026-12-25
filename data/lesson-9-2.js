/* Mathy — lesson 9-2: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["9-2"] = {
  id: "9-2",
  steps: [
    {
      page: "ص 6",
      en: "A point inside the domain where the derivative is zero, or where the derivative does not exist, is called a critical point. The marked points on this curve are all of that kind.",
      ar: "النقطة اللي جوّه مجال الدالة والمشتقة عندها بصفر، أو المشتقة مش موجودة، اسمها نقطة حرجة. النقط المعلّمة على المنحنى ده كلها من النوع ده.",
      whyEn: "These are the only places where the curve can change direction. Anywhere else the derivative has a sign, so the function keeps going the same way.",
      whyAr: "دي الأماكن الوحيدة اللي المنحنى ينفع يغيّر اتجاهه فيها. في أي مكان تاني المشتقة ليها إشارة، فالدالة بتكمل في نفس الاتجاه.",
      hint: "النقطة الحرجة لازم تكون جوّه المجال (مش على الطرف)، ولازم يتحقق فيها شرط من اتنين: f′(c) = 0 أو f′(c) مش موجودة.",
      view: 0
    },
    {
      page: "ص 6",
      en: "The first kind: the derivative is zero, so the tangent is horizontal. The curve flattens for an instant before it turns.",
      ar: "النوع الأول: المشتقة بصفر، فالمماس أفقي. المنحنى بيتسطّح لحظة قبل ما يلف.",
      math: "f′(c) = 0 &nbsp;⇒&nbsp; tangent is horizontal",
      whyEn: "The derivative is the slope of the tangent. Zero slope means a horizontal line, and a horizontal tangent is exactly what the top or the bottom of a turn looks like.",
      whyAr: "المشتقة هي ميل المماس. ميل صفر يعني خط أفقي، والمماس الأفقي هو بالظبط شكل قمة اللفة أو قاعها.",
      hint: "شوف المماس المرسوم عند النقطة: لو أفقي، يبقى f′(c) = 0.",
      view: 1
    },
    {
      page: "ص 6",
      en: "The second kind: the derivative does not exist. The curve can still be continuous there, but it comes in so steeply that the tangent is vertical, or it has a sharp corner.",
      ar: "النوع التاني: المشتقة مش موجودة. المنحنى ممكن يكون متصل عندها، بس داخل بزاوية حادة لدرجة إن المماس رأسي، أو عنده كسر.",
      math: "f′(c) does not exist",
      whyEn: "A slope is a number. If the curve approaches vertical, the slope grows without limit, so there is no number to call the derivative.",
      whyAr: "الميل رقم. لو المنحنى بيقرب من الرأسي، الميل بيكبر من غير حد، فمفيش رقم ينفع نسميه المشتقة.",
      hint: "لو المشتقة فيها مقام، شوف المقام ده بيصفّر فين — دي الأماكن اللي المشتقة عندها مش موجودة.",
      view: 2
    },
    {
      page: "ص 6",
      en: "So finding the critical points means doing three things: differentiate, solve f′(x) = 0, and look for the values where f′(x) cannot be computed. Then find y for each of them.",
      ar: "فإيجاد النقاط الحرجة معناه تلات حاجات: اشتق، وحل f′(x) = 0، ودوّر على القيم اللي f′(x) مش بتنفع تتحسب عندها. وبعدين هات y لكل واحدة.",
      type: "list",
      items: [
        { en: "Differentiate f(x) once.", ar: "اشتق f(x) مرة واحدة." },
        { en: "Solve f′(x) = 0.", ar: "حل المعادلة f′(x) = 0." },
        { en: "Find where f′(x) is undefined.", ar: "شوف f′(x) مش موجودة فين." },
        { en: "Substitute each x back into f(x) to get the point.", ar: "عوّض كل x في f(x) عشان تجيب النقطة كاملة." }
      ],
      whyEn: "The point needs both numbers. A critical point is written as an ordered pair (c, f(c)), not as an x value on its own.",
      whyAr: "النقطة محتاجة الرقمين. النقطة الحرجة بتتكتب زوج مرتّب (c, f(c))، مش قيمة x لوحدها.",
      hint: "الخطوات الأربعة بالترتيب: اشتق، ساوي بصفر، دوّر على اللي مش موجود، عوّض عشان تجيب y.",
      view: 3
    },
    {
      page: "ص 6",
      en: "Example 1. Find the critical points of f(x) = x³ + 6x² − 15x + 1. Start with the derivative.",
      ar: "مثال 1. هات النقاط الحرجة للدالة f(x) = x³ + 6x² − 15x + 1. ابدأ بالمشتقة.",
      math: "f′(x) = 3x² + 12x − 15",
      whyEn: "The function is a polynomial, so it is continuous and differentiable everywhere. The only critical points here will come from f′(x) = 0.",
      whyAr: "الدالة كثيرة حدود، فهي متصلة وقابلة للاشتقاق في كل مكان. النقاط الحرجة هنا هتطلع من f′(x) = 0 بس.",
      hint: "اشتق حد حد: مشتقة x³ هي 3x²، ومشتقة 6x² هي 12x، ومشتقة −15x هي −15، والثابت مشتقته صفر.",
      view: 4
    },
    {
      page: "ص 6",
      en: "Set the derivative equal to zero, take the common factor 3 out, and factor what is left.",
      ar: "ساوي المشتقة بصفر، وخد العامل المشترك 3 برّه، وحلّل اللي فاضل.",
      math: "3x² + 12x − 15 = 0<br>3(x² + 4x − 5) = 0<br>3(x + 5)(x − 1) = 0",
      whyEn: "A product is zero when one of its factors is zero, and 3 is never zero. That leaves the two brackets, and each one gives one value of x.",
      whyAr: "الحاصل بيبقى صفر لما أحد عوامله يبقى صفر، والـ 3 عمرها ما بتبقى صفر. فبيفضل القوسين، وكل قوس بيدي قيمة واحدة لـ x.",
      hint: "فكّر في رقمين حاصل ضربهم −5 ومجموعهم 4. هما اللي بيدخلوا في القوسين.",
      view: 5
    },
    {
      page: "ص 6",
      en: "So x = −5 or x = 1. Both are inside the domain, so both give a critical point. Substitute each one back to get y.",
      ar: "إذن x = −5 أو x = 1. الاتنين جوّه المجال، فالاثنين بيدّوا نقطة حرجة. عوّض كل واحدة عشان تجيب y.",
      math: "f(−5) = 101 &nbsp;&nbsp;&nbsp; f(1) = −7",
      whyEn: "The question asks for the points, not the x values. Substituting is what turns x = −5 into the point (−5, 101).",
      whyAr: "السؤال بيطلب النقط مش قيم x. التعويض هو اللي بيحوّل x = −5 لنقطة (−5, 101).",
      hint: "عوّض في الدالة الأصلية مش في المشتقة. لو عوّضت في المشتقة هتطلع صفر، وده مش المطلوب.",
      view: 6
    },
    {
      page: "ص 6",
      en: "The two critical points are (−5, 101) and (1, −7). On the graph they are the two places where the tangent is horizontal.",
      ar: "النقطتين الحرجتين هما (−5, 101) و(1, −7). على الرسم هما المكانين اللي المماس عندهم أفقي.",
      math: "(−5, 101) , (1, −7)",
      whyEn: "Notice the curve is not symmetric between them: it climbs to the first point, falls to the second, then climbs again. Which is the top and which is the bottom is the next lesson's job.",
      whyAr: "لاحظ إن المنحنى مش متناظر بينهم: بيطلع للأولى، وينزل للتانية، وبعدين يطلع تاني. أيهم القمة وأيهم القاع ده شغل الدرس اللي بعده.",
      hint: "عدد النقاط الحرجة = عدد حلول f′(x) = 0 اللي جوّه المجال، زائد أي قيم المشتقة عندها مش موجودة.",
      view: 7
    },
    {
      page: "ص 7",
      en: "Example 2. Find the critical points of f(x) = ∛(x² − 4x + 3). This one has a square root inside a cube root, so the derivative needs the chain rule.",
      ar: "مثال 2. هات النقاط الحرجة للدالة f(x) = ∛(x² − 4x + 3). الدالة دي فيها جذر تربيعي جوّه جذر تكعيبي، فالمشتقة محتاجة قاعدة السلسلة.",
      math: "f(x) = (x² − 4x + 3)<sup>1/3</sup>",
      whyEn: "Writing the cube root as a power of one third is what makes the power rule usable. The root itself is hard to differentiate; the power is not.",
      whyAr: "كتابة الجذر التكعيبي كقوة 1/3 هي اللي بتخلي قاعدة القوة تنفع. الجذر نفسه صعب تشتقه، لكن القوة سهلة.",
      hint: "حوّل الجذر لقوة، وبعدين اشتق بالقوة واضرب في مشتقة اللي جوّه.",
      view: 8
    },
    {
      page: "ص 7",
      en: "Differentiate with the chain rule. The result is a fraction, and the fraction shows both kinds of critical point at once.",
      ar: "اشتق بقاعدة السلسلة. الناتج كسر، والكسر ده بيوضّح نوعين النقاط الحرجة في نفس الوقت.",
      math: "f′(x) = (2x − 4) / [3 ∛((x² − 4x + 3)²)]",
      whyEn: "A fraction is zero when its top is zero, and it is undefined when its bottom is zero. That is exactly the two conditions in the definition.",
      whyAr: "الكسر بيبقى صفر لما البسط يبقى صفر، ومش موجود لما المقام يبقى صفر. وده بالظبط الشرطين اللي في التعريف.",
      hint: "البسط = 0 بيدي حل واحد. والمقام = 0 بيدي حلين، لأن اللي جوّه الجذر مربع.",
      view: 9
    },
    {
      page: "ص 7",
      en: "The top gives x = 2. The bottom gives x² − 4x + 3 = 0, so (x − 1)(x − 3) = 0, and x = 1 or x = 3. Three critical points, and y comes from the original function.",
      ar: "البسط بيدي x = 2. والمقام بيدي x² − 4x + 3 = 0، يعني (x − 1)(x − 3) = 0، وx = 1 أو x = 3. تلات نقاط حرجة، وy بتطلع من الدالة الأصلية.",
      math: "(1, 0) , (2, −1) , (3, 0)",
      whyEn: "At x = 1 and x = 3 the curve is still continuous, but the tangent is vertical there, so the derivative has no value. Those two points are critical even though the derivative never equals zero at them.",
      whyAr: "عند x = 1 و x = 3 المنحنى لسه متصل، بس المماس رأسي، فالمشتقة ملهاش قيمة. النقطتين دول حرجتين رغم إن المشتقة مش بصفر عندهم.",
      hint: "بعد ما تجيب الثلاثة، عوّض كل واحدة في f نفسها. ∛0 = 0 و ∛(−1) = −1.",
      view: 10
    },
    {
      page: "ص 6",
      en: "One warning before the next lesson: a critical point is not always a maximum or a minimum. For f(x) = x³ the derivative is zero at x = 0, yet the curve keeps climbing straight through that point.",
      ar: "تحذير قبل الدرس اللي بعده: النقطة الحرجة مش دايمًا عظمى أو صغرى. في f(x) = x³ المشتقة بصفر عند x = 0، ومع كده المنحنى بيكمّل طلوع ويعدّي النقطة دي.",
      math: "f(x) = x³ &nbsp;⇒&nbsp; f′(0) = 0<br>but (0, 0) is not an extremum",
      whyEn: "The derivative stops for an instant but keeps the same sign: positive before and positive after. A flat moment with no change of direction is not a peak.",
      whyAr: "المشتقة بتقف لحظة بس إشارتها ما بتتغيّرش: موجبة قبل وموجبة بعد. لحظة تسطّح من غير تغيير اتجاه مش قمة.",
      hint: "بص على إشارة المشتقة قبل النقطة وبعدها. لو ما اتغيّرتش، فالنقطة مش عظمى ولا صغرى.",
      view: 11
    }
  ],

  chips: function(k){
    return { crit: k >= 6, vert: k >= 9, flat: k >= 6 };
  }
};
