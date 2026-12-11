---
coursePart: "Year 12 · Statistics & Normal (MA-S2 & S3)"
weighting: "Year 12 Core Topic (~15% of HSC course)"
principalFocus: "Students classify and compare univariate datasets using boxplots and outlier fences, fit and interpret bivariate least-squares regression lines, analyse continuous random variables via probability density and cumulative distribution functions, and solve standard and inverse normal distribution problems."
themesAndChallenges:
  - "Compare univariate distributions by shape, centre, spread, Pareto charts, and the 1.5 × IQR outlier fence rule"
  - "Fit least-squares regression lines through (x-bar, y-bar), interpret gradient and Pearson's r, and distinguish interpolation from extrapolation"
  - "Verify continuous probability density functions via definite integrals and find cumulative distributions F(x) and medians"
  - "Calculate expected value, variance, and standard deviation of continuous random variables using integration"
  - "Apply the empirical rule, standardise data via z-scores, and use cumulative normal tables for forward and inverse probabilities"
groups:
  - id: "s2-bivariate-data"
    index: "01"
    title: "Descriptive & Bivariate Data Analysis (S2.1)"
  - id: "s3-continuous-normal"
    index: "02"
    title: "Continuous Random Variables & Normal Distribution (S3.1–S3.2)"
---

# 01. Descriptive & Bivariate Data Analysis (S2.1) {#s2-bivariate-data}

## 1.1 Univariate statistics, boxplots, IQR outlier fences, and data displays {#ma-s2-univariate-plots-outliers}

- **Learn to:** Classify data types, compare distribution shape and summary statistics across parallel boxplots, test for outliers using IQR fences, and interpret Pareto charts.
- **NESA Keywords:** `Analyse`, `Compare`

Comparing parallel distributions pairs measures of centre (mean vs median) and spread (standard deviation vs IQR) with shape symmetry and formal \(1.5 \times \text{IQR}\) outlier fences.

### Key Concepts

#### Data Types, Skewness, Outliers & Pareto Charts
- Shape & Centre Sensitivity: Symmetric data balances mean \(\approx\) median; positive (right) skew pulls mean \(>\) median, while negative (left) skew pulls mean \(<\) median.
- Five-Number Summary & IQR: Dividing sorted data into quarters yields Minimum, \(Q_1\), Median (\(Q_2\)), \(Q_3\), and Maximum, with resistant spread \(\text{IQR} = Q_3 - Q_1\).
- Standard Outlier Fences: Any value \(x\) satisfying \(x < Q_1 - 1.5 \times \text{IQR}\) or \(x > Q_3 + 1.5 \times \text{IQR}\) is flagged mathematically as an outlier.
- Pareto Charts: Combine descending-frequency categorical bars with a cumulative-percentage line graph to pinpoint the vital few causes accounting for roughly \(80\%\) of occurrences.

### Comparison: Symmetric vs Skewed Distributions & Resistant Measures
| Distribution Feature | Resistant Measure (For Skew / Outliers) | Non-Resistant Measure (For Symmetric Data) |
| --- | --- | --- |
| Measure of Centre | Median (\(Q_2\)) | Arithmetic Mean (\(\bar{x}\)) |
| Measure of Spread | Interquartile Range (\(\text{IQR} = Q_3 - Q_1\)) | Standard Deviation (\(s\) or \(\sigma\)) |
| Boxplot Diagnostic | Whiskers + median split visibly asymmetric | Symmetric quartiles and balanced whiskers |

### Key Examples, Laws & Formulas
- **[Formula] Outlier Fences & Sample Spread:**
  $$
  \begin{aligned}
  \text{IQR} &= Q_3 - Q_1 \\
  \text{Lower Fence} &= Q_1 - 1.5\,\text{IQR} \\
  \text{Upper Fence} &= Q_3 + 1.5\,\text{IQR}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Testing a High Data Point Against the IQR Fence:** Given ordered dataset \(\{12, 14, 15, 16, 17, 18, 19, 20, 22, 34\}\) (\(n = 10\)), locate the five-number summary and test for outliers.
  1. Find median and quartiles by splitting into lower and upper halves of \(5\):
     $$
     \begin{aligned}
     Q_1 &= 15 \\
     Q_2 &= \frac{17 + 18}{2} = 17.5 \\
     Q_3 &= 20
     \end{aligned}
     $$
  2. Calculate \(\text{IQR}\) and outlier fences:
     $$
     \begin{aligned}
     \text{IQR} &= 20 - 15 = 5 \\
     \text{Lower Fence} &= 15 - 1.5(5) = 7.5 \\
     \text{Upper Fence} &= 20 + 1.5(5) = 27.5
     \end{aligned}
     $$
  3. Test extreme observations: since \(34 > 27.5\), \(34\) is classified as an upper outlier (no lower outliers since \(12 > 7.5\)).

