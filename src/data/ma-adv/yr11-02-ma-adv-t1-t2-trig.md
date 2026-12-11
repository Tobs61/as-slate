---
coursePart: "Year 11 · Trigonometry (MA-T1 & MA-T2)"
weighting: "Year 11 Core Topic (~25% of Preliminary course)"
principalFocus: "Students extend right-angled and non-right-angled triangle trigonometry, master radian measure for circular geometry, define trigonometric functions on the unit circle, prove identities, and solve equations on restricted domains."
themesAndChallenges:
  - "Solve multi-step bearings, elevation/depression, and 3D right-angled triangle geometry problems accurately"
  - "Apply the sine rule (including checking the ambiguous obtuse case), cosine rule, and non-right triangle area formula"
  - "Convert fluently between degrees and radians and compute exact arc lengths, sector areas, and segment areas"
  - "Use unit circle ASTC quadrants, complementary symmetries, and reciprocal ratios to evaluate exact expressions"
  - "Prove trigonometric identities systematically and solve linear, scaled-angle, and quadratic trigonometric equations"
groups:
  - id: "t1-trig-angles"
    index: "01"
    title: "Trigonometry & Measure of Angles (T1)"
  - id: "t2-trig-identities"
    index: "02"
    title: "Trigonometric Functions & Identities (T2)"
---

# 01. Trigonometry & Measure of Angles (T1) {#t1-trig-angles}

## 1.1 Right-angled trigonometry, bearings, and 3D problems {#ma-t1-right-angled-bearings}

- **Learn to:** Solve practical problems involving right-angled triangles, angles of elevation and depression, true and compass bearings, and three-dimensional contexts.
- **NESA Keywords:** `Calculate`, `Solve`

Right-angled trigonometry links acute angles and side ratios via SOHCAHTOA, enabling exact navigation bearing calculations and three-dimensional height analysis.

### Key Concepts

#### Ratios, Bearings & Three-Dimensional Geometry
- Primary Ratios: Defining \(\sin\theta = \frac{\text{Opp}}{\text{Hyp}}\), \(\cos\theta = \frac{\text{Adj}}{\text{Hyp}}\), and \(\tan\theta = \frac{\text{Opp}}{\text{Adj}}\) in right triangles.
- True Three-Figure Bearings: Clockwise angles measured from due North between \(000^\circ\) and \(360^\circ\), reversing direction by adding or subtracting \(180^\circ\).
- Elevation & Depression: Measuring vertically up or down from the horizontal gives equal alternate angles between two observers.
- 3D Triangle Decomposition: Projecting heights onto horizontal base triangles lets Pythagoras connect vertical elevation with ground distance.

### Comparison: True Bearings vs Compass Bearings
| System | Example Format | Conversion & Reverse Direction |
| --- | --- | --- |
| True Bearing | \(140^\circ\text{T}\) (clockwise from North) | Reverse of \(\alpha\) is \(\alpha \pm 180^\circ\) (e.g. \(140^\circ + 180^\circ = 320^\circ\text{T}\)) |
| Compass Bearing | \(\text{S}40^\circ\text{E}\) (from North or South toward East or West) | Equivalent to \(180^\circ - 40^\circ = 140^\circ\text{T}\); reverse swaps both letters to \(\text{N}40^\circ\text{W}\) |

### Key Examples, Laws & Formulas
- **[Formula] Right-Angled Trigonometric Ratios:**
  $$
  \begin{aligned}
  \sin\theta &= \frac{O}{H} \\
  \cos\theta &= \frac{A}{H} \\
  \tan\theta &= \frac{O}{A} \\
  O^2 + A^2 &= H^2
  \end{aligned}
  $$
- **[Worked Example] Worked Example: 3D Tower Height From Two Ground Bearings:** A vertical mast \(TP\) of height \(h\) stands at \(P\). From \(A\) due South of \(P\), elevation to \(T\) is \(30^\circ\); from \(B\) (\(40\text{ m}\) due East of \(A\)), elevation is \(20^\circ\).
  1. Express horizontal base lengths in terms of \(h\):
     \(AP = \frac{h}{\tan 30^\circ} = h\sqrt{3}\)
     \(BP = \frac{h}{\tan 20^\circ} = h\cot 20^\circ\)
  2. Apply Pythagoras to horizontal \(\triangle PAB\) (right-angled at \(A\)):
     $$
     \begin{aligned}
     BP^2 &= AP^2 + 40^2 \\
     h^2\left(\cot^2 20^\circ - 3\right) &= 1600 \\
     h &= \frac{40}{\sqrt{\cot^2 20^\circ - 3}} \approx 18.8\text{ m}
     \end{aligned}
     $$

### Cases & Evidence
- **Reverse Bearing Rule (B from A vs A from B):** Always draw a fresh North–South–East–West cross at the second reference point when finding the return bearing; the acute interior angle translates via parallel North lines.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Reference Sheet & Exam Conventions:** Requires calculator angle mode to match degrees whenever bearing or elevation angles are expressed in degrees and minutes (DMS).

### Key Tension
Students frequently measure bearings anticlockwise from the positive x-axis or place angles of depression against a vertical cliff rather than the horizontal line of sight.

### NESA Framing (`Calculate`)
Isolate horizontal and vertical right-angled triangles on separate annotated diagrams before linking shared edges through Pythagoras or algebraic substitution.

## 1.2 The sine rule and the ambiguous case {#ma-t1-sine-rule-ambiguous}

- **Learn to:** Use the sine rule to find unknown sides and angles in non-right-angled triangles, including identifying when two distinct triangles exist.
- **NESA Keywords:** `Calculate`, `Analyse`

The sine rule equates side-to-sine ratios across any triangle, requiring careful checks for a second obtuse angle solution whenever two sides and a non-included acute angle are given.

### Key Concepts

