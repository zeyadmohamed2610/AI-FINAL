import type { LectureData } from '../types/course';

export const LECTURES_EN_PART_2: LectureData[] = [
  {
    id: 'lec-5',
    slug: 'lecture-5',
    number: 5,
    displayLabel: 'Lecture 5',
    title: 'Probabilistic Reasoning & Decision Making',
    englishTitle: 'Probabilistic Reasoning & Decision Making',
    subtitle: 'Uncertainty, Bayes’ Theorem, Bayesian Networks, HMMs & PGMs',
    slideCount: 22,
    readTimeMin: 11,
    lectureGoal:
      'Understand how AI reasons rationally under uncertainty, compute Bayes’ Theorem accurately step by step, and distinguish Bayesian Networks, HMMs, Markov Models, MCMC, and POMDPs.',
    englishGoal:
      'Understand how AI reasons rationally under uncertainty, compute Bayes’ Theorem accurately step by step, and distinguish Bayesian Networks, HMMs, Markov Models, MCMC, and POMDPs.',
    summary:
      'Probabilistic modeling for noisy, incomplete environments — anchored by the exact rare-disease Bayes calculation.',
    outcomes: [
      'Apply Bayes’ Theorem and identify Prior, Likelihood, Marginal, and Posterior.',
      'Calculate the rare disease example accurately: P(B) = 0.0585 and P(A|B) ≈ 15.38%.',
      'Distinguish Bayesian Networks (DAG), Markov Models, and Hidden Markov Models (HMM).',
      'Recognize Variable Elimination, MCMC, and POMDPs.',
    ],
    temsahTricks: [
      {
        title: 'Rare Disease Calculation: 15.38%, Not 90% or 15.1%',
        text: 'Slide 10 had a typo P(B) = 0.0595. The exact total probability is P(B) = (0.90 × 0.01) + (0.05 × 0.99) = 0.0585, so P(A|B) = 0.009 / 0.0585 ≈ 15.38% (matching Slide 12).',
      },
      {
        title: 'Base-Rate Neglect Trap',
        text: 'A 90% sensitive test does NOT mean a 90% chance of having the disease when the base rate is only 1%. Healthy people generate many false positives.',
      },
    ],
    keyTakeaways: [
      'Bayes’ Theorem: P(A|B) = P(B|A) · P(A) / P(B).',
      'Exact marginal probability for the rare disease example: P(B) = 0.0585.',
      'Exact posterior probability: P(A|B) ≈ 0.1538 (15.38%).',
      'Bayesian Networks encode conditional dependencies as a Directed Acyclic Graph (DAG).',
      'HMMs infer unobserved hidden states (S) from sequential visible observations (O).',
    ],
    sections: [
      {
        id: 'lec5-bayes',
        number: '01',
        title: 'Bayes’ Theorem & Updating Beliefs',
        intro:
          'When observations are noisy or incomplete, logical True/False rules break down. Bayes’ Theorem updates our belief about a hypothesis A after observing evidence B.',
        formula: {
          expression: 'P(A|B) = [ P(B|A) · P(A) ] / P(B)',
          explanation: 'Prior P(A) · Likelihood P(B|A) · Marginal P(B) · Posterior P(A|B).',
        },
        table: {
          caption: 'Exact Rare Disease Screening Numbers',
          ltr: true,
          headers: ['Quantity', 'Formula', 'Exact Value'],
          rows: [
            ['Prior P(A)', 'Disease prevalence', '0.01 (1%)'],
            ['Healthy Prior P(¬A)', '1 − P(A)', '0.99 (99%)'],
            ['Sensitivity P(B|A)', 'True positive rate', '0.90 (90%)'],
            ['False Positive P(B|¬A)', 'Positive when healthy', '0.05 (5%)'],
            ['True Positive Joint', '0.90 × 0.01', '0.0090'],
            ['False Positive Joint', '0.05 × 0.99', '0.0495'],
            ['Marginal P(B)', '0.0090 + 0.0495', '0.0585'],
            ['Posterior P(A|B)', '0.0090 / 0.0585', '≈ 0.1538 (15.38%)'],
          ],
        },
        interactiveLab: 'bayes',
      },
      {
        id: 'lec5-pgm',
        number: '02',
        title: 'Bayesian Networks, Markov Models & HMMs',
        intro:
          'Probabilistic Graphical Models (PGMs) compactly represent complex joint distributions across many interacting variables.',
        diagram: {
          key: 'bayes',
          title: 'Bayesian Network & Hidden Markov Model Structure',
          caption: 'DAG dependencies in Bayesian Networks alongside latent states S → visible observations O in HMMs.',
          alt: 'Diagram comparing Bayesian network and Hidden Markov Model',
        },
        table: {
          caption: 'Key Probabilistic Models & Inference Methods',
          ltr: true,
          headers: ['Model / Method', 'Role'],
          rows: [
            ['Bayesian Network', 'Directed Acyclic Graph (DAG) capturing conditional independence'],
            ['Markov Model', 'Sequential states where the next state depends only on the current state'],
            ['Hidden Markov Model (HMM)', 'Infers unobserved hidden states (S) from visible observations (O)'],
            ['Variable Elimination', 'Exact probabilistic inference over graphical models'],
            ['MCMC', 'Approximate inference via Markov Chain Monte Carlo sampling'],
            ['POMDP', 'Decision-making under partial observability and uncertainty'],
          ],
        },
      },
    ],
    reviewQuestions: [
      {
        q: 'In P(A|B) = P(B|A)·P(A)/P(B), what is P(A)?',
        a: 'The Prior probability — our belief before observing evidence B.',
      },
      {
        q: 'What is the exact value of P(B) and P(A|B) in the rare disease example?',
        a: 'P(B) = 0.0585 and P(A|B) = 0.009 / 0.0585 ≈ 15.38%.',
      },
    ],
  },

  {
    id: 'lec-7',
    slug: 'lecture-7',
    number: 7,
    displayLabel: 'Lecture 7',
    title: 'Introduction to Machine Learning',
    englishTitle: 'Introduction to Machine Learning',
    subtitle: 'Supervised vs. Unsupervised, Classification vs. Regression & Python Setup',
    slideCount: 49,
    readTimeMin: 16,
    lectureGoal:
      'Know when to use Machine Learning instead of fixed rules, choose correctly between Supervised and Unsupervised tasks (and Classification vs. Regression), and run your first clean scikit-learn workflow in a virtual environment.',
    englishGoal:
      'Know when to use Machine Learning instead of fixed rules, choose correctly between Supervised and Unsupervised tasks (and Classification vs. Regression), and run your first clean scikit-learn workflow in a virtual environment.',
    summary:
      'Core ML paradigms, decision map, evaluation metrics, virtual environments, and the essential Python data science stack.',
    outcomes: [
      'Differentiate Feature (X) and Label (y).',
      'Select between Classification, Regression, Clustering, and Dimensionality Reduction.',
      'Explain why we split data into train and test sets.',
      'Create an isolated .venv and install packages cleanly with python -m pip.',
    ],
    temsahTricks: [
      {
        title: 'Logistic Regression Is Classification!',
        text: 'Despite having "Regression" in its name, Logistic Regression solves classification tasks such as Spam vs. Not Spam or Disease vs. No Disease.',
      },
      {
        title: 'Always Run python -m pip install',
        text: 'Using python -m pip guarantees packages install into your active virtual environment (.venv) instead of a conflicting global Python installation.',
      },
    ],
    keyTakeaways: [
      'Feature (X) = input variable; Label (y) = known target output to predict.',
      'Supervised learning requires labeled data (Classification & Regression).',
      'Unsupervised learning finds structure without labels (Clustering, PCA, Anomaly Detection).',
      'Train/test split estimates real generalization on unseen data.',
      'Core stack: NumPy, pandas, Matplotlib, Seaborn, and scikit-learn.',
    ],
    sections: [
      {
        id: 'lec7-map',
        number: '01',
        title: 'AI > ML > DL & Choosing the Right Learning Type',
        intro:
          'Use the decision map below: first ask whether you have labeled data, then ask whether you predict a category, a numeric quantity, clusters, or compressed dimensions.',
        diagram: {
          key: 'ml-map-svg',
          title: 'Interactive Machine Learning Decision Map (Slide 13)',
          caption: 'Click any branch to inspect its definition and standard algorithms.',
          alt: 'Interactive decision tree mapping ML task types',
        },
      },
      {
        id: 'lec7-metrics',
        number: '02',
        title: 'Evaluation Metrics & Train/Test Split',
        intro:
          'We split data into training and testing subsets so we evaluate real performance on unseen examples rather than memorization.',
        table: {
          caption: 'Common Evaluation Metrics by Task',
          ltr: true,
          headers: ['Task Type', 'Example', 'Metrics'],
          rows: [
            ['Classification', 'Spam detection, fraud alert', 'Accuracy, Precision, Recall, F1'],
            ['Regression', 'Monthly medicine demand, energy use', 'MAE, MSE, RMSE, R²'],
            ['Clustering', 'Grouping network devices', 'Silhouette / cluster coherence'],
            ['Dim. Reduction (PCA)', 'Compressing 40 features to 2D', 'Explained variance ratio'],
          ],
        },
      },
      {
        id: 'lec7-env',
        number: '03',
        title: 'Virtual Environments & Python ML Stack',
        intro:
          'A virtual environment (.venv) isolates project dependencies and prevents package version conflicts across projects.',
        code: {
          label: 'Create & Activate .venv + Install Core Stack',
          language: 'bash',
          code: `python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS / Linux: source .venv/bin/activate
python -m pip install numpy pandas matplotlib seaborn scikit-learn`,
          note: 'Use python -m pip so installations always target the active virtual environment.',
        },
      },
      {
        id: 'lec7-practice',
        number: '04',
        title: 'In-Class Practice: Choose the Learning Type (A–E)',
        intro:
          'Test yourself directly on the five official classroom scenarios from Slide 42.',
        interactiveLab: 'ml-classifier',
      },
    ],
    reviewQuestions: [
      {
        q: 'What is the difference between a feature and a label?',
        a: 'A feature is an input variable; a label is the known target to predict.',
      },
      {
        q: 'Is predicting monthly medicine demand classification or regression?',
        a: 'Regression, because the output is a continuous numeric quantity.',
      },
      {
        q: 'Why should we create a virtual environment?',
        a: 'To isolate project dependencies and reduce package version conflicts.',
      },
    ],
  },

  {
    id: 'lec-8',
    slug: 'lecture-8',
    number: 8,
    displayLabel: 'Lecture 8',
    title: 'Hands-on Foundations with PyTorch',
    englishTitle: 'Hands-on Foundations with PyTorch',
    subtitle: 'Tensors, Autograd, Dataset/DataLoader & Training Loop Basics',
    slideCount: 41,
    readTimeMin: 16,
    lectureGoal:
      'Build comfort with PyTorch fundamentals: create and inspect Tensors, understand how Autograd computes gradients automatically, and connect Dataset and DataLoader inside a complete mini-batch training step.',
    englishGoal:
      'Build comfort with PyTorch fundamentals: create and inspect Tensors, understand how Autograd computes gradients automatically, and connect Dataset and DataLoader inside a complete mini-batch training step.',
    summary:
      'Practical PyTorch building blocks from multidimensional tensors to automatic differentiation and clean data pipelines.',
    outcomes: [
      'Inspect tensor shape, ndim, dtype, and device.',
      'Use requires_grad=True and loss.backward() for automatic differentiation.',
      'Implement a custom Dataset (__len__, __getitem__) and wrap it in DataLoader.',
      'Order the three core PyTorch training steps properly.',
    ],
    temsahTricks: [
      {
        title: 'Never Forget optimizer.zero_grad()',
        text: 'PyTorch accumulates gradients by default. Call optimizer.zero_grad() → loss.backward() → optimizer.step() on every batch so old gradients do not mix with new ones.',
      },
      {
        title: 'y vs. x.grad in the Student Activity',
        text: 'For y = 3x² + 2x at x = 5: the forward output is y = 85, while the derivative dy/dx = 6x + 2 gives x.grad = 32.',
      },
    ],
    keyTakeaways: [
      'Tensors store numerical data across dimensions (0D scalar, 1D vector, 2D matrix, 3D+ batches).',
      'requires_grad=True tells PyTorch to track operations for gradient calculation.',
      'loss.backward() populates .grad for every tracked tensor.',
      'DataLoader serves mini-batches with optional shuffling per epoch.',
      'Training step order: optimizer.zero_grad() → loss.backward() → optimizer.step().',
    ],
    sections: [
      {
        id: 'lec8-tensors',
        number: '01',
        title: 'Tensors & Grayscale Image Representation',
        intro:
          'A PyTorch tensor represents numerical data across arbitrary dimensions. Every tensor exposes shape, ndim, dtype, and device (cpu or cuda).',
        diagram: {
          key: 'grayscale-svg',
          title: '2D Grayscale Image as a Tensor [3, 4]',
          caption: 'Each pixel intensity becomes a numeric entry in a 2D tensor with shape [height, width].',
          alt: 'Grid diagram mapping grayscale pixels to tensor values',
        },
      },
      {
        id: 'lec8-autograd',
        number: '02',
        title: 'Autograd & Computational Graphs',
        intro:
          'Setting requires_grad=True tells PyTorch to record operations in a computational graph so backward() can compute exact gradients automatically.',
        diagram: {
          key: 'pytorch',
          title: 'PyTorch Training Workflow',
          caption: 'Dataset → DataLoader → Forward Pass → Loss → zero_grad → backward → optimizer.step().',
          alt: 'PyTorch training pipeline workflow diagram',
        },
        interactiveLab: 'autograd',
      },
      {
        id: 'lec8-dataloader',
        number: '03',
        title: 'Custom Dataset, DataLoader & Training Loop',
        intro:
          'A custom PyTorch Dataset defines __len__ and __getitem__, and DataLoader wraps it to yield shuffled mini-batches efficiently.',
        code: {
          label: 'Core 3-Line PyTorch Training Step',
          language: 'python',
          code: `for xb, yb in loader:
    optimizer.zero_grad()   # 1. Clear old gradients
    preds = model(xb)       # Forward pass
    loss = criterion(preds, yb)
    loss.backward()         # 2. Compute new gradients
    optimizer.step()        # 3. Update model weights`,
          note: 'Mini-batches keep memory usage manageable and leverage fast parallel GPU/CPU math.',
        },
      },
    ],
    reviewQuestions: [
      {
        q: 'What does requires_grad=True do?',
        a: 'It asks PyTorch to track operations on the tensor for automatic gradient calculation.',
      },
      {
        q: 'What is the correct order inside a PyTorch training step?',
        a: 'optimizer.zero_grad() → loss.backward() → optimizer.step().',
      },
      {
        q: 'In the student activity (y = 3x² + 2x at x = 5), what are y and x.grad?',
        a: 'y = 85 and x.grad = 6(5) + 2 = 32.',
      },
    ],
  },
];
