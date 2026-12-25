/* Mathy — lesson 9-7: content only (meta + steps). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["9-7"] = {
  id: "9-7",
  steps: [
    {
      page: "ص 22",
      en: "Most practical problems are really asking for the biggest or the smallest of something: the most volume, the least cost, the shortest ladder. The calculus is the same as in the last four lessons; the new part is turning the words into a function.",
      ar: "معظم المسائل العملية بتسأل عن أكبر حاجة أو أصغر حاجة: أكبر حجم، أقل تكلفة، أقصر سلم. التفاضل هو هو زي الأربع دروس اللي فاتوا؛ الجديد هو تحويل الكلام لدالة.",
      whyEn: "The derivative can only work on a function. Until the sentence becomes a formula in one variable, there is nothing to differentiate.",
      whyAr: "المشتقة بتشتغل على دالة بس. وطول ما الجملة مش بقت صيغة في متغيّر واحد، مفيش حاجة تشتقها.",
      hint: "اقرا المسألة واسأل: إيه اللي مطلوب يكون أكبر أو أصغر؟ ده اللي هتبني عليه الدالة.",
      view: 0
    },
    {
      page: "ص 22",
      en: "Five steps work on almost every problem of this type.",
      ar: "خمس خطوات بتشتغل مع تقريبًا كل مسألة من النوع ده.",
      type: "list",
      items: [
        { en: "Name the quantity you want to maximise or minimise.", ar: "سمّي الكمية اللي عايز تكبّرها أو تصغّرها." },
        { en: "Name the unknowns and write the relation between them.", ar: "سمّي المجاهيل واكتب العلاقة بينهم." },
        { en: "Use the relation to leave the target in one variable only.", ar: "استخدم العلاقة عشان تسيب الكمية في متغيّر واحد بس." },
        { en: "Differentiate, solve = 0, and check it is a maximum or a minimum.", ar: "اشتق، ساوي بصفر، وتأكد إنها عظمى ولا صغرى." },
        { en: "Answer the question that was asked, with units.", ar: "رد على السؤال اللي اتسأل، بالوحدات." }
      ],
      whyEn: "Step three is the one students skip. Without it the derivative has two variables and cannot be solved.",
      whyAr: "الخطوة التالتة هي اللي الطلبة بينسوها. من غيرها المشتقة فيها متغيّرين ومش هتنفع تتحل.",
      hint: "لو لقيت نفسك بتشتق حاجة فيها x و h مع بعض، يبقى لسه محتاج الخطوة التالتة.",
      view: 0
    },
    {
      page: "ص 22",
      en: "Example 1. A manufacturer wants an open box with a square base and a surface area of 108 cm². What dimensions give the largest volume?",
      ar: "مثال 1. مصنع عايز صندوق مفتوح قاعدته مربعة ومساحة سطحه 108 سم². إيه الأبعاد اللي بتدي أكبر حجم؟",
      html: '<div class="math" dir="ltr">V = x²h &nbsp;&nbsp;&nbsp; x² + 4xh = 108</div>',
      whyEn: "The base is a square of side x, so the volume is x²h and the surface is the base plus the four sides. The box is open, so there is no top to count.",
      whyAr: "القاعدة مربع ضلعه x، فالحجم x²h والمساحة هي القاعدة زائد الأربع أوجه. الصندوق مفتوح، فمفيش غطا يتحسب.",
      hint: "المساحة = القاعدة + 4 أوجه جانبية. الغطا مش موجود لأن الصندوق مفتوح.",
      view: 1
    },
    {
      page: "ص 22",
      en: "Take h from the surface relation and put it into the volume. Now the volume is a function of x alone, and the problem is a normal one.",
      ar: "خد h من علاقة المساحة وحطها في الحجم. دلوقتي الحجم بقى دالة في x لوحدها، والمسألة بقت عادية.",
      math: "h = (108 − x²) / (4x)<br>V(x) = 27x − x³/4",
      whyEn: "This is step three in action. The surface condition is what makes the problem solvable; without it, every x could go with any h.",
      whyAr: "دي الخطوة التالتة بتشتغل. شرط المساحة هو اللي بيخلي المسألة قابلة للحل؛ من غيره كل x ينفع مع أي h.",
      hint: "عوّض h في V = x²h، وبسّط: x² × (108 − x²)/(4x) = (108x − x³)/4.",
      view: 2
    },
    {
      page: "ص 23",
      en: "Differentiate the volume and set it to zero. x = −6 comes out as well, and it is refused because a length cannot be negative.",
      ar: "اشتق الحجم وساويه بصفر. بيطلع كمان x = −6، وبنرفضها لأن الطول ما ينفعش يكون سالب.",
      math: "V′(x) = 27 − 3x²/4 = 0<br>x² = 36 &nbsp;⇒&nbsp; x = 6 or x = −6 (refused)",
      whyEn: "The algebra does not know that x is a length. Rejecting the negative root is part of the problem, not of the differentiation.",
      whyAr: "الجبر مش عارف إن x طول. رفض الجذر السالب جزء من المسألة، مش من الاشتقاق.",
      hint: "27 − 3x²/4 = 0 يعني 3x²/4 = 27، يعني x² = 36.",
      view: 3
    },
    {
      page: "ص 23",
      en: "Check that x = 6 really gives a maximum. The second derivative is negative there, so the volume is largest at x = 6, and then h = 3.",
      ar: "اتأكد إن x = 6 بتدي عظمى فعلًا. المشتقة التانية سالبة عندها، فالحجم أكبر ما يمكن عند x = 6، وبعدها h = 3.",
      math: "V″(x) = −3x/2 &nbsp;⇒&nbsp; V″(6) = −9 &lt; 0<br>x = 6 cm , h = 3 cm , V = 108 cm³",
      whyEn: "A negative second derivative means the curve is convex upward there, which is a peak. The answer also has to be written with its units.",
      whyAr: "المشتقة التانية السالبة معناها المنحنى مقعر لأعلى عندها، وده قمة. والإجابة لازم تتكتب بوحداتها كمان.",
      hint: "بعد ما تجيب x، ارجع لعلاقة h وعوّض. متنساش تكتب سم.",
      view: 4
    },
    {
      page: "ص 23",
      en: "Example 2. A wall 2 m high stands 2 m away from a house. Find the shortest ladder that can reach the ground outside the wall and the house behind it, resting on the wall.",
      ar: "مثال 2. حيطة ارتفاعها 2 متر وبعيدة 2 متر عن بيت. هات أقصر سلم ممكن يوصل من الأرض برّه الحيطة للبيت اللي وراها، وبيتسند على الحيطة.",
      html: '<div class="math" dir="ltr">L² = (x + 2)² + y²</div>',
      whyEn: "The ladder is the hypotenuse of a right triangle whose base is x + 2 and whose height is y. Minimising L is the same as minimising L², and L² has no square root to differentiate.",
      whyAr: "السلم هو وتر مثلث قايم قاعدته x + 2 وارتفاعه y. تصغير L هو نفسه تصغير L²، وL² مفيهاش جذر تشتقه.",
      hint: "بص على الرسم: القاعدة = المسافة من الحيطة (x) + 2. الارتفاع = y.",
      view: 5
    },
    {
      page: "ص 23",
      en: "The similar triangles give y in terms of x. Put it in, and the ladder length is a function of one variable.",
      ar: "المثلثين المتشابهين بيدّوا y بدلالة x. حطها جوّه، ويبقى طول السلم دالة في متغيّر واحد.",
      math: "y = 2 + 4/x<br>L² = (x + 2)² + (2 + 4/x)²",
      whyEn: "The two triangles share an angle at the foot of the ladder, so their sides are proportional. That proportion is the constraint, exactly like the 108 cm² was in the box.",
      whyAr: "المثلثين ليهم زاوية مشتركة عند قاعدة السلم، فأضلاعهم متناسبة. التناسب ده هو القيد، بالظبط زي 108 سم² في مسألة الصندوق.",
      hint: "y/2 = (x+2)/x، منها y = 2 + 4/x. جرّبها عند x = 2 تطلع y = 4.",
      view: 6
    },
    {
      page: "ص 23",
      en: "Differentiate L², set it to zero, and x = 2. Then y = 4 and the shortest ladder is 4√2 metres.",
      ar: "اشتق L²، ساويها بصفر، وتطلع x = 2. وبعدها y = 4 وأقصر سلم 4√2 متر.",
      math: "(d/dx)L² = 2(x + 2)(1 − 8/x³) = 0<br>x = 2 &nbsp;⇒&nbsp; y = 4 &nbsp;⇒&nbsp; L = 4√2",
      whyEn: "x = −2 is refused for the same reason as before, and the negative root of the length is refused too: a ladder has a length, not a signed length.",
      whyAr: "x = −2 مرفوضة لنفس السبب اللي فات، والجذر السالب للطول مرفوض كمان: السلم ليه طول، مش طول بإشارة.",
      hint: "1 − 8/x³ = 0 يعني x³ = 8. وخد الجذر الموجب للطول.",
      view: 7
    },
    {
      page: "ص 22–24",
      en: "The lesson in one card.",
      ar: "الدرس في كارت واحد.",
      html: '<ul class="recap">' +
        '<li><span class="k">أول خطوة</span><span class="v">الكمية المطلوب تكبيرها أو تصغيرها</span></li>' +
        '<li><span class="k">القيد</span><span class="v">معادلة من كلام المسألة</span></li>' +
        '<li><span class="k">الهدف</span><span class="v">دالة في متغيّر واحد</span></li>' +
        '<li><span class="k">الحل</span><span class="v">اشتق = 0 ثم تحقق</span></li>' +
        '<li><span class="k">الرفض</span><span class="v">الطول السالب مرفوض</span></li>' +
        '<li><span class="k">الإجابة</span><span class="v">بالوحدات</span></li>' +
      '</ul>',
      whyEn: "Every problem in the exercise is one of these two shapes: a box or a ladder. Recognise the shape, and the algebra is the same each time.",
      whyAr: "كل مسألة في التمرين واحدة من الشكلين دول: صندوق أو سلم. اعرف الشكل، والجبر هو هو كل مرة.",
      hint: "لو المسألة عن مساحة أو حجم، فكر في القيد زي مساحة السطح. ولو عن طول، فكر في فيثاغورس.",
      view: 7
    }
  ]
};
