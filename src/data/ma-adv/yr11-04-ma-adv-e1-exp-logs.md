---
coursePart: "Year 11 · Exponentials & Logarithms (MA-E1)"
weighting: "Year 11 Core Topic (~15% of Preliminary course)"
principalFocus: "Students define logarithms as inverses of exponential functions, master logarithm laws and base conversion, introduce Euler's number e via natural growth gradients, differentiate exponential functions, and model growth, decay, and logarithmic measurement scales."
themesAndChallenges:
  - "Convert fluently between exponential and logarithmic forms and identify domain, range, and asymptote transformations"
  - "Apply product, quotient, power, and identity logarithm laws to condense, expand, and solve equations cleanly"
  - "Use the change-of-base formula and quadratic substitutions while rejecting extraneous negative-argument roots"
  - "Understand Euler's number e as the unique exponential base whose tangent gradient at (0, 1) equals 1"
  - "Differentiate e^x, e^{f(x)}, and a^{f(x)} and solve continuous growth, half-life decay, and decibel/Richter/pH scale problems"
groups:
  - id: "e1-logs-laws"
    index: "01"
    title: "Logarithms and Log Laws (E1.1–E1.2)"
  - id: "e1-natural-exp-apps"
    index: "02"
    title: "Euler's Number e, Natural Logs & Applications (E1.3–E1.4)"
---

# 01. Logarithms and Log Laws (E1.1–E1.2) {#e1-logs-laws}

## 1.1 Definition of logarithms, index equivalence, and graphs {#ma-e1-log-definition-graphs}

- **Learn to:** Convert between index and logarithmic statements, evaluate exact logarithms, and sketch transformed exponential and logarithmic curves showing asymptotes and intercepts.
- **NESA Keywords:** `Calculate`, `Sketch`

A logarithm answers "what exponent on base \(a\) produces \(y\)?", making \(y = \log_a x\) the exact inverse reflection of \(y = a^x\) across the line \(y = x\).

### Key Concepts

#### Exponential–Logarithmic Equivalence & Domains
- Equivalence Definition: For \(a > 0\) with \(a \neq 1\), \(y = a^x \iff x = \log_a y\) defines the logarithm to base \(a\).
- Strict Domain & Range: For \(y = \log_a x\), inputs must be strictly positive (\(x > 0\)), range is \(\mathbb{R}\), and the \(y\)-axis (\(x = 0\)) is a vertical asymptote.
- Inverse Symmetry: Reflecting \(y = a^x\) (asymptote \(y = 0\), \(y\)-intercept \((0, 1)\)) in \(y = x\) produces \(y = \log_a x\) (asymptote \(x = 0\), \(x\)-intercept \((1, 0)\)).
- Growth vs Decay Base: When \(a > 1\) both \(a^x\) and \(\log_a x\) increase; when \(0 < a < 1\) both decrease monotonically.

### Comparison: Exponential Function y = a^x vs Logarithmic Function y = log_a x (a > 1)
| Feature | Exponential \(y = a^x\) | Logarithmic \(y = \log_a x\) |
| --- | --- | --- |
| Domain & Range | Domain \((-\infty, \infty)\); Range \((0, \infty)\) | Domain \((0, \infty)\); Range \((-\infty, \infty)\) |
| Key Fixed Point | \(y\)-intercept at \((0, 1)\) and passes through \((1, a)\) | \(x\)-intercept at \((1, 0)\) and passes through \((a, 1)\) |
| Asymptote Equation | Horizontal asymptote \(y = 0\) (shifted by \(+c\)) | Vertical asymptote \(x = 0\) (shifted by \(x - h = 0\)) |

### Key Examples, Laws & Formulas
- **[Formula] Index–Logarithm Equivalence:**
  $$y = a^x \iff x = \log_a y \quad (a > 0, \; a \neq 1, \; y > 0)$$
