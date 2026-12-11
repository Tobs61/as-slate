---
coursePart: "Year 12 · Differential Calculus (MA-C2 & MA-C3)"
weighting: "Year 12 Core Topic (~20% of HSC course)"
principalFocus: "Students extend differentiation to trigonometric and logarithmic functions, combine calculus rules on transcendental expressions, classify stationary points and concavity using first and second derivatives, sketch curves completely, and solve global extrema and applied optimisation problems."
themesAndChallenges:
  - "Differentiate sin x, cos x, tan x and composite trigonometric expressions accurately in radian measure"
  - "Differentiate ln x, ln[f(x)], and log_a x efficiently using logarithm laws to simplify products, quotients, and powers first"
  - "Apply first-derivative sign tests to determine intervals of increase/decrease and classify turning points vs horizontal inflections"
  - "Use second derivatives f''(x) to test concavity, verify points of inflection via sign change, and sketch full curves"
  - "Compare stationary points with domain endpoints to find absolute extrema and formulate verified optimisation models"
groups:
  - id: "c2-trig-log-exp-derivs"
    index: "01"
    title: "Derivatives of Trig, Log & Exp Functions (C2.1–C2.2)"
  - id: "c3-curve-optimisation"
    index: "02"
    title: "Curve Sketching & Optimisation (C3.1–C3.2)"
---

# 01. Derivatives of Trig, Log & Exp Functions (C2.1–C2.2) {#c2-trig-log-exp-derivs}

## 1.1 Derivatives of trigonometric functions {#ma-c2-trig-derivatives}

- **Learn to:** Derive and apply \(\frac{d}{dx}(\sin x) = \cos x\), \(\frac{d}{dx}(\cos x) = -\sin x\), and \(\frac{d}{dx}(\tan x) = \sec^2 x\) together with the chain rule for composite angles in radians.
- **NESA Keywords:** `Calculate`, `Prove`

Measuring angles in radians yields clean trigonometric derivatives where \(\sin x\) differentiates to \(\cos x\), \(\cos x\) introduces a negative sign to give \(-\sin x\), and \(\tan x\) differentiates via the quotient rule to \(\sec^2 x\).

### Key Concepts

#### Primary Trig Rules & Chain Extensions
- Sine & Cosine Rules: In radian measure, \(\frac{d}{dx}(\sin x) = \cos x\) and \(\frac{d}{dx}(\cos x) = -\sin x\).
- Tangent Derivative Proof: Writing \(\tan x = \frac{\sin x}{\cos x}\) and applying the quotient rule gives \(\frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} = \sec^2 x\).
- Composite Angle Chain Rule: Always multiply by \(f'(x)\): \(\frac{d}{dx}[\sin f(x)] = f'(x)\cos f(x)\), \(\frac{d}{dx}[\cos f(x)] = -f'(x)\sin f(x)\), and \(\frac{d}{dx}[\tan f(x)] = f'(x)\sec^2 f(x)\).
- Power Notation \(\sin^n x\): Rewrite \(\sin^n x\) as \((\sin x)^n\) before differentiating to give \(n(\sin x)^{n-1}\cos x\).

