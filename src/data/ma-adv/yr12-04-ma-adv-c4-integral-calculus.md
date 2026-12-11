---
coursePart: "Year 12 · Integral Calculus (MA-C4)"
weighting: "Year 12 Core Topic (~15% of HSC course)"
principalFocus: "Students reverse differentiation to construct anti-derivatives of polynomial, exponential, reciprocal, and trigonometric functions, link Riemann sums and the Fundamental Theorem of Calculus to definite integrals, calculate signed and geometric areas, and approximate integrals using the trapezoidal rule."
themesAndChallenges:
  - "Find primitives cleanly across powers, linear composites, exponentials, reciprocals (ln|x|), and trigonometric functions"
  - "Use initial conditions or reverse-chain-rule differentiation hints to evaluate indefinite integrals and motion constants"
  - "Apply the Fundamental Theorem of Calculus and symmetry properties to evaluate exact definite integrals"
  - "Distinguish net signed integrals from positive total bounded areas by splitting at intercepts or integrating along the y-axis"
  - "Apply the trapezoidal rule accurately and classify overestimates versus underestimates using second-derivative concavity"
groups:
  - id: "c4-antidifferentiation"
    index: "01"
    title: "The Anti-Derivative & Indefinite Integrals (C4.1)"
  - id: "c4-definite-areas"
    index: "02"
    title: "Definite Integrals, Areas & Trapezoidal Rule (C4.2)"
---

# 01. The Anti-Derivative & Indefinite Integrals (C4.1) {#c4-antidifferentiation}

## 1.1 The anti-derivative (primitive) and power-rule integration {#ma-c4-primitive-power-linear}

- **Learn to:** Find primitives of power functions and linear composites \((ax + b)^n\), determine arbitrary constants from boundary conditions, and recover displacement or velocity from rates.
- **NESA Keywords:** `Calculate`, `Solve`

Integration reverses differentiation: raising each power by one and dividing by the new index recovers the family of primitives \(F(x) + C\), which a single known coordinate pins down uniquely.

### Key Concepts

