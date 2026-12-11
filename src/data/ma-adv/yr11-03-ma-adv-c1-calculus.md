---
coursePart: "Year 11 · Calculus (MA-C1)"
weighting: "Year 11 Core Topic (~20% of Preliminary course)"
principalFocus: "Students transition from average secant slopes to instantaneous rates of change using limits, establish the derivative from first principles, master algebraic differentiation rules, and apply derivatives to curve tangents, normals, and rectilinear motion."
themesAndChallenges:
  - "Connect average rates of change across secants to instantaneous rates of change as tangent limits"
  - "Evaluate derivatives from first principles accurately using algebraic expansion and rationalisation"
  - "Sketch gradient functions y = f'(x) qualitatively from y = f(x) and deduce features of f(x) from f'(x)"
  - "Apply power, constant multiple, sum, chain, product, and quotient rules fluently and simplify factors"
  - "Solve tangent, normal, rate-of-change, and displacement-velocity-acceleration motion problems"
groups:
  - id: "c1-gradients-limits"
    index: "01"
    title: "Gradients of Tangents & First Principles (C1.1–C1.2)"
  - id: "c1-differentiation-rules"
    index: "02"
    title: "Rules & Applications of Differentiation (C1.3–C1.4)"
---

# 01. Gradients of Tangents & First Principles (C1.1–C1.2) {#c1-gradients-limits}

## 1.1 Average rate of change, secants, tangents, and differentiability {#ma-c1-secant-tangent-continuity}

- **Learn to:** Distinguish average from instantaneous rates of change, compute secant gradients via the difference quotient, and determine where a function is continuous and differentiable.
- **NESA Keywords:** `Calculate`, `Explain`

A secant measures the average rate of change between two distinct points on a curve, whereas letting the horizontal separation shrink to zero defines the tangent gradient wherever the left and right limits agree smoothly.

### Key Concepts

#### Secants, Difference Quotients & Continuity
- Average Rate of Change: Over \([a, b]\), the secant gradient \(\frac{f(b) - f(a)}{b - a}\) represents the constant rate giving the same net change.
- Difference Quotient: Joining \((x, f(x))\) and \((x + h, f(x + h))\) yields secant slope \(\frac{f(x + h) - f(x)}{h}\) for \(h \neq 0\).
- Continuity Condition: A function is continuous at \(x = c\) when \(f(c)\) exists, \(\lim_{x \to c} f(x)\) exists, and both match.
- Differentiability Breakdowns: Jumps, removable holes, sharp corners (such as \(y = \|x\|\)), or vertical tangents prevent a single finite derivative.

### Comparison: Average Rate vs Instantaneous Rate & Differentiability
| Concept | Geometric Meaning | Algebraic Test & Validity |
| --- | --- | --- |
| Average Rate (Secant) | Chord joining \((a, f(a))\) and \((b, f(b))\) | \(\frac{f(b) - f(a)}{b - a}\), defined for any two domain points with \(a \neq b\) |
| Instantaneous Rate (Tangent) | Limiting line touching smoothly at \((c, f(c))\) | \(\lim_{h \to 0} \frac{f(c + h) - f(c)}{h}\) exists and is finite |
| Continuous but Non-Differentiable | Unbroken graph with a sharp corner or cusp | Left and right secant limits differ (e.g. \(y = \|x - 2\|\) has slopes \(-1\) and \(+1\) at \(x = 2\)) |

### Key Examples, Laws & Formulas
- **[Formula] Difference Quotient & Tangent Limit:**
  $$
  \begin{aligned}
  m_{\text{sec}} &= \frac{f(x + h) - f(x)}{h} \\
  m_{\text{tan}} &= \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Secant Slope Approaching a Tangent on a Quadratic:** For \(f(x) = x^2 + 3x\), find the average rate of change over \([1, 3]\) and the tangent gradient at \(x = 1\) via \(h \to 0\).
  1. Average rate of change over \([1, 3]\):
     $$
     \begin{aligned}
     m_{\text{sec}} &= \frac{f(3) - f(1)}{3 - 1} \\
     &= \frac{18 - 4}{2} = 7
     \end{aligned}
     $$
  2. Difference quotient from \(x = 1\) to \(1 + h\) (\(h \neq 0\)):
     $$
     \begin{aligned}
     \frac{f(1 + h) - f(1)}{h} &= \frac{(1 + h)^2 + 3(1 + h) - 4}{h} \\
     &= \frac{5h + h^2}{h} \\
     &= 5 + h
     \end{aligned}
     $$
  3. Take limit as \(h \to 0\): Instantaneous tangent gradient is \(5\) at \(x = 1\)

