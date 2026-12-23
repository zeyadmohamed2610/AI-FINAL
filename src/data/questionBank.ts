import type { OfficialQuestion } from '../types/course';

export const LECTURES_WITHOUT_OFFICIAL_QUESTIONS = [1, 5] as const;

export const OFFICIAL_QUESTION_BANK: OfficialQuestion[] = [
  // =========================================================
  // Lecture 2 — Page 44: "11. Review Questions" (10 questions)
  // =========================================================
  {
    id: 'ob-l2-q1',
    lectureId: 'lec-2',
    lectureNumber: 2,
    questionNumberLabel: 'Q1',
    kind: 'question',
    sourceSlide: 'Slide 44 · 11. Review Questions',
    questionEn: 'What is the difference between Narrow AI and AGI?',
    questionAr: 'إيه الفرق بين Narrow AI و AGI؟',
    summaryEn:
      'Narrow AI (ANI / Weak AI) is built to excel at a single specific task within a narrow domain, whereas Artificial General AI (AGI / Strong AI) is a theoretical system with human-like cognitive abilities across any domain.',
    summaryAr:
      'الـ Narrow AI (الذكاء الضيق) بيتبني عشان يبدع في مهمة واحدة محددة، إنما الـ AGI (الذكاء العام) ده نظام نظري لسه مش موجود يقدر يفكر ويتعلم في أي مجال زي الإنسان.',
    points: [
      {
        label: 'Scope & Domain',
        ar: 'Narrow AI بيشتغل في مهمة ومجال محددين (زي الشطرنج أو فلترة الـ Spam)، إنما AGI نظرياً بيغطي أي مهمة في أي مجال.',
        en: 'Narrow AI operates in a limited domain and specific task (e.g., chess, spam filtering); AGI would generalize across any domain.',
      },
      {
        label: 'Current Status',
        ar: 'كل أنظمة الـ AI الموجودة النهاردة — حتى النماذج اللغوية الكبيرة — تُعتبر Narrow AI. أما الـ AGI فلسه هدف مستقبلي/نظري.',
        en: 'Every AI system available today (including LLMs) is Narrow AI; AGI remains a theoretical future milestone.',
      },
    ],
  },
  {
    id: 'ob-l2-q2',
    lectureId: 'lec-2',
    lectureNumber: 2,
    questionNumberLabel: 'Q2',
    kind: 'question',
    sourceSlide: 'Slide 44 · 11. Review Questions',
    questionEn: 'Explain the difference between a reactive system and a learning system.',
    questionAr: 'اشرح الفرق بين Reactive System و Learning System.',
    summaryEn:
      'A reactive system responds to the current input using fixed predefined rules without improving on its own, while a learning system improves its future performance from data, experience, and feedback.',
    summaryAr:
      'الـ Reactive System بيرد على المدخل الحالي بقواعد ثابتة ومبيتطورش لوحده، إنما الـ Learning System بيتعلم من الداتا والتجربة والـ Feedback عشان يتحسن مع الوقت.',
    points: [
      {
        label: 'Reactive System',
        ar: 'بيعتمد على قواعد ثابتة مكتوبة مسبقاً (زي Firewall بيحظر IP معين). رده سريع ومتوقع لكن لو ظهر هجوم جديد مش بيعرف يتكيف لوحده.',
        en: 'Uses fixed predefined rules (e.g., a rule-based firewall blocking a known IP). Predictable, but cannot adapt to new patterns on its own.',
      },
      {
        label: 'Learning System',
        ar: 'بيتعلم الأنماط من البيانات والـ Feedback عشان يحسّن قراراته في المستقبل (زي فلتر Spam بيتحسن كل ما تبلّغه على إيميلات جديدة).',
        en: 'Extracts patterns from data and feedback to update its behavior over time (e.g., a spam classifier improving from user reports).',
      },
    ],
  },
  {
    id: 'ob-l2-q3',
    lectureId: 'lec-2',
    lectureNumber: 2,
    questionNumberLabel: 'Q3',
    kind: 'question',
    sourceSlide: 'Slide 44 · 11. Review Questions',
    questionEn: 'Define an intelligent agent.',
    questionAr: 'عرّف الوكيل الذكي (Intelligent Agent).',
    summaryEn:
      'An intelligent agent is a system that perceives its environment through sensors and acts upon that environment through actuators to achieve its goals.',
    summaryAr:
      'الـ Intelligent Agent هو نظام بيدرك البيئة اللي حواليه عن طريق Sensors (حساسات)، وينفذ أفعال جواها عن طريق Actuators (مشغلات) عشان يحقق هدفه.',
    points: [
      {
        label: 'Formula',
        ar: 'دالة الوكيل المبسطة: aₜ = π(oₜ)، يعني الفعل المختار aₜ بيعتمد على الملاحظة oₜ وسياسة القرار π.',
        en: 'Simplified agent mapping: aₜ = π(oₜ), selecting action aₜ from current observation oₜ via policy π.',
      },
      {
        label: 'Key Trait',
        ar: 'بيشتغل بشكل مستقل جوه البيئة وبيحاول يحقق أفضل نتيجة ممكنة حسب مقياس الأداء.',
        en: 'Operates inside an environment and chooses actions aimed at achieving its goal or best expected outcome.',
      },
    ],
  },
  {
    id: 'ob-l2-q4',
    lectureId: 'lec-2',
    lectureNumber: 2,
    questionNumberLabel: 'Q4',
    kind: 'question',
    sourceSlide: 'Slide 44 · 11. Review Questions',
    questionEn: 'What is the difference between a sensor and an actuator?',
    questionAr: 'إيه الفرق بين Sensor و Actuator؟',
    summaryEn:
      'Sensors gather input information from the environment (perception), while actuators execute actions that affect or change the environment.',
    summaryAr:
      'الـ Sensor وظيفته يستقبل بيانات من البيئة (إدخال)، أما الـ Actuator فوظيفته ينفذ الفعل ويأثر في البيئة (إخراج).',
    points: [
      {
        label: 'Sensor (Input)',
        ar: 'بيقرأ حالة البيئة — زي كاميرا، حساس تراب في روبوت مكنسة، أو قراءة Network Packets في نظام أمني.',
        en: 'Reads signals from the environment (e.g., cameras, dirt/bump sensors, network packet monitors).',
      },
      {
        label: 'Actuator (Output)',
        ar: 'بينفذ قرار الوكيل — زي عجلات المكنسة، ذراع روبوت، أو أمر Block/Alert في السيرفر.',
        en: 'Performs actions on the environment (e.g., wheels, vacuum motor, robotic arm, firewall block command).',
      },
    ],
  },
  {
    id: 'ob-l2-q5',
    lectureId: 'lec-2',
    lectureNumber: 2,
    questionNumberLabel: 'Q5',
    kind: 'question',
    sourceSlide: 'Slide 44 · 11. Review Questions',
    questionEn: 'What is a percept?',
    questionAr: 'يعني إيه Percept؟',
    summaryEn:
      'A percept is the perceptual input received by an agent from its sensors at a specific moment in time.',
    summaryAr:
      'الـ Percept هو المعلومة أو الإدخال اللي الوكيل بيستقبله من حساسات البيئة في لحظة زمنية معينة.',
    points: [
      {
        label: 'Example',
        ar: 'في روبوت المكنسة، "الأرضية في الأوضة A فيها تراب دلوقتي" ده Percept. وتسلسل الإدراكات كلها بيتسمى Percept Sequence.',
        en: 'For a vacuum robot, detecting "dirt at location A right now" is a percept; the full history is the percept sequence.',
      },
    ],
  },
  {
    id: 'ob-l2-q6',
    lectureId: 'lec-2',
    lectureNumber: 2,
    questionNumberLabel: 'Q6',
    kind: 'question',
    sourceSlide: 'Slide 44 · 11. Review Questions',
    questionEn: 'Explain the agent interaction cycle.',
    questionAr: 'اشرح دورة تفاعل الوكيل (Agent Interaction Cycle).',
    summaryEn:
      'The agent runs a continuous 5-step loop: Perceive → Process → Decide → Act → Observe (the new state and feedback).',
    summaryAr:
      'الوكيل بيلف في حلقة مستمرة من 5 خطوات: يدرك ← يعالج ← يقرر ← ينفذ ← يلاحظ النتيجة الجديدة.',
    points: [
      { label: '1. Perceive', ar: 'يستقبل البيانات (Percepts) من البيئة عبر Sensors.', en: 'Collects percepts from the environment via sensors.' },
      { label: '2. Process', ar: 'يحلل البيانات ويفهم الحالة الحالية.', en: 'Interprets inputs and updates its internal state.' },
      { label: '3. Decide', ar: 'يختار أنسب فعل حسب الهدف وسياسة القرار π.', en: 'Selects the best action according to its goal/policy π.' },
      { label: '4. Act', ar: 'ينفذ الفعل في البيئة عبر Actuators.', en: 'Executes the chosen action via actuators.' },
      { label: '5. Observe', ar: 'يراقب نتيجة الفعل وتغير البيئة عشان يبدأ دورة جديدة ويتعلم.', en: 'Observes the resulting environment state and feedback for the next cycle.' },
    ],
  },
  {
    id: 'ob-l2-q7',
    lectureId: 'lec-2',
    lectureNumber: 2,
    questionNumberLabel: 'Q7',
    kind: 'question',
    sourceSlide: 'Slide 44 · 11. Review Questions',
    questionEn: 'What does it mean for an agent to be rational?',
    questionAr: 'يعني إيه إن الوكيل يكون Rational (عقلاني)؟',
    summaryEn:
      'A rational agent selects the action expected to maximize its performance measure, given its percept sequence, built-in knowledge, and available actions — without requiring omniscience or perfection.',
    summaryAr:
      'الوكيل العقلاني هو اللي بيختار الفعل اللي يعظّم مقياس الأداء المتوقع بناءً على الإدراكات والمعرفة والأفعال المتاحة ليه — مش لازم يكون عارف الغيب أو معصوم من الغلط.',
    points: [
      {
        label: 'Depends On 4 Things',
        ar: 'مقياس الأداء (Performance Measure)، تسلسل الإدراكات (Percept Sequence)، المعرفة المسبقة، والأفعال المتاحة.',
        en: 'The performance measure, percept sequence so far, built-in knowledge, and available actions.',
      },
      {
        label: 'Rational ≠ Omniscient',
        ar: 'تريكة امتحان: العقلانية مش معناها "دائماً صح في كل الأحوال"، بل معناها "عمل أفضل قرار ممكن بالمعلومات اللي معاه ساعتها".',
        en: 'Key distinction: Rationality maximizes expected outcome with available info — it does not guarantee perfect outcomes when the future is uncertain.',
      },
    ],
  },
  {
    id: 'ob-l2-q8',
    lectureId: 'lec-2',
    lectureNumber: 2,
    questionNumberLabel: 'Q8',
    kind: 'question',
    sourceSlide: 'Slide 44 · 11. Review Questions',
    questionEn: 'What does PEAS stand for?',
    questionAr: 'اختصار PEAS بيرمز لإيه؟',
    summaryEn:
      'PEAS stands for Performance Measure, Environment, Actuators, and Sensors — the four elements used to specify a task environment when designing an intelligent agent.',
    summaryAr:
      'PEAS هو إطار بنوصّف بيه مهمة وبيئة أي وكيل ذكي قبل ما نصممه، وبيتكون من 4 حاجات:',
    points: [
      { label: 'P — Performance Measure', ar: 'مقياس النجاح (إزاي هنحكم إن الوكيل شغال كويس؟ زي النظافة أو تقليل الوقت).', en: 'Criterion used to evaluate how successful the agent is.' },
      { label: 'E — Environment', ar: 'البيئة اللي الوكيل بيتحرك ويتفاعل جواها (زي غرف البيت أو شبكة الشركة).', en: 'The surroundings and context in which the agent operates.' },
      { label: 'A — Actuators', ar: 'الوسائل اللي بينفذ بيها أفعاله على البيئة.', en: 'Mechanisms used to execute actions.' },
      { label: 'S — Sensors', ar: 'الأدوات اللي بيجمع بيها مدخلات وإدراكات من البيئة.', en: 'Devices or inputs used to perceive the environment.' },
    ],
  },
  {
    id: 'ob-l2-q9',
    lectureId: 'lec-2',
    lectureNumber: 2,
    questionNumberLabel: 'Q9',
    kind: 'question',
    sourceSlide: 'Slide 44 · 11. Review Questions',
    questionEn: 'What are the four components of a learning agent?',
    questionAr: 'إيه هي المكونات الأربعة للـ Learning Agent؟',
    summaryEn:
      'A learning agent consists of four components: Performance Element, Learning Element, Critic, and Problem Generator.',
    summaryAr:
      'أي وكيل متعلم بيتكون من 4 أجزاء رئيسية بتشتغل مع بعض عشان يتحسن باستمرار:',
    points: [
      { label: '1. Performance Element', ar: 'المسؤول عن اختيار وتنفيذ الأفعال الفعلية دلوقتي.', en: 'Selects external actions based on current percepts.' },
      { label: '2. Learning Element', ar: 'الجزء اللي بيعمل التعديلات والتحسينات عشان الأداء يبقى أحسن.', en: 'Responsible for making improvements to the performance element.' },
      { label: '3. Critic', ar: 'بيقيّم أداء الوكيل مقارنة بمعيار ثابت ويبعت Feedback للـ Learning Element.', en: 'Evaluates performance against a fixed standard and sends feedback.' },
      { label: '4. Problem Generator', ar: 'بيقترح تجارب وأفعال استكشافية جديدة عشان الوكيل يتعلم حاجات ماكانش يعرفها.', en: 'Suggests exploratory actions to gain new, informative experience.' },
    ],
  },
  {
    id: 'ob-l2-q10',
    lectureId: 'lec-2',
    lectureNumber: 2,
    questionNumberLabel: 'Q10',
    kind: 'question',
    sourceSlide: 'Slide 44 · 11. Review Questions',
    questionEn: 'Why does feedback not necessarily guarantee improvement?',
    questionAr: 'ليه وجود Feedback مش بيضمن بالضرورة إن النظام يتحسن؟',
    summaryEn:
      'Feedback alone does not guarantee improvement unless it is relevant, accurate, properly incorporated into updates, and evaluated objectively.',
    summaryAr:
      'وجود Feedback لوحده مش كفاية؛ لازم يكون مناسب ودقيق ويتوظّف صح في تحديث النظام ويتقاس أثره، وإلا ممكن يبوّظ الأداء بدل ما يحسنه.',
    points: [
      { label: 'Quality & Relevance', ar: 'لو الـ Feedback متحيز أو غير مرتبط بالهدف أو مليان Noise، النظام هيتعلم حاجات غلط.', en: 'If feedback is noisy, biased, or irrelevant to the performance measure, learning degrades.' },
      { label: 'Proper Use & Evaluation', ar: 'لازم الـ Learning Element يستخدم الـ Feedback بشكل سليم ويختبر هل الأداء فعلاً اتحسن بعد التعديل.', en: 'Feedback must be applied correctly during updates and validated through proper evaluation.' },
    ],
  },

  // =========================================================
  // Lecture 4 — Page 35: "Discussion / assessment" (6 questions)
  // =========================================================
  {
    id: 'ob-l4-q1',
    lectureId: 'lec-4',
    lectureNumber: 4,
    questionNumberLabel: 'Q1',
    kind: 'question',
    sourceSlide: 'Slide 35 · Discussion / assessment',
    questionEn: 'Define each component of Π = ⟨S, A, γ, s₀, G⟩.',
    questionAr: 'عرّف كل مكون في خماسية التخطيط Π = ⟨S, A, γ, s₀, G⟩.',
    summaryEn:
      'Classical planning is modeled as a 5-tuple defining states, actions, transitions, initial state, and goal condition.',
    summaryAr:
      'التخطيط الكلاسيكي بيتوصف بخماسية مرتبة بتحدد الحالات والأفعال والانتقال والبداية والهدف:',
    points: [
      { label: 'S', ar: 'مجموعة كل الحالات الممكنة في المشكلة (Set of possible states).', en: 'Set of all possible states.' },
      { label: 'A', ar: 'مجموعة الأفعال المتاحة اللي نقدر ننفذها (Set of actions).', en: 'Set of available actions.' },
      { label: 'γ', ar: 'دالة الانتقال: بتاخد حالة حالية وفعل وتطلع الحالة الجديدة s′ = γ(s, a).', en: 'State-transition function mapping (s, a) to the next state s′.' },
      { label: 's₀', ar: 'الحالة الابتدائية اللي بنبدأ منها (Initial state).', en: 'Initial state where planning begins.' },
      { label: 'G', ar: 'شرط الهدف أو مجموعة حالات الهدف المطلوب الوصول ليها (Goal condition).', en: 'Goal condition (or set of goal states) to satisfy.' },
    ],
  },
  {
    id: 'ob-l4-q2',
    lectureId: 'lec-4',
    lectureNumber: 4,
    questionNumberLabel: 'Q2',
    kind: 'question',
    sourceSlide: 'Slide 35 · Discussion / assessment',
    questionEn: 'Why can Escalate(A103) be inapplicable before validation?',
    questionAr: 'ليه فعل Escalate(A103) مينفعش يتطبق قبل خطوة الـ Validation؟',
    summaryEn:
      'In STRIPS planning, an action is applicable only if Pre(a) ⊆ s. Escalate(A103) requires Validated(A103) in its preconditions, which is absent in s₀ until ValidateEvidence(A103) runs.',
    summaryAr:
      'في STRIPS، أي فعل مينفعش يتنفذ إلا لو كل شروطه المسبقة Pre(a) متحققة جوه الحالة الحالية s، وشرط Validated(A103) مش موجود في البداية.',
    points: [
      {
        label: 'STRIPS Rule',
        ar: 'الفعل a يكون قابل للتطبيق فقط لما Pre(a) ⊆ s.',
        en: 'Action a is applicable only when Pre(a) ⊆ s.',
      },
      {
        label: 'Missing Precondition',
        ar: 'شرط Escalate(A103) بيطلب Validated(A103)، وده غير موجود في الحالة الابتدائية s₀.',
        en: 'Escalate(A103) requires Validated(A103), which is not present in s₀.',
      },
      {
        label: 'Required Prior Step',
        ar: 'لازم الأول ننفذ ValidateEvidence(A103) عشان يضيف Validated(A103) في Add List، وبعدها يصبح التصعيد ممكناً.',
        en: 'ValidateEvidence(A103) must execute first to add Validated(A103) to the state before escalating.',
      },
    ],
  },
  {
    id: 'ob-l4-q3',
    lectureId: 'lec-4',
    lectureNumber: 4,
    questionNumberLabel: 'Q3',
    kind: 'question',
    sourceSlide: 'Slide 35 · Discussion / assessment',
    questionEn: 'Use forward chaining to derive HighPriority(A101).',
    questionAr: 'استخدم Forward Chaining عشان تستنتج HighPriority(A101).',
    summaryEn:
      'Starting from known facts about alert A101 and matching them against rule R1 (data-driven reasoning), forward chaining derives HighPriority(A101).',
    summaryAr:
      'في الـ Forward Chaining بنبدأ من الحقائق (Facts) الموجودة عندنا ونطابقها مع القواعد (Rules) عشان نطلع بالنتيجة خطوة بخطوة:',
    points: [
      { label: 'Fact 1', ar: 'RepeatedFailures(A101) — في محاولات دخول فاشلة متكررة في التنبيه A101.', en: 'RepeatedFailures(A101) is observed in the state.' },
      { label: 'Fact 2', ar: 'PrivilegedAccount(A101) — الحساب المستهدف صاحب صلاحيات عالية.', en: 'PrivilegedAccount(A101) is confirmed.' },
      { label: 'Rule R1', ar: 'IF RepeatedFailures(x) ∧ PrivilegedAccount(x) THEN HighPriority(x).', en: 'IF RepeatedFailures(x) ∧ PrivilegedAccount(x) THEN HighPriority(x).' },
      { label: 'Conclusion', ar: 'بتطابق الشروط عند x = A101 ← نستنتج فوراً HighPriority(A101).', en: 'Matching x = A101 fires R1 and derives HighPriority(A101).' },
    ],
  },
  {
    id: 'ob-l4-q4',
    lectureId: 'lec-4',
    lectureNumber: 4,
    questionNumberLabel: 'Q4',
    kind: 'question',
    sourceSlide: 'Slide 35 · Discussion / assessment',
    questionEn: 'Why is “Access Denied” alone insufficient to prove an attack?',
    questionAr: 'ليه رسالة "Access Denied" لوحدها مش كفاية لإثبات إن فيه هجوم؟',
    summaryEn:
      'Raw text like "Access Denied" is only candidate evidence, not a verified attack — it could be a harmless typo, routine test, misconfiguration, or quoted text.',
    summaryAr:
      'العبارة النصية لوحدها تُعتبر Candidate Evidence (دليل مبدئي) بس مش إثبات قاطع، لأن ليها تفسيرات عادية كتير غير الهجوم.',
    points: [
      {
        label: 'Candidate ≠ Verified Fact',
        ar: 'ممكن تكون غلطة باسورد من موظف عادي، اختبار روتيني، أو جملة منقولة جوه نص/تقرير.',
        en: 'It could be a benign typo, scheduled test, configuration issue, or quoted message in a ticket.',
      },
      {
        label: 'Missing Context',
        ar: 'لازم تتأكد من السياق والتكرار ومصدر الحدث (Provenance) وحساسية الحساب قبل ما نحكم إنها Attack.',
        en: 'Verification requires checking provenance, frequency, timestamp, and account context before classifying it as an attack.',
      },
    ],
  },
  {
    id: 'ob-l4-q5',
    lectureId: 'lec-4',
    lectureNumber: 4,
    questionNumberLabel: 'Q5',
    kind: 'question',
    sourceSlide: 'Slide 35 · Discussion / assessment',
    questionEn: 'Distinguish planning from scheduling in the case study.',
    questionAr: 'فرّق بين Planning و Scheduling في دراسة الحالة (Case Study).',
    summaryEn:
      'Planning decides which actions to perform and in what logical order, while Scheduling assigns those actions to specific analysts, time slots, and resources under deadlines and capacity constraints.',
    summaryAr:
      'الـ Planning بيرتب "إيه الخطوات اللي تتعمل وبأني ترتيب منطقي"، أما الـ Scheduling فبيحدد "مين ينفذ كل خطوة وإمتى" حسب الوقت والطاقة المتاحة.',
    points: [
      {
        label: 'Planning (What & Order)',
        ar: 'مثال: ValidateEvidence → Escalate → NotifyTeam (تسلسل الأفعال لتحقيق الهدف G).',
        en: 'Produces an ordered action sequence (e.g., ValidateEvidence → Escalate → NotifyTeam) satisfying preconditions and goals.',
      },
      {
        label: 'Scheduling (Who, When & Capacity)',
        ar: 'مثال: تعيين المحلل أحمد لفحص A101 الساعة 10:00 صباحاً قبل انتهاء مهلة الـ SLA حسب عدد المحللين المتاحين.',
        en: 'Assigns tasks to analysts, shifts, and time slots while respecting deadlines, priority scores, and team capacity.',
      },
    ],
  },
  {
    id: 'ob-l4-q6',
    lectureId: 'lec-4',
    lectureNumber: 4,
    questionNumberLabel: 'Q6',
    kind: 'question',
    sourceSlide: 'Slide 35 · Discussion / assessment',
    questionEn: 'Identify three controls that improve explainability and safety.',
    questionAr: 'اذكر 3 ضوابط بتحسّن القابلية للشرح والأمان (Explainability & Safety).',
    summaryEn:
      'Three key controls from the lecture are: (1) Provenance tracking, (2) Representing missing information as Unknown rather than False, and (3) Explicit rule precedence with human review for high-impact or conflicting cases.',
    summaryAr:
      'الـ 3 ضوابط الأساسية اللي المحاضرة ركزت عليهم عشان القرارات تبقى آمنة وقابلة للمراجعة والتفسير:',
    points: [
      {
        label: '1. Provenance Tracking',
        ar: 'الاحتفاظ بمصدر كل حقيقة، وقت الحدث (Timestamp)، ورقم وإصدار القاعدة اللي اتطبقت.',
        en: 'Store source, timestamp, event ID, and rule version for every derived fact.',
      },
      {
        label: '2. Missing Info = Unknown',
        ar: 'التعامل مع المعلومة الناقصة على إنها Unknown مش False عشان النظام مياخدش قرار متهور.',
        en: 'Treat missing data explicitly as Unknown rather than assuming False.',
      },
      {
        label: '3. Precedence & Human Review',
        ar: 'تحديد أولوية واضحة للقواعد المتعارضة وإلزام مراجعة بشرية (Human-in-the-loop) في القرارات الحساسة.',
        en: 'Enforce explicit rule precedence and require human review for conflicts or high-impact actions.',
      },
    ],
  },

  // =========================================================
  // Lecture 7 — Page 43–44: "Knowledge Check" (6 questions)
  // =========================================================
  {
    id: 'ob-l7-q1',
    lectureId: 'lec-7',
    lectureNumber: 7,
    questionNumberLabel: 'Q1',
    kind: 'question',
    sourceSlide: 'Slide 43–44 · Knowledge Check',
    questionEn: 'What is the difference between a feature and a label?',
    questionAr: 'إيه الفرق بين Feature و Label؟',
    summaryEn:
      'Official Suggested Answer: A feature is an input variable; a label is the known target to predict.',
    summaryAr:
      'الـ Feature هي المدخل (المتغير) اللي الموديل بيقرأه، إنما الـ Label هي الإجابة/الهدف اللي عايزين الموديل يتنبأ بيه.',
    points: [
      { label: 'Feature (X)', ar: 'بيانات الإدخال زي مساحة الشقة، عدد الساعات، أو حجم الـ Packet.', en: 'Input variable(s) fed into the model (e.g., age, traffic size, hours studied).' },
      { label: 'Label (y)', ar: 'القيمة المستهدفة المعروفة في بيانات التدريب (Supervised) اللي الموديل بيتعلم يتوقعها.', en: 'Known target output used for training/evaluation in supervised learning.' },
    ],
  },
  {
    id: 'ob-l7-q2',
    lectureId: 'lec-7',
    lectureNumber: 7,
    questionNumberLabel: 'Q2',
    kind: 'question',
    sourceSlide: 'Slide 43–44 · Knowledge Check',
    questionEn: 'Which learning type requires labeled examples?',
    questionAr: 'أنهي نوع تعلم بيحتاج بيانات عليها Labels؟',
    summaryEn: 'Official Suggested Answer: Supervised learning.',
    summaryAr: 'التعلم بالإشراف — Supervised Learning.',
    points: [
      {
        label: 'Supervised Learning',
        ar: 'بيتعلم من أمثلة محلولة جاهزة (Input + Known Label)، زي Classification و Regression.',
        en: 'Trains on labeled input-output pairs (X, y) for tasks such as classification and regression.',
      },
    ],
  },
  {
    id: 'ob-l7-q3',
    lectureId: 'lec-7',
    lectureNumber: 7,
    questionNumberLabel: 'Q3',
    kind: 'question',
    sourceSlide: 'Slide 43–44 · Knowledge Check',
    questionEn: 'Is predicting monthly medicine demand classification or regression?',
    questionAr: 'توقّع الطلب الشهري على الدواء يعتبر Classification ولا Regression؟',
    summaryEn:
      'Official Suggested Answer: Regression, because the output is a numeric quantity.',
    summaryAr: 'يُعتبر Regression، لأن الناتج المطلوب رقم/كمية عددية مش فئة.',
    points: [
      {
        label: 'Why Regression?',
        ar: 'المطلوب توقع عدد علب/كمية مستمرة (مثلاً 420 علبة)، مش تصنيف لـ Spam/Not Spam.',
        en: 'The target is a continuous numeric quantity rather than a discrete category/class.',
      },
    ],
  },
  {
    id: 'ob-l7-q4',
    lectureId: 'lec-7',
    lectureNumber: 7,
    questionNumberLabel: 'Q4',
    kind: 'question',
    sourceSlide: 'Slide 43–44 · Knowledge Check',
    questionEn: 'What is the purpose of a train/test split?',
    questionAr: 'إيه الغرض من تقسيمة Train / Test Split؟',
    summaryEn:
      'Official Suggested Answer: To estimate performance on data not used for training.',
    summaryAr:
      'عشان نقيس أداء الموديل على داتا جديدة ماشافهاش وقت التدريب ونتأكد إنه بيتعلم بجد مش بيحفظ.',
    points: [
      {
        label: 'Fair Evaluation',
        ar: 'جزء Train بيتعلم منه الموديل، وجزء Test بيبقى مخفي عشان يختبر التعميم (Generalization) بعدل.',
        en: 'Holds out unseen test data so evaluation measures real generalization rather than memorization.',
      },
    ],
  },
  {
    id: 'ob-l7-q5',
    lectureId: 'lec-7',
    lectureNumber: 7,
    questionNumberLabel: 'Q5',
    kind: 'question',
    sourceSlide: 'Slide 43–44 · Knowledge Check',
    questionEn: 'Why should we create a virtual environment?',
    questionAr: 'ليه المفروض نعمل Virtual Environment (.venv)؟',
    summaryEn:
      'Official Suggested Answer: To isolate project dependencies and reduce package conflicts.',
    summaryAr:
      'عشان نعزل مكتبات كل مشروع لوحده ومنع تعارض الإصدارات بين المشاريع المختلفة.',
    points: [
      {
        label: 'Isolation & Cleanliness',
        ar: 'لو مشروع محتاج نسخة قديمة ومشروع تاني محتاج نسخة جديدة من نفس المكتبة، الـ .venv بتمنع إنهم يبوظوا بعض.',
        en: 'Keeps each project’s package versions separated so installing or upgrading libraries never breaks other projects.',
      },
    ],
  },
  {
    id: 'ob-l7-q6',
    lectureId: 'lec-7',
    lectureNumber: 7,
    questionNumberLabel: 'Q6',
    kind: 'question',
    sourceSlide: 'Slide 43–44 · Knowledge Check',
    questionEn: 'Name two packages used for data handling or visualization.',
    questionAr: 'اذكر مكتبتين بيُستخدموا في التعامل مع البيانات أو الرسم البياني (Visualization).',
    summaryEn:
      'Official Suggested Answer: pandas and NumPy (data); Matplotlib and Seaborn (visualization).',
    summaryAr:
      'للبيانات: pandas و NumPy — وللرسم البياني والـ Visualization: Matplotlib و Seaborn.',
    points: [
      { label: 'Data Handling', ar: 'NumPy (مصفوفات وحسابات رقمية) و pandas (جداول DataFrames).', en: 'NumPy (numerical arrays) and pandas (tabular DataFrames).' },
      { label: 'Visualization', ar: 'Matplotlib (رسوم أساسية) و Seaborn (رسوم إحصائية أرقى).', en: 'Matplotlib (core plotting) and Seaborn (statistical plots).' },
    ],
  },

  // =========================================================
  // Lecture 8 — Page 39: "Quick knowledge check" (5 Qs) + Page 37 Activity
  // =========================================================
  {
    id: 'ob-l8-q1',
    lectureId: 'lec-8',
    lectureNumber: 8,
    questionNumberLabel: 'Q1',
    kind: 'question',
    sourceSlide: 'Slide 39 · Quick knowledge check',
    questionEn: 'What is the main purpose of a tensor?',
    questionAr: 'إيه الغرض الأساسي من الـ Tensor؟',
    summaryEn: 'Official Answer: To represent numerical data across dimensions.',
    summaryAr: 'تمثيل وتخزين البيانات الرقمية في بُعد واحد أو عدة أبعاد (0D, 1D, 2D, 3D...).',
    points: [
      {
        label: 'Dimensional Data',
        ar: 'زي Scalar (0D)، Vector (1D)، Matrix (2D)، أو صور/دفعات بيانات بأبعاد أعلى (3D+).',
        en: 'Unified structure for scalars (0D), vectors (1D), matrices (2D), and higher-dimensional batches (3D+).',
      },
    ],
  },
  {
    id: 'ob-l8-q2',
    lectureId: 'lec-8',
    lectureNumber: 8,
    questionNumberLabel: 'Q2',
    kind: 'question',
    sourceSlide: 'Slide 39 · Quick knowledge check',
    questionEn: 'What does requires_grad=True do?',
    questionAr: 'إيه فايدة requires_grad=True في PyTorch؟',
    summaryEn:
      'Official Answer: It asks PyTorch to track operations for gradient calculation.',
    summaryAr:
      'بتطلب من PyTorch تتبع العمليات الحسابية اللي بتحصل على التينسور عشان تعرف تحسب الـ Gradients بعدين.',
    points: [
      {
        label: 'Autograd Tracking',
        ar: 'بتبني الـ Computational Graph تلقائياً وتسمح بتشغيل backward() لحساب المشتقات.',
        en: 'Builds the computational graph during the forward pass so autograd can compute derivatives later.',
      },
    ],
  },
  {
    id: 'ob-l8-q3',
    lectureId: 'lec-8',
    lectureNumber: 8,
    questionNumberLabel: 'Q3',
    kind: 'question',
    sourceSlide: 'Slide 39 · Quick knowledge check',
    questionEn: 'What does loss.backward() calculate?',
    questionAr: 'دالة loss.backward() بتحسب إيه بالظبط؟',
    summaryEn:
      'Official Answer: Gradients of the loss with respect to tracked tensors.',
    summaryAr:
      'بتحسب مشتقات الـ Loss (الـ Gradients) بالنسبة لكل التينسورز المتتبّعة اللي عندها requires_grad=True.',
    points: [
      {
        label: 'Stored in .grad',
        ar: 'النتائج بتتخزن جوه الخاصية .grad لكل parameter عشان الـ optimizer يعرف يحدّث الأوزان في الاتجاه اللي يقلل الخطأ.',
        en: 'Stores computed gradients in each tracked tensor’s .grad attribute so the optimizer can update parameters.',
      },
    ],
  },
  {
    id: 'ob-l8-q4',
    lectureId: 'lec-8',
    lectureNumber: 8,
    questionNumberLabel: 'Q4',
    kind: 'question',
    sourceSlide: 'Slide 39 · Quick knowledge check',
    questionEn: 'What is the role of DataLoader?',
    questionAr: 'إيه دور DataLoader في PyTorch؟',
    summaryEn:
      'Official Answer: To provide samples in batches and optionally shuffle them.',
    summaryAr:
      'بتسحّب العينات من الـ Dataset وتقدمها على هيئة دفعات (mini-batches) وتقدر تخلط ترتيبها (shuffle).',
    points: [
      {
        label: 'Batching & Shuffling',
        ar: 'بتوفر الوقت وتجهّز البيانات تلقائياً في شكل batches مرتبة أو مخلوطة في كل Epoch.',
        en: 'Wraps a Dataset to iterate cleanly in mini-batches with optional shuffling per epoch.',
      },
    ],
  },
  {
    id: 'ob-l8-q5',
    lectureId: 'lec-8',
    lectureNumber: 8,
    questionNumberLabel: 'Q5',
    kind: 'question',
    sourceSlide: 'Slide 39 · Quick knowledge check',
    questionEn: 'Why use mini-batches?',
    questionAr: 'ليه بنستخدم Mini-batches في التدريب؟',
    summaryEn:
      'Official Answer: They make training manageable and support efficient computation.',
    summaryAr:
      'عشان تخلي التدريب أسهل وأكثر كفاءة في استهلاك الذاكرة وحسابات المعالج أو الـ GPU.',
    points: [
      {
        label: 'Memory & Efficiency',
        ar: 'بدل ما نحمّل الداتا كلها مرة واحدة وتخلص الرام، بنعالج مجموعات صغيرة بسرعة وتوازن كويس.',
        en: 'Balances memory usage with fast vectorized hardware computation instead of loading the entire dataset at once.',
      },
    ],
  },
  {
    id: 'ob-l8-act',
    lectureId: 'lec-8',
    lectureNumber: 8,
    questionNumberLabel: 'LAB',
    kind: 'activity',
    sourceSlide: 'Slide 37 · Student activity: explore tensors and gradients',
    questionEn: 'Create a 3×3 tensor from 1 to 9 (inspect shape, ndim, dtype, row sums, mean, reshape to 1D), and evaluate y = 3x² + 2x at x = 5 with its gradient dy/dx.',
    questionAr: 'نشاط الطالب: اعمل Tensor بحجم 3×3 من 1 لـ 9 (وهاتها shape، ndim، dtype، مجموع الصفوف، المتوسط، و Reshape لـ 1D)، واحسب y = 3x² + 2x عند x = 5 ومشتقتها.',
    summaryEn:
      'Tensor stats: shape [3, 3], ndim = 2, dtype = torch.int64, row sums = [6, 15, 24], mean = 5.0, 1D = [1..9]. Gradient: y = 85 and x.grad = 32.',
    summaryAr:
      'حل النشاط العملي كاملاً بالخطوات من معادلات وتينسورز محاضرة 8:',
    points: [
      { label: 'shape / ndim / dtype', ar: 'shape = torch.Size([3, 3]) · ndim = 2 · dtype = torch.int64.', en: 'shape = torch.Size([3, 3]) · ndim = 2 · dtype = torch.int64.' },
      { label: 'Row sums & Mean', ar: 'مجموع الصفوف (dim=1) = [6, 15, 24] · المتوسط (float) = 45 / 9 = 5.0.', en: 'Row sums (dim=1) = [6, 15, 24] · Mean (float) = 45 / 9 = 5.0.' },
      { label: 'Reshape to 1D', ar: 'reshape(-1) يطلع: [1, 2, 3, 4, 5, 6, 7, 8, 9].', en: 'reshape(-1) produces: [1, 2, 3, 4, 5, 6, 7, 8, 9].' },
      { label: 'Forward (x = 5)', ar: 'y = 3(5)² + 2(5) = 3(25) + 10 = 75 + 10 = 85.', en: 'y = 3(5)² + 2(5) = 75 + 10 = 85.' },
      { label: 'Backward (dy/dx)', ar: 'dy/dx = 6x + 2 ← عند x = 5 يبقى x.grad = 6(5) + 2 = 32.', en: 'dy/dx = 6x + 2 → at x = 5, x.grad = 6(5) + 2 = 32.' },
    ],
  },
];
