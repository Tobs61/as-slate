---
coursePart: "Year 11 · Functions (MA-F1: Working with Functions)"
weighting: "Year 11 Core Topic (~30% of Preliminary course)"
principalFocus: "Students develop algebraic fluency and a thorough understanding of relations, functions, domain and range, symmetry, polynomial models, hyperbolas, absolute values, and circles."
themesAndChallenges:
  - "Manipulate indices, surds, algebraic fractions, and completed-square quadratics accurately"
  - "Distinguish relations from functions and apply vertical and horizontal line tests"
  - "Determine exact domains, ranges, symmetry (even/odd), and composite function validity"
  - "Model real contexts with linear, quadratic, cubic, and inverse-variation relationships"
  - "Sketch and solve equations involving absolute values, circles, and semicircles"
groups:
  - id: "f1-algebraic"
    index: "01"
    title: "Algebraic Techniques (F1.1)"
  - id: "f1-intro"
    index: "02"
    title: "Introduction to Functions (F1.2)"
  - id: "f1-poly"
    index: "03"
    title: "Linear, Quadratic and Cubic Functions (F1.3)"
  - id: "f1-further"
    index: "04"
    title: "Further Functions and Relations (F1.4)"
---

# 01. Algebraic Techniques (F1.1) {#f1-algebraic}

## 1.1 Index laws and negative/fractional indices {#ma-f1-index-laws-surds}

- **Learn to:** Simplify algebraic and numerical expressions involving integer, zero, negative, and fractional indices.
- **NESA Keywords:** `Simplify`, `Calculate`

Index laws unify multiplication, division, powers, reciprocals, and roots into consistent exponent arithmetic for any positive base.

### Key Concepts

#### Core Integer, Zero & Negative Index Rules
- Product & Quotient Laws: Multiplying same bases adds powers (\(a^m a^n = a^{m+n}\)), while dividing subtracts them (\(a^{m-n}\)).
- Power of a Power: Raising an indexed term multiplies exponents, so \((a^m)^n = a^{mn}\) and \((ab)^n = a^n b^n\).
- Zero & Negative Exponents: Any non-zero base to zero equals \(1\) (\(a^0 = 1\)), and \(a^{-n} = \frac{1}{a^n}\).
- Fractional Root Equivalence: Rational exponents map numerator to power and denominator to root: \(a^{p/q} = (\sqrt[q]{a})^p\).

### Key Examples, Laws & Formulas
- **[Formula] Index Laws & Rational Exponents:**
  $$
  \begin{aligned}
  a^m a^n &= a^{m+n} \\
  \frac{a^m}{a^n} &= a^{m-n} \\
  (a^m)^n &= a^{mn} \\
  a^{-n} &= \frac{1}{a^n} \\
  a^{p/q} &= (\sqrt[q]{a})^p
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Simplifying Mixed Negative & Fractional Powers:** Simplify \(\frac{2x^3 y^{-2} \times (3x^{-1}y^4)^2}{6x^0 y^3}\) and evaluate \(27^{-2/3}\).
  1. Expand powers in the numerator first:
     $$
     \begin{aligned}
     \frac{2x^3 y^{-2} \times (3x^{-1}y^4)^2}{6x^0 y^3} &= \frac{2x^3 y^{-2} \cdot 9x^{-2}y^8}{6y^3} \\
     &= \frac{18 x y^6}{6 y^3} \\
     &= 3xy^3
     \end{aligned}
     $$
  2. Evaluate the negative fractional power (root first):
     $$
     \begin{aligned}
     27^{-2/3} &= (\sqrt[3]{27})^{-2} \\
     &= 3^{-2} \\
     &= \frac{1}{9}
     \end{aligned}
     $$

### Cases & Evidence
- **Fractional Power Evaluation Order:** Taking the \(q\)-th root before raising to power \(p\) in \(a^{p/q}\) keeps intermediate numbers small without needing a calculator.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Mathematics Advanced Standards:** Expects final answers in Paper 1/2 to be written with positive indices unless asked otherwise.

### Key Tension
Students often misread \(3x^{-2}\) as \(\frac{1}{3x^2}\), forgetting that the negative exponent applies solely to \(x\) unless parentheses enclose \(3x\).

### NESA Framing (`Simplify`)
Convert roots to fractional indices before applying product/quotient rules, and evaluate the root first when computing numerical powers.

## 1.2 Surds and rationalising the denominator {#ma-f1-surds-rationalising}

- **Learn to:** Perform exact arithmetic with surds and rationalise monomial and binomial denominators.
- **NESA Keywords:** `Simplify`, `Calculate`

Exact surd simplification extracts square factors to combine like radicals, while conjugate multiplication eliminates irrational terms from denominators.

### Key Concepts

#### Surd Reduction & Conjugate Rationalisation
- Square-Factor Extraction: Split \(\sqrt{ab} = \sqrt{a}\sqrt{b}\) using the largest perfect square factor of the radicand.
- Combining Like Radicals: Only terms sharing identical simplified root parts (such as \(6\sqrt{2} - 5\sqrt{2}\)) add or subtract.
- Monomial Denominator: Multiply numerator and denominator of \(\frac{c}{\sqrt{a}}\) by \(\sqrt{a}\) to obtain \(\frac{c\sqrt{a}}{a}\).
- Binomial Conjugate Pair: Multiply \(a + \sqrt{b}\) by \(a - \sqrt{b}\) so difference of squares yields rational \(a^2 - b\).