#### Opposite Pairs & Two-Triangle Ambiguity
- Proportional Sides & Angles: For any triangle \(ABC\), \(\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}\) links opposite pairs directly.
- Solving for Unknown Angles: Place \(\sin\theta\) in the numerator (\(\frac{\sin A}{a} = \frac{\sin B}{b}\)) to isolate the ratio cleanly.
- Ambiguous SSA Condition: Given acute \(A\) and sides \(a, b\) with \(b\sin A < a < b\), both acute \(\theta_1\) and obtuse \(180^\circ - \theta_1\) form valid triangles.
- Angle-Sum Validity Test: An obtuse supplement \(B_2 = 180^\circ - B_1\) is physically possible only when \(A + B_2 < 180^\circ\).

### Comparison: Ambiguous Case Outcomes (Given Acute A, Opposite Side a, Adjacent b)
| Side Comparison | Equation Result for sin B | Number of Valid Triangles |
| --- | --- | --- |
| \(a < b\sin A\) | \(\sin B > 1\) (impossible) | Zero triangles: opposite side too short to reach base |
| \(a = b\sin A\) or \(a \ge b\) | \(\sin B = 1\) or \(180^\circ - B_1 + A \ge 180^\circ\) | Exactly one triangle (right-angled when \(a = b\sin A\)) |
| \(b\sin A < a < b\) | \(0 < \sin B < 1\) and \(B_2 = 180^\circ - B_1\) fits | Two valid triangles (one acute \(B_1\), one obtuse \(B_2\)) |

### Key Examples, Laws & Formulas
- **[Formula] Sine Rule Identity:**
  $$
  \begin{aligned}
  \frac{a}{\sin A} &= \frac{b}{\sin B} = \frac{c}{\sin C} \\
  \sin(180^\circ - B) &= \sin B
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Resolving Both Triangles in an Ambiguous Case:** In \(\triangle ABC\), \(A = 30^\circ\), \(a = 7\), and \(b = 10\). Find all possible values of angle \(B\).
  1. Apply the sine rule:
     $$
     \begin{aligned}
     \frac{\sin B}{10} &= \frac{\sin 30^\circ}{7} = \frac{1}{14} \\
     \sin B &= \frac{10}{14} = \frac{5}{7}
     \end{aligned}
     $$
  2. Acute angle solution: \(B_1 = \sin^{-1}\left(\frac{5}{7}\right) \approx 45.6^\circ\)
  3. Obtuse supplement: \(B_2 = 180^\circ - 45.6^\circ = 134.4^\circ\)
  4. Angle-sum check: \(30^\circ + 134.4^\circ = 164.4^\circ < 180^\circ\), so both triangles exist (\(C_1 \approx 104.4^\circ\) or \(C_2 \approx 15.6^\circ\))

### Cases & Evidence
- **Choosing Between Sine Rule and Cosine Rule:** Use the sine rule whenever you know or seek a complete opposite angle-side pair (AAS, ASA, or SSA); switch to the cosine rule for SAS or SSS configurations where no complete opposite pair exists.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Mathematics Advanced Marking Guidelines:** Penalises rounding intermediate angles too early; store exact or full-calculator precision before solving for remaining sides.

### Key Tension
Calculators return only the acute principal angle for \(\sin^{-1}(k)\), causing students to miss the obtuse triangle solution when solving SSA problems unless explicitly told the triangle is acute.

### NESA Framing (`Calculate`)
Whenever finding an angle via \(\sin^{-1}\), explicitly test the obtuse supplement \(180^\circ - \theta\) against the angle sum of \(180^\circ\) unless triangle geometry rules it out.

## 1.3 The cosine rule and area of non-right-angled triangles {#ma-t1-cosine-rule-area}

- **Learn to:** Apply the cosine rule for unknown sides or angles in SAS and SSS triangles, and calculate non-right triangle areas using two sides and the included angle.
- **NESA Keywords:** `Calculate`, `Solve`

The cosine rule handles triangles with two sides and an included angle or three known sides, while the trigonometric area formula avoids computing perpendicular heights.

### Key Concepts

#### SAS/SSS Solving & Included-Angle Area
- Side Cosine Formula: Given two sides and included angle \(A\), compute \(a^2 = b^2 + c^2 - 2bc\cos A\) and take the positive square root.
- Angle Rearrangement: Given three sides \(a, b, c\), solve uniquely for any angle via \(\cos A = \frac{b^2 + c^2 - a^2}{2bc}\).
- Obtuse Sign Detection: When \(b^2 + c^2 < a^2\), the numerator becomes negative so \(\cos A < 0\) reveals an obtuse angle directly.
- Included-Angle Area: Multiplying half the product of two sides by the sine of their included angle gives \(A = \frac{1}{2}bc\sin A\).

### Comparison: Non-Right-Angled Triangle Formulas by Given Data
| Given Information | Best Formula | Advantage |
| --- | --- | --- |
| SAS (two sides + included angle) | \(a^2 = b^2 + c^2 - 2bc\cos A\) & \(\frac{1}{2}bc\sin A\) | Gives opposite side and triangle area immediately |
| SSS (all three sides) | \(\cos A = \frac{b^2 + c^2 - a^2}{2bc}\) | Never ambiguous: \(\cos^{-1}\) on \((-1, 1)\) uniquely identifies acute or obtuse angles |
| Two sides + area known | \(\text{Area} = \frac{1}{2}ab\sin C\) | Rearranges to \(\sin C = \frac{2\text{Area}}{ab}\) (remember to check acute/obtuse \(C\)) |

