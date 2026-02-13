import { Topic, Question, MockTest } from './types';
import { BookOpen, Calculator, Database, Brain, Network, BarChart2, Hash, Bot } from 'lucide-react';

// ==========================================
// 🌳 SYLLABUS STRUCTURE
// ==========================================

export const SYLLABUS_DATA: Topic[] = [
  {
    id: 'prob-stats',
    title: 'Probability & Statistics',
    icon: 'BarChart2',
    subtopics: [
      { id: 'ps-1', title: 'Permutation & Combination', level: 'Basic' },
      { id: 'ps-2', title: 'Probability Axioms & Rules', level: 'Basic' },
      { id: 'ps-3', title: 'Bayes Theorem (Most Imp)', level: 'Intermediate' },
      { id: 'ps-4', title: 'Random Variables (PMF/PDF)', level: 'Intermediate' },
      { id: 'ps-5', title: 'Normal Distribution & CLT', level: 'Advanced' },
      { id: 'ps-6', title: 'Hypothesis Testing', level: 'Advanced' },
    ]
  },
  {
    id: 'linear-alg',
    title: 'Linear Algebra',
    icon: 'Hash',
    subtopics: [
      { id: 'la-1', title: 'Vectors & Basics', level: 'Basic' },
      { id: 'la-2', title: 'Eigenvalues & Eigenvectors', level: 'Intermediate' },
      { id: 'la-3', title: 'SVD & Matrix Decompositions', level: 'Advanced' },
    ]
  },
  {
    id: 'calc',
    title: 'Calculus & Optimization',
    icon: 'Calculator',
    subtopics: [
      { id: 'co-1', title: 'Limits, Continuity & Differentiability', level: 'Basic' },
      { id: 'co-2', title: 'Maxima & Minima', level: 'Intermediate' },
      { id: 'co-3', title: 'Taylor Series', level: 'Advanced' },
    ]
  },
  {
    id: 'prog-dsa',
    title: 'Programming & DSA',
    icon: 'Network',
    subtopics: [
      { id: 'pd-1', title: 'Python Basics & Structures', level: 'Basic' },
      { id: 'pd-2', title: 'Sorting & Searching Algos', level: 'Intermediate' },
      { id: 'pd-3', title: 'Trees & Graphs', level: 'Advanced' },
    ]
  },
  {
    id: 'dbms',
    title: 'DBMS & Warehousing',
    icon: 'Database',
    subtopics: [
      { id: 'db-1', title: 'ER Models & Relational Algebra', level: 'Basic' },
      { id: 'db-2', title: 'SQL & Joins', level: 'Intermediate' },
      { id: 'db-3', title: 'Normalization & Warehousing', level: 'Advanced' },
    ]
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    icon: 'Brain',
    subtopics: [
      { id: 'ml-1', title: 'Supervised: Regression', level: 'Basic' },
      { id: 'ml-2', title: 'Supervised: Classification (SVM/DT)', level: 'Intermediate' },
      { id: 'ml-3', title: 'Unsupervised: Clustering & PCA', level: 'Advanced' },
    ]
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    icon: 'Bot',
    subtopics: [
      { id: 'ai-1', title: 'Search Strategies (BFS, DFS)', level: 'Basic' },
      { id: 'ai-2', title: 'Heuristic Search (A*)', level: 'Intermediate' },
      { id: 'ai-3', title: 'Logic & Reasoning', level: 'Advanced' },
    ]
  }
];

// ==========================================
// 📚 HINGLISH NOTES (BOOK STYLE - PAGINATED)
// ==========================================

