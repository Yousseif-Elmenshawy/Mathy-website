/* Mathy — lesson 10-7: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["10-7"] = {
  id: "10-7",
  steps: [
    {
      page: "ص 47",
      en: "The system a1x + b1y = c1 and a2x + b2y = c2 can be written as (A)(X) = (C), where A is the coefficients matrix, X the variables and C the constants.",
      ar: "نظام معادلتين بيتكتب في صورة مصفوفة: مصفوفة المعاملات في مصفوفة المجهولات تساوي مصفوفة الثوابت. الشكل ده بيخلي الحل كله ضرب واحد.",
      math: "<span class='mat r2'><i>a1</i><i>b1</i><i>a2</i><i>b2</i></span> × <span class='mat r1'><i>x</i><i>y</i></span> = <span class='mat r1'><i>c1</i><i>c2</i></span>",
      whyEn: "Reading the system as one matrix equation is what makes the inverse usable. The coefficients go in A, the unknowns in X, the numbers on the right in C.",
      whyAr: "قراءة النظام كمعادلة مصفوفة واحدة هي اللي بتخلي المعكوس ينفع. المعاملات في A، والمجاهيل في X، والأرقام اللي على اليمين في C.",
      hint: "خد المعاملات بالترتيب: معامل x الأول وبعده معامل y في نفس الصف، وهكذا لكل معادلة.",
      view: 0
    },
    {
      page: "ص 47",
      en: "The system has a unique solution if and only if |A| ≠ 0.",
      ar: "النظام له حل وحيد لو محدد مصفوفة المعاملات مش صفر. ولو المحدد صفر، يبقى إما مفيش حل أو فيه عدد لا نهائي، ومش بنقدر نستخدم المعكوس.",
      math: "|A| ≠ 0 ⇒ unique solution",
      whyEn: "A zero determinant means A has no inverse, so the whole method stops before it starts. You check this first, not after.",
      whyAr: "المحدد الصفري معناه إن A ملّهاش معكوس، فالطريقة كلها بتقف قبل ما تبدأ. بتشيك على ده الأول مش بعدين.",
      hint: "أول سطر في الحل: احسب المحدد. لو صفر، اكتب السبب وخلص.",
      view: 1
    },
    {
      page: "ص 47",
      en: "To solve, find the inverse of the coefficients matrix, then X = A⁻¹C.",
      ar: "الحل: هات معكوس مصفوفة المعاملات، وبعدها اضربه في مصفوفة الثوابت. الناتج مصفوفة عمود فيها x و y بالترتيب.",
      math: "<span class='mat r1'><i>x</i><i>y</i></span> = <span class='mat r2'><i>a1</i><i>b1</i><i>a2</i><i>b2</i></span>⁻¹ × <span class='mat r1'><i>c1</i><i>c2</i></span>",
      whyEn: "Multiplying by the inverse on the left undoes A, exactly like dividing by a number in an ordinary equation.",
      whyAr: "الضرب في المعكوس من الشمال بيلغي A، زي القسمة على عدد في معادلة عادية.",
      hint: "خد بالك من ترتيب الضرب: المعكوس الأول وبعدها الثوابت. الترتيب العكسي غلط.",
      view: 2
    },
    {
      page: "ص 47",
      en: "Example 1. Solve x − y = 1 and 2x + y = 5 using the inverse matrix.",
      ar: "مثال 1. اكتب النظام، احسب المحدد، هات المعكوس، واضربه في الثوابت. الناتج (2، 1).",
      math: "A = <span class='mat r2'><i>1</i><i>−1</i><i>2</i><i>1</i></span>, |A| = 3<br>A⁻¹ = (1/3)<span class='mat r2'><i>1</i><i>1</i><i>−2</i><i>1</i></span><br>X = (1/3)<span class='mat r2'><i>1</i><i>1</i><i>−2</i><i>1</i></span><span class='mat r1'><i>1</i><i>5</i></span> = <span class='mat r1'><i>2</i><i>1</i></span>",
      whyEn: "The inverse has a factor of one third, so the final division is done once at the end. That keeps the arithmetic clean.",
      whyAr: "المعكوس فيه عامل الثلث، فالقسمة النهائية بتتعمل مرة واحدة في الآخر. ده بيخلي الحساب نضيف.",
      hint: "بعد الضرب هتلاقي (6; 3)، وبعدها اقسم على 3 تجيب (2; 1).",
      view: 3
    },
    {
      page: "ص 48",
      en: "Example 2. Solve x − 3y = 2 and 2x + y = 11 using the inverse matrix.",
      ar: "مثال 2. نفس الخطوات، والمحدد هنا 7. المعكوس فيه سبع، والحاصل قبل القسمة (35، 7).",
      math: "A = <span class='mat r2'><i>1</i><i>−3</i><i>2</i><i>1</i></span>, |A| = 7<br>A⁻¹ = (1/7)<span class='mat r2'><i>1</i><i>3</i><i>−2</i><i>1</i></span><br>X = (1/7)<span class='mat r1'><i>35</i><i>7</i></span> = <span class='mat r1'><i>5</i><i>1</i></span>",
      whyEn: "Both entries of the answer came out divisible by 7, which is a good sign: textbook systems are built to give whole numbers.",
      whyAr: "الخانتين طلعوا قابلين للقسمة على 7، وده مؤشر مطمّن: أنظمة الكتاب متظبطة إن الحل أعداد صحيحة.",
      hint: "احسب 1×2 + 3×11 و −2×2 + 1×11، وبعدها اقسم على 7.",
      view: 4
    },
    {
      page: "ص 48",
      en: "Example 3. Solve x − 2y = 1 and 2x − 4y = 5 using the inverse matrix.",
      ar: "مثال 3. المحدد صفر، لأن الصف التاني ضعف الأول. المعكوس مش موجود، والطريقة كلها بتقف هنا.",
      math: "A = <span class='mat r2'><i>1</i><i>−2</i><i>2</i><i>−4</i></span>, |A| = 0<br>A⁻¹ does not exist ⇒ no solution",
      whyEn: "The left sides are proportional and the right sides are not, so the two equations contradict each other. There is no pair that satisfies both.",
      whyAr: "الطرفين الشمال متناسبين والثوابت لأ، فالمعادلتين متناقضتين. مفيش زوج أرقام يحقق الاتنين.",
      hint: "لما المحدد صفر، اختبر التعويض: لو ضربت المعادلة الأولى في 2 تطلع 4y = 2 مش 5.",
      view: 5
    },
    {
      page: "ص 48",
      en: "Always check the solution by substituting back into both original equations.",
      ar: "راجع دايمًا بالتعويض في المعادلتين الأصليتين. التعويض أرخص اختبار وأسرعه، وبلقط أي غلطة في الإشارة.",
      math: "2 − 1 = 1 ✓ &nbsp;&nbsp; 2(2) + 1 = 5 ✓",
      whyEn: "A solution found by matrices is still just a pair of numbers. Substitution is the check that does not depend on the method you used.",
      whyAr: "الحل بالمصفوفات في الآخر زوج أرقام. والتعويض اختبار مش بيعتمد على الطريقة اللي استخدمتها.",
      hint: "عوّض في المعادلتين مش في واحدة. لو واحدة بس اتحققت، يبقى الحل غلط.",
      view: 6
    },
    {
      page: "ص 49",
      en: "Exercise (b). Solve 2x − y = 7 and 3x + y = 3 using the inverse matrix.",
      ar: "تمرين (ب). المحدد 5، والحل (2، −3). جرب تحله الأول بالجمع والتطرح وشوف الفرق.",
      math: "A = <span class='mat r2'><i>2</i><i>−1</i><i>3</i><i>1</i></span>, |A| = 5<br>X = (1/5)<span class='mat r2'><i>1</i><i>1</i><i>−3</i><i>2</i></span><span class='mat r1'><i>7</i><i>3</i></span> = <span class='mat r1'><i>2</i><i>−3</i></span>",
      whyEn: "Adding the two equations eliminates y immediately, so this system is faster by elimination. The matrix method still gives the same pair.",
      whyAr: "جمع المعادلتين بيشيل y على طول، فالنظام ده أسرع بالحذف. طريقة المصفوفة برضه بتدي نفس الزوج.",
      hint: "بعد الضرب هتلاقي (10; −15)، واقسم على 5.",
      view: 7
    },
    {
      page: "ص 49",
      en: "Exercise (c). Solve x + 2y = 5 and x + y = 8 using the inverse matrix.",
      ar: "تمرين (ج). المحدد سالب واحد، فالمعكوس بسيط، والحل (11، −3).",
      math: "A = <span class='mat r2'><i>1</i><i>2</i><i>1</i><i>1</i></span>, |A| = −1<br>X = (−1)<span class='mat r2'><i>1</i><i>−2</i><i>−1</i><i>1</i></span><span class='mat r1'><i>5</i><i>8</i></span> = <span class='mat r1'><i>11</i><i>−3</i></span>",
      whyEn: "A determinant of −1 means the inverse is just the swapped matrix with the signs flipped, and the division by −1 changes every sign.",
      whyAr: "المحدد −1 معناه إن المعكوس هو المصفوفة بعد التبديل وقلب الإشارة، والقسمة على −1 بتقلب كل الإشارات.",
      hint: "خد بالك: القسمة على −1 بتقلب إشارة الناتج كله، مش بتسيبه زي ما هو.",
      view: 8
    },
    {
      page: "ص 49",
      en: "Exercise (d). Solve 2x − y = 6 and 4x − 2y = 3 using the inverse matrix.",
      ar: "تمرين (د). المعادلة التانية ضعف الأولى في الطرف الشمال، والثوابت مش ضعف. المحدد صفر، فمفيش حل.",
      math: "|A| = 2(−2) − (−1)(4) = 0<br>no solution",
      whyEn: "Doubling the first equation would give 4x − 2y = 12, not 3. The two lines are parallel and never meet.",
      whyAr: "لو ضربت المعادلة الأولى في 2 هتطلع 4x − 2y = 12 مش 3. الخطين متوازيين ومش هيتقابلوا.",
      hint: "قارن النسب: 2/4 = 1/2 و −1/−2 = 1/2 و 6/3 = 2. لما النسبة الأخيرة مختلفة، يبقى مفيش حل.",
      view: 9
    },
    {
      page: "ص 49",
      en: "Exercise (e). Solve 4x − 2y = 6 and 2x − y = 3 using the inverse matrix.",
      ar: "تمرين (هـ). هنا المعادلتين نفس المعادلة بالظبط بعد القسمة على 2، فالمحدد صفر ومحددات الثوابت كلها أصفار كمان.",
      math: "|A| = 0 and both constant determinants are 0<br>⇒ infinitely many solutions",
      whyEn: "The two equations describe the same line, so every point on it is a solution. That is why the answer is infinite, not none.",
      whyAr: "المعادلتين بيوصفوا نفس الخط، فكل نقطة عليه حل. عشان كده الإجابة لا نهائية مش مفيش حل.",
      hint: "لو المحدد صفر، لازم تبص على محددات الثوابت قبل ما تحكم: صفر ولا مش صفر؟",
      view: 10
    },
    {
      page: "ص 49",
      en: "The inverse method and Cramer's rule always give the same answer; use whichever is shorter for the numbers in front of you.",
      ar: "طريقة المعكوس وطريقة المحددات (كرامر) بيدّوا نفس الحل دايمًا. اختار الأقصر بالنسبة للأرقام اللي عندك، ومتنساش المراجعة بالتعويض.",
      math: "X = A⁻¹C &nbsp;⟷&nbsp; x = Δx/Δ, y = Δy/Δ",
      whyEn: "Both methods need the same determinant first. Cramer's rule is quicker for one system; the inverse is worth it when you solve several systems with the same A.",
      whyAr: "الطريقتين محتاجين نفس المحدد الأول. كرامر أسرع لنظام واحد، والمعكوس بيوفر لما تحل أنظمة كتير بنفس مصفوفة المعاملات.",
      hint: "لو السؤال بيطلب «باستخدام المصفوفة المعكوسة» فمتستخدمش كرامر، حتى لو أسرع.",
      view: 11
    }
  ],

  chips: function(k){
    return { unique: k <= 4 || k >= 7, none: k === 5 || k === 9 || k === 10 };
  }
};