### Key Examples, Laws & Formulas
- **[Formula] Cosine Rule & Triangle Area Formulas:**
  $$
  \begin{aligned}
  c^2 &= a^2 + b^2 - 2ab\cos C \\
  \cos C &= \frac{a^2 + b^2 - c^2}{2ab} \\
  \text{Area} &= \frac{1}{2}ab\sin C
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Exact Cosine Angle & Area on a 5-7-8 Triangle:** A triangle has sides \(a = 5\), \(b = 7\), and \(c = 8\). Find \(\cos C\) and the exact area.
  1. Cosine rule for angle \(C\):
     $$
     \begin{aligned}
     \cos C &= \frac{5^2 + 7^2 - 8^2}{2(5)(7)} \\
     &= \frac{25 + 49 - 64}{70} \\
     &= \frac{10}{70} = \frac{1}{7} \quad (C \approx 81.8^\circ)
     \end{aligned}
     $$
  2. Exact \(\sin C\) via Pythagoras:
     $$
     \begin{aligned}
     \sin C &= \sqrt{1 - \cos^2 C} \\
     &= \sqrt{1 - \frac{1}{49}} = \frac{\sqrt{48}}{7} = \frac{4\sqrt{3}}{7}
     \end{aligned}
     $$
  3. Exact triangle area:
     $$
     \begin{aligned}
     \text{Area} &= \frac{1}{2}(5)(7)\left(\frac{4\sqrt{3}}{7}\right) \\
     &= 10\sqrt{3}\text{ units}^2
     \end{aligned}
     $$

### Cases & Evidence
- **Finding the Largest Angle First in SSS Triangles:** In an SSS triangle, using the cosine rule on the longest side first guarantees the remaining two angles are acute, eliminating any ambiguity if you subsequently switch to the sine rule.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Formula Sheet:** Provides both the sine rule, cosine rule (side form), and \(A = \frac{1}{2}ab\sin C\) on the reference sheet; students must rearrange for \(\cos C\) fluently.

### Key Tension
Students often use the area formula with two sides and a non-included angle, or evaluate \(b^2 + c^2 - 2bc\cos A\) first by subtracting \(2bc\) from \(b^2 + c^2\) before multiplying by \(\cos A\).

### NESA Framing (`Calculate`)
Respect order of operations by grouping \((2ab\cos C)\) together, and find the exact \(\sin C\) from \(\cos C\) via Pythagoras whenever an exact surd area is requested.

## 1.4 Radian measure, conversions, and exact special-angle values {#ma-t1-radians-exact-values}

- **Learn to:** Define the radian, convert between degrees and radians, and evaluate exact trigonometric values for special angles 0, pi/6, pi/4, pi/3, pi/2 and multiples.
- **NESA Keywords:** `Calculate`, `Define`

Radian measure scales angles by arc-to-radius ratio so pi radians equal 180 degrees, uniting geometry and calculus with exact surd ratios for special triangles.

### Key Concepts

#### Radian Definition & Exact Triangle Ratios
- Geometric Definition: One radian is the angle subtended at a circle centre by an arc equal in length to its radius.
- Degree–Radian Conversion: Multiply degrees by \(\frac{\pi}{180}\) to obtain radians, or multiply radians by \(\frac{180^\circ}{\pi}\) for degrees.
- Isosceles Right Triangle: A \(45^\circ\text{--}45^\circ\text{--}90^\circ\) triangle with legs \(1, 1\) and hypotenuse \(\sqrt{2}\) gives \(\sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{1}{\sqrt{2}}\) and \(\tan\frac{\pi}{4} = 1\).
- Half-Equilateral Triangle: Halving an equilateral triangle of side \(2\) gives sides \(1, \sqrt{3}, 2\) yielding exact ratios for \(\frac{\pi}{6}\) and \(\frac{\pi}{3}\).

### Comparison: Exact First-Quadrant Values in Radians and Degrees
| Angle (Radians / Degrees) | sin θ & cos θ | tan θ |
| --- | --- | --- |
| \(0\) (\(0^\circ\)) | \(\sin 0 = 0, \quad \cos 0 = 1\) | \(\tan 0 = 0\) |
| \(\frac{\pi}{6}\) (\(30^\circ\)) | \(\sin\frac{\pi}{6} = \frac{1}{2}, \quad \cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}\) | \(\tan\frac{\pi}{6} = \frac{1}{\sqrt{3}}\) |
| \(\frac{\pi}{4}\) (\(45^\circ\)) | \(\sin\frac{\pi}{4} = \frac{1}{\sqrt{2}}, \quad \cos\frac{\pi}{4} = \frac{1}{\sqrt{2}}\) | \(\tan\frac{\pi}{4} = 1\) |
| \(\frac{\pi}{3}\) (\(60^\circ\)) | \(\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}, \quad \cos\frac{\pi}{3} = \frac{1}{2}\) | \(\tan\frac{\pi}{3} = \sqrt{3}\) |
| \(\frac{\pi}{2}\) (\(90^\circ\)) | \(\sin\frac{\pi}{2} = 1, \quad \cos\frac{\pi}{2} = 0\) | \(\tan\frac{\pi}{2}\) undefined |

### Key Examples, Laws & Formulas
- **[Formula] Radian Conversion Equivalence:**
  $$
  \begin{aligned}
  \pi\text{ rad} &= 180^\circ \\
  1\text{ rad} &= \frac{180^\circ}{\pi} \approx 57.3^\circ \\
  \theta_{\text{rad}} &= \frac{l}{r}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Exact Surd Arithmetic With Radians:** Convert \(210^\circ\) to radians, convert \(\frac{5\pi}{12}\) to degrees, and evaluate \(\sin\frac{\pi}{3}\cos\frac{\pi}{6} + \tan^2\frac{\pi}{4}\).
  1. Degrees to radians: \(210^\circ \times \frac{\pi}{180^\circ} = \frac{7\pi}{6}\)
  2. Radians to degrees: \(\frac{5\pi}{12} \times \frac{180^\circ}{\pi} = 75^\circ\)
  3. Exact trig evaluation:
     $$
     \begin{aligned}
     \sin\frac{\pi}{3}\cos\frac{\pi}{6} + \tan^2\frac{\pi}{4} &= \left(\frac{\sqrt{3}}{2}\right)\left(\frac{\sqrt{3}}{2}\right) + 1^2 \\
     &= \frac{3}{4} + 1 \\
     &= \frac{7}{4}
     \end{aligned}
     $$