- **[Worked Example] Worked Example: Evaluating Exact Logs and Locating a Shifted Asymptote:** Evaluate \(\log_2 32\), \(\log_9 3\), and \(\log_3\left(\frac{1}{27}\right)\), and find the domain, asymptote, and intercepts of \(y = \log_2(6 - 2x)\).
  1. Exact logarithm evaluations:
     \(\log_2 32 = 5 \quad (2^5 = 32)\)
     \(\log_9 3 = \frac{1}{2} \quad (9^{1/2} = 3)\)
     \(\log_3\left(\frac{1}{27}\right) = -3 \quad (3^{-3} = \frac{1}{27})\)
  2. Domain & asymptote of \(y = \log_2(6 - 2x)\):
     Require \(6 - 2x > 0 \implies x < 3\)
     Vertical asymptote: \(x = 3\)
  3. Intercepts:
     \(x\)-intercept (\(y = 0\)): \(6 - 2x = 1 \implies x = \frac{5}{2}\)
     \(y\)-intercept (\(x = 0\)): \((0, \log_2 6)\)

### Cases & Evidence
- **Undefined Logarithms:** Expressions such as \(\log_2 0\) or \(\log_{10}(-4)\) have no real values because \(a^x > 0\) for every real \(x\); likewise base \(a = 1\) is excluded since \(1^x = 1\) is constant and non-invertible.

### Non-Legal & Stakeholder Context
- **[Framework] Calculator Base Conventions:** Scientific calculators label base-\(10\) common logarithms as \(\log\) and base-\(e\) natural logarithms as \(\ln\); arbitrary bases require algebraic conversion or a dedicated base key.

### Key Tension
Students often draw \(y = \log_a x\) touching the vertical asymptote, place the asymptote of \(y = \log_a(x - b) + c\) at \(y = c\) instead of \(x = b\), or accept negative arguments inside logarithms.

### NESA Framing (`Sketch`)
Draw a dashed line for every shifted vertical or horizontal asymptote, label exact intercept coordinates, and include one secondary reference point to anchor scale.

## 1.2 Laws of logarithms and simplifying logarithmic expressions {#ma-e1-log-laws}

- **Learn to:** Derive and apply the product, quotient, power, and identity laws of logarithms to expand, condense, and simplify logarithmic expressions.
- **NESA Keywords:** `Calculate`, `Simplify`

Because logarithms represent exponents, the three index laws translate directly into turning multiplication into addition, division into subtraction, and powers into front multipliers.

### Key Concepts

#### The Three Core Laws & Inverse Identities
- Product Law: For positive \(x, y\), \(\log_a(xy) = \log_a x + \log_a y\) mirrors multiplying powers of the same base.
- Quotient Law: \(\log_a\left(\frac{x}{y}\right) = \log_a x - \log_a y\) mirrors subtracting indices during division.
- Power Law: \(\log_a(x^k) = k\log_a x\) brings exponents (including fractional roots and negative reciprocals) outside as coefficients.
- Identity & Cancellation Rules: Always simplify \(\log_a 1 = 0\), \(\log_a a = 1\), \(\log_a(a^x) = x\), and \(a^{\log_a x} = x\) (\(x > 0\)).

### Comparison: Valid Logarithm Laws vs Common Algebraic Traps
| Expression | Correct Log Transformation | Common Trap to Avoid |
| --- | --- | --- |
| \(\log_a(xy)\) | \(\log_a x + \log_a y\) | Do not write \(\log_a x \cdot \log_a y\) |
| \(\log_a(x + y)\) | Cannot be split algebraically | Never expand as \(\log_a x + \log_a y\) |
| \(\frac{\log_a x}{\log_a y}\) | Quotient of two logs (leave or change base to \(\log_y x\)) | Not equal to \(\log_a(x - y)\) or \(\log_a\left(\frac{x}{y}\right)\) |

