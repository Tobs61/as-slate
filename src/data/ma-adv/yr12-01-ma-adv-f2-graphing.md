---
coursePart: "Year 12 · Graphing Techniques (MA-F2)"
weighting: "Year 12 Core Topic (~15% of HSC Mathematics Advanced course)"
principalFocus: "Students examine how translations, reflections, dilations, absolute values, reciprocals, powers, roots, and algebraic combinations transform graphs, and apply graphical reasoning to solve equations and inequations."
themesAndChallenges:
  - "Predict how parameters k, a, b, and c transform key features, intercepts, and asymptotes of y = k f(a(x - b)) + c"
  - "Apply correct order of transformations and coordinate-mapping rules to parabolas, cubics, hyperbolas, and circles"
  - "Sketch y = |f(x)|, y = f(|x|), y = 1/f(x), y = [f(x)]^2, and y = sqrt(f(x)) from an arbitrary graph y = f(x)"
  - "Combine curves via addition, subtraction, and multiplication of ordinates to determine zeros, domain, and end behaviour"
  - "Solve parameter-dependent equations and non-linear or rational inequations using intersections and sign analysis"
groups:
  - id: "f2-transformations"
    index: "01"
    title: "Transformations of Functions"
  - id: "f2-further-graphs"
    index: "02"
    title: "Combined, Reciprocal & Further Graphs"
---

# 01. Transformations of Functions {#f2-transformations}

## 1.1 Vertical and horizontal translations of graphs {#ma-f2-translations}

- **Learn to:** Examine vertical and horizontal translations y = f(x) + c and y = f(x - b), and determine the resulting domain, range, intercepts, and asymptotes.
- **NESA Keywords:** `Describe`, `Sketch`, `Solve`

Translations shift every point on a curve by a constant vector without altering its shape, orientation, or steepness.

### Key Concepts

#### Vector Shifts & Parameter Direction
- Vertical Shift Rule: Adding \(c\) in \(y = f(x) + c\) moves the graph \(c\) units up if \(c > 0\) or \(|c|\) units down if \(c < 0\).
- Horizontal Shift Rule: Replacing \(x\) with \(x - b\) in \(y = f(x - b)\) shifts right by \(b\) when \(b > 0\) and left when \(b < 0\).
- Coordinate Mapping: Each original point \((x, y)\) maps to \((x + b, y + c)\) under \(y - c = f(x - b)\).
- Asymptote & Feature Tracking: Vertical asymptotes and turning-point \(x\)-values shift by \(b\), while horizontal asymptotes and range shift by \(c\).

### Comparison: Comparing Horizontal and Vertical Translations
| Equation Form | Direction & Magnitude | Invariant & Shifted Features |
| --- | --- | --- |
| \(y = f(x) + c\) | Up \(c\) units (\(c > 0\)); down \(\|c\|\) units (\(c < 0\)) | Domain unchanged; range shifts by \(+c\); zeros generally move |
| \(y = f(x - b)\) | Right \(b\) units (\(b > 0\)); left \(\|b\|\) units (\(b < 0\)) | Range unchanged; domain and roots shift by \(+b\); \(y\)-intercept becomes \(f(-b)\) |
| \(y = f(x - b) + c\) | Combined translation vector \(\binom{b}{c}\) | Shape congruent to \(y = f(x)\); vertex or centre shifts from \((0,0)\) to \((b, c)\) |

### Key Examples, Laws & Formulas
- **[Formula] General Translation Mapping:**
  $$
  \begin{aligned}
  y &= f(x - b) + c \iff y - c = f(x - b) \\
  (x, y) &\mapsto (x + b,\; y + c)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Shifting Domain, Range & Intercepts:** Given \(f(x) = \sqrt{x}\) with domain \([0, \infty)\) and range \([0, \infty)\), find the features of \(g(x) = \sqrt{x + 4} - 3\).
  1. Identify translation vector: \(y + 3 = f(x - (-4)) \implies 4\) units left, \(3\) units down
  2. Shifted endpoint & intervals: \((0, 0) \mapsto (-4, -3)\); domain \([-4, \infty)\); range \([-3, \infty)\)
  3. Recalculate intercepts:
     \(y\)-intercept: \(g(0) = \sqrt{4} - 3 = -1 \implies (0, -1)\)
     \(x\)-intercept: \(\sqrt{x + 4} = 3 \implies x + 4 = 9 \implies x = 5 \implies (5, 0)\)

### Cases & Evidence
- **Finding Intercepts After Translation:** After shifting \(y = f(x)\) to \(y = f(x - b) + c\), always recalculate the \(y\)-intercept as \(f(-b) + c\) and solve \(f(x - b) = -c\) for new \(x\)-intercepts rather than translating old intercepts directly.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Mathematics Advanced Marking Guidelines:** Sketches of translated curves must label the new coordinates of key anchor points, transformed asymptotes, and recalculated intercepts.

### Key Tension
Students frequently shift \(y = f(x + 3)\) three units to the right instead of left, forgetting that \(x + 3 = 0\) occurs when \(x = -3\).

### NESA Framing (`Sketch`)
Rewrite every translation in the form \(y - c = f(x - b)\) to read the shift vector \((b, c)\) without sign errors, then recompute axial intercepts explicitly.

## 1.2 Reflections in the axes, origin, and the line y = x {#ma-f2-reflections}