### Cases & Evidence
- **Quartile Exclusion Rule for Odd Counts:** When \(n\) is odd, exclude the single central median before finding \(Q_1\) (median of lower half) and \(Q_3\) (median of upper half); when \(n\) is even, split cleanly into equal halves of size \(\frac{n}{2}\).

### Non-Legal & Stakeholder Context
- **[Framework] HSC Comparative Writing Structure:** Never describe two parallel boxplots separately ("Class A has median 68... Class B has median 72..."); earn full marks by making direct comparative statements on centre, IQR spread, skewness, and outliers.

### Key Tension
Students frequently calculate \(\text{IQR}\) wrongly as \(Q_3 + Q_1\), forget to test *both* lower and upper fences, or draw boxplot whiskers all the way out to flagged outliers instead of stopping at the extreme non-outlier data point.

### NESA Framing (`Compare`)
Quote explicit numerical values (`median`, `IQR`, fence bounds) directly alongside qualitative terms ("higher typical score", "more consistent middle 50%") when comparing two datasets.

## 1.2 Bivariate scatter plots, Pearson's correlation, and least-squares regression {#ma-s2-correlation-least-squares}

- **Learn to:** Describe association direction, form, and strength on scatter plots, interpret Pearson's \(r\), construct least-squares regression lines, and evaluate interpolation vs extrapolation.
- **NESA Keywords:** `Calculate`, `Evaluate`

Bivariate analysis pairs an explanatory variable \(x\) with a response variable \(y\) to quantify linear correlation via \(r\) and fit the unique line passing through \((\bar{x}, \bar{y})\) that minimises squared vertical residuals.

### Key Concepts

#### Correlation r, Least-Squares Line & Extrapolation
- Pearson's Correlation \(r\): Dimensionless measure on \(-1 \le r \le 1\); magnitude shows linear tightness (`|r| > 0.7` strong, `0.4–0.7` moderate), while sign gives slope direction.
- Correlation Is Not Causation: High \(r\) does not prove \(x\) causes \(y\); an unmeasured third *confounding variable* or coincidence may drive both.
- Least-Squares Regression Line: \(\hat{y} = mx + c\) minimises \(\sum (y_i - \hat{y}_i)^2\), passes through \((\bar{x}, \bar{y})\), and has exact parameters \(m = r\frac{s_y}{s_x}\) and \(c = \bar{y} - m\bar{x}\).
- Interpolation vs Extrapolation: Predicting inside the observed \(x\)-range is *interpolation* (reliable when \(|r|\) is strong); predicting beyond observed data bounds is *extrapolation* (risky if linear trend breaks down).

### Comparison: Interpreting Least-Squares Gradient, Intercept & Correlation
| Statistical Feature | Formula / Value | Plain-English Interpretation Guideline |
| --- | --- | --- |
| Gradient \(m\) | \(m = r\frac{s_y}{s_x}\) | Predicted change in response \(y\) for each \(+1\) unit increase in \(x\) |
| \(y\)-Intercept \(c\) | \(c = \bar{y} - m\bar{x}\) | Predicted \(y\) when \(x = 0\) (often meaningless if \(x = 0\) lies far outside data!) |
| Correlation \(r\) | \(-1 \le r \le 1\) | Linear association strength only, curved data can yield \(r \approx 0\) despite exact linkage |

### Key Examples, Laws & Formulas
- **[Formula] Least-Squares Regression Parameters:**
  $$
  \begin{aligned}
  \hat{y} &= mx + c \\
  m &= r\frac{s_y}{s_x} \\
  c &= \bar{y} - m\bar{x}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Fitting a Regression Line From Summary Statistics:** For bivariate data with \(\bar{x} = 10\), \(s_x = 4\), \(\bar{y} = 50\), \(s_y = 12\), and \(r = 0.80\), find the least-squares regression line and predict \(y\) when \(x = 12\).
  1. Calculate the regression slope \(m\):
     $$m = 0.80 \times \frac{12}{4} = 2.4$$
  2. Solve for intercept \(c\) using \((\bar{x}, \bar{y}) = (10, 50)\):
     $$c = 50 - 2.4(10) = 26$$
  3. Write the equation and evaluate \(\hat{y}(12)\):
     $$
     \begin{aligned}
     \hat{y} &= 2.4x + 26 \\
     \hat{y}(12) &= 2.4(12) + 26 = 54.8
     \end{aligned}
     $$

