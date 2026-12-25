/* Mathy — lesson 10-4: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["10-4"] = {
  id: "10-4",
  steps: [
    {
      page: "ص 36",
      en: "A determinant is a square array arranged in n rows and n columns written between vertical lines. The second order determinant is <span class='det r2'><i>a</i><i>b</i><i>c</i><i>d</i></span> = ad − bc.",
      ar: "المحدد مصفوفة مربعة مكتوبة بين خطين رأسيين. محدد الرتبة التانية بيساوي حاصل ضرب القطر الرئيسي ناقص حاصل ضرب القطر التاني.",
      math: "<span class='det r2'><i>a</i><i>b</i><i>c</i><i>d</i></span> = ad − bc",
      whyEn: "Only two products: the main diagonal with a plus, and the other diagonal with a minus. Every rule in this lesson is built on that one line.",
      whyAr: "حاصلين ضرب بس: القطر الرئيسي بإشارة موجب، والقطر التاني بإشارة سالب. كل قواعد الدرس مبنيّة على السطر ده.",
      hint: "ارسم القطرين بإيدك على الورق: من فوق شمال لتحت يمين موجب، والعكس سالب.",
      view: 0
    },
    {
      page: "ص 36",
      en: "Example 1 (a) and (b). Find <span class='det r2'><i>2</i><i>5</i><i>3</i><i>9</i></span> and <span class='det r2'><i>2</i><i>4</i><i>3</i><i>6</i></span>.",
      ar: "مثال 1 (أ) و(ب). احسب المحددين. التاني بيطلع صفر لأن الصفين متناسبين.",
      math: "<span class='det r2'><i>2</i><i>5</i><i>3</i><i>9</i></span> = 2×9 − 3×5 = 18 − 15 = 3<br><span class='det r2'><i>2</i><i>4</i><i>3</i><i>6</i></span> = 2×6 − 3×4 = 12 − 12 = 0",
      whyEn: "A zero determinant means the two rows are proportional: the second row is 1.5 times the first. That idea comes back in lesson 10-6.",
      whyAr: "المحدد بصفر معناه إن الصفين متناسبين: الصف التاني = 1.5 × الصف الأول. الفكرة دي هترجع في درس 10-6.",
      hint: "اضرب القطر الرئيسي الأول، وبعدها اطرح حاصل ضرب القطر التاني. متعكسش الترتيب.",
      view: 1
    },
    {
      page: "ص 36",
      en: "Example 1 (c) and (d). Find <span class='det r2'><i>2</i><i>−3</i><i>3</i><i>0</i></span> and <span class='det r2'><i>a</i><i>5</i><i>1</i><i>2</i></span>.",
      ar: "مثال 1 (ج) و(د). في الأول القطر التاني فيه سالب، والسالب في سالب بيطلع موجب. وفي التاني الناتج فيه a.",
      math: "<span class='det r2'><i>2</i><i>−3</i><i>3</i><i>0</i></span> = 2×0 − (−3)×3 = 9<br><span class='det r2'><i>a</i><i>5</i><i>1</i><i>2</i></span> = 2a − 5",
      whyEn: "Minus times minus is plus, so the second term adds 9 instead of subtracting it. Watch that sign in every determinant with a negative entry.",
      whyAr: "سالب في سالب بيطلع موجب، فالحد التاني بيضيف 9 بدل ما يطرحها. خد بالك من الإشارة دي في أي محدد فيه عدد سالب.",
      hint: "حط الأقواس حوالين العدد السالب قبل ما تضرب، وإلا الإشارة هتتلخبط.",
      view: 2
    },
    {
      page: "ص 36",
      en: "Example 2 (a). Find x if <span class='det r2'><i>x</i><i>7</i><i>1</i><i>2</i></span> = 3.",
      ar: "مثال 2 (أ). هات x لو المحدد يساوي 3. فك المحدد، وبعدها حل المعادلة الخطية.",
      math: "2x − 7 = 3<br>2x = 10 ⇒ x = 5",
      whyEn: "The determinant is a number written with x inside it. Expanding it first turns the question into an ordinary linear equation.",
      whyAr: "المحدد رقم مكتوب جواه x. فكّه الأول بيحوّل السؤال لمعادلة خطية عادية.",
      hint: "فك المحدد الأول من غير ما تبص على الطرف التاني، وبعدها ساويه بالرقم.",
      view: 3
    },
    {
      page: "ص 36",
      en: "Example 2 (b). Find x if <span class='det r2'><i>x</i><i>5</i><i>3</i><i>x</i></span> = 1.",
      ar: "مثال 2 (ب). هات x لو المحدد يساوي 1. هنا المحدد بيطلع معادلة من الدرجة التانية.",
      math: "x² − 15 = 1<br>x² = 16 ⇒ x = 4 or x = −4",
      whyEn: "x² = 16 has two solutions, one positive and one negative. Both are valid because a determinant can be positive with either sign of x.",
      whyAr: "x² = 16 ليها حلين، واحد موجب وواحد سالب. الاتنين صح لأن المحدد يقدر يطلع موجب بأي إشارة لـ x.",
      hint: "لما تلاقي x² = عدد موجب، اكتب ± قبل ما تكتب الحل النهائي.",
      view: 4
    },
    {
      page: "ص 36",
      en: "Example 2 (c). Find x if <span class='det r2'><i>x</i><i>x</i><i>3</i><i>x</i></span> = 10.",
      ar: "مثال 2 (ج). هات x لو المحدد يساوي 10. الناتج معادلة من الدرجة التانية بتحلّل.",
      math: "x² − 3x = 10<br>x² − 3x − 10 = 0<br>(x − 5)(x + 2) = 0 ⇒ x = 5 or x = −2",
      whyEn: "Bring everything to one side before factorising, otherwise the factorisation will not be of the form the formula expects.",
      whyAr: "انقل كل حاجة في ناحية واحدة قبل التحليل، وإلا التحليل مش هيطلع على الصورة اللي القانون متوقعها.",
      hint: "دوّر على عددين حاصل ضربهم −10 ومجموعهم −3.",
      view: 5
    },
    {
      page: "ص 37",
      en: "The third order determinant is expanded along its first row: each entry is multiplied by the 2×2 determinant left when its row and column are removed, with the signs + − +.",
      ar: "محدد الرتبة التالتة بيتفك على طول الصف الأول: كل عنصر بيتضرب في المحدد 2×2 اللي بيفضل لما تشيل صفه وعموده، والإشارات + − +.",
      math: "<span class='det r3'><i>a</i><i>b</i><i>c</i><i>d</i><i>e</i><i>f</i><i>g</i><i>h</i><i>i</i></span> = a(ei − fh) − b(di − fg) + c(dh − eg)",
      whyEn: "Removing one row and one column from a 3×3 leaves a 2×2, and the signs alternate along the row. That is the whole expansion rule.",
      whyAr: "لو شلت صف وعمود من 3×3 بيفضل 2×2، والإشارات بتتبادل على الصف. دي قاعدة الفك كلها.",
      hint: "غطي الصف والعمود بتوع العنصر بإيدك، اللي بيفضل هو المحدد الصغير اللي بتضربه فيه.",
      view: 6
    },
    {
      page: "ص 37",
      en: "Important note: in A3 the cofactor of aij has the sign (−1)^(i+j), so the signs form a checkerboard.",
      ar: "ملاحظة مهمة: إشارة العامل المرافق للعنصر بتتحدد بمجموع رقم صفه ورقمه في العمود. لو المجموع زوجي الإشارة موجب، ولو فردي سالب، فبيطلع شكل رقعة شطرنج.",
      math: "+ − +<br>− + −<br>+ − +",
      whyEn: "You can expand along any row or any column, as long as you use its own signs. Picking the row with a zero saves the most work.",
      whyAr: "تقدر تفك على أي صف أو أي عمود، بشرط تستخدم إشاراته هو. اختيار الصف اللي فيه صفر بيوفر أكتر حساب.",
      hint: "لو فيه صف فيه صفرين، افك عليه: حدّين هيبقوا بصفر ومش هتحسبهم.",
      view: 7
    },
    {
      page: "ص 37",
      en: "Example 3. Find the value of <span class='det r3'><i>3</i><i>4</i><i>−1</i><i>2</i><i>0</i><i>5</i><i>−3</i><i>1</i><i>−2</i></span>.",
      ar: "مثال 3. احسب المحدد بالفك على الصف الأول. العنصر الأوسط في الصف بصفر، فحده بيسقط.",
      math: "= 3(0×(−2) − 5×1) − 4(2×(−2) − 5×(−3)) + (−1)(2×1 − 0×(−3))<br>= 3(−5) − 4(11) + (−1)(2) = −61",
      whyEn: "Three small determinants, each with its own sign. One arithmetic slip changes the whole answer, so write each bracket separately before adding.",
      whyAr: "تلات محددات صغيرة، كل واحد بإشارته. غلطة حساب واحدة بتغيّر الإجابة كلها، فاكتب كل قوس لوحده قبل الجمع.",
      hint: "ابدأ بالأقواس التلاتة كل واحد لوحده، وبعدها اضرب في المعاملات واجمع.",
      view: 8
    },
    {
      page: "ص 37",
      en: "Solving a system with determinants: for a1x + b1y = c1 and a2x + b2y = c2, x = Δx/Δ and y = Δy/Δ.",
      ar: "حل نظام معادلتين بالمحددات: بتكوّن محدد المعاملات، وبعدها تبدل عمود بالثوابت مرة للـ x ومرة للـ y، وتقسم على المحدد الأصلي.",
      math: "Δ = <span class='det r2'><i>a1</i><i>b1</i><i>a2</i><i>b2</i></span> &nbsp; Δx = <span class='det r2'><i>c1</i><i>b1</i><i>c2</i><i>b2</i></span> &nbsp; Δy = <span class='det r2'><i>a1</i><i>c1</i><i>a2</i><i>c2</i></span>",
      whyEn: "The column you replace is the column of the variable you are solving for. Replacing the wrong column gives a correct number for the wrong variable.",
      whyAr: "العمود اللي بتستبدله هو عمود المتغير اللي بتحله. استبدال العمود الغلط بيديك رقم صح لمتغير غلط.",
      hint: "الـ x بتاخد مكان معاملاتها، والـ y بتاخد مكان معاملاتها. الثوابت هي اللي بتتحط مكانهم.",
      view: 9
    },
    {
      page: "ص 38",
      en: "Example 4. Solve 2x + y = −1 and x − y = 7 using determinants.",
      ar: "مثال 4. حل النظام بالمحددات. المحدد الأصلي سالب، والقسمة على عدد سالب بتقلب إشارة الناتج.",
      math: "Δ = −3, Δx = −6, Δy = 15<br>x = 2, y = −5 ⇒ S.S = {(2, −5)}",
      whyEn: "Check by substitution: 2(2) + (−5) = −1 and 2 − (−5) = 7. Both equations hold, so the pair is right.",
      whyAr: "اتأكد بالتعويض: 2(2) + (−5) = −1 و 2 − (−5) = 7. المعادلتين اتحققوا، يبقى الزوج صح.",
      hint: "بعد ما تجيب x و y، عوّض في المعادلتين الأصليتين. التعويض أسرع اختبار.",
      view: 10
    },
    {
      page: "ص 38",
      en: "Example 5. Solve 2x + 4y = 9 and x + 2y = 1 using determinants.",
      ar: "مثال 5. حل النظام بالمحددات. هنا محدد المعاملات بيطلع صفر، والقسمة على صفر مرفوضة، فبنبص على محددَي المتغيرين.",
      math: "Δ = 0, Δx = 14, Δy = −7<br>Δ = 0 and Δx ≠ 0 ⇒ no solution",
      whyEn: "Zero Δ means the two lines are parallel or identical. Here the left sides are proportional but the right sides are not, so they are parallel and never meet.",
      whyAr: "Δ بصفر معناه إن الخطين متوازيين أو منطبقين. هنا الطرفين الشمال متناسبين والثوابت لأ، يعني متوازيين ومش هيتقابلوا.",
      hint: "لما Δ = 0، متكملش قسمة. بص على Δx و Δy: لو واحد منهم مش صفر يبقى مفيش حل.",
      view: 11
    },
    {
      page: "ص 37",
      en: "The three cases: if Δ ≠ 0 the system has a unique solution; if Δ = 0 and Δx or Δy ≠ 0 there is no solution; if Δ = Δx = Δy = 0 there are infinitely many solutions.",
      ar: "الحالات التلاتة: محدد مش صفر يعني حل وحيد. محدد صفر وأحد المحددين التانيين مش صفر يعني مفيش حل. والتلاتة أصفار يعني عدد لا نهائي من الحلول.",
      type: "list",
      items: [
        { en: "Δ ≠ 0: one solution, the two lines meet once.", ar: "محدد مش صفر: حل وحيد، والخطين بيتقابلوا في نقطة واحدة." },
        { en: "Δ = 0 and Δx ≠ 0 or Δy ≠ 0: no solution, parallel lines.", ar: "محدد صفر وأحد التانيين مش صفر: مفيش حل، الخطين متوازيين." },
        { en: "Δ = Δx = Δy = 0: infinitely many solutions, same line.", ar: "التلاتة أصفار: عدد لا نهائي من الحلول، الخطين واحد." }
      ],
      whyEn: "The determinant is the area scale of the coefficient matrix. Zero area means the two equations carry the same direction, so they cannot fix a single point.",
      whyAr: "المحدد بيمثل معامل المساحة لمصفوفة المعاملات. مساحة صفر معناها إن المعادلتين في نفس الاتجاه، فمش بيحددوا نقطة واحدة.",
      hint: "احسب التلاتة الأول، وبعدها قرر. متقررش من الشكل.",
      view: 12
    },
    {
      page: "ص 39",
      en: "Exercise. Find <span class='det r3'><i>2</i><i>1</i><i>4</i><i>0</i><i>5</i><i>1</i><i>0</i><i>0</i><i>1</i></span>, and solve x + y = 7 and x − y = 1.",
      ar: "تمرين. المحدد ده مثلثي: كل اللي تحت القطر الرئيسي أصفار، فقيمته حاصل ضرب القطر وخلاص. والنظام التاني بيتحل بالمحددات.",
      math: "<span class='det r3'><i>2</i><i>1</i><i>4</i><i>0</i><i>5</i><i>1</i><i>0</i><i>0</i><i>1</i></span> = 2 × 5 × 1 = 10<br>x = 4, y = 3",
      whyEn: "In a triangular determinant everything except the main diagonal contributes zero, so multiplying the diagonal is the whole calculation.",
      whyAr: "في المحدد المثلثي كل حاجة غير القطر الرئيسي بتدّي صفر، فضرب القطر هو الحساب كله.",
      hint: "لو لقيت صف فيه أصفار كتير، افك عليه. ولو الشكل مثلثي، اضرب القطر وخلاص.",
      view: 13
    }
  ],

  chips: function(k){
    return { det2: k <= 5, det3: k >= 6 && k <= 9 };
  }
};