### Cases & Evidence
- **Differentiable Implies Continuous:** Every differentiable point on a curve must first be continuous, because a finite limit for \(\frac{f(x+h)-f(x)}{h}\) forces \(f(x+h) - f(x) \to 0\); however, the converse is false at corners and cusps.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Mathematics Advanced Syllabus:** Emphasises numerical, graphical, and algebraic recognition of points where \(f'(x)\) fails to exist before formal derivative rules are introduced.

### Key Tension
Students often confuse continuity with differentiability, claiming \(y = |x - 2|\) has derivative \(0\) at \(x = 2\) or dividing by \(h\) before factoring \(h\) cleanly from the numerator.

### NESA Framing (`Explain`)
Always test both one-sided limits (\(h \to 0^-\) and \(h \to 0^+\)) at piecewise joins or absolute value vertices before concluding that a tangent exists.

## 1.2 Differentiation from first principles and derivative notation {#ma-c1-first-principles}

- **Learn to:** Derive the derivative function \(f'(x)\) from first principles for polynomials, simple reciprocals, and square-root functions, and interpret equivalent notations.
- **NESA Keywords:** `Calculate`, `Prove`

Differentiating from first principles cancels the common factor \(h\) from the simplified difference quotient before evaluating the limit as \(h \to 0\), producing the general gradient formula \(f'(x)\).

### Key Concepts

#### First-Principles Limit & Derivative Notations
- Limit Definition: The derived function is \(f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}\) whenever that limit exists.
- Algebraic Strategy: Expand polynomials cleanly, combine reciprocal terms over a common denominator, or multiply surds by their conjugate.
- Cancel Before Substituting: Never substitute \(h = 0\) while \(h\) remains in the denominator; factor and cancel \(h\) with \(h \neq 0\) first.
- Equivalent Notations: Read \(f'(x)\), \(\frac{dy}{dx}\), \(y'\), \(\frac{d}{dx}[f(x)]\), and time-derivative \(\dot{x}\) interchangeably as instantaneous rates.

### Comparison: First-Principles Algebraic Techniques by Function Type
| Function Form | Key Algebraic Step on \(f(x+h) - f(x)\) | Resulting Derivative |
| --- | --- | --- |
| Polynomial (e.g. \(ax^2 + bx + c\)) | Expand \((x + h)^n\) and cancel all terms without \(h\) | \(2ax + b\) |
| Reciprocal (e.g. \(\frac{1}{x}\)) | Combine \(\frac{1}{x+h} - \frac{1}{x} = \frac{-h}{x(x+h)}\) | \(-\frac{1}{x^2}\) |
| Square Root (e.g. \(\sqrt{x}\)) | Multiply numerator and denominator by conjugate \(\sqrt{x+h} + \sqrt{x}\) | \(\frac{1}{2\sqrt{x}}\) |

### Key Examples, Laws & Formulas
- **[Formula] First-Principles Definition & Equivalence:**
  $$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h} = \frac{dy}{dx} = y'$$
- **[Worked Example] Worked Example: First-Principles Derivative of a Reciprocal:** Differentiate \(f(x) = \frac{1}{x}\) (\(x \neq 0\)) from first principles.
  $$
  \begin{aligned}
  f'(x) &= \lim_{h \to 0} \frac{\frac{1}{x+h} - \frac{1}{x}}{h} \\
  &= \lim_{h \to 0} \frac{x - (x + h)}{hx(x + h)} \\
  &= \lim_{h \to 0} \frac{-h}{hx(x + h)} \\
  &= \lim_{h \to 0} \frac{-1}{x(x + h)} \quad (h \neq 0) \\
  &= -\frac{1}{x^2}
  \end{aligned}
  $$

### Cases & Evidence
- **Leibniz Fraction Intuition & Rigour:** While \(\frac{dy}{dx}\) is not literally a fraction, it tracks units directly (\(\text{units of } y \text{ per unit of } x\)) and generalises naturally to the chain rule \(\frac{dy}{dx} = \frac{dy}{du}\frac{du}{dx}\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Marking Standards:** Award zero marks for differentiation shortcuts when a question explicitly specifies "from first principles"; the \(\lim_{h \to 0}\) operator must stay until \(h\) is evaluated.

### Key Tension
Students frequently omit \(\lim_{h \to 0}\) on intermediate lines, misexpand \((x + h)^3\), or forget to cancel the \(f(x)\) terms with opposite signs inside \(f(x + h) - f(x)\).

### NESA Framing (`Prove`)
Keep \(\lim_{h \to 0}\) written on every step prior to setting \(h = 0\), state \(h \neq 0\) when cancelling, and show explicit subtraction of \(f(x)\).

## 1.3 Sketching and interpreting the gradient function y = f'(x) {#ma-c1-gradient-function-sketch}

- **Learn to:** Sketch the graph of \(y = f'(x)\) directly from the shape and stationary features of \(y = f(x)\), and deduce properties of \(f(x)\) from a given graph of \(f'(x)\).
- **NESA Keywords:** `Sketch`, `Analyse`

Translating between \(y = f(x)\) and its gradient curve \(y = f'(x)\) maps increasing/decreasing slope signs onto positive/negative \(y\)-values and turning points onto \(x\)-intercepts.

### Key Concepts

#### Slope-to-Height & Degree Reduction Mapping
- Sign Correspondence: Wherever \(f(x)\) rises left-to-right, \(f'(x) > 0\) lies above the \(x\)-axis; wherever \(f(x)\) falls, \(f'(x) < 0\) lies below.
- Stationary Points as Roots: Local maxima, local minima, and horizontal inflections on \(f(x)\) become \(x\)-intercepts of \(f'(x)\).
- Steepest Slope as Extrema: A non-horizontal inflection where \(f(x)\) is locally steepest produces a local maximum or minimum on \(f'(x)\).
- Polynomial Degree Step: Differentiating reduces degree by one, lines become constants, quadratics become lines, and cubics become parabolas.

### Comparison: Graphical Features on y = f(x) vs y = f'(x)
| Feature on \(y = f(x)\) | Corresponding Feature on \(y = f'(x)\) | Example Sign Pattern Around \(x = c\) |
| --- | --- | --- |
| Local maximum at \(x = c\) | \(x\)-intercept crossing from above to below | \(f'(c^-) > 0, \; f'(c) = 0, \; f'(c^+) < 0\) |
| Local minimum at \(x = c\) | \(x\)-intercept crossing from below to above | \(f'(c^-) < 0, \; f'(c) = 0, \; f'(c^+) > 0\) |
| Horizontal inflection at \(x = c\) | \(x\)-intercept tangent to the \(x\)-axis | \(f'(c) = 0\) with same sign on both sides |
| Oblique inflection (steepest descent/ascent) | Local minimum or local maximum of \(f'(x)\) | \(f'(x)\) reaches an extreme negative or positive value |

### Key Examples, Laws & Formulas
- **[Formula] Slope-Sign & Stationary Rules:**
  $$
  \begin{aligned}
  f \text{ increasing} &\iff f'(x) > 0 \\
  f \text{ decreasing} &\iff f'(x) < 0 \\
  \text{Stationary point} &\iff f'(x) = 0
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Deriving f'(x) From a Cubic Graph:** Suppose a smooth cubic \(y = f(x)\) has a local maximum at \((-1, 5)\), an inflection point at \((1, 1)\) with slope \(-6\), and a local minimum at \((3, -3)\).
  1. \(x\)-intercepts of \(f'(x)\): \(x = -1\) and \(x = 3\) (where \(f\) is stationary)
  2. Sign intervals of \(f'(x)\): Positive for \(x < -1\) and \(x > 3\); negative for \(-1 < x < 3\)
  3. Vertex of \(f'(x)\): Minimum at \((1, -6)\), forming an upward-opening parabola

### Cases & Evidence
- **Reading f From f' (Reverse Direction):** A graph of \(f'(x)\) gives exact \(x\)-coordinates of turning points and intervals of increase/decrease, but cannot pin down vertical height \(f(x)\) without a given initial point \((x_0, y_0)\).

### Non-Legal & Stakeholder Context
- **[Framework] HSC Curve-Translation Method:** Mark all stationary \(x\)-coordinates vertically down onto a second set of axes first, then place \(+\) and \(-\) slope regions before joining smoothly.

### Key Tension
Students frequently trace the height of \(y = f(x)\) instead of its slope, or plot \(x\)-intercepts of \(f(x)\) as \(x\)-intercepts of \(f'(x)\).

### NESA Framing (`Sketch`)
Align \(x\)-axes vertically when drawing \(f'(x)\) underneath \(f(x)\), clearly labelling the \(x\)-intercepts matching stationary points and any sharp-corner jump discontinuities.

# 02. Rules & Applications of Differentiation (C1.3–C1.4) {#c1-differentiation-rules}

## 2.1 Power rule, constant multiple, and sum/difference rules {#ma-c1-power-sum-rules}

- **Learn to:** Apply \(\frac{d}{dx}(x^n) = nx^{n-1}\) across positive, negative, and fractional rational indices, rewriting products and fractions into index form before differentiating.
- **NESA Keywords:** `Calculate`, `Simplify`

Linearity lets you differentiate sums and constant multiples term by term once every expression has been expanded or rewritten in explicit power form \(ax^n\).

### Key Concepts

#### Power Rule & Pre-Differentiation Algebra
- Derivative of a Constant: Every horizontal line \(y = c\) has zero slope everywhere, so \(\frac{d}{dx}(c) = 0\).
- General Power Rule: For every rational exponent \(n \in \mathbb{Q}\), \(\frac{d}{dx}(x^n) = nx^{n-1}\).
- Linearity Properties: \(\frac{d}{dx}[cf(x)] = c f'(x)\) and \(\frac{d}{dx}[f(x) \pm g(x)] = f'(x) \pm g'(x)\).
- Index Preparation: Convert radicals (\(\sqrt[q]{x^p} = x^{p/q}\)), denominators (\(\frac{1}{x^k} = x^{-k}\)), products, and single-term fractions before differentiating.

### Comparison: Converting Expressions Into Index Form
| Original Expression | Expanded / Index Form | Derivative Result |
| --- | --- | --- |
| \(\frac{5}{x^3}\) | \(5x^{-3}\) | \(-15x^{-4} = -\frac{15}{x^4}\) |
| \(4\sqrt{x} - \frac{2}{\sqrt[3]{x}}\) | \(4x^{1/2} - 2x^{-1/3}\) | \(2x^{-1/2} + \frac{2}{3}x^{-4/3}\) |
| \(\frac{x^3 - 6x + 4}{2x}\) | \(\frac{1}{2}x^2 - 3 + 2x^{-1}\) | \(x - \frac{2}{x^2}\) |

### Key Examples, Laws & Formulas
- **[Formula] Power Rule & Linearity Laws:**
  $$
  \begin{aligned}
  \frac{d}{dx}(c) &= 0 \\
  \frac{d}{dx}(ax^n) &= anx^{n-1} \\
  \frac{d}{dx}[u \pm v] &= \frac{du}{dx} \pm \frac{dv}{dx}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Splitting a Fraction Before Using the Power Rule:** Differentiate \(y = \frac{3x^3 - 4\sqrt{x} + 5}{x^2}\) for \(x > 0\).
  1. Split each numerator term and rewrite in index form:
     $$
     \begin{aligned}
     y &= \frac{3x^3}{x^2} - \frac{4x^{1/2}}{x^2} + \frac{5}{x^2} \\
     &= 3x - 4x^{-3/2} + 5x^{-2}
     \end{aligned}
     $$
  2. Differentiate term by term:
     $$
     \begin{aligned}
     \frac{dy}{dx} &= 3 - 4\left(-\frac{3}{2}\right)x^{-5/2} + 5(-2)x^{-3} \\
     &= 3 + \frac{6}{x^{5/2}} - \frac{10}{x^3}
     \end{aligned}
     $$

### Cases & Evidence
- **Derivative of Product Is Not Product of Derivatives:** Never differentiate factors inside \((2x - 1)(x^2 + 3)\) separately and multiply; expand into a polynomial sum first or apply the product rule.

### Non-Legal & Stakeholder Context
- **[Framework] NESA Reference Sheet Coverage:** Lists \(\frac{d}{dx}(x^n) = nx^{n-1}\), while expecting students to rewrite surds and negative indices without prompting.

### Key Tension
Students often subtract \(1\) from a negative exponent in the wrong direction (turning \(x^{-2}\) into \(-2x^{-1}\) instead of \(-2x^{-3}\)) or differentiate numerator and denominator separately in fractions.

### NESA Framing (`Calculate`)
Label the algebraic rewrite step explicitly as \(y = \dots\) before writing \(\frac{dy}{dx} = \dots\), and express final answers with positive indices or surds when simplifying.

## 2.2 The chain rule for composite functions {#ma-c1-chain-rule}

- **Learn to:** Differentiate composite functions \(y = f(g(x))\) using the chain rule in both Leibniz form and function-of-a-function power form.
- **NESA Keywords:** `Calculate`, `Solve`

The chain rule differentiates a composite function by multiplying the derivative of the outer structure (evaluated at the inner expression) by the derivative of the inner function itself.

### Key Concepts

#### Composite Functions & Inner Derivatives
- Leibniz Chain Form: When \(y = g(u)\) and \(u = h(x)\), multiplying rates yields \(\frac{dy}{dx} = \frac{dy}{du} \times \frac{du}{dx}\).
- Function-to-a-Power Shortcut: \(\frac{d}{dx}\left([f(x)]^n\right) = n f'(x)[f(x)]^{n-1}\) handles brackets, roots, and reciprocal powers cleanly.
- Identifying Outer vs Inner Layers: Peel the outermost operation first (power, root, or reciprocal) while holding the bracket contents unchanged.
- Reciprocal & Surd Composites: Express \(\frac{k}{(ax + b)^m}\) as \(k(ax + b)^{-m}\) and \(\sqrt{g(x)}\) as \([g(x)]^{1/2}\) to differentiate in one step.

### Comparison: Chain Rule Templates for Common Composite Structures
| Composite Form | Outer Power / Formula | Derivative Template |
| --- | --- | --- |
| \(y = (ax + b)^n\) | Linear inner function (\(u' = a\)) | \(y' = na(ax + b)^{n-1}\) |
| \(y = [f(x)]^n\) | General inner polynomial or expression | \(y' = nf'(x)[f(x)]^{n-1}\) |
| \(y = \sqrt{f(x)}\) | Half power (\(n = \frac{1}{2}\)) | \(y' = \frac{f'(x)}{2\sqrt{f(x)}}\) |

### Key Examples, Laws & Formulas
- **[Formula] Chain Rule Identities:**
  $$
  \begin{aligned}
  \frac{dy}{dx} &= \frac{dy}{du} \cdot \frac{du}{dx} \\
  \frac{d}{dx}[f(x)]^n &= n f'(x)[f(x)]^{n-1}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Differentiating an Inverse Square-Root Composite:** Find \(\frac{dy}{dx}\) for \(y = \frac{6}{\sqrt{4x^2 + 9}}\).
  1. Rewrite in index form: \(y = 6(4x^2 + 9)^{-1/2}\)
  2. Set inner substitution \(u = 4x^2 + 9\):
     \(\frac{du}{dx} = 8x\) and \(\frac{dy}{du} = -3u^{-3/2}\)
  3. Multiply rates via chain rule:
     $$
     \begin{aligned}
     \frac{dy}{dx} &= -3(8x)(4x^2 + 9)^{-3/2} \\
     &= \frac{-24x}{(4x^2 + 9)\sqrt{4x^2 + 9}}
     \end{aligned}
     $$

### Cases & Evidence
- **Preserving the Original Variable:** When using an intermediate substitution \(u = g(x)\), always substitute back \(g(x)\) in the final line so \(\frac{dy}{dx}\) is expressed purely in terms of \(x\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Marking Standards:** Expects full factorisation of linear inner derivatives alongside brackets when solving \(f'(x) = 0\).

### Key Tension
Students often differentiate the inner expression *inside* the outer power, writing \(4(6x - 2)^3\) instead of \(4(3x^2 - 2x)^3 \cdot (6x - 2)\), or omit brackets around multi-term inner derivatives.

### NESA Framing (`Solve`)
Write the inner derivative inside parentheses and inspect every bracket factor separately when solving \(f'(x) = 0\).

## 2.3 Product rule and quotient rule {#ma-c1-product-quotient-rules}

- **Learn to:** Apply the product rule and quotient rule to differentiate products and ratios of functions, simplifying results by factoring common powers.
- **NESA Keywords:** `Calculate`, `Show`

When two functions of \(x\) are multiplied or divided and cannot easily expand into sums of powers, the product and quotient rules systematically combine both derivatives.

### Key Concepts

#### Product, Quotient & Factoring Conventions
- Product Rule: For \(y = u(x)v(x)\), differentiating each factor in turn gives \(\frac{dy}{dx} = u'v + uv'\).
- Quotient Rule: For \(y = \frac{u(x)}{v(x)}\) (\(v \neq 0\)), preserve numerator subtraction order: \(\frac{dy}{dx} = \frac{u'v - uv'}{v^2}\).
- Combining With Chain Rule: Use the chain rule whenever either \(u(x)\) or \(v(x)\) is itself a composite bracket or surd.
- Common-Power Factorisation: Extract the lowest negative or fractional power of a shared bracket (such as \((2x + 1)^{-1/2}\)) to combine terms over one denominator.

### Comparison: Choosing Between Expansion, Product Rule, and Quotient Rule
| Expression Structure | Preferred Method | Key Operational Tip |
| --- | --- | --- |
| \((x + 1)(x^2 - 3)\) | Expand first, then power rule | Avoids unnecessary product rule algebra on simple polynomials |
| \(x^2(2x + 1)^5\) or \(x\sqrt{x + 4}\) | Product rule + chain rule | Factor out the lower power of the bracket or radical |
| \(\frac{2x - 1}{(x^2 + 3)^2}\) | Quotient rule (or product with negative index) | Factor shared bracket powers in numerator before expanding \(v^2\) |

### Key Examples, Laws & Formulas
- **[Formula] Product & Quotient Rule Identities:**
  $$
  \begin{aligned}
  \frac{d}{dx}(uv) &= u\frac{dv}{dx} + v\frac{du}{dx} \\
  \frac{d}{dx}\left(\frac{u}{v}\right) &= \frac{v\frac{du}{dx} - u\frac{dv}{dx}}{v^2}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Factoring Common Powers After the Product Rule:** Differentiate \(y = x^2\sqrt{2x + 1}\).
  1. Identify factors and derivatives:
     \(u = x^2 \implies u' = 2x\)
     \(v = (2x + 1)^{1/2} \implies v' = \frac{1}{2}(2x + 1)^{-1/2}(2) = (2x + 1)^{-1/2}\)
  2. Apply product rule \(u'v + uv'\) and factor common power \(x(2x + 1)^{-1/2}\):
     $$
     \begin{aligned}
     \frac{dy}{dx} &= 2x(2x + 1)^{1/2} + x^2(2x + 1)^{-1/2} \\
     &= x(2x + 1)^{-1/2}\left[2(2x + 1) + x\right] \\
     &= \frac{x(5x + 2)}{\sqrt{2x + 1}}
     \end{aligned}
     $$

### Cases & Evidence
- **Numerator Sign Order in Quotient Rule:** Because subtraction is non-commutative, always list \(u'v\) (top derivative times bottom) first and \(-uv'\) second; reversing them flips the sign of \(\frac{dy}{dx}\).

### Non-Legal & Stakeholder Context
- **[Framework] NESA HSC Show-That Questions:** Frequently ask students to prove \(\frac{dy}{dx} = \frac{Ax + B}{\sqrt{cx + d}}\), requiring exact factoring of fractional exponents rather than leaving uncombined terms.

### Key Tension
Students often expand the denominator \(v^2\) needlessly instead of cancelling common factors first, or drop brackets around \(uv'\) after the minus sign in the quotient rule.

### NESA Framing (`Show`)
Write \(u, u', v, v'\) clearly in a small box before substituting into the rule, and bracket \(uv'\) carefully when subtracting in the quotient numerator.

## 2.4 Equations of tangents and normals {#ma-c1-tangents-normals}

- **Learn to:** Find equations of tangents and normals to curves at given points or with given gradients, and locate points where tangents are horizontal, parallel, or perpendicular to given lines.
- **NESA Keywords:** `Calculate`, `Solve`

Evaluating the derivative at a point of contact supplies the tangent gradient \(m_T = f'(a)\) and perpendicular normal gradient \(m_N = -\frac{1}{f'(a)}\), turning calculus rates into coordinate geometry lines.

### Key Concepts

#### Point-Gradient Lines, Parallelism & Normals
- Tangent Gradient: At \((a, f(a))\), the tangent line has gradient \(m_T = f'(a)\) and equation \(y - f(a) = f'(a)(x - a)\).
- Normal Relationship: The normal is perpendicular to the tangent at \((a, f(a))\), satisfying \(m_T m_N = -1\) so \(m_N = -\frac{1}{f'(a)}\) when \(f'(a) \neq 0\).
- Horizontal & Vertical Cases: If \(f'(a) = 0\), the tangent is horizontal (\(y = f(a)\)) and the normal is vertical (\(x = a\)).
- Reverse Gradient Problems: When asked where a tangent is parallel or perpendicular to \(Ax + By + C = 0\), equate \(f'(x)\) to the required target slope first to find \(x\).

### Comparison: Tangent vs Normal Properties at (a, f(a))
| Line Type | Gradient Formula | Special Case When \(f'(a) = 0\) | Point-Gradient Equation |
| --- | --- | --- | --- |
| Tangent | \(m_T = f'(a)\) | Horizontal line: \(m_T = 0\) | \(y - f(a) = f'(a)(x - a)\) |
| Normal | \(m_N = -\frac{1}{f'(a)}\) | Vertical line: \(x = a\) (undefined slope) | \(y - f(a) = -\frac{1}{f'(a)}(x - a)\) |

### Key Examples, Laws & Formulas
- **[Formula] Tangent and Normal Equations at (a, f(a)):**
  $$
  \begin{aligned}
  \text{Tangent:} &\quad y - f(a) = f'(a)(x - a) \\
  \text{Normal:} &\quad y - f(a) = -\frac{1}{f'(a)}(x - a) \quad (f'(a) \neq 0)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Tangent and Normal to a Cubic at a Point:** Find the tangent and normal to \(y = x^3 - 3x + 2\) at \(P(2, 4)\) in general form.
  1. Gradient at \(x = 2\):
     \(\frac{dy}{dx} = 3x^2 - 3 \implies m_T = 3(2)^2 - 3 = 9\)
  2. Tangent equation:
     $$
     \begin{aligned}
     y - 4 &= 9(x - 2) \\
     9x - y - 14 &= 0
     \end{aligned}
     $$
  3. Normal equation (\(m_N = -\frac{1}{9}\)):
     $$
     \begin{aligned}
     y - 4 &= -\frac{1}{9}(x - 2) \\
     9y - 36 &= -x + 2 \\
     x + 9y - 38 &= 0
     \end{aligned}
     $$

### Cases & Evidence
- **Number vs Function Gradient Error:** Never substitute the function \(f'(x)\) directly as \(m\) inside \(y - y_1 = m(x - x_1)\); \(m\) must be the numerical value \(f'(a)\) at the point of contact \((a, f(a))\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Exam Formatting:** Accepts equations in either gradient-intercept form \(y = mx + b\) or integer general form \(ax + by + c = 0\) unless one specific form is requested.

### Key Tension
Students sometimes evaluate the gradient at the wrong coordinate, forget to find \(y = f(a)\) after solving \(f'(a) = m\), or neglect the negative reciprocal when switching from tangent to normal.

### NESA Framing (`Solve`)
Distinguish problems where the *point of contact* on the curve is known from problems where an *external point* or *target gradient* is given.

## 2.5 Rates of change and rectilinear motion {#ma-c1-rates-rectilinear-motion}

- **Learn to:** Model practical rates of change using derivatives and analyse displacement \(x(t)\), velocity \(v(t)\), and acceleration \(a(t)\) along a straight line.
- **NESA Keywords:** `Calculate`, `Analyse`

Interpreting \(\frac{dQ}{dt}\) as the instantaneous rate of change connects calculus directly to physical quantities, letting derivatives track particle position, velocity sign reversals, and speeding up versus slowing down.

### Key Concepts

#### Rates of Change & Kinematics Hierarchy
- Instantaneous Rate Sign: A positive derivative (\(\frac{dQ}{dt} > 0\)) means \(Q\) is increasing; negative means decreasing; zero means an instantaneous pause.
- Kinematics Hierarchy: Velocity is the rate of change of displacement (\(v = \frac{dx}{dt} = \dot{x}\)), and acceleration is the rate of change of velocity (\(a = \frac{dv}{dt} = \dot{v}\)).
- Initial & Stationary Conditions: "Initially" means \(t = 0\); "at rest" or "reversing direction" requires \(v(t) = 0\) (with a sign change in \(v\) for direction reversal).
- Total Distance vs Displacement: Net displacement is \(x(t_2) - x(t_1)\), whereas total distance sums \(\|x(t_{k+1}) - x(t_k)\|\) across every rest time where \(v = 0\).

### Comparison: Velocity & Acceleration Sign Combinations in Rectilinear Motion
| Velocity \(v(t)\) & Acceleration \(a(t)\) | Direction of Motion | Speed Behaviour |
| --- | --- | --- |
| \(v > 0\) and \(a > 0\) (same sign) | Moving in the positive direction | Speeding up (moving faster positively) |
| \(v < 0\) and \(a < 0\) (same sign) | Moving in the negative direction | Speeding up (speed \(\|v\|\) is increasing) |
| \(v\) and \(a\) have opposite signs | Positive if \(v > 0\), negative if \(v < 0\) | Slowing down (decelerating toward a stop) |

### Key Examples, Laws & Formulas
- **[Formula] Rectilinear Motion Derivatives:**
  $$
  \begin{aligned}
  v(t) &= \frac{dx}{dt} = \dot{x} \\
  a(t) &= \frac{dv}{dt} = \ddot{x} \\
  \text{speed} &= |v(t)|
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Particle Reversals and Total Distance Travelled:** A particle moves with displacement \(x(t) = t^3 - 6t^2 + 9t + 2\text{ m}\) for \(t \ge 0\text{ s}\). Find total distance travelled and net displacement in the first \(4\text{ s}\).
  1. Velocity and acceleration:
     \(v(t) = 3t^2 - 12t + 9 = 3(t - 1)(t - 3)\)
     \(a(t) = 6t - 12\)
  2. Times momentarily at rest (\(v(t) = 0\)): \(t = 1\text{ s}\) and \(t = 3\text{ s}\)
  3. Positions at endpoints and stops:
     \(x(0) = 2,\; x(1) = 6,\; x(3) = 2,\; x(4) = 6\)
  4. Total distance vs net displacement:
     Total distance: \(|6 - 2| + |2 - 6| + |6 - 2| = 4 + 4 + 4 = 12\text{ m}\)
     Net displacement: \(x(4) - x(0) = 6 - 2 = 4\text{ m}\)

### Cases & Evidence
- **Negative Acceleration Does Not Always Mean Slowing Down:** When a particle moves left (\(v < 0\)) with negative acceleration (\(a < 0\)), its velocity becomes more negative so its speed \(\|v\|\) increases.

### Non-Legal & Stakeholder Context
- **[Framework] Scientific & Engineering Units Check:** Always attach compound units to rate answers, such as \(\text{m s}^{-1}\) for velocity, \(\text{m s}^{-2}\) for acceleration, or \(\text{L min}^{-1}\) for fluid flow.

### Key Tension
Students frequently compute \(x(t_2) - x(t_1)\) when asked for *total distance travelled* without splitting the interval at intermediate turning times where \(v(t) = 0\).

### NESA Framing (`Analyse`)
Solve \(v(t) = 0\) before computing any total distance over \([t_1, t_2]\), and compare the signs of \(v(t)\) and \(a(t)\) jointly whenever describing whether speed increases or decreases.