### Key Examples, Laws & Formulas
- **[Formula] Surd & Conjugate Rationalisation Identities:**
  $$
  \begin{aligned}
  \sqrt{ab} &= \sqrt{a}\sqrt{b} \\
  \sqrt{\frac{a}{b}} &= \frac{\sqrt{a}}{\sqrt{b}} \\
  (\sqrt{a}+\sqrt{b})(\sqrt{a}-\sqrt{b}) &= a - b
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Simplifying Surds & Binomial Denominator:** Simplify \(\sqrt{72} - \sqrt{50} + \sqrt{8}\) and rationalise \(\frac{6}{3 - \sqrt{3}}\).
  1. Extract largest square factors:
     $$
     \begin{aligned}
     \sqrt{72} - \sqrt{50} + \sqrt{8} &= 6\sqrt{2} - 5\sqrt{2} + 2\sqrt{2} \\
     &= 3\sqrt{2}
     \end{aligned}
     $$
  2. Multiply top and bottom by the conjugate \((3 + \sqrt{3})\):
     $$
     \begin{aligned}
     \frac{6}{3 - \sqrt{3}} &= \frac{6(3 + \sqrt{3})}{(3 - \sqrt{3})(3 + \sqrt{3})} \\
     &= \frac{6(3 + \sqrt{3})}{9 - 3} \\
     &= 3 + \sqrt{3}
     \end{aligned}
     $$

### Cases & Evidence
- **Exact Trigonometric & Quadratic Solutions:** Rationalised surd forms allow exact comparison of gradient, intercept, and exact trig answers like \(\frac{\sqrt{6}-\sqrt{2}}{4}\) without rounding loss.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Exact Value Marking Rubric:** Deducts marks when questions ask for exact simplified form and students give decimal approximations.

### Key Tension
Note that \(\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}\); square roots distribute over multiplication and division, never over addition or subtraction.

### NESA Framing (`Simplify`)
Factor out common constants before cancelling with the rationalised denominator rather than distributing prematurely.

## 1.3 Expanding, factorising, and simplifying algebraic fractions {#ma-f1-expanding-factorising}

- **Learn to:** Expand, factorise (including cubes and non-monic quadratics), and simplify sums, products, and quotients of algebraic fractions.
- **NESA Keywords:** `Simplify`, `Calculate`

Factorising numerators and denominators into irreducible linear or quadratic factors reveals common cancellations and lowest common denominators.

### Key Concepts

#### Core Factorisation Patterns
- Highest Common Factor: Extract common numeric and variable factors first before testing specialised identities.
- Difference of Squares: Factor \(a^2 - b^2 = (a - b)(a + b)\) whenever two squared expressions subtract.
- Sum & Difference of Cubes: Use SOAP signs: \(a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)\).
- Non-Monic Quadratics: Split the middle term of \(ax^2 + bx + c\) using factor pairs of \(ac\) summing to \(b\).

#### Algebraic Fractions Discipline
- Factor Before Cancelling: Cancel only common multiplicative factors across the entire numerator and denominator, never individual terms.
- Lowest Common Denominator: Combine sums/differences using the factored LCD and preserve brackets around subtracted numerators.

### Comparison: Key Polynomial Factorisation Identities
| Expression Form | Factored Identity | Sign Memory Aid |
| --- | --- | --- |
| \(a^2 - b^2\) | \((a - b)(a + b)\) | Difference of two squares (sum never factors over \(\mathbb{R}\)). |
| \(a^3 - b^3\) | \((a - b)(a^2 + ab + b^2)\) | Same, Opposite, Always Positive (SOAP). |
| \(a^3 + b^3\) | \((a + b)(a^2 - ab + b^2)\) | Same, Opposite, Always Positive (SOAP). |

### Key Examples, Laws & Formulas
- **[Formula] Binomial & Cubic Expansion Formulas:**
  $$
  \begin{aligned}
  (a\pm b)^2 &= a^2 \pm 2ab + b^2 \\
  a^2 - b^2 &= (a-b)(a+b) \\
  a^3 \pm b^3 &= (a \pm b)(a^2 \mp ab + b^2)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Cubic Factoring & Rational Subtraction:** Factorise \(8x^3 - 27\) and simplify \(\frac{2}{x-2} - \frac{3}{x+1}\).
  1. Difference of cubes:
     $$
     \begin{aligned}
     8x^3 - 27 &= (2x)^3 - 3^3 \\
     &= (2x - 3)(4x^2 + 6x + 9)
     \end{aligned}
     $$
  2. Combine over lowest common denominator:
     $$
     \begin{aligned}
     \frac{2}{x-2} - \frac{3}{x+1} &= \frac{2(x+1) - 3(x-2)}{(x-2)(x+1)} \\
     &= \frac{2x + 2 - 3x + 6}{(x-2)(x+1)} \\
     &= \frac{8 - x}{(x-2)(x+1)}
     \end{aligned}
     $$

### Cases & Evidence
- **Hole vs Asymptote Detection in Rational Expressions:** Factorising \(\frac{x^2 - 9}{x - 3} = x + 3\; (x \neq 3)\) cancels the zero factor while reminding us that \(x = 3\) remains excluded from the domain.

### Non-Legal & Stakeholder Context
- **[Stakeholder] Year 11–12 Calculus Preparation:** Relies on rapid factoring of \(a^3 - b^3\) and rational fractions when simplifying derivative limits and quotients.

### Key Tension
Cancelling terms across an addition sign (such as turning \(\frac{x+2}{x}\) into \(2\)) is a fatal algebraic error; only common factors cancel.

### NESA Framing (`Simplify`)
Always check whether a remaining quadratic factor like \(a^2 - b^2\) or a factorised coefficient can be reduced one step further.

## 1.4 Completing the square and solving linear and quadratic equations {#ma-f1-completing-square-linear-eq}

- **Learn to:** Complete the square on monic and non-monic quadratics and solve linear, quadratic, and fractional equations and inequalities.
- **NESA Keywords:** `Solve`, `Simplify`

Completing the square rewrites any quadratic into vertex form \(a(x-h)^2 + k\), directly revealing exact roots, minimum/maximum values, and circle centres.

### Key Concepts

#### Completing the Square Procedure
- Monic Identity: Rewrite \(x^2 + bx + c\) as \(\left(x + \frac{b}{2}\right)^2 - \left(\frac{b}{2}\right)^2 + c\).
- Non-Monic Leading Factor: Factor out leading coefficient \(a\) from the \(x^2\) and \(x\) terms before halving the linear coefficient.
- Quadratic Formula Origin: Completing the square on \(ax^2 + bx + c = 0\) derives \(x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}\).
- Linear Inequality Sign Flip: Multiplying or dividing an inequality by a negative number reverses the inequality direction.

