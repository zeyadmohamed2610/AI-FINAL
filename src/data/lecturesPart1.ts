import type { LectureData } from '../types/course';

export const LECTURES_PART_1: LectureData[] = [
  {
    id: 'lec-1',
    slug: 'lecture-1',
    number: 1,
    displayLabel: 'المحاضرة 1',
    title: 'مقدمة في الذكاء الاصطناعي: التعريف والتاريخ والمفاهيم الأساسية',
    englishTitle: 'Introduction to Artificial Intelligence',
    subtitle: 'التعريف، الأرباع الأربعة لـ Russell & Norvig، حلقة الإحساس والتصرف، خط الزمن، وليه AI منفجر دلوقتي',
    slideCount: 29,
    readTimeMin: 12,
    lectureGoal: 'هدف المحاضرة دي إنك تفهم يعني إيه AI فعلاً بعيداً عن الأفلام: إمتى بدأ، إيه الفرق بين الـ 4 مدارس بتوعه، إزاي أي نظام ذكي بيلف في حلقة Sense ← Reason ← Act، وليه الدنيا كلها بتتكلم عن AI دلوقتي بالذات.',
    englishGoal: 'Understand what AI really is, Russell & Norvig’s four approaches (focus on Acting Rationally), the Sensing–Reasoning–Acting loop, AI Winters, and why current systems including LLMs are still Narrow AI.',
    summary: 'دي البداية اللي بترتبلك الصورة كلها: من أول سنة 1943 لحد عصر الـ LLMs، والفرق بين Narrow AI و General AI.',
    outcomes: [
      'تعرف تعريف AI الأساسي وأهداف الكورس.',
      'تفرّق بين الـ Four Quadrants بتوع Russell & Norvig وتعرف إحنا بنركز على أنهي واحد.',
      'تشرح حلقة الإحساس والتصرف (Sensing → Reasoning → Acting → Feedback).',
      'تحكي خط الزمن وليه حصل اتنين AI Winters.',
      'تفرّق بين Narrow AI (الموجود حالياً) و AGI (النظري).'
    ],
    englishOutcomes: [
      'Define AI and explain course objectives.',
      'Compare Russell & Norvig’s 4 quadrants (focus: Acting Rationally).',
      'Explain the Sensing → Reasoning → Acting → Feedback loop.',
      'Trace AI history and explain why both AI Winters happened.',
      'Distinguish Narrow AI (ANI) from General AI (AGI).'
    ],
    sections: [
      {
        id: 'lec1-objectives',
        number: '01',
        title: 'أهداف الكورس وهنتعلم إيه فيه؟',
        englishSubtitle: 'Course Objectives & Learning Outcomes',
        intro: 'قبل ما ندخل في الغميق، د. محمد رمضان حط لنا خريطة واضحة لكورس CST303 (سنة 2026/2027) عشان تبقى فاهم إحنا رايحين على فين:',
        bullets: [
          { lead: 'أساسيات الذكاء الاصطناعي (AI Fundamentals):', text: 'التاريخ، التعريفات الأساسية، وأشكال الـ AI المختلفة.' },
          { lead: 'محاكاة الذكاء (Intelligence Simulation):', text: 'إزاي الأنظمة والأجهزة بتقلّد ذكاء الإنسان عشان تنفّذ وتحسّن المهام.' },
          { lead: 'الروبوتات في سوق العمل (Robotics in Labor):', text: 'إزاي الروبوتات الحديثة بتحل مشاكل بطء وكفاءة الشغل بسرعة.' },
          { lead: 'استغلال البيانات النصية (Data Utilization):', text: 'طرق معالجة النصوص عشان نحسّن الجدولة التشغيلية (Operational Scheduling).' },
          { lead: 'موضوعات متقدمة (Advanced AI Topics):', text: 'هنوسع معلوماتنا في PyTorch والشبكات العصبية المتقدمة والـ Evolutionary Computation.' },
          { lead: 'أدوات السوفت وير (Software Toolkits):', text: 'هنتعود على حزم برمجية حديثة للبحث (Search)، الاستدلال (Reasoning)، والتنفيذ العملي.' }
        ],
        callout: {
          kind: 'note',
          title: 'معلومة على السريع عن مخرجات التعلم (LOs)',
          text: 'في آخر الكورس المفروض تقدر: تعرّف مفاهيم AI، تحلل التغذية الراجعة (System Feedback)، تطبق حلول روبوتات، تحسّن الجدولة بالنصوص، تبني موديلات ML و Reinforcement Learning بـ PyTorch، تصمم أنظمة تفاعلية و Multi-agent، وتشتغل بأدوات السوفت وير الحديثة.'
        }
      },
      {
        id: 'lec1-definition',
        number: '02',
        title: 'يعني إيه ذكاء اصطناعي أصلاً؟',
        englishSubtitle: 'What is AI? Core Definition',
        intro: 'لما نقول كلمة "ذكاء" (Intelligence)، إحنا بنقصد قدرات معرفية زي: الرؤية البصرية (Visual Perception)، فهم الكلام (Speech Recognition)، اتخاذ القرار (Decision-Making)، والترجمة.',
        paragraphs: [
          'التعريف الأساسي (Core Definition) اللي يتحفظ صم في الامتحان: الذكاء الاصطناعي هو فرع من علوم الحاسب (Computer Science) مخصص لصناعة أنظمة سوفت وير أو أجهزة هارد وير تقدر تنفّذ مهام في العادة بتحتاج ذكاء بشري.',
          'خد بالك: في الكورس بتاعنا إحنا بنركز أوي على فكرة "التصرف بعقلانية" (Acting Rationally) — يعني نصمم سيستم ياخد داتا، يحسب أحسن حسابات ممكنة، وينفّذ أفضل قرار أو فعل (Action).'
        ]
      },
      {
        id: 'lec1-quadrants',
        number: '03',
        title: 'الأرباع الأربعة للذكاء الاصطناعي (Russell & Norvig)',
        englishSubtitle: 'The Four Quadrants of AI',
        intro: 'أشهر كتاب في AI في العالم (لـ Russell و Norvig) قسّم طرق التفكير في الذكاء الاصطناعي لأربع اتجاهات. افهمهم بالجدول ده ومش هتنساهم أبداً:',
        table: {
          caption: 'الأربع طرق اللي العلماء بيشوفوا بيها AI',
          headers: ['الربع (Approach)', 'الفكرة بالبلدي', 'الأساس العلمي'],
          rows: [
            ['Thinking Humanly (التفكير كإنسان)', 'عايزين السيستم يمشي نفس خطوات تفكير دماغ البشر (ذاكرة، إدراك، تعلم، حل مشاكل).', 'Cognitive Modeling'],
            ['Thinking Rationally (التفكير بعقلانية)', 'استخدام المنطق والقوانين الصارمة (لو A→B و B→C يبقى A→C) عشان نوصل لاستنتاج سليم.', 'Laws of Thought (Logic)'],
            ['Acting Humanly (التصرف كإنسان)', 'المهم يتصرف زي الإنسان لدرجة محدش يفرق بينهم في الكلام أو السلوك.', 'Turing Test Approach'],
            ['Acting Rationally (التصرف بعقلانية) ⭐', 'المهم يحقق أحسن نتيجة ممكنة في بيئته بناءً على المعلومات المتاحة. وده محور الكورس!', 'Intelligent Agents']
          ]
        },
        callout: {
          kind: 'trap',
          title: 'تريكة امتحان: ركّز على Acting Rationally',
          text: 'لو سألك في الامتحان "إيه التركيز الرئيسي في كورس CST303 من الأرباع الأربعة؟" الإجابة على طول: Acting Rationally — يعني بناء أنظمة (Intelligent Agents) تعالج الداتا وتاخد أفضل قرار يحقق الهدف، مش لازم تقلّد مشاعر أو تفكير البشر بالحرف!'
        }
      },
      {
        id: 'lec1-simulation-loop',
        number: '04',
        title: 'إزاي الكمبيوتر بيحاكي ذكاء الإنسان؟',
        englishSubtitle: 'The Input-Processing-Output Loop',
        intro: 'تخيل معايا فرد أمن (Security Guard) واقف على بوابة الجامعة. بيعمل إيه؟ بيراقب الباب (إحساس)، يبص في الكارنيه ويتأكد إنه سليم (تفكير/استدلال)، وبعدين يفتح الباب أو يمنع الدخول (تصرف). الـ AI بيعمل نفس الحلقة دي بالظبط بس بالكود!',
        bullets: [
          { lead: '1. الإحساس / المدخلات (Sensing / Input):', text: 'تجميع داتا خام من البيئة زي: صور الكاميرات، قراءات السنسورز (حرارة/حركة)، أو Network Traffic Packets.' },
          { lead: '2. الاستدلال / المعالجة (Reasoning / Processing):', text: 'استخدام خوارزميات، نماذج احتمالية، أو شبكات عصبية عشان يفهم المدخلات ويطلع منها أنماط (Patterns) — مثلاً يكتشف إن في عربية زرقا ماشية بسرعة 40 كم/س.' },
          { lead: '3. التصرف / المخرجات (Acting / Output):', text: 'تنفيذ استجابة تحسّن النتيجة: يولّد نص (Chatbot)، يحرك ذراع روبوت (Robotics)، أو يقطع اتصال شبكة مشبوه (Cybersecurity).' },
          { lead: '4. التحسين المستمر (Continuous Improvement):', text: 'السيستم بيعدّل معاملاته (Parameters) بناءً على الـ Feedback والداتا الجديدة اللي بيجمعها مع الوقت.' }
        ]
      },
      {
        id: 'lec1-timeline',
        number: '05',
        title: 'رحلة تاريخ الـ AI: من البداية لشتاء AI لحد النهضة الحديثة',
        englishSubtitle: 'Timeline of AI (1943–Present)',
        intro: 'المجال مش جديد يا صاحبي! جذوره النظرية عمرها حوالي 80 سنة، ومرت بموجات تفاؤل ضخمة وبعدها خيبات أمل اتسمت "شتاء الذكاء الاصطناعي" (AI Winters) — والسبب إن طموحات السوفت وير كانت أسبق بكتير من إمكانيات الهارد وير.',
        diagram: {
          key: 'timeline',
          title: 'الخط الزمني لتطور الذكاء الاصطناعي (1943 → 2020s)',
          caption: 'منحنى بيوضح موجات الصعود والهبوط (AI Winters) لحد طفرة الـ Deep Learning والـ LLMs.',
          alt: 'مخطط خط زمني لتطور الذكاء الاصطناعي من 1943 حتى 2020s'
        },
        bullets: [
          { lead: '1943 — McCulloch & Pitts:', text: 'أول نموذج رياضي لخلية عصبية اصطناعية (Artificial Neuron) في مرحلة التكوين (The Genesis 1943–1956).' },
          { lead: '1950 — Alan Turing:', text: 'نشر ورقة "Computing Machinery and Intelligence" وقدم اختبار تورينج (Turing Test): هل تقدر آلة تقنع إنسان إنها إنسان؟' },
          { lead: '1956 — ورشة Dartmouth:', text: 'John McCarthy أطلق مصطلح "Artificial Intelligence" رسمياً وبقى علم أكاديمي مستقل.' },
          { lead: '1950s–1960s — السنين الذهبية (The Golden Years):', text: 'برامج استدلال مبكرة حلت مسائل جبر وهندسة بسيطة، وكان في تفاؤل طاغي.' },
          { lead: '1974–1980 — أول شتاء (First AI Winter):', text: 'التمويل الحكومي اتقطع بسبب وعود مبالغ فيها وقدرات أجهزة ضعيفة جداً (رامات كام كيلوبايت ومعالجات بطيئة).' },
          { lead: '1980s — طفرة الأنظمة الخبيرة (Expert Systems Boom):', text: 'الشركات تبنت أنظمة مبنية على قواعد IF-THEN بتحاكي خبرة الدكاترة والمهندسين.' },
          { lead: '1987–1993 — تاني شتاء (Second AI Winter):', text: 'الهارد وير المخصص للأنظمة الخبيرة بقى غالي جداً مقارنة بالكمبيوترات الشخصية (PCs) اللي بدأت تنتشر.' },
          { lead: '1997 — IBM Deep Blue:', text: 'هزم بطل العالم في الشطرنج Garry Kasparov باستخدام بحث ضخم وخوارزميات متقدمة.' },
          { lead: '2012 — ثورة الـ Deep Learning:', text: 'شبكة AlexNet كسبت مسابقة ImageNet (الدقة نطت من ~74% لحوالي ~83%!) وأثبتت قوة الشبكات العميقة مع كروت الشاشة (GPUs).' },
          { lead: '2020s — Generative AI & LLMs:', text: 'النماذج اللغوية الضخمة غيّرت شكل تعامل الإنسان مع الكمبيوتر للأبد.' }
        ],
        callout: {
          kind: 'tip',
          title: 'الدرس المستفاد من AI Winters',
          text: 'فهم فترات الشتاء دي بيمنعنا نبالغ في توقعاتنا للـ AI النهاردة من غير ما نحسب حساب حدود البنية التحتية والهارد وير والتكلفة (Infrastructure Constraints).'
        }
      },
      {
        id: 'lec1-why-boom',
        number: '06',
        title: 'ليه الذكاء الاصطناعي منفجر دلوقتي بالذات؟',
        englishSubtitle: 'Why is AI Booming Now?',
        intro: 'التغيير الجوهري إننا انتقلنا من كتابة قواعد منطقية جامدة بإيدينا (Rigid Logic Rules) لإننا نخلي السيستم يبص في ملايين السجلات ويستنتج العلاقات الرياضية بنفسه. والسر في 3 عوامل اتجمعوا مع بعض:',
        bullets: [
          { lead: '1. توفر داتا ضخمة (Massive Data Availability):', text: 'ملايين الصور، النصوص، والـ Logs متاحة لتدريب الموديلات — داتا أكتر = أنماط أدق.' },
          { lead: '2. هارد وير متطور (Advanced Hardware — GPUs):', text: 'كروت الشاشة الحديثة بتسرّع ضرب المصفوفات (Matrix Math) لأن فيها آلاف الأنوية بتشتغل بالتوازي (Parallel) عكس الـ CPU.' },
          { lead: '3. ابتكارات في الخوارزميات (Algorithmic Innovations):', text: 'معماريات Deep Learning متطورة وأهمها الـ Transformers (بآلية Self-Attention اللي بتفهم السياق مش مجرد كلمات).' }
        ]
      },
      {
        id: 'lec1-narrow-vs-agi',
        number: '07',
        title: 'أنواع الذكاء الاصطناعي: Narrow AI vs. General AI',
        englishSubtitle: 'ANI (Weak AI) vs. AGI (Strong AI)',
        intro: 'في غلط شائع جداً لازم نصححه فوراً: كل برامج الـ AI اللي شغالة في العالم النهاردة — حتى أحدث الـ LLMs! — هي Narrow AI (ضعيف/متخصص) مش AGI.',
        table: {
          caption: 'مقارنة شاملة بين Narrow AI و General AI',
          headers: ['وجـه المقارنة', 'Narrow AI (ANI / Weak AI)', 'General AI (AGI / Strong AI)'],
          rows: [
            ['النطاق (Scope)', 'مهمة واحدة محددة أو مجال ضيق.', 'أي مهمة زي عقل الإنسان بالظبط.'],
            ['المجال (Domain)', 'محدود (شطرنج، كشف سبام، سواقة ذاتية، كشف اختراق).', 'ذكاء عام يقدر يتعلم ويفهم ويعمل أبحاث ويبدع.'],
            ['الوضع الحالي (Availability)', 'الواقع الحالي وموجود في حياتنا كل يوم.', 'نظري / هدف مستقبلي لسه موصلنالوش.'],
            ['الوعي (Consciousness)', 'مفيش وعي ولا فهم حقيقي خارج تدريبه.', 'مفترض يكون عنده قدرة تعلم وتكيف عابرة للمجالات.']
          ]
        }
      },
      {
        id: 'lec1-labs',
        number: '08',
        title: 'هنطبق الكلام ده إزاي في اللابات؟',
        englishSubtitle: 'Real-World Applications: Mapping to Our Labs',
        intro: 'مش هنتعلم AI نظري وبس! في اللابات الجاية هنستخدم Python وبعدين PyTorch عشان نبني أنظمة شبه الواقع:',
        bullets: [
          { lead: 'فلاتر السبام والتصيد (Spam & Phishing Filters):', text: 'تحليل النصوص اللي داخلة للتنبؤ لو كانت خبيثة أو طبيعية.' },
          { lead: 'الروبوتات والأنظمة الذاتية (Robotics & Autonomous Systems):', text: 'تقييم خرائط البيئة عشان نحسّن الحركة أو الجدولة.' },
          { lead: 'كشف الاختراقات (Intrusion Detection):', text: 'فحص ملايين متغيرات الـ Packets (زي IPs، حجم الباكت، وتكرارها) في الثانية عشان نصنف الترافيك لـ "Safe" أو "Threats" في الوقت الفعلي.' }
        ]
      }
    ],
    keyTakeaways: [
      'الـ AI في الكورس بتاعنا بيركز على Acting Rationally (بناء Intelligent Agents تحقق أفضل نتيجة).',
      'أي نظام AI بيمر بحلقة: Sensing → Reasoning → Acting → Continuous Improvement.',
      'تاريخ AI عبارة عن موجات أمل وشتاء (1974–1980 و 1987–1993) بسبب ضعف الهارد وير وقتها.',
      'انفجار AI دلوقتي سببه 3 حاجات: Data ضخمة + GPUs سريعة + خوارزميات زي Transformers.',
      'كل اللي موجود دلوقتي بما فيه ChatGPT وباقي الـ LLMs يُصنّف Narrow AI (ANI)، والـ AGI لسه نظري.'
    ],
    temsahTricks: [
      {
        title: 'أوعى تتلخبط بين الـ 4 Quadrants في الـ MCQ',
        text: 'Acting Humanly = Turing Test (يتصرف كأنه إنسان). Thinking Rationally = Laws of Thought (منطق). لكن إحنا في المنهج شغالين على Acting Rationally يعني Intelligent Agents بتاخد أحسن قرار ممكن.',
        englishHint: 'Course focus = Acting Rationally (Intelligent Agents), NOT Turing Test.'
      },
      {
        title: 'ChatGPT وباقي الـ LLMs مش AGI!',
        text: 'الناس بتتغش وتفتكر إن الـ LLM ذكاء عام عشان بيعرف يكتب كود ومقالات، بس في الامتحان الإجابة الثابتة: كل AI شغال النهاردة يُصنّف Narrow AI (ANI) لأنه ملوش وعي ولا فهم حقيقي بره تدريبه.',
        englishHint: 'All current AI (including LLMs) = Narrow AI / Weak AI (ANI).'
      }
    ],
    reviewQuestions: [
      {
        q: 'إيه الفرق بين الأرباع الأربعة بتاعة Russell & Norvig؟ وأنهي واحد تركيز الكورس؟',
        englishQ: 'What are Russell & Norvig’s four AI quadrants, and which one is the course focus?',
        a: 'الأرباع الأربعة هم:',
        answerPoints: [
          { label: 'Thinking Humanly', text: 'تقليد طريقة تفكير عقل الإنسان (Cognitive Modeling).' },
          { label: 'Thinking Rationally', text: 'استخدام قوانين المنطق الصارمة (Laws of Thought).' },
          { label: 'Acting Humanly', text: 'السلوك البشري بحيث محدش يفرّق بينه وبين إنسان (Turing Test).' },
          { label: 'Acting Rationally', text: 'بناء Intelligent Agents تاخد أحسن قرار لتحقيق الهدف — وده تركيز الكورس الأساسي.' }
        ]
      },
      {
        q: 'ليه حصل اتنين AI Winters في التاريخ؟',
        englishQ: 'Why did the two AI Winters occur?',
        a: 'السبب المشترك إن الوعود كانت أسبق بكتير من الهارد وير:',
        answerPoints: [
          { label: '1974–1980', text: 'الشتاء الأول: الرامات والمعالجات كانت ضعيفة جداً فالتمويل الحكومي اتقطع.' },
          { label: '1987–1993', text: 'الشتاء التاني: الهارد وير المخصص للـ Expert Systems بقى غالي جداً مقارنة بالـ PCs العادية.' }
        ]
      },
      {
        q: 'هل النماذج اللغوية الكبيرة (LLMs) زي ChatGPT تعتبر AGI؟ وليه؟',
        englishQ: 'Are modern LLMs classified as AGI? Why or why not?',
        a: 'لأ، هي Narrow AI (ANI):',
        answerPoints: [
          { label: 'السبب', text: 'بارعة جداً في النطاق اللي اتدربت عليه بس.' },
          { label: 'اللي ناقصها', text: 'معندهاش وعي حقيقي ولا فهم بشري شامل عابر للمجالات.' }
        ]
      }
    ]
  },

  {
    id: 'lec-2',
    slug: 'lecture-2',
    number: 2,
    displayLabel: 'المحاضرة 2',
    title: 'الأشكال الأساسية للذكاء الاصطناعي والعملاء الأذكياء (Intelligent Agents)',
    englishTitle: 'Core Forms of AI & Intelligent Agents',
    subtitle: 'Reactive vs. Learning، مكونات الـ Agent، دالة الوكيل، إطار PEAS، ومعمارية Learning Agent',
    slideCount: 46,
    readTimeMin: 15,
    lectureGoal: 'هدف المحاضرة دي إنك تعرف تفكّك أي نظام AI ذكي (زي المكنسة الروبوت أو الـ Spam Filter) وتقول مكوناته بالظبط: إيه الـ Sensors و Actuators و PEAS، إيه الفرق بين Reactive و Learning، وهل الـ Feedback لوحده كفاية للتحسن ولا لأ.',
    englishGoal: 'Distinguish Reactive vs. Learning systems, break down Intelligent Agents into components, apply PEAS, explain rationality vs. perfection, and trace the 4 modules of a Learning Agent.',
    summary: 'هنا بنمسك الوكيل الذكي (Intelligent Agent) ونشوفه من جوه: مكوناته، دالته الرياضية، PEAS، ومعمارية الـ Learning Agent.',
    outcomes: [
      'تفرّق بين Narrow AI و AGI من ناحية النطاق والتكيف ونقل المعرفة.',
      'تفرّق بين Reactive Systems و Learning Systems.',
      'تعدّد مكونات الـ Intelligent Agent الخمسة.',
      'تصمّم توصيف بيئة مهمة باستخدام PEAS.',
      'تشرح الأربع مكونات بتوع Learning Agent ودور الـ Feedback.'
    ],
    englishOutcomes: [
      'Compare Narrow AI vs. AGI in scope, adaptability, and transfer.',
      'Distinguish Reactive from Learning systems.',
      'List the 5 core Intelligent Agent components.',
      'Describe any task environment with PEAS.',
      'Explain the 4 Learning Agent modules and Feedback limits.'
    ],
    sections: [
      {
        id: 'lec2-narrow-agi',
        number: '01',
        title: 'مراجعة سريعة: Narrow AI مقابل AGI',
        englishSubtitle: 'Types of AI Comparison',
        intro: 'د. محمد بدأ المحاضرة بتثبيت الفرق بين النوعين في جدول مهم جداً للامتحان، مع أمثلة Narrow AI (مساعدات صوتية زي Siri و Alexa، التعرف على الوجه، أنظمة التوصية زي Netflix و Spotify، فلاتر السبام، وبرامج الشطرنج زي Deep Blue و Stockfish):',
        table: {
          caption: 'جدول مقارنة Narrow AI vs. AGI (من سلايد 10)',
          headers: ['الخاصية (Feature)', 'Narrow AI', 'AGI (General AI)'],
          rows: [
            ['النطاق (Scope)', 'مهام محددة (Specific tasks)', 'مدى واسع من المهام (Broad range)'],
            ['التكيف (Adaptability)', 'محدود بقدراته وتدريبه', 'مفترض يتكيف عبر مجالات مختلفة'],
            ['نقل المعرفة (Knowledge transfer)', 'قد يكون محدود جداً', 'ينقل خبرته من مجال للتاني بسهولة'],
            ['الوضع الحالي (Current status)', 'مستخدم ومنتشر في كل حتة', 'لسه ماتحققش كقدرة عامة مثبتة (Research goal)']
          ]
        },
        callout: {
          kind: 'note',
          title: 'مثال يحسملك الفرق',
          text: 'برنامج شطرنج ممكن يهزم أحسن لاعب في العالم، بس ده مش معناه إنه يقدر يشخص مرض أو يدرّس لغة أو يسوق عربية — علشان كده اسمه Narrow!'
        }
      },
      {
        id: 'lec2-reactive-learning',
        number: '02',
        title: 'الأنظمة التفاعلية (Reactive) vs. الأنظمة المتعلمة (Learning)',
        englishSubtitle: 'Reactive Systems vs. Learning Systems',
        intro: 'هنا بنصنف أنظمة AI بناءً على سؤال مهم: هل السيستم بيتحسن من الخبرة ولا لأ؟',
        table: {
          caption: 'مقارنة شاملة بين Reactive و Learning Systems',
          headers: ['الخاصية', 'Reactive System (زي Firewall بقواعد)', 'Learning System (زي Spam Classifier)'],
          rows: [
            ['الأساس (Main basis)', 'المدخل الحالي + قواعد مسبقة (IF source IP blocked → deny)', 'أنماط اتعلمها من الداتا أو الخبرة السابقة'],
            ['التحسن (Improvement)', 'لازم إنسان يعدّل القواعد أو الإعدادات بإيده', 'بيتحسن لما تديله تدريب أو Feedback مناسب'],
            ['السلوك (Behavior)', 'متوقع ومحدد مباشرة بالقواعد', 'متأثر باللي اتعلمه (ممكن يغلط ويحتاج تقييم)'],
            ['المثال (Example)', 'Rule-based firewall (بيسمح/يرفض/يمنع)', 'Trained spam email classifier']
          ]
        },
        callout: {
          kind: 'trap',
          title: 'ملحوظة ذهبية من دكتور محمد (سلايد 16)',
          text: 'مش كل Reactive system ثابت 100% ومش كل Learning system بيحدّث نفسه طول الوقت! كتير من الـ Learning systems بتتدرب الأول (Offline) وبعدين تشتغل من غير ما تغير الموديل بتاعها أثناء الاستخدام.'
        }
      },
      {
        id: 'lec2-agent-components',
        number: '03',
        title: 'الوكيل الذكي (Intelligent Agent) ومكوناته الخمسة',
        englishSubtitle: 'Sensors, Percepts, Agent Program, Actuators & Environment',
        intro: 'الوكيل الذكي هو أي نظام (سوفت وير أو روبوت أو جهاز) بيدرك بيئته عن طريق الحساسات (Sensors) وبيتصرف في البيئة عن طريق المشغلات (Actuators) عشان يحقق هدف معين.',
        diagram: {
          key: 'agent',
          title: 'معمارية الوكيل المتعلم وتفاعله مع البيئة (Learning Agent)',
          caption: 'الـ Sensors بتاخد Percepts من البيئة وتديها للـ Performance Element و Critic. الـ Critic بيقيّم الأداء ويبعت Feedback للـ Learning Element اللي بدوره بيطوّر الـ Performance Element. الـ Problem Generator بيقترح تجارب استكشافية جديدة، والـ Actuators بتنفذ الـ Actions.',
          alt: 'مخطط معماري للوكيل الذكي المتعلم ومكوناته الأربعة'
        },
        bullets: [
          { lead: '1. Sensors (الحساسات):', text: 'اللي بتجمع المعلومات من البيئة — زي كاميرا، حساس حرارة، كيبورد، أو ملفات في برنامج.' },
          { lead: '2. Percepts (الإدراكات):', text: 'المعلومة نفسها اللي الوكيل استقبلها في لحظة معينة — مثلاً المكنسة استشعرت: "في كرسي قدامي"، "في تراب"، "البطارية ضعيفة".' },
          { lead: '3. Agent Program (برنامج الوكيل):', text: 'العقل اللي بيعالج المعلومات ويقرر إيه الفعل المناسب.' },
          { lead: '4. Actuators (المشغلات):', text: 'الأدوات اللي بتنفّذ الفعل على البيئة — عجلات الروبوت، ذراع روبوت، أو رسالة/أمر في برنامج سوفت وير.' },
          { lead: '5. Environment (البيئة):', text: 'العالم الخارجي اللي الوكيل شغال جواه — أوضة، شبكة كمبيوتر، لعبة، أو موقع ويب.' }
        ]
      },
      {
        id: 'lec2-cycle',
        number: '04',
        title: 'دورة تفاعل الوكيل (Agent Interaction Cycle)',
        englishSubtitle: 'Perceive → Process → Decide → Act → Observe',
        intro: 'أي وكيل ذكي بيمشي في دايرة مستمرة من 5 خطوات. خد مثال المكنسة الروبوت (Robot Vacuum Cleaner):',
        bullets: [
          { lead: '1. Perceive (يدرك):', text: 'الحساسات بتكتشف عائق قدام المكنسة.' },
          { lead: '2. Process (يعالج):', text: 'الوكيل يفهم إن الطريق لقدام مقفول.' },
          { lead: '3. Decide (يقرر):', text: 'يختار قرار إنه يلف.' },
          { lead: '4. Act (يتصرف):', text: 'العجلات تلفّ الروبوت فعلاً.' },
          { lead: '5. Observe the result (يلاحظ النتيجة):', text: 'الحساسات تجمع معلومات جديدة عن المسار الجديد، والدايرة تعيد نفسها!' }
        ]
      },
      {
        id: 'lec2-rational',
        number: '05',
        title: 'الوكيل العقلاني (Rational Agent) ودالة الوكيل',
        englishSubtitle: 'Rationality ≠ Perfection & Agent Function',
        intro: 'الوكيل العقلاني بيختار الفعل المتوقع إنه يعظّم أداءه (Maximize Performance) بناءً على المعلومات المتاحة له.',
        paragraphs: [
          'خلي بالك من الجملة دي عشان مهمة أوي: العقلانية مش معناها الكمال (Rationality does not mean perfection)! القرار بيعتمد على الـ Percepts المتاحة، الأفعال المسموحة، المعرفة، ومقياس الأداء (Performance Measure).',
          'في المعادلة البسيطة لدالة الوكيل: لو شاف عائق قدامه، السياسة π بتقوله "لف يمين". بس لاحظ إن دي نسخة مبسطة؛ في وكلاء متقدمين بيستخدموا كمان ملاحظات سابقة وحالة داخلية (Internal State).'
        ],
        formula: {
          expression: 'aₜ = π(oₜ)',
          explanation: 'oₜ = الملاحظة الحالية (Observation) · aₜ = الفعل المختار (Action) · π = سياسة القرار (Decision Policy)'
        }
      },
      {
        id: 'lec2-peas',
        number: '06',
        title: 'إطار PEAS لتوصيف بيئة المهمة',
        englishSubtitle: 'Performance Measure, Environment, Actuators, Sensors',
        intro: 'لما تيجي تصمم أي Agent جديد في سؤال امتحان أو مشروع، أول خطوة توصفه بـ 4 حروف: PEAS. شوف المثال الكلاسيكي (المكنسة الروبوت):',
        table: {
          caption: 'تطبيق إطار PEAS على Robot Vacuum Cleaner',
          headers: ['الحرف (Component)', 'معناه', 'مثال المكنسة الروبوت'],
          rows: [
            ['P — Performance Measure', 'إزاي بنقيّم النجاح؟', 'النظافة، توفير الوقت، تفادي العقبات، وكفاءة البطارية.'],
            ['E — Environment', 'الوكيل شغال فين؟', 'أوض، أرضيات، أثاث، عوائق.'],
            ['A — Actuators', 'بيتصرف بإيه؟', 'العجلات، الفرش، آلية الشفط (والشاحن).'],
            ['S — Sensors', 'بيجمع معلوماته بإيه؟', 'حساسات عقبات، حساسات أتربة، حساس بطارية.']
          ]
        }
      },
      {
        id: 'lec2-learning-arch',
        number: '07',
        title: 'معمارية الوكيل المتعلم (4 مكونات) ودور الـ Feedback',
        englishSubtitle: 'Learning Agent Architecture & Feedback Loop',
        intro: 'الوكيل اللي بيتعلم بيتكون من 4 عناصر رئيسية كل واحد له دور مختلف:',
        bullets: [
          { lead: '1. Performance Element (عنصر الأداء):', text: 'هو اللي بيختار الأفعال دلوقتي بناءً على قدراته ومعلوماته الحالية (مثلاً يتحرك لقدام لو الطريق فاضي).' },
          { lead: '2. Learning Element (عنصر التعلم):', text: 'بيعدّل ويطوّر سلوك الوكيل مع الوقت بناءً على الخبرة.' },
          { lead: '3. Critic (الناقد):', text: 'بيقيّم أداء الوكيل ويطلع Feedback (مثلاً هل المنطقة دي اتنضفت فعلاً ولا لسه؟).' },
          { lead: '4. Problem Generator (مولّد المشاكل/التجارب):', text: 'بيقترح أفعال استكشافية (Exploratory) عشان الوكيل يكتسب خبرة جديدة (مثلاً يجرب يزور ركن عمره ما راحه قبل كده).' }
        ],
        callout: {
          kind: 'trap',
          title: 'ليه الـ Feedback مش دايماً بيضمن التحسن؟',
          text: 'ده سؤال مراجعة رسمي في المحاضرة (رقم 10)! الإجابة: تجميع المعلومات أو الـ Feedback لوحده مش كفاية؛ لازم الداتا والـ Feedback يكونوا مناسبين ومرتبطين بالمهمة، والسيستم يستخدمهم بطريقة صح، وكمان نقيّم التحسن على أمثلة جديدة بعد التحديث (زي مثال تصنيف الإيميلات السبام في 6 خطوات).'
        }
      },
      {
        id: 'lec2-two-loops',
        number: '08',
        title: 'حلقتين مرتبطتين بس مختلفين + المثال المتكامل',
        englishSubtitle: 'Interaction Loop vs. Learning Loop',
        intro: 'في فرق مهم جداً بين حلقة التفاعل وحلقة التعلم: الوكيل ممكن يتفاعل مع البيئة طول الوقت من غير ما يحدّث الموديل بعد كل حركة! في أنظمة بتتعلم أثناء الاستخدام وأنظمة بتتدرب الأول منفصلة وبعدين تتنشر.',
        bullets: [
          { lead: 'Agent Interaction Loop:', text: 'Perceive → Decide → Act → Observe the result.' },
          { lead: 'Learning Loop:', text: 'Evaluate experience → Use suitable feedback to improve behavior.' }
        ],
        table: {
          caption: 'ربط كل مفاهيم المحاضرة في مثال المكنسة الروبوت (سلايد 42)',
          headers: ['المفهوم (Concept)', 'تطبيقه في المكنسة الروبوت'],
          rows: [
            ['Narrow AI', 'مصممة فقط لتنظيف الأرضيات مش لأي مهمة تانية.'],
            ['Sensors', 'بتكتشف العقبات والأتربة وظروف البيئة.'],
            ['Percepts', 'المعلومات اللي وصلت من الحساسات في اللحظة دي.'],
            ['Agent Program', 'بياخد المعلومات المتاحة ويختار القرار.'],
            ['Actuators', 'العجلات والفرش وآلية الشفط.'],
            ['Reactive Behavior', 'بتلف فوراً لما الحساس يلاقي عقبة.'],
            ['Learning System', 'تستخدم خبرة مناسبة لتحسين التنظيف.'],
            ['Performance Measure', 'النظافة، الكفاءة، تفادي العقبات، البطارية.'],
            ['Feedback', 'تقييم نتيجة شغل الروبوت لتحسين الأداء.']
          ]
        }
      }
    ],
    keyTakeaways: [
      'الأنظمة الـ Reactive شغالة بقواعد ثابتة حالية، بينما الـ Learning بتتعلم أنماط من الداتا.',
      'الوكيل الذكي = Sensors + Percepts + Agent Program + Actuators + Environment.',
      'العقلانية (Rationality) معناها اختيار أحسن قرار متاح دلوقتي، مش إنك عمرك ما تغلط!',
      'PEAS = Performance Measure, Environment, Actuators, Sensors.',
      'الـ Learning Agent فيه 4 أجزاء: Performance, Learning, Critic, Problem Generator.',
      'تجميع Feedback لا يضمن التحسن تلقائياً لازم استخدام صح وتقييم مستمر.'
    ],
    temsahTricks: [
      {
        title: 'Rational ≠ Perfect (سؤال مضمون!)',
        text: 'الـ Rational Agent مش معناه إنه عمره ما يغلط أو يعرف الغيب! معناه إنه بياخد أفضل قرار متوقع بناءً على الـ Percepts والمعلومات المتاحة له دلوقتي بس.',
        englishHint: 'Rationality maximizes expected performance given available percepts — not omniscience.'
      },
      {
        title: 'الـ Feedback لوحده مش بيضمن إن الـ Agent يتحسن',
        text: 'لو الداتا غلط أو مش مرتبطة بالمهمة، أو السيستم مستخدمهاش صح، مش هيحصل تحسن. لازم Feedback مناسب + تحديث سليم + تقييم على أمثلة جديدة.',
        englishHint: 'Feedback must be relevant, properly used, and re-evaluated on unseen examples.'
      }
    ],
    reviewQuestions: [
      {
        q: 'إيه الفرق بين Sensor و Actuator و Percept؟',
        englishQ: 'What is the difference between a sensor, actuator, and percept?',
        a: 'كل واحد له دور محدد:',
        answerPoints: [
          { label: 'Sensor', text: 'الأداة اللي بتجمع الداتا من البيئة (زي كاميرا أو حساس حرارة).' },
          { label: 'Percept', text: 'المعلومة نفسها اللي اتجمعت في لحظة معينة (زي "في كرسي قدامي").' },
          { label: 'Actuator', text: 'الأداة اللي بتنفّذ الفعل على البيئة (زي العجلات أو الذراع).' }
        ]
      },
      {
        q: 'يعني إيه إن الوكيل يكون Rational؟ وهل لازم يكون Perfect؟',
        englishQ: 'What does it mean for an agent to be rational? Is it the same as perfection?',
        a: 'الفرق واضح جداً:',
        answerPoints: [
          { label: 'Rational', text: 'بيختار الفعل المتوقع إنه يعظّم مقياس الأداء بناءً على المعلومات المتاحة حالياً.' },
          { label: 'Not Perfect', text: 'مش لازم يكون مثالي لأنه ميعرفش المستقبل ولا الظروف المخفية.' }
        ]
      },
      {
        q: 'إيه هي الأربع مكونات بتاعة Learning Agent؟',
        englishQ: 'What are the four components of a learning agent?',
        a: 'معمارية الـ Learning Agent بتتقسم لـ 4 أجزاء:',
        answerPoints: [
          { label: 'Performance Element', text: 'بيختار الأفعال دلوقتي حسب معلوماته الحالية.' },
          { label: 'Learning Element', text: 'بيعدّل ويطوّر الأداء بناءً على الخبرة.' },
          { label: 'Critic', text: 'بيقيّم شغل الوكيل ويبعت Feedback.' },
          { label: 'Problem Generator', text: 'بيقترح تجارب استكشافية جديدة عشان يكتسب خبرة.' }
        ]
      },
      {
        q: 'ليه الـ Feedback مش بالضرورة يضمن تحسن الأداء؟',
        englishQ: 'Why does feedback not necessarily guarantee improvement?',
        a: 'لازم 3 شروط مع بعض:',
        answerPoints: [
          { label: '1', text: 'يكون الـ Feedback مناسب ومرتبط بالمهمة.' },
          { label: '2', text: 'السيستم يستخدمه بطريقة صح لتعديل الموديل.' },
          { label: '3', text: 'نختبر الموديل المحدّث على أمثلة جديدة عشان نتأكد من التحسن.' }
        ]
      },
      {
        q: 'يعني إيه PEAS؟',
        englishQ: 'What does PEAS stand for?',
        a: 'اختصار توصيف بيئة المهمة:',
        answerPoints: [
          { label: 'P', text: 'Performance Measure — مقياس النجاح والأداء.' },
          { label: 'E', text: 'Environment — البيئة اللي الوكيل شغال فيها.' },
          { label: 'A', text: 'Actuators — أدوات التنفيذ.' },
          { label: 'S', text: 'Sensors — أدوات الاستشعار وجمع الداتا.' }
        ]
      }
    ]
  },

  {
    id: 'lec-4',
    slug: 'lecture-4',
    number: 4,
    displayLabel: 'المحاضرة 4',
    title: 'التخطيط والتعلم المبني على المعرفة (Planning & Knowledge-Based Learning)',
    englishTitle: 'Planning and Knowledge-Based Learning',
    subtitle: 'الأربع طبقات، نموذج التخطيط الكلاسيكي Π، تمثيل STRIPS، Forward vs. Backward Chaining، ومعادلة الأولوية',
    slideCount: 37,
    readTimeMin: 18,
    labBadge: 'معمل أولوية التنبيهات التفاعلي',
    lectureGoal: 'هدف المحاضرة دي إنك تفهم إزاي سيستم أمني ذكي بيحوّل لوج نصي خام لقرار وجدول زمني: يمثّل المعرفة كحقائق وقواعد، يستنتج بـ Forward / Backward Chaining، يرتّب خطوات الحل بـ STRIPS و Π، ويحسب أولوية التنبيهات بالأرقام.',
    englishGoal: 'Connect Knowledge Representation, Automated Reasoning, Planning, and Scheduling; formalize Π = ⟨S, A, γ, s₀, G⟩ and STRIPS (Pre, Add, Del); compare Forward vs. Backward Chaining; and score alert priorities.',
    summary: 'دي محاضرة دسمة ومحبوبة في الامتحانات: هنربط اللوج النصي بتمثيل المعرفة، STRIPS، الاستدلال، ومعادلة ترتيب الأولويات.',
    outcomes: [
      'تربط الأربع طبقات: KR → Reasoning → Planning → Scheduling.',
      'تكتب وتشرح مكونات Π = ⟨S, A, γ, s₀, G⟩.',
      'تمثل الأفعال بـ STRIPS (Pre, Add, Del) وتفهم شرط التطبيق.',
      'تفرّق بين Forward Chaining و Backward Chaining.',
      'تطبّق معادلة الأولوية P = 0.40S + 0.25E + 0.20C + 0.15T.'
    ],
    englishOutcomes: [
      'Connect KR → Reasoning → Planning → Scheduling.',
      'Define every element of Π = ⟨S, A, γ, s₀, G⟩.',
      'Model actions in STRIPS with Pre, Add, and Del sets.',
      'Contrast Forward vs. Backward Chaining.',
      'Compute priority scores with P = 0.40S + 0.25E + 0.20C + 0.15T.'
    ],
    sections: [
      {
        id: 'lec4-four-layers',
        number: '01',
        title: 'الأربع طبقات المتصلة (من الداتا الخام لحد القرار والجدول)',
        englishSubtitle: 'Four Connected Layers & Text Parsing',
        intro: 'تخيل نظام أمن الجامعة لقط محاولات دخول فاشلة متكررة لحساب Student_17 (12 محاولة في 3 دقايق من IP 192.0.2.25). النظام بيمشي في 4 طبقات متكاملة، وتحتهم عملية Text Parsing بتستخرج حقائق مرشحة:',
        diagram: {
          key: 'planning',
          title: 'الطبقات الأربع من البيانات إلى القرار والجدول الزمني',
          caption: 'Text Parsing بيحوّل النص الخام لبيانات منظمة، وتبدأ رحلة: Knowledge (إيه اللي نعرفه؟) → Reasoning (نستنتج إيه؟) → Planning (أنهي خطوات بالترتيب؟) → Scheduling (مين يعمل إيه وإمتى؟).',
          alt: 'مخطط الطبقات الأربع: المعرفة، الاستدلال، التخطيط، والجدولة'
        },
        table: {
          caption: 'مقارنة الأربع طبقات بتشبيه بسيط (سلايد 12)',
          headers: ['الطبقة (Layer)', 'السؤال اللي بتجاوبه', 'المخرج الأساسي', 'تشبيه بسيط'],
          rows: [
            ['1. Knowledge Representation', 'إيه اللي إحنا عارفينه؟', 'حقائق وقواعد وعلاقات (Facts & Rules)', 'تنظيم الأدلة جوه ملف قضية'],
            ['2. Automated Reasoning', 'إيه اللي يترتب على ده؟', 'استنتاجات مشتقة (Derived Conclusions)', 'تقييم الأدلة دي بتشير لإيه'],
            ['3. Planning', 'أنهي تسلسل أفعال يحقق الهدف؟', 'أفعال مرتبة (Ordered Actions)', 'تحديد الخطوات اللي لازم نعملها'],
            ['4. Scheduling', 'مين يعمل كل خطوة وإمتى؟', 'مهام ومواعيد ومسؤولين (09:00, 09:02, 09:05, 09:15)', 'توزيع الشغل على الفريق حسب الوقت والأولوية']
          ]
        },
        callout: {
          kind: 'trap',
          title: 'احذر: تحليل النص (Text Parsing) مش إثبات جريمة!',
          text: 'مثال اللوج: 2026-10-21 09:00:00 LOGIN_FAILED account=Student_17. الـ Parser طلع Timestamp و Event Type و Account — بس هو ما أثبتش ليه الدخول فشل! ممكن الطالب نسي الباسورد، مش شرط مهاجم!'
        }
      },
      {
        id: 'lec4-classical-planning',
        number: '02',
        title: 'النموذج الرياضي للتخطيط الكلاسيكي (Classical Planning)',
        englishSubtitle: 'Π = ⟨S, A, γ, s₀, G⟩',
        intro: 'بدل ما الـ AI يختار فعل عشوائي، بيمثل العالم رياضياً بخماسية مرتبة ويدوّر على خطة صالحة π = ⟨a₁, a₂, ..., aₙ⟩ تنقله من البداية للهدف:',
        formula: {
          expression: 'Π = ⟨S, A, γ, s₀, G⟩   |   γ(s, a) = s′',
          explanation: 'S = فضا الحالات (Possible states) · A = الأفعال المتاحة · γ = نموذج الانتقال بين الحالات · s₀ = الحالة الابتدائية · G = شرط الهدف'
        },
        bullets: [
          { lead: 'S (State space):', text: 'كل الحالات الممكنة للنظام (مثلاً: تنبيه جديد، تحت التحقيق، محلول).' },
          { lead: 'A (Actions):', text: 'العمليات المسموح للنظام ينفذها (Validate logs، Investigate alert، Document outcome).' },
          { lead: 'γ (Transition model):', text: 'الدالة اللي بتقول لما أطبق فعل a على حالة s هوصل لانهي حالة جديدة s′.' },
          { lead: 's₀ (Initial state):', text: 'نقطة البداية قبل ما ننفذ أي خطوة (تنبيه ظهر، اللوجات لسه متفحصتش).' },
          { lead: 'G (Goal condition):', text: 'الشرط اللي لازم يتحقق في النهاية (تم التحقيق وتوثيق النتيجة).' }
        ],
        table: {
          caption: 'مثال قابلية التطبيق: Preconditions & Effects (سلايد 19)',
          headers: ['الفعل (Action)', 'الشروط المسبقة (Preconditions)', 'التأثيرات (Effects)'],
          rows: [
            ['Validate logs', 'Alert exists (التنبيه موجود)', 'Logs marked validated'],
            ['Investigate alert', 'Logs validated (اللوجات اتفحصت)', 'Investigation marked complete'],
            ['Document outcome', 'Investigation complete (التحقيق خلص)', 'Outcome recorded']
          ]
        }
      },
      {
        id: 'lec4-determinism',
        number: '03',
        title: 'التخطيط الكلاسيكي (Deterministic) مقابل الواقع الأمني',
        englishSubtitle: 'Why Determinism Breaks in Real Operations',
        intro: 'التخطيط الكلاسيكي بيفترض إن الدنيا وردي وكل فعل نتيجته مضمونة 100%. بس في الأمن السيبراني الحقيقي الدنيا مليانة عدم يقين:',
        table: {
          caption: 'مقارنة الافتراضات الكلاسيكية بالواقع (سلايد 21)',
          headers: ['التخطيط الكلاسيكي (Classical)', 'عمليات الأمن الحقيقية (Real Security Ops)'],
          rows: [
            ['الحالة الابتدائية s₀ معروفة بالكامل', 'بعض الحقائق ممكن تكون ناقصة أو غير مؤكدة'],
            ['الأفعال ليها نتائج متوقعة 100%', 'الأفعال ممكن تفشل (سيرفر واقع) أو تدي نتائج غير متوقعة'],
            ['ينفع تحسب الخطة كلها مقدماً', 'الخطة ممكن تحتاج تعديل وإعادة تخطيط مع ظهور أدلة جديدة'],
            ['شروط الهدف ثابتة ومحددة', 'الهدف ممكن يتغير حسب اللي هيطلع في التحقيق']
          ]
        },
        callout: {
          kind: 'tip',
          title: 'طب بنحل ده إزاي في الواقع؟',
          text: 'بنلجأ للتخطيط الشرطي (Contingent Planning)، النماذج الاحتمالية (Probabilistic Models — زي محاضرة 5!)، أو إعادة التخطيط (Replanning).'
        }
      },
      {
        id: 'lec4-strips',
        number: '04',
        title: 'تمثيل الأفعال بأسلوب STRIPS وليه الترتيب بيفرق',
        englishSubtitle: 'STRIPS: (Pre, Add, Del)',
        intro: 'عشان نكتب أي فعل بدقة للكمبيوتر بنمثله بـ 3 قوائم: Pre (لازم يكون موجود قبل ما أبدأ)، Add (حقائق بتبقى صح بعد التنفيذ)، و Del (حقائق بتتمسح وتبقى غلط بعد التنفيذ).',
        formula: {
          expression: 's′ = (s − Del(a)) ∪ Add(a),   if Pre(a) ⊆ s',
          explanation: 'الفعل مينفعش يتنفذ غير لو كل شروط Pre موجودة جوه الحالة الحالية s!'
        },
        diagram: {
          key: 'strips-svg',
          title: 'مثال A103: ليه مينفعش نعمل Escalate قبل ValidateEvidence؟',
          caption: 'في الحالة الأولية s₀ عندنا Critical(A103) بس لسه معندناش Validated(A103)، ففعل Escalate مرفوض لحد ما ValidateEvidence يضيفه!',
          alt: 'مخطط خطوات STRIPS لتنبيه A103'
        },
        bullets: [
          { lead: 'الخطوة 1 — Forward Search:', text: 'تبدأ من الحالة الابتدائية s₀ وتكبر لقدام نحو الهدف.' },
          { lead: 'الخطوة 2 — Backward Regression:', text: 'تبدأ من الهدف G وترجع لورا عشان تعرف إيه الأهداف الفرعية المطلوبة.' },
          { lead: 'الخطوة 3 — Hierarchical Planning:', text: 'تقسّم الخطة الكبيرة لمراحل ومهام فرعية أصغر.' },
          { lead: 'الخطوة 4 — Heuristic Search:', text: 'تستخدم دالة تقدير h(s) عشان تخمّن المجهود الباقي وتسرّع البحث.' },
          { lead: 'الخطوة 5 — Temporal / Resource Planning:', text: 'تدخّل المدة الزمنية، المواعيد النهائية، التبعيات، والطاقة الاستيعابية.' }
        ]
      },
      {
        id: 'lec4-kr-chaining',
        number: '05',
        title: 'تمثيل المعرفة (KR) و Forward vs. Backward Chaining',
        englishSubtitle: 'Expressiveness Trade-offs & Inference Directions',
        intro: 'كل ما لغة تمثيل المعرفة تبقى معبرة أكتر (Expressive)، كل ما الاستدلال فيها بيبقى أبطأ وأغلى حسابياً. أشهر 5 أشكال في المحاضرة:',
        bullets: [
          { lead: 'Propositional Facts:', text: 'جمل منطقية بسيطة (صح/غلط) زي Critical(A103).' },
          { lead: 'First-Order Predicates:', text: 'بتمثل كائنات وعلاقات زي Affects(A103, Server7).' },
          { lead: 'Production Rules:', text: 'قواعد شرطية زي: IF Critical(x) AND PublicFacing(x) THEN Escalate(x).' },
          { lead: 'Taxonomies / Ontologies:', text: 'تصنيف أنواع الأحداث والعلاقات بينهم.' },
          { lead: 'Structured Records:', text: 'سجلات منظمة فيها (timestamp, source, asset, evidence, confidence, status).' }
        ],
        table: {
          caption: 'الفرق بين Forward Chaining و Backward Chaining على مثال A101',
          headers: ['الطريقة', 'اتجاه التفكير', 'مثال القاعدة R1'],
          rows: [
            ['Forward Chaining (Data-driven)', 'من الحقائق المتاحة ← القواعد المطابقة ← الاستنتاجات الجديدة.', 'عندنا RepeatedFailures(A101) و PrivilegedAccount(A101) ← إذن نصل لـ HighPriority(A101).'],
            ['Backward Chaining (Goal-driven)', 'من الهدف المطلوب ← نشيك هل كل شروط القاعدة متوفرة؟', 'عايزين نثبت HighPriority(A101) ← نرجع نشيك هل الاتنين Premises متحققين؟']
          ]
        }
      },
      {
        id: 'lec4-logs-proof',
        number: '06',
        title: 'من نص اللوج للمعرفة: "الكلمة المفتاحية مش دليل!"',
        englishSubtitle: 'From Log Text to Knowledge & Provenance',
        intro: 'الخطوات الـ 6 النظيفة: Parse → Normalize (وتوحيد التوقيت وحفظ الأصل) → Extract candidate events → Correlate & deduplicate (في نافذة زمنية) → Represent as facts with provenance → Apply rules then plan & schedule.',
        bullets: [
          { lead: '“Failed login” لوحدها مش إثبات:', text: 'ممكن تكون هجوم، وممكن غلط في الكتابة، أو اختبار (test)، أو نص مقتبس!' },
          { lead: 'الاحتفاظ بالمصدر (Provenance):', text: 'لازم تسجل المصدر، الوقت، رقم الحدث، ورقم إصدار القاعدة (Rule version) للتتبع.' },
          { lead: 'المعلومة الناقصة = Unknown:', text: 'إياك تفترض إن المعلومة المفقودة True أو False من نفسك!' },
          { lead: 'تعارض القواعد:', text: 'لازم يكون في أولوية صريحة (Precedence) أو مراجعة بشرية (Human Review).' }
        ]
      },
      {
        id: 'lec4-priority-lab',
        number: '07',
        title: 'معادلة أولوية التنبيهات ودراسة حالة الجامعة (Interactive Lab)',
        englishSubtitle: 'Illustrative Priority Heuristic & University Case Study',
        intro: 'دي معادلة توضيحية لتعليم فكرة ترتيب الأولويات (مش معيار رسمي في الشركات). جرّب بنفسك تبدّل بين تنبيهات دراسة الحالة (A-103, A-101, A-104, A-102) أو تحرك السلايدرز!',
        formula: {
          expression: 'P = 0.40S + 0.25E + 0.20C + 0.15T',
          explanation: 'S = الخطورة (Severity) · E = التعرض/أهمية الأصل (Exposure) · C = ثقة الدليل (Confidence) · T = حساسية الوقت (Time sensitivity) — كل واحد من 1 لـ 5.'
        },
        interactiveLab: 'priority',
        table: {
          caption: 'دراسة حالة تنبيهات تسجيل الجامعة والجدول المقترح (سلايد 31–33)',
          headers: ['التنبيه', 'الدليل (Evidence)', 'السياق', 'درجة الأولوية', 'القرار المقترح'],
          rows: [
            ['A-103', 'ثغرة حرجة مؤكدة', 'خدمة عامة (Public-facing)', '5.00', '1. تصعيد فوري لمراجعة مصرح بيها تحت السياسة'],
            ['A-101', '18 دخول فاشل في 4 دقايق', 'حساب بصلاحيات عالية (Privileged)', '4.00', '2. تعيين أخصائي هويات للتحقق من السياق'],
            ['A-104', 'فشل متكرر عبر عدة حسابات', 'خدمة الهويات (Identity service)', '3.80', '3. ربط مع الأحداث القريبة مع حفظ الأصل (سبب مشترك؟ غير مؤكد!)'],
            ['A-102', 'رسالة "Access Denied" واحدة', 'بوابة الطلاب', '1.75', '4. فرز ومراجعة بعد فحص السلوك الطبيعي']
          ]
        },
        callout: {
          kind: 'note',
          title: 'القيود والتقييم (Limitations & Evaluation)',
          text: 'في أي سيستم حقيقي خد بالك من: False Positives (باسورد غلط عادي)، False Negatives (هجوم جديد ملوش قاعدة)، وعيوب الداتا (حقول ناقصة، تكرار، Clock skew). بنقيّم السيستم بـ: Precision, Recall, Time-to-triage, Schedule adherence, Analyst overrides.'
        }
      }
    ],
    keyTakeaways: [
      'الأربع طبقات بالترتيب: Knowledge Representation → Reasoning → Planning → Scheduling.',
      'Π = ⟨S, A, γ, s₀, G⟩ هو التعريف الصوري للتخطيط الكلاسيكي.',
      'STRIPS: الفعل يُطبق فقط لو Pre(a) ⊆ s، والناتج s′ = (s − Del(a)) ∪ Add(a).',
      'Forward Chaining = من الحقائق للنتيجة | Backward Chaining = من الهدف للأدلة.',
      'كلمة مفتاحية زي "Access Denied" مش دليل هجوم، والبيانات الناقصة تتسجل Unknown.',
      'معادلة الأولوية التوضيحية: P = 0.40S + 0.25E + 0.20C + 0.15T (النتائج: A-103=5.00, A-101=4.00, A-104=3.80, A-102=1.75).'
    ],
    temsahTricks: [
      {
        title: 'فرق جوهري: Planning ≠ Scheduling',
        text: 'Planning بتقول "إيه الخطوات وبالترتيب الصح؟". Scheduling بتقول "مين هيعمل كل خطوة وإمتى؟" مع مراعاة الوقت والطاقة الاستيعابية.',
        englishHint: 'Planning = ordered actions. Scheduling = assignment, resources & timestamps.'
      },
      {
        title: 'المعلومة الناقصة = Unknown مش False!',
        text: 'لو في معلومة ناقصة في اللوج إياك تفترض إنها False من نفسك — سجلها Unknown. وكلمة "Access Denied" لوحدها Candidate Evidence مش إثبات هجوم.',
        englishHint: 'Never silently treat missing data as False; keep provenance & human review.'
      }
    ],
    reviewQuestions: [
      {
        q: 'عرّف كل مكون في Π = ⟨S, A, γ, s₀, G⟩.',
        englishQ: 'Define each component of Π = ⟨S, A, γ, s₀, G⟩.',
        a: 'الخمس مكونات للتخطيط الكلاسيكي:',
        answerPoints: [
          { label: 'S', text: 'كل الحالات الممكنة اللي النظام ممكن يكون فيها (State Space).' },
          { label: 'A', text: 'الأفعال المسموح للنظام ينفّذها (Available Actions).' },
          { label: 'γ', text: 'نموذج الانتقال بين الحالات لما نطبق فعل: γ(s, a) = s′.' },
          { label: 's₀', text: 'الحالة الابتدائية اللي بنبدأ منها قبل أي خطوة (Initial State).' },
          { label: 'G', text: 'شرط الهدف اللي لازم يتحقق في النهاية (Goal Condition).' }
        ]
      },
      {
        q: 'ليه فعل Escalate(A103) غير قابل للتطبيق في بداية الحالة s₀؟',
        englishQ: 'Why is Escalate(A103) not applicable at the initial state s₀?',
        a: 'السبب في شرط Pre:',
        answerPoints: [
          { label: 'Pre', text: 'الفعل بيشترط وجود Validated(A103) جوه الحالة الحالية.' },
          { label: 's₀', text: 'الشرط ده مش موجود في البداية، فلازم ننفذ ValidateEvidence(A103) الأول عشان يضيفه.' }
        ]
      },
      {
        q: 'استخدم Forward Chaining عشان تستنتج HighPriority(A101).',
        englishQ: 'Use Forward Chaining to derive HighPriority(A101).',
        a: 'بنبدأ من الحقائق لحد ما نوصل للاستنتاج:',
        answerPoints: [
          { label: 'Facts', text: 'معانا RepeatedFailures(A101) و PrivilegedAccount(A101).' },
          { label: 'Rule R1', text: 'RepeatedFailures(x) ∧ PrivilegedAccount(x) → HighPriority(x).' },
          { label: 'Result', text: 'بالمطابقة المباشرة نستنتج HighPriority(A101).' }
        ]
      },
      {
        q: 'ليه رسالة "Access Denied" لوحدها مش كفاية لإثبات هجوم؟',
        englishQ: 'Why is “Access Denied” alone insufficient to prove an attack?',
        a: 'لأن تحليل النص بيطلع دليل مرشح بس:',
        answerPoints: [
          { label: 'الاحتمالات', text: 'ممكن يكون غلطة باسورد عادية، أو طالب فتح صفحة مش من صلاحياته، أو مجرد Test.' },
          { label: 'الحل', text: 'لازم سياق وتحقق إضافي قبل أي قرار تصعيد.' }
        ]
      },
      {
        q: 'اذكر 3 ضوابط بتحسّن القابلية للشرح والأمان (Explainability & Safety).',
        englishQ: 'Identify three controls that improve explainability and safety.',
        a: 'أهم 3 ضوابط عملية:',
        answerPoints: [
          { label: '1. Provenance', text: 'حفظ المصدر، التوقيت، رقم الحدث، وإصدار القاعدة (Rule Version).' },
          { label: '2. Unknown', text: 'معاملة المعلومة الناقصة على إنها Unknown مش True أو False.' },
          { label: '3. Human Review', text: 'اشتراط موافقة بشرية مصرح بيها قبل أي إجراء يعطّل الخدمة.' }
        ]
      }
    ]
  }
];
