/* Mathy — lesson 10-6: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["10-6"] = {
  id: "10-6",
  steps: [
    {
      page: "ص 45",
      en: "If A × B = I, the identity matrix, then B is the inverse matrix of A and we write B = A⁻¹.",
      ar: "لو حاصل ضرب مصفوفتين طلع المصفوفة الوحدة I، فالتانية اسمها معكوس الأولى. الوحدة هي المصفوفة اللي على قطرها واحدات والباقي أصفار.",
      math: "A × A⁻¹ = A⁻¹ × A = I",
      whyEn: "The identity matrix is the matrix version of the number 1: multiplying by it changes nothing. The inverse is the matrix version of dividing.",
      whyAr: "المصفوفة الوحدة هي نسخة الرقم 1 في المصفوفات: الضرب فيها مش بيغيّر حاجة. والمعكوس هو نسخة القسمة.",
      hint: "I في المصفوفات زي 1 في الأرقام. لو A×B طلعت I، يبقى B هي المعكوس.",
      view: 0
    },
    {
      page: "ص 45",
      en: "The inverse of a 2×2 matrix: if A = <span class='mat r2'><i>a</i><i>b</i><i>c</i><i>d</i></span>, then A⁻¹ = (1/|A|) <span class='mat r2'><i>d</i><i>−b</i><i>−c</i><i>a</i></span>, where |A| = ad − bc.",
      ar: "معكوس مصفوفة 2×2: بتبدل مكان a و d، وتقلب إشارة b و c، وتقسم كل حاجة على المحدد. والقسمة على المحدد هي اللي بتمنع المعكوس لو المحدد صفر.",
      math: "A = <span class='mat r2'><i>a</i><i>b</i><i>c</i><i>d</i></span> ⇒ A⁻¹ = (1/|A|) × <span class='mat r2'><i>d</i><i>−b</i><i>−c</i><i>a</i></span>",
      whyEn: "The two diagonal entries swap, the two off-diagonal entries change sign, and the whole matrix is divided by the determinant. That is the whole recipe.",
      whyAr: "عنصري القطر بيتبدلوا، وعنصري القطر التاني إشارتهم بتتقلب، والمصفوفة كلها بتتقسم على المحدد. دي الوصفة كلها.",
      hint: "احفظها كخطوتين: بدّل القطر، واقلب إشارة التاني. وبعدها اقسم على المحدد.",
      view: 1
    },
    {
      page: "ص 45",
      en: "Example 1 (a). Find the inverse of A = <span class='mat r2'><i>2</i><i>3</i><i>1</i><i>4</i></span> if it exists.",
      ar: "مثال 1 (أ). هات معكوس المصفوفة. المحدد 5 مش صفر، فال معكوس موجود، وبنقسم كل عنصر على 5.",
      math: "|A| = 2×4 − 3×1 = 5<br>A⁻¹ = (1/5) × <span class='mat r2'><i>4</i><i>−3</i><i>−1</i><i>2</i></span>",
      whyEn: "The determinant is not zero, so the inverse exists. Every entry of the new matrix is divided by 5, including the signs.",
      whyAr: "المحدد مش صفر، فالمعكوس موجود. كل عنصر في المصفوفة الجديدة بيتقسم على 5، بالإشارات.",
      hint: "احسب المحدد الأول. لو صفر، اكتب «المعكوس مش موجود» وخلص.",
      view: 2
    },
    {
      page: "ص 45",
      en: "Example 1 (b). Find the inverse of A = <span class='mat r2'><i>3</i><i>2</i><i>6</i><i>4</i></span> if it exists.",
      ar: "مثال 1 (ب). المحدد هنا صفر، لأن الصف التاني ضعف الأول. القسمة على صفر مرفوضة، فالمعكوس مش موجود.",
      math: "|A| = 3×4 − 2×6 = 0<br>A⁻¹ does not exist",
      whyEn: "Zero determinant means the two rows carry the same information, so there is no way to undo the matrix. It is called singular.",
      whyAr: "المحدد بصفر معناه إن الصفين بيحملوا نفس المعلومة، فمفيش طريقة تعكس المصفوفة. اسمها في الحالة دي منفردة.",
      hint: "لو المحدد صفر، متحاولش تكمل. الإجابة نفسها هي «مفيش معكوس».",
      view: 3
    },
    {
      page: "ص 45",
      en: "Example 1 (c). Find the inverse of A = <span class='mat r2'><i>2</i><i>5</i><i>1</i><i>3</i></span> if it exists.",
      ar: "مثال 1 (ج). المحدد 1، فالمعكوس موجود والقسمة على 1 مش بتغيّر حاجة. الناتج بيبقى تبديل القطر وقلب الإشارة وخلاص.",
      math: "|A| = 2×3 − 5×1 = 1<br>A⁻¹ = <span class='mat r2'><i>3</i><i>−5</i><i>−1</i><i>2</i></span>",
      whyEn: "When the determinant is 1 the division disappears, and the inverse is exactly the swapped-and-negated matrix.",
      whyAr: "لما المحدد يبقى 1 القسمة بتختفي، والمعكوس بيبقى المصفوفة بعد التبديل وقلب الإشارة بالظبط.",
      hint: "المحدد بواحد يعني المعكوس هيتكتب من غير كسور خالص.",
      view: 4
    },
    {
      page: "ص 45",
      en: "Important note: if |A| = 0, then 1/|A| is undefined, and A has no inverse. The book says such a matrix is invertible or singular; the right word is non-invertible, singular.",
      ar: "ملاحظة مهمة: لو المحدد صفر، القسمة عليه مش ممكنة، والمصفوفة ملّهاش معكوس. الكتاب بيقول «invertible or singular» وده غلط؛ الصح إنها غير قابلة للعكس، أي singular.",
      math: "|A| = 0 ⇒ A⁻¹ does not exist",
      whyEn: "The determinant sits in the denominator, so a zero determinant blocks the whole formula. That is the only way a 2×2 inverse fails to exist.",
      whyAr: "المحدد في المقام، فالمحدد الصفري بيقفل القانون كله. وده السبب الوحيد اللي يمنع وجود معكوس 2×2.",
      hint: "المحدد صفر = مفيش معكوس. المحدد مش صفر = فيه معكوس، ومش مهم قيمته.",
      view: 5
    },
    {
      page: "ص 45",
      en: "Check the answer: multiply A by A⁻¹ and you must get the identity matrix.",
      ar: "راجع إجابتك: اضرب A في المعكوس، ولازم تطلع الوحدة. لو طلع أي حاجة تانية، يبقى فيه غلطة في الإشارة أو في القسمة.",
      math: "<span class='mat r2'><i>2</i><i>5</i><i>1</i><i>3</i></span> × <span class='mat r2'><i>3</i><i>−5</i><i>−1</i><i>2</i></span> = <span class='mat r2'><i>1</i><i>0</i><i>0</i><i>1</i></span>",
      whyEn: "This check costs one multiplication and catches almost every mistake: a wrong sign, a forgotten division, or a swapped entry.",
      whyAr: "المراجعة دي بتكلف ضربة واحدة وبتلقط تقريبًا كل غلطة: إشارة غلط، أو قسمة منسية، أو عنصر متبدل.",
      hint: "اضرب صف في عمود للخانة اللي فوق شمال، ولازم تطلع 1. والباقي أصفار.",
      view: 6
    },
    {
      page: "ص 46",
      en: "Exercise. Find <span class='mat r2'><i>5</i><i>6</i><i>2</i><i>3</i></span> × <span class='mat r2'><i>3</i><i>−6</i><i>−2</i><i>5</i></span>, and use it to write the inverse of <span class='mat r2'><i>5</i><i>6</i><i>2</i><i>3</i></span>.",
      ar: "تمرين. اضرب المصفوفتين، وبعدها استخدم الناتج إنك تكتب المعكوس. لو الناتج 3I، فالمعكوس هو المصفوفة التانية مقسومة على 3.",
      math: "<span class='mat r2'><i>5</i><i>6</i><i>2</i><i>3</i></span> × <span class='mat r2'><i>3</i><i>−6</i><i>−2</i><i>5</i></span> = <span class='mat r2'><i>3</i><i>0</i><i>0</i><i>3</i></span> = 3I<br>⇒ A⁻¹ = (1/3) × <span class='mat r2'><i>3</i><i>−6</i><i>−2</i><i>5</i></span>",
      whyEn: "A product that is a multiple of I still tells you the inverse: divide the second matrix by that same multiple.",
      whyAr: "لو الحاصل مضاعف للوحدة، ده بيقولك المعكوس برضه: اقسم المصفوفة التانية على نفس المضاعف.",
      hint: "لو A×B = kI، يبقى A⁻¹ = B ÷ k. ده أسرع من قانون المعكوس في الحالة دي.",
      view: 7
    },
    {
      page: "ص 46",
      en: "Exercise. Find x such that <span class='mat r2'><i>2</i><i>4</i><i>5</i><i>x</i></span> has an inverse.",
      ar: "تمرين. المعكوس موجود لو المحدد مش صفر. فبنحسب المحدد ونساويه بصفر عشان نعرف القيمة اللي تمنعه، وبعدها نستثنيها.",
      math: "|A| = 2x − 20 ≠ 0<br>⇒ x ≠ 10",
      whyEn: "The question asks when the inverse exists, so the answer is everything except the value that makes the determinant zero.",
      whyAr: "السؤال بيسأل إمتى المعكوس موجود، فالإجابة كل القيم ما عدا القيمة اللي بتصفّر المحدد.",
      hint: "ساوي المحدد بصفر الأول تلاقي القيمة الممنوعة، وبعدها اكتب x ≠ القيمة دي.",
      view: 8
    },
    {
      page: "ص 45",
      en: "A matrix equation of the form AX = B is solved by multiplying both sides by A⁻¹ on the same side: X = A⁻¹B.",
      ar: "معادلة مصفوفية على الصورة AX = B بتتحل بضرب الطرفين في معكوس A. الضرب مش تبديلي، فلازم تضرب من نفس الناحية على الشمال.",
      math: "A = <span class='mat r2'><i>2</i><i>5</i><i>1</i><i>3</i></span>, B = <span class='mat r1'><i>1</i><i>2</i></span><br>X = A⁻¹B = <span class='mat r2'><i>3</i><i>−5</i><i>−1</i><i>2</i></span><span class='mat r1'><i>1</i><i>2</i></span> = <span class='mat r1'><i>−7</i><i>3</i></span>",
      whyEn: "Matrix multiplication does not commute, so you cannot move A⁻¹ to the other side in any order you like. Left stays left.",
      whyAr: "ضرب المصفوفات مش تبديلي، فمينفعش تنقل المعكوس للناحية التانية بأي ترتيب. الشمال يفضل شمال.",
      hint: "X = A⁻¹B دايمًا: المعكوس الأول وبعدها B. لو عكستهم الناتج غلط.",
      view: 9
    }
  ],

  chips: function(k){
    return { exists: k !== 3 && k !== 5, singular: k === 3 || k === 5 };
  }
};
