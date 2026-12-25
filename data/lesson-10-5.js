/* Mathy — lesson 10-5: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["10-5"] = {
  id: "10-5",
  steps: [
    {
      page: "ص 40",
      en: "A matrix is a rectangular array of numbers arranged in rows and columns enclosed by two parentheses. If A has m rows and n columns, the order of the matrix is m × n.",
      ar: "المصفوفة ترتيب مستطيل من الأرقام في صفوف وأعمدة بين قوسين. لو عندها m صف و n عمود، فرتبتها m × n، والصف الأول دايمًا قبل العمود.",
      math: "A = <span class='mat r2'><i>a11</i><i>a12</i><i>a21</i><i>a22</i></span> &nbsp;⇒&nbsp; order 2 × 2",
      whyEn: "The order is rows first, then columns. Two matrices with the same numbers but a different order are different matrices.",
      whyAr: "الرتبة بتبدأ بعدد الصفوف وبعدها الأعمدة. مصفوفتين فيهم نفس الأرقام بس رتبتهم مختلفة يبقوا مصفوفتين مختلفتين.",
      hint: "عدّ الصفوف الأول (الخطوط الأفقية)، وبعدها الأعمدة. الرتبة بتتكتب صف × عمود.",
      view: 0
    },
    {
      page: "ص 40",
      en: "Some special matrices: a square matrix has equal rows and columns; a row matrix has one row; a column matrix has one column; a zero matrix has every element zero; a diagonal matrix is square with zeros everywhere except its diagonal.",
      ar: "أنواع خاصة: المربعة صفوفها = أعمدتها، ومصفوفة صف فيها صف واحد، ومصفوفة عمود فيها عمود واحد، والصفرية كل عناصرها أصفار، والقطرية مربعة وفيها أصفار إلا القطر.",
      type: "list",
      items: [
        { en: "Row matrix: one row, any number of columns, order 1 × n.", ar: "مصفوفة صف: صف واحد وأي عدد أعمدة، رتبتها 1 × n." },
        { en: "Column matrix: one column, any number of rows, order m × 1.", ar: "مصفوفة عمود: عمود واحد وأي عدد صفوف، رتبتها m × 1. في الكتاب مكتوبة 1 × 3 وده غلط." },
        { en: "Zero matrix: every element is 0, square or not.", ar: "المصفوفة الصفرية: كل عناصرها أصفار، مربعة أو لأ." },
        { en: "Diagonal matrix: square, zeros off the diagonal, and at least one diagonal element is not zero.", ar: "القطرية: مربعة، أصفار بره القطر، وعنصر واحد على الأقل في القطر مش صفر." }
      ],
      whyEn: "The names come from the shape, not the numbers. That is why the order of a column matrix is m × 1 and never 1 × m.",
      whyAr: "الأسماء جاية من الشكل مش من الأرقام. عشان كده رتبة مصفوفة العمود m × 1 ومش 1 × m.",
      hint: "لو المصفوفة فيها صف واحد بس، فهي مصفوفة صف حتى لو فيه عشر أعمدة.",
      view: 1
    },
    {
      page: "ص 41",
      en: "Two matrices are equal if and only if they have the same order and every element equals the corresponding element.",
      ar: "مصفوفتين بيتساووا لو رتبتهم واحدة وكل عنصر بيساوي العنصر اللي في نفس مكانه في التانية. بنساوي عنصر بعنصر وبنطلع المعادلات.",
      math: "(2x+5 4; 3 3y+12) = (25 4; 3 y + 18)<br>x = 10 &nbsp; y = 3",
      whyEn: "Equality is element by element, so a single matrix equation turns into a small system of ordinary equations, one for each unknown cell.",
      whyAr: "التساوي عنصر بعنصر، فمعادلة مصفوفة واحدة بتتحول لنظام صغير من معادلات عادية، واحدة لكل خانة فيها مجهول.",
      hint: "ساوي الخانات اللي فيها المجهول بالخانات اللي في نفس المكان في المصفوفة التانية.",
      view: 2
    },
    {
      page: "ص 41",
      en: "Multiplying a real number by a matrix: multiply every element by that number.",
      ar: "ضرب عدد في مصفوفة: بتضرب العدد في كل عنصر، والرتبة بتفضل زي ما هي.",
      math: "2 × <span class='mat r3'><i>2</i><i>−1</i><i>3</i><i>1</i><i>4</i><i>0</i></span> = <span class='mat r3'><i>4</i><i>−2</i><i>6</i><i>2</i><i>8</i><i>0</i></span>",
      whyEn: "The number touches every cell, not just the first one. A forgotten cell is the most common mistake in this operation.",
      whyAr: "العدد بيلمس كل خانة، مش الأولى بس. نسيان خانة هو أشهر غلط في العملية دي.",
      hint: "عدّ الخانات قبل وبعد: نفس العدد. لو ناقصة خانة، يبقى فيه واحدة منسية.",
      view: 3
    },
    {
      page: "ص 41",
      en: "The transpose of a matrix A of order m × n is a matrix of order n × m: rows become columns in the same order. A square matrix is symmetric if A = At, and skew symmetric if A = −At.",
      ar: "المنقول: بتبدل الصفوف بالأعمدة بنفس الترتيب، فالمصفوفة اللي كانت m × n بتبقى n × m. والمربعة تكون متماثلة لو ساوت منقولها، ومخالفة لو ساوت سالب منقولها.",
      math: "A = <span class='mat r2'><i>2</i><i>5</i><i>7</i><i>3</i></span> ⇒ At = <span class='mat r2'><i>2</i><i>7</i><i>5</i><i>3</i></span>",
      whyEn: "The first row of A becomes the first column of At. Checking symmetry is then just comparing two matrices cell by cell.",
      whyAr: "أول صف في A بيبقى أول عمود في At. والكشف عن التماثل بيبقى مقارنة مصفوفتين خانة بخانة.",
      hint: "في المنقول، العنصر اللي في الصف i والعمود j بيروح للصف j والعمود i.",
      view: 4
    },
    {
      page: "ص 42",
      en: "Adding and subtracting matrices: they must have the same order, then add or subtract the corresponding elements.",
      ar: "الجمع والطرح: لازم نفس الرتبة، وبعدها بنجمع أو نطرح العناصر اللي في نفس المكان. لو الرتب مختلفة العملية مش ممكنة.",
      math: "<span class='mat r2'><i>1</i><i>3</i><i>5</i><i>0</i></span> + <span class='mat r2'><i>2</i><i>1</i><i>−3</i><i>2</i></span> = <span class='mat r2'><i>3</i><i>4</i><i>2</i><i>2</i></span><br><span class='mat r2'><i>1</i><i>3</i><i>5</i><i>0</i></span> − <span class='mat r2'><i>2</i><i>1</i><i>−3</i><i>2</i></span> = <span class='mat r2'><i>−1</i><i>2</i><i>8</i><i>−2</i></span>",
      whyEn: "In subtraction the second matrix is subtracted cell by cell, so a negative entry inside it flips sign again: 5 − (−3) = 8.",
      whyAr: "في الطرح المصفوفة التانية بتتطرح خانة بخانة، فالسالب جواها بيتقلب تاني: 5 − (−3) = 8.",
      hint: "شوف الرتبة الأول. لو مش متساوية، اكتب إن العملية مش ممكنة وخلاص.",
      view: 5
    },
    {
      page: "ص 42",
      en: "Multiplying matrices: the product AB is possible only when the number of columns of A equals the number of rows of B. An×m × Bm×L = Cn×L.",
      ar: "ضرب المصفوفات: ينفع بس لو عدد أعمدة الأولى = عدد صفوف التانية. والرتبة الناتجة بتاخد صفوف الأولى وأعمدة التانية.",
      math: "(2 × 3) × (3 × 2) = (2 × 2)",
      whyEn: "The two inner numbers must match and they disappear; the two outer numbers give the order of the answer. That is the fastest check there is.",
      whyAr: "الرقمين اللي في النص لازم يتساووا وبعدها بيختفوا، والرقمين اللي بره بيدّوا رتبة الناتج. ده أسرع اختبار.",
      hint: "اكتب الرتبتين جنب بعض: (n × m)(m × L). لو الرقمين اللي في النص مش زي بعض، الضرب مش ممكن.",
      view: 6
    },
    {
      page: "ص 42",
      en: "Example. Three soft drinks, four chocolate bars and two ice creams cost 6, 10 and 5 pounds. The total is (3 4 2) × <span class='mat r1'><i>6</i><i>10</i><i>5</i></span> = 68.",
      ar: "مثال: تلات مشروبات وأربع شوكولاتات وآيس كريمين. بنكتب الكميات في مصفوفة صف والأسعار في مصفوفة عمود، والضرب بيدي التكلفة الكلية.",
      math: "(3 4 2) × <span class='mat r1'><i>6</i><i>10</i><i>5</i></span> = 3×6 + 4×10 + 2×5 = 68",
      whyEn: "A row times a column is a single number: multiply matching entries and add. That is exactly the total cost.",
      whyAr: "صف في عمود بيدي رقم واحد: اضرب العناصر المتناظرة واجمع. وده بالظبط التكلفة الكلية.",
      hint: "صف × عمود = رقم. لو الناتج مصفوفة، يبقى فيه حاجة غلط في الشكل.",
      view: 7
    },
    {
      page: "ص 43",
      en: "The element in row r and column c of the product is the sum of the products of row r of A with column c of B.",
      ar: "كل خانة في الناتج بتتحسب من صف في الأولى وعمود في التانية: بضرب المتناظرين ونجمع. فمصفوفتين 2×2 بيدّوا 4 خانات، كل واحدة صف × عمود.",
      math: "<span class='mat r2'><i>2</i><i>1</i><i>3</i><i>4</i></span> × <span class='mat r2'><i>0</i><i>5</i><i>1</i><i>2</i></span> = <span class='mat r2'><i>1</i><i>12</i><i>4</i><i>23</i></span>",
      whyEn: "Row one with column one gives the top-left cell, row one with column two gives the top-right, and so on. Four products for a 2×2 answer.",
      whyAr: "الصف الأول مع العمود الأول بيدّي الخانة اللي فوق شمال، والصف الأول مع العمود التاني بيدّي اللي فوق يمين، وهكذا. أربع ضربات لإجابة 2×2.",
      hint: "حرّك صباعك على الصف الأول وعمود الناتج الأول في نفس الوقت. كل حركة = خانة.",
      view: 8
    },
    {
      page: "ص 44",
      en: "Exercise. If A = <span class='mat r2'><i>2</i><i>3</i><i>5</i><i>−1</i></span>, B = <span class='mat r2'><i>−2</i><i>1</i><i>2</i><i>3</i></span> and C = <span class='mat r2'><i>1</i><i>0</i><i>−3</i><i>2</i></span>, find A + B, B + C and A + B + C.",
      ar: "تمرين. بجمع المصفوفات خانة بخانة. والجمع ترابطي، فتقدر تجمع الأولى والتانية الأول وبعدها تضيف التالتة.",
      math: "A + B = <span class='mat r2'><i>0</i><i>4</i><i>7</i><i>2</i></span><br>B + C = <span class='mat r2'><i>−1</i><i>1</i><i>−1</i><i>5</i></span><br>A + B + C = <span class='mat r2'><i>−1</i><i>5</i><i>4</i><i>4</i></span>",
      whyEn: "Addition is element by element, so every answer has the same order as the three matrices: 2 × 2.",
      whyAr: "الجمع خانة بخانة، فكل إجابة ليها نفس رتبة التلات مصفوفات: 2 × 2.",
      hint: "اجمع الخانة اللي فوق شمال مع اللي فوق شمال، وهكذا. متجمعش صف مع عمود.",
      view: 9
    },
    {
      page: "ص 44",
      en: "Exercise. With the same matrices, find 2A + B − 2C and A − 3B.",
      ar: "تمرين. في التعبير الأول بنضرب الأول في 2 والتالت في 2 وبعدها نجمع ونطرح. وفي التاني بنضرب B في 3 ونطرح.",
      math: "2A + B − 2C = <span class='mat r2'><i>0</i><i>7</i><i>18</i><i>−3</i></span><br>A − 3B = <span class='mat r2'><i>8</i><i>0</i><i>−1</i><i>−10</i></span>",
      whyEn: "Do the scalar multiplications first, then add and subtract. Trying to do everything at once is where the signs get lost.",
      whyAr: "اعمل الضرب في العدد الأول، وبعدها اجمع واطرح. محاولة عمل كل حاجة مرة واحدة هي اللي بتضيّع الإشارات.",
      hint: "احسب 2A لوحده و2C لوحده الأول، وبعدها اطرح. خد بالك من −(−6).",
      view: 10
    },
    {
      page: "ص 44",
      en: "Exercise. Find x and y if (2 x + y; 5 3) = (2 7; x − y 3).",
      ar: "تمرين. مساواة مصفوفتين بتدي معادلتين: واحدة من الخانة اللي فيها x + y وواحدة من الخانة اللي فيها x − y.",
      math: "x + y = 7 &nbsp;and&nbsp; x − y = 5<br>⇒ x = 6, y = 1",
      whyEn: "Two unknowns need two equations, and the two matrix cells give exactly two. Adding the two equations eliminates y.",
      whyAr: "مجهولين محتاجين معادلتين، والخانتين بيدّوا اتنين بالظبط. جمع المعادلتين بيشيل y.",
      hint: "اجمع المعادلتين تطلع 2x، وبعدها عوّض في واحدة منهم تجيب y.",
      view: 11
    },
    {
      page: "ص 44",
      en: "Check yourself. Which of these products is possible: (2 × 3)(3 × 2), (2 × 3)(2 × 3), (3 × 1)(1 × 3)?",
      ar: "اختبر نفسك. الضرب ينفع لو عدد أعمدة الأولى = عدد صفوف التانية. الأول ينفع، والتاني لأ، والتالت ينفع.",
      math: "(2×3)(3×2) = 2×2 ✓<br>(2×3)(2×3) ✗<br>(3×1)(1×3) = 3×3 ✓",
      whyEn: "Only the inner numbers decide. The answer's order is the two outer numbers, and it tells you how many cells the result will have.",
      whyAr: "الرقمين اللي في النص هما اللي بيقرروا. ورتبة الناتج هي الرقمين اللي بره، وهي اللي بتقولك الناتج هيبقى كام خانة.",
      hint: "اكتب الرتبتين ورا بعض. لو الرقم التاني في الأولى مش زي الأول في التانية، يبقى الضرب مرفوض.",
      view: 12
    }
  ],

  chips: function(k){
    return { add: k === 5 || k >= 9, mul: k >= 6 && k <= 8 };
  }
};
