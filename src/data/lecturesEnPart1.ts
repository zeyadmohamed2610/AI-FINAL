import type { LectureData } from '../types/course';

export const LECTURES_EN_PART_1: LectureData[] = [
  {
    id: 'lec-1',
    slug: 'lecture-1',
    number: 1,
    displayLabel: 'Lecture 1',
    title: 'Introduction to Artificial Intelligence',
    englishTitle: 'Introduction to Artificial Intelligence',
    subtitle: 'Definitions, History, Four Quadrants, and Core Concepts',
    slideCount: 29,
    readTimeMin: 12,
    lectureGoal:
      'Understand what AI actually is beyond science fiction: when it began, the four Russell & Norvig approaches, the Sense → Reason → Act loop, AI winters, and why modern AI is booming now.',
    englishGoal:
      'Understand what AI actually is beyond science fiction: when it began, the four Russell & Norvig approaches, the Sense → Reason → Act loop, AI winters, and why modern AI is booming now.',
    summary:
      'Foundations of Artificial Intelligence covering definitions, the four quadrants, historical milestones, Narrow vs. General AI, and practical course applications.',
    outcomes: [
      'Define AI and explain the four Russell & Norvig quadrants.',
      'Explain the Sense → Reason → Act → Improve cognitive loop.',
      'Trace the timeline from McCulloch & Pitts (1943) to modern LLMs.',
      'Explain why AI Winters occurred and why AI is booming now.',
      'Distinguish Narrow AI (ANI) from General AI (AGI).',
    ],
    temsahTricks: [
      {
        title: 'Course Focus: Acting Rationally',
        text: 'Exam trap: Among the four Russell & Norvig quadrants, this course focuses primarily on Acting Rationally — building intelligent agents that take the optimal action to achieve the best outcome.',
      },
      {
        title: 'LLMs Are Still Narrow AI (ANI)',
        text: 'Even advanced modern language models are classified as Narrow AI (Weak AI) because they lack consciousness, broad contextual understanding, and true human-level cross-domain reasoning.',
      },
    ],
    keyTakeaways: [
      'AI is the branch of computer science creating systems capable of tasks that typically require human intelligence.',
      'Modern focus is on Acting Rationally: designing intelligent agents that sense, reason, act, and improve.',
      'AI Winters (1974–1980 and 1987–1993) happened because software promises outpaced hardware and compute budgets.',
      'Today’s AI boom combines three pillars: Massive Data, Advanced Hardware (GPUs), and Algorithmic Innovations (Transformers).',
      'Every AI system running today is Narrow AI (ANI); AGI remains a theoretical future milestone.',
    ],
    sections: [
      {
        id: 'lec1-core-def',
        number: '01',
        title: 'What is Artificial Intelligence?',
        intro:
          'When we talk about "intelligence," we mean cognitive capabilities such as visual perception, speech recognition, decision-making, and translation. AI is the branch of computer science dedicated to creating software systems or hardware devices capable of performing tasks that typically require human intelligence.',
        callout: {
          kind: 'trap',
          title: 'Key Focus: Acting Rationally',
          text: 'The course emphasizes Acting Rationally — designing systems that process input data, make optimal calculations, and execute the best action.',
        },
      },
      {
        id: 'lec1-four-quadrants',
        number: '02',
        title: 'The Four Quadrants of AI (Russell & Norvig)',
        intro:
          'AI definitions are traditionally organized into four approaches depending on whether they focus on thought vs. behavior and human-like vs. rational standards.',
        table: {
          caption: 'Comparison of the Four Approaches',
          ltr: true,
          headers: ['Quadrant', 'Core Idea', 'Example / Focus'],
          rows: [
            ['Thinking Humanly', 'Cognitive modeling', 'Mimicking human thought patterns (memory, reasoning, perception)'],
            ['Thinking Rationally', 'Laws of thought', 'Logic-driven inference rules (If A → B and B → C, then A → C)'],
            ['Acting Humanly', 'Turing Test approach', 'Behavioral replication indistinguishable from a human'],
            ['Acting Rationally', 'Intelligent Agents', 'Systems acting to achieve the best expected outcome'],
          ],
        },
      },
      {
        id: 'lec1-loop',
        number: '03',
        title: 'Simulating Human Intelligence (The IPO Loop)',
        intro:
          'Think of a human security guard: watching the door (Sensing), checking an ID card (Reasoning), and unlocking or denying entry (Acting). AI replicates this loop digitally in code.',
        bullets: [
          { lead: 'Sensing (Input):', text: 'Collecting raw data from the environment via cameras, sensors, or network traffic packets.' },
          { lead: 'Reasoning (Processing):', text: 'Using algorithms, probabilistic models, or neural networks to interpret inputs and extract patterns.' },
          { lead: 'Acting (Output):', text: 'Executing a response to optimize an outcome (generating text, moving a robotic arm, or dropping a malicious connection).' },
          { lead: 'Continuous Improvement:', text: 'Adjusting internal parameters over time based on collected feedback and data.' },
        ],
      },
      {
        id: 'lec1-timeline',
        number: '04',
        title: 'Timeline of AI & AI Winters',
        intro:
          'AI foundations were laid nearly 80 years ago, evolving in cycles of high optimism followed by funding downturns ("AI Winters") whenever ambitions outpaced hardware capabilities.',
        diagram: {
          key: 'timeline',
          title: 'AI History Timeline (1943–2020s)',
          caption: 'From McCulloch & Pitts (1943) through two AI Winters to AlexNet (2012) and modern LLMs.',
          alt: 'Timeline diagram of Artificial Intelligence history',
        },
        bullets: [
          { lead: '1943:', text: 'McCulloch & Pitts propose the first mathematical model of an artificial neuron.' },
          { lead: '1950:', text: 'Alan Turing publishes "Computing Machinery and Intelligence" and introduces the Turing Test.' },
          { lead: '1956:', text: 'The Dartmouth Workshop — John McCarthy coins the term "Artificial Intelligence."' },
          { lead: '1950s–1960s (Golden Years):', text: 'Early reasoning programs solve basic algebra and geometry theorems.' },
          { lead: '1974–1980 (First AI Winter):', text: 'Funding drops due to severe memory/speed limits and exaggerated promises.' },
          { lead: '1980s (Expert Systems Boom):', text: 'Corporate adoption of specialized if-then rule-based systems.' },
          { lead: '1987–1993 (Second AI Winter):', text: 'Specialized AI hardware becomes too expensive compared to rising personal computers (PCs).' },
          { lead: '1997:', text: 'IBM Deep Blue defeats world chess champion Garry Kasparov.' },
          { lead: '2012 (Deep Learning Revolution):', text: 'AlexNet wins ImageNet (~83% accuracy vs. ~74% prior best), proving deep neural nets + GPUs work.' },
          { lead: '2020s (Generative AI & LLMs):', text: 'Large Language Models transform human-computer interaction.' },
        ],
      },
      {
        id: 'lec1-boom',
        number: '05',
        title: 'Why Is AI Booming Now?',
        intro:
          'Modern AI shifted from hand-coded rigid rules to data-driven models because three factors converged simultaneously.',
        diagram: {
          key: 'cpu-gpu-svg',
          title: 'CPU (Sequential) vs. GPU (Parallel Matrix Math)',
          caption: 'GPUs execute thousands of matrix operations in parallel, accelerating deep learning training.',
          alt: 'Comparison between CPU and GPU architecture',
        },
        bullets: [
          { lead: 'Massive Data Availability:', text: 'Millions of logs, images, and text strings ready for pattern extraction.' },
          { lead: 'Advanced Hardware (GPUs):', text: 'Thousands of parallel cores accelerating matrix multiplication.' },
          { lead: 'Algorithmic Innovations:', text: 'Refined deep learning architectures such as Transformers with Self-Attention.' },
        ],
      },
      {
        id: 'lec1-ani-agi',
        number: '06',
        title: 'Types of AI: Narrow vs. General AI',
        intro:
          'It is vital to separate real deployed AI from theoretical science fiction.',
        table: {
          caption: 'Narrow AI (ANI) vs. General AI (AGI)',
          ltr: true,
          headers: ['Feature', 'Narrow AI (ANI / Weak AI)', 'General AI (AGI / Strong AI)'],
          rows: [
            ['Scope', 'Specific single task', 'Any cognitive task'],
            ['Domain', 'Limited narrow domain', 'Cross-domain general intelligence'],
            ['Examples', 'Chess, spam filters, self-driving, intrusion detection, LLMs', 'Human-like reasoning, art, research across domains'],
            ['Status', 'Current reality', 'Theoretical / future milestone'],
          ],
        },
      },
    ],
    reviewQuestions: [
      {
        q: 'Which Russell & Norvig quadrant is the main focus of this course?',
        a: 'Acting Rationally (Intelligent Agents).',
        answerPoints: [
          { label: 'Focus', text: 'Designing systems that process input data, make optimal calculations, and execute the best action.' },
        ],
      },
      {
        q: 'Who coined the term "Artificial Intelligence" and when?',
        a: 'John McCarthy at the Dartmouth Workshop in 1956.',
        answerPoints: [
          { label: '1943', text: 'McCulloch & Pitts: first mathematical model of an artificial neuron.' },
          { label: '1950', text: 'Alan Turing: Computing Machinery and Intelligence & the Turing Test.' },
          { label: '1956', text: 'John McCarthy: Dartmouth Workshop officially coins AI.' },
        ],
      },
      {
        q: 'Why did the two AI Winters occur?',
        a: 'Software ambitions outpaced hardware capabilities and funding expectations.',
        answerPoints: [
          { label: '1974–1980', text: 'Limited memory/processing speed failed to match exaggerated promises.' },
          { label: '1987–1993', text: 'Specialized Expert Systems hardware became too costly compared to general-purpose PCs.' },
        ],
      },
      {
        q: 'Are modern LLMs classified as Narrow AI or AGI?',
        a: 'Narrow AI (ANI / Weak AI) because they lack consciousness and genuine human-level cross-domain reasoning.',
      },
    ],
  },

  {
    id: 'lec-2',
    slug: 'lecture-2',
    number: 2,
    displayLabel: 'Lecture 2',
    title: 'Core Forms of AI & Intelligent Agents',
    englishTitle: 'Core Forms of AI & Intelligent Agents',
    subtitle: 'Reactive vs. Learning, Sensors, Actuators, PEAS, and Learning Agents',
    slideCount: 46,
    readTimeMin: 15,
    lectureGoal:
      'Break down any intelligent system into its core architecture: distinguish Reactive vs. Learning systems, identify Sensors, Actuators, and Percepts, apply the PEAS framework, and explain the four components of a learning agent.',
    englishGoal:
      'Break down any intelligent system into its core architecture: distinguish Reactive vs. Learning systems, identify Sensors, Actuators, and Percepts, apply the PEAS framework, and explain the four components of a learning agent.',
    summary:
      'How intelligent agents perceive, reason, act, evaluate performance rationally, and improve through structured feedback.',
    outcomes: [
      'Distinguish Reactive systems from Learning systems.',
      'Define an intelligent agent, percept, sensor, and actuator.',
      'Explain the 5-step agent interaction cycle.',
      'Specify task environments using the PEAS framework.',
      'Identify the four components of a learning agent.',
    ],
    temsahTricks: [
      {
        title: 'Rational ≠ Omniscient (Perfect)',
        text: 'A rational agent maximizes its expected performance given available percepts, actions, and knowledge. It does not guarantee perfection in uncertain environments.',
      },
      {
        title: 'Feedback Alone Does Not Guarantee Improvement',
        text: 'Noisy, biased, or poorly applied feedback can degrade performance. It must be relevant, used properly in updates, and evaluated objectively.',
      },
    ],
    keyTakeaways: [
      'Reactive systems follow fixed rules (firewall); learning systems improve from data and feedback (spam classifier).',
      'An agent maps observations to actions: aₜ = π(oₜ).',
      'Interaction cycle: Perceive → Process → Decide → Act → Observe.',
      'PEAS specifies Performance Measure, Environment, Actuators, and Sensors.',
      'Learning agent components: Performance Element, Learning Element, Critic, and Problem Generator.',
    ],
    sections: [
      {
        id: 'lec2-reactive-learning',
        number: '01',
        title: 'Reactive vs. Learning Systems',
        intro:
          'Reactive systems respond to the current input using fixed predefined rules, while learning systems extract patterns from data and experience to improve future decisions.',
        table: {
          caption: 'Reactive System vs. Learning System',
          ltr: true,
          headers: ['Aspect', 'Reactive System', 'Learning System'],
          rows: [
            ['Decision basis', 'Fixed predefined rules', 'Learned patterns from data & feedback'],
            ['Adaptation', 'Cannot adapt on its own', 'Improves performance over time'],
            ['Example', 'Rule-based firewall blocking known IPs', 'Spam classifier learning from user reports'],
          ],
        },
      },
      {
        id: 'lec2-agent',
        number: '02',
        title: 'Intelligent Agents, Sensors, Actuators & Percepts',
        intro:
          'An intelligent agent perceives its environment through sensors and acts upon that environment through actuators to achieve its goals.',
        formula: {
          expression: 'aₜ = π(oₜ)',
          explanation: 'At time t, the agent selects action aₜ based on observation oₜ using policy π.',
        },
        diagram: {
          key: 'agent',
          title: 'Intelligent Agent Interaction Architecture',
          caption: 'Continuous loop between Environment, Sensors, Agent reasoning/learning, and Actuators.',
          alt: 'Diagram of intelligent agent architecture with sensors, actuators, and feedback',
        },
        bullets: [
          { lead: 'Percept:', text: 'The perceptual input received from sensors at a specific instant.' },
          { lead: 'Sensor (Input):', text: 'Gathers environment signals (cameras, dirt sensors, packet monitors).' },
          { lead: 'Actuator (Output):', text: 'Executes actions affecting the environment (wheels, robotic arm, block command).' },
        ],
      },
      {
        id: 'lec2-cycle',
        number: '03',
        title: 'The Agent Interaction Cycle & Rationality',
        intro:
          'An intelligent agent operates in a continuous 5-step loop: Perceive → Process → Decide → Act → Observe.',
        bullets: [
          { lead: 'Rationality:', text: 'Selecting the action expected to maximize the performance measure given the percept sequence, built-in knowledge, and available actions.' },
          { lead: 'Key Distinction:', text: 'Rationality is about expected success with available information — not omniscience.' },
        ],
      },
      {
        id: 'lec2-peas',
        number: '04',
        title: 'The PEAS Framework',
        intro:
          'Before building an agent, we formally specify its task environment using PEAS.',
        table: {
          caption: 'PEAS Specification Elements',
          ltr: true,
          headers: ['Letter', 'Component', 'Meaning'],
          rows: [
            ['P', 'Performance Measure', 'How we evaluate whether the agent succeeded'],
            ['E', 'Environment', 'External context in which the agent operates'],
            ['A', 'Actuators', 'Mechanisms used to execute actions'],
            ['S', 'Sensors', 'Inputs used to perceive the environment'],
          ],
        },
      },
      {
        id: 'lec2-learning-agent',
        number: '05',
        title: 'Four Components of a Learning Agent',
        intro:
          'A complete learning agent separates acting from evaluating, improving, and exploring.',
        bullets: [
          { lead: 'Performance Element:', text: 'Selects external actions from current percepts.' },
          { lead: 'Learning Element:', text: 'Modifies the performance element to improve future results.' },
          { lead: 'Critic:', text: 'Evaluates performance against a fixed standard and sends feedback.' },
          { lead: 'Problem Generator:', text: 'Suggests exploratory actions to gain new experience.' },
        ],
        callout: {
          kind: 'trap',
          title: 'Why Feedback May Fail',
          text: 'Feedback does not guarantee improvement unless it is relevant, accurate, properly applied to updates, and evaluated objectively.',
        },
      },
    ],
    reviewQuestions: [
      {
        q: 'What does PEAS stand for?',
        a: 'Performance Measure, Environment, Actuators, Sensors.',
      },
      {
        q: 'What are the four components of a learning agent?',
        a: 'Performance Element, Learning Element, Critic, and Problem Generator.',
      },
      {
        q: 'Why does feedback not necessarily guarantee improvement?',
        a: 'Feedback must be relevant, accurate, properly integrated, and evaluated — noisy or biased feedback can hurt performance.',
      },
    ],
  },

  {
    id: 'lec-4',
    slug: 'lecture-4',
    number: 4,
    displayLabel: 'Lecture 4',
    title: 'Planning and Knowledge-Based Learning',
    englishTitle: 'Planning and Knowledge-Based Learning',
    subtitle: 'KR, Reasoning, STRIPS, Classical Planning, and Priority Scoring',
    slideCount: 37,
    readTimeMin: 18,
    lectureGoal:
      'Connect Knowledge Representation, Automated Reasoning, Planning, and Scheduling; formalize Π = ⟨S, A, γ, s₀, G⟩ (where γ is lowercase Greek gamma, not "y") and STRIPS (Pre, Add, Del); compare Forward vs. Backward Chaining; and score alert priorities.',
    englishGoal:
      'Connect Knowledge Representation, Automated Reasoning, Planning, and Scheduling; formalize Π = ⟨S, A, γ, s₀, G⟩ (where γ is lowercase Greek gamma, not "y") and STRIPS (Pre, Add, Del); compare Forward vs. Backward Chaining; and score alert priorities.',
    summary:
      'Turning raw security logs into structured knowledge, logical inferences, valid STRIPS action plans, and scheduled analyst tasks.',
    outcomes: [
      'Connect the four layers: KR → Reasoning → Planning → Scheduling.',
      'Define every symbol in Π = ⟨S, A, γ, s₀, G⟩ accurately.',
      'Represent actions in STRIPS (Pre, Add, Del) and verify applicability.',
      'Compare Forward Chaining (data-driven) vs. Backward Chaining (goal-driven).',
      'Compute priority scores with P = 0.40S + 0.25E + 0.20C + 0.15T.',
    ],
    temsahTricks: [
      {
        title: 'Planning ≠ Scheduling',
        text: 'Planning decides which actions to take and in what logical order. Scheduling assigns those actions to analysts, time slots, and resources under deadlines and capacity.',
      },
      {
        title: 'Missing Info = Unknown (Never False!)',
        text: 'Never silently treat missing log data as False. Record it as Unknown, preserve provenance, and treat "Access Denied" alone as Candidate Evidence rather than proof of an attack.',
      },
    ],
    keyTakeaways: [
      'Four layers in order: Knowledge Representation → Reasoning → Planning → Scheduling.',
      'Π = ⟨S, A, γ, s₀, G⟩ defines classical planning (γ = Greek gamma transition function, not English letter y).',
      'STRIPS: Action a applies only if Pre(a) ⊆ s, producing s′ = (s − Del(a)) ∪ Add(a).',
      'Forward Chaining = facts → conclusions; Backward Chaining = goal → supporting premises.',
      'Priority heuristic scores: A-103 = 5.00, A-101 = 4.00, A-104 = 3.80, A-102 = 1.75.',
    ],
    sections: [
      {
        id: 'lec4-four-layers',
        number: '01',
        title: 'Four Connected Layers & Text Parsing',
        intro:
          'Suppose a university security system detects 12 failed logins for Student_17 from IP 192.0.2.25. Text parsing extracts candidate facts, feeding four connected layers:',
        diagram: {
          key: 'planning',
          title: 'Four Layers: Data → Decision → Schedule',
          caption: 'Text parsing feeds Knowledge Representation → Automated Reasoning → Planning → Scheduling.',
          alt: 'Four layers of planning and scheduling architecture',
        },
        table: {
          caption: 'Comparison of the Four Layers (Slide 12)',
          ltr: true,
          headers: ['Layer', 'Question Answered', 'Core Output', 'Simple Analogy'],
          rows: [
            ['1. Knowledge Representation', 'What do we know?', 'Facts, rules, relations', 'Organizing case evidence in a file'],
            ['2. Automated Reasoning', 'What follows?', 'Derived conclusions', 'Evaluating what the evidence implies'],
            ['3. Planning', 'Which ordered steps achieve the goal?', 'Ordered actions', 'Deciding what must be done'],
            ['4. Scheduling', 'Who does each step and when?', 'Assigned tasks & times', 'Assigning analysts under deadlines'],
          ],
        },
      },
      {
        id: 'lec4-classical-planning',
        number: '02',
        title: 'Classical Planning Formalization: Π = ⟨S, A, γ, s₀, G⟩',
        intro:
          'Rather than picking actions at random, classical planning models the world formally as a 5-tuple and searches for a valid plan π = ⟨a₁, a₂, …, aₙ⟩. Note that γ is the lowercase Greek letter gamma (not the letter y).',
        formula: {
          expression: 'Π = ⟨S, A, γ, s₀, G⟩  |  γ(s, a) = s′',
          explanation: 'S: States · A: Actions · γ (gamma): Transition function · s₀: Initial state · G: Goal condition · s′: Next state.',
        },
        bullets: [
          { lead: 'S (State space):', text: 'Set of all possible system states (e.g., new alert, under investigation, resolved).' },
          { lead: 'A (Actions):', text: 'Available operations (ValidateLogs, InvestigateAlert, DocumentOutcome).' },
          { lead: 'γ (Gamma — Transition model):', text: 'Maps current state s and action a to next state s′ = γ(s, a).' },
          { lead: 's₀ (Initial state):', text: 'Starting state before any action runs.' },
          { lead: 'G (Goal condition):', text: 'Condition(s) that must hold at the end of the plan.' },
        ],
      },
      {
        id: 'lec4-determinism',
        number: '03',
        title: 'Why Determinism Breaks in Real Operations',
        intro:
          'Classical planning assumes full observability and guaranteed action effects, whereas real security operations face uncertainty.',
        table: {
          caption: 'Classical Planning vs. Real Security Operations (Slide 21)',
          ltr: true,
          headers: ['Classical Assumption', 'Real Security Operations'],
          rows: [
            ['Initial state s₀ fully known', 'Some facts may be missing or uncertain'],
            ['Deterministic action outcomes', 'Actions may fail or yield unexpected effects'],
            ['Full plan computed upfront', 'Replanning needed as new evidence arrives'],
            ['Fixed goal condition', 'Priorities may shift during investigation'],
          ],
        },
      },
      {
        id: 'lec4-strips',
        number: '04',
        title: 'STRIPS Action Representation: (Pre, Add, Del)',
        intro:
          'STRIPS defines every action by three sets: Preconditions Pre(a), Add list Add(a), and Delete list Del(a). Action order matters strictly.',
        formula: {
          expression: 'Pre(a) ⊆ s   ⇒   s′ = (s − Del(a)) ∪ Add(a)',
          explanation: 'An action applies only when all its preconditions hold in s. Remove Del(a), then add Add(a).',
        },
        diagram: {
          key: 'strips-svg',
          title: 'STRIPS Execution Flow for Alert A103',
          caption: 'Escalate(A103) cannot run until ValidateEvidence adds Validated(A103) to s₁.',
          alt: 'STRIPS action sequence diagram for alert A103',
        },
      },
      {
        id: 'lec4-kr-chaining',
        number: '05',
        title: 'Forward vs. Backward Chaining',
        intro:
          'Automated reasoning derives new facts using two complementary inference directions.',
        table: {
          caption: 'Forward vs. Backward Chaining on Alert A101',
          ltr: true,
          headers: ['Method', 'Direction', 'Example (Rule R1)'],
          rows: [
            ['Forward Chaining (Data-driven)', 'Known Facts → Rules → New Conclusions', 'RepeatedFailures(A101) ∧ PrivilegedAccount(A101) → HighPriority(A101)'],
            ['Backward Chaining (Goal-driven)', 'Target Goal → Check Premises → Verify Facts', 'To prove HighPriority(A101), check whether both premises hold'],
          ],
        },
      },
      {
        id: 'lec4-logs-proof',
        number: '06',
        title: 'From Raw Log Text to Knowledge & Provenance',
        intro:
          'Pipeline: Parse → Normalize → Extract candidate events → Correlate & deduplicate → Represent as facts with provenance → Apply rules, plan, and schedule.',
        bullets: [
          { lead: 'Keywords ≠ Proof:', text: '"Access Denied" alone may be a typo, routine test, or quoted message.' },
          { lead: 'Provenance:', text: 'Record source, timestamp, event ID, and rule version for every derived fact.' },
          { lead: 'Missing Info = Unknown:', text: 'Never treat missing fields as True or False automatically.' },
          { lead: 'Conflict Control:', text: 'Use explicit rule precedence and human review for high-impact actions.' },
        ],
      },
      {
        id: 'lec4-priority-lab',
        number: '07',
        title: 'Illustrative Priority Heuristic & University Case Study',
        intro:
          'An educational weighted scoring formula (1–5 scale) used to order alerts before scheduling analysts.',
        formula: {
          expression: 'P = 0.40S + 0.25E + 0.20C + 0.15T',
          explanation: 'S: Severity (40%) · E: Exposure (25%) · C: Confidence (20%) · T: Time sensitivity (15%).',
        },
        table: {
          caption: 'University Case Study Alerts (Slides 31–33)',
          ltr: true,
          headers: ['Alert', 'Evidence', 'Context', 'Score', 'Decision'],
          rows: [
            ['A-103', 'Confirmed critical vulnerability', 'Public-facing service', '5.00', '1. Immediate authorized escalation'],
            ['A-101', '18 failed logins in 4 min', 'Privileged account', '4.00', '2. Assign identity specialist'],
            ['A-104', 'Repeated failures across accounts', 'Identity service', '3.80', '3. Correlate nearby events with provenance'],
            ['A-102', 'Single "Access Denied" line', 'Student portal', '1.75', '4. Triage after checking baseline'],
          ],
        },
        interactiveLab: 'priority',
      },
    ],
    reviewQuestions: [
      {
        q: 'Define each component of Π = ⟨S, A, γ, s₀, G⟩.',
        a: 'S: states, A: actions, γ (gamma): transition function, s₀: initial state, G: goal condition.',
      },
      {
        q: 'Why can Escalate(A103) be inapplicable before validation?',
        a: 'Pre(Escalate(A103)) requires Validated(A103), which is absent in s₀ until ValidateEvidence runs.',
      },
      {
        q: 'Use forward chaining to derive HighPriority(A101).',
        a: 'Facts RepeatedFailures(A101) and PrivilegedAccount(A101) match Rule R1 to derive HighPriority(A101).',
      },
    ],
  },
];