### Cases & Evidence
- **Outlier Sensitivity of Least Squares:** A single extreme horizontal leverage point can swing both Pearson's \(r\) and the regression slope \(m\) dramatically, always inspect the scatter plot visually before trusting summary \(r\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Reference Sheet:** Provides \(m = r\frac{s_y}{s_x}\) and \(y - \bar{y} = m(x - \bar{x})\) together with residual definition, requiring contextual interpretation of \(m\) with correct units.

### Key Tension
Students often invert \(\frac{s_y}{s_x}\) into \(\frac{s_x}{s_y}\) when computing gradient \(m\), use \(y\)-for-\(x\) regression backwards, or claim a strong \(r = 0.92\) *proves* cause and effect.

### NESA Framing (`Evaluate`)
Interpret gradient \(m\) in everyday units ("predicted rise of ... per unit increase in ..."), state whether a prediction is interpolation or extrapolation relative to the sampled range, and critique any causal claims for confounding factors.

# 02. Continuous Random Variables & Normal Distribution (S3.1–S3.2) {#s3-continuous-normal}

## 2.1 Continuous random variables, probability density functions (PDF), and CDFs {#ma-s3-continuous-pdf-cdf}

- **Learn to:** Verify valid probability density functions \(f(x)\), calculate interval probabilities via integration, derive cumulative distribution functions \(F(x)\), and find medians, quantiles, and modes.
- **NESA Keywords:** `Calculate`, `Solve`

Because a continuous random variable has probability zero at any single exact value, its distribution is governed by a non-negative density curve \(f(x)\) whose integral measures interval probability and accumulates monotonically into \(F(x)\).

### Key Concepts