### Key Examples, Laws & Formulas
- **[Formula] Core Logarithm Laws (Base a > 0, a ≠ 1):**
  $$
  \begin{aligned}
  \log_a(xy) &= \log_a x + \log_a y \\
  \log_a\left(\frac{x}{y}\right) &= \log_a x - \log_a y \\
  \log_a(x^k) &= k\log_a x
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Condensing a Multi-Term Expression Into a Single Logarithm:** Simplify \(2\log_a 3 + \frac{1}{2}\log_a 16 - \log_a 6\) to a single logarithm.
  $$
  \begin{aligned}
  2\log_a 3 + \frac{1}{2}\log_a 16 - \log_a 6 &= \log_a(3^2) + \log_a(16^{1/2}) - \log_a 6 \\
  &= \log_a 9 + \log_a 4 - \log_a 6 \\
  &= \log_a\left(\frac{9 \times 4}{6}\right) \\
  &= \log_a\left(\frac{36}{6}\right) \\
  &= \log_a 6
  \end{aligned}
  $$

### Cases & Evidence
- **Domain Side-Effects of the Power Law:** When condensing \(2\log_a x\) into \(\log_a(x^2)\) while solving equations, remember that the original expression requires \(x > 0\), even though \(x^2 > 0\) permits negative \(x\).

### Non-Legal & Stakeholder Context
- **[Framework] Express-In-Terms-Of Problems:** Standard HSC algebra items assign variables such as \(p = \log_{10} 2\) and \(q = \log_{10} 3\), expecting prime factorisation and the identity \(\log_{10} 5 = \log_{10}\left(\frac{10}{2}\right) = 1 - p\).

### Key Tension
Students routinely invent non-existent distributive laws such as \(\log_a(x + y) = \log_a x + \log_a y\) or confuse \((\log_a x)^2\) with \(\log_a(x^2) = 2\log_a x\).

### NESA Framing (`Simplify`)
Move numerical coefficients inside using the power law *before* combining logarithms via addition or subtraction, and verify all logs share an identical base first.

## 1.3 Change-of-base formula and solving exponential/logarithmic equations {#ma-e1-change-of-base-equations}

- **Learn to:** Derive and use the change-of-base formula and solve exponential and logarithmic equations, including hidden-quadratic forms, while checking domain validity.
- **NESA Keywords:** `Calculate`, `Solve`

Changing bases converts any logarithm into base \(10\) or base \(e\) for exact simplification or calculator evaluation, while taking logs of both sides unlocks unknowns trapped inside exponents.

### Key Concepts

#### Change of Base & Equation-Solving Pathways
- Change-of-Base Formula: Converting base \(a\) into any convenient base \(b\) gives \(\log_a x = \frac{\log_b x}{\log_b a}\), with special reciprocal \(\log_a b = \frac{1}{\log_b a}\).
- Matching Bases vs Taking Logs: Use \(a^{f(x)} = a^{g(x)} \implies f(x) = g(x)\) when bases match; otherwise take \(\ln\) or \(\log_{10}\) of both sides.
- Hidden-Quadratic Exponentials: Equations of the form \(A(a^{2x}) + B(a^x) + C = 0\) factor cleanly via substitution \(u = a^x > 0\).
- Extraneous Root Rejection: After condensing \(\log_a f(x) + \log_a g(x) = k\) into a polynomial, discard every candidate solution that makes any original log argument \(\le 0\).

### Comparison: Strategy Guide for Exponential & Logarithmic Equations
| Equation Type | Example | Winning Strategy |
| --- | --- | --- |
| Matching powers | \(4^{x+1} = 8^{2x-3}\) | Rewrite in base \(2\): \(2^{2x+2} = 2^{6x-9}\), equate indices |
| Different bases | \(5^x = 12\) | Take logs: \(x\ln 5 = \ln 12 \implies x = \frac{\ln 12}{\ln 5}\) |
| Quadratic in \(a^x\) | \(2^{2x+1} - 9(2^x) + 4 = 0\) | Rewrite \(2(2^x)^2 - 9(2^x) + 4 = 0\), set \(u = 2^x > 0\) |
| Combined logs | \(\log_2(x + 2) + \log_2(x - 1) = 2\) | Condense to \(\log_2[(x+2)(x-1)] = 2\), convert to \(2^2\), reject \(x \le 1\) |