- **Learn to:** Describe and sketch graphs obtained by reflecting y = f(x) in the x-axis, y-axis, origin, and the line y = x.
- **NESA Keywords:** `Describe`, `Sketch`

Reflections flip a curve across a coordinate axis, the origin, or the diagonal y = x by negating outputs, inputs, or swapping variables.

### Key Concepts

#### Four Core Reflection Transformations
- x-Axis Reflection: Negating the output in \(y = -f(x)\) maps \((x, y) \mapsto (x, -y)\), keeping \(x\)-intercepts fixed.
- y-Axis Reflection: Replacing \(x\) with \(-x\) in \(y = f(-x)\) maps \((x, y) \mapsto (-x, y)\), leaving the \(y\)-intercept fixed.
- Origin Rotation: Applying \(y = -f(-x)\) reflects in both axes, mapping \((x, y) \mapsto (-x, -y)\) equivalent to \(180^\circ\) rotation.
- Inverse Line Flip: Swapping variables to \(x = f(y)\) reflects across \(y = x\), mapping \((x, y) \mapsto (y, x)\) and interchanging domain and range.

### Comparison: Summary of Graphical Reflections
| Transformation | Coordinate Rule | Fixed / Invariant Points |
| --- | --- | --- |
| \(y = -f(x)\) (across \(x\)-axis) | \((x, y) \mapsto (x, -y)\) | All \(x\)-intercepts where \(y = 0\) |
| \(y = f(-x)\) (across \(y\)-axis) | \((x, y) \mapsto (-x, y)\) | The \(y\)-intercept \((0, f(0))\) if defined; entire curve if \(f\) is even |
| \(y = -f(-x)\) (in the origin) | \((x, y) \mapsto (-x, -y)\) | Origin \((0, 0)\) if on curve; entire curve if \(f\) is odd |
| \(x = f(y)\) (across \(y = x\)) | \((x, y) \mapsto (y, x)\) | Any point on the line \(y = x\) where \(f(x) = x\) |

### Key Examples, Laws & Formulas
- **[Formula] Reflection & Symmetry Identities:**
  $$
  \begin{aligned}
  \text{Even:} &\quad f(-x) = f(x) \\
  \text{Odd:} &\quad -f(-x) = f(x) \\
  \text{Inverse relation:} &\quad (a, b) \in f \iff (b, a) \in x = f(y)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Domain & Intercepts Under Axis Reflections:** Let \(f(x) = \sqrt{4 - x}\) (domain \((-\infty, 4]\), range \([0, \infty)\)). Find domain, range, and \(x\)-intercept for \(y = f(-x)\) and \(y = -f(x)\).
  1. Reflection across \(y\)-axis (\(y = f(-x) = \sqrt{4 + x}\)):
     Domain flips to \([-4, \infty)\), range stays \([0, \infty)\), \(x\)-intercept \((-4, 0)\)
  2. Reflection across \(x\)-axis (\(y = -f(x) = -\sqrt{4 - x}\)):
     Domain stays \((-\infty, 4]\), range flips to \((-\infty, 0]\), \(x\)-intercept \((4, 0)\)

### Cases & Evidence
- **Maxima, Minima & Concavity Under -f(x):** Reflecting \(y = f(x)\) in the \(x\)-axis turns every local maximum \((a, M)\) into a local minimum \((a, -M)\) and reverses concavity, whereas reflecting in the \(y\)-axis preserves local maximum/minimum classification while negating \(x\)-coordinates.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Mathematics Advanced Exam Committee:** Expects clear preservation of symmetry properties and accurate reversal of domain/range intervals when reflecting endpoints.

### Key Tension
Students often confuse \(y = -f(x)\) with \(y = f(-x)\), or reflect across \(y = x\) without noting that a many-to-one curve becomes a non-function relation unless its domain is restricted.

### NESA Framing (`Sketch`)
Test three anchor points, intercepts, endpoints, and extrema, under the exact coordinate map before drawing the reflected branch.

## 1.3 Vertical and horizontal dilations of curves {#ma-f2-dilations}

- **Learn to:** Determine the geometric effect of vertical dilation y = k f(x) and horizontal dilation y = f(ax), including scale factors and coordinate mappings.
- **NESA Keywords:** `Describe`, `Sketch`

Dilations stretch or compress a curve perpendicular to an axis, multiplying y-values by k vertically or dividing x-values by a horizontally.

### Key Concepts

#### Scale Factors & Axis Orientation
- Vertical Dilation: Writing \(y = k f(x)\) (\(k > 0\)) stretches vertically by factor \(k\), mapping \((x, y) \mapsto (x, ky)\).
- Horizontal Reciprocal Factor: Replacing \(x\) with \(ax\) in \(y = f(ax)\) (\(a > 0\)) scales horizontally by factor \(\frac{1}{a}\).
- Compression vs Expansion: Horizontal scaling compresses toward the \(y\)-axis when \(a > 1\) and expands away when \(0 < a < 1\).
- Invariant Intercepts: Vertical scaling preserves \(x\)-intercepts, whereas horizontal scaling preserves the \(y\)-intercept \((0, f(0))\).