### Key Examples, Laws & Formulas
- **[Formula] Completed Square & Quadratic Formula:**
  $$
  \begin{aligned}
  x^2 + bx + c &= \left(x + \frac{b}{2}\right)^2 - \frac{b^2}{4} + c \\
  x &= \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Completing the Square on Monic & Non-Monic Quadratics:** Solve \(x^2 - 6x + 4 = 0\) and express \(2x^2 + 8x + 3\) in vertex form.
  1. Monic equation:
     $$
     \begin{aligned}
     x^2 - 6x + 4 &= 0 \\
     (x - 3)^2 - 9 + 4 &= 0 \\
     (x - 3)^2 &= 5 \\
     x &= 3 \pm \sqrt{5}
     \end{aligned}
     $$
  2. Non-monic vertex form:
     $$
     \begin{aligned}
     2x^2 + 8x + 3 &= 2(x^2 + 4x) + 3 \\
     &= 2\left[(x+2)^2 - 4\right] + 3 \\
     &= 2(x+2)^2 - 5
     \end{aligned}
     $$

### Cases & Evidence
- **Vertex & Circle Centre Extraction:** Completing the square turns implicit equations like \(x^2 - 6x + y^2 + 4y = 12\) directly into geometric centres and radii.

### Non-Legal & Stakeholder Context
- **[Stakeholder] Calculus & Graphing Applications:** Provides exact parabola turning points without needing derivatives and prepares integrals of the form \(\frac{1}{x^2 + bx + c}\).

### Key Tension
When completing the square on \(2x^2 + 8x + 3\), students often subtract \(4\) outside the bracket instead of \(2 \times 4 = 8\), shifting the vertex by \(4\) units.

### NESA Framing (`Solve`)
Check whether a quadratic factorises cleanly first; if not, choose completing the square for vertex insights or the quadratic formula for fast exact roots.

# 02. Introduction to Functions (F1.2) {#f1-intro}

## 2.1 Relations, functions, and vertical and horizontal line tests {#ma-f1-relations-functions-tests}

- **Learn to:** Distinguish between relations and functions, classify correspondence types, and apply vertical and horizontal line tests.
- **NESA Keywords:** `Distinguish`, `Identify`, `Explain`

A function assigns at most one output \(y\) to each valid input \(x\), passing the vertical line test, while a one-to-one function also passes the horizontal line test.

### Key Concepts

#### Four Correspondence Types & Line Tests
- Function Definition: Maps every element of the domain to exactly one output in the range (one-to-one or many-to-one).
- Non-Function Relations: One-to-many (such as \(y^2 = x\)) and many-to-many (such as circles) assign multiple \(y\) values to one \(x\).
- Vertical Line Test: A graph represents a function if and only if every vertical line cuts it at most once.
- Horizontal Line Test: A function is one-to-one (and thus invertible without domain restriction) if every horizontal line cuts it at most once.

### Comparison: Classifying Relations and Functions via Line Tests
| Correspondence Type | Line Test Outcome | Example |
| --- | --- | --- |
| One-to-One Function | Passes vertical AND horizontal line tests. | \(y = 2x + 1,\; y = x^3\). |
| Many-to-One Function | Passes vertical test; fails horizontal test. | \(y = x^2,\; y = \|x\|\). |
| One-to-Many / Many-to-Many | Fails vertical line test (not a function). | \(x = y^2,\; x^2 + y^2 = 9\). |

### Key Examples, Laws & Formulas
- **[Framework] Function & One-to-One Uniqueness Criteria:**
  1. Function: \(x_1 = x_2 \implies f(x_1) = f(x_2)\)
  2. One-to-one: \(f(x_1) = f(x_2) \implies x_1 = x_2\)
- **[Worked Example] Worked Example: Testing a Circle vs a Semicircle:** Compare \(x^2 + y^2 = 9\) and \(y = \sqrt{9 - x^2}\).
  1. Full circle \(x^2 + y^2 = 9\): At \(x = 0\), \(y = \pm 3\) (two outputs), so it fails the vertical line test.
  2. Upper semicircle \(y = \sqrt{9 - x^2}\): Each \(x \in [-3, 3]\) gives a unique \(y \ge 0\), passing the vertical test as a many-to-one function.

### Cases & Evidence
- **Domain Restriction for Inverse Functions:** Restricting \(y = x^2\) to \(x \ge 0\) turns a many-to-one function into a one-to-one function with well-defined inverse \(y = \sqrt{x}\).

### Non-Legal & Stakeholder Context
- **[Stakeholder] Mathematical Modelling Conventions:** Require unambiguous single-valued predictions (e.g., position as a function of time) before applying calculus.

### Key Tension
A parabola \(y = x^2\) is a valid function yet fails the horizontal line test, requiring domain restriction like \(x \ge 0\) before forming an inverse function.

### NESA Framing (`Distinguish`)
State clearly why a graph fails a test by citing a specific \(x\) or \(y\) value with two intersections rather than merely naming the test.

## 2.2 Function notation, domain, range, and interval notation {#ma-f1-domain-range-notation}

- **Learn to:** Use function notation and find maximal domains and ranges expressed in both inequality and interval notation.
- **NESA Keywords:** `Identify`, `Calculate`, `Describe`

The maximal domain includes all real inputs where denominators stay non-zero and even-root radicands remain non-negative, while the range collects all resulting outputs.

### Key Concepts

#### Interval Notation & Domain Restrictions
- Square vs Round Brackets: Use \([a, b]\) when endpoints are included (\(\le, \ge\)) and \((a, b)\) when excluded (\(<, >\), or \(\pm\infty\)).
- Zero Denominator Exclusion: Any expression in a denominator must satisfy \(\text{denominator} \neq 0\).
- Even-Root Condition: Any expression inside \(\sqrt{u}\) must satisfy \(u \ge 0\) (or strictly \(u > 0\) if in a denominator).
- Evaluating Function Inputs: Substituting expressions into \(f(x)\), such as \(f(a+h)\), replaces every occurrence of \(x\) inside brackets.

