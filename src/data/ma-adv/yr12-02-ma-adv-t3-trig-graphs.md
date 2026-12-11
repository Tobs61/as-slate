---
coursePart: "Year 12 · Trigonometric Functions and Graphs (MA-T3)"
weighting: "Year 12 Core Topic (~10–15% of HSC Mathematics Advanced course)"
principalFocus: "Students apply graphical transformations, amplitude, period, phase shift, and vertical translation, to trigonometric curves, combine periodic waves, solve equations graphically, and model cyclical real-world phenomena."
themesAndChallenges:
  - "Predict amplitude, centre axis, range, period, phase shift, and asymptotes of transformed sine, cosine, and tangent functions"
  - "Apply the quarter-period method after factoring horizontal scale factor a from y = k f(a(x - b)) + c"
  - "Determine exact intersection counts and solve non-algebraic trigonometric equations or inequalities graphically"
  - "Sketch combined and absolute-value periodic graphs such as sin x + cos x and |sin(ax)| via ordinates"
  - "Construct and interpret sinusoidal models of tides, Ferris wheels, seasonal temperatures, and daylight hours"
groups:
  - id: "t3-trig-transformations"
    index: "01"
    title: "Transformed Trigonometric Functions"
  - id: "t3-trig-applications"
    index: "02"
    title: "Graphical Equations, Combinations & Modelling"
---

# 01. Transformed Trigonometric Functions {#t3-trig-transformations}

## 1.1 Amplitude, vertical shifts, and reflections of sine and cosine {#ma-t3-amplitude-vertical}

- **Learn to:** Examine vertical dilations, reflections across the x-axis, and vertical translations of y = sin x and y = cos x to identify amplitude, principal axis, and range.
- **NESA Keywords:** `Sketch`, `Describe`, `Identify`

Vertical parameter k sets wave amplitude |k| and orientation, while constant c shifts the oscillation centre axis to y = c and bounds the range between c - |k| and c + |k|.

### Key Concepts

#### Vertical Scaling, Centre Line & Range
- Positive Wave Amplitude: In \(y = k\sin x + c\) or \(y = k\cos x + c\), half the peak-to-trough height is \(|k|\), always positive.
- Vertical Reflection Sign: Negative \(k\) flips the graph across the principal axis \(y = c\), inverting crests into troughs.
- Principal Equilibrium Axis: Constant \(c\) translates the entire wave vertically so the midline sits at \(y = c\).
- Exact Output Bounds: Every sine or cosine wave achieves maximum \(c + |k|\) and minimum \(c - |k|\), giving range \([c - |k|, c + |k|]\).

### Comparison: Vertical Parameters in y = k f(x) + c
| Parameter Case | Amplitude & Midline | Range & Wave Shape |
| --- | --- | --- |
| \(k > 0\), \(c = 0\) | Amplitude \(k\), midline \(y = 0\) | Range \([-k, k]\); standard orientation |
| \(k < 0\), \(c = 0\) | Amplitude \(\|k\| = -k\), midline \(y = 0\) | Range \([-\|k\|, \|k\|]\); \(-\cos x\) starts at a trough \((0, -\|k\|)\) |
| General \(k \neq 0\), \(c \neq 0\) | Amplitude \(\|k\|\), midline \(y = c\) | Range \([c - \|k\|, c + \|k\|]\); half of peak-to-trough difference equals \(\|k\|\) |

### Key Examples, Laws & Formulas
- **[Formula] Amplitude, Midline & Range Formulas:**
  $$
  \begin{aligned}
  \text{Amplitude} &= |k| = \frac{y_{\max} - y_{\min}}{2} \\
  c &= \frac{y_{\max} + y_{\min}}{2} \\
  \text{Range} &= [c - |k|,\; c + |k|]
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Inverted Cosine With Vertical Shift:** Sketch \(y = 1 - 2\cos x\) on \([0, 2\pi]\) and locate its \(x\)-intercepts.
  1. Rewrite in standard form: \(y = -2\cos x + 1\)
  2. Read parameters: Amplitude \(|-2| = 2\), midline \(y = 1\), range \([-1, 3]\)
  3. Quarter-period landmarks (reflected cosine):
     Troughs at \((0, -1)\) and \((2\pi, -1)\); peak at \((\pi, 3)\); midline crossings at \(\left(\frac{\pi}{2}, 1\right)\) and \(\left(\frac{3\pi}{2}, 1\right)\)
  4. Solve \(x\)-intercepts (\(y = 0\)):
     \(1 - 2\cos x = 0 \implies \cos x = \frac{1}{2} \implies x = \frac{\pi}{3},\; \frac{5\pi}{3}\)

