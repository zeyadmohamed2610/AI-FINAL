export interface MathSymbolEntry {
  symbol: string;
  symbolEn?: string;
  nameEn: string;
  pronunciationAr: string;
  lecture: string;
  meaningAr: string;
  meaningEn: string;
  noteAr?: string;
  noteEn?: string;
}

export const MATH_SYMBOLS_GUIDE: MathSymbolEntry[] = [
  {
    symbol: 'γ',
    nameEn: 'Lowercase Greek Gamma',
    pronunciationAr: 'جاما (Gamma) — مش حرف Y الإنجليزي!',
    lecture: 'Lec 4',
    meaningAr: 'دالة الانتقال بين الحالات: γ(s, a) = s′ (لما أطبق فعل a على حالة s أوصل لحالة جديدة s′).',
    meaningEn: 'State-transition function: γ(s, a) = s′ (applying action a in state s yields next state s′).',
    noteAr: 'أكتر رمز بيلخبط لأنه شبه حرف y، لكنه في الأصل حرف يوناني اسمه جاما.',
    noteEn: 'Often mistaken for the letter "y", but it is the lowercase Greek letter gamma.',
  },
  {
    symbol: 'Π',
    nameEn: 'Capital Greek Pi',
    pronunciationAr: 'باي كبيرة (Capital Pi)',
    lecture: 'Lec 4',
    meaningAr: 'رمز مشكلة التخطيط الكلاسيكي كلها: Π = ⟨S, A, γ, s₀, G⟩.',
    meaningEn: 'Represents the entire classical planning problem 5-tuple: Π = ⟨S, A, γ, s₀, G⟩.',
  },
  {
    symbol: 'π',
    nameEn: 'Lowercase Greek Pi',
    pronunciationAr: 'باي صغيرة (Pi)',
    lecture: 'Lec 2 & 4',
    meaningAr: 'في محاضرة 2: سياسة القرار (Policy) في aₜ = π(oₜ). وفي محاضرة 4: تسلسل أفعال الخطة π = ⟨a₁, …, aₙ⟩.',
    meaningEn: 'In Lec 2: agent policy in aₜ = π(oₜ). In Lec 4: a plan (ordered sequence of actions) π = ⟨a₁, …, aₙ⟩.',
  },
  {
    symbol: '⟨ … ⟩',
    nameEn: 'Angle Brackets (Ordered Tuple)',
    pronunciationAr: 'أقواس زاوية (Tuple مرتب)',
    lecture: 'Lec 4',
    meaningAr: 'بتدل إن العناصر اللي جواها ليها ترتيب محدد وثابت: ⟨S, A, γ, s₀, G⟩.',
    meaningEn: 'Denotes an ordered tuple where element position matters: ⟨S, A, γ, s₀, G⟩.',
  },
  {
    symbol: 's₀',
    nameEn: 's-zero / s-naught',
    pronunciationAr: 'إس زيرو (s-naught)',
    lecture: 'Lec 4',
    meaningAr: 'الحالة الابتدائية اللي بنبدأ منها التخطيط قبل أي خطوة.',
    meaningEn: 'The initial state where planning begins before any action is executed.',
  },
  {
    symbol: 's′',
    nameEn: 's-prime',
    pronunciationAr: 'إس برايم (s-prime)',
    lecture: 'Lec 4',
    meaningAr: 'الحالة الجديدة اللي وصلنالها بعد تنفيذ الفعل a.',
    meaningEn: 'The next state produced after applying action a to state s.',
  },
  {
    symbol: '⊆',
    nameEn: 'Subset Of',
    pronunciationAr: 'مجموعة جزئية من (Subset)',
    lecture: 'Lec 4',
    meaningAr: 'شرط STRIPS: Pre(a) ⊆ s يعني كل الشروط المسبقة للفعل موجودة جوه الحالة s.',
    meaningEn: 'STRIPS applicability condition: Pre(a) ⊆ s means every precondition is present in state s.',
  },
  {
    symbol: '−  /  ∪',
    symbolEn: '−  &  ∪',
    nameEn: 'Set Difference & Union',
    pronunciationAr: 'طرح واتحاد المجموعات',
    lecture: 'Lec 4',
    meaningAr: 'في s′ = (s − Del(a)) ∪ Add(a): بنشيل حقائق Del(a) ونضيف حقائق Add(a).',
    meaningEn: 'In s′ = (s − Del(a)) ∪ Add(a): remove facts in Del(a), then add facts in Add(a).',
  },
  {
    symbol: '∧',
    nameEn: 'Logical AND',
    pronunciationAr: 'و المنطقية (AND)',
    lecture: 'Lec 4',
    meaningAr: 'الشرطين لازم يتحققوا مع بعض في نفس الوقت (مثلاً في القاعدة R1).',
    meaningEn: 'Logical conjunction: both conditions must hold simultaneously (e.g., in Rule R1).',
  },
  {
    symbol: '¬',
    nameEn: 'Logical NOT',
    pronunciationAr: 'نفي منطقي (NOT)',
    lecture: 'Lec 5',
    meaningAr: 'في P(B|¬A): احتمال الاختبار يطلع إيجابي رغم إن الشخص مش مريض (سليم).',
    meaningEn: 'Logical negation: in P(B|¬A), probability of a positive test given the disease is absent.',
  },
  {
    symbol: 'P(A|B)',
    nameEn: 'Conditional Probability',
    pronunciationAr: 'احتمال A بشرط B',
    lecture: 'Lec 5',
    meaningAr: 'الخط العمودي | بيتقرأ "بشرط / Given" — يعني احتمال A بعد ما عرفنا إن B حصل.',
    meaningEn: 'The vertical bar "|" reads "given" — probability of A given that evidence B occurred.',
  },
  {
    symbol: 'dy/dx',
    nameEn: 'Derivative / Gradient',
    pronunciationAr: 'مشتقة y بالنسبة لـ x',
    lecture: 'Lec 8',
    meaningAr: 'معدل تغير y لما x تتغير، ودي القيمة اللي PyTorch بتحسبها وتخزنها في x.grad.',
    meaningEn: 'Rate of change of y with respect to x; computed by backward() and stored in x.grad.',
  },
];