#### PDF Axioms, CDF & Quantiles
- Zero Point Probability: For every continuous variable, \(P(X = c) = 0\), so \(P(a < X < b) = P(a \le X \le b)\).
- PDF Requirements: Function \(f(x)\) is a valid probability density function on \([a, b]\) if and only if (1) \(f(x) \ge 0\) everywhere, and (2) \(\int_a^b f(x)\,dx = 1\).
- Probability as Area: \(P(c \le X \le d) = \int_c^d f(x)\,dx = F(d) - F(c)\) calculates event likelihood.
- CDF, Quantiles & Mode: \(F(x) = \int_{-\infty}^x f(t)\,dt\) implies \(F'(x) = f(x)\); quantile \(q_p\) solves \(F(q_p) = p\) (median when \(p = 0.5\)), whereas the **mode** maximises \(f(x)\) on \([a, b]\).

### Comparison: Discrete PMF vs Continuous PDF Properties
| Property | Discrete Random Variable | Continuous Random Variable |
| --- | --- | --- |
| Point Probability \(P(X = c)\) | Direct bar height \(p(c)\) (can be \(> 0\)) | Always \(0\); height \(f(c)\) is *density*, not probability! |
| Total Sum / Area Axiom | \(\sum p(x) = 1\) | \(\int_{-\infty}^{\infty} f(x)\,dx = 1\) |
| Finding Median \(m\) | Smallest \(x\) where \(F(x) \ge 0.5\) | Exact root solving \(\int_a^m f(x)\,dx = 0.5\) |

### Key Examples, Laws & Formulas
- **[Formula] Continuous PDF, CDF & Quantile Equations:**
  $$
  \begin{aligned}
  \int_{-\infty}^{\infty} f(x)\,dx &= 1 \\
  F(x) &= \int_{-\infty}^x f(t)\,dt \\
  F'(x) &= f(x) \\
  F(\text{median}) &= \frac{1}{2}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Normalising a PDF and Deriving Its CDF:** Suppose \(f(x) = k(4 - x^2)\) for \(0 \le x \le 2\) and \(0\) elsewhere. Find \(k\), compute \(P(X > 1)\), and find \(F(x)\) on \([0, 2]\).
  1. Integrate over \([0, 2]\) and set total probability to \(1\) (noting \(4 - x^2 \ge 0\) on \([0, 2]\)):
     $$
     \begin{aligned}
     \int_0^2 k(4 - x^2)\,dx &= k\left[4x - \frac{x^3}{3}\right]_0^2 \\
     &= \frac{16}{3}k = 1 \implies k = \frac{3}{16}
     \end{aligned}
     $$
  2. Calculate \(P(X > 1)\):
     $$
     \begin{aligned}
     P(X > 1) &= \frac{3}{16}\left[4x - \frac{x^3}{3}\right]_1^2 \\
     &= \frac{3}{16}\left(\frac{16}{3} - \frac{11}{3}\right) = \frac{5}{16}
     \end{aligned}
     $$
  3. Derive the CDF \(F(x)\) for \(0 \le x \le 2\):
     $$
     \begin{aligned}
     F(x) &= \int_0^x \frac{3}{16}(4 - t^2)\,dt \\
     &= \frac{3}{4}x - \frac{x^3}{16}
     \end{aligned}
     $$

### Cases & Evidence
- **Lower Limit Trap When Integrating CDF \(F(x)\):** Always start \(F(x) = \int_a^x f(t)\,dt\) from the **left support endpoint \(a\)** (which might be \(a = 1\) or \(a = -2\), not always \(0\)!) and confirm \(F(a) = 0\) and \(F(b) = 1\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Reference Sheet:** Prints \(F(x) = \int_{-\infty}^x f(t)\,dt\), \(f(x) = \frac{d}{dx}F(x)\), and \(P(a < X < b) = F(b) - F(a)\), frequently asking students to recover \(f(x)\) by differentiating a piecewise \(F(x)\).

### Key Tension
Students often solve \(f(m) = 0.5\) instead of \(F(m) = 0.5\) for the median, confuse the **mode** (maximum height of \(f\)) with the median, or forget to check \(f(x) \ge 0\) across the entire domain.

### NESA Framing (`Solve`)
Write all three piecewise branches when stating a CDF (`0` for `x < a`, integral formula for `a <= x <= b`, and `1` for `x > b`), and discard roots outside `[a, b]` when solving `F(m) = 0.5`.

## 2.2 Expected value, variance, and standard deviation of continuous random variables {#ma-s3-continuous-mean-var}

- **Learn to:** Calculate the expected value \(\mu\), variance \(\text{Var}(X)\), and standard deviation \(\sigma\) of continuous random variables via definite integration, using symmetry shortcuts where valid.
- **NESA Keywords:** `Calculate`, `Explain`

Replacing discrete summation with continuous definite integration across the support interval yields \(E(X) = \int_a^b x f(x)\,dx\) and \(\text{Var}(X) = \int_a^b x^2 f(x)\,dx - \mu^2\).

### Key Concepts

#### Integral Mean, Variance & Symmetry Shortcuts
- Expected Value Integral: \(E(X) = \mu = \int_a^b x f(x)\,dx\) locates the balancing centre of mass of the density curve.
- General Expectation & \(E(X^2)\): For any function \(g(X)\), \(E[g(X)] = \int_a^b g(x) f(x)\,dx\); notably \(E(X^2) = \int_a^b x^2 f(x)\,dx\).
- Variance Formula: \(\text{Var}(X) = \int_a^b (x - \mu)^2 f(x)\,dx = \int_a^b x^2 f(x)\,dx - \mu^2\), with \(\sigma = \sqrt{\text{Var}(X)}\).
- Symmetry Time-Saver: Whenever \(f(x)\) is symmetric about vertical line \(x = c\) on \([c - d, c + d]\), both the mean and median equal \(c\) immediately (and for uniform \(U(a, b)\), \(\mu = \frac{a + b}{2}\)).

### Comparison: Continuous Uniform Distribution U(a, b) vs General Continuous PDF
| Property | Uniform Distribution \(U(a, b)\) | General PDF \(f(x)\) on \([a, b]\) |
| --- | --- | --- |
| Density \(f(x)\) | Constant \(\frac{1}{b - a}\) | Integrates to \(1\) across \([a, b]\) |
| Mean \(\mu = E(X)\) | \(\frac{a + b}{2}\) (midpoint by symmetry) | \(\int_a^b x f(x)\,dx\) |
| Variance \(\text{Var}(X)\) | \(\frac{(b - a)^2}{12}\) | \(\int_a^b x^2 f(x)\,dx - \mu^2\) |

### Key Examples, Laws & Formulas
- **[Formula] Continuous Mean & Variance Integrals:**
  $$
  \begin{aligned}
  \mu = E(X) &= \int_{-\infty}^{\infty} x f(x)\,dx \\
  \text{Var}(X) &= \int_{-\infty}^{\infty} x^2 f(x)\,dx - \mu^2 \\
  \sigma &= \sqrt{\text{Var}(X)}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Expected Value, Variance & SD on a Quadratic PDF:** Using \(f(x) = \frac{3}{8}x^2\) on \([0, 2]\), find \(E(X)\), \(\text{Var}(X)\), and \(\sigma\).
  1. Compute the mean \(\mu = E(X)\):
     $$
     \begin{aligned}
     E(X) &= \int_0^2 \frac{3}{8}x^3\,dx \\
     &= \left[\frac{3}{32}x^4\right]_0^2 = \frac{3}{32}(16) = 1.5
     \end{aligned}
     $$
  2. Compute the second moment \(E(X^2)\):
     $$
     \begin{aligned}
     E(X^2) &= \int_0^2 \frac{3}{8}x^4\,dx \\
     &= \left[\frac{3}{40}x^5\right]_0^2 = \frac{3}{40}(32) = 2.4
     \end{aligned}
     $$
  3. Subtract \(\mu^2\) for variance and take the square root:
     $$
     \begin{aligned}
     \text{Var}(X) &= 2.4 - 1.5^2 = 2.4 - 2.25 = 0.15 \\
     \sigma &= \sqrt{0.15} \approx 0.387
     \end{aligned}
     $$

### Cases & Evidence
- **Right-Skew vs Left-Skew Mean–Median Check:** On \(f(x) = \frac{3}{8}x^2\) (heavier toward \(x = 2\), left-skewed tail), \(\mu = 1.5\) sits slightly *below* the median \(m = \sqrt[3]{4} \approx 1.587\), offering an instant sanity check on integration arithmetic!

### Non-Legal & Stakeholder Context
- **[Framework] NESA Reference Sheet Integration:** Provides both \(\mu = \int x f(x)\,dx\) and \(\text{Var}(X) = \int (x - \mu)^2 f(x)\,dx = \int x^2 f(x)\,dx - \mu^2\); always pick the \(E(X^2) - \mu^2\) form to avoid expanding `(x - \mu)^2`.

### Key Tension
Students often accidentally integrate \(\int x^2 f(x)\,dx\) *alone* as variance without subtracting \(\mu^2\), or forget to multiply `f(x)` by `x` and `x^2` before applying the power rule.

### NESA Framing (`Calculate`)
Expand `x f(x)` and `x^2 f(x)` cleanly into single polynomials first, verify \(\mu\) lies strictly inside the support `(a, b)`, and confirm \(\text{Var}(X) > 0\) before taking its square root.

## 2.3 The normal distribution, empirical rule (68–95–99.7%), and z-scores {#ma-s3-normal-empirical-zscores}

- **Learn to:** Recognise bell-curve symmetry and parameters \(\mu\) and \(\sigma\), apply the 68%–95%–99.7% empirical rule across half-intervals and tails, and standardise measurements via \(z = \frac{x - \mu}{\sigma}\).
- **NESA Keywords:** `Calculate`, `Compare`

Normally distributed measurements follow a symmetric bell curve completely determined by mean \(\mu\) and standard deviation \(\sigma\), allowing fixed empirical percentages and \(z\)-scores to compare observations across entirely different scales.

### Key Concepts

#### Bell Symmetry, Empirical Rule & Standardisation
- Bell Curve Properties: \(X \sim N(\mu, \sigma^2)\) is symmetric about \(\mu\) (`mean = median = mode`), reaches inflection points at \(\mu \pm \sigma\), and approaches the horizontal axis asymptotically.
- Empirical Rule (68–95–99.7%): Roughly \(68\%\) of data lies within \(\mu \pm 1\sigma\), \(95\%\) within \(\mu \pm 2\sigma\), and \(99.7\%\) within \(\mu \pm 3\sigma\).
- Half-Interval & Tail Splits: Splitting symmetrically assigns \(34\%\) to \([\mu, \mu + \sigma]\), \(13.5\%\) to \([\mu + \sigma, \mu + 2\sigma]\), \(2.35\%\) to \([\mu + 2\sigma, \mu + 3\sigma]\), and \(0.15\%\) to the extreme tail beyond \(\mu + 3\sigma\).
- Standardised \(z\)-Score: \(z = \frac{x - \mu}{\sigma}\) measures how many standard deviations \(x\) sits above (\(z > 0\)) or below (\(z < 0\)) the mean, enabling fair cross-subject comparison.

### Comparison: Empirical Rule Region Breakdown Around Mean μ
| Interval Around \(\mu\) | Corresponding \(z\)-Range | Empirical Probability / Percentage |
| --- | --- | --- |
| \(\mu\) to \(\mu + \sigma\) (or \(\mu - \sigma\) to \(\mu\)) | \(0 \le z \le 1\) | \(34\%\) (half of \(68\%\)) |
| \(\mu + \sigma\) to \(\mu + 2\sigma\) | \(1 \le z \le 2\) | \(13.5\%\) (\(\frac{95\% - 68\%}{2}\)) |
| \(\mu + 2\sigma\) to \(\mu + 3\sigma\) | \(2 \le z \le 3\) | \(2.35\%\) (\(\frac{99.7\% - 95\%}{2}\)) |
| Beyond \(\mu + 2\sigma\) (entire upper tail from \(2\sigma\)) | \(z \ge 2\) | \(2.5\%\) (\(\frac{100\% - 95\%}{2}\)) |

### Key Examples, Laws & Formulas
- **[Formula] Standardisation z-Score & Normal Density:**
  $$
  \begin{aligned}
  z &= \frac{x - \mu}{\sigma} \\
  x &= \mu + z\sigma \\
  f(x) &= \frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x - \mu)^2}{2\sigma^2}}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Combining Empirical Bands and Comparing z-Scores:** Test scores follow \(N(70, 8^2)\). Find the percentage scoring between \(62\) and \(86\), and compare Alex's score of \(82\) on this test with his score of \(76\) on a Maths exam distributed \(N(64, 5^2)\).
  1. Convert interval endpoints to \(z\)-scores on \(N(70, 8^2)\):
     $$
     \begin{aligned}
     z_1 &= \frac{62 - 70}{8} = -1 \quad (34\%\text{ below }\mu) \\
     z_2 &= \frac{86 - 70}{8} = +2 \quad (34\% + 13.5\% = 47.5\%\text{ above }\mu)
     \end{aligned}
     $$
  2. Sum empirical bands: \(34\% + 47.5\% = 81.5\%\).
  3. Standardise Alex's two scores to compare relative standing:
     $$
     \begin{aligned}
     z_{\text{Test}} &= \frac{82 - 70}{8} = 1.5 \\
     z_{\text{Maths}} &= \frac{76 - 64}{5} = 2.4
     \end{aligned}
     $$
     Alex performed substantially stronger relative to peers in Maths (\(z = 2.4 > 1.5\)).