### Key Examples, Laws & Formulas
- **[Formula] Change-of-Base Identity:**
  $$
  \begin{aligned}
  \log_a x &= \frac{\log_b x}{\log_b a} = \frac{\ln x}{\ln a} \\
  \log_a b &= \frac{1}{\log_b a}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Rejecting an Extraneous Root in a Log Equation:** Solve \(\log_2(x + 2) + \log_2(x - 1) = 2\).
  1. Condense left side and convert to index form:
     $$
     \begin{aligned}
     \log_2[(x + 2)(x - 1)] &= 2 \\
     (x + 2)(x - 1) &= 2^2 = 4 \\
     x^2 + x - 6 &= 0 \\
     (x + 3)(x - 2) &= 0
     \end{aligned}
     $$
  2. Candidate roots: \(x = -3\) or \(x = 2\)
  3. Domain validity check: Require \(x + 2 > 0\) and \(x - 1 > 0\), so \(x > 1\)
  4. Reject \(x = -3\): Unique valid solution is \(x = 2\)

### Cases & Evidence
- **Hidden Quadratics With Negative Constants:** In \(u = a^x\), only strictly positive roots \(u > 0\) produce real solutions \(x = \log_a u\); any root \(u \le 0\) yields no real \(x\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Reference Sheet & Precision:** Does not list change-of-base explicitly, students must recall \(\log_a x = \frac{\ln x}{\ln a}\), and expects exact log forms before decimal rounding.

### Key Tension
Students frequently cancel \(\log\) across non-single-log equations, forget the strict positivity check on original log inputs, or write \(2^{2x+1} = 2 \cdot 2^{2x}\) incorrectly as \(2^{2x} + 2\).

### NESA Framing (`Solve`)
State domain restrictions immediately when solving logarithmic equations, and show the explicit substitution \(u = a^x > 0\) whenever solving exponential quadratics.

# 02. Euler's Number e, Natural Logs & Applications (E1.3–E1.4) {#e1-natural-exp-apps}

## 2.1 Euler's number e, y = e^x, y = ln x, and transformations {#ma-e1-euler-number-graphs}

- **Learn to:** Explain the calculus significance of Euler's number \(e \approx 2.71828\), work fluently with natural logarithms \(\ln x = \log_e x\), and sketch transformed \(e^x\) and \(\ln x\) graphs.
- **NESA Keywords:** `Explain`, `Sketch`

Euler's number \(e\) is the unique exponential base whose curve \(y = e^x\) crosses the \(y\)-axis with exact gradient \(1\), creating the self-differentiating cornerstone of calculus.

### Key Concepts

#### Defining e & Natural Curve Transformations
- Defining Limit & Gradient: \(e = \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n \approx 2.71828\) is the unique base for which the tangent gradient to \(y = a^x\) at \((0, 1)\) equals \(1\).
- Natural Logarithm Inverse: \(\ln x = \log_e x\) mirrors \(y = e^x\) across \(y = x\), satisfying \(\ln 1 = 0\), \(\ln e = 1\), \(e^{\ln x} = x\) (\(x > 0\)), and \(\ln(e^x) = x\).
- Exponential Shifts & Reflections: Graph \(y = A e^{k(x - h)} + c\) has horizontal asymptote \(y = c\); negative \(A\) reflects across the \(x\)-axis while negative \(k\) reflects across the \(y\)-axis.
- Logarithmic Shifts & Reflections: Graph \(y = A \ln(k(x - h)) + c\) has vertical asymptote \(x = h\) and exists strictly on the side where \(k(x - h) > 0\).

### Comparison: Properties of y = e^x vs y = ln x and Their Reflections
| Curve Equation | Domain & Range | Asymptote & Intercept | Orientation & Gradient Behaviour |
| --- | --- | --- | --- |
| \(y = e^x\) | Domain \(\mathbb{R}\), Range \((0, \infty)\) | Asymptote \(y = 0\); \(y\)-int \((0, 1)\) | Increasing everywhere; gradient \(1\) at \((0, 1)\) |
| \(y = e^{-x}\) | Domain \(\mathbb{R}\), Range \((0, \infty)\) | Asymptote \(y = 0\); \(y\)-int \((0, 1)\) | Decreasing everywhere; gradient \(-1\) at \((0, 1)\) |
| \(y = \ln x\) | Domain \((0, \infty)\), Range \(\mathbb{R}\) | Asymptote \(x = 0\); \(x\)-int \((1, 0)\) | Increasing; gradient \(1\) at \((1, 0)\) |

### Key Examples, Laws & Formulas
- **[Formula] Natural Exponential & Logarithm Identities:**
  $$
  \begin{aligned}
  e &= \lim_{n \to \infty}\left(1 + \frac{1}{n}\right)^n \approx 2.71828 \\
  \ln(e^x) &= x \\
  e^{\ln x} &= x \quad (x > 0)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Transforming and Sketching y = 2 - e^{-x}:** Describe the transformations, asymptote, and intercepts of \(y = 2 - e^{-x}\).
  1. Transformation sequence from \(y = e^x\):
     Reflect in \(y\)-axis (\(e^{-x}\)) \(\to\) reflect in \(x\)-axis (\(-e^{-x}\)) \(\to\) translate \(2\) units up (\(2 - e^{-x}\)).
  2. Horizontal asymptote: As \(x \to \infty\), \(e^{-x} \to 0^+\), so \(y \to 2\) from below (asymptote \(y = 2\)).
  3. Intercepts:
     \(y\)-intercept: \((0, 1)\)
     \(x\)-intercept (\(y = 0\)): \(e^{-x} = 2 \implies x = -\ln 2\), giving \((-\ln 2, 0)\)

### Cases & Evidence
- **Gradient Between Base 2 and Base 3:** Computing secant slopes at \(x = 0\) shows \(y = 2^x\) has gradient \(\ln 2 \approx 0.693 < 1\) while \(y = 3^x\) has gradient \(\ln 3 \approx 1.099 > 1\), placing \(e \approx 2.718\) uniquely where the slope hits \(1\).

### Non-Legal & Stakeholder Context
- **[Framework] Standard Exact Form vs Decimal Approximation:** HSC solutions require keeping \(e\) and \(\ln(\dots)\) exact in algebraic expressions unless a question explicitly specifies decimal places.

### Key Tension
Students often treat \(e\) as a variable instead of an irrational constant around \(2.718\), or confuse the vertical asymptote of \(\ln(x + 3)\) (at \(x = -3\)) with the horizontal asymptote of \(e^x - 3\) (at \(y = -3\)).

### NESA Framing (`Sketch`)
Always solve for both intercepts in exact \(e\) or \(\ln\) notation before plotting, and double-check end behaviour as \(x \to \pm\infty\) to identify which side of the asymptote the curve occupies.

## 2.2 Derivatives of exponential functions e^x, e^{f(x)}, and a^x {#ma-e1-derivatives-e-ax}

- **Learn to:** Differentiate \(e^x\), composite exponentials \(e^{f(x)}\), and general-base exponentials \(a^{f(x)}\), combining them with product, quotient, and tangent problems.
- **NESA Keywords:** `Calculate`, `Show`

Because \(y = e^x\) equals its own gradient at every point, differentiating any exponential multiplies the original exponential term by the derivative of its exponent (and by \(\ln a\) when the base is \(a \neq e\)).

### Key Concepts

#### Self-Derivative, Chain Extension & General Base a
- Fundamental Derivative: \(\frac{d}{dx}(e^x) = e^x\) is the unique non-zero function unchanged by differentiation.
- Composite Chain Rule: \(\frac{d}{dx}\left(e^{f(x)}\right) = f'(x)e^{f(x)}\) multiplies the unchanged exponential by the exponent's derivative.
- General Base \(a > 0\): Rewriting \(a^{f(x)} = e^{f(x)\ln a}\) yields \(\frac{d}{dx}\left(a^{f(x)}\right) = f'(x)\,a^{f(x)}\ln a\).
- Factoring Shared Exponentials: When applying product or quotient rules to \(e^{g(x)}\), factor out \(e^{g(x)} > 0\) cleanly since it can never equal zero.

### Comparison: Exponential Differentiation Rules
| Function | Derivative Formula | Key Feature to Check |
| --- | --- | --- |
| \(y = e^x\) | \(\frac{dy}{dx} = e^x\) | Never apply power rule \(x e^{x-1}\) |
| \(y = e^{f(x)}\) | \(\frac{dy}{dx} = f'(x)e^{f(x)}\) | Exponent \(f(x)\) stays completely unchanged |
| \(y = a^{f(x)}\) | \(\frac{dy}{dx} = f'(x)a^{f(x)}\ln a\) | Include factor \(\ln a\) whenever base \(a \neq e\) |

### Key Examples, Laws & Formulas
- **[Formula] Exponential Differentiation Formulas:**
  $$
  \begin{aligned}
  \frac{d}{dx}(e^x) &= e^x \\
  \frac{d}{dx}\left(e^{f(x)}\right) &= f'(x)e^{f(x)} \\
  \frac{d}{dx}\left(a^{f(x)}\right) &= f'(x)a^{f(x)}\ln a
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Quotient Rule With e^{2x} and General-Base Derivative:** Differentiate (a) \(y = \frac{e^{2x}}{x^2 + 1}\) and (b) \(y = 5^{3x - 1}\).
  1. Part (a) Quotient rule (\(u = e^{2x} \implies u' = 2e^{2x}\); \(v = x^2 + 1 \implies v' = 2x\)):
     $$
     \begin{aligned}
     \frac{dy}{dx} &= \frac{2e^{2x}(x^2 + 1) - e^{2x}(2x)}{(x^2 + 1)^2} \\
     &= \frac{2e^{2x}(x^2 - x + 1)}{(x^2 + 1)^2}
     \end{aligned}
     $$
  2. Part (b) General-base exponential rule:
     $$
     \begin{aligned}
     \frac{dy}{dx} &= \frac{d}{dx}(3x - 1) \cdot 5^{3x - 1}\ln 5 \\
     &= 3(\ln 5)\,5^{3x - 1}
     \end{aligned}
     $$

### Cases & Evidence
- **Solving Exponential Stationary Equations:** Because \(e^{f(x)} > 0\) for every real \(x\), setting \(e^{f(x)} \cdot p(x) = 0\) reduces directly to \(p(x) = 0\) after explicitly stating \(e^{f(x)} \neq 0\).

### Non-Legal & Stakeholder Context
- **[Framework] NESA Stage 6 Formula Sheet Coverage:** Provides \(\frac{d}{dx}(e^x) = e^x\) and \(\frac{d}{dx}(e^{f(x)}) = f'(x)e^{f(x)}\) (and \(a^x\) in later Year 12 reference contexts); students must apply product/quotient factoring accurately.

### Key Tension
Students often apply the power rule to write \(\frac{d}{dx}(e^x) = x e^{x-1}\), lower the exponent in \(e^{3x}\), or forget the \(\ln a\) multiplier when differentiating \(2^x\) or \(10^x\).

### NESA Framing (`Calculate`)
Factor out common exponential terms immediately after applying product or quotient rules, and verify that every exponential factor retains its original exponent untouched.

## 2.3 Exponential growth/decay models and logarithmic scales {#ma-e1-growth-decay-scales}

- **Learn to:** Model continuous growth and decay using \(Q(t) = Q_0 e^{kt}\), find rate constants from doubling or half-life data, and calculate values on Richter, decibel, and pH logarithmic scales.
- **NESA Keywords:** `Calculate`, `Solve`

Because the derivative of \(Q(t) = Q_0 e^{kt}\) is \(kQ(t)\), quantities whose rate of change is proportional to their current size evolve exponentially, while base-\(10\) logarithmic scales compress huge physical ranges into manageable numbers.

### Key Concepts

#### Continuous Growth/Decay & Logarithmic Scales
- Continuous Model: \(Q(t) = Q_0 e^{kt}\) gives initial quantity \(Q(0) = Q_0\), growth when \(k > 0\), decay when \(k < 0\), and horizontal asymptote \(0\).
- Rate Law Identity: Differentiating yields \(\frac{dQ}{dt} = k Q_0 e^{kt} = kQ\), proving instantaneous rate is directly proportional to current quantity.
- Doubling Time & Half-Life: Solving \(2Q_0 = Q_0 e^{kT}\) gives \(T_{\text{double}} = \frac{\ln 2}{k}\), while half-life gives \(T_{1/2} = \frac{\ln(1/2)}{k} = -\frac{\ln 2}{k}\).
- Base-10 Physical Scales: Richter magnitude, decibels, and pH map multiplicative \(10\)-fold changes in intensity or ion concentration onto linear \(+1\) or \(+10\) steps.

### Comparison: Three Standard HSC Base-10 Logarithmic Scales
| Measurement Scale | Defining Formula | Unit Change Interpretation |
| --- | --- | --- |
| Earthquake Magnitude (Richter) | \(M = \log_{10}\left(\frac{I}{I_0}\right)\) | Each \(+1\) increase in \(M\) means \(10\times\) greater seismic wave amplitude |
| Sound Loudness (Decibels) | \(L = 10\log_{10}\left(\frac{I}{I_0}\right)\text{ dB}\) | Each \(+10\text{ dB}\) increase means \(10\times\) greater sound intensity \(I\) |
| Acidity (pH Scale) | \(\text{pH} = -\log_{10}[\text{H}^+]\) | Each \(-1\) decrease in pH means \(10\times\) higher \([\text{H}^+]\) concentration |

### Key Examples, Laws & Formulas
- **[Formula] Growth/Decay Law & Rate Equation:**
  $$
  \begin{aligned}
  Q(t) &= Q_0 e^{kt} \\
  \frac{dQ}{dt} &= kQ \\
  k &= \frac{\ln(Q_1 / Q_0)}{t_1}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Radioactive Half-Life and Instantaneous Decay Rate:** A radioactive isotope decays as \(M(t) = 200e^{-kt}\) and drops to \(50\text{ g}\) after \(12\text{ hours}\). Find exact \(k\) and the decay rate at \(t = 12\text{ hours}\).
  1. Solve for decay constant \(k\):
     $$
     \begin{aligned}
     50 &= 200e^{-12k} \\
     e^{-12k} &= \frac{1}{4} \\
     -12k &= \ln\left(\frac{1}{4}\right) = -2\ln 2 \\
     k &= \frac{\ln 2}{6}\text{ h}^{-1}
     \end{aligned}
     $$
  2. Instantaneous rate at \(t = 12\) via \(M'(t) = -kM(t)\):
     $$
     \begin{aligned}
     M'(12) &= -\frac{\ln 2}{6}(50) \\
     &= -\frac{25\ln 2}{3}\text{ g h}^{-1}
     \end{aligned}
     $$
  3. Interpretation: Mass is decreasing at \(\frac{25\ln 2}{3}\text{ g h}^{-1}\).

### Cases & Evidence
- **Exact Storage of Growth Constant k:** Rounding \(k\) to \(2\) decimal places early inside \(e^{kt}\) magnifies errors exponentially over large \(t\); store exact \(k = \frac{\ln(\dots)}{t_1}\) in calculator memory until the final step.

### Non-Legal & Stakeholder Context
- **[Framework] Distinguishing "Rate of Decay" Wording:** If \(M'(12) = -5.78\text{ g h}^{-1}\), state the *rate of change* is \(-5.78\text{ g h}^{-1}\) and the *rate of decay* is \(5.78\text{ g h}^{-1}\) (positive magnitude).

### Key Tension
Students frequently round \(k\) prematurely, forget the factor of \(10\) in decibels versus \(1\) in Richter/pH scales, or compute \(M(t)\) instead of differentiating for the instantaneous rate \(\frac{dM}{dt}\).

### NESA Framing (`Calculate`)
Use exact logarithms for \(k\) throughout intermediate algebra, use \(\frac{dQ}{dt} = kQ\) to skip redundant chain differentiation when asked for instantaneous rates, and compare ratios \(\frac{I_2}{I_1} = 10^{\Delta M}\) directly on log scales.