// NOTE: Each entry is an ARRAY of strings. Each string is ONE PAGE in the UI.
export const SUBTOPIC_NOTES: Record<string, string[]> = {
  
  // ----------------------------------------------------------------------
  // TOPIC: Permutation & Combination
  // ----------------------------------------------------------------------
  'ps-1': [
    `### 📖 Chapter 1: Counting Ka Fundamental (Logic Building)

**Introduction:**
Bhai, GATE DA (Data Science & AI) ke liye ye topic "Foundation" hai. Probability bina counting ke nahi hilne wali.
Is chapter me hum bina ungliyo pe gine, bade numbers calculate karna seekhenge.

**Fundamental Principle of Counting (FPC)**

1.  **Multiplication Rule (AND Logic):**
    - Jab hume Task A **AND** Task B dono karne hain.
    - Example: Ek Shirt (3 options) **AND** Ek Pant (2 options) pehenni hai.
    - Total Dress codes = $3 \\times 2 = 6$.
    - **Keyword:** "Simultaneous", "One after another".

2.  **Addition Rule (OR Logic):**
    - Jab hume Task A karna hai **YA** Task B karna hai (Dono nahi).
    - Example: Bangalore se Delhi jana hai. Flight (3) **OR** Train (2).
    - Total Ways = $3 + 2 = 5$.
    - **Keyword:** "Either-Or", "Alternatives".

---
**💡 Concept Check:**
*Question:* Ek class me 10 ladke aur 8 ladkiyan hain.
1. Ek Monitor choose karna hai (Boy or Girl)? -> $10 + 8 = 18$ ways.
2. Ek Head Boy **AND** Ek Head Girl choose karni hai? -> $10 \\times 8 = 80$ ways.
`,

    `### 📖 Chapter 2: Permutations (Linear Arrangement)

**Definition:**
Arrangement of items jahan **Order Matter Karta Hai**.
Example: Passwords, Rank List, Seating Plan. (AB alag hai BA se).

**Formula:**
$$^nP_r = \\frac{n!}{(n-r)!}$$
- $n$: Total distinct items.
- $r$: Kitne arrange karne hain.

---
**🔥 Important Cases:**

1.  **Objects with Repetition (MISSISSIPPI Rule):**
    Agar items repeat ho rahe hain, to $n!$ ko repeating items ke factorials se divide karo.
    
    *Example:* "GATE"
    - Letters: G, A, T, E (All unique) -> $4! = 24$ ways.
    
    *Example:* "DATA"
    - Letters: D, A, T, A (A do baar hai).
    - Ways = $\\frac{4!}{2!} = 12$ ways.

2.  **Circular Permutation:**
    Agar $n$ logo ko Round Table pe bithana hai.
    - Linear me $n!$ hota hai.
    - Circular me starting point defined nahi hota, isliye $(n-1)!$ ways.
    - *Note:* Agar necklace/garland hai (jahan clockwise/anti-clockwise same hai), to $\\frac{(n-1)!}{2}$.
`,

    `### 📖 Chapter 3: Combinations (Selection Logic)

**Definition:**
Selection of items jahan **Order Matter NAHI Karta**.
Example: Team banana, Card pick karna. (Virat, Rohit) team same hai (Rohit, Virat) team se.

**Formula:**
$$^nC_r = \\frac{n!}{r!(n-r)!}$$

**Standard Properties (Exam Hall Hacks):**
1.  $^nC_0 = 1$ (Kuch na select karna bhi 1 tareeka hai).
2.  $^nC_n = 1$ (Sab kuch select karna bhi 1 tareeka hai).
3.  $^nC_r = ^nC_{n-r}$ (Selection is equivalent to Rejection).
    - Example: 100 me se 98 select karna = 100 me se 2 reject karna ($^{100}C_{98} = ^{100}C_2$).

---
**🔥 Solved Example (GATE Level):**
*Question:* A box contains 5 Red and 4 Blue balls. Pick 3 balls such that at least 1 is Red.
*Solution:*
- **Method 1 (Direct):**
  - (1R, 2B) OR (2R, 1B) OR (3R, 0B)
  - $(^5C_1 \\times ^4C_2) + (^5C_2 \\times ^4C_1) + (^5C_3 \\times ^4C_0)$
  - $(5 \\times 6) + (10 \\times 4) + (10 \\times 1) = 30 + 40 + 10 = 80$.
- **Method 2 (Total - Unwanted):**
  - Total ways to pick 3 balls = $^9C_3 = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84$.
  - Unwanted Case: 0 Red balls (matlab saari Blue) = $^4C_3 = 4$.
  - Answer = $84 - 4 = 80$. (Fastest Method!)
`,

    `### 📖 Chapter 4: Special Problem Types (Pro Level)

**1. String Method (Tie them together):**
Use when specific items **MUST be together**.
*Problem:* Arrange "MATHEMATICS" such that all Vowels come together.
*Solution:*
- Vowels: A, E, A, I (Bundle them as 1 Unit $\\mathbf{V}$).
- Consonants: M, T, H, M, T, C, S (7 units).
- Total Entities = 7 (Consonants) + 1 (Bundle) = 8.
- Arrangement = $\\frac{8!}{2!2!}$ (M, T repeat in consonants).
- Internal Arrangement of Bundle (A, E, A, I) = $\\frac{4!}{2!}$ (A repeats).
- Final Answer = $\\frac{8!}{4} \\times 12$.

**2. Gap Method:**
Use when specific items **MUST NOT be together**.
*Problem:* 5 Boys, 4 Girls. No two girls sit together.
*Solution:*
- Pehle Boys ko bithao: $B_1 \\_ B_2 \\_ B_3 \\_ B_4 \\_ B_5$.
- Boys ke gaps count karo (Ends included): 6 Gaps.
- 6 Gaps me se 4 Gaps select karo Girls ke liye: $^6P_4$.
- Total = $5! \\times ^6P_4$.

**3. Number of Integer Solutions (Stars and Bars):**
Equation: $x_1 + x_2 + ... + x_r = n$, where $x_i \\ge 0$.
Formula: $^{n+r-1}C_{r-1}$.
*Example:* distribute 10 chocolates among 3 kids.
$n=10, r=3 \\Rightarrow ^{10+3-1}C_{3-1} = ^{12}C_2 = 66$ ways.
`,

    `### 📖 Chapter 5: Derangements (Sub-factorial)

**Concept:**
Cheezon ko aise arrange karna ki **koi bhi apni sahi jagah pe na ho**.
Example: 5 Letters in 5 wrong Envelopes.

**Formula:**
$$D_n = n! \\left[ 1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + ... + \\frac{(-1)^n}{n!} \\right]$$

**Values to Remember (Direct MCQ):**
- $D_1 = 0$
- $D_2 = 1$
- $D_3 = 2$
- $D_4 = 9$
- $D_5 = 44$
- $D_6 = 265$

*Example Question:*
4 logo ne apni topi (hat) uchali. Wapas aate waqt kisi ke paas apni topi nahi ayi. Kitne tarike?
*Answer:* $D_4 = 9$ ways.
`
  ],

  // ----------------------------------------------------------------------
  // TOPIC: Bayes Theorem
  // ----------------------------------------------------------------------
  'ps-3': [
    `### 📖 Chapter 1: The Foundation (Conditional Probability)

**Understanding $P(A|B)$:**
Iska matlab hai: "Probability of A happening, **GIVEN THAT** B has already happened."
Sample Space chota ho jata hai. Ab hum puri duniya nahi dekh rahe, sirf $B$ ki duniya me $A$ ko dhoond rahe hain.

**Formula:**
$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$

**The Product Rule (Chain Rule):**
$$P(A \\cap B) = P(A|B) \\cdot P(B)$$
*Hinglish:* A aur B dono hone ke chance = (B hone ka chance) $\\times$ (Jab B ho gaya, tab A hone ka chance).

**Independence:**
Agar A ka hona B pe depend nahi karta: $P(A|B) = P(A)$.
Then, $P(A \\cap B) = P(A) \\cdot P(B)$.
`,

    `### 📖 Chapter 2: Law of Total Probability

Bayes Theorem tak pahunchne ki seedhi.

**Scenario:**
Maan lo ek event $A$ kai alag-alag rasto se ho sakta hai ($E_1, E_2, E_3...$).
Ye raste "Mutually Exclusive" aur "Exhaustive" hain (Partition of Sample Space).

Agar hume $P(A)$ nikalna hai, to hume saare rasto ka sum lena padega:
$$P(A) = P(A \\cap E_1) + P(A \\cap E_2) + ... + P(A \\cap E_n)$$
Using Product Rule:
$$P(A) = P(A|E_1)P(E_1) + P(A|E_2)P(E_2) + ...$$

**Visual Example:**
Factory me 3 Machines hain (M1, M2, M3).
Total Defective items ($D$) nikalne ke liye:
(Defective from M1) + (Defective from M2) + (Defective from M3).
`,

    `### 📖 Chapter 3: Bayes Theorem (Reverse Probability)

**The Big Idea:**
Hum usually Cause $\\to$ Effect jate hain.
Bayes Theorem hume **Effect $\\to$ Cause** jane deta hai.
Hume pata hai "Result" kya aya, hum dhund rahe hain "Reason" kya tha.

**The Master Formula:**
$$P(E_i | A) = \\frac{P(A | E_i) P(E_i)}{P(A)}$$

Expand karte hue (Denominator is Total Probability):
$$P(E_i | A) = \\frac{P(A | E_i) P(E_i)}{\\sum_{j} P(A | E_j) P(E_j)}$$

- **$P(E_i)$:** Prior Probability (Pehle se kya lagta tha).
- **$P(A|E_i)$:** Likelihood (Evidence kitna strong hai).
- **$P(E_i|A)$:** Posterior Probability (Evidence dekhne ke baad naya belief).
`,

    `### 📖 Chapter 4: Solved Example (The Bag Problem)

**Problem (GATE Standard):**
- Bag 1 contains: 4 Red, 4 Black balls.
- Bag 2 contains: 2 Red, 6 Black balls.
- One bag is chosen at random (50-50 chance) and a ball is drawn.
- The ball turns out to be **RED**.
- What is the probability that it came from **Bag 1**?

**Solution:**
Define Events:
- $E_1$: Bag 1 chosen ($P(E_1) = 0.5$)
- $E_2$: Bag 2 chosen ($P(E_2) = 0.5$)
- $A$: Red ball drawn.

We need $P(E_1 | A)$.

Step 1: Find Likelihoods (Bag choose ho gaya, ab Red ki prob kya hai?)
- $P(A|E_1) = 4/8 = 0.5$
- $P(A|E_2) = 2/8 = 0.25$

Step 2: Total Probability of Red ($P(A)$)
- $P(A) = P(A|E_1)P(E_1) + P(A|E_2)P(E_2)$
- $P(A) = (0.5 \\times 0.5) + (0.25 \\times 0.5)$
- $P(A) = 0.25 + 0.125 = 0.375$

Step 3: Bayes Formula
- $P(E_1|A) = \\frac{P(A|E_1)P(E_1)}{P(A)}$
- $P(E_1|A) = \\frac{0.25}{0.375} = \\frac{2}{3} \\approx 0.67$

**Result:** Even though bags were chosen equally, finding a Red ball makes it more likely (67%) that we picked Bag 1 (kyunki usme Red zyada thi).
`,

    `### 📖 Chapter 5: Solved Example (Binary Channel - DA Special)

**Problem:**
A digital channel transmits '0' and '1'.
- Probability of sending '0' = 0.4, sending '1' = 0.6.
- Noise:
  - If '0' sent, prob of receiving '1' = 0.1 (Error).
  - If '1' sent, prob of receiving '0' = 0.2 (Error).
- **Receiver gets a '1'. What is the probability that '1' was actually sent?**

**Solution:**
Events:
- $S_0$: Sent 0 ($P(S_0) = 0.4$)
- $S_1$: Sent 1 ($P(S_1) = 0.6$)
- $R_1$: Received 1.

We want: $P(S_1 | R_1)$.

Likelihoods:
- $P(R_1 | S_1)$ (Sent 1, Got 1 - Correct) = $1 - 0.2 = 0.8$.
- $P(R_1 | S_0)$ (Sent 0, Got 1 - Error) = $0.1$.

Total Prob of Receiving 1 ($P(R_1)$):
- $(P(R_1|S_1) \\times P(S_1)) + (P(R_1|S_0) \\times P(S_0))$
- $(0.8 \\times 0.6) + (0.1 \\times 0.4)$
- $0.48 + 0.04 = 0.52$.

Bayes Application:
- $P(S_1 | R_1) = \\frac{0.48}{0.52} = \\frac{12}{13} \\approx 0.923$.

**Answer:** 92.3% chance correct signal mila.
`
  ],

  // ----------------------------------------------------------------------
  // TOPIC: Eigenvalues & Eigenvectors
  // ----------------------------------------------------------------------
  'la-2': [
    `### 📖 Chapter 1: Geometric Intuition (Visualize It)

**Matrix as a Transformation:**
Har Matrix $A$ space ko distort karti hai.
- Rotate karti hai.
- Stretch/Squish karti hai.
- Shear karti hai.

**The "Eigen" Concept:**
Jab hum kisi vector $x$ pe Matrix $A$ lagate hain ($Ax$), to usually wo vector apni direction badal leta hai.
Lekin, kuch **Special Vectors** hote hain jo apni direction change nahi karte. Wo bas scale (stretch/shrink) hote hain.
In special vectors ko **Eigenvectors** kehte hain.
Jis factor se wo scale huye (2x, 0.5x, -1x), use **Eigenvalue ($\\lambda$)** kehte hain.

**The Core Equation:**
$$Ax = \\lambda x$$
$$(A - \\lambda I)x = 0$$
`
  ],

  // ----------------------------------------------------------------------
  // TOPIC: Linear Regression
  // ----------------------------------------------------------------------
  'ml-1': [
    `### 📖 Chapter 1: The Regression Problem

**Goal:**
Data points ke beech relation find karna.
Example: Years of Experience ($x$) vs Salary ($y$).
Hum chahte hain ek function $f(x)$ jo $y$ ko predict kare.

**Linear Hypothesis:**
Hum assume karte hain relation straight line hai.
$$h_\\theta(x) = \\theta_0 + \\theta_1 x$$
- $\\theta_0$: Intercept (Bias).
- $\\theta_1$: Slope (Weight).

**Cost Function (MSE):**
Model kitna kharab hai, ye naapne ke liye hum "Mean Squared Error" use karte hain.
$$J(\\theta_0, \\theta_1) = \\frac{1}{2m} \\sum_{i=1}^{m} (h_\\theta(x^{(i)}) - y^{(i)})^2$$
*Note:* $1/2m$ isliye liya taaki derivation me 2 cancel ho jaye.
`,

    `### 📖 Chapter 2: Gradient Descent (The Engine)

Cost function $J$ ek "Katora" (Bowl) jaisa hota hai. Hume sabse neeche (Global Minima) jana hai.
Gradient Descent ek iterative algorithm hai.

**Algorithm:**
Repeat until convergence:
$$\\theta_j := \\theta_j - \\alpha \\frac{\\partial}{\\partial \\theta_j} J(\\theta_0, \\theta_1)$$
- $\\alpha$: Learning rate (Step size).
- $\\frac{\\partial J}{\\partial \\theta}$: Gradient (Slope).

**Derivation of Gradients:**
1. For bias $\\theta_0$:
   $$\\frac{\\partial J}{\\partial \\theta_0} = \\frac{1}{m} \\sum (h_\\theta(x) - y)$$
2. For weight $\\theta_1$:
   $$\\frac{\\partial J}{\\partial \\theta_1} = \\frac{1}{m} \\sum (h_\\theta(x) - y) \\cdot x$$

**Intuition:**
Agar prediction ($h$) actual ($y$) se zyada hai, to term positive hogi, aur hum $\\theta$ ghata denge. Simple feedback loop.
`,
    `### 📖 Chapter 3: Evaluation Metrics ($R^2$)

Line khich di, par wo acchi hai ya buri?

**R-Squared ($R^2$):**
Ye batata hai ki humara model data ke variance ko kitna explain kar pa raha hai.
$$R^2 = 1 - \\frac{SS_{res}}{SS_{tot}}$$
- $SS_{res}$: Sum of Squares of Residuals (Humari galti).
- $SS_{tot}$: Sum of Squares Total (Mean se variance).

**Interpretation:**
- $R^2 = 1$: Perfect fit (Saare points line pe hain).
- $R^2 = 0$: Model useless hai (Mean line jaisa hi hai).
- $R^2 < 0$: Model mean se bhi ganda hai.

**Adjusted $R^2$:**
Jab hum faltu features add karte hain, $R^2$ badhta rehta hai. Adjusted $R^2$ penalize karta hai useless features ko. Use this for Multiple Regression.
`
  ]
};