### Cases & Evidence
- **Hand-Rule & Root-Four Memory Pattern:** For \(0, \frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}, \frac{\pi}{2}\), sine follows \(\frac{\sqrt{0}}{2}, \frac{\sqrt{1}}{2}, \frac{\sqrt{2}}{2}, \frac{\sqrt{3}}{2}, \frac{\sqrt{4}}{2}\), and cosine follows the exact reverse sequence.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Calculus & Trigonometry Standards:** All calculus derivatives, integrals, and arc/sector formulas assume angles are in radians; unlabelled angles in HSC Mathematics Advanced denote radians by default.

### Key Tension
Students often confuse \(\frac{\pi}{6}\) (\(30^\circ\)) with \(\frac{\pi}{3}\) (\(60^\circ\)) or divide \(180\) by \(\pi\) backward during conversions, especially when working without a calculator.

### NESA Framing (`Calculate`)
Sketch the \(1\text{--}1\text{--}\sqrt{2}\) and \(1\text{--}\sqrt{3}\text{--}2\) reference triangles on exam paper to guarantee error-free exact trigonometric substitutions.

## 1.5 Arc length, area of a sector, and area of a segment {#ma-t1-arcs-sectors-segments}

- **Learn to:** Apply radian formulas l = r theta, sector area A = 1/2 r^2 theta, and minor segment area A = 1/2 r^2 (theta - sin theta) to solve circular geometry problems.
- **NESA Keywords:** `Calculate`, `Derive`, `Solve`

Expressing central angles in radians simplifies circular proportions into clean polynomial products for arc length, sector area, and minor segment area.

### Key Concepts

#### Circular Length & Area Formulas in Radians
- Arc Length: Multiplying radius by central radian angle gives \(l = r\theta\), giving sector perimeter \(P = 2r + r\theta\).
- Sector Area: Taking fraction \(\frac{\theta}{2\pi}\) of circle area \(\pi r^2\) yields \(A_{\text{sector}} = \frac{1}{2}r^2\theta\).
- Minor Segment Area: Subtracting the interior triangle \(\frac{1}{2}r^2\sin\theta\) leaves \(A_{\text{segment}} = \frac{1}{2}r^2(\theta - \sin\theta)\).
- Chord Length Link: Splitting the central isosceles triangle gives chord length \(c = 2r\sin\left(\frac{\theta}{2}\right)\) for segment perimeters.

### Comparison: Circular Measurement Formulas (θ Strictly in Radians)
| Quantity | Formula | Common Pitfall |
| --- | --- | --- |
| Arc length \(l\) | \(l = r\theta\) | Forgetting to add \(2r\) when asked for sector perimeter |
| Sector area | \(A = \frac{1}{2}r^2\theta = \frac{1}{2}rl\) | Substituting degree measure directly for \(\theta\) |
| Minor segment area | \(A = \frac{1}{2}r^2(\theta - \sin\theta)\) | Setting calculator to Degrees instead of Radians when evaluating \(\sin\theta\) |

### Key Examples, Laws & Formulas
- **[Formula] Arc, Sector & Minor Segment Formulas:**
  $$
  \begin{aligned}
  l &= r\theta \\
  A_{\text{sector}} &= \frac{1}{2}r^2\theta \\
  A_{\text{segment}} &= \frac{1}{2}r^2(\theta - \sin\theta)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Exact Sector Perimeter & Minor Segment Area:** A circle of radius \(6\text{ cm}\) has a sector with central angle \(\frac{2\pi}{3}\). Find the sector perimeter and minor segment area.
  1. Arc length: \(l = 6\left(\frac{2\pi}{3}\right) = 4\pi\text{ cm}\)
  2. Sector perimeter: \(P = 2(6) + 4\pi = (12 + 4\pi)\text{ cm}\)
  3. Sector area: \(A_{\text{sector}} = \frac{1}{2}(6)^2\left(\frac{2\pi}{3}\right) = 12\pi\text{ cm}^2\)
  4. Minor segment area:
     $$
     \begin{aligned}
     A_{\text{segment}} &= 12\pi - \frac{1}{2}(6)^2\sin\frac{2\pi}{3} \\
     &= 12\pi - 18\left(\frac{\sqrt{3}}{2}\right) \\
     &= (12\pi - 9\sqrt{3})\text{ cm}^2
     \end{aligned}
     $$

### Cases & Evidence
- **Major Sector vs Major Segment Decomposition:** For a major segment, either compute \(\pi r^2 - A_{\text{minor segment}}\) or use reflex angle \(\theta > \pi\) in \(\frac{1}{2}r^2(\theta - \sin\theta)\), noting that \(\sin\theta < 0\) automatically adds the central triangle.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Formula Sheet:** Provides \(l = r\theta\) and \(A = \frac{1}{2}r^2\theta\), while expecting students to derive or recall the minor segment formula \(\frac{1}{2}r^2(\theta - \sin\theta)\).

### Key Tension
Evaluating \(\theta - \sin\theta\) with a degree-mode calculator mixes radians and degrees in the same subtraction, corrupting segment areas even when the radian formula is written correctly.

### NESA Framing (`Calculate`)
Convert any given degree angle into exact radians before touching \(r\theta\) or \(\frac{1}{2}r^2\theta\), and double-check that your calculator is in Radian mode.

# 02. Trigonometric Functions & Identities (T2) {#t2-trig-identities}

## 2.1 Unit circle definitions, ASTC quadrants, and symmetry {#ma-t2-unit-circle-astc}

- **Learn to:** Define trigonometric ratios for any angle using the unit circle x^2 + y^2 = 1, apply ASTC quadrant signs, and evaluate exact values using related, negative, and complementary angles.
- **NESA Keywords:** `Define`, `Calculate`, `Simplify`

Parametrising points on the unit circle as (cos theta, sin theta) extends trigonometry to all real angles, encoding quadrant signs via ASTC and axis-reflected related angles.

