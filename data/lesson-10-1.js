/* Mathy — lesson 10-1: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["10-1"] = {
  id: "10-1",
  steps: [
    {
      page: "ص 27",
      en: "Counting principle (product rule). If a certain act can be performed in m different ways, and a second act can be performed in n different ways, then the two successive acts can be performed in (m × n) different ways.",
      ar: "قاعدة العد (قاعدة الضرب). لو عمل معيّن ينفع يتعمل بـ m طريقة، وعمل تاني بعده ينفع يتعمل بـ n طريقة، يبقى العملين ورا بعض ينفعوا يتعملوا بـ m × n طريقة.",
      math: "m × n",
      whyEn: "Every one of the m first choices can be followed by any of the n second choices, so the pairs are counted by multiplying, not adding.",
      whyAr: "كل واحد من الـ m اختيارات الأولى ينفع يمشي وراه أي واحد من الـ n اختيارات التانية، فبنعدّ الأزواج بالضرب مش بالجمع.",
      hint: "لو السؤال فيه «و» بين خطوتين ورا بعض، فده ضرب. لو فيه «أو» بين بديلين، فده جمع.",
      view: 0
    },
    {
      page: "ص 27",
      en: "Counting principle (addition rule). If a certain act can be performed in m different ways, and a second act can be performed in n different ways, then the number of ways to perform the first act or the second act is (m + n) ways.",
      ar: "قاعدة العد (قاعدة الجمع). لو عمل ينفع يتعمل بـ m طريقة، وعمل تاني ينفع يتعمل بـ n طريقة، فعدد طرق عمل الأول أو التاني هو m + n طريقة.",
      math: "m + n",
      whyEn: "Here you do one act only, not both, so there is nothing to pair up. The two sets of ways are simply put side by side.",
      whyAr: "هنا بتعمل عمل واحد بس مش الاتنين، فمفيش حاجة تتجوّز. مجموعتين الطرق بيتحطوا جنب بعض وخلاص.",
      hint: "«أو» معناها اختيار واحد من المجموعتين. «و» معناها اختيار واحد من كل مجموعة.",
      view: 1
    },
    {
      page: "ص 27",
      en: "A permutation is an arrangement of objects in a definite order.",
      ar: "التبديلة هي ترتيب مجموعة من العناصر بترتيب معيّن. نفس العناصر بترتيب مختلف تبقى تبديلة مختلفة.",
      math: "ABC ≠ ACB",
      whyEn: "In a permutation the position matters: A first is a different result from A second, even though the same three letters are used.",
      whyAr: "في التبديل المكان بيفرق: A في الأول نتيجة مختلفة عن A في التاني، مع إن نفس التلات حروف.",
      hint: "اسأل نفسك: لو بدّلت مكان عنصرين، النتيجة بتتغير؟ لو أيوه، فده تبديل.",
      view: 2
    },
    {
      page: "ص 27",
      en: "Permutation of n objects taken r at a time. If n is a positive integer and r is a whole number such that r ≤ n, then nPr = n (n − 1) (n − 2) × … × (n − r + 1).",
      ar: "تباديل n عنصر مأخوذة r في المرة: أول خانة بتختارها من n، والتانية من اللي فاضل n − 1، وهكذا لحد ما تكمّل r خانة.",
      math: "⁵P₂ = 5 × 4 = 20",
      whyEn: "Each slot removes one object from the pool, so the choices go down by one every time. The number of factors is exactly r.",
      whyAr: "كل خانة بتشيل عنصر من اللي متاح، فالاختيارات بتقل واحد كل مرة. وعدد العوامل هو r بالظبط.",
      hint: "عدّ العوامل الأول: لو r = 2 يبقى عاملين، وأول عامل هو n وآخر عامل هو n − r + 1.",
      view: 3
    },
    {
      page: "ص 27",
      en: "Permutation of n objects. nPn = n (n − 1) (n − 2) × … × 3 × 2 × 1 = n!",
      ar: "لو بتاخد كل العناصر، الخانات بتكمّل لحد 1، والناتج ده اسمه مضروب n ومكتوب n!.",
      math: "4! = 4 × 3 × 2 × 1 = 24 &nbsp;&nbsp; 5! = 120 &nbsp;&nbsp; 1! = 1 &nbsp;&nbsp; 0! = 1",
      whyEn: "0! is defined as 1 so that the formulas keep working: nPn = n!/0! = n!.",
      whyAr: "بنعرّف 0! = 1 عشان القوانين تفضل شغالة: nPn = n!/0! = n!.",
      hint: "المضروب بيكبر بسرعة رهيبة: 6! = 720 و 7! = 5040. متحاولش تحسبه بالإيد بعد كده.",
      view: 4
    },
    {
      page: "ص 27",
      en: "Notice. nPr = n! / (n − r)! for each n, r ∈ N.",
      ar: "ملحوظة مهمة: nPr = n! ÷ (n − r)!. الجزء اللي في المقام بيلغي آخر (n − r) عامل من المضروب.",
      math: "⁷P₃ = 7! / 4! = 7 × 6 × 5 = 210",
      whyEn: "The factorial of n lists every factor down to 1, and dividing by (n − r)! deletes the tail. What is left is exactly the r factors of the permutation.",
      whyAr: "مضروب n فيه كل العوامل لحد 1، والقسمة على (n − r)! بتمسح الديل. اللي بيفضل هو الـ r عامل بتوع التبديل بالظبط.",
      hint: "متعملش حساب 7! كامل وتقسمه. اكتب 7!/4! = 7 × 6 × 5 على طول.",
      view: 5
    },
    {
      page: "ص 27",
      en: "Example 1 (a). Find the value of n if (n − 3)P2 = 90.",
      ar: "مثال 1 (أ). هات قيمة n لو (n − 3)P2 = 90. عاملين بس، وحاصل ضربهم 90.",
      math: "(n − 3)(n − 4) = 90 = 10 × 9<br>∴ n − 3 = 10 &nbsp;⇒&nbsp; n = 13",
      whyEn: "90 has to be written as two consecutive whole numbers, because the two factors differ by one. 10 and 9 are the only pair, and the bigger one is the first factor.",
      whyAr: "لازم نكتب 90 كحاصل ضرب عددين متتاليين، لأن العاملين بيفرقوا واحد. 10 و 9 هما الزوج الوحيد، والأكبر هو العامل الأول.",
      hint: "دوّر على عددين متتاليين حاصل ضربهم 90. جرب 9 × 10 قبل ما تجرب أي حاجة تانية.",
      view: 6
    },
    {
      page: "ص 27",
      en: "Example 1 (b) and (c). 11Pn = 990, and 15P3 = n.",
      ar: "مثال 1 (ب) و(ج). في 11Pn = 990 بنعدّ العوامل: 11 × 10 × 9 = 990، يعني n = 3. وفي 15P3 = n بنضرب تلات عوامل: 15 × 14 × 13.",
      math: "¹¹P₃ = 11 × 10 × 9 = 990 &nbsp;⇒&nbsp; n = 3<br>¹⁵P₃ = 15 × 14 × 13 = 2730",
      whyEn: "Both questions are the same rule read in two directions: sometimes you know the count of factors, sometimes you know the answer and count the factors.",
      whyAr: "السؤالين نفس القاعدة بس مقروءة في اتجاهين: مرة انت عارف عدد العوامل، ومرة انت عارف الناتج وبتعدّ العوامل.",
      hint: "ابدأ من n وانزل واحد كل خانة، وعدّ لحد ما توصل للنتيجة. عدد الخانات اللي مشيت فيها هو r.",
      view: 7
    },
    {
      page: "ص 27",
      en: "Example 1 (d). If (n − 2)! = 120, find n.",
      ar: "مثال 1 (د). لو (n − 2)! = 120، هات n. المطلوب تحوّل 120 لمضروب.",
      math: "(n − 2)! = 120 = 5!<br>∴ n − 2 = 5 &nbsp;⇒&nbsp; n = 7",
      whyEn: "For values greater than 1, equal factorials mean equal numbers: if x! = y! then x = y. That is why 120 must be recognised as 5!.",
      whyAr: "لقيم أكبر من 1، تساوي المضروبين معناه تساوي العددين: لو x! = y! يبقى x = y. عشان كده لازم تعرف إن 120 = 5!.",
      hint: "5! = 120 و 6! = 720. اكتب المضاريب الصغيرة قدامك: 1، 2، 6، 24، 120، 720.",
      view: 8
    },
    {
      page: "ص 28",
      en: "Example 2 (a). Find n if (3n − 5)P5 = 2520.",
      ar: "مثال 2 (أ). هات n لو (3n − 5)P5 = 2520. خمس خانات متنازلة حاصل ضربها 2520.",
      math: "⁷P₅ = 7 × 6 × 5 × 4 × 3 = 2520<br>∴ 3n − 5 = 7 &nbsp;⇒&nbsp; n = 4",
      whyEn: "Five consecutive descending factors that end at 3 must start at 7, because the last factor of nP5 is always n − 4. So 3n − 5 = 7 directly.",
      whyAr: "خمس عوامل متنازلة آخرها 3 لازم تبدأ من 7، لأن آخر عامل في nP5 دايمًا n − 4. يعني 3n − 5 = 7 على طول.",
      hint: "جرّب 7 × 6 × 5 × 4 × 3 الأول. لو طلعت 2520 يبقى 3n − 5 = 7، وبعدها حل معادلة بسيطة.",
      view: 9
    },
    {
      page: "ص 28",
      en: "Example 2 (b). Find n if (n + 2)P3 = 90n.",
      ar: "مثال 2 (ب). هات n لو (n + 2)P3 = 90n. فكّ التبديل وبعدين اقسم على n.",
      math: "(n + 2)(n + 1)n = 90n<br>(n + 2)(n + 1) = 90 = 10 × 9 &nbsp;⇒&nbsp; n = 8",
      whyEn: "Dividing both sides by n is safe because n is a positive integer, so n is never zero. What is left is two consecutive numbers with product 90.",
      whyAr: "القسمة على n سليمة لأن n عدد صحيح موجب، يعني مش صفر أبدًا. اللي بيفضل عددين متتاليين حاصل ضربهم 90.",
      hint: "بعد القسمة على n، عندك (n + 2)(n + 1) = 90. الفرق بين القوسين 1، فدوّر على عددين متتاليين.",
      view: 10
    },
    {
      page: "ص 28",
      en: "Permutation of n objects in a row. The number of ways to arrange the four objects A, B, C and D in a row is 4! = 24.",
      ar: "تباديل n عنصر في صف. عدد طرق ترتيب الأربع عناصر A و B و C و D في صف هو 4! = 24 ترتيب، والكتاب بيسردهم كلهم.",
      math: "4! = 4 × 3 × 2 × 1 = 24",
      whyEn: "The first place can take any of the four, the second any of the three left, and so on. That is the same descending product as nPn.",
      whyAr: "المكان الأول ياخد أي واحد من الأربعة، والتاني أي واحد من التلاتة الفاضلين، وهكذا. نفس حاصل الضرب المتنازل بتاع nPn.",
      hint: "الترتيب في صف = مضروب عدد العناصر، مش عدد العناصر نفسه.",
      view: 11
    },
    {
      page: "ص 28",
      en: "Permutation of n objects in a circle. The number of ways to arrange n objects in a circle is (n − 1)!",
      ar: "التباديل في دايرة. عدد طرق ترتيب n عنصر في دايرة هو (n − 1)!. الأربع ترتيبات اللي بتدّي نفس الشكل في الدايرة بتتحسب مرة واحدة.",
      math: "4! / 4 = 24 / 4 = 6 = 3!",
      whyEn: "A circle has no first place. Every arrangement is counted four times, once for each object you could call the start, so you divide the row count by n.",
      whyAr: "الدايرة ملهاش مكان أول. كل ترتيب بيتحسب أربع مرات، مرة لكل عنصر ينفع تسميه البداية، فبتقسم عدد ترتيبات الصف على n.",
      hint: "في الدايرة: اقسم على n. وفي الصف: مفيش قسمة. الفرق كله في مكان البداية.",
      view: 12
    },
    {
      page: "ص 29",
      en: "Check yourself. A president and a vice president are chosen from a 12-member committee. How many ways?",
      ar: "اختبر نفسك. اختيار رئيس ونائب رئيس من لجنة فيها 12 عضو. الرئيس ونائبه مش نفس المنصب، فالترتيب بيفرق.",
      math: "¹²P₂ = 12 × 11 = 132",
      whyEn: "Choosing Ali then Sara is a different committee from Sara then Ali, because the two posts are different. That is why it is a permutation and not a combination.",
      whyAr: "علي رئيس وسارة نائبة غير سارة رئيسة وعلي نائب، لأن المنصبين مختلفين. عشان كده ده تبديل مش توفيق.",
      hint: "لاحظ كلمة «رئيس» و«نائب»: منصبين مختلفين، يبقى الترتيب بيفرق، يبقى تبديل.",
      view: 13
    }
  ],

  chips: function(k){
    return { row: k >= 3 && k <= 12, circ: k >= 12 };
  }
};