### Comparison: Trigonometric Differentiation Rules (x in Radians)
| Basic Function | Composite Form | Derivative Formula |
| --- | --- | --- |
| \(\sin x \to \cos x\) | \(y = \sin[f(x)]\) | \(\frac{dy}{dx} = f'(x)\cos[f(x)]\) |
| \(\cos x \to -\sin x\) | \(y = \cos[f(x)]\) | \(\frac{dy}{dx} = -f'(x)\sin[f(x)]\) |
| \(\tan x \to \sec^2 x\) | \(y = \tan[f(x)]\) | \(\frac{dy}{dx} = f'(x)\sec^2[f(x)] = \frac{f'(x)}{\cos^2[f(x)]}\) |

### Key Examples, Laws & Formulas
- **[Formula] Trigonometric Derivative Rules (Radian Measure):**
  $$
  \begin{aligned}
  \frac{d}{dx}[\sin f(x)] &= f'(x)\cos f(x) \\
  \frac{d}{dx}[\cos f(x)] &= -f'(x)\sin f(x) \\
  \frac{d}{dx}[\tan f(x)] &= f'(x)\sec^2 f(x)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Trig Chain Rule and Tangent Gradient:** Differentiate \(y = 2\sin(3x)\) and find the tangent gradient at \(x = \frac{\pi}{9}\); also differentiate \(y = \cos^3(2x)\).
  1. Differentiate \(y = 2\sin(3x)\) and substitute \(x = \frac{\pi}{9}\):
     $$
     \begin{aligned}
     \frac{dy}{dx} &= 6\cos(3x) \\
     m_T &= 6\cos\left(\frac{\pi}{3}\right) = 6\left(\frac{1}{2}\right) = 3
     \end{aligned}
     $$
  2. Rewrite \(y = [\cos(2x)]^3\) and apply the chain rule from outer power to inner cosine:
     $$
     \begin{aligned}
     \frac{dy}{dx} &= 3[\cos(2x)]^2 \cdot \left[-2\sin(2x)\right] \\
     &= -6\cos^2(2x)\sin(2x)
     \end{aligned}
     $$

### Cases & Evidence
- **Why Radians Are Mandatory:** Because \(\lim_{h \to 0}\frac{\sin h}{h} = 1\) holds *only* when \(h\) is in radians, differentiating \(\sin(x^\circ)\) in degrees would introduce an unwanted factor of \(\frac{\pi}{180}\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Reference Sheet:** Provides \(\frac{d}{dx}\sin f(x)\), \(\frac{d}{dx}\cos f(x)\), and \(\frac{d}{dx}\tan f(x)\), while expecting students to verify exact radian calculator mode during evaluation.

### Key Tension
Students frequently swap the negative signs between differentiation and integration, writing \(\frac{d}{dx}(\cos x) = \sin x\) instead of \(-\sin x\), or apply the chain rule to \(\sin(kx)\) without leaving \(kx\) unchanged inside the resulting trig ratio.

### NESA Framing (`Calculate`)
Check whether powers sit on the trig function (\(\sin^2 x\)) or on the angle (\(\sin(x^2)\)), and rewrite \(\sin^n u\) explicitly with outer parentheses before applying the chain rule.

## 1.2 Derivatives of logarithmic functions {#ma-c2-log-derivatives}

- **Learn to:** Differentiate \(\ln x\), composite natural logarithms \(\ln[f(x)]\), and general-base logarithms \(\log_a x\), using logarithm laws beforehand to simplify complex expressions.
- **NESA Keywords:** `Calculate`, `Simplify`

Differentiating a natural logarithm divides the inner derivative by the inner function itself, while expanding products, quotients, and powers using log laws first turns messy chain-quotient problems into elementary sums.

### Key Concepts

#### Natural Log Rule, General Bases & Pre-Simplification
- Natural Log Derivative: \(\frac{d}{dx}(\ln x) = \frac{1}{x}\) for \(x > 0\), coming directly from inverting \(y = e^x \implies \frac{dx}{dy} = e^y = x\).
- Composite Chain Rule: \(\frac{d}{dx}\ln[f(x)] = \frac{f'(x)}{f(x)}\) wherever \(f(x) > 0\).
- Constant Factor Cancellation: Notice \(\frac{d}{dx}\ln(kx) = \frac{k}{kx} = \frac{1}{x}\) for any \(k > 0\), because \(\ln(kx) = \ln k + \ln x\).
- General Base \(a > 0\): Applying change of base \(\log_a[f(x)] = \frac{\ln[f(x)]}{\ln a}\) gives \(\frac{d}{dx}\log_a[f(x)] = \frac{f'(x)}{f(x)\ln a}\).

### Comparison: Direct Chain Differentiation vs Log-Law Pre-Simplification
| Function | Method A (Direct Chain Rule) | Method B (Simplify Using Log Laws First) |
| --- | --- | --- |
| \(y = \ln(5x^3)\) | \(\frac{15x^2}{5x^3} = \frac{3}{x}\) | \(y = \ln 5 + 3\ln x \implies y' = \frac{3}{x}\) |
| \(y = \ln\left(\frac{e^{3x}}{\sqrt{x + 1}}\right)\) | Cumbersome quotient + root chain rule | \(y = 3x - \frac{1}{2}\ln(x + 1) \implies y' = 3 - \frac{1}{2(x + 1)}\) |
| \(y = \log_{10}(3x + 2)\) | Must convert base first | \(y = \frac{\ln(3x + 2)}{\ln 10} \implies y' = \frac{3}{(3x + 2)\ln 10}\) |

### Key Examples, Laws & Formulas
- **[Formula] Logarithmic Differentiation Formulas:**
  $$
  \begin{aligned}
  \frac{d}{dx}(\ln x) &= \frac{1}{x} \\
  \frac{d}{dx}\ln[f(x)] &= \frac{f'(x)}{f(x)} \\
  \frac{d}{dx}\log_a[f(x)] &= \frac{f'(x)}{f(x)\ln a}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Splitting Before Differentiating a Complex Logarithm:** Differentiate \(y = \ln\left(\frac{x^2 e^{3x}}{\sqrt{x + 1}}\right)\) for \(x > 0\).
  1. Expand using the product, quotient, and power log laws before differentiating:
     $$
     \begin{aligned}
     y &= 2\ln x + \ln(e^{3x}) - \frac{1}{2}\ln(x + 1) \\
     &= 2\ln x + 3x - \frac{1}{2}\ln(x + 1)
     \end{aligned}
     $$
  2. Differentiate cleanly term by term:
     $$\frac{dy}{dx} = \frac{2}{x} + 3 - \frac{1}{2(x + 1)}$$

### Cases & Evidence
- **Distinguishing \(\ln(x^n)\) From \((\ln x)^n\):** For \(\ln(x^3) = 3\ln x\), the derivative is \(\frac{3}{x}\); by contrast, for \((\ln x)^3\) the outer power chain rule applies first, yielding \(\frac{3(\ln x)^2}{x}\).

### Non-Legal & Stakeholder Context
- **[Framework] NESA Reference Sheet & Base Conversions:** Lists \(\frac{d}{dx}\ln f(x) = \frac{f'(x)}{f(x)}\); students should always convert \(\log_a x\) into \(\frac{\ln x}{\ln a}\) explicitly so the extra \(\ln a\) denominator factor is never dropped.

### Key Tension
Students often leave \(\ln\) inside the derivative answer, writing \(\frac{1}{\ln(x^2+1)}\) instead of \(\frac{2x}{x^2+1}\), or forget to divide by \(\ln a\) when differentiating base-\(2\) or base-\(10\) logarithms.

### NESA Framing (`Calculate`)
Scan the inside of any logarithm for products, fractions, or fractional powers and expand with log laws *before* writing \(\frac{dy}{dx}\), ensuring all domain constraints \(f(x) > 0\) remain satisfied.

## 1.3 Mixed differentiation rules and tangent/rate applications with transcendental functions {#ma-c2-combined-rules-tangents}

- **Learn to:** Combine power, exponential, logarithmic, and trigonometric derivatives within nested product, quotient, and chain problems, including solving rates and tangent problems.
- **NESA Keywords:** `Calculate`, `Solve`

HSC examination questions routinely pair exponential, logarithmic, and trigonometric factors together inside product, quotient, and composite structures, testing algebraic factoring precision and exact solution of transcendental equations.

### Key Concepts

#### Nested Differentiation & Null-Factor Transcendentals
- Damped Oscillations: Products such as \(y = e^{-kx}\sin(\omega x)\) model decaying oscillations via the product rule, letting \(e^{-kx}\) factor cleanly out of \(\frac{dy}{dx}\).
- Transcendental Quotients: In \(\frac{\ln x}{x}\) or \(\frac{e^{2x}}{\cos x}\), simplify common exponential or trig terms in the numerator before testing \(y' = 0\).
- Strict Positivity Shortcut: Because \(e^{g(x)} > 0\) for all real \(x\), solving \(e^{g(x)} H(x) = 0\) simplifies directly to \(H(x) = 0\) after stating \(e^{g(x)} \neq 0\).
- Radians & Exact Angles: Solve resulting trig gradient equations (such as \(\tan x = \sqrt{3}\) or \(\cos x = 0\)) carefully across the full specified domain.

### Comparison: Factoring Strategies in Mixed Derivatives
| Expression Structure | Differentiated Form | Clean Factored Form |
| --- | --- | --- |
| \(y = e^{-2x}\sin(3x)\) | \(-2e^{-2x}\sin(3x) + 3e^{-2x}\cos(3x)\) | \(e^{-2x}[3\cos(3x) - 2\sin(3x)]\) |
| \(y = \frac{\ln x}{x^2}\) | \(\frac{\frac{1}{x}(x^2) - (\ln x)(2x)}{x^4}\) | \(\frac{x(1 - 2\ln x)}{x^4} = \frac{1 - 2\ln x}{x^3}\) |
| \(y = \ln(\sec x + \tan x)\) | \(\frac{\sec x\tan x + \sec^2 x}{\sec x + \tan x}\) | \(\frac{\sec x(\tan x + \sec x)}{\sec x + \tan x} = \sec x\) |

### Key Examples, Laws & Formulas
- **[Formula] Mixed Product Identity With \(e^{kx}\):**
  $$\frac{d}{dx}\left[e^{kx}g(x)\right] = e^{kx}\left[g'(x) + k\,g(x)\right]$$
- **[Worked Example] Worked Example: Instantaneous Rate on a Damped Harmonic Wave:** Find \(\frac{dy}{dx}\) for \(y = e^{-2x}\sin(3x)\) and evaluate the tangent gradient at \(x = 0\).
  1. Identify product factors \(u = e^{-2x}\) (\(u' = -2e^{-2x}\)) and \(v = \sin(3x)\) (\(v' = 3\cos(3x)\)).
  2. Apply the product rule and factor out \(e^{-2x}\):
     $$
     \begin{aligned}
     \frac{dy}{dx} &= -2e^{-2x}\sin(3x) + 3e^{-2x}\cos(3x) \\
     &= e^{-2x}\left[3\cos(3x) - 2\sin(3x)\right]
     \end{aligned}
     $$
  3. Substitute \(x = 0\):
     $$
     \begin{aligned}
     \left.\frac{dy}{dx}\right|_{x=0} &= e^0\left[3\cos 0 - 2\sin 0\right] \\
     &= 3
     \end{aligned}
     $$

### Cases & Evidence
- **Solving \(A\sin x + B\cos x = 0\) Without Squaring:** When setting \(-2\sin(3x) + 3\cos(3x) = 0\) for stationary points, divide by \(\cos(3x)\) (after checking \(\cos(3x) = 0\) is not a solution) to convert immediately to \(\tan(3x) = \frac{3}{2}\) rather than squaring and introducing false quadrant roots.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Exam Practice:** Combines Part C2 derivatives with C3 stationary-point hunting, expecting clean justification whenever a non-zero factor like \(e^x\) or \(\sec^2 x\) is divided out.

### Key Tension
Students often lose marks by cancelling trigonometric factors like \(\cos x\) when solving equations, missing genuine solutions where \(\cos x = 0\), or forgetting inner chain constants inside \(\cos(kx)\) or \(e^{-kx}\).

### NESA Framing (`Solve`)
Always factor expressions completely before setting \(\frac{dy}{dx} = 0\), rather than cancelling variable factors across both sides of an equation.

# 02. Curve Sketching & Optimisation (C3.1–C3.2) {#c3-curve-optimisation}

## 2.1 Increasing, decreasing curves and stationary points via the first derivative {#ma-c3-increasing-decreasing-stationary}

- **Learn to:** Find intervals where a function is increasing or decreasing, locate all stationary points where \(f'(x) = 0\), and classify them using the first-derivative sign test.
- **NESA Keywords:** `Calculate`, `Analyse`

Solving \(f'(x) = 0\) identifies candidate turning and terrace points, while a sign table of \(f'(x)\) immediately on the left and right of each critical value distinguishes local maxima, local minima, and horizontal points of inflection.

### Key Concepts

#### Monotonicity & First-Derivative Sign Classification
- Increasing vs Decreasing Intervals: A differentiable curve is increasing where \(f'(x) > 0\) and decreasing where \(f'(x) < 0\).
- Stationary Condition: Stationary points occur wherever \(f'(c) = 0\), meaning the tangent line is horizontal.
- Turning Points (Sign Change): Changing from \(f' > 0\) to \(f' < 0\) produces a local maximum; changing from \(f' < 0\) to \(f' > 0\) produces a local minimum.
- Horizontal Inflection (No Sign Change): When \(f'(c) = 0\) and \(f'(x)\) keeps the same sign on both sides of \(c\), \((c, f(c))\) is a horizontal point of inflection.

### Comparison: First-Derivative Sign Test Outcomes Around x = c (Where f'(c) = 0)
| Slope Before \(c\) (\(x < c\)) | Slope At \(c\) | Slope After \(c\) (\(x > c\)) | Nature of Stationary Point |
| --- | --- | --- | --- |
| \(f'(x) > 0\) (rising) | \(f'(c) = 0\) | \(f'(x) < 0\) (falling) | Local (relative) maximum |
| \(f'(x) < 0\) (falling) | \(f'(c) = 0\) | \(f'(x) > 0\) (rising) | Local (relative) minimum |
| Same sign (\(+\) and \(+\), or \(-\) and \(-\)) | \(f'(c) = 0\) | Unchanged sign | Horizontal point of inflection |

### Key Examples, Laws & Formulas
- **[Formula] Monotonicity & Critical Inequalities:**
  $$
  \begin{aligned}
  f'(x) > 0 &\implies \text{increasing} \\
  f'(x) < 0 &\implies \text{decreasing} \\
  f'(x) = 0 &\implies \text{stationary}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Separating a Horizontal Inflection From a Minimum:** Find and classify all stationary points of \(f(x) = x^4 - 4x^3\).
  1. Differentiate and factorise \(f'(x) = 0\):
     $$
     \begin{aligned}
     f'(x) &= 4x^3 - 12x^2 \\
     &= 4x^2(x - 3) = 0 \implies x = 0 \text{ or } x = 3
     \end{aligned}
     $$
  2. Test gradient signs around \(x = 0\):
     $$
     \begin{aligned}
     f'(-1) &= -16 < 0 \\
     f'(1) &= -8 < 0
     \end{aligned}
     $$
     No sign change occurs, so \((0, 0)\) is a horizontal point of inflection.
  3. Test gradient signs around \(x = 3\):
     $$
     \begin{aligned}
     f'(2) &= -16 < 0 \\
     f'(4) &= 64 > 0
     \end{aligned}
     $$
     Gradient shifts from negative to positive, so \((3, -27)\) is a local minimum.

### Cases & Evidence
- **Critical Values Where f' Is Undefined:** Always check domain exclusions (such as vertical asymptotes or cusps like \(x = 0\) on \(x^{2/3}\)) when splitting the number line for sign testing, because slope signs can jump across discontinuities too.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Marking Standards:** Requires explicit left-and-right test values in a gradient table (with numerical signs or values shown) whenever justifying classification via the first derivative.

### Key Tension
Students often test points too far apart, jumping past *another* root or asymptote of \(f'(x)\), or assume every stationary point where \(f''(c) = 0\) must automatically be an inflection without checking sign changes.

### NESA Framing (`Analyse`)
Pick test values strictly *between* consecutive critical values of \(f'(x)\) (and any asymptotes), and evaluate the factored form of \(f'(x)\) to read signs directly without arithmetic errors.

## 2.2 Second derivative, concavity, and points of inflection {#ma-c3-concavity-inflection}

- **Learn to:** Compute second derivatives \(f''(x)\), identify concave up and concave down regions, apply the second-derivative test for stationary points, and prove points of inflection via concavity sign changes.
- **NESA Keywords:** `Calculate`, `Prove`

The second derivative \(f''(x)\) measures the rate at which the gradient itself changes, linking curve bending (concavity) to faster classification of stationary points and rigorous detection of inflection points.

### Key Concepts

#### Concavity, Second-Derivative Test & Inflections
- Second Derivative Notation: Differentiating \(f'(x)\) gives \(f''(x) = \frac{d^2y}{dx^2} = y''\).
- Geometric Concavity: Where \(f''(x) > 0\), tangent slopes increase left-to-right so the curve bends upward (concave up, cup-shaped); where \(f''(x) < 0\), it bends downward (concave down, cap-shaped).
- Second-Derivative Stationary Test: Given \(f'(c) = 0\), \(f''(c) < 0\) confirms a local maximum while \(f''(c) > 0\) confirms a local minimum.
- Inflection Sign-Change Requirement: A point \((c, f(c))\) is a point of inflection if and only if \(f''(x)\) *changes sign* across \(x = c\) (merely finding \(f''(c) = 0\) is insufficient).

### Comparison: Second-Derivative Values vs Curve Geometry
| Derivative Conditions | Geometric Meaning | Special Caution |
| --- | --- | --- |
| \(f'(c) = 0\) and \(f''(c) > 0\) | Local minimum (concave up trough) | Conclusive immediately |
| \(f'(c) = 0\) and \(f''(c) < 0\) | Local maximum (concave down peak) | Conclusive immediately |
| \(f'(c) = 0\) and \(f''(c) = 0\) | Inconclusive, must test signs! | Could be max, min (e.g. \(x^4\)), or horizontal inflection (e.g. \(x^3\)) |
| \(f''(c) = 0\) AND \(f''\) changes sign | Confirmed point of inflection | Stationary only if \(f'(c) = 0\) as well |

### Key Examples, Laws & Formulas
- **[Formula] Concavity & Second-Derivative Tests:**
  $$
  \begin{aligned}
  f''(x) > 0 &\implies \text{concave up} \\
  f''(x) < 0 &\implies \text{concave down} \\
  \Delta\operatorname{sgn}(f'') \neq 0 &\implies \text{point of inflection}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Contrast Between y = x^4 and a True Cubic Inflection:** Compare \(g(x) = x^4\) at \(x = 0\) against \(f(x) = x^3 - 6x^2 + 9x + 1\) at \(x = 2\).
  1. For \(g(x) = x^4\): \(g'(0) = 0\) and \(g''(0) = 0\), yet checking signs on \(g''(x) = 12x^2\) gives:
     $$
     \begin{aligned}
     g''(-1) &= 12 > 0 \\
     g''(1) &= 12 > 0
     \end{aligned}
     $$
     Concavity never changes sign, so \((0, 0)\) is a local minimum, not an inflection.
  2. For \(f(x) = x^3 - 6x^2 + 9x + 1\): solve \(f''(x) = 6x - 12 = 0 \implies x = 2\) and test concavity signs:
     $$
     \begin{aligned}
     f''(1) &= -6 < 0 \quad (\text{concave down}) \\
     f''(3) &= 6 > 0 \quad (\text{concave up})
     \end{aligned}
     $$
     Because concavity changes sign across \(x = 2\), \((2, 3)\) is a true point of inflection.

### Cases & Evidence
- **Tangent Crossing Behaviour at Inflections:** At any point of inflection, the tangent line crosses cleanly from one side of the curve to the other; at ordinary turning points, the curve stays entirely on one side of its horizontal tangent.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Marking Criteria:** Deducts the final justification mark if a student solves \(f''(x) = 0\) for an inflection point without demonstrating a sign change in \(f''(x)\) (or \(f'\) local extremum) across that point.

### Key Tension
Students frequently assume \(f''(c) = 0\) guarantees an inflection point, failing on flat-bottomed curves like \(y = x^4\), or conclude "no solution" whenever the second-derivative test gives \(f''(c) = 0\) instead of falling back to the first-derivative sign table.

### NESA Framing (`Analyse`)
Use \(f''(c)\) to classify stationary points swiftly whenever it is easy to differentiate twice; fall back immediately to a first-derivative table if \(f''(c) = 0\) or if \(f''(x)\) becomes messy.

## 2.3 Complete curve sketching using calculus and asymptotes {#ma-c3-curve-sketching}

- **Learn to:** Synthesise domain restrictions, intercepts, symmetry, limits/asymptotes, stationary points, and concavity into accurate, fully labelled calculus curve sketches.
- **NESA Keywords:** `Sketch`, `Analyse`

Calculus curve sketching merges algebraic function features from Year 11, domain, intercepts, parity, and asymptotes, with stationary and inflection coordinates from \(f'(x)\) and \(f''(x)\) to produce exact global geometry.

### Key Concepts

#### Systematic 6-Step Calculus Sketching Pipeline
- Step 1: Domain & Intercepts: Identify excluded values (denominators, square roots, logs) and solve \(f(0)\) and \(f(x) = 0\).
- Step 2: Symmetry & Asymptotes: Check even/odd parity, locate vertical asymptotes at denominator zeros, and evaluate limits as \(x \to \pm\infty\).
- Step 3: Stationary Points: Solve \(f'(x) = 0\) and classify every critical point as max, min, or horizontal inflection.
- Step 4: Concavity & Inflections: Solve \(f''(x) = 0\), test concavity signs on each sub-interval, and mark inflection coordinates cleanly.

### Comparison: Asymptote & Behaviour Guide for Non-Polynomial Curves
| Curve Type | Typical End Behaviour | Key Sketch Check |
| --- | --- | --- |
| Polynomial \(P(x)\) | Controlled by leading term \(a_n x^n\) as \(x \to \pm\infty\) | Smooth everywhere, no asymptotes; label all intercepts, extrema, inflections |
| Exponential Product \(x^n e^{-x}\) | \(x \to +\infty \implies y \to 0^+\) (exp decay dominates) | Check \(x \to -\infty\) sign carefully via power parity |
| Rational Function \(\frac{P(x)}{Q(x)}\) | Vertical asymptotes where \(Q(x) = 0\); horizontal via degree ratio | Test sign of \(f(x)\) on both sides of vertical asymptotes |

### Key Examples, Laws & Formulas
- **[Formula] Dominant Asymptotic Exponential Limits:**
  $$
  \begin{aligned}
  \lim_{x \to \infty} x^n e^{-x} &= 0 \\
  \lim_{x \to \infty} \frac{\ln x}{x} &= 0
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Full Calculus Profile of a Quartic:** Analyse all intercepts, stationary points, and inflection points for \(y = 3x^4 - 4x^3 = x^3(3x - 4)\).
  1. Intercepts: \(y = 0\) at \((0, 0)\) and \(\left(\frac{4}{3}, 0\right)\).
  2. Stationary points via \(y'\):
     $$y' = 12x^3 - 12x^2 = 12x^2(x - 1) = 0 \implies x = 0, \; x = 1$$
     Coordinates are \((0, 0)\) and \((1, -1)\).
  3. Concavity and inflections via \(y''\):
     $$y'' = 36x^2 - 24x = 12x(3x - 2) = 0 \implies x = 0, \; x = \frac{2}{3}$$
     Testing signs gives concave up on \((-\infty, 0)\), concave down on \(\left(0, \frac{2}{3}\right)\), and concave up on \(\left(\frac{2}{3}, \infty\right)\).
  4. Summary classification: \((0, 0)\) is a horizontal inflection, \(\left(\frac{2}{3}, -\frac{16}{27}\right)\) is an oblique inflection, and \((1, -1)\) is a local minimum since \(y''(1) = 12 > 0\).

### Cases & Evidence
- **Asymptotic Approach vs Crossing:** Curves can cross horizontal asymptotes at finite \(x\) (such as \(y = x e^{-x}\) hitting \(y = 0\) at \(x = 0\)), whereas graphs can *never* cross vertical asymptotes outside their domain.

### Non-Legal & Stakeholder Context
- **[Framework] HSC Curve-Sketching Precision Rules:** Marks are awarded for shape continuity, asymptote dashed lines, exact coordinate labels (including \(e\) or surds), and correct concavity transitions rather than artistic grid accuracy.

### Key Tension
Students often sketch functions passing smoothly *across* vertical domain holes, overlook horizontal asymptotes as \(x \to \infty\), or draw flat turning points instead of smooth parabolic extrema and inflections.

### NESA Framing (`Sketch`)
Draw dashed asymptotes first, plot intercepts and turning/inflection dots clearly with exact \((x, y)\) coordinates, and verify that your drawn curve bends in agreement with \(f''(x)\) between every labelled point.

## 2.4 Absolute (global) maxima and minima on closed intervals {#ma-c3-global-extrema}

- **Learn to:** Distinguish global (absolute) extrema from local extrema, and determine global maximum and minimum values of continuous functions on closed intervals \([a, b]\).
- **NESA Keywords:** `Calculate`, `Compare`

Over a closed bounded interval \([a, b]\), the highest and lowest values of a continuous curve occur either at interior critical points or directly at the boundary endpoints \(x = a\) and \(x = b\).

### Key Concepts

#### Closed-Interval Endpoint Comparison
- Global vs Local Distinction: A local maximum only beats nearby points, whereas the global maximum is the single largest \(y\)-value across the entire specified domain.
- Candidates Principle: Every absolute extremum of a continuous function on \([a, b]\) must occur at (1) an interior stationary point \(f'(c) = 0\), (2) a corner/cusp where \(f'\) is undefined, or (3) an endpoint \(x = a\) or \(x = b\).
- Filtering Outside Roots: Discard any solution of \(f'(x) = 0\) that falls strictly *outside* \([a, b]\) before evaluating candidates.
- Endpoint Dominance: Monotonic curves or steep cubics frequently attain their absolute extremes at \(x = a\) or \(x = b\) rather than at any turning point.

### Comparison: Local Extrema vs Global Extrema on [a, b]
| Feature | Local (Relative) Extremum | Global (Absolute) Extremum on \([a, b]\) |
| --- | --- | --- |
| Domain Scope | Open neighbourhood around \(x = c\) | Entire interval \(a \le x \le b\) |
| Can Occur at Endpoints? | No (NESA convention uses interior \(f'(c) = 0\)) | Yes, very commonly at \(x = a\) or \(x = b\) |
| Selection Method | First- or second-derivative classification | Direct numerical comparison of all valid candidates \(f(c), f(a), f(b)\) |

### Key Examples, Laws & Formulas
- **[Formula] Closed-Interval Global Extrema Test on \([a, b]\):**
  $$
  \begin{aligned}
  \max_{[a,b]} f &= \max\left\{f(a), \, f(b), \, f(c_i)\right\} \\
  \min_{[a,b]} f &= \min\left\{f(a), \, f(b), \, f(c_i)\right\} \quad (f'(c_i) = 0)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Why Endpoints Outrank Turning Points:** Find the absolute maximum and minimum of \(f(x) = x^3 - 3x + 1\) on \([-2, 3]\).
  1. Locate interior stationary points:
     $$f'(x) = 3x^2 - 3 = 0 \implies x = -1, \; x = 1 \quad (\text{both inside } [-2, 3])$$
  2. Evaluate \(f(x)\) at both stationary points and both domain endpoints:
     $$
     \begin{aligned}
     f(-2) &= -1 \\
     f(-1) &= 3 \quad (\text{local max}) \\
     f(1) &= -1 \quad (\text{local min}) \\
     f(3) &= 19
     \end{aligned}
     $$
  3. Compare candidate values: global maximum is \(19\) (at endpoint \(x = 3\)), while global minimum is \(-1\) (attained at both \(x = -2\) and \(x = 1\)).

### Cases & Evidence
- **Open-Interval Boundedness Warning:** On an open interval \((a, b)\) or infinite domain \((-\infty, \infty)\), endpoints do not belong to the domain, so curves like \(y = x^3\) or \(y = \frac{1}{x}\) on \((0, 1)\) may have *no* global maximum or minimum at all.

### Non-Legal & Stakeholder Context
- **[Framework] Value vs Location Wording:** Note carefully whether an HSC question asks for the "maximum *value* of \(f(x)\)" (the \(y\)-coordinate) or the "*point/value of \(x\)* where it occurs".

### Key Tension
Students routinely find the local maximum via \(f'(x) = 0\), verify \(f''(c) < 0\), and stop immediately, forgetting to evaluate \(f(a)\) and \(f(b)\) to see whether an endpoint climbs higher.

### NESA Framing (`Calculate`)
List all interior stationary \(x\)-values in \([a, b]\) together with \(a\) and \(b\) in one summary table of exact \(f(x)\) values, then state both the extreme value and the \(x\)-coordinate(s) where it occurs.

## 2.5 Applied geometrical and practical optimisation problems {#ma-c3-optimisation}

- **Learn to:** Formulate a single-variable objective function from geometric or practical constraints, find its optimal stationary value, and prove mathematically that it yields a maximum or minimum.
- **NESA Keywords:** `Solve`, `Justify`

Applied optimisation turns real-world area, volume, cost, or distance constraints into a single-variable calculus problem where proving the nature of the stationary point is essential to earn full marks.

### Key Concepts

#### Constraint Elimination & Nature Verification
- Dual-Equation Setup: Identify the **constraint** (fixed volume, perimeter, cost, or curve equation) and the **objective** quantity to maximise or minimise.
- Single-Variable Substitution: Rearrange the constraint to eliminate the secondary variable so the objective depends on one variable \(x\) over a stated physical domain (e.g. \(x > 0\)).
- Critical Derivative Solving: Solve \(Q'(x) = 0\) and retain only roots inside the valid physical domain.
- Mandatory Verification Step: Always prove the critical root is truly a max or min using \(Q''(x)\) or a first-derivative sign table, then re-read the prompt to answer the exact question asked.

### Comparison: Standard Constraint-to-Objective Templates
| Problem Family | Typical Constraint Equation | Resulting Single-Variable Target |
| --- | --- | --- |
| Fenced Rectangular Enclosure | Perimeter \(2x + y = L\) (against a wall) | Area \(A(x) = x(L - 2x)\) |
| Open Square-Base Box | Fixed surface area \(x^2 + 4xh = S\) | Volume \(V(x) = \frac{x(S - x^2)}{4}\) |
| Closed Cylinder Can | Fixed volume \(\pi r^2 h = V_0\) | Surface area \(S(r) = 2\pi r^2 + \frac{2V_0}{r}\) |
| Minimum Distance to Curve | Point lies on \(y = f(x)\) | Minimise squared distance \(D^2 = (x - a)^2 + (f(x) - b)^2\) |

### Key Examples, Laws & Formulas
- **[Formula] Optimisation Verification Workflow:**
  $$
  \begin{aligned}
  \text{1. Eliminate variable via constraint} &\implies Q(x) \\
  \text{2. Solve stationary equation} &\implies Q'(x_0) = 0 \\
  \text{3. Verify extremum nature} &\implies Q''(x_0) < 0 \text{ (max) or } Q''(x_0) > 0 \text{ (min)}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Maximum Volume of an Open Square-Base Box:** An open-top rectangular box with a square base of side \(x\text{ cm}\) and height \(h\text{ cm}\) uses \(108\text{ cm}^2\) of cardboard. Find the maximum possible volume.
  1. Express \(h\) in terms of \(x\) from the surface-area constraint \(x^2 + 4xh = 108\):
     $$h = \frac{108 - x^2}{4x} \qquad (0 < x < \sqrt{108})$$
  2. Substitute into the volume objective \(V = x^2 h\):
     $$V(x) = x^2\left(\frac{108 - x^2}{4x}\right) = 27x - \frac{1}{4}x^3$$
  3. Solve \(V'(x) = 0\) for \(x > 0\):
     $$
     \begin{aligned}
     V'(x) = 27 - \frac{3}{4}x^2 &= 0 \\
     x^2 &= 36 \implies x = 6\text{ cm}
     \end{aligned}
     $$
  4. Verify maximum using \(V''(x)\) and state final volume:
     $$
     \begin{aligned}
     V''(x) &= -\frac{3}{2}x \implies V''(6) = -9 < 0 \quad (\text{maximum}) \\
     V(6) &= 27(6) - \frac{1}{4}(216) = 108\text{ cm}^3 \quad (h = 3\text{ cm})
     \end{aligned}
     $$

### Cases & Evidence
- **Minimising Squared Distance Instead of Square Root:** When minimising distance \(D = \sqrt{g(x)}\), since \(D > 0\) and \(\sqrt{u}\) increases strictly, minimising \(D^2 = g(x)\) locates the exact same optimal \(x\)-value with far cleaner polynomial differentiation.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Show-That Scaffolding:** Multi-part HSC optimisation questions usually place "Show that \(S(r) = \dots\)" in part (a) so students who stumble on geometry can still earn full calculus marks in part (b).

### Key Tension
Students frequently lose two crucial marks: omitting the \(Q''(x)\) or sign-table proof that their stationary point is indeed a maximum/minimum, and giving \(x\) instead of the requested maximum volume, minimum cost, or secondary dimension \(h\).

### NESA Framing (`Justify`)
Always state the physical domain restriction (e.g. \(r > 0\)) to justify discarding negative roots of \(Q'(x) = 0\), explicitly compute \(Q''(r_0)\), and conclude in words with proper units.