// Default fetcher updated to handle array or string for backward compatibility logic
export const getSubtopicNote = (id: string): string[] => {
  const notes = SUBTOPIC_NOTES[id];
  if (Array.isArray(notes)) return notes;
  
  // Fallback for missing topics
  return [
    `### 🚧 Notes Under Development
  
**Topic ID:** ${id}

Bhai, is topic ke notes abhi likhe ja rahe hain. Humari team (yani main) ispe kaam kar rahi hai.

Tab tak **AI Doubt Solver** use karke is topic ke baare me pucho!

Bas type karo: *"Explain [Topic Name] in simple Hinglish"*`
  ];
};

// ==========================================
// 📝 QUESTION BANK
// ==========================================

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 'q1',
    type: 'MCQ',
    text: 'If X follows a Standard Normal Distribution N(0,1), what is P(X > 0)?',
    options: ['0.0', '0.5', '1.0', '0.25'],
    correctAnswer: '0.5',
    explanation: 'Standard Normal Curve symmetric hota hai Mean (0) ke around. Total area 1 hai, to 0 se right side ka area exactly half (0.5) hoga.'
  },
  {
    id: 'q2',
    type: 'MCQ',
    text: 'Bhai, Bayes Theorem ka formula pehchano:',
    options: [
      'P(A|B) = P(B|A) * P(A)',
      'P(A|B) = P(B|A) * P(A) / P(B)',
      'P(A|B) = P(A) * P(B)',
      'P(A|B) = P(A) / P(B)'
    ],
    correctAnswer: 'P(A|B) = P(B|A) * P(A) / P(B)',
    explanation: 'Classic Formula: Posterior = (Likelihood * Prior) / Marginal. Ratta maar lo isko.'
  },
  {
    id: 'q3',
    type: 'NAT',
    text: 'Matrix A ki eigenvalues 2, 3, aur 4 hain. Determinant(A) ki value batao?',
    correctAnswer: '24',
    explanation: 'Determinant of a matrix is equal to the product of its eigenvalues. So, 2 * 3 * 4 = 24.'
  },
  {
    id: 'q4',
    type: 'MSQ',
    text: 'Quick Sort ke baare me kya sahi hai? (MSQ)',
    options: [
      'Worst case complexity O(n^2) hoti hai',
      'Ye "Divide and Conquer" algorithm hai',
      'Hamesha Stable sort hota hai',
      'In-place sort kar sakta hai'
    ],
    correctAnswer: ['Worst case complexity O(n^2) hoti hai', 'Ye "Divide and Conquer" algorithm hai', 'In-place sort kar sakta hai'],
    explanation: 'Quick Sort unstable hai by default. Worst case tab aata hai jab array already sorted ho (pivot selection pe depend karta hai).'
  },
  {
    id: 'q5',
    type: 'MCQ',
    text: 'Machine Learning me "Overfitting" ka matlab kya hai?',
    options: [
      'Model ne training data ratta maar liya hai',
      'Model training data pe bhi kharab perform kar raha hai',
      'Model bahut simple hai',
      'Data bahut kam hai'
    ],
    correctAnswer: 'Model ne training data ratta maar liya hai',
    explanation: 'Overfitting matlab model ne noise ko bhi pattern samajh liya. Isliye Training accuracy High hoti hai par Testing accuracy Low.'
  },
  {
    id: 'q6',
    type: 'NAT',
    text: 'Agar ek coin ko 3 baar toss kiya, to kam se kam ek Head aane ki probability kya hai? (Decimal me likho)',
    correctAnswer: '0.875',
    explanation: 'Total outcomes = 2^3 = 8. "At least one Head" = 1 - P(No Head). No Head sirf TTT me hota hai (1 case). So 1 - 1/8 = 7/8 = 0.875.'
  },
  {
    id: 'q7',
    type: 'MCQ',
    text: 'SQL me wo konsa command hai jo Table ka structure change karta hai?',
    options: ['UPDATE', 'ALTER', 'MODIFY', 'CHANGE'],
    correctAnswer: 'ALTER',
    explanation: 'UPDATE data badalta hai. ALTER table ka structure (columns add/remove) badalta hai.'
  }
];

export const MOCK_TEST_1: MockTest = {
  id: 'mt-1',
  title: 'GATE DA Full Length Test 1',
  durationMinutes: 180,
  totalQuestions: 65,
  questions: [...MOCK_QUESTIONS, ...MOCK_QUESTIONS, ...MOCK_QUESTIONS] // Repetition for mock fill
};
