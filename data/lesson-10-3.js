/* Mathy — lesson 10-3: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["10-3"] = {
  id: "10-3",
  steps: [
    {
      page: "ص 32",
      en: "(x + a)ⁿ = nC0 xⁿ + nC1 xⁿ⁻¹ a + nC2 xⁿ⁻² a² + … + nCr xⁿ⁻ʳ aʳ + … + nCn aⁿ",
      ar: "نظرية ذات الحدين: بتفك قوس مرفوع لأس n لمجموع حدود، ومعامل كل حد هو توفيق. الأس بتاع x بينزل والأس بتاع a بيطلع، ومجموعهم في أي حد بيفضل n.",
      math: "(x + a)³ = x³ + 3x²a + 3xa² + a³",
      whyEn: "Every term comes from choosing a from r of the n brackets and x from the rest. The number of ways to choose which r brackets give a is exactly nCr.",
      whyAr: "كل حد بيطلع من إنك تاخد a من r قوس و x من الباقي. عدد طرق اختيار الـ r أقواس اللي تدّي a هو nCr بالظبط.",
      hint: "ابدأ من الأطراف: أول حد xⁿ وآخر حد aⁿ، وبعدها المعاملات من صف باسكال.",
      view: 0
    },
    {
      page: "ص 32",
      en: "Remarks: the number of terms is (n + 1); the powers of x go down and the powers of a go up; the sum of the two powers in any term is n.",
      ar: "ملاحظات على الفك: عدد الحدود n + 1، والأسس مرتبة تنازليًا بالنسبة لـ x وتصاعديًا بالنسبة لـ a، ومجموع الأسين في أي حد بيساوي n.",
      type: "list",
      items: [
        { en: "The number of terms is n + 1.", ar: "عدد الحدود هو n + 1، مش n." },
        { en: "Powers of x descend from n to 0.", ar: "أس x بينزل من n لحد صفر." },
        { en: "Powers of a ascend from 0 to n.", ar: "أس a بيطلع من صفر لحد n." },
        { en: "In every term the two powers add up to n.", ar: "في أي حد، مجموع الأسين = n. ده أسرع اختبار للحد." }
      ],
      whyEn: "These four facts let you check any expansion in seconds: count the terms, check the first and last, and check one power sum in the middle.",
      whyAr: "الأربع حقائق دول بيخلوك تراجع أي فك في ثواني: عدّ الحدود، بص على الأول والآخر، واختبر مجموع الأسين في حد في النص.",
      hint: "لو عدد الحدود اللي كتبتها مش n + 1، يبقى فيه حد ناقص أو زيادة.",
      view: 1
    },
    {
      page: "ص 32",
      en: "Special cases: (1 + x)ⁿ = 1 + nC1 x + nC2 x² + … + xⁿ, and (1 − x)ⁿ = 1 − nC1 x + nC2 x² − … + (−x)ⁿ.",
      ar: "حالتين خاصتين بيتكرروا كتير: القوس (1 + x)ⁿ معاملاته توفيقات وخلاص، و(1 − x)ⁿ نفس الحاجة بس الإشارات بتتبادل.",
      math: "(1 + x)⁴ = 1 + 4x + 6x² + 4x³ + x⁴",
      whyEn: "Here x plays the role of a and 1 plays the role of x, so every coefficient is just nCr with no extra powers of the first term.",
      whyAr: "هنا x هي اللي في مكان a و 1 في مكان x، فكل معامل بيبقى nCr من غير أي قوى زيادة للحد الأول.",
      hint: "في (1 − x)ⁿ متنساش إن الحد التاني سالب دايمًا، والإشارات بتتبادل بعده.",
      view: 2
    },
    {
      page: "ص 32",
      en: "Example 1. Write the expansion of (1 + x)⁶, then use it to find the numerical value of 6C0 + 6C1 + … + 6C6.",
      ar: "مثال 1. افك (1 + x)⁶، وبعدين استخدمه إنك تجيب قيمة مجموع التوفيقات كلها. بتعوّض بـ x = 1 في الطرفين.",
      math: "(1 + x)⁶ = 1 + 6x + 15x² + 20x³ + 15x⁴ + 6x⁵ + x⁶<br>put x = 1: 2⁶ = 64",
      whyEn: "Substituting x = 1 turns every power of x into 1, so the right side becomes exactly the sum of the coefficients and the left side becomes 2⁶.",
      whyAr: "التعويض بـ x = 1 بيحوّل كل قوة لـ 1، فالطرف اليمين بيبقى مجموع المعاملات والطرف الشمال 2⁶.",
      hint: "عوّض في الطرفين مش في طرف واحد. الطرف الشمال (1 + 1)⁶ = 64.",
      view: 3
    },
    {
      page: "ص 33",
      en: "Example 2. Write the expansion of (1 − x)⁸, then find 8C0 − 8C1 + 8C2 − … + 8C8.",
      ar: "مثال 2. افك (1 − x)⁸، وبعدين هات قيمة المجموع اللي إشاراته بتبادل. نفس الطريقة: عوّض x = 1.",
      math: "(1 − x)⁸ = 1 − 8x + 28x² − 56x³ + 70x⁴ − 56x⁵ + 28x⁶ − 8x⁷ + x⁸<br>put x = 1: 0⁸ = 0",
      whyEn: "With x = 1 the left side is (1 − 1)⁸ = 0, so the alternating sum of the coefficients is zero. That is a useful check, not a coincidence.",
      whyAr: "مع x = 1 الطرف الشمال (1 − 1)⁸ = 0، يبقى مجموع المعاملات بإشارات متبادلة بصفر. دي نتيجة تنفع كاختبار مش صدفة.",
      hint: "في حل الكتاب هنا سطر مكتوب فيه معاملات 6 بدل 8، وده خطأ نسخ. الفك الصح بمعاملات 8.",
      view: 4
    },
    {
      page: "ص 33",
      en: "The general term of the expansion of (x + a)ⁿ is Tr+1 = nCr xⁿ⁻ʳ aʳ.",
      ar: "الحد العام: الحد اللي ترتيبه r + 1 في الفك هو nCr مضروب في x أس n − r وفي a أس r. ومنه تجيب أي حد من غير ما تفك كل حاجة.",
      math: "Tr+1 = nCr xⁿ⁻ʳ aʳ",
      whyEn: "The index r is the power of a and also one less than the order of the term. Getting that link right is the whole method.",
      whyAr: "المؤشر r هو أس a، وكمان هو ترتيب الحد ناقص واحد. ضبط العلاقة دي هو كل الطريقة.",
      hint: "لو عايز الحد الخامس، حط r = 4. ولو عايز الحد اللي فيه a أس 3، حط r = 3.",
      view: 5
    },
    {
      page: "ص 33",
      en: "Example 3. In the expansion of (2x² + 1/2)⁷, if T3 = 3T7, find x.",
      ar: "مثال 3. في فك (2x² + 1/2)⁷، لو الحد التالت بيساوي تلاتة أمثال الحد السابع، هات x. اكتب الحدين بالحد العام وبعدين ساويهم.",
      math: "T3 = 7C2 (2x²)⁵ (1/2)² = 168x¹⁰<br>T7 = 7C6 (2x²)¹ (1/2)⁶ = 7x²/32<br>168x¹⁰ = 3(7x²/32) ⇒ x⁸ = 1/256 ⇒ x = ±1/2",
      whyEn: "After dividing both sides by x² and by the coefficient, what is left is x⁸ = 1/256. An even power gives two roots, so both signs stay.",
      whyAr: "بعد القسمة على x² وعلى المعامل، اللي بيفضل x⁸ = 1/256. الأس الزوجي بيدي جذرين، فالإشارتين لازم يفضلوا.",
      hint: "خد بالك: T3 معناه r = 2 و T7 معناه r = 6. متستخدمش 3 و 7 كأسس.",
      view: 6
    },
    {
      page: "ص 33",
      en: "The middle term: if n is even there is one middle term, its order is n/2 + 1. If n is odd there are two middle terms, of orders (n + 1)/2 and (n + 3)/2.",
      ar: "الحد الأوسط: لو n زوجي فيه حد أوسط واحد وترتيبه n/2 + 1. ولو n فردي فيه حدين في النص ترتيبهم (n + 1)/2 و (n + 3)/2.",
      math: "n = 10 ⇒ order 6 &nbsp;&nbsp; n = 9 ⇒ orders 5 and 6",
      whyEn: "The expansion has n + 1 terms. An odd number of terms has a single middle one, an even number splits into two middles.",
      whyAr: "الفك فيه n + 1 حد. لو العدد فردي فيه حد واحد في النص، ولو زوجي النص بينقسم على حدين.",
      hint: "عدّ الحدود الأول (n + 1)، وبعدين اقسم على 2. لو الناتج مش صحيح، يبقى فيه حدين.",
      view: 7
    },
    {
      page: "ص 34",
      en: "Example 4. Find the middle term in the expansion of (2x² − 1/(2x))¹⁰.",
      ar: "مثال 4. هات الحد الأوسط في فك (2x² − 1/(2x))¹⁰. الأس زوجي، ففيه حد أوسط واحد ترتيبه 6.",
      math: "T6 = 10C5 (2x²)⁵ (−1/(2x))⁵<br>= 252 × 32x¹⁰ × (−1/(32x⁵))<br>= −252x⁵",
      whyEn: "The minus sign inside the bracket survives because it is raised to an odd power (5). Dropping it is the usual mistake here.",
      whyAr: "الإشارة السالبة جوه القوس بتفضل لأنها مرفوعة لأس فردي (5). نسيانها هو الغلط الشائع هنا.",
      hint: "احسب إشارة الحد الأول: أس سالب لفردي = سالب. وبعدين اختصر 32 مع 32.",
      view: 8
    },
    {
      page: "ص 34",
      en: "Example 5. Find the term containing x⁸ in the expansion of (2x² + 1/x)¹⁰.",
      ar: "مثال 5. هات الحد اللي فيه x⁸ في فك (2x² + 1/x)¹⁰. اكتب الحد العام، وبعدين ساوي أس x بـ 8 وجيب r.",
      math: "Tr+1 = 10Cr (2x²)¹⁰⁻ʳ (1/x)ʳ = 10Cr 2¹⁰⁻ʳ x²⁰⁻³ʳ<br>20 − 3r = 8 ⇒ r = 4<br>T5 = 10C4 2⁶ x⁸ = 13440x⁸",
      whyEn: "The exponent of x is 20 − 3r because every step adds 2 from the first bracket and removes 1 from the second. Setting it to 8 gives r directly.",
      whyAr: "أس x هو 20 − 3r لأن كل خطوة بتزيد 2 من القوس الأول وتشيل 1 من التاني. مساواته بـ 8 بتدي r على طول.",
      hint: "اجمع أسس x في الحد العام الأول: 2(10 − r) − r = 20 − 3r، وبعدها ساويه بالأس المطلوب.",
      view: 9
    },
    {
      page: "ص 35",
      en: "Exercise. Find the term free of x in the expansion of (x² + 1/x)⁹.",
      ar: "تمرين. هات الحد الخالي من x في فك (x² + 1/x)⁹. الحد الخالي من x معناه إن أس x يساوي صفر.",
      math: "18 − 3r = 0 ⇒ r = 6<br>T7 = 9C6 = 84",
      whyEn: "The term free of x is the term where the exponent of x is zero. Everything else is the same as finding a term with a given power.",
      whyAr: "الحد الخالي من x هو الحد اللي أس x فيه بصفر. باقي الطريقة زي إيجاد حد بقوة معينة.",
      hint: "اكتب الأس 18 − 3r، وساويه بصفر، وشوف r عدد صحيح ولا لأ.",
      view: 10
    },
    {
      page: "ص 35",
      en: "Exercise. Prove that the expansion of (x² + 2/x³)¹¹ does not contain a term free of x.",
      ar: "تمرين. اثبت إن فك (x² + 2/x³)¹¹ مفيهوش حد خالي من x. الحل إن الأس بيطلع 22 − 5r، والمساواة بصفر بتدي r مش عدد صحيح.",
      math: "22 − 5r = 0 ⇒ r = 22/5<br>not a whole number ⇒ no such term",
      whyEn: "A term in the expansion needs a whole number r between 0 and n. If the equation gives a fraction, that term simply does not exist.",
      whyAr: "أي حد في الفك لازم يبقى له r عدد صحيح بين 0 و n. لو المعادلة طلعت كسر، يبقى الحد ده مش موجود أصلًا.",
      hint: "لو r طلع كسر، الإجابة هي «مفيش حد كده»، ومش محتاج تكتب أي حد.",
      view: 11
    },
    {
      page: "ص 35",
      en: "Exercise. Find the middle term in the expansion of (3x − 1/x)¹⁴.",
      ar: "تمرين. هات الحد الأوسط في فك (3x − 1/x)¹⁴. الأس زوجي ففيه حد أوسط واحد ترتيبه 8، يعني r = 7.",
      math: "T8 = 14C7 (3x)⁷ (−1/x)⁷ = 3432 × 2187 × (−1) = −7505784",
      whyEn: "The powers of x cancel exactly, because (3x)⁷ gives x⁷ and (−1/x)⁷ gives x⁻⁷. What is left is a pure number, and its sign is negative.",
      whyAr: "قوى x بتتشال بالظبط، لأن (3x)⁷ بيدي x⁷ و(−1/x)⁷ بيدي x⁻⁷. اللي بيفضل عدد صحيح، وإشارته سالبة.",
      hint: "الحد الأوسط لأس زوجي ترتيبه n/2 + 1 = 8، يبقى r = 7. وبعدها احسب 14C7 و 3⁷.",
      view: 12
    }
  ],

  chips: function(k){
    return { pascal: k <= 3, term: k >= 5 };
  }
};
