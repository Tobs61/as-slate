---
coursePart: "Year 11 · Probability & RV (MA-S1)"
weighting: "Year 11 Core Topic (~15% of Preliminary course)"
principalFocus: "Students formalise sample spaces and set notation using Venn diagrams and two-way tables, master conditional probability, multi-stage trees, and independence tests, and analyse discrete random variables via probability distributions, expected value, variance, and standard deviation."
themesAndChallenges:
  - "Calculate union, intersection, and complement probabilities accurately using Venn diagrams, two-way tables, and the addition rule"
  - "Apply conditional probability P(A | B) and multi-stage tree diagrams to without-replacement and diagnostic screening contexts"
  - "Distinguish statistical independence P(A ∩ B) = P(A)P(B) from mutual exclusivity P(A ∩ B) = 0"
  - "Verify discrete probability distribution axioms and compute probabilities and cumulative values F(x)"
  - "Evaluate expected value E(X), variance Var(X), standard deviation, and linear transformations aX + b"
groups:
  - id: "s1-probability-cond"
    index: "01"
    title: "Probability, Venn Diagrams & Independence (S1.1)"
  - id: "s1-discrete-rv"
    index: "02"
    title: "Discrete Probability Distributions (S1.2)"
---

# 01. Probability, Venn Diagrams & Independence (S1.1) {#s1-probability-cond}

## 1.1 Sample spaces, set notation, Venn diagrams, and the addition rule {#ma-s1-sets-venn-addition}

- **Learn to:** Represent random experiments using set notation, Venn diagrams, and two-way tables, and apply the complement and addition rules to solve multi-event probability problems.
- **NESA Keywords:** `Calculate`, `Describe`

Set notation links overlapping sample regions cleanly through the addition rule \(P(A \cup B) = P(A) + P(B) - P(A \cap B)\), preventing double-counting whenever two events share common outcomes.

### Key Concepts