### Comparison: Vertical vs Horizontal Dilation Rules
| Equation Form | Scale Factor & Direction | Effect on Key Features |
| --- | --- | --- |
| \(y = k f(x)\), \(k > 0\) | Vertical factor \(k\) away from \(x\)-axis | \((x, y) \mapsto (x, ky)\); domain and \(x\)-intercepts unchanged; range scales by \(k\) |
| \(y = f(ax)\), \(a > 0\) | Horizontal factor \(\frac{1}{a}\) away from \(y\)-axis | \((x, y) \mapsto \left(\frac{x}{a}, y\right)\); range and \(y\)-intercept unchanged; domain scales by \(\frac{1}{a}\) |
| Negative \(k\) or \(a\) | Dilation factor \(\|k\|\) or \(\frac{1}{\|a\|}\) plus reflection | Split into positive dilation followed by reflection in the relevant axis |

### Key Examples, Laws & Formulas
- **[Formula] Dilation Equations & Point Mapping:**
  $$
  \begin{aligned}
  y &= k f(ax) \iff \frac{y}{k} = f(ax) \\
  (x, y) &\mapsto \left(\frac{x}{a},\; k y\right) \quad (a, k \neq 0)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Resolving Dilations on Parabolas & Semicircles:** Start with the upper semicircle \(f(x) = \sqrt{9 - x^2}\) (domain \([-3, 3]\), range \([0, 3]\)) and determine the features of \(y = 2f(3x) = 2\sqrt{9 - 9x^2}\).
  1. Identify dilations: Horizontal scale factor \(\frac{1}{3}\); vertical scale factor \(2\)
  2. Transformed domain & range: Domain scales to \([-1, 1]\); range scales to \([0, 6]\)
  3. Key landmarks: Semi-ellipse with \(x\)-intercepts \((\pm 1, 0)\) and maximum at \((0, 6)\)

### Cases & Evidence
- **Visual Equivalence for Polynomials vs General Curves:** For \(f(x) = x^2\), \(f(2x) = 4x^2 = 4 f(x)\), so a horizontal compression by factor \(\frac{1}{2}\) produces the identical curve as a vertical stretch by factor \(4\); on general bounded graphs such as circles or periodic waves, horizontal and vertical dilations are geometrically distinct.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Syllabus Glossary:** Requires stating both the axis/direction and exact scale factor (e.g. "dilated horizontally by factor 1/2" rather than simply "compressed").

### Key Tension
Students routinely mistake \(y = f(2x)\) for a horizontal stretch by factor \(2\), overlooking that \(2x\) reaches each output twice as fast and therefore halves every \(x\)-coordinate.

### NESA Framing (`Describe`)
Always write the dilation in standard fraction form \(\frac{y}{k} = f(ax)\) so the vertical factor \(k\) and horizontal factor \(\frac{1}{a}\) are unmistakable.

## 1.4 Combined transformations and order of operations {#ma-f2-combined-transformations}

- **Learn to:** Apply sequences of translations, reflections, and dilations to sketch y = k f(a(x - b)) + c and identify transformations from algebraic expressions.
- **NESA Keywords:** `Describe`, `Sketch`, `Solve`

Combined transformations require factoring out the horizontal scale factor first so dilations and reflections precede translations cleanly without distorting shift distances.

### Key Concepts

#### Factored Form & Safe Sequence Order
- Factored Standard Form: Rewrite \(f(ax + d)\) as \(f\left(a\left(x + \frac{d}{a}\right)\right)\) before reading the horizontal shift.
- Preferred Execution Order: Apply dilations and reflections first, then apply horizontal and vertical translations last.
- Exact Point Mapping: Under \(y = k f(a(x - b)) + c\), every original point \((x, y)\) maps to \(\left(\frac{x}{a} + b, ky + c\right)\).
- Reverse Deduction Rule: To map \(y = f(x)\) to \(y = g(x)\), substitute \(\frac{y - c}{k} = f(a(x - b))\) and solve directly for \(a, b, c, k\).

### Comparison: Impact of Ordering on f(2x - 6)
| Sequence Applied | Resulting Function | Correctness for y = f(2x - 6) |
| --- | --- | --- |
| Dilate horizontally by \(\frac{1}{2}\), then shift right by \(3\) | \(f(x) \to f(2x) \to f(2(x - 3)) = f(2x - 6)\) | Correct: factoring \(2(x - 3)\) reveals true right shift of \(3\) |
| Shift right by \(3\), then dilate horizontally by \(\frac{1}{2}\) | \(f(x) \to f(x - 3) \to f(2x - 3)\) | Incorrect: shifting before scaling leaves shift unfactored |
| Shift right by \(6\), then dilate horizontally by \(\frac{1}{2}\) | \(f(x) \to f(x - 6) \to f(2x - 6)\) | Also algebraically valid because \(\frac{6}{2} = 3\), though factoring first avoids mental slips |

### Key Examples, Laws & Formulas
- **[Formula] Factored Transformation Mapping Rule:**
  $$y = k f(a(x - b)) + c \implies (x, y) \mapsto \left(\frac{x}{a} + b,\; k y + c\right)$$
- **[Worked Example] Worked Example: Decomposing a Four-Step Transformation:** Describe the transformations mapping \(y = f(x)\) to \(y = 5 - 2f(6 - 3x)\).
  1. Factor inside and isolate standard form:
     $$
     \begin{aligned}
     y &= -2f(-3(x - 2)) + 5 \\
     \frac{y - 5}{-2} &= f(-3(x - 2))
     \end{aligned}
     $$
  2. Horizontal scaling & reflection (\(a = -3\)): Dilate horizontally by factor \(\frac{1}{3}\) and reflect in \(y\)-axis
  3. Vertical scaling & reflection (\(k = -2\)): Dilate vertically by factor \(2\) and reflect in \(x\)-axis
  4. Translations (\(b = 2, c = 5\)): Shift \(2\) units right and \(5\) units up
  5. Anchor verification: \((3, 1) \mapsto \left(\frac{3}{-3} + 2,\; -2(1) + 5\right) = (1, 3)\), matching \(5 - 2f(6 - 3(1)) = 3\)