### Comparison: Translating Inequality Notation to Interval Notation
| Inequality Description | Interval Notation | Number Line Endpoint |
| --- | --- | --- |
| \(-3 \le x \le 3\) | \([-3, 3]\) | Solid filled dots at both \(-3\) and \(3\). |
| \(x > 3\) | \((3, \infty)\) | Open circle at \(3\), extending right forever. |
| \(x \in \mathbb{R},\; x \neq 2\) | \((-\infty, 2) \cup (2, \infty)\) | Open circle/asymptote gap at \(2\). |

### Key Examples, Laws & Formulas
- **[Framework] Domain Restriction Rules (Real Functions):**
  $$
  \begin{aligned}
  \frac{1}{g(x)} &\implies g(x) \neq 0 \\
  \sqrt{g(x)} &\implies g(x) \ge 0 \\
  \frac{1}{\sqrt{g(x)}} &\implies g(x) > 0
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Maximal Domain & Range of Radical Functions:** Find maximal domain and range for \(f(x) = \sqrt{9 - x^2}\) and \(g(x) = \frac{1}{\sqrt{2x - 6}}\).
  1. For \(f(x) = \sqrt{9 - x^2}\):
     Require \(9 - x^2 \ge 0 \implies x^2 \le 9\)
     Domain: \([-3, 3]\), Range: \([0, 3]\)
  2. For \(g(x) = \frac{1}{\sqrt{2x - 6}}\):
     Require \(2x - 6 > 0 \implies x > 3\)
     Domain: \((3, \infty)\), Range: \((0, \infty)\)