### Key Concepts

#### Unit Circle Coordinates & Quadrant Reductions
- Unit Circle Coordinates: A point rotated anticlockwise by \(\theta\) from \((1, 0)\) has position \((\cos\theta, \sin\theta)\) with gradient \(\tan\theta = \frac{y}{x}\).
- ASTC Sign Pattern: Ratios positive by quadrant are All (Q1), Sine (Q2: \(\pi - \alpha\)), Tan (Q3: \(\pi + \alpha\)), Cosine (Q4: \(2\pi - \alpha\)).
- Even & Odd Parity: Cosine is even (\(\cos(-\theta) = \cos\theta\)), while sine and tangent are odd (\(\sin(-\theta) = -\sin\theta\), \(\tan(-\theta) = -\tan\theta\)).
- Complementary Co-Function Shift: Measuring from the vertical axis swaps co-functions: \(\sin(\frac{\pi}{2} - \theta) = \cos\theta\) and \(\cos(\frac{\pi}{2} - \theta) = \sin\theta\).

### Comparison: Unit Circle Reduction Formulas by Quadrant
| Quadrant & Angle Form | Sine & Cosine | Tangent |
| --- | --- | --- |
| Q2: \(\pi - \theta\) (\(180^\circ - \theta\)) | \(\sin(\pi - \theta) = \sin\theta\), \(\cos(\pi - \theta) = -\cos\theta\) | \(\tan(\pi - \theta) = -\tan\theta\) |
| Q3: \(\pi + \theta\) (\(180^\circ + \theta\)) | \(\sin(\pi + \theta) = -\sin\theta\), \(\cos(\pi + \theta) = -\cos\theta\) | \(\tan(\pi + \theta) = \tan\theta\) |
| Q4: \(2\pi - \theta\) or \(-\theta\) | \(\sin(-\theta) = -\sin\theta\), \(\cos(-\theta) = \cos\theta\) | \(\tan(-\theta) = -\tan\theta\) |

### Key Examples, Laws & Formulas
- **[Formula] Unit Circle & Parity Identities:**
  $$
  \begin{aligned}
  P(\theta) &= (\cos\theta, \sin\theta) \\
  \cos(-\theta) &= \cos\theta \\
  \sin(-\theta) &= -\sin\theta \\
  \sin\left(\frac{\pi}{2} - \theta\right) &= \cos\theta
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Evaluating Non-Acute & Negative Exact Angles:** Evaluate \(\cos\frac{5\pi}{6} + \tan\left(-\frac{2\pi}{3}\right) - \sin\frac{7\pi}{4}\).
  1. Reduce \(\cos\frac{5\pi}{6}\) (Q2, cosine negative):
     \(\cos\left(\pi - \frac{\pi}{6}\right) = -\cos\frac{\pi}{6} = -\frac{\sqrt{3}}{2}\)
  2. Reduce \(\tan\left(-\frac{2\pi}{3}\right)\) (tangent odd, then Q2):
     \(-\tan\frac{2\pi}{3} = -\left(-\tan\frac{\pi}{3}\right) = \sqrt{3}\)
  3. Reduce \(\sin\frac{7\pi}{4}\) (Q4, sine negative):
     \(\sin\left(2\pi - \frac{\pi}{4}\right) = -\sin\frac{\pi}{4} = -\frac{1}{\sqrt{2}}\)
  4. Combine terms:
     $$
     \begin{aligned}
     -\frac{\sqrt{3}}{2} + \sqrt{3} - \left(-\frac{1}{\sqrt{2}}\right) &= \frac{\sqrt{3}}{2} + \frac{1}{\sqrt{2}}
     \end{aligned}
     $$