### Cases & Evidence
- **Variance \(\sigma^2\) vs Standard Deviation \(\sigma\) Notation:** When written \(N(70, 64)\) or \(N(70, 8^2)\), the second parameter is **variance \(\sigma^2\)**, always take its square root \(\sigma = 8\) before computing \(z\)-scores!

### Non-Legal & Stakeholder Context
- **[Framework] HSC Multi-Part Scaling Problems:** Questions often give one \(z\)-score at a milestone (e.g. \(z = -1.5\)) and ask you to solve backwards for missing \(\mu\) or \(\sigma\) before re-applying the empirical rule.

### Key Tension
Students routinely assign \(95\%\) instead of \(47.5\%\) to the one-sided band from \(\mu\) to \(\mu + 2\sigma\), use \(\sigma^2\) directly in the denominator of \(z = \frac{x-\mu}{\sigma}\), or judge raw marks higher without standardising.

### NESA Framing (`Compare`)
Sketch a bell curve marking \(\mu, \mu \pm \sigma, \mu \pm 2\sigma\) and shade the target interval before summing empirical halves, and state explicit \(z\)-scores whenever comparing two distributions.

## 2.4 Standard normal tables, non-integer z-scores, and inverse normal problems {#ma-s3-standard-normal-tables-inverse}