### Cases & Evidence
- **Determining Whether Transformed Waves Have x-Intercepts:** A wave \(y = k\sin(ax) + c\) crosses the \(x\)-axis if and only if \(0\) lies inside \([c - |k|, c + |k|]\), equivalently \(|c| \le |k|\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Marking Guidelines:** Always expects amplitude stated as a positive scalar (\(|k|\)) and dashed principal axis \(y = c\) shown when sketching vertically shifted trigonometric curves.

### Key Tension
Students often state amplitude as a negative number when \(k < 0\) (e.g. writing "-3" for \(y = -3\sin x\)) or read \(\max - \min = 2|k|\) as the amplitude instead of dividing by two.

### NESA Framing (`Sketch`)
Plot the dashed midline \(y = c\) and horizontal ceiling/floor bounds \(c \pm |k|\) first, then trace peaks, troughs, and midline crossings smoothly.

## 1.2 Horizontal dilations, period, and frequency {#ma-t3-period-frequency}

- **Learn to:** Determine the period and horizontal scale factor of y = sin(ax) and y = cos(ax), and sketch multiple or partial cycles accurately over restricted domains.
- **NESA Keywords:** `Calculate`, `Sketch`, `Describe`

Coefficient a compresses or stretches trigonometric waves horizontally by factor 1/|a|, altering the sine and cosine period from 2pi to 2pi/|a| and spacing quarter-cycle landmarks.

### Key Concepts

#### Period Formula, Parity & Quarter-Cycle Scaling
- Sine & Cosine Period: Horizontal coefficient \(a\) scales the fundamental cycle length to \(T = \frac{2\pi}{|a|}\).
- Cycle Frequency Link: Over an interval of width \(2\pi\), the curve \(y = \sin(ax)\) completes exactly \(|a|\) full oscillations.
- Quarter-Period Spacing: Dividing \(T\) by \(4\) locates successive intercepts, crests, and troughs every \(\frac{T}{4} = \frac{\pi}{2|a|}\) units.
- Negative Inner Coefficient: When \(a < 0\), apply parity identities \(\sin(-|a|x) = -\sin(|a|x)\) and \(\cos(-|a|x) = \cos(|a|x)\) immediately.

### Comparison: Effect of Parameter a on Period and Key Landmarks
| Function | Period T | Quarter-Cycle Step & Cycles in [0, 2pi] |
| --- | --- | --- |
| \(y = \sin(2x)\) | \(\frac{2\pi}{2} = \pi\) | Quarter step \(\frac{\pi}{4}\); completes \(2\) full cycles on \([0, 2\pi]\) |
| \(y = \cos\left(\frac{x}{2}\right)\) | \(\frac{2\pi}{1/2} = 4\pi\) | Quarter step \(\pi\); completes half a cycle on \([0, 2\pi]\) |
| \(y = \sin(\pi x)\) | \(\frac{2\pi}{\pi} = 2\) | Rational period \(2\); quarter step \(\frac{1}{2}\) (no \(\pi\) on \(x\)-axis) |

### Key Examples, Laws & Formulas
- **[Formula] Period & Frequency Equations:**
  $$
  \begin{aligned}
  T &= \frac{2\pi}{|a|} \quad (\sin, \cos) \\
  f &= \frac{1}{T} = \frac{|a|}{2\pi} \\
  \text{Quarter-step} &= \frac{T}{4} = \frac{\pi}{2|a|}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Sketching Multiple Cycles Over [0, 2pi]:** Sketch \(y = 3\cos(2x)\) for \(0 \le x \le 2\pi\).
  1. Amplitude & period: Amplitude \(3\); period \(T = \frac{2\pi}{2} = \pi\) (\(2\) complete cycles on \([0, 2\pi]\))
  2. Quarter-cycle step: \(\frac{T}{4} = \frac{\pi}{4}\)
  3. Key points:
     Crests: \((0, 3),\; (\pi, 3),\; (2\pi, 3)\)
     Troughs: \(\left(\frac{\pi}{2}, -3\right),\; \left(\frac{3\pi}{2}, -3\right)\)
     \(x\)-intercepts: \(\frac{\pi}{4},\; \frac{3\pi}{4},\; \frac{5\pi}{4},\; \frac{7\pi}{4}\)

### Cases & Evidence
- **Finding Parameter a From Adjacent Peak and Trough:** If a curve drops from a local maximum at \(x_1\) to the next local minimum at \(x_2\), the distance \(x_2 - x_1\) equals half a period \(\frac{T}{2}\), so \(T = 2(x_2 - x_1)\) and \(|a| = \frac{\pi}{x_2 - x_1}\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Examination Standards:** Requires endpoints of the stated domain (such as \(x = 0\) and \(x = 2\pi\)) to be plotted and labelled accurately even when the domain is not an integer multiple of \(T\).

### Key Tension
Students often multiply \(2\pi\) by \(a\) instead of dividing by \(|a|\), or forget that \(y = \sin(\pi x)\) has a clean integer period of \(2\) rather than \(2\pi\).

### NESA Framing (`Sketch`)
Compute period \(T = \frac{2\pi}{|a|}\) and step size \(\frac{T}{4}\) before drawing axes so every intercept and extremum lands cleanly on labelled ticks.

## 1.3 Phase shifts and combined sine/cosine transformations {#ma-t3-phase-shift-combined}

- **Learn to:** Sketch and determine equations of combined curves y = k sin(a(x - b)) + c and y = k cos(a(x - b)) + c, including calculating axial intercepts and phase equivalences.
- **NESA Keywords:** `Sketch`, `Describe`, `Solve`

Factoring the horizontal multiplier inside y = k f(a(x - b)) + c isolates exact phase shift b, enabling rapid sketching via shifted quarter-cycle anchor points and algebraic intercept checks.

### Key Concepts

#### Factored Phase Shift & Equivalence Identities
- Factored Phase Isolation: Rewrite \(\sin(ax + d)\) as \(\sin\left(a\left(x + \frac{d}{a}\right)\right)\) so phase shift equals \(-\frac{d}{a}\), not \(-d\).
- Anchor-Point Shifting: Replace standard starting \(x = 0\) with \(x = b\), then add successive quarter-periods \(\frac{T}{4}\) across one cycle.
- Exact Intercept Calculation: Set \(x = 0\) for the \(y\)-intercept and solve \(k\sin(a(x - b)) + c = 0\) directly for all \(x\)-intercepts.
- Sine–Cosine Equivalence: Shifting sine left by \(\frac{\pi}{2}\) yields cosine: \(\sin\left(x + \frac{\pi}{2}\right) = \cos x\) and \(\cos\left(x - \frac{\pi}{2}\right) = \sin x\).

### Comparison: Extracting Parameters From y = k sin(ax + d) + c
| Property | Formula | Check Example: y = 2 sin(3x - pi/2) + 1 |
| --- | --- | --- |
| Factored form | \(k\sin\left(a\left(x + \frac{d}{a}\right)\right) + c\) | \(2\sin\left(3\left(x - \frac{\pi}{6}\right)\right) + 1\) |
| Amplitude, Period, Midline | \(\|k\|\), \(T = \frac{2\pi}{\|a\|}\), \(y = c\) | Amplitude \(2\), period \(\frac{2\pi}{3}\), midline \(y = 1\) |
| Phase shift | \(b = -\frac{d}{a}\) (right if \(b > 0\)) | Shifted \(\frac{\pi}{6}\) units to the right |

### Key Examples, Laws & Formulas
- **[Formula] Combined Sinusoidal Form & Phase Identities:**
  $$
  \begin{aligned}
  y &= k\sin(a(x - b)) + c \\
  \sin\left(x + \frac{\pi}{2}\right) &= \cos x \\
  \cos\left(x - \frac{\pi}{2}\right) &= \sin x
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Sketching a Phase-Shifted Wave With Intercepts:** Sketch \(y = 2\cos\left(2x + \frac{\pi}{3}\right) - 1\) for \(0 \le x \le \pi\).
  1. Factor inside angle: \(y = 2\cos\left(2\left(x + \frac{\pi}{6}\right)\right) - 1\)
  2. Read parameters: Amplitude \(2\), midline \(y = -1\), range \([-3, 1]\), period \(\pi\), quarter-step \(\frac{\pi}{4}\), shift \(\frac{\pi}{6}\) left
  3. Shift quarter-cycle anchors from \(x = -\frac{\pi}{6}\):
     Peak \(\left(-\frac{\pi}{6}, 1\right) \to\) midline \(\left(\frac{\pi}{12}, -1\right) \to\) trough \(\left(\frac{\pi}{3}, -3\right) \to\) midline \(\left(\frac{7\pi}{12}, -1\right) \to\) peak \(\left(\frac{5\pi}{6}, 1\right)\)
  4. Endpoints & \(x\)-intercepts:
     At \(x = 0\) and \(x = \pi\): \(y = 2\cos\frac{\pi}{3} - 1 = 0\)
     Solve \(\cos\left(2x + \frac{\pi}{3}\right) = \frac{1}{2}\): \(x = 0,\; \frac{2\pi}{3},\; \pi\)

### Cases & Evidence
- **Infinite Equivalent Equations for Any Sinusoidal Graph:** Every sinusoidal wave can be written validly with either \(\sin\) or \(\cos\) and positive or negative \(k\) by adjusting the phase shift \(b\); check all key points rather than matching one rigid phase angle.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Examiners:** Expect students to verify endpoints \(f(0)\) and \(f(\text{end})\) explicitly whenever the phase shift leaves the graph mid-cycle at domain boundaries.

### Key Tension
Students routinely read \(\cos\left(2x - \frac{\pi}{3}\right)\) as shifted \(\frac{\pi}{3}\) right rather than factoring \(2\left(x - \frac{\pi}{6}\right)\) to find the true right shift of \(\frac{\pi}{6}\).

### NESA Framing (`Sketch`)
Factor \(a\) inside the angle immediately, locate one shifted cycle starting at \(x = b\) in quarter-steps \(\frac{T}{4}\), then clip neatly to the required domain.

## 1.4 Transformations of the tangent function {#ma-t3-tan-transformations}

- **Learn to:** Sketch transformed tangent graphs y = k tan(a(x - b)) + c, locating period, vertical asymptotes, horizontal inflection centres, and axial intercepts.
- **NESA Keywords:** `Sketch`, `Describe`

Transforming y = tan x scales its fundamental period to pi/|a|, shifts inflection centres to (b + n*pi/a, c), and locates asymptotes half a period away from each centre.

### Key Concepts

#### Tangent Period, Asymptotes & Vertical Scale
- Reduced Period Rule: Tangent curves repeat every \(T = \frac{\pi}{|a|}\) radians rather than \(\frac{2\pi}{|a|}\).
- Asymptote General Equation: Solving \(a(x - b) = \frac{\pi}{2} + n\pi\) places dashed vertical barriers at \(x = b + \frac{(2n + 1)\pi}{2a}\).
- Vertical Multiplier Effect: Coefficient \(k\) stretches steepness vertically (fixing \(y = c \pm k\) at quarter-periods) without bounding the range.
- Negative Reflection: Making \(k < 0\) flips each rising branch into a strictly decreasing curve passing through \((b, c)\).

### Comparison: Features of Transformed y = k tan(a(x - b)) + c
| Feature | Algebraic Rule | Sketching Role |
| --- | --- | --- |
| Period | \(T = \frac{\pi}{\|a\|}\) | Spacing between consecutive asymptotes or roots |
| Inflection centres | \(x = b + \frac{n\pi}{a}\), height \(y = c\) | Midway between adjacent vertical asymptotes (\(x\)-intercepts when \(c = 0\)) |
| Quarter-period points | \(x = b \pm \frac{\pi}{4a}\), height \(y = c \pm k\) | Fixes vertical steepness so branches have accurate curvature |

### Key Examples, Laws & Formulas
- **[Formula] Transformed Tangent Period & Asymptotes:**
  $$
  \begin{aligned}
  y &= k\tan(a(x - b)) + c \\
  T &= \frac{\pi}{|a|} \\
  \text{Asymptotes:} &\quad a(x - b) = \frac{\pi}{2} + n\pi \quad (n \in \mathbb{Z})
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Sketching a Shifted & Vertically Translated Tangent:** Sketch \(y = \tan\left(2x - \frac{\pi}{2}\right) + 1\) for \(0 \le x \le \pi\).
  1. Factor inside angle: \(y = \tan\left(2\left(x - \frac{\pi}{4}\right)\right) + 1\)
  2. Period & inflection centres: Period \(T = \frac{\pi}{2}\); midline \(y = 1\); centres at \(\left(\frac{\pi}{4}, 1\right)\) and \(\left(\frac{3\pi}{4}, 1\right)\)
  3. Vertical asymptotes on \([0, \pi]\):
     \(2x - \frac{\pi}{2} = \frac{\pi}{2} + n\pi \implies x = \frac{\pi}{2} + \frac{n\pi}{2}\), giving \(x = 0,\; \frac{\pi}{2},\; \pi\)
  4. \(x\)-intercepts (\(y = 0\)):
     \(\tan\left(2x - \frac{\pi}{2}\right) = -1 \implies 2x - \frac{\pi}{2} = -\frac{\pi}{4},\; \frac{3\pi}{4} \implies x = \frac{\pi}{8},\; \frac{5\pi}{8}\)

### Cases & Evidence
- **Co-Function Shift Converting Tangent Branches:** Note that \(\tan\left(x - \frac{\pi}{2}\right) = -\cot x\), demonstrating how shifting tangent by half a period turns zeros into asymptotes and reverses branch behaviour around \(x = 0\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Mathematics Advanced Marking Standards:** Requires at least one pair of non-zero guide coordinates (or axial intercepts) and exact asymptote equations on tangent sketches.

### Key Tension
Students frequently apply \(\frac{2\pi}{|a|}\) for the period of \(\tan(ax)\) by mistake, or plot asymptotes without drawing dashed vertical lines and labelling their exact equations.

### NESA Framing (`Sketch`)
Find the vertical asymptotes first by setting the inner angle equal to \(\pm\frac{\pi}{2} + n\pi\), locate inflection midpoints at height \(c\), and solve for \(x\)-intercepts when \(c \neq 0\).

# 02. Graphical Equations, Combinations & Modelling {#t3-trig-applications}

## 2.1 Solving trigonometric equations and inequalities graphically {#ma-t3-graphical-trig-solutions}

- **Learn to:** Use graphs of trigonometric functions alongside lines or other curves to count exact numbers of solutions and solve trigonometric inequalities on restricted domains.
- **NESA Keywords:** `Solve`, `Analyse`, `Sketch`

Overlaying a line or curve onto a trigonometric graph converts transcendental equations into countable intersections and reduces periodic inequalities to reading regions above or below a boundary.

### Key Concepts

#### Intersection Counting & Inequality Regions
- Horizontal Threshold Sweep: Intersections of \(y = k\sin(ax) + c\) with \(y = m\) track solution counts across peaks, midlines, and domain endpoints.
- Transcendental Line Cuts: Equations like \(\sin x = \frac{x}{2\pi}\) cannot be solved algebraically, so graphing both curves reveals exact root counts.
- Gradient Bound Rule: Because \(-1 \le \sin x \le 1\), any line \(y = mx\) can intersect \(\sin x\) only where \(|mx| \le 1\), bounding search intervals to \(|x| \le \frac{1}{|m|}\).
- Reading Periodic Inequalities: Shading intervals where \(f(x) \ge m\) requires solving equality boundary points first and inspecting the sketch inside domain limits.

### Comparison: Reading Solution Counts for k sin(x) = m on [0, 2pi]
| Height m Relative to Peaks (±\|k\|) | Number of Intersections | Reason |
| --- | --- | --- |
| \(\|m\| > \|k\|\) | Zero solutions | Horizontal line lies strictly above crest or below trough |
| \(m = \pm \|k\|\) | One solution per full cycle | Horizontal line touches crest or trough tangentially |
| \(0 < \|m\| < \|k\|\) | Two solutions per full cycle | Line cuts upward and downward slopes on each wave lobe |

### Key Examples, Laws & Formulas
- **[Formula] Bounding Condition for Trig-Linear Intersections:**
  $$
  \begin{aligned}
  k\sin(ax) &= mx + b \implies |mx + b| \le |k| \\
  \text{Compare } &y_{\text{line}}(\text{crest}) \text{ against } \pm |k|
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Counting Solutions to sin x = x/(3pi):** Find the exact number of real solutions to \(\sin x = \frac{x}{3\pi}\).
  1. Bound the \(x\)-interval: Since \(|\sin x| \le 1\), require \(\left|\frac{x}{3\pi}\right| \le 1 \implies -3\pi \le x \le 3\pi\)
  2. Origin behaviour: Both curves are odd and pass through \((0, 0)\); at \(x = 0\), \(\sin x\) has slope \(1 > \frac{1}{3\pi}\)
  3. Check positive crests on \((0, 3\pi]\):
     - At \(x = \frac{\pi}{2}\): line height is \(\frac{1}{6} < 1\), cutting the falling side once before \(\pi\)
     - At \(x = \frac{5\pi}{2}\): line height is \(\frac{5}{6} < 1\), cutting both rising and falling sides of the 2nd positive lobe
  4. Total by odd symmetry: \(1\) (at \(0\)) \(+ 3\) (positive) \(+ 3\) (negative) \(= 7\) solutions

### Cases & Evidence
- **Tangent Slope Check at the Origin (x = 0):** Near \(x = 0\), \(\sin x \approx x\) with gradient \(1\), so \(y = mx\) cuts \(y = \sin x\) in the first lobe \((0, \pi)\) only when \(0 < m < 1\); if \(m \ge 1\), the line stays strictly above \(\sin x\) for all \(x > 0\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Marking Standards:** Requires comparing exact heights at wave extrema (\(\frac{\pi}{2}, \frac{5\pi}{2}\)) numerically rather than guessing from an unscaled hand sketch.

### Key Tension
When counting intersections of \(\sin x = mx\), students often overlook the origin solution \((0, 0)\) or misjudge whether the line passes above or below a local crest at \(\frac{\pi}{2}, \frac{5\pi}{2}, \dots\).

### NESA Framing (`Analyse`)
Use \(|y| \le |k|\) to establish hard outer \(x\)-bounds, compare line height against wave crests/troughs at each quarter-cycle, and check origin slope before counting intersections.

## 2.2 Combining trigonometric curves and absolute value trig graphs {#ma-t3-combined-trig-curves}

- **Learn to:** Sketch sums, differences, and absolute values of trigonometric functions such as y = sin x + cos x, y = x + sin x, and y = |sin(ax)| via addition of ordinates and graphical reasoning.
- **NESA Keywords:** `Sketch`, `Analyse`

Adding two waves of identical frequency forms a single shifted sinusoid of altered amplitude, whereas rectifying via absolute value halves the period and turns troughs into upward arches.

### Key Concepts

#### Wave Superposition, Oblique Oscillations & Rectification
- Rectified Wave Period: Taking \(y = |\sin(ax)|\) or \(y = |\cos(ax)|\) flips negative lobes upward, halving the period to \(\frac{\pi}{|a|}\) with sharp root cusps.
- Harmonic Wave Sum: Combining \(\sin x + \cos x\) yields a pure sinusoid \(\sqrt{2}\sin\left(x + \frac{\pi}{4}\right)\) with amplitude \(\sqrt{2}\) and period \(2\pi\).
- Linear–Sine Superposition: Adding \(x + \sin x\) oscillates tangentially around the slant axis \(y = x\) between bounds \(y = x - 1\) and \(y = x + 1\).
- Multi-Frequency Ordinates: When periods \(T_1, T_2\) differ, the sum repeats at their least common multiple while zeros occur wherever \(f(x) = -g(x)\).

### Comparison: Behaviour of Combined & Absolute Trigonometric Curves
| Function | Period & Range | Distinguishing Anchor Points |
| --- | --- | --- |
| \(y = \|\sin x\|\) | Period \(\pi\), range \([0, 1]\) | Sharp V-cusps at \(n\pi\); arches peaking at \((\frac{\pi}{2} + n\pi, 1)\) |
| \(y = \sin x + \cos x\) | Period \(2\pi\), range \([-\sqrt{2}, \sqrt{2}]\) | Roots where \(\tan x = -1\) (\(\frac{3\pi}{4}, \frac{7\pi}{4}\)); peak at \((\frac{\pi}{4}, \sqrt{2})\) |
| \(y = x + \sin x\) | Non-periodic, range \((-\infty, \infty)\) | Crosses \(y = x\) at \(n\pi\); horizontal stationary inflections where \(\cos x = -1\) |

### Key Examples, Laws & Formulas
- **[Formula] Harmonic Addition Identity (Equal Frequency):**
  $$\sin x + \cos x = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right) = \sqrt{2}\cos\left(x - \frac{\pi}{4}\right)$$
- **[Worked Example] Worked Example: Sketching y = sin x + cos x via Ordinates:** Sketch \(y = \sin x + \cos x\) on \([0, 2\pi]\) by adding ordinates.
  1. Quarter-cycle sums:
     \(x = 0\): \(0 + 1 = 1\)
     \(x = \frac{\pi}{2}\): \(1 + 0 = 1\)
     \(x = \pi\): \(0 - 1 = -1\)
     \(x = \frac{3\pi}{2}\): \(-1 + 0 = -1\)
     \(x = 2\pi\): \(0 + 1 = 1\)
  2. Zeros (\(\sin x = -\cos x \implies \tan x = -1\)): \(x = \frac{3\pi}{4},\; \frac{7\pi}{4}\)
  3. Peak & trough: Maximum \(\left(\frac{\pi}{4}, \sqrt{2}\right)\) and minimum \(\left(\frac{5\pi}{4}, -\sqrt{2}\right)\)

### Cases & Evidence
- **Derivative Check on y = x + sin x:** Because \(\frac{d}{dx}(x + \sin x) = 1 + \cos x \ge 0\), the graph never decreases; instead it pauses momentarily with horizontal inflection tangents at \(x = \pi, 3\pi, \dots\) where \(\cos x = -1\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Paper 2 Markers:** Look specifically for accurate addition at zeros (where the sum meets the other curve) and peaks not exceeding \(\sqrt{2}\) on \(\sin x + \cos x\).

### Key Tension
Students often guess the maximum of \(\sin x + \cos x\) is \(1 + 1 = 2\), forgetting that \(\sin x\) and \(\cos x\) never hit \(1\) simultaneously; both equal \(\frac{1}{\sqrt{2}}\) at \(\frac{\pi}{4}\) for a maximum of \(\sqrt{2}\).

### NESA Framing (`Sketch`)
Plot points where either component is zero first, find intersections where heights cancel (\(f = -g\)) or reinforce equally, and check whether negative lobes flip under absolute values.

## 2.3 Constructing periodic trigonometric models {#ma-t3-periodic-modelling}

- **Learn to:** Construct sinusoidal models y = k sin(a(x - b)) + c or y = k cos(a(x - b)) + c from cyclical real-world data such as tides, Ferris wheels, temperatures, and daylight.
- **NESA Keywords:** `Derive`, `Solve`, `Calculate`

Any uniform cyclical phenomenon maps directly onto a sinusoidal model by extracting midline c, amplitude |k|, angular frequency a from its period, and phase shift b from a known extremum.

### Key Concepts

#### Extracting Model Parameters From Real Data
- Midline & Amplitude: Average extreme values for equilibrium \(c = \frac{H_{\max} + H_{\min}}{2}\) and halve their spread for \(|k| = \frac{H_{\max} - H_{\min}}{2}\).
- Angular Frequency Constant: Set \(a = \frac{2\pi}{T}\) using full cycle time \(T\) (remembering \(T = 2(t_{\max} - t_{\min})\) between consecutive peak and trough).
- Choosing Sine vs Cosine: Cosine starts at a maximum (or \(-\cos\) at a minimum) at \(t = 0\), minimising phase shifts for extreme starts.
- Alignment Phase Shift: If a maximum occurs at \(t = t_{\max}\), choosing \(H(t) = |k|\cos(a(t - t_{\max})) + c\) places the peak automatically without guesswork.

### Comparison: Quick Model Selection Guide Based on Initial State at t = 0
| Initial Condition at t = 0 | Simplest Unshifted Form | Reason |
| --- | --- | --- |
| Starts at maximum (high tide, top of wheel) | \(y = \|k\|\cos(at) + c\) | \(\cos 0 = 1\) hits ceiling immediately |
| Starts at minimum (bottom of Ferris wheel) | \(y = -\|k\|\cos(at) + c\) | \(-\cos 0 = -1\) sits at floor at \(t = 0\) |
| Starts at midline rising (equinox daylight, mean tide rising) | \(y = \|k\|\sin(at) + c\) | \(\sin 0 = 0\) starts at \(c\) with positive slope |
| Peak shifted to arbitrary time \(t = t_0\) | \(y = \|k\|\cos(a(t - t_0)) + c\) | Angle reaches \(0\) when \(t = t_0\), forcing a maximum |

### Key Examples, Laws & Formulas
- **[Formula] Sinusoidal Parameter Extraction Formulas:**
  $$
  \begin{aligned}
  c &= \frac{M + m}{2} \\
  |k| &= \frac{M - m}{2} \\
  T &= 2(t_{\text{trough}} - t_{\text{peak}}) \\
  a &= \frac{2\pi}{T}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Modelling Harbour Tides & a Ferris Wheel:** Form sinusoidal equations for (1) a harbour tide (low \(1.4\text{ m}\) at \(3\text{:00 am}\), next high \(5.0\text{ m}\) at \(9\text{:30 am}\)) and (2) a \(20\text{ m}\) diameter Ferris wheel \(2\text{ m}\) off the ground with a \(60\text{ s}\) period boarded at the bottom.
  1. Part 1 (Harbour tides):
     Midline \(c = \frac{5.0 + 1.4}{2} = 3.2\text{ m}\); amplitude \(|k| = \frac{5.0 - 1.4}{2} = 1.8\text{ m}\)
     Period \(T = 2(9.5 - 3) = 13\text{ h} \implies a = \frac{2\pi}{13}\)
     Model anchored at \(t = 3\) low tide: \(h(t) = -1.8\cos\left(\frac{2\pi}{13}(t - 3)\right) + 3.2\)
  2. Part 2 (Ferris wheel):
     Amplitude \(10\text{ m}\), centre \(c = 12\text{ m}\), \(a = \frac{2\pi}{60} = \frac{\pi}{30}\)
     Anchored at bottom (\(t = 0\)): \(h(t) = 12 - 10\cos\left(\frac{\pi t}{30}\right)\)

### Cases & Evidence
- **Radians vs Degrees in Real-World Periodic Models:** When \(a\) contains \(\pi\) (such as \(\frac{2\pi}{12} = \frac{\pi}{6}\)), the model input is in radians; always switch your calculator to Radian mode before substituting time \(t\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Reference Standards:** Require exact expressions for \(a\) (in terms of \(\pi\) where period is rational) unless a decimal approximation is explicitly requested.

### Key Tension
Students often use the elapsed time from high tide to low tide as the full period \(T\), forgetting that peak-to-trough spans only half a cycle (so \(T\) is twice that interval).

### NESA Framing (`Derive`)
Compute \(c\), \(|k|\), and \(T\) systematically from extreme values first, then pick \(\pm\cos\) or \(\pm\sin\) anchored at a known extreme or midline time to minimise phase algebra.

## 2.4 Interpreting periodic models, durations, and limitations {#ma-t3-interpreting-trig-models}

- **Learn to:** Solve applied equations and inequalities to determine exact times and total durations above or below a threshold, and evaluate the validity and limitations of sinusoidal models.
- **NESA Keywords:** `Solve`, `Justify`, `Evaluate`

Sinusoidal models allow exact calculation of when and how long a system clears a threshold via symmetry across each cycle, while demanding critical awareness of real-world non-uniformities.

### Key Concepts

#### Threshold Intervals, Symmetry & Model Critique
- Threshold Time Equations: Solving \(H(t) = h_0\) yields entry and exit times across every cycle inside the operational timeframe.
- Symmetry Duration Shortcut: Time spent above \(h_0\) equals \(2(t_{\text{exit}} - t_{\text{peak}})\) around a crest, scaling cleanly across multiple cycles.
- Clock & Calendar Mapping: Convert decimal radian solutions (e.g. \(t = 3.75\text{ h}\)) cleanly back into hours and minutes (\(3\text{:45 am}\)) or months.
- Idealised Model Limitations: Real tides, daylight, and temperatures vary slightly due to lunar phases, weather, or asymmetrical seasons rather than fixed constants.

### Comparison: Typical Exam Questions on Trigonometric Models
| Prompt Type | Mathematical Method | Interpretation Check |
| --- | --- | --- |
| Earliest time depth exceeds \(h_0\) | Solve \(H(t) = h_0\) for smallest \(t > 0\) where \(H'(t) > 0\) | Verify whether \(t = 0\) is already above \(h_0\) before giving \(t > 0\) |
| Total duration per cycle above \(h_0\) | Compute \(t_2 - t_1\) over one consecutive rising–falling arch | Multiply single-cycle duration if two cycles occur in 24 hours |
| Limitations of the model | Identify fixed amplitude, fixed period, and symmetrical rise/fall | Link directly to real context (e.g. storm surges, spring/neap tides) |

### Key Examples, Laws & Formulas
- **[Formula] Cycle-Symmetry Duration Identity:**
  $$\Delta t_{\text{above}} = t_2 - t_1 = 2\left|t_{\text{peak}} - t_1\right| \quad \text{(symmetric about every crest and trough)}$$
- **[Worked Example] Worked Example: Harbour Clearance Window Across 24 Hours:** Using \(D(t) = 1.7\cos\left(\frac{\pi t}{6}\right) + 2.9\) (period \(12\text{ h}\)), find how long depth stays at least \(3.75\text{ m}\) across \(24\text{ hours}\).
  1. Solve boundary equation on \([0, 12]\):
     $$
     \begin{aligned}
     1.7\cos\left(\frac{\pi t}{6}\right) + 2.9 &= 3.75 \\
     \cos\left(\frac{\pi t}{6}\right) &= 0.5 \\
     \frac{\pi t}{6} &= \frac{\pi}{3} \text{ or } \frac{5\pi}{3} \\
     t &= 2\text{ h} \text{ or } t = 10\text{ h}
     \end{aligned}
     $$
  2. Clearance per \(12\text{-h}\) cycle: \([0, 2]\) and \([10, 12]\) give \(2 + 2 = 4\text{ h}\)
  3. Total across \(24\text{ h}\) (\(2\) cycles): \(2 \times 4 = 8\text{ hours}\) (12–2 am, 10 am–2 pm, 10 pm–midnight)

### Cases & Evidence
- **Converting Calculator Radian Outputs to Exact Clock Time:** Multiply the fractional hour remainder by \(60\) to obtain minutes (e.g. \(t = 4.35\text{ h} = 4\text{ h } + 0.35 \times 60\text{ min} = 4\text{ h } 21\text{ min}\)), rather than reading \(.35\) as 35 minutes.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA HSC Mathematics Advanced Markers:** Require contextual units, correct 12/24-hour clock conversions, and specific physical justification when asked why a trigonometric model might be inaccurate.

### Key Tension
When finding how long a boat can enter a harbour over a 24-hour day, students frequently calculate the duration for a single 12-hour tidal cycle and forget to account for the second tidal window within 24 hours.

### NESA Framing (`Solve`)
Sketch one cycle of the model with the threshold line \(y = h_0\) first so every valid time window in the target 12-hour or 24-hour period is accounted for.