### Cases & Evidence
- **Determining Range by Sketching or Completing Square:** Range is most reliably read from a quick sketch or vertex form, for \(f(x) = x^2 - 4x + 7 = (x-2)^2 + 3\), domain is \(\mathbb{R}\) and range is \([3, \infty)\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Interval Notation Standards:** Always writes \((-\infty, \infty)\) with round brackets on infinity, never square brackets like \([0, \infty]\).

### Key Tension
Putting \(\sqrt{2x - 6}\) in a denominator tightens the domain from \(2x - 6 \ge 0\) to strictly \(2x - 6 > 0\) because division by zero is undefined.

### NESA Framing (`Identify`)
Check both algebraic restrictions (denominators and even roots) and physical/context bounds (e.g. length \(x > 0\)) when stating domain.

## 2.3 Even and odd functions (symmetry) and composite functions {#ma-f1-even-odd-composite}

- **Learn to:** Test functions algebraically and graphically for even/odd parity, evaluate piecewise functions, and construct composite functions.
- **NESA Keywords:** `Prove`, `Identify`, `Calculate`

Even functions satisfy \(f(-x) = f(x)\) with \(y\)-axis reflection, odd functions satisfy \(f(-x) = -f(x)\) with origin rotation, and composite functions chain outputs as inner inputs.

### Key Concepts

#### Even & Odd Parity Tests
- Even Function Test: Replacing \(x\) with \(-x\) leaves the rule unchanged (\(f(-x) = f(x)\)), giving symmetry in the \(y\)-axis.
- Odd Function Test: Replacing \(x\) with \(-x\) negates every output (\(f(-x) = -f(x)\)), giving \(180^\circ\) rotational origin symmetry.
- Origin Intercept Rule: Any odd function defined at \(x = 0\) must satisfy \(f(0) = 0\).

#### Composite & Piecewise Functions
- Composite Ordering: \((f \circ g)(x) = f(g(x))\) applies \(g\) first, then feeds \(g(x)\) into \(f\), so generally \(f(g(x)) \neq g(f(x))\).
- Composite Domain Condition: For \(f(g(x))\) to exist, \(x\) must lie in the domain of \(g\) AND \(g(x)\) must lie in the domain of \(f\).
- Piecewise Evaluation: Match input \(x\) to the unique branch condition before substituting into that branch formula.

### Comparison: Even vs Odd vs Neither Function Classification
| Parity | Algebraic Proof Condition | Prototype Examples |
| --- | --- | --- |
| Even | \(f(-x) = f(x)\) for all \(x\) in domain. | \(x^2,\; x^4 - 3x^2 + 1,\; \|x\|,\; \cos x\). |
| Odd | \(f(-x) = -f(x)\) for all \(x\) in domain. | \(x,\; x^3 - 4x,\; \frac{1}{x},\; \sin x\). |
| Neither | \(f(-x) \neq f(x)\) and \(f(-x) \neq -f(x)\). | \(x^2 + x,\; 2^x,\; (x-1)^2\). |

### Key Examples, Laws & Formulas
- **[Formula] Parity & Composition Definitions:**
  $$
  \begin{aligned}
  \text{Even:} &\quad f(-x) = f(x) \\
  \text{Odd:} &\quad f(-x) = -f(x) \\
  \text{Composite:} &\quad (f \circ g)(x) = f(g(x)) \quad \text{where } g(x) \in \text{dom}(f)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Parity Proof & Composite Domain:** Test the parity of \(h(x) = x^3 - 4x\), and find the domain of \(f(g(x))\) where \(f(x) = \sqrt{x}\) and \(g(x) = x - 5\).
  1. Test parity of \(h(x)\):
     $$
     \begin{aligned}
     h(-x) &= (-x)^3 - 4(-x) \\
     &= -x^3 + 4x \\
     &= -(x^3 - 4x) \\
     &= -h(x) \quad (\text{odd})
     \end{aligned}
     $$
  2. Composite domain of \(f(g(x)) = \sqrt{x - 5}\):
     Require \(x - 5 \ge 0 \implies\) domain \([5, \infty)\)

### Cases & Evidence
- **Product of Parity Rules:** Even × Even = Even, Odd × Odd = Even, and Even × Odd = Odd, directly mirroring symmetry and accelerating definite integral shortcuts in Year 12.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Proof & Notation Conventions:** Requires explicit substitution of \(-x\) and algebraic factoring to \(f(x)\) or \(-f(x)\) rather than checking one numerical point.

### Key Tension
Testing a single pair like \(f(-2) = -f(2)\) only disproves or suggests parity, a full proof requires showing the algebraic identity holds for all \(x\) in a symmetric domain.

### NESA Framing (`Prove`)
Start every parity proof by writing "Consider \(f(-x)\) =" and show clearly whether it simplifies to \(f(x)\), \(-f(x)\), or neither.

# 03. Linear, Quadratic and Cubic Functions (F1.3) {#f1-poly}

## 3.1 Linear functions, parallel/perpendicular lines, and direct variation {#ma-f1-linear-models}

- **Learn to:** Construct equations of lines from points, gradients, and perpendicularity conditions, and solve direct variation models.
- **NESA Keywords:** `Calculate`, `Sketch`, `Solve`

Linear functions exhibit constant rate of change \(m\), with parallel lines sharing equal gradients, perpendicular lines satisfying \(m_1 m_2 = -1\), and direct variation passing through the origin.

### Key Concepts

#### Linear Equations & Gradient Geometry
- Gradient-Intercept Form: \(y = mx + c\) displays slope \(m = \frac{y_2 - y_1}{x_2 - x_1}\) and \(y\)-intercept \((0, c)\).
- Point-Gradient Formula: Given slope \(m\) and point \((x_1, y_1)\), form the line immediately via \(y - y_1 = m(x - x_1)\).
- Parallel & Perpendicular Lines: Parallel lines share \(m_1 = m_2\); non-vertical perpendicular lines satisfy \(m_1 m_2 = -1\).
- Direct Variation Model: Quantity \(y\) varies directly as \(x\) (\(y = kx\)) whenever ratios \(\frac{y}{x} = k\) remain constant.

### Key Examples, Laws & Formulas
- **[Formula] Linear Line & Perpendicularity Formulas:**
  $$
  \begin{aligned}
  m &= \frac{y_2 - y_1}{x_2 - x_1} \\
  y - y_1 &= m(x - x_1) \\
  ax + by + c &= 0 \\
  m_1 m_2 &= -1
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Perpendicular Line Through a Point:** Find the line perpendicular to \(2x + 3y - 6 = 0\) passing through \((4, -1)\).
  1. Rearrange into gradient-intercept form:
     \(y = -\frac{2}{3}x + 2 \implies m_1 = -\frac{2}{3}\)
  2. Find perpendicular gradient:
     \(m_2 = -\frac{1}{m_1} = \frac{3}{2}\)
  3. Apply point-gradient formula:
     $$
     \begin{aligned}
     y - (-1) &= \frac{3}{2}(x - 4) \\
     2y + 2 &= 3x - 12 \\
     3x - 2y - 14 &= 0
     \end{aligned}
     $$

### Cases & Evidence
- **Break-Even & Hooke’s Law Linear Modelling:** Fixed setup cost gives intercept \(c\) and unit cost or spring stiffness gives slope \(m\), where intersection of revenue and cost lines locates break-even.

### Non-Legal & Stakeholder Context
- **[Stakeholder] General Form Convention:** Writes general form \(ax + by + c = 0\) with integer coefficients and positive leading \(a > 0\).

### Key Tension
Students often misread the gradient of \(2x + 3y - 6 = 0\) as \(2\) instead of rearranging into \(y = -\frac{2}{3}x + 2\) first.

### NESA Framing (`Calculate`)
Use the point-gradient form \(y - y_1 = m(x - x_1)\) rather than plugging into \(y = mx + c\) to minimise fraction arithmetic slips.

## 3.2 Quadratic functions: vertex, axis of symmetry, and modelling {#ma-f1-quadratics-discriminant}

- **Learn to:** Sketch parabolas using axis of symmetry, vertex, and intercepts, and solve quadratic optimisation models.
- **NESA Keywords:** `Sketch`, `Calculate`, `Solve`

Every parabola \(y = ax^2 + bx + c\) is symmetric about \(x = -\frac{b}{2a}\), attaining its global minimum or maximum at the vertex before calculus is even required.

### Key Concepts

#### Parabola Geometry & Form Conversions
- Concavity Sign: Positive \(a > 0\) opens upward with a global minimum; negative \(a < 0\) opens downward with a maximum.
- Axis of Symmetry: Located midway between roots at \(x = -\frac{b}{2a}\) (or \(\frac{r_1 + r_2}{2}\) from factored form).
- Vertex Coordinates: Evaluate \(y\) at the axis of symmetry, or read \((h, k)\) directly from \(a(x-h)^2 + k\).
- Maximum/Minimum Modelling: Express constrained area or revenue as a quadratic in one variable and evaluate its vertex.

### Key Examples, Laws & Formulas
- **[Formula] Three Quadratic Forms:**
  $$
  \begin{aligned}
  \text{General:} &\quad y = ax^2 + bx + c \quad \left(\text{axis } x = -\frac{b}{2a}\right) \\
  \text{Vertex:} &\quad y = a(x-h)^2 + k \\
  \text{Intercept:} &\quad y = a(x-r_1)(x-r_2)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Vertex, Intercepts & Fencing Area:** Find the axis, vertex, and intercepts of \(y = 2x^2 - 12x + 10\).
  1. Axis of symmetry: \(x = -\frac{-12}{2(2)} = 3\)
  2. Vertex \(y\)-coordinate: \(y(3) = 2(9) - 36 + 10 = -8 \implies\) vertex \((3, -8)\)
  3. \(y\)-intercept: \((0, 10)\)
  4. \(x\)-intercepts: \(2(x - 1)(x - 5) = 0 \implies x = 1,\; x = 5\)

### Cases & Evidence
- **Symmetric Root-Finding via Vertex:** If a parabola has vertex \((3, -8)\) and passes through \((1, 0)\), symmetry immediately guarantees the second root lies at \((5, 0)\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Sketching Standards:** Require clearly labelled vertex coordinates and all axis intercepts on every parabola sketch.

### Key Tension
In area optimisation problems, students sometimes state the side length \(x\) at the vertex instead of substituting back to report the maximum area \(y\).

### NESA Framing (`Sketch`)
Check whether a parabola has \(x\)-intercepts before trying to factor; if \(a > 0\) and vertex \(k > 0\), it sits entirely above the \(x\)-axis.

## 3.3 The discriminant, definite quadratics, and quadratic inequalities {#ma-f1-discriminant-inequalities}

- **Learn to:** Use the discriminant to classify real roots, identify positive and negative definite quadratics, and solve quadratic inequalities.
- **NESA Keywords:** `Analyse`, `Solve`, `Prove`

The discriminant \(\Delta = b^2 - 4ac\) predicts root count and tangency, distinguishes always-positive or always-negative quadratics, and anchors sign analysis for quadratic inequalities.

### Key Concepts

#### Discriminant Cases & Definite Quadratics
- Two Distinct Real Roots: \(\Delta > 0\) means the parabola cuts the \(x\)-axis twice (rational roots when \(\Delta\) is a square).
- One Repeated Root (Tangent): \(\Delta = 0\) means the vertex sits directly on the \(x\)-axis or a line touches a curve tangentially.
- Positive Definite Quadratic: \(ax^2 + bx + c > 0\) for all real \(x\) if and only if \(a > 0\) and \(\Delta < 0\).
- Negative Definite Quadratic: \(ax^2 + bx + c < 0\) for all real \(x\) if and only if \(a < 0\) and \(\Delta < 0\).

#### Solving Quadratic Inequalities Graphically
- Parabola Sign Sketch: Rearrange to \(ax^2 + bx + c > 0\) (or \(< 0\)), find roots, and read intervals above or below the axis.
- Inequality Direction Check: \((x - \alpha)(x - \beta) < 0\) holds between roots (\(\alpha < x < \beta\)), whereas \(> 0\) holds outside.

### Comparison: Discriminant Classification for \(y = ax^2 + bx + c\)
| Discriminant Condition | Real Roots / Intersections | Graphical Meaning |
| --- | --- | --- |
| \(\Delta = b^2 - 4ac > 0\) | Two distinct real roots. | Cuts \(x\)-axis at two separate points. |
| \(\Delta = b^2 - 4ac = 0\) | One repeated real root (\(x = -\frac{b}{2a}\)). | Vertex touches \(x\)-axis tangentially. |
| \(\Delta = b^2 - 4ac < 0\) | No real roots. | Always positive (\(a>0\)) or always negative (\(a<0\)). |

### Key Examples, Laws & Formulas
- **[Formula] Discriminant & Definite Quadratic Conditions:**
  $$
  \begin{aligned}
  \Delta &= b^2 - 4ac \\
  \text{Positive definite} &\iff a > 0 \text{ and } \Delta < 0 \\
  \text{Negative definite} &\iff a < 0 \text{ and } \Delta < 0
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Tangency Parameter & Quadratic Inequality:** Find \(k\) so \(x^2 + kx + 9 = 0\) has one repeated root, and solve \(x^2 - x - 6 < 0\).
  1. Repeated root condition (\(\Delta = 0\)):
     $$
     \begin{aligned}
     \Delta &= k^2 - 4(1)(9) = 0 \\
     k^2 &= 36 \\
     k &= \pm 6
     \end{aligned}
     $$
  2. Solve quadratic inequality:
     Factorise: \((x - 3)(x + 2) < 0\)
     Since the parabola opens upward (\(a = 1 > 0\)), values sit below the axis between roots: \(-2 < x < 3\)

### Cases & Evidence
- **Line Tangent to a Parabola Condition:** Equating \(y = mx + c\) and \(y = ax^2 + bx + d\) forms a quadratic whose discriminant \(\Delta = 0\) locates the exact tangent parameter without calculus.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Inequalities Marking Standard:** Recommends sketching a quick parabola or sign table for every quadratic inequality to avoid sign errors.

### Key Tension
Never write \(x^2 - 5x + 6 > 0 \implies x > 2, x > 3\); splitting into two linear factors without sketching the parabola flips the lower interval.

### NESA Framing (`Analyse`)
When proving a quadratic is positive definite, you must explicitly verify BOTH \(a > 0\) and \(\Delta < 0\), checking \(\Delta < 0\) alone allows negative definite curves too.

## 3.4 Cubic functions and simultaneous linear/non-linear intersections {#ma-f1-cubic-simultaneous}

- **Learn to:** Sketch cubic functions in inflection and factored forms and solve simultaneous equations algebraically and graphically.
- **NESA Keywords:** `Sketch`, `Solve`, `Analyse`

Cubic curves transition oppositely as \(x \to \pm\infty\), exhibiting either a stationary point of inflection or up to three real roots, and intersect lines or quadratics where simultaneous equations hold.

### Key Concepts

#### Cubic Shapes & Multiplicity Behaviour
- End-Behaviour Rule: Positive leading coefficient \(a > 0\) rises from \(-\infty\) to \(+\infty\); negative \(a < 0\) falls from \(+\infty\) to \(-\infty\).
- Inflection Form: \(y = a(x - h)^3 + k\) shifts the basic cubic inflection from \((0,0)\) to \((h, k)\).
- Root Multiplicity: Simple factors \((x - r)\) cross the axis; squared factors \((x - r)^2\) bounce tangentially; cubed factors flatten through.
- Non-Linear Intersections: Substitute linear \(y = mx + c\) into a parabola, cubic, or circle to solve intersections accurately.

### Key Examples, Laws & Formulas
- **[Formula] Standard Cubic Forms:**
  $$
  \begin{aligned}
  \text{Inflection:} &\quad y = a(x - h)^3 + k \\
  \text{Factored:} &\quad y = a(x - r_1)(x - r_2)(x - r_3) \\
  \text{General:} &\quad y = ax^3 + bx^2 + cx + d
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Shifted Cubic & Line-Parabola Intersection:** Analyse \(y = -2(x - 1)^3 + 4\) and find the intersections of \(y = 2x + 1\) with \(y = x^2 - 2\).
  1. Shifted cubic features:
     Inflection point at \((1, 4)\), \(y\)-intercept at \(y(0) = -2(-1)^3 + 4 = 6\), and falls from left to right (\(a = -2 < 0\)).
  2. Equate line and parabola:
     $$
     \begin{aligned}
     x^2 - 2 &= 2x + 1 \\
     x^2 - 2x - 3 &= 0 \\
     (x - 3)(x + 1) &= 0 \implies x = 3 \text{ or } x = -1
     \end{aligned}
     $$
  3. Find matching \(y\)-coordinates: \((3, 7)\) and \((-1, -1)\)

### Cases & Evidence
- **Repeated Factor Tangency in Cubic Sketching:** In \(y = x(x - 2)^2\), the curve crosses at \(x = 0\), rises to a local maximum between \(0\) and \(2\), and kisses the \(x\)-axis from above at \(x = 2\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Simultaneous Solutions Standard:** Expects full ordered coordinate pairs \((x, y)\) for intersection questions, finding \(x\) alone loses the final mark.

### Key Tension
When solving \(x^3 = 4x\) simultaneously, dividing both sides by \(x\) illegally discards the valid intersection at \(x = 0\); always factor \(x(x^2 - 4) = 0\).

### NESA Framing (`Sketch`)
Check end behaviour from the sign of the highest-degree term first, then mark single crossings versus double-root bounces.

# 04. Further Functions and Relations (F1.4) {#f1-further}

## 4.1 Inverse variation and rectangular hyperbolas {#ma-f1-hyperbolas-inverse-variation}

- **Learn to:** Graph rectangular hyperbolas including translated forms, identify asymptotes, and solve inverse variation problems.
- **NESA Keywords:** `Sketch`, `Calculate`, `Identify`

Rectangular hyperbolas \(y = \frac{k}{x - h} + c\) model inverse proportionality, featuring perpendicular vertical and horizontal asymptotes that define their excluded domain and range values.

### Key Concepts

#### Hyperbola Asymptotes & Inverse Variation
- Inverse Variation Law: Quantity \(y\) varies inversely as \(x\) when \(y = \frac{k}{x}\) (equivalently \(xy = k\) constant).
- Asymptote Equations: Shifted hyperbola \(y = \frac{k}{x - h} + c\) has vertical asymptote \(x = h\) and horizontal asymptote \(y = c\).
- Quadrant Branches: Positive \(k > 0\) places branches in top-right and bottom-left of \((h, c)\); \(k < 0\) flips branches to top-left and bottom-right.
- Domain & Range Gaps: Domain excludes \(x = h\) and range excludes \(y = c\) because \(\frac{k}{x-h}\) can never vanish for \(k \neq 0\).

### Key Examples, Laws & Formulas
- **[Formula] Shifted Rectangular Hyperbola & Inverse Variation:**
  $$
  \begin{aligned}
  y &= \frac{k}{x - h} + c \\
  \text{Vertical asymptote:} &\quad x = h \\
  \text{Horizontal asymptote:} &\quad y = c \\
  \text{Inverse variation:} &\quad xy = k
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Shifted Hyperbola & Boyle’s Law:** Identify features of \(y = \frac{4}{x - 2} + 3\), and find \(P\) at \(V = 6\) if \(P \propto \frac{1}{V}\) with \(P = 120\) at \(V = 4\).
  1. Asymptotes of hyperbola: VA is \(x = 2\); HA is \(y = 3\)
  2. Intercepts & domain: \(y\)-intercept \(1\), \(x\)-intercept \(\frac{2}{3}\), domain \((-\infty, 2) \cup (2, \infty)\)
  3. Boyle’s Law inverse variation:
     $$
     \begin{aligned}
     k &= PV = 120 \times 4 = 480 \\
     P &= \frac{480}{6} = 80
     \end{aligned}
     $$

### Cases & Evidence
- **Rewriting Linear Rational Functions by Division:** Splitting \(y = \frac{2x + 5}{x + 1} = \frac{2(x+1) + 3}{x + 1} = 2 + \frac{3}{x+1}\) immediately exposes HA \(y = 2\) and VA \(x = -1\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Asymptote Sketching Convention:** Requires asymptotes drawn as dashed lines with equations labelled and branches approaching them smoothly without hooking away.

### Key Tension
Students often misread the vertical asymptote of \(y = \frac{3}{2x + 4} - 1\) as \(x = -4\) instead of setting the entire denominator \(2x + 4 = 0 \implies x = -2\).

### NESA Framing (`Sketch`)
Plot dashed asymptotes \(x = h\) and \(y = c\) first, then find both axis intercepts to anchor the two curved branches accurately.

## 4.2 Absolute value functions, equations, and inequalities {#ma-f1-absolute-value}

- **Learn to:** Define, sketch, and solve linear equations and inequalities involving absolute value with extraneous-solution checks.
- **NESA Keywords:** `Solve`, `Sketch`, `Explain`

Absolute value \(|u|\) measures non-negative distance from zero, forming V-shaped graphs and requiring case splitting with back-substitution checks when variables appear outside the bars.

### Key Concepts

#### Piecewise Definition & Equation Solving
- Piecewise Rule: \(|u| = u\) when \(u \ge 0\), and \(|u| = -u\) when \(u < 0\), always yielding \(|u| \ge 0\).
- Linear V-Graph: \(y = a|x - h| + k\) has a sharp corner vertex at \((h, k)\) and symmetric slopes \(\pm a\).
- Extraneous Root Check: When solving \(|ax + b| = cx + d\), any solution making the RHS negative must be rejected.
- Distance Inequalities: \(|u| < c\) (for \(c > 0\)) means \(-c < u < c\), whereas \(|u| > c\) means \(u < -c\) or \(u > c\).

### Comparison: Solving Absolute Value Equations and Inequalities (for c > 0)
| Statement | Equivalent Condition | Graphical Interpretation |
| --- | --- | --- |
| \(\|u\| = c\) | \(u = c\) or \(u = -c\). | Points at exact distance \(c\) from zero. |
| \(\|u\| \le c\) | \(-c \le u \le c\). | Single closed interval inside distance \(c\). |
| \(\|u\| > c\) | \(u < -c\) or \(u > c\). | Two outer rays beyond distance \(c\). |

### Key Examples, Laws & Formulas
- **[Formula] Piecewise Absolute Value Definition:**
  $$
  \begin{aligned}
  |u| &= \begin{cases} u & \text{if } u \ge 0 \\ -u & \text{if } u < 0 \end{cases} \\
  \sqrt{u^2} &= |u|
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Rejecting Extraneous Roots:** Solve \(|x - 2| = 3x - 4\).
  1. Non-negativity constraint on RHS: \(3x - 4 \ge 0 \implies x \ge \frac{4}{3}\)
  2. Positive branch:
     \(x - 2 = 3x - 4 \implies 2x = 2 \implies x = 1\) (reject since \(1 < \frac{4}{3}\))
  3. Negative branch:
     \(-(x - 2) = 3x - 4 \implies 4x = 6 \implies x = \frac{3}{2}\)
  4. Verify: \(\left|\frac{3}{2} - 2\right| = 0.5 = 3\left(\frac{3}{2}\right) - 4 \implies x = \frac{3}{2}\) only

### Cases & Evidence
- **Graphing as Verification of Case Splitting:** Sketching \(y = |x - 2|\) and \(y = 3x - 4\) immediately reveals only one intersection at \(x = 1.5\), confirming visually why \(x = 1\) fails.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Absolute Value Marking Criteria:** Penalises solutions to \(|ax+b| = cx+d\) that retain invalid roots where the linear RHS is negative.

### Key Tension
Squaring both sides or blindly taking \(\pm\) on \(|x - 2| = 3x - 4\) generates false solutions like \(x = 1\) unless tested back in the original equation.

### NESA Framing (`Solve`)
Always verify candidate roots in the original absolute value equation, or state the non-negativity constraint \(\text{RHS} \ge 0\) upfront.

## 4.3 Circles and semicircles: completing the square, domain, and range {#ma-f1-circles-semicircles}

- **Learn to:** Find centres and radii of circles by completing the square, and identify domain, range, and equations of semicircles.
- **NESA Keywords:** `Sketch`, `Calculate`, `Identify`

Circles \((x - h)^2 + (y - k)^2 = r^2\) are many-to-many relations whose upper and lower branches \(y = k \pm \sqrt{r^2 - (x-h)^2}\) form valid semicircle functions.

### Key Concepts

#### Circle Equations & Semicircle Branches
- Standard Centre-Radius Form: \((x - h)^2 + (y - k)^2 = r^2\) defines a circle with centre \((h, k)\) and radius \(r\).
- Double Completing Square: Group \(x\) and \(y\) terms separately and add both half-coefficient squares to the RHS to find \((h, k)\) and \(r\).
- Upper & Lower Semicircles: Solving for \(y\) gives upper function \(y = \sqrt{r^2 - x^2}\) (range \([0, r]\)) and lower \(y = -\sqrt{r^2 - x^2}\) (range \([-r, 0]\)).
- Left & Right Semicircles: Relations \(x = \pm\sqrt{r^2 - y^2}\) sit on the right or left half-plane and fail the vertical line test.

### Comparison: Origin-Centred Semicircle Equations and Properties (Radius r)
| Equation | Half-Circle Orientation | Domain & Range |
| --- | --- | --- |
| \(y = \sqrt{r^2 - x^2}\) | Upper semicircle (function). | Domain \([-r, r]\); Range \([0, r]\). |
| \(y = -\sqrt{r^2 - x^2}\) | Lower semicircle (function). | Domain \([-r, r]\); Range \([-r, 0]\). |
| \(x = \sqrt{r^2 - y^2}\) | Right semicircle (relation, not function). | Domain \([0, r]\); Range \([-r, r]\). |

### Key Examples, Laws & Formulas
- **[Formula] Circle & Semicircle Equations:**
  $$
  \begin{aligned}
  (x - h)^2 + (y - k)^2 &= r^2 \\
  y &= k \pm \sqrt{r^2 - (x - h)^2}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Completing the Square on a Circle & Lower Semicircle:** Find centre and radius of \(x^2 - 6x + y^2 + 4y = 12\), and state domain/range of \(y = -\sqrt{16 - x^2}\).
  1. Complete the square for \(x\) and \(y\):
     $$
     \begin{aligned}
     (x^2 - 6x + 9) + (y^2 + 4y + 4) &= 12 + 9 + 4 \\
     (x - 3)^2 + (y + 2)^2 &= 25
     \end{aligned}
     $$
  2. Read circle parameters: Centre \((3, -2)\) and radius \(r = 5\)
  3. Lower semicircle \(y = -\sqrt{16 - x^2}\): Domain \([-4, 4]\) and range \([-4, 0]\)

### Cases & Evidence
- **Geometric Area via Semicircle Recognition:** Recognising \(y = \sqrt{25 - x^2}\) as the upper semicircle of radius \(5\) lets Year 12 students compute \(\int_{-5}^{5}\sqrt{25 - x^2}\,dx = \frac{25\pi}{2}\) instantly by geometry.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Circle Sketching Criteria:** Require equal axis scales visually and labelled centre coordinates plus extreme boundary points \((h \pm r, k)\) and \((h, k \pm r)\).

### Key Tension
Writing \(y = \sqrt{16 - x^2}\) represents only the upper half where \(y \ge 0\); the full circle requires both \(+\) and \(-\) branches.

### NESA Framing (`Sketch`)
Check whether the RHS of \((x-h)^2 + (y-k)^2 = C\) is strictly positive (circle), zero (single point), or negative (empty graph) after completing the square.
