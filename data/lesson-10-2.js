/* Mathy — lesson 10-2: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["10-2"] = {
  id: "10-2",
  steps: [
    {
      page: "ص 30",
      en: "A combination is a mathematical technique that determines the number of possible arrangements in a collection of items where the order of the selection does not matter.",
      ar: "التوفيق طريقة للعدّ بتحدد عدد المجموعات الممكنة من عناصر، والترتيب جواها مش مهم. «سلطة فواكه» فيها تفاح وعنب وموز هي نفس السلطة لو العناصر اتكتبت بأي ترتيب تاني.",
      whyEn: "The result is a set, not a list. Writing the same items in another order describes the same set, so it must not be counted twice.",
      whyAr: "النتيجة مجموعة مش قايمة. لو كتبت نفس العناصر بترتيب تاني، دي نفس المجموعة، فمينفعش تتحسب مرتين.",
      hint: "لو السؤال بيسأل «كام مجموعة» أو «كام لجنة»، والترتيب جوه المجموعة مش مطلوب، فده توفيق.",
      view: 0
    },
    {
      page: "ص 30",
      en: "What's the difference? When the order doesn't matter, it is a combination. When the order does matter, it is a permutation.",
      ar: "الفرق: لما الترتيب مش مهم، ده توفيق. ولما الترتيب مهم، ده تبديل. نفس العناصر، وسؤال مختلف.",
      type: "list",
      items: [
        { en: "A team of 3 from 5 students: order does not matter → 5C3 = 10", ar: "فريق من 3 طلبة من 5: الترتيب مش مهم، فده توفيق." },
        { en: "A president, a secretary and a treasurer: order matters → 5P3 = 60", ar: "رئيس وسكرتير وأمين صندوق: الترتيب مهم، فده تبديل." },
        { en: "The same three people in the same team are one team, however you list them.", ar: "نفس التلاتة في نفس الفريق فريق واحد، مهما كتبتهم بأي ترتيب." }
      ],
      whyEn: "Both questions start from the same five people. The only thing that changes is whether a different post makes a different result.",
      whyAr: "السؤالين بيبدأوا من نفس الخمسة. اللي بيتغير بس هو إذا كان تغيير المكان بيدّي نتيجة مختلفة ولا لأ.",
      hint: "دوّر على كلمة «منصب» أو «ترتيب» في السؤال. لو موجودة، فده تبديل. لو السؤال عن مجموعة أو لجنة، فده توفيق.",
      view: 1
    },
    {
      page: "ص 30",
      en: "The number of combinations formed from r objects chosen from n elements at the same time is nCr = nPr / r! = n! / (r! (n − r)!).",
      ar: "عدد التوافيق من n عنصر مأخوذة r في المرة: خد عدد التباديل واقسمه على مضروب r، لأن كل مجموعة اتحسبت r! مرة بكل ترتيباتها.",
      math: "ⁿCᵣ = ⁿPᵣ / r! = n! / (r! (n − r)!)",
      whyEn: "A permutation counts every ordering of the chosen r items. A combination counts the group once, so you divide by the number of orderings, which is r!.",
      whyAr: "التبديل بيعدّ كل ترتيبات العناصر المختارة. التوفيق بيعدّ المجموعة مرة واحدة، فبتقسم على عدد الترتيبات، وهو r!.",
      hint: "ابدأ من التبديل اللي انت عارفه، وبعدها اقسم على مضروب عدد العناصر المختارة.",
      view: 2
    },
    {
      page: "ص 30",
      en: "For example, 5C2 = 5P2 / 2! = (5 × 4) / 2 = 10.",
      ar: "مثال: خمسة عناصر نختار منهم اتنين. التبديل بيدي 20، وكل مجموعة اتحسبت مرتين (AB و BA)، فالتوفيق 10.",
      math: "⁵C₂ = ⁵P₂ / 2! = 20 / 2 = 10",
      whyEn: "Two chosen items have exactly two orderings, so every pair was counted twice in 20. Dividing by 2 fixes that.",
      whyAr: "أي عنصرين مختارين ليهم ترتيبين بس، فكل زوج اتحسب مرتين في الـ 20. القسمة على 2 بتصلّح ده.",
      hint: "لما r = 2، اقسم على 2. ولما r = 3، اقسم على 6. متنساش مضروب r كامل.",
      view: 3
    },
    {
      page: "ص 30",
      en: "Important notes: nC0 = 1, nC1 = n, nCn = 1, and nCr = nCn−r.",
      ar: "ملاحظات مهمة: اختيار ولا حاجة طريقة واحدة، واختيار عنصر واحد فيه n طريقة، واختيار الكل طريقة واحدة. وnCr = nCn−r لأن اختيار r عنصر زي ترك n − r عنصر.",
      math: "ⁿC₀ = 1 &nbsp; ⁿC₁ = n &nbsp; ⁿCₙ = 1 &nbsp; ⁿCᵣ = ⁿCₙ₋ᵣ",
      whyEn: "The last one is the one that saves work: picking 8 out of 10 is the same act as leaving 2 out, so 10C8 = 10C2 = 45.",
      whyAr: "آخر واحدة هي اللي بتوفر شغل: اختيار 8 من 10 هو نفس اختيار 2 تسيبهم، فـ 10C8 = 10C2 = 45.",
      hint: "لو r قريب من n، حوّلها لـ n − r الأول. الحساب بيبقى أقصر بكتير.",
      view: 4
    },
    {
      page: "ص 30",
      en: "Example 1 (a). Find n if nC2 = 55.",
      ar: "مثال 1 (أ). هات n لو nC2 = 55. في الكتاب الحل مكتوب n = 2 وده غلط؛ الحساب بيدي n = 11.",
      math: "n(n − 1) / 2 = 55<br>n(n − 1) = 110 = 11 × 10<br>∴ n = 11",
      whyEn: "Two consecutive numbers with product 110 are 11 and 10. Substituting back: 11C2 = 55, so 11 is the answer, not 2.",
      whyAr: "العددين المتتاليين اللي حاصل ضربهم 110 هما 11 و 10. بالتعويض: 11C2 = 55، يبقى الإجابة 11 مش 2.",
      hint: "اضرب الطرفين في 2 الأول، وبعدها دوّر على عددين متتاليين حاصل ضربهم 110.",
      view: 5
    },
    {
      page: "ص 30",
      en: "Example 1 (b). Find n if 8C(n−1) = 28. Since 8C2 = 28, either n − 1 = 2 or n − 1 = 8 − 2 = 6.",
      ar: "مثال 1 (ب). هات n لو 8C(n−1) = 28. بما إن 8C2 = 28، يبقى فيه حلين: n − 1 = 2 أو n − 1 = 6، لأن 8C2 = 8C6.",
      math: "8C(n−1) = 8C2<br>n − 1 = 2 ⇒ n = 3<br>n − 1 = 6 ⇒ n = 7",
      whyEn: "nCr = nCn−r gives a second solution every time the two indices are different. Leaving it out loses half the answer.",
      whyAr: "قاعدة nCr = nCn−r بتدي حل تاني كل مرة المؤشرين مختلفين. لو سبتها بتفقد نص الإجابة.",
      hint: "بعد ما تلاقي الحل الأول، اطرحه من n واعمل حل تاني. في التوفيق أغلب المعادلات ليها حلين.",
      view: 6
    },
    {
      page: "ص 30",
      en: "Example 1 (c). Find n if 10C3 = n.",
      ar: "مثال 1 (ج). هات n لو 10C3 = n. تلات عوامل فوق وتلات تحت، وبيتقصّوا.",
      math: "10C3 = (10 × 9 × 8) / (3 × 2 × 1) = 720 / 6 = 120",
      whyEn: "Write only three factors on top and three on the bottom; the rest of 10! cancels. That is the fast way to compute any nCr by hand.",
      whyAr: "اكتب تلات عوامل فوق وتلات تحت، والباقي من 10! بيتشال. دي أسرع طريقة لحساب أي توفيق بالإيد.",
      hint: "عدد العوامل فوق = عدد العوامل تحت = r. متكتبش المضروب كامل.",
      view: 7
    },
    {
      page: "ص 30",
      en: "Example 1 (d). Find n if 9Cn = 9C(2n−3).",
      ar: "مثال 1 (د). هات n لو 9Cn = 9C(2n−3). فيه حلين: تساوي المؤشرين، أو مجموعهما يساوي 9.",
      math: "n = 2n − 3 ⇒ n = 3<br>n + 2n − 3 = 9 ⇒ n = 4",
      whyEn: "Two combinations of the same n are equal either when the indices are equal or when the two indices add up to n. Both cases have to be solved.",
      whyAr: "توفيقين لنفس n بيتساووا لو المؤشرين متساويين، أو لو مجموعهم n. الحالتين لازم يتحلوا.",
      hint: "اكتب المعادلتين جنب بعض: الأولى n = 2n − 3، والتانية n + 2n − 3 = 9.",
      view: 8
    },
    {
      page: "ص 31",
      en: "Exercise. In how many ways can 3 people be selected from a group of 5? And 8 from 9?",
      ar: "تمرين. كام طريقة لاختيار 3 أشخاص من مجموعة فيها 5؟ وكام طريقة لاختيار 8 من 9؟",
      math: "5C3 = 10 &nbsp;&nbsp;&nbsp; 9C8 = 9C1 = 9",
      whyEn: "In 9C8 you do not compute eight factors: choosing 8 to take is the same as choosing 1 to leave, and 9C1 = 9.",
      whyAr: "في 9C8 مش هتحسب تمانية عوامل: اختيار 8 تاخدهم هو نفس اختيار 1 تسيبه، و 9C1 = 9.",
      hint: "لو r قريب من n، استخدم nCr = nCn−r قبل ما تحسب.",
      view: 9
    },
    {
      page: "ص 31",
      en: "Seven people played a chess tournament and every two played one match. How many matches were there?",
      ar: "سبعة لاعيبة في بطولة شطرنج، وكل اتنين لعبوا ماتش واحد. عدد الماتشات هو عدد أزواج اللاعيبة، والترتيب مش مهم.",
      math: "7C2 = (7 × 6) / 2 = 21",
      whyEn: "A match between Ali and Sara is the same match as Sara and Ali, so the pair is counted once. That is a combination, not a permutation.",
      whyAr: "ماتش بين علي وسارة هو نفسه ماتش سارة وعلي، فالزوج بيتحسب مرة واحدة. ده توفيق مش تبديل.",
      hint: "كل ماتش = زوج لاعبين. عدد الأزواج من 7 = 7C2.",
      view: 10
    },
    {
      page: "ص 31",
      en: "A five-member committee is formed from 3 male and 2 female students, chosen from 10 males and 8 females. How many committees are possible?",
      ar: "لجنة من 5 أعضاء: 3 ولاد و2 بنات، من 10 ولاد و8 بنات. بنختار المجموعتين كل واحدة لوحدها وبعدين نضرب.",
      math: "10C3 × 8C2 = 120 × 28 = 3360",
      whyEn: "The choices are independent: every choice of the three boys can be paired with every choice of the two girls, so the two counts multiply.",
      whyAr: "الاختيارين مستقلين: كل اختيار للتلات ولاد ينفع يتجوّز مع أي اختيار للبنتين، فبنضرب العددين.",
      hint: "لجنة فيها أكتر من مجموعة: احسب كل مجموعة لوحدها، وبعدين اضرب. لو الاختيار «أو» بدل «و»، اجمع.",
      view: 11
    },
    {
      page: "ص 31",
      en: "A test has 10 questions and the student answers 8 of them. In how many ways can the 8 questions be chosen?",
      ar: "امتحان فيه 10 أسئلة والطالب بيجاوب على 8. عدد طرق اختيار الـ 8 أسئلة هو توفيق، لأن ترتيب الإجابة مش هو المطلوب.",
      math: "10C8 = 10C2 = 45",
      whyEn: "Ten choose eight is ten choose two: the student is really deciding which two questions to leave out, and there are 45 ways to do that.",
      whyAr: "اختيار 8 من 10 هو اختيار 2 من 10: الطالب بيقرر يسيب أنهي سؤالين، وفيه 45 طريقة.",
      hint: "حوّلها لـ 10C2 واقسم على 2. أسرع بكتير من حساب 10C8 بالعوامل.",
      view: 12
    }
  ],

  chips: function(k){
    return { perm: k >= 1 && k <= 2, comb: k >= 2 };
  }
};
