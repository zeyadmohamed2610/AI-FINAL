import type { LectureData } from '../types/course';

export const LECTURES_PART_2: LectureData[] = [
  {
    id: 'lec-5',
    slug: 'lecture-5',
    number: 5,
    displayLabel: 'المحاضرة 5',
    title: 'الاستدلال الاحتمالي واتخاذ القرار تحت عدم اليقين',
    englishTitle: 'Probabilistic Reasoning & Decision Making',
    subtitle: 'ليه المنطق الثابت مش كفاية؟ نظرية Bayes، شجرة الاحتمالات، Bayesian Networks، HMMs، و PGMs',
    slideCount: 22,
    readTimeMin: 14,
    labBadge: 'حاسبة نظرية بايز التفاعلية',
    summary: 'في الحقيقة الداتا دايماً ناقصة أو فيها تشويش! بدل ما نقول "أه" أو "لأ" بعند، بنستخدم نظرية الاحتمالات و Bayes عشان نحدّث قناعاتنا كل ما يجيلنا دليل جديد. وكمان هوريك غلطة حسابية في السلايد لازم تخلي بالك منها.',
    lectureGoal: 'إنك تفهم إزاي الـ AI بيتصرف بعقلانية لما المعلومة تكون مش أكيدة، وتتقن حساب Bayes’ Theorem بإيدك، وتفرّق بسهولة بين Bayesian Networks و HMMs و PGMs.',
    englishGoal: 'Understand how AI reasons under uncertainty using probability, apply Bayes’ theorem step-by-step, and distinguish between Bayesian Networks, HMMs, and PGMs.',
    outcomes: [
      'تفهم ليه المنطق الحتمي (Deterministic Logic) مش كفاية في البيئات غير المؤكدة.',
      'تشرح المفاهيم الأربعة: الاحتمال، Bayes’ Theorem، الاحتمال الشرطي، و Random Variables.',
      'تحسب الـ Posterior probability P(A|B) بخطوات واضحة ومتمشيش ورا فخ الـ False Positive.',
      'تفرّق بين Bayesian Networks و Hidden Markov Models (HMMs) و PGMs.',
      'تعرف أهم التطبيقات والتحديات اللي بتواجه Probabilistic Reasoning.'
    ],
    englishOutcomes: [
      'Explain why deterministic logic fails under incomplete or noisy information.',
      'Define probability, Bayes’ theorem, conditional probability, and random variables.',
      'Compute posterior probability P(A|B) and avoid the base-rate / false-positive fallacy.',
      'Differentiate between Bayesian Networks, Hidden Markov Models (HMMs), and PGMs.',
      'Identify core real-world applications and challenges of probabilistic reasoning.'
    ],
    temsahTricks: [
      {
        title: 'فخ دقة التحليل (Base-Rate Fallacy)',
        text: 'لو المرض نادر (1%) والتحليل دقته 90% ونسبة الـ False Positive 5%، النتيجة مش 90% أبداً! الـ 99% السليمة هتطلعلك إيجابيات كاذبة (0.0495) أكتر بكتير من المرضى الحقيقيين (0.009)، فالمقام P(B) = 0.0585 والاحتمال الفعلي 15.38% بس.',
        englishHint: 'Even a 90% accurate test yields only 15.38% posterior when disease prevalence is 1% and false positive rate is 5%.'
      },
      {
        title: 'الرقم الغلط في سلايد 10',
        text: 'سلايد 10 كتبت 0.0595 و 15.1% بالغلط في الرسمة، بينما المعادلة الصح في سلايد 12 هي P(B) = 0.0585 و P(A|B) = 15.38%. في الامتحان اكتب خطوات الحساب كاملة عشان تضمن الدرجة كاملة.',
        englishHint: 'Slide 10 diagram has a typo (0.0595 / 15.1%); always derive P(B) = 0.0585 and P(A|B) = 15.38%.'
      }
    ],
    sections: [
      {
        id: 'lec5-why',
        number: '01',
        title: 'ليه بنحتاج الاستدلال الاحتمالي في الـ AI؟',
        englishSubtitle: 'Reasoning Under Uncertainty',
        intro: 'الذكاء الاصطناعي غالباً شغال في بيئات معلوماتها ناقصة أو غامضة أو بتتغير باستمرار. في المواقف دي المنطق القطعي (صح/غلط بس) بيعجز! فنظرية الاحتمالات بتدينا أداة نقيس بيها "عدم اليقين" (Uncertainty) ونحدّث توقعاتنا كل ما يظهر دليل جديد.',
        bullets: [
          { lead: 'تعلم الآلة (Machine Learning):', text: 'يتعلم من داتا ناقصة أو فيها ضوضاء (Noisy) ويحسّن توقعاته مع الوقت.' },
          { lead: 'الروبوتات (Robotics):', text: 'تتحرك وتعرف مكانها في بيئات ديناميكية وغير متوقعة.' },
          { lead: 'معالجة اللغة (NLP):', text: 'تفهم كلام البشر الغامض واللي معناه بيتغير حسب السياق.' },
          { lead: 'اتخاذ القرار (Decision Making):', text: 'يقارن النتايج المحتملة ويختار أحسن قرار بناءً على نسبة حدوث كل احتمال.' }
        ]
      },
      {
        id: 'lec5-concepts',
        number: '02',
        title: 'الأربع مفاهيم الأساسية + نظرية بايز (Bayes’ Theorem)',
        englishSubtitle: 'Probability, Bayes, Conditional Probability & Random Variables',
        intro: 'فكر في بايز كقاعدة للإجابة على سؤال واحد: «بعد ما شفت دليل جديد، كام احتمال الفرضية تكون صح؟» امسك ورقة وقلم عشان دي أهم معادلة في المحاضرة كلها:',
        formula: {
          expression: 'P(A | B) = [ P(B | A) · P(A) ] / P(B)',
          explanation: 'P(A|B) = الإجابة اللي وراها: احتمال الفرضية A بعد رؤية الدليل B · P(A) = اعتقادنا الأولي قبل الدليل · P(B|A) = احتمال ظهور الدليل لو الفرضية صحيحة · P(B) = احتمال ظهور الدليل في كل الحالات'
        },
        bullets: [
          { lead: '1. الاحتمال (Probability):', text: 'رقم بين 0 (مستحيل) و 1 (مؤكد). مثال: احتمال ظهور الصورة في عملة = 0.5 (50%).' },
          { lead: '2. الاحتمال الشرطي P(A|B):', text: 'احتمال تكون A صحيحة بشرط إن B حصل. مثال: احتمال المطر مع وجود سحاب أكبر من احتمال المطر من غير أي دليل.' },
          { lead: '3. Prior P(A):', text: 'اعتقادنا قبل الدليل. في مثال المرض: احتمال الشخص مريض أصلاً هو 1%.' },
          { lead: '4. Likelihood P(B|A):', text: 'لو فرضية المرض صحيحة، احتمال التحليل يطلع إيجابي هو 90%.' },
          { lead: '5. Marginal P(B):', text: 'إحنا بنقسم على احتمال ظهور الدليل بكل أشكالهم: مرضى طلعوا إيجابي + سليمين طلعوا إيجابي كاذب.' },
          { lead: '6. Posterior P(A|B):', text: 'الجواب النهائي بعد تحديث الاعتقاد بالدليل. ده الرقم اللي بنحافظ عليه ولا نقول إن الدليل نفسه معناها النتيجة أكيدة.' }
        ],
        callout: {
          kind: 'trap',
          title: 'فهم P(B) بلغة سهلة',
          text: 'P(B) معناها سؤال بسيط: «من غير ما نعرف الشخص مريض ولا سليم، كام احتمال التحليل يطلع إيجابي؟» عشان كده نجمع الطريقين الممكنة: مريض وإيجابي، وسليم وإيجابي كاذب.'
        }
      },
      {
        id: 'lec5-worked-example',
        number: '03',
        title: 'المسألة المشهورة (اختبار المرض النادر) — وجرّبها بنفسك!',
        englishSubtitle: 'Interactive Bayes’ Theorem Calculator & Tree Diagram',
        intro: 'مثال بس بنقشه خطوة خطوة: عندنا مرض نادر في 1% من الناس. التحليل يكشف 90% من المرضى، لكنه يعطي نتيجته إيجابية كاذبة بنسبة 5% عند السليمين. لو النتيجة إيجابية، هل الخطر 90%؟ لا. نحلل المسألة كأننا عندنا 1000 شخص:',
        paragraphs: [
          'الخطوة 1: تقريبًا 10 مرضى و990 سليماً. من الـ10 المرضى، التحليل يكتشف 9 تقريبًا. ومن الـ990 السليمين، 5% منهم يطلعوا إيجابي كاذب: 49.5 شخص.',
          'الخطوة 2: إجمالي الإيجابيات ≈ 9 + 49.5 = 58.5 من 1000. النسبة الكلية للإيجابي 58.5 ÷ 1000 = 0.0585.',
          'الخطوة 3: الخطر الحقيقي عند شخص إيجابي = الإيجابيات الحقيقية 9 ÷ كل الإيجابيات 58.5 = 0.1538 تقريبًا، يعني 15.38% فقط.',
          'السبب: نسبة المرضى الأصلية صغيرة، وعدد السليمين كبير؛ لذلك الإيجابيات الكاذبة من السليمين ممكن تغلب الإيجابيات الحقيقية من المرضى.'
        ],
        interactiveLab: 'bayes',
        callout: {
          kind: 'trap',
          title: '🚨 تريكة امتحان وملاحظة ذكية على أرقام السلايد (10 و 12)!',
          text: 'إيجابي حقيقي: 0.90 × 0.01 = 0.009. إيجابي كاذب: 0.05 × 0.99 = 0.0495. إجمالي الإيجابيات P(B): 0.009 + 0.0495 = 0.0585. النتيجة النهائية P(A|B): 0.009 ÷ 0.0585 ≈ 0.1538 = 15.38%. سلايد 10 فيه خطأ مكتوب 0.0595 و15.1%؛ الإجابة الدقيقة هي 0.0585 و15.38%.'
        }
      },
      {
        id: 'lec5-models',
        number: '04',
        title: 'أنواع النماذج الاحتمالية (Bayesian Networks, HMMs, PGMs)',
        englishSubtitle: 'Probabilistic Graphical Models',
        intro: 'عشان نمثل العلاقات الاحتمالية بين متغيرات كتيرة من غير ما نتوه في الجداول، العلماء بيرسموها كجرافات (Graphs):',
        diagram: {
          key: 'bayes',
          title: 'شبكة بايز (Bayesian Network) ونموذج ماركوف المخفي (HMM)',
          caption: 'على الشمال: شبكة بايز DAG بتوضح تأثير Weather على Sprinkler و Rain وبالتالي على Wet Grass. على اليمين: HMM فيه حالات مخفية (S1→S2→S3 زي الطقس الحقيقي) بتولّد ملاحظات ظاهرة (O1, O2, O3 زي قراءة الحرارة).',
          alt: 'مخطط مقارنة بين شبكة بايز ونموذج ماركوف المخفي'
        },
        table: {
          caption: 'ملخص الفروق بين النماذج التلاتة (من سلايد 15)',
          headers: ['النموذج (Model)', 'الفكرة الأساسية', 'إيه المخفي (Hidden)؟', 'أشهر الاستخدامات'],
          rows: [
            ['Bayesian Networks', 'جراف موجّه (DAG) بيوضح اعتماديات المتغيرات بالاحتمالات.', 'مفيش حالات مخفية بالضرورة', 'التشخيص الطبي، اتخاذ القرار'],
            ['Hidden Markov Models (HMMs)', 'توسيع لنموذج ماركوف بإضافة حالات مخفية بنستنتجها من الملاحظات.', 'الحالات المخفية (S₁, S₂, S₃)', 'التعرف على الكلام، المعلوماتية الحيوية، التتبع'],
            ['Probabilistic Graphical Models (PGMs)', 'الإطار العام اللي بيجمع Bayesian (موجّهة) و Markov Networks (غير موجّهة).', 'يعتمد على نوع الموديل', 'أنظمة AI المعقدة، كشف السبام (كلمات/روابط/مرسل)']
          ]
        }
      },
      {
        id: 'lec5-techniques',
        number: '05',
        title: 'التقنيات المستخدمة + إزاي ده بيقوّي أنظمة AI؟',
        englishSubtitle: 'Techniques & 4 Enhancements',
        intro: 'بنشتغل في المجال ده بـ 3 تقنيات رئيسية، وبـ 4 فوائد عملية واضحة:',
        bullets: [
          { lead: '1. Probabilistic Inference (الاستدلال الاحتمالي):', text: 'حساب احتمالات الأحداث من الأدلة بطرق دقيقة أو تقريبية زي Variable Elimination و Markov Chain Monte Carlo (MCMC).' },
          { lead: '2. Parameter Learning (تعلم المعاملات):', text: 'تقدير معاملات الموديل من الداتا بطرق زي Maximum Likelihood Estimation (MLE) و Bayesian Estimation.' },
          { lead: '3. Decision Making Under Uncertainty:', text: 'اختيار أفضل فعل بناءً على النتائج المتوقعة — زي POMDPs (Partially Observable Markov Decision Processes) لما المعلومات تكون ناقصة.' }
        ],
        table: {
          caption: 'أربع طرق الاستدلال الاحتمالي بيحسّن بيها الـ AI (سلايد 18–19)',
          headers: ['الميزة', 'مثال سريع من السلايد'],
          rows: [
            ['1. Quantifying Uncertainty', 'بدل ما يقولك "أه هتمطر"، يقولك "في احتمال 60% تمطر بكرة".'],
            ['2. Reasoning with Evidence', 'أول ما تظهر سحب غامقة (دليل جديد)، يحدّث الاحتمال من 60% لـ 80%.'],
            ['3. Learning from Past Experiences', 'يتحسن مع البيانات التاريخية واتجاهات الفصول.'],
            ['4. Effective Decision-Making', 'يقارن الخيارات (خد شمسية ولا خطط لخروجة) ويختار أفضل قرار تحت عدم اليقين.']
          ]
        }
      },
      {
        id: 'lec5-apps-challenges',
        number: '06',
        title: 'التطبيقات الواقعية والتحديات الأربعة',
        englishSubtitle: 'Applications & Challenges',
        intro: 'فين بنشوف الاستدلال الاحتمالي في الحياة العملية؟ وإيه المشاكل اللي بتقابله؟',
        table: {
          caption: 'تطبيقات وتحديات المحاضرة 5 (سلايد 20–21)',
          headers: ['التطبيقات (Applications)', 'التحديات (Challenges)'],
          rows: [
            ['التشخيص الطبي (Medical Diagnosis): أعراض + تحاليل لتقدير احتمال المرض.', 'التعقيد الحسابي (Computational Complexity): الحسابات بتغلى مع زيادة المتغيرات.'],
            ['تحديد موقع الروبوت (Robot Localization): استشعار ضوضائي لتحديث المكان.', 'داتا ناقصة أو متحيزة (Uncertain or Biased Data): نتايج احتمالية غير دقيقة.'],
            ['اللغة والكلام (Speech & NLP): معالجة الغموض بين الكلمات والمعاني.', 'افتراضات الموديل (Model Assumptions): لو العلاقة المفترضة غلط، الدقة بتقع.'],
            ['تقييم المخاطر (Risk Assessment): كشف الاحتيال والخسائر المالية.', 'قابلية التفسير (Interpretability): صعب تفهم الموديل المعقد وصل للرقم ده إزاي.']
          ]
        }
      }
    ],
    keyTakeaways: [
      'الاحتمالات بتحل مشكلة المعلومات الناقصة والغامضة اللي المنطق الثابت بيعجز قدامها.',
      'P(A|B) = [P(B|A) · P(A)] / P(B) — ومتنساش تحسب P(B) كجمع فرعي الإيجابي الحقيقي والكاذب!',
      'في مثال المرض النادر: 1% إصابة + 90% حساسية + 5% خطأ كاذب → P(B)=0.0585 → احتمال المرض الفعلي 15.38% فقط!',
      'Bayesian Networks = جراف موجه | HMMs = حالات مخفية + ملاحظات | PGMs = الإطار العام الشامل.',
      'أهم 3 تقنيات: Inference (MCMC / Variable Elimination)، Parameter Learning (MLE)، و POMDPs.'
    ],
    reviewQuestions: [
      {
        q: 'ليه في مسألة المرض النادر النتيجة طلعت 15.38% بس رغم إن دقة التحليل 90%؟',
        englishQ: 'Why is P(Disease | Positive) only 15.38% even though the test sensitivity is 90%?',
        a: 'لأن المرض نادر جداً (1%) فعدد السليمين كبير أوي، فالإيجابيات الكاذبة منهم بتغلب الإيجابيات الحقيقية.',
        answerPoints: [
          { label: 'P(A ∩ B)', text: 'المرضى الحقيقيين اللي طلعوا إيجابي = 0.90 × 0.01 = 0.009.' },
          { label: 'P(¬A ∩ B)', text: 'السليمين اللي طلعوا إيجابي كاذب (False Positive) = 0.05 × 0.99 = 0.0495.' },
          { label: 'P(B)', text: 'إجمالي أي حد يطلع إيجابي = 0.009 + 0.0495 = 0.0585.' },
          { label: 'P(A|B)', text: 'الاحتمال الفعلي للمرض = 0.009 / 0.0585 ≈ 0.1538 (15.38%).' }
        ]
      },
      {
        q: 'إيه الفرق الأساسي بين Bayesian Network و HMM؟',
        englishQ: 'What is the main difference between a Bayesian Network and an HMM?',
        a: 'الاثنين Graphical Models، لكن الـ HMM متخصصة في السلاسل الزمنية ذات الحالات المخفية.',
        answerPoints: [
          { label: 'Bayesian Network', text: 'جراف موجّه بدون حلقات (DAG) يمثّل الاعتماديات بين متغيرات معروفة، بدون شرط وجود حالات مخفية زمنية.' },
          { label: 'HMM', text: 'سلسلة زمنية فيها حالات مخفية (S₁ → S₂ → S₃) بنستنتجها من ملاحظات ظاهرة (O₁, O₂, O₃).' }
        ]
      },
      {
        q: 'إيه المقصود بـ POMDPs و MCMC في المحاضرة؟',
        englishQ: 'What are MCMC and POMDPs used for in probabilistic AI?',
        a: 'كل واحدة بتحل جزء مختلف من شغل الاستدلال واتخاذ القرار تحت عدم اليقين.',
        answerPoints: [
          { label: 'MCMC', text: 'Markov Chain Monte Carlo — طريقة تقريبية لحساب الاحتمالات في النماذج المعقدة.' },
          { label: 'POMDPs', text: 'Partially Observable Markov Decision Processes — لاتخاذ قرارات لما حالة النظام متبقاش مكشوفة بالكامل.' }
        ]
      }
    ]
  },

  {
    id: 'lec-7',
    slug: 'lecture-7',
    number: 7,
    displayLabel: 'المحاضرة 7',
    title: 'مقدمة في تعلم الآلة (Introduction to Machine Learning)',
    englishTitle: 'Introduction to Machine Learning',
    subtitle: 'البرمجة التقليدية vs ML، Supervised vs Unsupervised، Classification vs Regression، وبيئة Python & scikit-learn',
    slideCount: 49,
    readTimeMin: 18,
    labBadge: 'تمرين تصنيف أنواع التعلم',
    summary: 'دي البوابة الحقيقية للشغل العملي في ML! هتفهم الفرق بين كتابة Rules بإيدك وبين تدريب Model من الداتا، هتشوف خريطة كل خوارزميات ML، وتتعلّم تظبّط بيئة Python و Jupyter و scikit-learn بأوامر شغالة من أول مرة.',
    lectureGoal: 'إنك تعرف إمتى تستخدم Machine Learning بدل البرمجة العادية، وتختار صح بين Supervised و Unsupervised (وبين Classification و Regression)، وتقدر تشغّل أول موديل في scikit-learn.',
    englishGoal: 'Distinguish ML from traditional programming, choose between Supervised (Classification/Regression) and Unsupervised methods, and run your first scikit-learn pipeline.',
    outcomes: [
      'تفرّق بين Traditional Programming و ML وعلاقة AI > ML > Deep Learning.',
      'تحدد عناصر أي مسألة ML: Dataset, Sample, Feature (X), Label (y), Algorithm, Model.',
      'تشرح دورة عمل ML الستة (Define → Collect → Prepare → Train → Evaluate → Use & Monitor).',
      'تفرّق بين Supervised و Unsupervised و Semi-supervised و Reinforcement Learning.',
      'تفهم الـ Responsible Use (الارتباط ≠ السببية، التحيز، الخصوصية، الإشراف البشري).',
      'تجهّز بيئة Python (.venv) أو Google Colab وتشغّل أول DecisionTreeClassifier.'
    ],
    englishOutcomes: [
      'Compare traditional programming vs. ML and understand AI > ML > Deep Learning.',
      'Identify the 6 building blocks: Dataset, Sample, Feature (X), Label (y), Algorithm, Model.',
      'Walk through the 6-step iterative ML workflow.',
      'Distinguish Supervised, Unsupervised, Semi-supervised, and Reinforcement Learning.',
      'Apply responsible ML practices (Correlation ≠ Causation, bias, privacy, human oversight).',
      'Set up a Python virtual environment (.venv) and train a baseline DecisionTreeClassifier.'
    ],
    temsahTricks: [
      {
        title: 'خدعة اسم Logistic Regression',
        text: 'رغم إن اسمها فيه كلمة Regression، هي خوارزمية Classification مش Regression! بتتوقع احتمالية الانتماء لفئة (زي Spam / Not Spam أو Disease / Healthy).',
        englishHint: 'Despite its name, Logistic Regression is a Classification algorithm, not Regression.'
      },
      {
        title: 'Probability ≠ Diagnosis & Accuracy Trap',
        text: 'لو الموديل طلع 60% مرض، ده احتمال مش تشخيص نهائي! والقرار بيتحدد حسب الـ Threshold. وكمان Accuracy لوحدها مضللة جداً لو الداتا غير متوازنة (Imbalanced Classes).',
        englishHint: 'Model probability is not a diagnosis — it depends on the threshold. Accuracy alone can mislead on imbalanced datasets.'
      }
    ],
    sections: [
      {
        id: 'lec7-what-is-ml',
        number: '01',
        title: 'إيه هو تعلم الآلة (ML)؟ وإيه فرقه عن البرمجة التقليدية؟',
        englishSubtitle: 'Traditional Programming vs. Machine Learning',
        intro: 'بدل ما المبرمج يكتب القواعد كلها بإيده (زي سعر الدواء × الكمية)، بنسيب الخوارزمية تتعلم الأنماط من أمثلة تاريخية وبعدين تتنبأ لحالات جديدة. بس خد بالك: الموديل بيلقط أنماط، مش بيفهم الأسباب الحقيقية ولا بيضمن الحقيقة 100%!',
        table: {
          caption: 'مقارنة البرمجة التقليدية مع Machine Learning (سلايد 6)',
          headers: ['البرمجة التقليدية (Traditional)', 'تعلم الآلة (Machine Learning)'],
          rows: [
            ['الإنسان يكتب قواعد صريحة (Explicit rules).', 'الإنسان يقدّم أمثلة + طريقة تعلم (Learning method).'],
            ['Rules + Input Data → Program → Output', 'Training Data + Algorithm → Trained Model، وبعدين New Input + Model → Prediction'],
            ['مثال: حساب إجمالي سعر دواء = سعر الوحدة × الكمية.', 'مثال: توقع هل مريض ممكن يفوّت ميعاد تجديد دواه بناءً على تاريخه.']
          ]
        }
      },
      {
        id: 'lec7-map-and-blocks',
        number: '02',
        title: 'مكان ML جوه AI + خريطة طرق تعلم الآلة التفاعلية',
        englishSubtitle: 'AI > ML > Deep Learning & ML Methods Tree',
        intro: 'دي الخريطة التفاعلية الدقيقة لكل خوارزميات المحاضرة (مبنية بالكود كـ SVG تفاعلي نضيف عشان متكونش فيها أي غلطات!). اضغط على أي فرع عشان تشوف شرحه:',
        diagram: {
          key: 'ml-map-svg',
          title: 'تداخل AI > ML > Deep Learning + شجرة اختيار الطريقة المناسبة',
          caption: 'السؤال الذهبي اللي بتبدأ بيه دايماً: هل عندك Labels (إجابات صحيحة) في الداتا ولا لأ؟',
          alt: 'مخطط تفاعلي لعلاقة AI و ML و Deep Learning وشجرة اختيار خوارزميات تعلم الآلة'
        },
        table: {
          caption: 'الـ 6 لبنات الأساسية لأي مسألة ML مع مثال الأمن السيبراني (سلايد 8–10)',
          headers: ['المصطلح', 'معناه بالبلدي', 'مثال جدول تسجيل الدخول'],
          rows: [
            ['Dataset', 'مجموعة الأمثلة والسجلات كلها.', 'كل صفوف تسجيل الدخول (L001..L004).'],
            ['Sample / Observation', 'صف واحد أو حالة واحدة.', 'سجل الدخول L002.'],
            ['Feature (X)', 'المدخلات اللي الموديل بيتعلم منها.', 'Login hour (02:40), Failed attempts (8), New device (Yes).'],
            ['Label / Target (y)', 'الإجابة الصحيحة اللي عايزين نتنبأ بيها.', 'Login label (Legitimate / Suspicious).'],
            ['Algorithm', 'طريقة التعلم / عائلة الموديل.', 'Logistic Regression, Decision Tree, SVM...'],
            ['Model', 'النتيجة المتدربة اللي جاهزة تتنبأ.', 'موديل متدرب يصنف دخول جديد "High/Low risk".']
          ]
        }
      },
      {
        id: 'lec7-workflow',
        number: '03',
        title: 'خطوات مشروع ML الستة (Iterative Workflow)',
        englishSubtitle: 'Define → Collect → Prepare → Train → Evaluate → Use & Monitor',
        intro: 'خلي بالك المشروع مش خط مستقيم! لو التقييم طلع وحش هترجع تحسّن الداتا أو الـ Features أو تجرب موديل تاني:',
        bullets: [
          { lead: '1. Define:', text: 'حدد السؤال بوضوح والهدف منه (مثال: توقع تفويت الدواء: نعم/لا).' },
          { lead: '2. Collect:', text: 'جمع داتا مناسبة من قاعدة بيانات أو داتا متاحة بأمان.' },
          { lead: '3. Prepare:', text: 'نظّف الداتا (القيم الناقصة)، حوّل الفئات لأرقام (Encoding Yes/No→0/1)، وقسّم لـ Train/Test.' },
          { lead: '4. Train:', text: 'درّب الموديل (fit) على بيانات التدريب عشان يلقط الأنماط.' },
          { lead: '5. Evaluate:', text: 'اختبره على بيانات مشافهاش قبل كده (Accuracy, Precision, Recall...).' },
          { lead: '6. Use & Monitor:', text: 'انشره في الشغل وراقب أداءه مع الوقت وحدّثه لما الداتا تتغير.' }
        ]
      },
      {
        id: 'lec7-supervised',
        number: '04',
        title: 'التعلم الخاضع للإشراف (Supervised): Classification vs. Regression',
        englishSubtitle: 'Learn from Labeled Examples (X → y)',
        intro: 'تشبيه عبقري من السلايد: كأنك بتذاكر ومعاك "نموذج الإجابة" (Answer Key) لكل سؤال!',
        table: {
          caption: 'مقارنة Classification مقابل Regression (سلايد 22)',
          headers: ['الجانب', 'Classification (التصنيف)', 'Regression (الانحدار)'],
          rows: [
            ['بيجاوب سؤال', 'أنهي فئة؟ (Which category?)', 'كام القيمة؟ (What value?)'],
            ['نوع المخرج', 'فئة منفصلة (Spam/Not, Disease/Healthy, Car type)', 'رقم مستمر (سعر عربية $23,000، حرارة، طلب دواء 1,350 علبة)'],
            ['أشهر الخوارزميات', 'Logistic Regression*, Decision Tree, Random Forest, SVM, KNN', 'Linear, Polynomial, Ridge, Lasso, Tree/RF Regressor'],
            ['مقاييس التقييم', 'Accuracy, Precision, Recall, F1-Score', 'MAE, RMSE, MSE, R²']
          ]
        },
        callout: {
          kind: 'trap',
          title: 'تريكتين امتحان مشهورين أوي هنا!',
          text: '1) كلمة Logistic Regression اسمها فيه Regression لكنها بتستخدم للـ Classification مش الـ Regression! 2) في التصنيف: الاحتمال مش تشخيص! (Probability ≠ Diagnosis) لو الموديل قال 60% مرض وعتبة القرار (Threshold) = 70% يبقى مش هيعلم عليه — وكل ما الخطر الطبي يعلى، العتبة بتقل!'
        }
      },
      {
        id: 'lec7-unsupervised',
        number: '05',
        title: 'التعلم غير الخاضع للإشراف (Unsupervised) + Semi-supervised & RL',
        englishSubtitle: 'Find Structure Without Labels + Other Paradigms',
        intro: 'لما الداتا ميكونش فيها Labels (X بس من غير y)، بنحاول نكتشف الهيكل المخفي فيها:',
        bullets: [
          { lead: 'Clustering (التجميع):', text: 'تجميع الحالات المتشابهة في مجموعات (K-means, Hierarchical). مثال: تجميع الصيدليات أو الأدوية حسب نمط الطلب.' },
          { lead: 'Dimensionality Reduction (تقليل الأبعاد):', text: 'ضغط متغيرات كتيرة (مثلاً 40 feature) لبُعدين (2D) عشان نرسمها ونفهمها، زي PCA (Principal Component Analysis).' },
          { lead: 'Anomaly Detection (كشف الشذوذ):', text: 'لقط السجلات الغريبة جداً عن الطبيعي (زي Isolation Forest لمراقبة حركات مخزن أو لوجن غريب).' },
          { lead: 'Association Patterns (أنماط الترابط):', text: 'اكتشاف الحاجات اللي بتحصل سوا كتير (زي Apriori / Association Rules).' },
          { lead: 'Semi-supervised Learning:', text: 'خليط: شوية داتا معاها Labels وشوية كبار من غير Labels.' },
          { lead: 'Reinforcement Learning (RL):', text: 'وكيل بيتعلم بالتجربة والخطأ (Trial & Error) وتفاعله مع البيئة (عربيات ذاتية القيادة، روبوتات بتتعلم المشي).' }
        ],
        table: {
          caption: 'Supervised vs. Unsupervised في لمحة (سلايد 26)',
          headers: ['المعيار', 'Supervised Learning', 'Unsupervised Learning'],
          rows: [
            ['بيانات التدريب', 'Features + Labels معروفة (X, y)', 'Features فقط (X)'],
            ['الهدف الأساسي', 'التنبؤ بهدف معروف', 'اكتشاف هيكل أو مجموعات مخفية'],
            ['التقييم', 'مقارنة التوقع بالإجابة الصح', 'مقاييس داخلية + تفسير خبير بشري']
          ]
        }
      },
      {
        id: 'lec7-practice',
        number: '06',
        title: 'تمرين الكلاس التفاعلي: اختار نوع التعلم الصح!',
        englishSubtitle: 'In-Class Practice (A–E) + Responsible Use',
        intro: 'بدل ما تحفظ الخمس مسائل بتوع سلايد 42 حفظ، جرّب تحلهم بنفسك دلوقتي وشوف نتيجتك:',
        interactiveLab: 'ml-classifier',
        callout: {
          kind: 'trap',
          title: 'الاستخدام المسؤول (Responsible Use — سلايد 31)',
          text: 'الارتباط لا يعني السببية (Correlation ≠ Causation) · جودة الداتا أساسية · التحيز ممكن يتضخم للمجموعات الأقل تمثيلاً · الخصوصية: ممنوع ترفع بيانات مرضى حقيقية على Google Colab أو أي كلاود غير معتمد! · الإشراف البشري ضروري · التحقق مرتبط بالسياق.'
        }
      },
      {
        id: 'lec7-setup',
        number: '07',
        title: 'أدوات ML وتجهيز بيئة Python + أول موديل عملي',
        englishSubtitle: 'Local Setup, Google Colab & First DecisionTreeClassifier',
        intro: 'العدة الأساسية للبداية: Python + JupyterLab/Notebook + NumPy (حسابات مصفوفات) + pandas (جداول/CSV) + Matplotlib/Seaborn (رسومات) + scikit-learn (كلاسيك ML) — وكمان تقدر تستخدم Google Colab أو Git/GitHub. دي أوامر Windows النظيفة:',
        code: {
          label: 'تجهيز بيئة العمل على Windows وتثبيت الحزم',
          language: 'bash',
          code: `py --version
mkdir ML_Course
cd ML_Course
py -m venv .venv
.venv\\Scripts\\activate
python -m pip install --upgrade pip
python -m pip install numpy pandas matplotlib seaborn scikit-learn jupyterlab

# تشغيل JupyterLab أو Notebook:
jupyter lab
# أو:
jupyter notebook`,
          note: 'استخدم python -m pip بدل pip لوحدها عشان تتأكد إن المكتبات بتنزل جوه الـ .venv المفعّلة!'
        }
      },
      {
        id: 'lec7-first-model',
        number: '08',
        title: 'كود التحقق وأول موديل تصنيف (Iris Demo)',
        englishSubtitle: 'load data → split → train (fit) → predict → evaluate',
        intro: 'في سلايد 38 و 39 كان في كام قوس مقصوص في السلايد، كتبنالك الكود كامل ونظيف عشان تنسخه وتجربه علطول:',
        code: {
          label: 'التحقق من الحزم + أول موديل DecisionTreeClassifier',
          language: 'python',
          code: `import sys
import numpy as np
import pandas as pd
import matplotlib
import sklearn

print("Python:", sys.version.split()[0])
print("NumPy:", np.__version__)
print("pandas:", pd.__version__)
print("Matplotlib:", matplotlib.__version__)
print("scikit-learn:", sklearn.__version__)

# --- أول موديل تصنيف (داتا اصطناعية تعليمية) ---
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

data = load_iris()
X, y = data.data, data.target

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42, stratify=y
)

model = DecisionTreeClassifier(random_state=42)
model.fit(X_train, y_train)
predictions = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, predictions))`,
          note: 'خد بالك: الدقة (accuracy_score) لوحدها ممكن تكون مضللة لو الفئات غير متوازنة أو تكلفة الخطأ مختلفة!'
        },
        table: {
          caption: 'أشهر مشاكل التثبيت وحلولها السريعة (سلايد 41)',
          headers: ['المشكلة', 'الحل السريع'],
          rows: [
            ['python / py not recognized', 'أعد تثبيت Python مع تفعيل Add to PATH وافتح التيرمينال تاني.'],
            ['No module named...', 'فعّل بيئة .venv الأول وبعدين ثبّت المكتبة جواها.'],
            ['Jupyter command not found', 'اتأكد إن jupyterlab متثبتة جوه البيئة النشطة.'],
            ['Notebook uses wrong Python', 'اختار الـ Kernel / Interpreter المربوط بـ .venv.'],
            ['Permission / network errors', 'راجع الإنترنت أو البروكسي أو قيود الشبكة.'],
            ['Conflicting package versions', 'اعمل بيئة .venv نضيفة جديدة ومتخلطش أكتر من تثبيت Python.']
          ]
        }
      }
    ],
    keyTakeaways: [
      'ML بيتعلم أنماط من الداتا بدل ما نكتبله كل قاعدة بإيدنا.',
      'Supervised = داتا بـ Labels (Classification لفئة، Regression لرقم مستمر).',
      'Unsupervised = داتا بدون Labels (Clustering, PCA, Anomaly Detection, Association).',
      'Logistic Regression للتصنيف مش للانحدار! و Probability مش Diagnosis!',
      'دايماً اعمل train_test_split قبل ما تقيّم الموديل، ومتعتمدش على Accuracy لوحدها.'
    ],
    reviewQuestions: [
      {
        q: 'إيه الفرق بين Feature و Label؟',
        englishQ: 'What is the difference between a Feature (X) and a Label (y)?',
        a: 'الـ Feature هو المدخل اللي بنتعلم منه، والـ Label هو الإجابة اللي عايزين نتوقعها.',
        answerPoints: [
          { label: 'Feature (X)', text: 'متغير مدخل بيستخدمه الموديل (زي العمر، وقت الدخول، عدد المحاولات الفاشلة).' },
          { label: 'Label (y)', text: 'القيمة أو الفئة المستهدفة اللي الموديل بيتعلم يتنبأ بيها (زي Legitimate / Suspicious).' }
        ]
      },
      {
        q: 'توقع الطلب الشهري على دواء يُعتبر Classification ولا Regression؟',
        englishQ: 'Is predicting monthly medication demand Classification or Regression?',
        a: 'بيُعتبر Regression لأن المخرج رقم مستمر مش فئة منفصلة.',
        answerPoints: [
          { label: 'Type', text: 'Supervised → Regression (كمية عددية زي 1,350 علبة).' },
          { label: 'Metrics', text: 'بنقيمه بمقاييس أرقام زي MAE أو RMSE أو R² مش Accuracy.' }
        ]
      },
      {
        q: 'إيه لازمة train/test split؟',
        englishQ: 'Why do we split data into training and testing sets?',
        a: 'عشان نختبر الموديل على بيانات جديدة مشافهاش قبل كده ونتأكد إنه بيعمل Generalization مش مجرد حفظ.',
        answerPoints: [
          { label: 'Train Set', text: 'الجزء اللي الموديل بيتعلّم منه الأنماط (fit).' },
          { label: 'Test Set', text: 'الجزء اللي بنقيس بيه أداء الموديل على بيانات غير مرئية (predict & evaluate).' }
        ]
      },
      {
        q: 'ليه بنعمل Virtual Environment (.venv)؟',
        englishQ: 'Why should each project use a Virtual Environment (.venv)?',
        a: 'عشان نعزل مكتبات كل مشروع عن الباقي ونتفادى تعارض الإصدارات.',
        answerPoints: [
          { label: 'Isolation', text: 'كل مشروع ليه نسخ numpy و scikit-learn الخاصة بيه.' },
          { label: 'Tip', text: 'استخدم python -m pip عشان تتأكد إن الحزم بتنزل جوه الـ .venv المفعّلة.' }
        ]
      }
    ]
  },

  {
    id: 'lec-8',
    slug: 'lecture-8',
    number: 8,
    displayLabel: 'المحاضرة 8',
    title: 'الأساسيات العملية مع PyTorch (Tensors • Autograd • Data Pipelines)',
    englishTitle: 'Hands-on Foundations with PyTorch',
    subtitle: 'من الشبكات العصبية والـ Perceptron لحد Tensors و Autograd و Computational Graphs و DataLoader',
    slideCount: 41,
    readTimeMin: 18,
    labBadge: 'مختبر Autograd و Tensors التفاعلي',
    summary: 'دي أحلى محاضرة عملية في المادة! هنبدأ من فكرة الـ Perceptron البسيط، نعرف ليه PyTorch أحسن من NumPy الخام في الـ Deep Learning، نفهم CPU vs GPU، وبعدين ندخل على Tensors و Autograd و Dataset/DataLoader.',
    lectureGoal: 'إنك تبقى مرتاح مع أساسيات PyTorch: تنشئ وتعدّل شكل الـ Tensors، تفهم إزاي Autograd بيحسب المشتقات تلقائي، وتربط Dataset و DataLoader جوه خطوة تدريب كاملة.',
    englishGoal: 'Master PyTorch foundations: manipulate tensors, understand how Autograd computes gradients dynamically, and assemble Dataset/DataLoader inside a complete training step.',
    outcomes: [
      'تشرح يعني إيه PyTorch وليه بنحتاجه وإيه تطبيقاته الستة.',
      'تنشئ وتفحص وتعمل Reshape وعمليات حسابية على الـ Tensors.',
      'تفهم Autograd والـ Computational Graph وتحسب الـ Gradient.',
      'تبني Data Pipeline باستخدام Dataset (__len__, __getitem__) و DataLoader.',
      'تربط القطع كلها مع بعض في Training Step كاملة.'
    ],
    englishOutcomes: [
      'Explain PyTorch’s three core pillars and its six main application areas.',
      'Create, inspect, reshape, and operate on PyTorch tensors.',
      'Trace Autograd and dynamic computational graphs to compute gradients.',
      'Build a clean data pipeline with Dataset (__len__, __getitem__) and DataLoader.',
      'Combine forward pass, loss, zero_grad, backward, and optimizer step in a training loop.'
    ],
    temsahTricks: [
      {
        title: 'أوعى تنسى optimizer.zero_grad()!',
        text: 'في PyTorch الـ Gradients بتتجمع (Accumulate) على القديمة كل ما تنادي backward(). لو نسيت zero_grad() هتلاقي الموديل بيتجمع عليه مشتقات الخطوات القديمة ويخرّف في التدريب!',
        englishHint: 'PyTorch accumulates gradients by default — always call optimizer.zero_grad() before loss.backward().'
      },
      {
        title: 'التحويل لـ NumPy والـ Scalar Loss',
        text: 'ماتقدرش تنادي .backward() غير على Scalar (قيمة رقمية واحدة زي loss). ولو عايز تحوّل Tensor متتبّع لـ NumPy لازم الأول تفصله بـ .detach().cpu().numpy().',
        englishHint: 'Call .backward() on a scalar loss, and use .detach().cpu().numpy() before converting tracked tensors to NumPy.'
      }
    ],
    sections: [
      {
        id: 'lec8-nn-perceptron',
        number: '01',
        title: 'الشبكات العصبية والـ Perceptron: أي حاجة في الكون عبارة عن دالة!',
        englishSubtitle: 'Neural Networks & Single Perceptron',
        intro: 'فكرة عبقريّة وبسيطة جداً: أي حاجة في الدنيا ممكن نعبّر عنها بدالة رياضية (زي y = 5x أو y = x + 2). الشبكة العصبية بتعمل نفس الفكرة بس بمعادلات أكبر: طبقة دخل (Input Layer) → طبقات مخفية (Hidden Layers) → طبقة خرج (Output Layer).',
        bullets: [
          { lead: 'الـ Perceptron (أبسط وحدة بناء):', text: 'بيستقبل أرقام (x₁, x₂)، يضرب كل رقم في وزنه (wᵢ — مدى أهميته)، يجمعهم ويضيف Bias (b)، وبعدين يدخّل الناتج z = Σ xᵢwᵢ + b على دالة تفعيل (Activation Function زي Step function أو σ(z)) تطلع 1 أو 0!' },
          { lead: 'إزاي الشبكة بتتعلم؟', text: 'Forward (تطلع توقع) ← تقارن بالإجابة الصح ← تحسب الخطأ (Loss) ← تعدّل الأوزان (Adjust Weights) وتعيد الكرة!' },
          { lead: 'ملاحظة على السلايد:', text: 'غلاف المحاضرة كان فيه سطر متكرر "Probabilistic Reasoning" من قالب محاضرة 5، بس العنوان الحقيقي زي ما في السلايدز هو Hands-on Foundations with PyTorch.' }
        ]
      },
      {
        id: 'lec8-pytorch-intro',
        number: '02',
        title: 'إيه هو PyTorch؟ وليه منستخدمش NumPy وبس؟',
        englishSubtitle: 'Framework Components, Applications & Workflow',
        intro: 'NumPy ممتازة في الحسابات، بس لو هتعمل Deep Learning هتضطر تبني التفاضل والتدريب كله بإيدك! PyTorch مكتبة مفتوحة المصدر وبتوفرلك 3 أركان قوية:',
        bullets: [
          { lead: '1. Tensor Engine:', text: 'تخزين وحسابات سريعة على مصفوفات متعددة الأبعاد باستخدام CPU أو GPU.' },
          { lead: '2. Autograd:', text: 'يتتبع العمليات الحسابية ويحسب الـ Gradients تلقائياً من غير اشتقاق يدوي.' },
          { lead: '3. Model & Data Tools:', text: 'بناء طبقات الشبكات وتحميل الداتا في Batches جاهزة للتدريب.' }
        ],
        table: {
          caption: 'الاستخدامات الستة لـ PyTorch + مسار العمل (Workflow)',
          headers: ['مجال الاستخدام', 'أمثلة'],
          rows: [
            ['Computer Vision', 'تصنيف الصور، اكتشاف الأجسام، تحليل صور الأشعة الطبية.'],
            ['Natural Language (NLP)', 'تصنيف النصوص، الترجمة، نماذج اللغة.'],
            ['Audio', 'التعرف على الصوت والكلام.'],
            ['Forecasting', 'توقع الطلب، استهلاك الطاقة، السلاسل الزمنية (Time-series).'],
            ['Research & Prototyping', 'تجربة معماريات شبكات عصبية جديدة بسرعة.'],
            ['Deployment', 'تصدير الموديل المتدرب لبيئة الإنتاج (Production).']
          ]
        },
        diagram: {
          key: 'cpu-gpu-svg',
          title: 'ليه PyTorch بتحب الـ GPU؟ (CPU vs. GPU)',
          caption: 'الـ CPU فيه أنوية قليلة وقوية للشغل المتسلسل، بينما الـ GPU فيه آلاف الأنوية الصغيرة بتضرب مصفوفات بالتوازي في نفس اللحظة!',
          alt: 'مقارنة مرئية بين معمارية CPU ومعمارية GPU'
        },
        code: {
          label: 'تثبيت PyTorch والتحقق من دعم CUDA',
          language: 'bash',
          code: `pip install torch torchvision torchaudio

python -c "import torch; print(torch.__version__); print(torch.cuda.is_available()); device = torch.device('cuda' if torch.cuda.is_available() else 'cpu'); print(device)"`,
          note: 'لو طلعلك 2.15.0+cpu و False ده معناه إنك شغال CPU-only (وكافي جداً للمحاضرة دي!).'
        }
      },
      {
        id: 'lec8-tensors',
        number: '03',
        title: 'الـ Tensors: أبعادها، خصائصها، العمليات، وإعادة التشكيل',
        englishSubtitle: '0D Scalar, 1D Vector, 2D Matrix, 3D+ Higher Rank',
        intro: 'الـ Tensor هو مجرد حاوية (Container) للأرقام في صفر أو أكتر من بُعد. خلي بالك: كلمة Tensor بتوصف شكل الداتا، مش معناها لوحدها إنها موديل AI!',
        bullets: [
          { lead: '0D — Scalar:', text: 'قيمة واحدة (زي 7).' },
          { lead: '1D — Vector:', text: 'قائمة أرقام (زي [2, 4, 6]).' },
          { lead: '2D — Matrix:', text: 'صفوف وأعمدة (زي [[4, 3], [2, 1]]).' },
          { lead: '3D+ — Higher rank:', text: 'زي الصور الملونة أو الـ Batches: غالباً [batch, channels, height, width].' }
        ],
        code: {
          label: 'إنشاء وفحص وتعديل Tensors في PyTorch',
          language: 'python',
          code: `import torch

# الفحص: shape, ndim, dtype, device
x = torch.tensor([[1, 2, 3], [4, 5, 6]])
print(x.shape)   # torch.Size([2, 3])
print(x.ndim)    # 2
print(x.dtype)   # torch.int64
print(x.device)  # cpu

# طرق الإنشاء المشهورة
a = torch.tensor([1.0, 2.0, 3.0])
zeros = torch.zeros(2, 3)
ones  = torch.ones(2, 3)
rand  = torch.rand(2, 3)        # عشوائي بين 0 و 1
seq   = torch.arange(0, 10, 2)  # [0, 2, 4, 6, 8]
labels = torch.tensor([0, 1, 1], dtype=torch.long)

# العمليات (Element-wise, Reductions, Linear Algebra)
b = torch.tensor([10., 20., 30.])
print(a + b, a * b, a.mean(), a.sum(), a @ b)

# إعادة التشكيل والتقطيع
m = torch.arange(12).reshape(3, 4)
print(m[0, 1], m[:, 0], m.flatten(), m.T)`
        },
        diagram: {
          key: 'grayscale-svg',
          title: 'الصورة الرمادية (Grayscale) كـ 2D Tensor (حجم 3×4)',
          caption: 'كل خلية عبارة عن شدة إضاءة بكسل (من 0 أسود لـ 255 أبيض). الكود النضيف في البايثون: image = torch.tensor([[20,80,140,200],[40,100,160,220],[60,120,180,240]], dtype=torch.float32) — الشكل [3, 4].',
          alt: 'شبكة مصفوفة 3×4 لصورة رمادية كمثال على Tensor ثنائي الأبعاد'
        }
      },
      {
        id: 'lec8-autograd',
        number: '04',
        title: 'التفاضل التلقائي (Autograd) والـ Computational Graph',
        englishSubtitle: 'Forward Pass → Backward Pass → Optimizer Update',
        intro: 'التدريب معناه نعدّل أوزان الموديل عشان نقلّل الخطأ (Loss). عشان نعرف نعدّل كل وزن في أنهي اتجاه، بنحتاج الـ Gradient (المشتقة ∂L/∂θ). PyTorch بتبني جراف ديناميكي لكل عملية وتستخدم Chain Rule لوحدها!',
        diagram: {
          key: 'pytorch',
          title: 'الخلية العصبية + الرسم الحسابي (y = x² + 3)',
          caption: 'فوق: مدخلات وأوزان وBias ودالة تفعيل. تحت: Computational Graph عند x = 2: في الـ Forward بيحسب y = 7، وفي الـ Backward بيحسب dy/dx = 2x = 4 تلقائياً!',
          alt: 'مخطط الخلية العصبية والرسم الحسابي في PyTorch مع اتجاهي Forward و Backward'
        },
        interactiveLab: 'autograd',
        code: {
          label: 'Autograd في 5 سطور كود + 5 عادات ذهبية',
          language: 'python',
          code: `import torch

x = torch.tensor(2.0, requires_grad=True)  # تتبّع العمليات على x
y = x**2 + 3                               # y = 7, grad_fn=...
y.backward()                               # احسب dy/dx
print(x.grad)                              # tensor(4.)

# 5 عادات ذهبية في Autograd:
# 1. الـ Gradients بتتجمع (accumulate) ← صفّرها بـ optimizer.zero_grad()!
# 2. بس الـ Tensors اللي ليها requires_grad=True هي اللي بتتتبع.
# 3. وقت التوقع (Inference) استخدم with torch.no_grad(): أو inference_mode().
# 4. نادي backward() على scalar loss (قيمة رقمية واحدة).
# 5. قبل ما تحوّل Tensor لـ NumPy: اعمل .detach().cpu().numpy().`
        }
      },
      {
        id: 'lec8-pipeline',
        number: '05',
        title: 'خط أنابيب البيانات (Dataset & DataLoader) وخطوة التدريب الكاملة',
        englishSubtitle: 'Raw Data → Dataset → DataLoader → Training Step',
        intro: 'بدل ما تحمّل الداتا كلها مرة واحدة وتغرق الميموري، بنستخدم Pipeline منظمة (قابلية التكرار، Batching، Shuffling، كود أنظف، وسهولة التوسع):',
        code: {
          label: 'Custom Dataset + TensorDataset + DataLoader + Training Step',
          language: 'python',
          code: `import torch
from torch.utils.data import Dataset, TensorDataset, DataLoader

# 1. Custom Dataset (لازم __len__ و __getitem__)
class ToyDataset(Dataset):
    def __init__(self, features, labels):
        self.features = features
        self.labels = labels

    def __len__(self):
        return len(self.labels)

    def __getitem__(self, index):
        return self.features[index], self.labels[index]

# 2. Mini Practical بـ TensorDataset جاهز
X = torch.randn(100, 2)
y = (X[:, 0] + X[:, 1] > 0).long()
dataset = TensorDataset(X, y)
loader = DataLoader(dataset, batch_size=16, shuffle=True)

# 3. خطوة التدريب الكاملة جوه Loop
for xb, yb in loader:
    xb, yb = xb.to(device), yb.to(device)
    predictions = model(xb)          # 1. Forward pass
    loss = loss_fn(predictions, yb)  # 2. Loss calculation
    optimizer.zero_grad()            # 3. Clear old gradients!
    loss.backward()                  # 4. Backward pass
    optimizer.step()                 # 5. Update weights`,
          note: 'افتكر الترتيب الذهبي في التدريب: zero_grad() ← backward() ← step()!'
        }
      }
    ],
    keyTakeaways: [
      'PyTorch = Tensor Engine + Autograd + Model & Data Tools.',
      'خصائص أي Tensor: shape، ndim، dtype، و device (cpu / cuda).',
      'requires_grad=True بتخلي PyTorch تسجل الجراف، و backward() بتحسب المشتقة في .grad.',
      'متنساش أبداً optimizer.zero_grad() لأن الـ Gradients بتتجمع افتراضياً!',
      'Dataset بتحدد إزاي نقرأ عينة واحدة (__len__, __getitem__)، و DataLoader بتعمل mini-batches و shuffling.'
    ],
    reviewQuestions: [
      {
        q: 'إيه الغرض الأساسي من الـ Tensor؟',
        englishQ: 'What is the primary purpose of a Tensor in PyTorch?',
        a: 'تمثيل البيانات الرقمية متعددة الأبعاد وتسريع العمليات الحسابية عليها.',
        answerPoints: [
          { label: 'Shapes', text: 'يدعم 0D (Scalar) و 1D (Vector) و 2D (Matrix) و 3D+ (صور أو Batches).' },
          { label: 'Hardware', text: 'يشتغل بنفس الكود تقريباً على CPU أو GPU (CUDA).' }
        ]
      },
      {
        q: 'requires_grad=True بتعمل إيه؟',
        englishQ: 'What does setting requires_grad=True on a tensor do?',
        a: 'بتفعّل تتبّع العمليات الحسابية على الـ Tensor عشان Autograd يحسب المشتقة تلقائياً.',
        answerPoints: [
          { label: 'Tracking', text: 'PyTorch بتبني Computational Graph لكل عملية بتتطبق عليه.' },
          { label: 'Inference', text: 'وقت التوقع بنقفّل التتبّع بـ torch.no_grad() عشان نوفر ميموري ووقت.' }
        ]
      },
      {
        q: 'loss.backward() بتحسب إيه بالظبط؟',
        englishQ: 'What does loss.backward() compute?',
        a: 'بتحسب الـ Gradients (المشتقات الجزئية) للـ Loss بالنسبة لكل باراميتر متتبّع.',
        answerPoints: [
          { label: 'Chain Rule', text: 'بترجع من الخلف للأمام على الـ Graph وتطبّق قاعدة السلسلة.' },
          { label: 'Storage', text: 'بتحط الناتج جوه الخاصية .grad لكل Tensor ليه requires_grad=True.' }
        ]
      },
      {
        q: 'إيه دور DataLoader؟ وليه بنستخدم mini-batches؟',
        englishQ: 'What is the role of DataLoader and why do we use mini-batches?',
        a: 'بتنظّم تحميل الداتا على دفعات صغيرة جاهزة للتدريب بدل ما نحمّل كل حاجة مرة واحدة.',
        answerPoints: [
          { label: 'Batching', text: 'بتقسّم الـ Dataset لـ mini-batches مناسبة لذاكرة الـ RAM / VRAM.' },
          { label: 'Shuffling', text: 'بتخلط ترتيب الأمثلة (shuffle=True) عشان الموديل ميتعلمش الترتيب نفسه.' }
        ]
      },
      {
        q: 'حل نشاط الطالب (سلايد 37): لو x = 5 و y = 3x² + 2x، إيه قيمة y و x.grad؟',
        englishQ: 'Student activity (Slide 37): Given x = 5 and y = 3x² + 2x, compute y and x.grad.',
        a: 'الناتج المباشر y = 85، وقيمة المشتقة x.grad = 32.',
        answerPoints: [
          { label: 'Forward (y)', text: 'y = 3(5)² + 2(5) = 3(25) + 10 = 75 + 10 = 85.' },
          { label: 'Backward (dy/dx)', text: 'dy/dx = 6x + 2 = 6(5) + 2 = 32.' }
        ]
      }
    ]
  }
];