- **Learn to:** Evaluate probabilities for non-integer \(z\)-scores using standard normal cumulative tables \(\Phi(z) = P(Z \le z)\), exploit bell symmetry, and solve inverse normal threshold problems.
- **NESA Keywords:** `Calculate`, `Solve`

Standard normal cumulative tables give \(\Phi(z) = P(Z \le z)\) for \(Z \sim N(0, 1)\), letting bell symmetry handle negative \(z\)-scores and upper tails while inverse lookup solves percentile cut-offs and unknown \(\mu\) or \(\sigma\).

### Key Concepts

#### Cumulative Table Φ(z), Symmetry & Inverse Lookup
- Standard Normal Table \(\Phi(z)\): Lists left-tail cumulative area \(P(Z \le z)\) from \(-\infty\) up to \(z \ge 0\).
- Negative & Upper-Tail Identities: By symmetry, \(P(Z \le -a) = 1 - \Phi(a)\) and \(P(Z \ge a) = 1 - \Phi(a)\); notably \(P(-a \le Z \le a) = 2\Phi(a) - 1\).
- Interval Difference Formula: For any \(z_1 < z_2\), compute \(P(z_1 \le Z \le z_2) = \Phi(z_2) - \Phi(z_1)\).
- Inverse Normal Problems: Given a desired tail or cumulative probability \(p\), locate the matching \(z\)-value in reverse inside the \(\Phi(z)\) table (checking sign carefully for lower vs upper half!) and solve \(x = \mu + z\sigma\).