### Cases & Evidence
- **Order Independence Between Horizontal & Vertical Operations:** Horizontal transformations (acting on \(x\)) and vertical transformations (acting on \(y\)) commute with each other, whereas two horizontal or two vertical steps do not commute unless shifts are scaled appropriately.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Paper 2 Examiners:** Explicitly award marks for stating the transformations in a mathematically valid sequence, typically dilations/reflections prior to translations.

### Key Tension
Expanding \(f(2x - 6)\) without factoring out \(2\) tricks students into shifting \(6\) units right after dilating, placing features at double the true horizontal offset.

### NESA Framing (`Describe`)
Factor the coefficient of \(x\) inside \(f(\dots)\) immediately, list dilations/reflections before translations, and verify one anchor point back in the target equation.

## 1.5 Transforming parabolas, cubics, hyperbolas, and circles {#ma-f2-transforming-curves}

- **Learn to:** Apply completing the square and algebraic division to recognise and sketch transformed parabolas, cubics, hyperbolas, and circles.
- **NESA Keywords:** `Simplify`, `Sketch`

Rewriting standard equations into shifted structural forms exposes vertices, points of inflection, asymptotes, and centres directly as translations of parent curves.

### Key Concepts

#### Structural Forms of Parent Families
- Parabola Vertex Form: Completing the square produces \(y = a(x - h)^2 + k\), shifting \(y = ax^2\) to vertex \((h, k)\).
- Cubic Inflection Form: Curves of form \(y = a(x - h)^3 + k\) translate \(y = ax^3\) so its horizontal inflection lies at \((h, k)\).
- Hyperbola Asymptotes: Expressing \(y = \frac{cx + d}{x - h}\) as \(y = \frac{k}{x - h} + c\) locates asymptotes \(x = h\) and \(y = c\).
- Circle Centre Form: Completing the square in both \(x\) and \(y\) gives \((x - h)^2 + (y - k)^2 = r^2\) centred at \((h, k)\).

### Comparison: Parent Curves and Their Translated Standard Forms
| Family | Translated Form | Key Geometric Anchor |
| --- | --- | --- |
| Parabola | \(y = a(x - h)^2 + k\) | Vertex \((h, k)\), axis of symmetry \(x = h\) |
| Cubic | \(y = a(x - h)^3 + k\) | Point of horizontal inflection \((h, k)\) |
| Hyperbola | \(y = \frac{k}{x - h} + c\) | Asymptote intersection \((h, c)\), asymptotes \(x = h, y = c\) |
| Circle | \((x - h)^2 + (y - k)^2 = r^2\) | Centre \((h, k)\), radius \(r > 0\) (domain \([h-r, h+r]\)) |

### Key Examples, Laws & Formulas
- **[Formula] Hyperbola Division Identity:**
  $$y = \frac{cx + d}{x - h} = c + \frac{ch + d}{x - h} \quad (x \neq h, \; ch + d \neq 0)$$
- **[Worked Example] Worked Example: Rewriting a Hyperbola & a Circle:** Rewrite (1) \(y = \frac{3x - 1}{x - 2}\) and (2) \(x^2 - 6x + y^2 + 4y = 12\) into standard translated forms.
  1. Part 1 (Hyperbola via division):
     $$
     \begin{aligned}
     y &= \frac{3(x - 2) + 5}{x - 2} = 3 + \frac{5}{x - 2}
     \end{aligned}
     $$
     Asymptotes \(x = 2, y = 3\); \(y\)-intercept \(\left(0, \frac{1}{2}\right)\); \(x\)-intercept \(\left(\frac{1}{3}, 0\right)\)
  2. Part 2 (Circle via double completing square):
     $$
     \begin{aligned}
     (x^2 - 6x + 9) + (y^2 + 4y + 4) &= 12 + 9 + 4 \\
     (x - 3)^2 + (y + 2)^2 &= 25
     \end{aligned}
     $$
     Centre \((3, -2)\) and radius \(r = 5\)