### Cases & Evidence
- **Finding All Ratios From One Ratio & Quadrant Constraint:** Given \(\sin\theta = -\frac{3}{5}\) and \(\cos\theta > 0\), place \(\theta\) in Q4, build a \(3\text{--}4\text{--}5\) right triangle, and read \(\cos\theta = +\frac{4}{5}\) and \(\tan\theta = -\frac{3}{4}\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Mathematics Advanced Syllabus:** Requires exact reduction of angles beyond \([0, 2\pi]\) by adding or subtracting multiples of \(2\pi\) until an angle lands in standard position.

### Key Tension
Students occasionally measure related angles from the vertical axis (using \(\frac{\pi}{2} \pm \alpha\) or \(\frac{3\pi}{2} \pm \alpha\)) without switching sine and cosine, flipping the values.

### NESA Framing (`Calculate`)
Always express every non-acute angle relative to the horizontal axis (\(n\pi \pm \alpha\)) so the function name stays unchanged, and apply ASTC solely for the final sign.

## 2.2 Reciprocal trigonometric functions cosec, sec, and cot {#ma-t2-reciprocal-ratios}

- **Learn to:** Define cosec theta, sec theta, and cot theta as reciprocals of sine, cosine, and tangent, determine domain restrictions, and evaluate exact values.
- **NESA Keywords:** `Define`, `Calculate`, `Simplify`

Cosecant, secant, and cotangent invert sine, cosine, and tangent respectively, preserving quadrant signs while introducing undefined points at denominator zeros.

### Key Concepts

#### Reciprocal Definitions & Domain Exclusions
- Cosecant Definition: Inverting sine defines \(\operatorname{cosec}\theta = \frac{1}{\sin\theta}\), which is undefined wherever \(\theta = n\pi\).
- Secant Definition: Inverting cosine defines \(\sec\theta = \frac{1}{\cos\theta}\), undefined at odd multiples \(\theta = \frac{\pi}{2} + n\pi\).
- Cotangent Definition: Expressing \(\cot\theta = \frac{1}{\tan\theta} = \frac{\cos\theta}{\sin\theta}\) excludes \(\theta = n\pi\) and includes zeros at \(\frac{\pi}{2} + n\pi\).
- Quadrant Sign Preservation: Each reciprocal ratio takes the exact same positive or negative sign as its primary partner.

### Comparison: Primary vs Reciprocal Trigonometric Ratios
| Reciprocal Ratio | Primary Equivalent | Range & Undefined Points |
| --- | --- | --- |
| \(\operatorname{cosec}\theta\) (or \(\csc\theta\)) | \(\frac{1}{\sin\theta}\) | \(\|\operatorname{cosec}\theta\| \ge 1\); undefined at \(\theta = n\pi\) |
| \(\sec\theta\) | \(\frac{1}{\cos\theta}\) | \(\|\sec\theta\| \ge 1\); undefined at \(\theta = \frac{\pi}{2} + n\pi\) |
| \(\cot\theta\) | \(\frac{1}{\tan\theta} = \frac{\cos\theta}{\sin\theta}\) | All real values \((-\infty, \infty)\); undefined at \(\theta = n\pi\) |

### Key Examples, Laws & Formulas
- **[Formula] Reciprocal Trigonometric Definitions:**
  $$
  \begin{aligned}
  \operatorname{cosec}\theta &= \frac{1}{\sin\theta} \\
  \sec\theta &= \frac{1}{\cos\theta} \\
  \cot\theta &= \frac{\cos\theta}{\sin\theta}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Evaluating Exact Reciprocal Values & Products:** Evaluate \(\sec\frac{5\pi}{6} \cdot \cot\frac{4\pi}{3} + \operatorname{cosec}^2\frac{3\pi}{4}\).
  1. Secant term: \(\cos\frac{5\pi}{6} = -\frac{\sqrt{3}}{2} \implies \sec\frac{5\pi}{6} = -\frac{2}{\sqrt{3}}\)
  2. Cotangent term: \(\tan\frac{4\pi}{3} = \tan\frac{\pi}{3} = \sqrt{3} \implies \cot\frac{4\pi}{3} = \frac{1}{\sqrt{3}}\)
  3. Cosecant squared term: \(\sin\frac{3\pi}{4} = \frac{1}{\sqrt{2}} \implies \operatorname{cosec}\frac{3\pi}{4} = \sqrt{2}\), so \(\operatorname{cosec}^2\frac{3\pi}{4} = 2\)
  4. Combine:
     $$
     \begin{aligned}
     \left(-\frac{2}{\sqrt{3}}\right)\left(\frac{1}{\sqrt{3}}\right) + 2 &= -\frac{2}{3} + 2 \\
     &= \frac{4}{3}
     \end{aligned}
     $$

### Cases & Evidence
- **Distinguishing Reciprocal Values From Inverse Angles:** Writing \(\sin^{-1}(0.5)\) finds an angle (\(\frac{\pi}{6}\)), whereas \((\sin 0.5)^{-1} = \operatorname{cosec}(0.5)\) calculates the numerical reciprocal of the sine output.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Notation Standard:** Uses both \(\operatorname{cosec}\theta\) and \(\csc\theta\); never use \(\cot\theta = \frac{1}{\tan\theta}\) blindly at \(\theta = \frac{\pi}{2}\) where \(\tan\frac{\pi}{2}\) is undefined even though \(\cot\frac{\pi}{2} = \frac{\cos(\pi/2)}{\sin(\pi/2)} = 0\).

### Key Tension
Students frequently mix up \(\sec\) and \(\operatorname{cosec}\) by matching initial letters ("c" with cosine) instead of tracking the third letter (co**s**ec = 1/**s**in, se**c** = 1/**c**os, co**t** = 1/**t**an), or confuse \(\sec\theta\) with inverse notation \(\cos^{-1}\theta\).

### NESA Framing (`Calculate`)
Convert reciprocal expressions immediately into \(\sin\theta\) and \(\cos\theta\) quotients so ASTC quadrants and boundary zeros like \(\cot\frac{\pi}{2} = 0\) are unmistakable.

## 2.3 Pythagorean identities and proving trigonometric identities {#ma-t2-pythagorean-identities}

- **Learn to:** Derive and apply the Pythagorean identities sin^2 theta + cos^2 theta = 1, 1 + tan^2 theta = sec^2 theta, and 1 + cot^2 theta = cosec^2 theta to simplify expressions and construct formal proofs.
- **NESA Keywords:** `Derive`, `Simplify`, `Prove`

Three Pythagorean identities arise directly from the unit circle equation and govern algebraic simplification and formal LHS-to-RHS trigonometric proofs.

### Key Concepts

#### Pythagorean Triad & Formal Proof Rules
- Fundamental Identity: Squaring unit circle coordinates gives \(\sin^2\theta + \cos^2\theta = 1\), rearranging to \(1 - \cos^2\theta = \sin^2\theta\).
- Secant–Tangent Identity: Dividing the fundamental sum by \(\cos^2\theta\) derives \(\tan^2\theta + 1 = \sec^2\theta\).
- Cosecant–Cotangent Identity: Dividing the fundamental sum by \(\sin^2\theta\) derives \(1 + \cot^2\theta = \operatorname{cosec}^2\theta\).
- One-Sided Proof Discipline: Start with the more complex side (LHS or RHS) and transform algebraically without cross-multiplying across the unproved equals sign.

### Comparison: The Three Pythagorean Identities & Rearrangements
| Core Identity | Derivation Method | Common Factorisation Form |
| --- | --- | --- |
| \(\sin^2\theta + \cos^2\theta = 1\) | Substitute \(x = \cos\theta, y = \sin\theta\) into \(x^2 + y^2 = 1\) | \(1 - \cos^2\theta = (1 - \cos\theta)(1 + \cos\theta) = \sin^2\theta\) |
| \(1 + \tan^2\theta = \sec^2\theta\) | Divide \(\sin^2\theta + \cos^2\theta = 1\) by \(\cos^2\theta\) | \(\sec^2\theta - \tan^2\theta = (\sec\theta - \tan\theta)(\sec\theta + \tan\theta) = 1\) |
| \(1 + \cot^2\theta = \operatorname{cosec}^2\theta\) | Divide \(\sin^2\theta + \cos^2\theta = 1\) by \(\sin^2\theta\) | \(\operatorname{cosec}^2\theta - \cot^2\theta = 1\) |

### Key Examples, Laws & Formulas
- **[Formula] Pythagorean & Quotient Trigonometric Identities:**
  $$
  \begin{aligned}
  \sin^2\theta + \cos^2\theta &= 1 \\
  1 + \tan^2\theta &= \sec^2\theta \\
  1 + \cot^2\theta &= \operatorname{cosec}^2\theta
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Proving a Rational Identity One-Sidedly:** Prove that \(\frac{\sin\theta}{1 - \cos\theta} - \cot\theta = \operatorname{cosec}\theta\).
  $$
  \begin{aligned}
  \text{LHS} &= \frac{\sin\theta}{1 - \cos\theta} - \frac{\cos\theta}{\sin\theta} \\
  &= \frac{\sin^2\theta - \cos\theta(1 - \cos\theta)}{\sin\theta(1 - \cos\theta)} \\
  &= \frac{\sin^2\theta + \cos^2\theta - \cos\theta}{\sin\theta(1 - \cos\theta)} \\
  &= \frac{1 - \cos\theta}{\sin\theta(1 - \cos\theta)} \\
  &= \frac{1}{\sin\theta} \\
  &= \operatorname{cosec}\theta = \text{RHS}
  \end{aligned}
  $$

### Cases & Evidence
- **Conjugate Multiplication Trick in Identities:** Expressions containing \(1 \pm \sin\theta\) or \(1 \pm \cos\theta\) in the denominator often simplify rapidly upon multiplying top and bottom by the conjugate to create \(1 - \sin^2\theta = \cos^2\theta\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Marking Criteria:** Requires every step of a "Prove" or "Show that" question to proceed strictly from LHS to RHS (or meet at a common middle expression independently).

### Key Tension
Manipulating both sides of an identity simultaneously (e.g. multiplying both sides by a denominator to "show 1 = 1") commits circular reasoning and loses proof marks in HSC examinations.

### NESA Framing (`Prove`)
Convert everything into \(\sin\theta\) and \(\cos\theta\), combine fractions over a common denominator, and look for \(\sin^2\theta + \cos^2\theta = 1\) or difference of two squares.

## 2.4 Solving trigonometric equations on restricted domains {#ma-t2-trig-equations}

- **Learn to:** Solve trigonometric equations involving linear, scaled/shifted, and quadratic forms, as well as equations requiring Pythagorean or quotient identities.
- **NESA Keywords:** `Solve`, `Calculate`

Solving trigonometric equations systematically relies on finding the acute reference angle, mapping valid ASTC quadrants, and adjusting domain bounds before dividing.

### Key Concepts

#### Domain Scaling & Quadratic Reduction Strategies
- Positive Reference Angle: Drop any minus sign to solve \(\sin\alpha = |k|\) for acute \(\alpha\), then pick quadrants using the original sign.
- Domain Adjustment First: For \(\sin(ax + b) = k\) on \([p, q]\), transform the interval to \([ap + b, aq + b]\) before listing all matching angles.
- Quadratic Trig Factorisation: Equations like \(2\cos^2 x - \cos x - 1 = 0\) factorise directly or require converting mixed ratios via \(\sin^2 x + \cos^2 x = 1\).
- Homogeneous Ratio Division: Dividing \(a\sin x + b\cos x = 0\) by \(\cos x\) (after confirming \(\cos x \neq 0\)) reduces it cleanly to \(\tan x = -\frac{b}{a}\).

### Comparison: Step-by-Step Solvers by Trigonometric Equation Type
| Equation Pattern | Primary Technique | Critical Verification |
| --- | --- | --- |
| \(\sin(nx - \phi) = k\), \(x \in [0, 2\pi]\) | Let \(u = nx - \phi\); adjust domain to \([-\phi, 2n\pi - \phi]\) | List all coterminal angles in adjusted bounds before reversing \(u\) to \(x\) |
| \(a\sin^2 x + b\cos x + c = 0\) | Replace \(\sin^2 x = 1 - \cos^2 x\) to form quadratic in \(\cos x\) | Reject roots outside \([-1, 1]\) before solving for angles |
| \(a\sin x = b\cos x\) | Check if \(\cos x = 0\) solves it; otherwise divide by \(\cos x\) for \(\tan x = \frac{b}{a}\) | Never divide by a variable ratio such as \(\sin x\) without keeping \(\sin x = 0\) roots |

### Key Examples, Laws & Formulas
- **[Formula] General Solution Spacing Summary:**
  $$
  \begin{aligned}
  \sin u = \sin\alpha &\implies u \in \{\alpha + 2n\pi,\; \pi - \alpha + 2n\pi\} \\
  \cos u = \cos\alpha &\implies u = \pm\alpha + 2n\pi \\
  \tan u = \tan\alpha &\implies u = \alpha + n\pi
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Shifted Angle & Identity Quadratic Equations:** Solve (1) \(2\sin\left(2x - \frac{\pi}{3}\right) = -\sqrt{3}\) for \(0 \le x \le \pi\), and (2) \(2\cos^2 x + 3\sin x - 3 = 0\) on \([0, 2\pi]\).
  1. Part 1 (Domain adjustment for \(u = 2x - \frac{\pi}{3}\)):
     Adjusted domain: \(-\frac{\pi}{3} \le u \le \frac{5\pi}{3}\)
     Solve \(\sin u = -\frac{\sqrt{3}}{2}\) in Q3/Q4: \(u = -\frac{\pi}{3},\; \frac{4\pi}{3},\; \frac{5\pi}{3}\)
     Reverse substitution \(2x = u + \frac{\pi}{3}\): \(x = 0,\; \frac{5\pi}{6},\; \pi\)
  2. Part 2 (Pythagorean quadratic):
     $$
     \begin{aligned}
     2(1 - \sin^2 x) + 3\sin x - 3 &= 0 \\
     2\sin^2 x - 3\sin x + 1 &= 0 \\
     (2\sin x - 1)(\sin x - 1) &= 0
     \end{aligned}
     $$
     Solutions on \([0, 2\pi]\): \(x = \frac{\pi}{6},\; \frac{\pi}{2},\; \frac{5\pi}{6}\)

### Cases & Evidence
- **Rejecting Extraneous Roots Outside [-1, 1]:** After factoring a quadratic equation in \(\sin x\) or \(\cos x\) such as \((2\cos x - 1)(\cos x + 2) = 0\), explicitly write "no solution for \(\cos x = -2\) since \(-1 \le \cos x \le 1\)" before solving \(\cos x = \frac{1}{2}\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Marking Guidelines:** Awards method marks for domain adjustment and stating the reference angle explicitly; missing a solution due to unadjusted domain limits loses 1–2 marks.

### Key Tension
Dividing both sides of \(\sin x\cos x = \sin x\) by \(\sin x\) silently deletes all solutions where \(\sin x = 0\), and solving \(\sin(2x) = k\) only on \([0, 2\pi]\) before halving drops the second half of the roots.

### NESA Framing (`Solve`)
Transform the domain inequality to match the inner angle argument before selecting ASTC quadrants, and factor instead of dividing whenever a common trig factor appears.

## 2.5 Basic graphs of y = sin x, y = cos x, and y = tan x {#ma-t2-basic-trig-graphs}

- **Learn to:** Sketch y = sin x, y = cos x, and y = tan x in radians and degrees, identifying domain, range, period, amplitude, axial intercepts, symmetry, and asymptotes.
- **NESA Keywords:** `Sketch`, `Describe`, `Compare`

Projecting unit circle coordinates onto horizontal angle axes generates smooth periodic waves for sine and cosine of period 2pi, and repeating vertical-asymptote branches for tangent of period pi.

### Key Concepts

#### Wave Properties, Symmetry & Tangent Asymptotes
- Sine Wave Features: Starts at \((0, 0)\) with odd symmetry, amplitude \(1\), range \([-1, 1]\), period \(2\pi\), and roots at \(n\pi\).
- Cosine Wave Features: Peaks at \((0, 1)\) with even symmetry, amplitude \(1\), range \([-1, 1]\), period \(2\pi\), and roots at odd multiples of \(\frac{\pi}{2}\).
- Tangent Curve Structure: Odd function repeating every \(\pi\) with range \((-\infty, \infty)\), zeros at \(n\pi\), and vertical asymptotes where \(\cos x = 0\).
- Quarter-Period Landmarks: Dividing the \(2\pi\) period into quarters of \(\frac{\pi}{2}\) locates every intercept, maximum, and minimum cleanly.

### Comparison: Structural Comparison of Basic Trigonometric Graphs
| Property | y = sin x & y = cos x | y = tan x |
| --- | --- | --- |
| Domain & Asymptotes | All real \(x\); no asymptotes | \(x \neq \frac{\pi}{2} + n\pi\); vertical asymptotes at odd halves of \(\pi\) |
| Range & Amplitude | Range \([-1, 1]\), amplitude \(1\) | Range \((-\infty, \infty)\); amplitude undefined (unbounded) |
| Period & Parity | Period \(2\pi\); \(\sin x\) is odd, \(\cos x\) is even | Period \(\pi\); \(\tan x\) is odd |
| Intercepts | \(\sin x = 0\) at \(n\pi\); \(\cos x = 0\) at \(\frac{\pi}{2} + n\pi\) | \(\tan x = 0\) at \(n\pi\); \(y\)-intercept \((0, 0)\) |

### Key Examples, Laws & Formulas
- **[Formula] Basic Trigonometric Graph Parameters:**
  $$
  \begin{aligned}
  T_{\sin} &= T_{\cos} = 2\pi \\
  T_{\tan} &= \pi \\
  \text{Asymptotes of } \tan x: &\quad x = \frac{\pi}{2} + n\pi \quad (n \in \mathbb{Z})
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Key Points on [-pi, pi] & Intersection sin x = cos x:** List quarter-period anchor points on \([-\pi, \pi]\) and locate where \(\sin x = \cos x\).
  1. \(y = \sin x\) anchors: \((-\pi, 0),\; \left(-\frac{\pi}{2}, -1\right),\; (0, 0),\; \left(\frac{\pi}{2}, 1\right),\; (\pi, 0)\)
  2. \(y = \cos x\) anchors: \((-\pi, -1),\; \left(-\frac{\pi}{2}, 0\right),\; (0, 1),\; \left(\frac{\pi}{2}, 0\right),\; (\pi, -1)\)
  3. Intersections (\(\sin x = \cos x \implies \tan x = 1\)):
     \(\left(-\frac{3\pi}{4}, -\frac{1}{\sqrt{2}}\right)\) and \(\left(\frac{\pi}{4}, \frac{1}{\sqrt{2}}\right)\)

### Cases & Evidence
- **Gradient at the Origin & Inflection Points:** Near \(x = 0\), both \(y = \sin x\) and \(y = \tan x\) cross the origin with slope \(1\) (tangent to \(y = x\)), giving points of inflection at every root rather than vertical corners.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Examination Guidelines:** Expects trigonometric graphs in radians to show scaled \(\pi\)-fraction ticks, dashed asymptotes for \(\tan x\), and smooth rounded crests/troughs.

### Key Tension
Students frequently assign an amplitude of 1 or a period of 2\pi to \(y = \tan x\), or sketch \(\sin x\) and \(\cos x\) with sharp triangular peaks instead of smooth horizontal tangents at \(y = \pm 1\).

### NESA Framing (`Sketch`)
Mark ticks at every \(\frac{\pi}{2}\) along the horizontal axis, plot the five quarter-period anchor points for sine/cosine or asymptotes for tangent, and connect smoothly.