#### Primitives, Linearity & Boundary Conditions
- Family of Primitives: If \(F'(x) = f(x)\), then \(\int f(x)\,dx = F(x) + C\) captures every vertical shift sharing the exact same gradient function.
- Power Rule of Integration: For any rational \(n \neq -1\), \(\int x^n\,dx = \frac{x^{n+1}}{n+1} + C\) (note \(n = -1\) gives \(\ln|x|\), not division by zero).
- Linear Composite Shortcut: For \(n \neq -1\), \(\int (ax + b)^n\,dx = \frac{(ax + b)^{n+1}}{a(n + 1)} + C\) divides by the inner slope \(a\).
- Pinning Down \(C\): Substituting one point \((x_0, y_0)\) or kinematics initial condition (e.g. \(v(0) = u\)) solves uniquely for the constant of integration \(C\).

### Comparison: Differentiating vs Integrating Power Expressions
| Original Expression | Prepare Index Form | Anti-Derivative (Primitive) |
| --- | --- | --- |
| \(f(x) = x^n \quad (n \neq -1)\) | Already in index form | \(\frac{x^{n+1}}{n + 1} + C\) |
| \(f(x) = \frac{4}{x^2} - 3\sqrt{x}\) | \(4x^{-2} - 3x^{1/2}\) | \(-\frac{4}{x} - 2x^{3/2} + C\) |
| \(f(x) = (ax + b)^n \quad (n \neq -1)\) | Linear inside power \(n\) | \(\frac{(ax + b)^{n+1}}{a(n + 1)} + C\) (never expand high powers!) |

### Key Examples, Laws & Formulas
- **[Formula] Power & Linear Composite Integration Laws:**
  $$
  \begin{aligned}
  \int x^n\,dx &= \frac{x^{n+1}}{n+1} + C \quad (n \neq -1) \\
  \int (ax + b)^n\,dx &= \frac{(ax + b)^{n+1}}{a(n + 1)} + C \quad (n \neq -1)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Finding a Curve From Its Gradient and a Point:** Given \(f'(x) = 3\sqrt{x} - \frac{4}{x^2}\) for \(x > 0\) and \(f(1) = 7\), find \(f(x)\).
  1. Rewrite \(f'(x)\) in index form and integrate term by term:
     $$
     \begin{aligned}
     f'(x) &= 3x^{1/2} - 4x^{-2} \\
     f(x) &= 3\cdot\frac{x^{3/2}}{3/2} - 4\cdot\frac{x^{-1}}{-1} + C \\
     &= 2x^{3/2} + \frac{4}{x} + C
     \end{aligned}
     $$
  2. Use \(f(1) = 7\) to solve for \(C\):
     $$
     \begin{aligned}
     2(1) + \frac{4}{1} + C &= 7 \\
     C &= 1
     \end{aligned}
     $$
  3. State the exact curve equation:
     $$f(x) = 2x\sqrt{x} + \frac{4}{x} + 1$$

### Cases & Evidence
- **Pre-Integration Expansion & Division:** Just like differentiation, there is no product or quotient rule for basic integrals, expand `(x + 1)(x - 3)` or split `\frac{x^3 + 2}{\sqrt{x}}` into single power terms *before* integrating.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Reference Sheet & Marking:** Deducts marks if `+ C` is omitted in indefinite integrals, and expects surd or fractional powers to be tidied cleanly when solving for `C`.

### Key Tension
Students often multiply by \(a\) instead of dividing by \(a\) when integrating `(2x - 1)^3`, apply the power rule to `x^{-1}` (getting `x^0 / 0`), or forget to include `+ C` immediately upon integrating.

### NESA Framing (`Calculate`)
Always differentiate your primitive mentally to verify it reproduces the original integrand, especially checking inner chain coefficients and negative fractional powers.

## 1.2 Integrating exponential and reciprocal (logarithmic) functions {#ma-c4-integrating-exp-log}

- **Learn to:** Integrate exponential functions \(e^x\), \(e^{ax+b}\), and \(a^x\), as well as reciprocal forms \(\frac{1}{x}\) and \(\frac{f'(x)}{f(x)}\) yielding natural logarithms.
- **NESA Keywords:** `Calculate`, `Simplify`

Integrating an exponential function divides by the inner exponent's slope without altering the exponent itself, whereas integrating a fraction whose numerator matches the derivative of its denominator produces a natural logarithm.

### Key Concepts

#### Exponentials & Logarithmic Fractions
- Natural Exponential: \(\int e^{ax+b}\,dx = \frac{1}{a}e^{ax+b} + C\) divides by coefficient \(a \neq 0\).
- General Base \(a > 0\): Since \(\frac{d}{dx}(a^x) = a^x \ln a\), reversing gives \(\int a^x\,dx = \frac{a^x}{\ln a} + C\).
- Reciprocal & Linear Denominator: \(\int \frac{1}{x}\,dx = \ln|x| + C\) and \(\int \frac{1}{ax + b}\,dx = \frac{1}{a}\ln|ax + b| + C\) handle \(n = -1\).
- Derivative-Over-Function Pattern: Recognise \(\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C\) by adjusting a constant multiplier in front of the integral.

### Comparison: Exponential vs Logarithmic Anti-Derivatives
| Integrand Form | Anti-Derivative Formula | Domain / Sign Note |
| --- | --- | --- |
| \(\int e^{ax+b}\,dx\) | \(\frac{1}{a}e^{ax+b} + C\) | Defined for all \(x \in \mathbb{R}\) (\(a \neq 0\)) |
| \(\int \frac{1}{ax + b}\,dx\) | \(\frac{1}{a}\ln\|ax + b\| + C\) | Absolute value ensures positivity when \(ax + b < 0\) |
| \(\int \frac{f'(x)}{f(x)}\,dx\) | \(\ln\|f(x)\| + C\) | Can drop absolute value bars when \(f(x) > 0\) everywhere (e.g. \(x^2 + 3\)) |

### Key Examples, Laws & Formulas
- **[Formula] Exponential & Reciprocal Integration Rules:**
  $$
  \begin{aligned}
  \int e^{ax+b}\,dx &= \frac{1}{a}e^{ax+b} + C \\
  \int a^{kx}\,dx &= \frac{a^{kx}}{k\ln a} + C \\
  \int \frac{f'(x)}{f(x)}\,dx &= \ln|f(x)| + C
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Adjusting Numerators for \(\frac{f'(x)}{f(x)}\) Integrals:** Evaluate (a) \(\int \left(4e^{-2x} + \frac{3}{2x + 5}\right)dx\) and (b) \(\int \frac{x}{x^2 + 3}\,dx\).
  1. Part (a) integrate term by term, dividing by inner linear slopes \(-2\) and \(2\):
     $$
     \begin{aligned}
     \int \left(4e^{-2x} + \frac{3}{2x + 5}\right)dx &= \frac{4}{-2}e^{-2x} + \frac{3}{2}\ln|2x + 5| + C \\
     &= -2e^{-2x} + \frac{3}{2}\ln|2x + 5| + C
     \end{aligned}
     $$
  2. Part (b) match \(\frac{d}{dx}(x^2 + 3) = 2x\) by inserting \(\frac{1}{2} \cdot 2\):
     $$
     \begin{aligned}
     \int \frac{x}{x^2 + 3}\,dx &= \frac{1}{2}\int \frac{2x}{x^2 + 3}\,dx \\
     &= \frac{1}{2}\ln(x^2 + 3) + C
     \end{aligned}
     $$

### Cases & Evidence
- **Why \(\frac{1}{(2x+5)^2}\) Is NOT a Logarithm:** Only power \(-1\) integrates to a logarithm; \(\int \frac{1}{(2x+5)^2}\,dx = \int (2x + 5)^{-2}\,dx = -\frac{1}{2(2x + 5)} + C\) follows the power rule!

### Non-Legal & Stakeholder Context
- **[Framework] HSC Reference Sheet Support:** Provides both \(\int e^{ax+b}\,dx\) and \(\int \frac{f'(x)}{f(x)}\,dx\), while requiring students to split improper fractions via polynomial division (e.g. \(\frac{x + 3}{x + 1} = 1 + \frac{2}{x + 1}\)) before applying the log rule.

### Key Tension
Students routinely invent a false "log of any denominator" rule, writing \(\int \frac{1}{x^2 + 1}\,dx = \ln(x^2 + 1)\), even though the numerator is missing the required derivative factor \(2x\).

### NESA Framing (`Calculate`)
Check whether the numerator is a constant multiple of the denominator's exact derivative before applying \(\ln|f(x)|\); if the numerator degree is \(\ge\) denominator degree, divide first.

## 1.3 Integrating trigonometric functions and reverse chain rule patterns {#ma-c4-integrating-trig-reverse-chain}

- **Learn to:** Integrate \(\sin(ax+b)\), \(\cos(ax+b)\), and \(\sec^2(ax+b)\) in radians, and apply reverse chain rule patterns including "differentiate and hence integrate" problems.
- **NESA Keywords:** `Calculate`, `Derive`

Trigonometric integration reverses the derivative cycle, so \(\cos\) integrates positively to \(\sin\), \(\sin\) integrates negatively to \(-\cos\), and \(\sec^2\) integrates to \(\tan\), while reverse chain patterns recognise composite derivatives directly.

### Key Concepts

#### Trig Sign Cycle & Reverse Chain Recognition
- Sine & Cosine Integrals: \(\int \cos(ax+b)\,dx = \frac{1}{a}\sin(ax+b) + C\) and \(\int \sin(ax+b)\,dx = -\frac{1}{a}\cos(ax+b) + C\).
- Secant-Squared Integral: \(\int \sec^2(ax+b)\,dx = \frac{1}{a}\tan(ax+b) + C\) handles standard trig reciprocal squares directly.
- General Reverse Chain Rule: When the integrand matches \(f'(x)g'[f(x)]\), integrating gives \(g[f(x)] + C\) directly (such as \(\int f'(x)[f(x)]^n\,dx\) or \(\int f'(x)e^{f(x)}\,dx\)).
- "Differentiate and Hence Integrate": Rearranging \(\frac{d}{dx}[u(x)] = p(x) + q(x)\) isolates \(\int q(x)\,dx = u(x) - \int p(x)\,dx\) for products that cannot otherwise be integrated directly.

### Comparison: Trigonometric Differentiation vs Integration Sign Rules
| Function | Derivative \(\frac{d}{dx}\) | Indefinite Integral \(\int \,dx\) |
| --- | --- | --- |
| \(\sin(ax + b)\) | \(+a\cos(ax + b)\) | \(-\frac{1}{a}\cos(ax + b) + C\) (negative!) |
| \(\cos(ax + b)\) | \(-a\sin(ax + b)\) | \(+\frac{1}{a}\sin(ax + b) + C\) (positive!) |
| \(\tan(ax + b)\) | \(+a\sec^2(ax + b)\) | Use \(\int \tan x\,dx = -\ln\|\cos x\| + C\) via \(\frac{-\sin x}{\cos x}\) |
| \(\sec^2(ax + b)\) | \(2a\sec^2(ax + b)\tan(ax + b)\) | \(+\frac{1}{a}\tan(ax + b) + C\) |

### Key Examples, Laws & Formulas
- **[Formula] Trigonometric & Reverse-Chain Integrals:**
  $$
  \begin{aligned}
  \int \cos(ax+b)\,dx &= \frac{1}{a}\sin(ax+b) + C \\
  \int \sin(ax+b)\,dx &= -\frac{1}{a}\cos(ax+b) + C \\
  \int f'(x)[f(x)]^n\,dx &= \frac{[f(x)]^{n+1}}{n+1} + C
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Trigonometric & Exponential Reverse-Chain Integrals:** Find (a) \(\int \left[3\sin(2x) - \sec^2\left(\frac{x}{2}\right)\right]dx\) and (b) \(\int x e^{x^2}\,dx\).
  1. Part (a) integrate each trig term and divide by inner coefficients \(2\) and \(\frac{1}{2}\):
     $$
     \begin{aligned}
     \int \left[3\sin(2x) - \sec^2\left(\frac{x}{2}\right)\right]dx &= -\frac{3}{2}\cos(2x) - \frac{1}{1/2}\tan\left(\frac{x}{2}\right) + C \\
     &= -\frac{3}{2}\cos(2x) - 2\tan\left(\frac{x}{2}\right) + C
     \end{aligned}
     $$
  2. Part (b) match \(\int f'(x)e^{f(x)}\,dx\) by introducing \(\frac{1}{2} \cdot 2\):
     $$
     \begin{aligned}
     \int x e^{x^2}\,dx &= \frac{1}{2}\int 2x e^{x^2}\,dx \\
     &= \frac{1}{2}e^{x^2} + C
     \end{aligned}
     $$

### Cases & Evidence
- **Pythagorean Rewrites Before Integration:** When asked for \(\int \tan^2 x\,dx\) or \(\int (1 + \tan^2 x)\,dx\), substitute \(\tan^2 x = \sec^2 x - 1\) using \(\sin^2 x + \cos^2 x = 1\) so every term matches a standard table integral.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Marking Standards:** Expects radian measure across all trigonometric integration; expressions like \(\sin(3x)\) inside definite integrals evaluate strictly at radian bounds.

### Key Tension
Students frequently attach the negative sign to \(\int \cos x\,dx\) instead of \(\int \sin x\,dx\), or attempt to divide by \(2x\) in \(\int \sin(x^2)\,dx\) even though dividing by a *non-constant* slope fails the reverse chain rule.

### NESA Framing (`Derive`)
In "Differentiate \(h(x)\) and hence find \(\int g(x)\,dx\)" prompts, integrate the derivative equation term by term rather than trying to guess the integral of the target product directly.

# 02. Definite Integrals, Areas & Trapezoidal Rule (C4.2) {#c4-definite-areas}

## 2.1 Riemann sums, the Fundamental Theorem of Calculus, and definite integrals {#ma-c4-fundamental-theorem-definite}

- **Learn to:** Interpret definite integrals as limits of Riemann sums, evaluate exact definite integrals using the Fundamental Theorem of Calculus, and exploit symmetry and algebraic integral properties.
- **NESA Keywords:** `Calculate`, `Explain`

Summing thin rectangular strips under a curve leads as strip width shrinks to zero to the definite integral \(\int_a^b f(x)\,dx\), which the Fundamental Theorem of Calculus evaluates instantaneously as \(F(b) - F(a)\).

### Key Concepts

#### Riemann Limit, FTC & Integral Properties
- Riemann Sum Limit: Partitioning \([a, b]\) into \(n\) strips of width \(\Delta x = \frac{b-a}{n}\) defines \(\int_a^b f(x)\,dx = \lim_{n \to \infty}\sum_{i=1}^n f(x_i)\Delta x\).
- Fundamental Theorem (FTC): If \(F'(x) = f(x)\) is continuous on \([a, b]\), then \(\int_a^b f(x)\,dx = [F(x)]_a^b = F(b) - F(a)\).
- Bound & Splitting Rules: \(\int_a^a f(x)\,dx = 0\), \(\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx\), and \(\int_a^c f + \int_c^b f = \int_a^b f\).
- Even & Odd Symmetry on \([-a, a]\): Odd functions satisfy \(\int_{-a}^a f(x)\,dx = 0\), while even functions satisfy \(\int_{-a}^a f(x)\,dx = 2\int_0^a f(x)\,dx\).

### Comparison: Definite Integral Properties and Shortcuts
| Integral Property | Mathematical Statement | Exam Time-Saver |
| --- | --- | --- |
| Reversed Bounds | \(\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx\) | Swap upper/lower bounds by pulling out a minus sign |
| Odd Symmetry | \(f(-x) = -f(x) \implies \int_{-a}^a f(x)\,dx = 0\) | Eliminates odd powers like \(x^5, \sin x\) on \([-a, a]\) immediately |
| Even Symmetry | \(f(-x) = f(x) \implies \int_{-a}^a f(x)\,dx = 2\int_0^a f(x)\,dx\) | Replaces messy negative lower bound with \(x = 0\) |

### Key Examples, Laws & Formulas
- **[Formula] Fundamental Theorem of Calculus & Parity Rules:**
  $$
  \begin{aligned}
  \int_a^b f(x)\,dx &= \Big[F(x)\Big]_a^b = F(b) - F(a) \\
  \int_{-a}^a f_{\text{odd}}(x)\,dx &= 0 \\
  \int_{-a}^a f_{\text{even}}(x)\,dx &= 2\int_0^a f_{\text{even}}(x)\,dx
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Combining Exact Bounds and Even/Odd Symmetry:** Evaluate \(\int_0^{\pi/4} \sec^2 x\,dx + \int_{-2}^2 (x^5 - 3x^3 + 4)\,dx\).
  1. Evaluate the first definite integral via FTC:
     $$
     \begin{aligned}
     \int_0^{\pi/4} \sec^2 x\,dx &= \Big[\tan x\Big]_0^{\pi/4} \\
     &= \tan\left(\frac{\pi}{4}\right) - \tan 0 = 1
     \end{aligned}
     $$
  2. Split the symmetric interval \([-2, 2]\) into odd and even parts:
     $$
     \begin{aligned}
     \int_{-2}^2 (x^5 - 3x^3)\,dx &= 0 \quad (\text{odd function}) \\
     \int_{-2}^2 4\,dx &= 2\int_0^2 4\,dx = 16 \quad (\text{even constant})
     \end{aligned}
     $$
  3. Sum both components: \(1 + 0 + 16 = 17\).

### Cases & Evidence
- **Lower-Bound Zero Myth:** Unlike polynomials where \(F(0) = 0\), terms such as \(e^0 = 1\) and \(\cos 0 = 1\) do *not* disappear at the lower bound \(x = 0\); always compute \(F(0)\) explicitly.

### Non-Legal & Stakeholder Context
- **[Framework] Arbitrary Constant Cancellation:** The constant \(+ C\) is omitted inside `[F(x)]_a^b` because `(F(b) + C) - (F(a) + C)` cancels `C` cleanly every time.

### Key Tension
Students frequently ignore non-zero lower-bound values at \(x = 0\) (especially for \(e^{kx}\) and \(\cos kx\)), or apply even/odd symmetry over non-symmetric intervals such as \([0, 2]\) or \([-1, 2]\).

### NESA Framing (`Calculate`)
Display the bracket step `[F(x)]_a^b` explicitly and keep parentheses around `F(a)` when subtracting `( ... )` to prevent sign errors on multi-term primitives.

## 2.2 Signed definite integrals vs positive geometric area under a curve {#ma-c4-signed-area-axis}

- **Learn to:** Distinguish net signed definite integrals from total positive geometric area, split integrals at \(x\)-intercepts, and compute areas bounded by the \(y\)-axis using \(\int x\,dy\).
- **NESA Keywords:** `Calculate`, `Explain`

While a definite integral counts regions below the \(x\)-axis as negative, physical geometric area is strictly positive, requiring regions below an axis to be split at roots and negated or taken in absolute value, or rotated to integrate along the \(y\)-axis.

### Key Concepts

#### Signed Area, Root Splitting & y-Axis Integration
- Signed Integral vs Area: Above the axis (\(f(x) \ge 0\)), area equals \(\int_a^b f(x)\,dx\); below the axis (\(f(x) \le 0\)), area equals \(-\int_a^b f(x)\,dx = \left|\int_a^b f(x)\,dx\right|\).
- Zero-Crossing Split Rule: If \(f(x)\) crosses the \(x\)-axis at \(c \in (a, b)\), split into \(\left|\int_a^c f(x)\,dx\right| + \left|\int_c^b f(x)\,dx\right|\) to avoid cancellation.
- Absolute Value Integrand: Total geometric area equals \(\int_a^b |f(x)|\,dx\), never \(\left|\int_a^b f(x)\,dx\right|\) over mixed signs.
- Area Against the \(y\)-Axis: For curves bounded between \(y = c\) and \(y = d\) against the \(y\)-axis, invert \(y = f(x)\) to \(x = g(y)\) and compute \(\int_c^d |g(y)|\,dy\).

### Comparison: Computing Areas Relative to x-Axis vs y-Axis
| Bounded Region | Setup & Formula | Critical Step |
| --- | --- | --- |
| Entirely above \(x\)-axis on \([a, b]\) | \(A = \int_a^b f(x)\,dx\) | Direct FTC evaluation |
| Crosses \(x\)-axis at \(x = c \in (a, b)\) | \(A = \int_a^b \|f(x)\|\,dx = \left\|\int_a^c f\right\| + \left\|\int_c^b f\right\|\) | Solve \(f(x) = 0\) first so positive and negative areas do not cancel |
| Bounded against \(y\)-axis from \(y = c\) to \(y = d\) | \(A = \int_c^d x\,dy\) (when \(x \ge 0\)) | Rearrange curve equation cleanly into \(x = g(y)\) |

### Key Examples, Laws & Formulas
- **[Formula] Total Bounded Area & y-Axis Area:**
  $$
  \begin{aligned}
  \text{Total Area} &= \int_a^b |f(x)|\,dx \\
  \text{Area to } y\text{-axis} &= \int_c^d |x|\,dy
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Avoiding Cancellation Across an x-Intercept:** Find the total area enclosed between \(y = x^2 - 4\) and the \(x\)-axis from \(x = 0\) to \(x = 3\).
  1. Locate the \(x\)-intercept inside \((0, 3)\): \(x^2 - 4 = 0 \implies x = 2\) (curve is below on \([0, 2]\), above on \([2, 3]\)).
  2. Integrate the below-axis region \([0, 2]\) negated as \(4 - x^2\):
     $$
     \begin{aligned}
     A_1 &= \int_0^2 (4 - x^2)\,dx \\
     &= \left[4x - \frac{x^3}{3}\right]_0^2 = \frac{16}{3}
     \end{aligned}
     $$
  3. Integrate the above-axis region \([2, 3]\):
     $$
     \begin{aligned}
     A_2 &= \int_2^3 (x^2 - 4)\,dx \\
     &= \left[\frac{x^3}{3} - 4x\right]_2^3 \\
     &= -3 - \left(-\frac{16}{3}\right) = \frac{7}{3}
     \end{aligned}
     $$
  4. Sum both positive areas:
     $$A = \frac{16}{3} + \frac{7}{3} = \frac{23}{3}\text{ units}^2$$

### Cases & Evidence
- **Indirect \(\int \ln x\,dx\) Via the y-Axis:** Because \(\int \ln x\,dx\) is outside standard Mathematics Advanced tables, HSC questions routinely ask for the area between \(y = \ln x\) and the \(y\)-axis so you rearrange \(x = e^y\) and integrate \(\int e^y\,dy\) instead!

### Non-Legal & Stakeholder Context
- **[Framework] Units & Sketch Check:** Sketching the shaded region before writing any integral prevents integrating across hidden \(x\)-intercepts or choosing the wrong boundary axis.

### Key Tension
Students often integrate \(\int_0^3 (x^2 - 4)\,dx = -3\) directly, getting a negative answer for area, or simply take \(|-3| = 3\), forgetting that positive and negative regions partially cancelled each other.

### NESA Framing (`Calculate`)
Solve \(f(x) = 0\) inside \([a, b]\) before setting up area integrals, check the sign of \(f(x)\) on each sub-interval, and write \(\text{units}^2\) on every geometric area conclusion.

## 2.3 Area enclosed between two curves {#ma-c4-area-between-curves}

- **Learn to:** Find intersection coordinates of two curves and calculate the exact area enclosed between them, including regions below the \(x\)-axis or where upper and lower curves cross.
- **NESA Keywords:** `Calculate`, `Solve`

Integrating the vertical height difference between the upper curve and the lower curve computes the enclosed area directly, even when part or all of the region sits beneath the \(x\)-axis.

### Key Concepts

#### Upper-Minus-Lower Integration & Intersections
- Vertical Strip Formula: On \([a, b]\) where \(f(x) \ge g(x)\), enclosed area is \(A = \int_a^b [f(x) - g(x)]\,dx\).
- Invariance Under Vertical Shifts: Because subtracting cancels any shared vertical shift, \(f(x) - g(x) > 0\) works identically above, across, or below the \(x\)-axis.
- Solving Intersection Limits: Equate \(f(x) = g(x)\) to locate all intersection \(x\)-coordinates forming the region's bounds.
- Crossing Curves Within \([a, b]\): If curves swap top/bottom positions at an interior root \(c\), split into \(\int_a^c (f - g)\,dx + \int_c^b (g - f)\,dx\).

### Comparison: Area-Between-Curves Configurations
| Region Geometry | Integral Setup | Common Mistake Avoided |
| --- | --- | --- |
| \(f(x) \ge g(x)\) throughout \([a, b]\) | \(\int_a^b [f(x) - g(x)]\,dx\) | Do *not* split at \(x\)-intercepts when finding area *between* two curves |
| Curves intersect inside \((a, b)\) at \(c\) | \(\int_a^c \|f(x) - g(x)\|\,dx + \int_c^b \|f(x) - g(x)\|\,dx\) | Prevents positive and negative loops from cancelling out |
| Area bounded between \(x = f(y)\) and \(x = g(y)\) | \(\int_c^d [f_{\text{right}}(y) - g_{\text{left}}(y)]\,dy\) | Choose horizontal strips whenever a curve bends back on \(x\) |

### Key Examples, Laws & Formulas
- **[Formula] Area Between Two Curves:**
  $$A = \int_a^b \left[y_{\text{upper}}(x) - y_{\text{lower}}(x)\right]dx$$
- **[Worked Example] Worked Example: Area Between a Parabola and a Line:** Find the area enclosed between \(y = 6 - x^2\) and \(y = x\).
  1. Solve intersection points:
     $$
     \begin{aligned}
     6 - x^2 &= x \\
     x^2 + x - 6 &= 0 \\
     (x + 3)(x - 2) &= 0 \implies x = -3, \; x = 2
     \end{aligned}
     $$
  2. Check upper vs lower at midpoint \(x = 0\): \(6 - 0^2 > 0\), so \(y = 6 - x^2\) sits above \(y = x\) on \([-3, 2]\).
  3. Set up and evaluate the upper-minus-lower integral:
     $$
     \begin{aligned}
     A &= \int_{-3}^2 \left(6 - x^2 - x\right)dx \\
     &= \left[6x - \frac{x^3}{3} - \frac{x^2}{2}\right]_{-3}^2 \\
     &= \left(12 - \frac{8}{3} - 2\right) - \left(-18 + 9 - \frac{9}{2}\right) \\
     &= \frac{22}{3} + \frac{27}{2} = \frac{125}{6}\text{ units}^2
     \end{aligned}
     $$

### Cases & Evidence
- **Subtracting Polynomials Before Integrating:** Always simplify \(f(x) - g(x)\) into one combined expression *before* integrating rather than evaluating \(\int_a^b f\) and \(\int_a^b g\) separately; it halves the arithmetic and prevents bound errors.

### Non-Legal & Stakeholder Context
- **[Framework] HSC Multi-Region Shading:** When a shaded shape is bounded by *two different upper curves* meeting at a vertex over a shared base, split vertically at the cusp \(x\)-coordinate where the top boundary changes equations.

### Key Tension
Students often guess which curve is on top incorrectly (producing a negative area), forget to distribute the minus sign across all terms of \(-g(x)\), or needlessly split at \(x\)-axis crossings inside a two-curve gap.

### NESA Framing (`Calculate`)
Test a midpoint inside \((a, b)\) to prove \(f(x) \ge g(x)\), enclose \(g(x)\) in brackets when forming \(f(x) - g(x)\), and check that your simplified enclosed area is strictly positive.

## 2.4 The trapezoidal rule for numerical approximation of definite integrals {#ma-c4-trapezoidal-rule}

- **Learn to:** Apply the trapezoidal rule across single or multiple sub-intervals to approximate definite integrals, and justify overestimates versus underestimates from curve concavity.
- **NESA Keywords:** `Calculate`, `Evaluate`

When a continuous integrand lacks an elementary closed-form primitive, or data arrives purely as discrete measurements, dividing \([a, b]\) into equal trapeziums estimates \(\int_a^b f(x)\,dx\) systematically.

### Key Concepts

#### Strip Formula, Nodes vs Sub-Intervals & Concavity Error
- Step Width Formula: Partitioning \([a, b]\) into \(n\) equal sub-intervals uses \(h = \frac{b - a}{n}\) and requires \(n + 1\) equally spaced function values \(x_0, x_1, \dots, x_n\).
- Composite Trapezoidal Rule: $$\int_a^b f(x)\,dx \approx \frac{b - a}{2n}\Big[f(x_0) + 2\big\{f(x_1) + \dots + f(x_{n-1})\big\} + f(x_n)\Big]$$ weights endpoints once and all interior heights twice.
- Single-Application Case: With \(n = 1\) sub-interval (\(2\) function values), the formula simplifies to \(\frac{b - a}{2}[f(a) + f(b)]\).
- Concavity Over/Under-Estimate: Straight trapezium tops sit *above* a concave-up arc (\(f'' > 0 \implies\) overestimate) and *below* a concave-down arc (\(f'' < 0 \implies\) underestimate).

### Comparison: Concavity Geometry & Trapezoidal Approximation Error
| Curve Concavity on \([a, b]\) | Chord Position Relative to Curve | Estimate vs True Value |
| --- | --- | --- |
| Concave Up (\(f''(x) > 0\)) | Straight top chords bridge *above* the curve | Overestimate (Trapezoidal \(> \int_a^b f\)) |
| Concave Down (\(f''(x) < 0\)) | Straight top chords cut *under* the arc | Underestimate (Trapezoidal \(< \int_a^b f\)) |
| Linear (\(f''(x) = 0\)) | Top chord coincides identically with line | Exact (\(0\) error) |

### Key Examples, Laws & Formulas
- **[Formula] NESA Composite Trapezoidal Formula:**
  $$
  \begin{aligned}
  h &= \frac{b - a}{n} \\
  \int_a^b f(x)\,dx &\approx \frac{h}{2}\Big[f(a) + f(b) + 2\big(f(x_1) + \dots + f(x_{n-1})\big)\Big]
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Approximating \(\int_0^2 \frac{1}{1 + x^2}\,dx\) With Four Sub-Intervals:** Approximate \(\int_0^2 \frac{1}{1 + x^2}\,dx\) using \(n = 4\) sub-intervals (\(5\) function values) to \(3\) decimal places.
  1. Compute step width and table nodes: \(h = \frac{2 - 0}{4} = 0.5\), giving nodes \(x_i \in \{0, \, 0.5, \, 1, \, 1.5, \, 2\}\).
  2. Evaluate integrand heights \(f(x) = \frac{1}{1 + x^2}\):
     $$
     \begin{aligned}
     f(0) &= 1 \\
     f(0.5) &= 0.8 \\
     f(1) &= 0.5 \\
     f(1.5) &= \frac{4}{13} \approx 0.30769 \\
     f(2) &= 0.2
     \end{aligned}
     $$
  3. Substitute into the composite trapezoidal rule with \(\frac{h}{2} = 0.25\):
     $$
     \begin{aligned}
     \int_0^2 \frac{1}{1 + x^2}\,dx &\approx 0.25\left[1 + 0.2 + 2\left(0.8 + 0.5 + \frac{4}{13}\right)\right] \\
     &\approx 0.25(4.41538) \approx 1.104
     \end{aligned}
     $$

### Cases & Evidence
- **"n Sub-Intervals" vs "k Function Values" Wording Trap:** Exam prompts alternate between stating "\(4\) sub-intervals" (\(n = 4\)) and "\(4\) function values" (meaning \(n = 3\) intervals!); always count the gaps \(h = \frac{b-a}{n}\) between points carefully.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Reference Sheet Formula:** Prints the single-step rule \(\int_a^b f(x)\,dx \approx \frac{b-a}{2}[f(a) + f(b)]\) and multi-application rule \(\approx \frac{h}{2}\big[f(a) + f(b) + 2\{\text{middle terms}\}\big]\), testing real-world irregular land/river cross-sections as well as non-integrable curves like \(e^{-x^2}\).

### Key Tension
Students frequently divide by \(2n\) using the number of *function values* instead of the number of *sub-intervals*, or double-count endpoints inside the inner `2{...}` sum.

### NESA Framing (`Evaluate`)
Draw a quick table of `(x_i, f(x_i))` pairs marking `1x` for endpoints and `2x` for interior rows before adding, and always compute or inspect \(f''(x)\) when justifying over- vs under-estimation.