### Cases & Evidence
- **Ellipses via Dilated Circles:** Dilating the unit circle \(x^2 + y^2 = 1\) horizontally by \(a\) and vertically by \(b\) yields the ellipse \(\left(\frac{x}{a}\right)^2 + \left(\frac{y}{b}\right)^2 = 1\) with \(x\)-intercepts \((\pm a, 0)\) and \(y\)-intercepts \((0, \pm b)\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Mathematics Advanced Syllabus:** Emphasises connecting algebraic manipulation (completing the square, splitting fractions) directly to geometric transformations of basic library curves.

### Key Tension
General cubics \(ax^3 + bx^2 + cx + d\) with two turning points are not simple translations of \(y = x^3\), whereas rational functions \(\frac{cx + d}{ax + b}\) always reduce to a single shifted and dilated hyperbola.

### NESA Framing (`Sketch`)
Transform general quadratics, circles, and linear-over-linear rational expressions into anchor form first so asymptotes, centres, and intercepts appear cleanly.

# 02. Combined, Reciprocal & Further Graphs {#f2-further-graphs}

## 2.1 Absolute value graph transformations y = |f(x)| and y = f(|x|) {#ma-f2-abs-transformations}

- **Learn to:** Sketch y = |f(x)|, y = f(|x|), and |y| = f(x) given the graph of y = f(x), noting domain restrictions, sharp corners, and symmetry.
- **NESA Keywords:** `Sketch`, `Describe`

Applying absolute value outside a function reflects negative portions above the x-axis, whereas placing it inside enforces y-axis symmetry from the right half-plane.

### Key Concepts

#### External vs Internal Absolute Value Rules
- Upper Reflection y = |f(x)|: Portions where \(f(x) \ge 0\) stay unchanged, while portions where \(f(x) < 0\) reflect across the \(x\)-axis.
- Even Folding y = f(|x|): Discard the graph for \(x < 0\), keep \(x \ge 0\), and mirror that right branch across the \(y\)-axis.
- Corner Formation: Reflections at simple roots in \(|f(x)|\) or at \(x = 0\) (when \(f'(0) \neq 0\)) in \(f(|x|)\) create sharp non-differentiable cusps.
- Symmetrical Relation |y| = f(x): Defined only where \(f(x) \ge 0\), keeping upper parts and mirroring them across the \(x\)-axis.

### Comparison: Comparing Absolute Value Graph Operations
| Equation | Region Preserved | Geometric Operation |
| --- | --- | --- |
| \(y = \|f(x)\|\) | Where \(f(x) \ge 0\) (on or above \(x\)-axis) | Reflect portions below the \(x\)-axis upward across \(y = 0\); range becomes \([0, \infty)\) subset |
| \(y = f(\|x\|)\) | Where \(x \ge 0\) (right of \(y\)-axis) | Erase \(x < 0\) side, then mirror the \(x \ge 0\) branch across \(x = 0\) (always even) |
| \(\|y\| = f(x)\) | Where \(f(x) \ge 0\) (above \(x\)-axis only) | Erase where \(f(x) < 0\), then mirror remaining upper branches across \(y = 0\) (relation) |

### Key Examples, Laws & Formulas
- **[Formula] Piecewise Definitions for |f(x)| & f(|x|):**
  $$
  \begin{aligned}
  |f(x)| &= \begin{cases} f(x), & f(x) \ge 0 \\ -f(x), & f(x) < 0 \end{cases} \\
  f(|x|) &= \begin{cases} f(x), & x \ge 0 \\ f(-x), & x < 0 \end{cases}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Contrasting |f(x)| and f(|x|) on a Shifted Parabola:** Let \(f(x) = (x - 1)^2 - 4 = (x + 1)(x - 3)\), with vertex \((1, -4)\), \(x\)-intercepts \((-1, 0), (3, 0)\), and \(y\)-intercept \((0, -3)\).
  1. For \(y = |f(x)|\):
     The negative arc on \((-1, 3)\) reflects above the \(x\)-axis, creating a local maximum at \((1, 4)\) and sharp corners at \((-1, 0)\) and \((3, 0)\).
  2. For \(y = f(|x|)\):
     Discard \(x < 0\), retain the right branch with \((0, -3)\), minimum \((1, -4)\), and root \((3, 0)\), then mirror across the \(y\)-axis to add \((-1, -4)\), \((-3, 0)\), and a cusp at \((0, -3)\).

### Cases & Evidence
- **Sharp Points vs Smooth Joins at Intercepts:** At a repeated root such as \(f(x) = x^2(x - 2)\) at \(x = 0\), \(|f(x)|\) stays smooth if \(f(x)\) does not cross the axis or meets tangent horizontally; at \(x = 0\) in \(f(|x|)\), the join is smooth only if \(f'(0) = 0\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Marking Standards:** Penalises rounding over sharp corners at \(x\)-intercepts of \(y = |f(x)|\) or at \(x = 0\) on \(y = f(|x|)\) when slopes change sign.

### Key Tension
Students often keep the \(x < 0\) branch of \(y = f(x)\) when sketching \(y = f(|x|)\), forgetting that negative inputs evaluate \(f\) at positive \(|x|\) and therefore discard the original left side entirely.

### NESA Framing (`Sketch`)
Distinguish \(|f(x)|\) (reflect bottom up) from \(f(|x|)\) (mirror right side left) immediately, and draw crisp corners wherever the slope reverses sign.

## 2.2 Sketching reciprocal functions y = 1/f(x) {#ma-f2-reciprocal-graphs}

- **Learn to:** Determine asymptotes, invariant points, stationary points, sign behaviour, and end behaviour to sketch y = 1/f(x) from y = f(x).
- **NESA Keywords:** `Sketch`, `Describe`, `Analyse`

Taking the reciprocal preserves sign, turns roots into vertical asymptotes, fixes heights of positive or negative one, and swaps local maxima with local minima.

### Key Concepts

#### Structural Mapping From f(x) to 1/f(x)
- Zeros to Asymptotes: Wherever \(f(a) = 0\), \(\frac{1}{f(x)}\) is undefined and develops a vertical asymptote at \(x = a\).
- Sign & Invariant Heights: Regions keep their positive/negative sign, and points where \(f(x) = \pm 1\) stay fixed on both graphs.
- Extremum Inversion: A non-zero local maximum \((a, M)\) on \(f\) becomes a local minimum \((a, 1/M)\) on \(1/f\), and vice versa.
- Magnitude & End Limits: As \(|f(x)| \to \infty\), \(\frac{1}{f(x)} \to 0\) (approaching the \(x\)-axis); as \(f(x) \to k \neq 0\), \(\frac{1}{f(x)} \to \frac{1}{k}\).

### Comparison: Behaviour Translation Between y = f(x) and y = 1/f(x)
| Feature on y = f(x) | Corresponding Feature on y = 1/f(x) | Sketching Check |
| --- | --- | --- |
| \(x\)-intercept at \(x = a\) | Vertical asymptote \(x = a\) | Check left/right signs of \(f(x)\) to determine \(\to +\infty\) vs \(\to -\infty\) |
| Point where \(f(x) = \pm 1\) | Invariant intersection \((x, \pm 1)\) | Draw curves crossing at \(y = 1\) and \(y = -1\) |
| Turning point \((a, b)\), \(b \neq 0\) | Turning point \((a, 1/b)\) of opposite type | By chain rule \((1/f)' = -f'/f^2\), slope always reverses sign |
| Horizontal asymptote \(y = c\) | Asymptote \(y = 1/c\) (if \(c \neq 0\)) or \(\|1/f\| \to \infty\) (if \(c = 0\)) | Approaches \(y = 0\) when \(\|f(x)\| \to \infty\) |

### Key Examples, Laws & Formulas
- **[Formula] Reciprocal Derivative & Sign Identity:**
  $$
  \begin{aligned}
  \frac{d}{dx}\left(\frac{1}{f(x)}\right) &= -\frac{f'(x)}{[f(x)]^2} \\
  \operatorname{sgn}\left(\frac{1}{f(x)}\right) &= \operatorname{sgn}(f(x))
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Reciprocal of a Quadratic With Two Roots:** Sketch \(y = \frac{1}{x^2 - 4}\) from \(f(x) = x^2 - 4\).
  1. Vertical asymptotes: Roots \(x = \pm 2\) become asymptotes \(x = -2\) and \(x = 2\)
  2. Central branch on \((-2, 2)\): \(f\) has minimum \((0, -4) < 0\), so \(1/f\) has a local maximum at \(\left(0, -\frac{1}{4}\right)\) and plunges to \(-\infty\) near \(x = \pm 2\)
  3. Outer branches (\(|x| > 2\)): \(f > 0\) grows toward \(+\infty\), so \(1/f\) falls from \(+\infty\) down toward horizontal asymptote \(y = 0\)
  4. Invariant points (\(f(x) = \pm 1\)): \((\pm\sqrt{5}, 1)\) and \((\pm\sqrt{3}, -1)\)

### Cases & Evidence
- **Monotonicity Reversal Rule:** Because \((1/f)'(x) = -f'(x)/[f(x)]^2\) has opposite sign to \(f'(x)\) everywhere \(f(x) \neq 0\), \(y = 1/f(x)\) is strictly decreasing wherever \(f\) increases and strictly increasing wherever \(f\) decreases.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Marking Guidelines:** Requires dashed vertical and horizontal asymptotes with equations, transformed turning-point coordinates, and invariant/intercept markers.

### Key Tension
When \(f(x)\) approaches a double root like \((x - 1)^2\) touching the \(x\)-axis from above, \(\frac{1}{f(x)}\) shoots to \(+\infty\) on both sides of \(x = 1\) instead of flipping sign across the asymptote.

### NESA Framing (`Sketch`)
Plot vertical asymptotes at roots of \(f(x)\) first, mark \(y = \pm 1\) crossings, invert stationary heights, and join branches while respecting sign and asymptotic ends.

## 2.3 Sketching squared and square-root functions {#ma-f2-square-and-root-graphs}

- **Learn to:** Sketch y = [f(x)]^2 and y = sqrt(f(x)) from the graph of y = f(x), accurately comparing magnitudes near 0 and 1 and enforcing domain restrictions.
- **NESA Keywords:** `Sketch`, `Describe`

Squaring keeps the full domain and creates non-negative smooth touches at zeros, whereas taking the square root restricts the domain to f(x) >= 0 with vertical tangents at simple roots.

### Key Concepts

#### Magnitude Regions & Derivative Slope at Zeros
- Unit Height Thresholds: On \((0, 1)\), \(\sqrt{f(x)} > f(x) > [f(x)]^2\); when \(f(x) > 1\), the ordering reverses to \([f(x)]^2 > f(x) > \sqrt{f(x)}\).
- Squaring Behaviour [f(x)]^2: Domain matches \(f(x)\), all negative values reflect/square upward, and every \(x\)-intercept becomes a tangent turning point.
- Root Domain Restriction: Graph \(y = \sqrt{f(x)}\) exists solely where \(f(x) \ge 0\); negative regions vanish completely.
- Root Vertical Tangent: At a simple zero where \(f(a) = 0\) and \(f'(a) \neq 0\), \(\sqrt{f(x)}\) rises vertically with infinite gradient.

### Comparison: Comparing y = [f(x)]^2 and y = sqrt(f(x))
| Property | y = [f(x)]^2 | y = sqrt(f(x)) |
| --- | --- | --- |
| Domain | Same domain as \(y = f(x)\) | Restricted to \(\{x \in D_f : f(x) \ge 0\}\) |
| Invariant points | Where \(f(x) = 0\) or \(f(x) = 1\) | Where \(f(x) = 0\) or \(f(x) = 1\) |
| Behaviour at simple root \(f(a) = 0\) | Flat tangent turning point (slope \(2f(a)f'(a) = 0\)) | Vertical tangent endpoint (slope \(f'(a)/(2\sqrt{f(a)}) \to \infty\)) |
| Height relative to \(f(x)\) on \(0 < f < 1\) | Lies below \(y = f(x)\) | Lies above \(y = f(x)\) |

### Key Examples, Laws & Formulas
- **[Formula] Derivatives of Squared & Root Functions:**
  $$
  \begin{aligned}
  \frac{d}{dx}[f(x)]^2 &= 2f(x)f'(x) \\
  \frac{d}{dx}\sqrt{f(x)} &= \frac{f'(x)}{2\sqrt{f(x)}} \quad (f(x) > 0)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Sketching [f(x)]^2 and sqrt(f(x)) From a Line:** Sketch \(y = [f(x)]^2\) and \(y = \sqrt{f(x)}\) from \(f(x) = x - 1\).
  1. For \(y = [f(x)]^2 = (x - 1)^2\):
     Tangent vertex at \((1, 0)\); crosses \((0, 1)\) and \((2, 1)\); sits below \(|x - 1|\) on \((0, 2)\) and steeper outside.
  2. For \(y = \sqrt{x - 1}\):
     Undefined for \(x < 1\); vertical tangent at \((1, 0)\); invariant crossover at \((2, 1)\); sits above \(x - 1\) on \((1, 2)\) and below it for \(x > 2\).

### Cases & Evidence
- **Turning Points of [f(x)]^2 at Extrema of f(x):** When \(f(a) < 0\) is a local minimum of \(f\), squaring flips it to a positive peak \((a, [f(a)]^2)\), creating a local maximum; a local maximum where \(f(a) < 0\) becomes a positive local minimum above zero.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Marking Guidelines:** Checks specifically for correct crossing at \(y = 1\) and relative curve position in the strip \(0 < y < 1\).

### Key Tension
Students often draw \(y = \sqrt{f(x)}\) below \(y = f(x)\) between \(y = 0\) and \(y = 1\) or leave the gradient oblique at an \(x\)-intercept instead of bulging above \(f(x)\) with a vertical tangent.

### NESA Framing (`Sketch`)
Anchor both \([f(x)]^2\) and \(\sqrt{f(x)}\) at \(f(x) = 0\) and \(f(x) = 1\) first, then apply opposite ordering inside \(0 < f < 1\) vs \(f > 1\).

## 2.4 Addition, subtraction, and products of functions {#ma-f2-sums-products-ordinates}

- **Learn to:** Construct graphs of y = f(x) + g(x), y = f(x) - g(x), and y = f(x)g(x) by combining ordinates, identifying common domains, zeros, and asymptotic dominance.
- **NESA Keywords:** `Sketch`, `Analyse`

Combining two curves operates point-by-point on their common domain, adding vertical heights for sums or multiplying signs and roots for products.

### Key Concepts

#### Addition & Multiplication of Ordinates
- Common Domain Rule: Combined graphs \(f + g\), \(f - g\), and \(fg\) exist only on the intersection \(D_f \cap D_g\).
- Addition of Ordinates: At each \(x\), add signed heights \(y = f(x) + g(x)\); roots of \(f + g\) occur where \(f(x) = -g(x)\).
- Difference Zeros: For \(y = f(x) - g(x)\), \(x\)-intercepts sit exactly where \(f(x) = g(x)\) intersect.
- Product Zeros & Signs: Roots of \(f(x)g(x)\) include all roots of both \(f\) and \(g\) (inside \(D_f \cap D_g\)), with sign governed by a sign table.

### Comparison: Key Anchors for Sum, Difference & Product Graphs
| Combination | x-Intercept Condition | Special Landmark Points |
| --- | --- | --- |
| \(y = f(x) + g(x)\) | \(f(x) = -g(x)\) (opposite heights) | Crosses \(y = f(x)\) whenever \(g(x) = 0\); crosses \(y = g(x)\) whenever \(f(x) = 0\) |
| \(y = f(x) - g(x)\) | \(f(x) = g(x)\) (curves intersect) | Positive where \(f\) lies above \(g\); negative where \(f\) lies below \(g\) |
| \(y = f(x)g(x)\) | \(f(x) = 0\) or \(g(x) = 0\) | Crosses \(y = f(x)\) where \(g(x) = 1\); reflects across \(x\)-axis where \(g(x) = -1\) |

### Key Examples, Laws & Formulas
- **[Formula] Domain & Ordinate Combination Rules:**
  $$
  \begin{aligned}
  D_{f\pm g} &= D_{fg} = D_f \cap D_g \\
  (f + g)(x) &= 0 \iff f(x) = -g(x)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Sketching y = x + 1/x via Addition of Ordinates:** Combine \(f(x) = x\) and \(g(x) = \frac{1}{x}\) on \(D_f \cap D_g = \mathbb{R} \setminus \{0\}\).
  1. Vertical asymptote (\(x \to 0\)): \(\frac{1}{x}\) dominates, sending \(y \to \pm\infty\)
  2. Oblique asymptote (\(|x| \to \infty\)): \(\frac{1}{x} \to 0\), so curve approaches \(y = x\) (above for \(x > 0\), below for \(x < 0\))
  3. Turning points & symmetry: Odd function with local minimum \((1, 2)\), local maximum \((-1, -2)\), and no \(x\)-intercepts

### Cases & Evidence
- **Oblique Asymptotes From Sum Decomposition:** Writing an improper rational curve such as \(y = \frac{x^2 + 1}{x}\) as \(y = x + \frac{1}{x}\) reveals the slant asymptote \(y = x\) immediately via addition of ordinates.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Mathematics Advanced Syllabus:** Expects students to sketch sums and products qualitatively from unlabelled curves by marking intercepts, sign intervals, and unit-height crossings.

### Key Tension
Students often forget to restrict the combined graph to \(D_f \cap D_g\) or assume a product \(f(x)g(x)\) becomes infinite whenever one factor approaches zero and the other diverges without checking relative growth.

### NESA Framing (`Sketch`)
Check \(D_f \cap D_g\) first, lock in points where one curve equals \(0\) or \(\pm 1\), and track end behaviour to determine horizontal or oblique asymptotes.

## 2.5 Solving equations and inequations graphically {#ma-f2-graphical-equations-inequations}

- **Learn to:** Use graphs and algebraic sign methods to determine the number of solutions to f(x) = g(x) or f(x) = k, and solve non-linear and rational inequations.
- **NESA Keywords:** `Solve`, `Analyse`, `Justify`

Graphical reasoning turns solution counting into counting intersection points and converts inequations into reading intervals where one curve lies above another.

### Key Concepts

#### Intersections, Parameter Bounds & Rational Inequations
- Intersection Count: Real roots of \(f(x) = g(x)\) correspond one-to-one with intersection points between \(y = f(x)\) and \(y = g(x)\).
- Horizontal Line Sweep: Shifting \(y = k\) across \(y = f(x)\) identifies critical values where the number of solutions changes at turning points or asymptotes.
- Multiply-by-Square Method: Solving \(\frac{P(x)}{Q(x)} > c\) preserves inequality direction by multiplying both sides by \([Q(x)]^2 > 0\) (keeping \(Q(x) \neq 0\)).
- Critical-Value Sign Table: Test intervals bounded by zeros and vertical asymptotes to verify exact open/closed endpoints of the solution set.

### Comparison: Methods for Solving Non-Linear & Rational Inequations
| Method | How It Works | Key Pitfall Avoided |
| --- | --- | --- |
| Graphical Comparison | Sketch \(y = f(x)\) and \(y = g(x)\); find intersections and read where \(f\) is above/below \(g\) | Highlights asymptotes and restricted domains visually |
| Multiply by \([Q(x)]^2\) | Multiply \(\frac{P(x)}{Q(x)} \ge c\) by \([Q(x)]^2\) (assuming \(Q(x) \neq 0\)) then factor | Never flips inequality accidentally when \(Q(x)\) changes sign |
| Zero-and-Asymptote Sign Chart | Rewrite as \(\frac{N(x)}{Q(x)} > 0\), plot roots of \(N\) and \(Q\), and test interval signs | Prevents including denominator zeros \(Q(x) = 0\) in non-strict inequalities |

### Key Examples, Laws & Formulas
- **[Formula] Safe Rational Inequation Principle:**
  $$\frac{P(x)}{Q(x)} \ge c \iff P(x)Q(x) \ge c[Q(x)]^2 \;\text{ and }\; Q(x) \neq 0$$
- **[Worked Example] Worked Example: Rational Inequation & Parameter Solution Count:** Solve (1) \(\frac{4}{x - 1} \ge 2\), and (2) count solutions to \(|x^2 - 4| = k\).
  1. Part 1 (Multiply by \((x - 1)^2 > 0\) with \(x \neq 1\)):
     $$
     \begin{aligned}
     4(x - 1) &\ge 2(x - 1)^2 \\
     2(x - 1)\left[2 - (x - 1)\right] &\ge 0 \\
     2(x - 1)(3 - x) &\ge 0
     \end{aligned}
     $$
     Testing \(x = 1\) (open asymptote) and \(x = 3\) (closed) gives \(1 < x \le 3\)
  2. Part 2 (Horizontal line sweep across \(y = |x^2 - 4|\), corners \((\pm 2, 0)\), peak \((0, 4)\)):
     - \(k < 0\): \(0\) solutions
     - \(k = 0\) or \(k > 4\): \(2\) solutions
     - \(k = 4\): \(3\) solutions
     - \(0 < k < 4\): \(4\) distinct solutions

### Cases & Evidence
- **Strict vs Non-Strict Endpoints at Vertical Asymptotes:** Even in non-strict inequations such as \(\frac{P(x)}{Q(x)} \le 0\), values where \(Q(x) = 0\) must always remain excluded (open circle / round bracket) because division by zero is undefined.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Examination Panel:** Frequently pairs a sketching part (e.g. \(y = |f(x)|\) or \(y = \frac{a}{x - b}\)) with "Hence find all values of \(k\) for which the equation has exactly three solutions."

### Key Tension
Multiplying \(\frac{3}{x - 2} < 1\) directly by \((x - 2)\) drops half the solutions because \(x - 2\) is negative for \(x < 2\), reversing the inequality sign.

### NESA Framing (`Solve`)
Never multiply an inequation by a variable denominator; either read the region directly from your labelled sketch or multiply by the denominator squared while excluding asymptotes.