#### Set Notation, Complements & Addition Law
- Sample Space & Axioms: Every event \(E \subseteq S\) satisfies \(0 \le P(E) \le 1\) and \(P(S) = 1\), with complementary event \(P(A') = 1 - P(A)\).
- Union vs Intersection: \(A \cup B\) means \(A\) *or* \(B\) (at least one occurs), whereas \(A \cap B\) means *both* \(A\) and \(B\) occur simultaneously.
- Inclusion–Exclusion Addition Rule: For any two events, \(P(A \cup B) = P(A) + P(B) - P(A \cap B)\) subtracts the overlap counted twice.
- De Morgan & Exclusive Regions: Neither \(A\) nor \(B\) is \((A \cup B)' = A' \cap B'\), while "\(A\) only" equals \(A \cap B'\) with probability \(P(A) - P(A \cap B)\).

### Comparison: Standard Set Regions on a Two-Event Venn Diagram
| Verbal Description | Set Notation | Probability Calculation |
| --- | --- | --- |
| At least one of \(A\) or \(B\) | \(A \cup B\) | \(P(A) + P(B) - P(A \cap B)\) |
| Both \(A\) and \(B\) | \(A \cap B\) | \(P(A) + P(B) - P(A \cup B)\) |
| \(A\) occurs without \(B\) | \(A \cap B'\) | \(P(A) - P(A \cap B)\) |
| Neither \(A\) nor \(B\) occurs | \((A \cup B)' = A' \cap B'\) | \(1 - P(A \cup B)\) |

### Key Examples, Laws & Formulas
- **[Formula] Complement & Addition Laws:**
  $$
  \begin{aligned}
  P(A') &= 1 - P(A) \\
  P(A \cup B) &= P(A) + P(B) - P(A \cap B)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Completing a Survey Venn Diagram:** In a year group of \(60\) students, \(34\) study Physics (\(P\)), \(28\) study Chemistry (\(C\)), and \(12\) study neither. Find (a) \(P(P \cap C)\) and (b) \(P(P \cap C')\).
  1. Students studying at least one science: \(n(P \cup C) = 60 - 12 = 48\)
  2. Both sciences (intersection): \(n(P \cap C) = 34 + 28 - 48 = 14\)
  3. Physics only: \(n(P \cap C') = 34 - 14 = 20\) (check: \(20 + 14 + 14 + 12 = 60\))
  4. Probabilities:
     \(P(P \cap C) = \frac{14}{60} = \frac{7}{30}\)
     \(P(P \cap C') = \frac{20}{60} = \frac{1}{3}\)

### Cases & Evidence
- **Two-Way Contingency Tables vs Venn Diagrams:** Two-way tables display complements \((A, A')\) vs \((B, B')\) cleanly as row/column totals for categorical datasets, making every joint probability immediately readable without mental subtraction.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Reference Sheet:** Prints \(P(A \cup B) = P(A) + P(B) - P(A \cap B)\) and expects fluent translation between natural-language cues ("neither", "only", "at least one") and set symbols.

### Key Tension
Students frequently populate the outer circles of a Venn diagram with the *total* count \(n(A)\) instead of the *exclusive* count \(n(A) - n(A \cap B)\), causing region totals to exceed the sample space \(n(S)\).

### NESA Framing (`Calculate`)
Fill the central intersection \(n(A \cap B)\) and the outside region \(n(A' \cap B')\) *first*, then subtract to populate the remaining two crescents and verify that all four cells sum exactly to \(1\) (or \(n(S)\)).

## 1.2 Conditional probability, multistage tree diagrams, and product rule {#ma-s1-conditional-tree-bayes}

- **Learn to:** Compute conditional probabilities \(P(A \mid B)\) using reduced sample spaces and formulas, construct multistage tree diagrams, and solve reverse-conditioning screening problems.
- **NESA Keywords:** `Calculate`, `Analyse`

Conditioning on an observed event \(B\) restricts the sample space strictly to \(B\), scaling joint intersections by \(P(B)\) and enabling tree diagrams to reverse direction from effect back to cause.

### Key Concepts

#### Reduced Sample Spaces, Product Law & Trees
- Conditional Formula: For \(P(B) > 0\), \(P(A \mid B) = \frac{P(A \cap B)}{P(B)}\) measures the share of \(B\) inside which \(A\) also occurs.
- Product Law of Probability: Multiplying across yields \(P(A \cap B) = P(B)\,P(A \mid B)\), matching the branch-multiplication rule on probability trees.
- With vs Without Replacement: Drawing without replacement alters denominators and numerators on second-stage tree branches, creating dependent probabilities.
- Reverse Conditioning (Total Probability): To find \(P(\text{Cause } C \mid \text{Result } R)\), sum *all* tree paths leading to \(R\) for the denominator \(P(R)\), then divide the specific \(C \cap R\) path by \(P(R)\).

### Comparison: Direct Intersection vs Forward & Reverse Conditional Probability
| Quantity | Notation | Formula / Tree Reading |
| --- | --- | --- |
| Joint event ("both \(A\) and \(B\)") | \(P(A \cap B)\) | Multiply along the single matching path: \(P(A) \cdot P(B \mid A)\) |
| Forward condition (given \(A\), find \(B\)) | \(P(B \mid A)\) | Read directly off second-stage branch stemming from \(A\) |
| Reverse condition (given \(B\), find \(A\)) | \(P(A \mid B)\) | Divide path \(P(A \cap B)\) by sum of *all* paths ending in \(B\) |

### Key Examples, Laws & Formulas
- **[Formula] Conditional & Product Probability Rules:**
  $$
  \begin{aligned}
  P(A \mid B) &= \frac{P(A \cap B)}{P(B)} \quad (P(B) > 0) \\
  P(A \cap B) &= P(A)\,P(B \mid A)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Urn Draws Without Replacement:** A bag contains \(5\) red and \(3\) blue marbles; two are drawn sequentially without replacement. Find (a) \(P(R_2)\) and (b) \(P(R_1 \mid R_2)\).
  1. Tree paths ending in \(R_2\):
     \(P(R_1 R_2) = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56}\)
     \(P(B_1 R_2) = \frac{3}{8} \cdot \frac{5}{7} = \frac{15}{56}\)
  2. Total probability for \(R_2\):
     \(P(R_2) = \frac{20}{56} + \frac{15}{56} = \frac{35}{56} = \frac{5}{8}\)
  3. Reverse conditional probability:
     $$
     \begin{aligned}
     P(R_1 \mid R_2) &= \frac{P(R_1 \cap R_2)}{P(R_2)} \\
     &= \frac{20/56}{35/56} = \frac{20}{35} = \frac{4}{7}
     \end{aligned}
     $$

### Cases & Evidence
- **Base-Rate Fallacy in Medical Testing:** Even when a diagnostic test is \(95\%\) accurate, a rare \(4\%\) disease rate produces more healthy false positives than true positives out of \(96\%\) healthy people, making \(P(\text{infected} \mid \text{positive})\) below \(50\%\)!

### Non-Legal & Stakeholder Context
- **[Framework] HSC Language Translation:** Phrases such as "given that", "of those who passed", or "knowing the second draw was red" identify the conditioning denominator \(B\) in \(P(A \mid B)\).

### Key Tension
Students routinely confuse \(P(A \mid B)\) with \(P(B \mid A)\) or place \(P(A \cap B)\) instead of \(P(A \mid B)\) directly on the answer line when "given that..." restricts the denominator.

### NESA Framing (`Analyse`)
Draw a clear labelled tree diagram with probabilities summing to \(1\) at every branching node, and circle every terminal leaf matching the "given" condition before forming the denominator.

## 1.3 Independent events vs mutually exclusive events {#ma-s1-independence-vs-mutual}

- **Learn to:** Define and test statistical independence mathematically via \(P(A \cap B) = P(A)P(B)\), prove why non-empty mutually exclusive events cannot be independent, and solve multi-event independence problems.
- **NESA Keywords:** `Distinguish`, `Prove`

Independent events do not influence each other's probabilities so their intersection multiplies directly, whereas mutually exclusive events cannot co-occur at all, making non-empty disjoint events strongly *dependent*.

### Key Concepts

#### Multiplication Test vs Disjoint Exclusion
- Definition of Independence: Events \(A\) and \(B\) are independent if and only if knowing \(B\) occurred leaves \(A\)'s chance unchanged: \(P(A \mid B) = P(A) \iff P(A \cap B) = P(A)P(B)\).
- Mutual Exclusivity Test: Events \(A\) and \(B\) are mutually exclusive (disjoint) when \(A \cap B = \emptyset\), meaning \(P(A \cap B) = 0\) and \(P(A \cup B) = P(A) + P(B)\).
- Non-Compatibility Theorem: If \(P(A) > 0\) and \(P(B) > 0\) are mutually exclusive, then \(P(A \cap B) = 0 \neq P(A)P(B) > 0\), knowing \(A\) happened forces \(P(B \mid A) = 0\)!
- Complementary & Chain Independence: If \(A\) and \(B\) are independent, then \(A\) and \(B'\), \(A'\) and \(B\), and \(A'\) and \(B'\) are all mutually independent pairs as well.

### Comparison: Independent Events vs Mutually Exclusive Events
| Property | Independent Events | Mutually Exclusive (Disjoint) Events |
| --- | --- | --- |
| Defining Equation | \(P(A \cap B) = P(A)\,P(B)\) | \(P(A \cap B) = 0\) (no shared outcomes) |
| Union Formula | \(P(A) + P(B) - P(A)P(B)\) | \(P(A) + P(B)\) |
| Venn Diagram Visual | Overlapping regions proportional in both rows/columns | Two completely separate non-touching circles |

### Key Examples, Laws & Formulas
- **[Formula] Independence & Disjointness Conditions:**
  $$
  \begin{aligned}
  \text{Independent} &\iff P(A \cap B) = P(A)P(B) \\
  \text{Mutually Exclusive} &\iff P(A \cap B) = 0
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Testing Independence and Exclusivity From Union Data:** Given \(P(A) = 0.6\), \(P(B) = 0.5\), and \(P(A \cup B) = 0.8\), test whether \(A\) and \(B\) are mutually exclusive or independent.
  1. Compute intersection probability:
     $$
     \begin{aligned}
     P(A \cap B) &= P(A) + P(B) - P(A \cup B) \\
     &= 0.6 + 0.5 - 0.8 = 0.30
     \end{aligned}
     $$
  2. Exclusivity test: Since \(0.30 \neq 0\), \(A\) and \(B\) are *not* mutually exclusive.
  3. Independence test: Since \(P(A)P(B) = 0.6 \times 0.5 = 0.30 = P(A \cap B)\), \(A\) and \(B\) *are* independent.

### Cases & Evidence
- **"At Least One Succeeds" Complement Trick:** When three independent alarms have individual detection probabilities \(p_1, p_2, p_3\), compute \(P(\text{at least one triggers}) = 1 - (1 - p_1)(1 - p_2)(1 - p_3)\) rather than summing seven overlapping combinations.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Reference Sheet:** States \(P(A \cap B) = P(A)P(B)\) and \(P(A \mid B) = \frac{P(A \cap B)}{P(B)}\); proofs of independence *must* evaluate LHS and RHS numerically and conclude explicitly.

### Key Tension
Students persistently assume "mutually exclusive" and "independent" mean the same thing, writing \(P(A \cap B) = 0\) for independent events or multiplying \(P(A)P(B)\) when drawing cards without replacement.

### NESA Framing (`Prove`)
Never justify independence verbally ("because coin flips feel separate"); compute \(P(A) \times P(B)\) and \(P(A \cap B)\) separately from the dataset and state whether they are equal.

# 02. Discrete Probability Distributions (S1.2) {#s1-discrete-rv}

## 2.1 Discrete random variables and probability distributions {#ma-s1-discrete-distributions}

- **Learn to:** Distinguish discrete from continuous random variables, verify probability distribution validity, construct tables or formulas for \(p(x) = P(X = x)\), and evaluate cumulative probabilities \(F(x) = P(X \le x)\).
- **NESA Keywords:** `Calculate`, `Distinguish`

A discrete random variable \(X\) maps each outcome of a random experiment onto a countable numerical value, pairing every value with a non-negative probability summing exactly to \(1\).

### Key Concepts

#### Discrete Random Variables, PMFs & CDFs
- Discrete vs Continuous Variables: Discrete variables take countable isolated values (dice counts, defects), whereas continuous variables take any real value across an interval (heights, times).
- Distribution Notation: Uppercase \(X\) denotes the random variable, while lowercase \(x\) denotes a specific numerical realisation with mass \(p(x) = P(X = x)\).
- Validity Axioms: Every discrete distribution satisfies (1) \(0 \le p(x) \le 1\) for all \(x\), and (2) \(\sum_{\text{all } x} p(x) = 1\).
- Cumulative Distribution \(F(x)\): Defined by \(F(x) = P(X \le x) = \sum_{t \le x} p(t)\), rising in discrete steps from \(0\) to \(1\) and enabling \(P(a < X \le b) = F(b) - F(a)\).

### Comparison: Probability Mass Function p(x) vs Cumulative Distribution F(x)
| Function Type | Definition | Graph & Key Property |
| --- | --- | --- |
| Probability Mass Function \(p(x)\) | \(p(x) = P(X = x)\) | Vertical bars/spikes summing strictly to \(1\) |
| Cumulative Distribution \(F(x)\) | \(F(x) = P(X \le x)\) | Non-decreasing staircase jumping up by \(p(x)\) at each support value |
| Uniform Discrete Distribution | \(p(x) = \frac{1}{n}\) across \(n\) outcomes | Equal probability bars (e.g. fair die \(p(x) = \frac{1}{6}\)) |

### Key Examples, Laws & Formulas
- **[Formula] Discrete Distribution Axioms & CDF:**
  $$
  \begin{aligned}
  0 \le p(x) &\le 1 \\
  \sum_{\text{all } x} p(x) &= 1 \\
  F(x) &= P(X \le x)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Finding Normalisation Constant k From a Formula:** A discrete random variable \(X \in \{0, 1, 2, 3\}\) has \(P(X = x) = k(x^2 + 1)\). Find \(k\) and \(P(X \ge 2)\).
  1. Sum all probabilities to \(1\):
     $$
     \begin{aligned}
     k(1 + 2 + 5 + 10) &= 1 \\
     18k &= 1 \\
     k &= \frac{1}{18} \quad (\text{every } p(x) \in [0, 1])
     \end{aligned}
     $$
  2. Evaluate \(P(X \ge 2)\):
     $$
     \begin{aligned}
     P(X \ge 2) &= P(X = 2) + P(X = 3) \\
     &= \frac{5}{18} + \frac{10}{18} = \frac{15}{18} = \frac{5}{6}
     \end{aligned}
     $$

### Cases & Evidence
- **Quadratic Probability Equations:** Whenever \(\sum p(x) = 1\) produces a quadratic in parameter \(k\) with two roots, test every root back into *each individual \(p(x)\)* to reject any \(k\) that makes a probability negative or above \(1\).

### Non-Legal & Stakeholder Context
- **[Framework] Strict vs Non-Strict Discrete Inequalities:** Because single-point probabilities \(P(X = c)\) are non-zero for discrete variables, \(P(X < 2) = P(X \le 1)\) differs sharply from \(P(X \le 2)\)!

### Key Tension
Students often treat \(P(X < 3)\) and \(P(X \le 3)\) identically (a rule that works *only* for continuous variables), or forget to verify \(0 \le p(x) \le 1\) on every entry after solving \(\sum p(x) = 1\).

### NESA Framing (`Calculate`)
Build a complete horizontal table of `(x, p(x))` pairs whenever a distribution arises from a dice grid or formula before reading off cumulative sums or interval probabilities.

## 2.2 Expected value E(X) and linear transformations {#ma-s1-expected-value}

- **Learn to:** Compute the expected value \(E(X) = \mu\) of discrete random variables, solve for unknown distribution probabilities from a given mean, and apply \(E(aX + b) = aE(X) + b\).
- **NESA Keywords:** `Calculate`, `Evaluate`

Expected value \(E(X)\) computes the probability-weighted average across all possible values of \(X\), pinpointing the long-run balance point of repeated trials and determining fairness in games of chance.

### Key Concepts

#### Weighted Mean, Unknown Entries & Fairness
- Expected Value Definition: \(E(X) = \mu = \sum x_i\,p_i\) sums each outcome multiplied by its probability.
- Need Not Be Attainable: Even though a fair die only lands on integers, its expected value \(3.5\) is non-integer, reflecting the long-run sample mean over many rolls.
- Simultaneous Missing Probabilities: Combining \(\sum p_i = 1\) with \(E(X) = \mu\) solves uniquely for two unknown entries inside a distribution table.
- Linearity of Expectation: Shifting and scaling transforms the mean identically: \(E(aX + b) = aE(X) + b\) (whether or not \(X\) is symmetric).

### Comparison: Effects of Linear Transformations on Expected Value
| Transformation | Formula for New Mean | Practical Context |
| --- | --- | --- |
| Additive Shift \(Y = X + b\) | \(E(X + b) = E(X) + b\) | Subtracting ticket entry fee `c`: `E(Net) = E(Prize) - c` |
| Proportional Scale \(Y = aX\) | \(E(aX) = aE(X)\) | Converting currency or doubling game prize stakes |
| Combined Affine \(Y = aX + b\) | \(E(aX + b) = aE(X) + b\) | Taxing payouts and charging flat entry fee simultaneously |

### Key Examples, Laws & Formulas
- **[Formula] Discrete Expected Value & Linear Scaling:**
  $$
  \begin{aligned}
  E(X) &= \mu = \sum x_i p_i \\
  E(aX + b) &= aE(X) + b
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Solving Two Unknown Probabilities From E(X):** A discrete variable \(X \in \{0, 1, 2, 3\}\) has probabilities \(0.15,\; a,\; 0.35,\; b\) and \(E(X) = 1.65\). Find \(a\) and \(b\).
  1. Total probability equation:
     \(0.15 + a + 0.35 + b = 1 \implies a + b = 0.50\)
  2. Expected value equation:
     \(0(0.15) + 1(a) + 2(0.35) + 3(b) = 1.65 \implies a + 3b = 0.95\)
  3. Solve simultaneously (subtract equations):
     \(2b = 0.45 \implies b = 0.225\)
     \(a = 0.50 - 0.225 = 0.275\)

### Cases & Evidence
- **Fair Game Criterion:** A financial game is *fair* if and only if the expected **net gain** equals zero, that is, \(E(\text{payout}) = \text{entry cost}\), so neither player nor house profits in the long run.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Reference Sheet:** Prints \(E(X) = \mu = \sum x p(x)\); students must remember that \(E(X^2) = \sum x^2 p(x) \neq [E(X)]^2\).

### Key Tension
Students frequently take the unweighted arithmetic mean \(\frac{\sum x_i}{n}\) instead of multiplying each \(x_i\) by \(p_i\), or forget to subtract the cost of playing when deciding whether a lottery or game is fair.

### NESA Framing (`Evaluate`)
Compute `E(gross payout)` first, then define net return `Y = X - cost` explicitly when evaluating fairness or expected long-run profit/loss over `N` trials.

## 2.3 Variance Var(X) and standard deviation of discrete distributions {#ma-s1-variance-sd}

- **Learn to:** Compute variance \(\text{Var}(X)\) and standard deviation \(\sigma\) using both deviation-squared and computational \(E(X^2) - \mu^2\) formulas, and transform spread via \(\text{Var}(aX + b) = a^2\text{Var}(X)\).
- **NESA Keywords:** `Calculate`, `Compare`

Variance measures the average squared spread of outcomes around \(\mu\), revealing volatility between distributions that share the exact same expected value, while its square root restores original measurement units.

### Key Concepts

#### Definition Formula, Shortcut & Spread Scaling
- Variance Definition: \(\text{Var}(X) = \sigma^2 = \sum (x_i - \mu)^2 p_i\) weights squared distances from \(\mu\) by probability.
- Computational Identity: \(\text{Var}(X) = E(X^2) - [E(X)]^2 = \left(\sum x_i^2 p_i\right) - \mu^2\) avoids messy decimal deviations when \(\mu\) is non-integer.
- Standard Deviation: \(\sigma = \text{SD}(X) = \sqrt{\text{Var}(X)}\) is always non-negative and shares the units of \(X\).
- Linear Transformation of Spread: \(\text{Var}(aX + b) = a^2\text{Var}(X)\) and \(\text{SD}(aX + b) = |a|\,\text{SD}(X)\), shifting by constant \(b\) *never* changes spread!

### Comparison: Two Equivalent Formulas for Discrete Variance
| Method | Mathematical Expression | Best Used When |
| --- | --- | --- |
| Deviation Definition | \(\sum (x_i - \mu)^2 p_i\) | \(\mu\) is a clean integer (or when checking spread visually) |
| Computational Shortcut | \(\left(\sum x_i^2 p_i\right) - \mu^2\) | Almost all exam problems, especially with decimal/fractional means |

### Key Examples, Laws & Formulas
- **[Formula] Discrete Variance & Linear Spread Transformation:**
  $$
  \begin{aligned}
  \text{Var}(X) &= E(X^2) - [E(X)]^2 \\
  \sigma &= \sqrt{\text{Var}(X)} \\
  \text{Var}(aX + b) &= a^2\text{Var}(X)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Computing Mean, Variance, and Standard Deviation:** Given \(X \in \{1, 2, 4, 6\}\) with probabilities \(0.2,\; 0.4,\; 0.3,\; 0.1\), find \(E(X)\), \(\text{Var}(X)\), and \(\sigma\).
  1. Expected value:
     $$
     \begin{aligned}
     E(X) &= 1(0.2) + 2(0.4) + 4(0.3) + 6(0.1) \\
     &= 2.8
     \end{aligned}
     $$
  2. Second moment \(E(X^2)\):
     $$
     \begin{aligned}
     E(X^2) &= 1^2(0.2) + 2^2(0.4) + 4^2(0.3) + 6^2(0.1) \\
     &= 0.2 + 1.6 + 4.8 + 3.6 = 10.2
     \end{aligned}
     $$
  3. Variance & standard deviation:
     $$
     \begin{aligned}
     \text{Var}(X) &= 10.2 - 2.8^2 = 10.2 - 7.84 = 2.36 \\
     \sigma &= \sqrt{2.36} \approx 1.536
     \end{aligned}
     $$

### Cases & Evidence
- **Variance Must Never Be Negative:** Because \(\text{Var}(X)\) is a sum of squares, any negative result immediately signals a calculation slip, usually forgetting to square \(\mu\) or mis-evaluating \(E(X^2)\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Reference Sheet Coverage:** Displays both \(\text{Var}(X) = E[(X - \mu)^2]\) and \(\text{Var}(X) = E(X^2) - \mu^2\); clearly write `Var(X)` before taking the square root so variance and standard deviation are never swapped.

### Key Tension
Students often subtract \(\mu\) instead of \(\mu^2\) in \(E(X^2) - \mu^2\), forget to square only \(x_i\) (not \(p_i\)) inside \(\sum x_i^2 p_i\), or wrongly add constant \(b\) inside \(\text{Var}(aX + b)\).

### NESA Framing (`Calculate`)
Add an explicit `x^2` row beneath your distribution table when computing `E(X^2)`, verify `Var(X) >= 0`, and check whether the prompt requests exact variance or rounded standard deviation.