### Comparison: Standard Normal Table Lookup Formulas (Z ~ N(0, 1))
| Target Probability | Conversion Into \(\Phi(z)\) Table Form | Quick Sanity Check |
| --- | --- | --- |
| \(P(Z \le a)\) for \(a \ge 0\) | \(\Phi(a)\) directly from table | Must be \(\ge 0.5000\) |
| \(P(Z \ge a)\) for \(a \ge 0\) | \(1 - \Phi(a)\) | Small upper tail (\(\le 0.5000\)) |
| \(P(Z \le -a)\) for \(a > 0\) | \(1 - \Phi(a)\) (symmetric to upper tail) | Small lower tail (\(< 0.5000\)) |
| \(P(-a \le Z \le b)\) for \(a, b > 0\) | \(\Phi(b) - [1 - \Phi(a)] = \Phi(a) + \Phi(b) - 1\) | Sum two one-sided probabilities around \(0\) |

### Key Examples, Laws & Formulas
- **[Formula] Cumulative Normal Table & Inverse Equations:**
  $$
  \begin{aligned}
  \Phi(-z) &= 1 - \Phi(z) \\
  P(z_1 < Z < z_2) &= \Phi(z_2) - \Phi(z_1) \\
  x &= \mu + z\sigma
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Evaluating a Non-Symmetric Normal Interval Using Table Values:** Scores follow \(X \sim N(50, 8^2)\). Using \(\Phi(0.75) = 0.7734\) and \(\Phi(1.25) = 0.8944\), find \(P(44 < X < 60)\).
  1. Standardise both endpoints:
     $$
     \begin{aligned}
     z_1 &= \frac{44 - 50}{8} = -0.75 \\
     z_2 &= \frac{60 - 50}{8} = 1.25
     \end{aligned}
     $$
  2. Apply symmetry for the negative lower tail:
     $$
     \begin{aligned}
     \Phi(-0.75) &= 1 - \Phi(0.75) \\
     &= 1 - 0.7734 = 0.2266
     \end{aligned}
     $$
  3. Subtract cumulative probabilities:
     $$
     \begin{aligned}
     P(44 < X < 60) &= \Phi(1.25) - \Phi(-0.75) \\
     &= 0.8944 - 0.2266 = 0.6678
     \end{aligned}
     $$

### Cases & Evidence
- **Lower-Half Percentiles Require Negative \(z\):** When finding the bottom \(10\%\) cut-off (`P(Z <= z) = 0.10`), look up `0.90` in the positive table (`z ≈ 1.28`) and negate it (`z = -1.28`) before computing `x = μ + zσ`!

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Standard Normal Reference Table:** Provides a cumulative `P(Z <= z)` table (sometimes formatted alongside `z` in tenths and hundredths columns); always verify whether an exam extract prints cumulative `P(Z <= z)` or central `P(0 <= Z <= z)`!

### Key Tension
Students frequently forget to invert \(\Phi(z)\) for upper tails (`P(Z > a)`), assign a positive `z` to bottom-percentile thresholds, or subtract probabilities in the wrong order producing a negative answer.

### NESA Framing (`Solve`)
Always shade the desired region on a mini `Z ~ N(0, 1)` bell curve first, verifying at a glance whether the target area should be below or above `0.5`, and state `z = ...` explicitly before calculating `x = μ + zσ`.
