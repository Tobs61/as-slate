---
coursePart: "Year 12 · Financial Maths (MA-M1)"
weighting: "Year 12 Core Topic (~10% of HSC course)"
principalFocus: "Students master arithmetic and geometric sequences and series, derive limiting sums for infinite convergent series, model compound interest and depreciation, construct superannuation and annuity series from first principles, analyse reducing-balance loan recurrence relations, and apply annuity tables."
themesAndChallenges:
  - "Recognise arithmetic vs geometric progressions and solve nth-term, series-sum, and log-based threshold problems"
  - "Determine limiting sums S_infty for |r| < 1 and convert recurring decimals into exact rational fractions"
  - "Calculate compound interest and declining-balance depreciation across annual, monthly, quarterly, and daily periods"
  - "Derive annuity and superannuation balances as geometric series by tracking each instalment's compounding duration"
  - "Model reducing-balance loans via recurrence relations, evaluate annuity tables accurately, and compute total interest paid"
groups:
  - id: "m1-sequences-series"
    index: "01"
    title: "Arithmetic & Geometric Sequences and Series (M1.2–M1.3)"
  - id: "m1-annuities-loans"
    index: "02"
    title: "Compound Interest, Superannuation & Loans (M1.1 & M1.4)"
---

# 01. Arithmetic & Geometric Sequences and Series (M1.2–M1.3) {#m1-sequences-series}

## 1.1 Arithmetic sequences and series {#ma-m1-arithmetic-sequences}

- **Learn to:** Identify arithmetic progressions, apply the \(n\)th term and partial-sum formulas, solve simultaneous equations for \(a\) and \(d\), and recover terms from \(T_n = S_n - S_{n-1}\).
- **NESA Keywords:** `Calculate`, `Solve`

An arithmetic sequence progresses by adding a fixed common difference \(d\) at every step, producing linear growth whose partial sums average the first and last terms across \(n\) entries.

### Key Concepts

#### Common Difference, nth Term & Sum Formulas
- Arithmetic Test: A sequence is arithmetic if and only if \(T_2 - T_1 = T_3 - T_2 = d\) (constant difference).
- General Term Formula: \(T_n = a + (n - 1)d\), where \(a = T_1\) is the first term and \(n \in \mathbb{Z}^+\).
- Sum Formulas: Use \(S_n = \frac{n}{2}(a + l)\) when the last term \(l = T_n\) is known, or \(S_n = \frac{n}{2}[2a + (n - 1)d]\).
- Recovering Terms From Partial Sums: For any series, \(T_1 = S_1\) and \(T_n = S_n - S_{n-1}\) for all \(n \ge 2\).

### Comparison: Arithmetic Formulas by Given Information
| Known Quantities | Best Formula | Algebraic Use Case |
| --- | --- | --- |
| First term \(a\), common difference \(d\), index \(n\) | \(T_n = a + (n - 1)d\) | Find a specific term or solve simultaneous equations from two given terms |
| First term \(a\), last term \(l\), count \(n\) | \(S_n = \frac{n}{2}(a + l)\) | Fastest calculation when endpoints of a finite progression are given |
| First term \(a\), difference \(d\), target sum \(S_n\) | \(S_n = \frac{n}{2}[2a + (n - 1)d]\) | Leads to a quadratic in \(n\) when solving for number of terms |

### Key Examples, Laws & Formulas
- **[Formula] Arithmetic Sequence & Series Identities:**
  $$
  \begin{aligned}
  T_n &= a + (n - 1)d \\
  S_n &= \frac{n}{2}(a + l) \\
  &= \frac{n}{2}\left[2a + (n - 1)d\right]
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Solving a Quadratic Threshold for Arithmetic Sum:** An auditorium has \(18\) seats in the first row, \(21\) in the second, \(24\) in the third, and so on. Find the minimum number of rows needed to hold at least \(900\) seats.
  1. Identify parameters: \(a = 18\), \(d = 3\), and require \(S_n \ge 900\).
  2. Expand and rearrange the sum inequality:
     $$
     \begin{aligned}
     \frac{n}{2}\left[36 + 3(n - 1)\right] &\ge 900 \\
     \frac{n(3n + 33)}{2} &\ge 900 \\
     n^2 + 11n - 600 &\ge 0
     \end{aligned}
     $$
  3. Solve \(n^2 + 11n - 600 = 0\) by the quadratic formula for the positive root:
     $$
     n = \frac{-11 + \sqrt{2521}}{2} \approx 19.6
     $$
  4. Verify consecutive integer bounds: \(S_{19} = 855 < 900\) and \(S_{20} = 930 \ge 900\), so \(20\) rows are required.

### Cases & Evidence
- **Inclusive Term Count \(n\):** When summing an arithmetic sequence from \(12\) to \(96\) going up by \(4\), solve \(12 + (n - 1)(4) = 96 \implies n = 22\) terms rather than guessing \(\frac{96 - 12}{4} = 21\)!

### Non-Legal & Stakeholder Context
- **[Framework] NESA HSC Reference Sheet Coverage:** Prints both \(T_n = a + (n - 1)d\) and the two forms of \(S_n\), while testing applied word contexts such as linear salary increments, straight-line depreciation, and seating tiers.

### Key Tension
Students often confuse \(T_n\) with \(S_n\), forget that \((n - 1)\) multiplies \(d\) rather than \(n\), or accept negative/fractional roots of \(n\) when solving quadratic sum inequalities.

### NESA Framing (`Calculate`)
Define \(a\) and \(d\) clearly at the start, show the simultaneous elimination when two terms are given, and verify whole-number integer bounds whenever rounding \(n\) upward in capacity problems.

## 1.2 Geometric sequences and finite geometric series {#ma-m1-geometric-sequences}

- **Learn to:** Identify geometric progressions, apply the \(n\)th term and finite sum formulas, solve ratio powers carefully including negative ratios, and use logarithms to find term index \(n\).
- **NESA Keywords:** `Calculate`, `Solve`

A geometric sequence scales each consecutive term by a constant common ratio \(r\), generating exponential growth (\(|r| > 1\)) or decay (\(|r| < 1\)) whose cumulative totals form finite geometric series.

### Key Concepts

#### Common Ratio, Alternating Signs & Log Solvers
- Geometric Test: A sequence is geometric if \(\frac{T_2}{T_1} = \frac{T_3}{T_2} = r\) (constant non-zero ratio).
- General Term Formula: \(T_n = a r^{n-1}\), linking exponential compound factors directly to sequences.
- Even-Root Sign Warning: When \(r^2 = k\) or \(r^4 = k\) arises from skipping even steps, test both \(+r\) and \(-r\) unless terms are stated to be positive.
- Solving for \(n\) With Logs: Inequality problems like \(a r^{n-1} < M\) or \(S_n > K\) rearrange into \(r^m < c\) and solve via logarithms (remembering \(\ln r < 0\) flips inequality direction when \(0 < r < 1\)).

### Comparison: Two Equivalent Finite Geometric Sum Forms
| Ratio Range | Preferred Formula | Why It Helps |
| --- | --- | --- |
| \(r > 1\) (e.g. compound interest) | \(S_n = \frac{a(r^n - 1)}{r - 1}\) | Keeps both numerator and denominator strictly positive |
| \(\|r\| < 1\) (e.g. decay or negative \(r\)) | \(S_n = \frac{a(1 - r^n)}{1 - r}\) | Avoids double-negative cancellation slips cleanly |

### Key Examples, Laws & Formulas
- **[Formula] Geometric Sequence & Finite Sum Identities:**
  $$
  \begin{aligned}
  T_n &= a r^{n-1} \\
  S_n &= \frac{a(r^n - 1)}{r - 1} \\
  &= \frac{a(1 - r^n)}{1 - r} \quad (r \neq 1)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Bouncing Ball Threshold and Finite Total Distance:** A ball reaches \(120\text{ cm}\) on its first upward bounce and rebounds to \(75\%\) of its previous height on every bounce. Find which bounce is first under \(10\text{ cm}\), and find the sum of its first \(8\) upward bounce heights.
  1. Set up the threshold inequality with \(a = 120\) and \(r = 0.75\):
     $$
     \begin{aligned}
     T_n = 120(0.75)^{n-1} &< 10 \\
     (0.75)^{n-1} &< \frac{1}{12}
     \end{aligned}
     $$
  2. Take logs and flip the inequality when dividing by \(\ln(0.75) < 0\):
     $$
     \begin{aligned}
     n - 1 &> \frac{\ln(1/12)}{\ln(0.75)} \approx 8.64 \\
     n &> 9.64
     \end{aligned}
     $$
     So the \(10\text{th}\) bounce is first under \(10\text{ cm}\).
  3. Sum the first \(8\) upward bounce heights:
     $$
     \begin{aligned}
     S_8 &= \frac{120(1 - 0.75^8)}{1 - 0.75} \\
     &= 480(1 - 0.75^8) \approx 431.95\text{ cm}
     \end{aligned}
     $$

### Cases & Evidence
- **Arithmetic Mean vs Geometric Mean:** Given consecutive terms \(x, y, z\): arithmetic requires \(y - x = z - y \implies y = \frac{x + z}{2}\), whereas geometric requires \(\frac{y}{x} = \frac{z}{y} \implies y^2 = xz\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Marking Standards:** Expects fractional exact answers when \(a\) and \(r\) are rational unless decimal precision is requested, and verifies inequality sign direction whenever dividing by \(\ln r\) with \(0 < r < 1\).

### Key Tension
Students often forget that dividing an inequality by \(\ln(0.75) \approx -0.288\) reverses `<` to `>`, or miscount the exponent in \(T_n = ar^{n-1}\) when dividing terms to solve for \(r\).

### NESA Framing (`Solve`)
Write down \(\frac{T_p}{T_q} = r^{p - q}\) explicitly to eliminate \(a\) cleanly in two-term geometric problems, and test whether negative \(r\) is permitted by the problem wording.

## 1.3 Limiting sum of an infinite geometric series and recurring decimals {#ma-m1-limiting-sum-recurring}

- **Learn to:** Test convergence for an infinite geometric series (`|r| < 1`), calculate its limiting sum \(S_\infty = \frac{a}{1 - r}\), and convert recurring decimals into exact fractions.
- **NESA Keywords:** `Calculate`, `Solve`

When a geometric series shrinks in magnitude by a ratio strictly between \(-1\) and \(1\), the remaining tail \(r^n \to 0\) as \(n \to \infty\), allowing infinitely many terms to settle onto a finite limiting sum \(\frac{a}{1 - r}\).

### Key Concepts

#### Convergence, Limiting Sum & Recurring Decimals
- Convergence Criterion: \(S_\infty = \lim_{n \to \infty} S_n\) exists if and only if \(-1 < r < 1\) (equivalently \(|r| < 1\)).
- Limiting Sum Formula: Whenever \(|r| < 1\), letting \(r^n \to 0\) inside \(\frac{a(1 - r^n)}{1 - r}\) yields \(S_\infty = \frac{a}{1 - r}\).
- Divergent Series (\(|r| \ge 1\)): If \(|r| \ge 1\), partial sums grow unboundedly or oscillate, no finite limiting sum exists.
- Recurring Decimal Fractions: Split off any non-repeating prefix first, then sum the repeating tail as an infinite geometric series with ratio \(10^{-k}\) (where \(k\) is the cycle length).

### Comparison: Convergence Outcomes for Geometric Series
| Ratio Value | Behaviour of \(r^n\) as \(n \to \infty\) | Limiting Sum Outcome |
| --- | --- | --- |
| \(-1 < r < 1\) (e.g. \(r = 0.4, \; -\frac{2}{3}\)) | \(r^n \to 0\) | Converges to finite \(S_\infty = \frac{a}{1 - r}\) |
| \(r = 1\) or \(r = -1\) | Constant \(a\) or oscillating \(\pm a\) | Diverges (no single limit) |
| \(\|r\| > 1\) (e.g. \(r = 1.05, \; -2\)) | \(\|r^n\| \to \infty\) | Diverges to \(\pm\infty\) (no limiting sum) |

### Key Examples, Laws & Formulas
- **[Formula] Infinite Geometric Limiting Sum:**
  $$S_\infty = \frac{a}{1 - r} \quad \text{provided } -1 < r < 1 \; (|r| < 1)$$
- **[Worked Example] Worked Example: Expressing a Mixed Recurring Decimal as a Fraction:** Convert \(0.4\dot{2}\dot{7}\) into a simplified fraction using an infinite geometric series.
  1. Separate the non-repeating tenths digit from the repeating \(27\) blocks:
     $$0.4\dot{2}\dot{7} = 0.4 + \left(0.027 + 0.00027 + 0.0000027 + \dots\right)$$
  2. Evaluate the bracketed tail with \(a = 0.027 = \frac{27}{1000}\) and \(r = 0.01 = \frac{1}{100}\) (\(|r| < 1\)):
     $$
     \begin{aligned}
     S_\infty &= \frac{27/1000}{1 - 1/100} \\
     &= \frac{27}{990} = \frac{3}{110}
     \end{aligned}
     $$
  3. Add the non-repeating prefix:
     $$0.4\dot{2}\dot{7} = \frac{4}{10} + \frac{3}{110} = \frac{44 + 3}{110} = \frac{47}{110}$$

### Cases & Evidence
- **Total Vertical Distance of an Infinitely Bouncing Ball:** When dropped from height \(H\) and rebounding to \(rH\), remember the *initial drop \(H\)* happens **once**, whereas every subsequent rebound travels **twice** (up and down): \(D = H + 2 \cdot \frac{rH}{1 - r}\).

### Non-Legal & Stakeholder Context
- **[Framework] Inequality Domain Problems:** HSC questions frequently provide a variable ratio such as \(r = \frac{2x}{x + 1}\) or \(r = \cos\theta\) and ask for all values of \(x\) or \(\theta\) for which a limiting sum exists, solve \(-1 < r < 1\) carefully!

### Key Tension
Students often apply \(S_\infty = \frac{a}{1 - r}\) blindly when \(r = 1.2\) or \(r = -1.5\), include non-repeating decimal prefixes inside the GP ratio, or drop the double-counting factor of \(2\) on rebound paths.

### NESA Framing (`Solve`)
Always write the condition `|r| < 1` explicitly before using \(S_\infty = \frac{a}{1 - r}\), and inspect partial-sum inequalities like \(S_\infty - S_n < \epsilon\) by noting \(S_\infty - S_n = \frac{a r^n}{1 - r}\).

# 02. Compound Interest, Superannuation & Loans (M1.1 & M1.4) {#m1-annuities-loans}

## 2.1 Compound interest, compounding periods, and geometric depreciation {#ma-m1-compound-interest-depreciation}

- **Learn to:** Apply compound interest and declining-balance depreciation formulas across annual, quarterly, monthly, and daily compounding intervals, solving for future value, principal, rate, or duration.
- **NESA Keywords:** `Calculate`, `Compare`

Compound interest and declining-balance depreciation are geometric progressions with ratio \(1 + r\) or \(1 - r\) per period, meaning higher compounding frequencies accelerate growth while matching rate \(r\) to period count \(n\) is essential.

### Key Concepts

#### Period Matching, Effective Comparison & Depreciation
- Compound Growth Formula: \(FV = PV(1 + r)^n\), where \(r\) is the interest rate *per compounding period* and \(n\) is the *total number of periods*.
- Frequency Alignment: For \(R\%\) p.a. over \(T\) years: monthly uses \(r = \frac{R}{12}\%\) and \(n = 12T\); quarterly uses \(r = \frac{R}{4}\%\) and \(n = 4T\); daily uses \(r = \frac{R}{365}\%\) and \(n = 365T\).
- Declining-Balance Depreciation: Value decays exponentially as \(S = V_0(1 - r)^n\) (unlike linear straight-line depreciation \(S = V_0 - Dn\)).
- Solving for Rate vs Time: Finding \(r\) takes an \(n\)th root \(\left(\frac{FV}{PV}\right)^{1/n} - 1\); finding \(n\) requires logarithms \(n = \frac{\ln(FV/PV)}{\ln(1 + r)}\).

### Comparison: Compounding Periods & Depreciation Models
| Financial Model | Formula | Period Adjustments & Behaviour |
| --- | --- | --- |
| Compound Interest | \(FV = PV(1 + r)^n\) | Divide annual rate by compounding frequency \(k\); multiply years by \(k\) |
| Declining-Balance Depreciation | \(S = V_0(1 - r)^n\) | Decays asymptotically toward \(0\); steepest dollar loss in Year 1 |
| Straight-Line Depreciation | \(S = V_0 - Dn\) | Loses identical dollar amount \(D\) annually; hits \(0\) at \(n = \frac{V_0}{D}\) |

### Key Examples, Laws & Formulas
- **[Formula] Compound Growth & Declining-Balance Decay:**
  $$
  \begin{aligned}
  FV &= PV(1 + r)^n \\
  S &= V_0(1 - r)^n \\
  r_{\text{eff}} &= \left(1 + \frac{r_{\text{nom}}}{k}\right)^k - 1
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Effect of Compounding Frequency on Returns:** Calculate the future value of \(\$10\,000\) invested for \(3\) years at \(6\%\text{ p.a.}\) compounded (a) annually, (b) monthly, and (c) daily.
  1. Annually (\(n = 3\), \(r = 0.06\)):
     $$FV = 10\,000(1.06)^3 = \$11\,910.16$$
  2. Monthly (\(n = 36\), \(r = 0.005\)):
     $$FV = 10\,000(1.005)^{36} \approx \$11\,966.81$$
  3. Daily (\(n = 1095\), \(r = \frac{0.06}{365}\)):
     $$FV = 10\,000\left(1 + \frac{0.06}{365}\right)^{1095} \approx \$11\,972.00$$

### Cases & Evidence
- **Mid-Term Interest Rate Changes:** When an interest rate changes after \(3\) years inside a \(7\)-year investment, compute the intermediate balance at Year \(3\) first, then compound that *new principal* for the remaining \(4\) years: \(PV(1 + r_1)^{n_1}(1 + r_2)^{n_2}\).

### Non-Legal & Stakeholder Context
- **[Framework] Nominal vs Effective Annual Rate:** Comparing two bank offers with different compounding frequencies requires computing the effective annual rate \(r_{\text{eff}} = (1 + r)^k - 1\) over \(1\) year of compounding.

### Key Tension
Students often plug an *annual* interest rate directly into \(r\) while setting \(n\) in *months*, or forget to subtract \(PV\) from \(FV\) when a question asks solely for the *interest earned* rather than the final balance.

### NESA Framing (`Compare`)
State the adjusted per-period rate \(r\) (e.g. \(r = \frac{0.06}{12} = 0.005\)) and period count \(n\) on a dedicated setup line before substituting into \(PV(1 + r)^n\).

## 2.2 Annuities, future value, and superannuation series modelling {#ma-m1-superannuation-annuities}

- **Learn to:** Model regular periodic investments (annuities due and ordinary annuities) and superannuation funds from first principles as geometric series, including initial lump sums and contribution changes.
- **NESA Keywords:** `Calculate`, `Prove`

Annuities accumulate by compounding every regular deposit separately according to how many periods it remains invested, forming a finite geometric series whose sum captures both contributions and compound interest.

### Key Concepts

#### Timing of Deposits & Geometric Series Setup
- Annuity Due (Start of Period): Each deposit \(M\) made at the *beginning* of \(n\) periods compounds at least once (`1` up to `n` times): \(A_n = M(1 + r) + M(1 + r)^2 + \dots + M(1 + r)^n\).
- Ordinary Annuity (End of Period): When deposited at the *end* of each period, the final payment earns zero interest (`0` up to `n-1` times): \(A_n = M + M(1 + r) + \dots + M(1 + r)^{n-1}\).
- Superannuation With Opening Balance: Carry any initial rollover lump sum \(P\) forward independently as \(P(1 + r)^n\) alongside the geometric series of contributions.
- Total Interest Earned: Subtract total out-of-pocket contributions from the final fund value: \(\text{Interest} = A_n - (P + nM)\).

### Comparison: Start-of-Period vs End-of-Period Regular Deposits
| Deposit Timing | Compound Exponents on Deposits | Geometric Series First Term \(a\) | Future Value Formula |
| --- | --- | --- | --- |
| Start of each period (Annuity Due) | \(n, \, n-1, \, \dots, \, 2, \, 1\) | \(a = M(1 + r)\) | \(M(1 + r)\left[\frac{(1 + r)^n - 1}{r}\right]\) |
| End of each period (Ordinary Annuity) | \(n-1, \, n-2, \, \dots, \, 1, \, 0\) | \(a = M\) | \(M\left[\frac{(1 + r)^n - 1}{r}\right]\) |

### Key Examples, Laws & Formulas
- **[Formula] Superannuation Series Expansion (Start-of-Period):**
  $$
  \begin{aligned}
  A_n &= M(1+r)\left[1 + (1+r) + \dots + (1+r)^{n-1}\right] \\
  &= M(1+r)\left[\frac{(1+r)^n - 1}{r}\right]
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Quarterly Superannuation Fund From First Principles:** Clara deposits \(\$2500\) at the *start* of every quarter into a superannuation account earning \(8\%\text{ p.a.}\) compounded quarterly for \(10\) years.
  1. Convert to quarterly parameters: \(r = \frac{0.08}{4} = 0.02\) and \(n = 10 \times 4 = 40\) quarters.
  2. Track deposit balances from first principles (first deposit grows \(40\) times, \(40\text{th}\) grows once):
     $$A_{40} = 2500(1.02)^{40} + 2500(1.02)^{39} + \dots + 2500(1.02)^1$$
  3. Sum in reverse order as a GP with \(a = 2500(1.02)\), ratio \(1.02\), and \(40\) terms:
     $$
     \begin{aligned}
     A_{40} &= \frac{2500(1.02)\left(1.02^{40} - 1\right)}{0.02} \\
     &= 127\,500\left(1.02^{40} - 1\right) \\
     &\approx \$154\,025.06
     \end{aligned}
     $$

### Cases & Evidence
- **Mid-Stream Contribution Increases or Pauses:** If contributions double after year \(5\) or pause entirely for the final \(3\) years, evaluate the annuity series at the change point and compound that balance onward while starting a new series (or zero series) for Phase 2.

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Stage 6 Marking Standards:** Frequently specifies "by first developing a recurrence or geometric series" (without tables), requiring explicit expansion of \(A_1, A_2, \dots, A_n\) showing the last term's exponent clearly.

### Key Tension
Students routinely mismatch the exponent on the *final* deposit, giving \(M(1 + r)^0 = M\) instead of \(M(1 + r)^1\) for start-of-period deposits, or vice versa, causing a subtle one-period factor error in the GP's first term \(a\).

### NESA Framing (`Prove`)
Trace \(A_1\) (after period 1), \(A_2\) (after period 2), and \(A_3\) step by step before writing the reversed geometric series for \(A_n\); verifying both \(A_1\) and the final exponent eliminates timing errors.

## 2.3 Reducing-balance loans, recurrence relations, and repayment derivation {#ma-m1-reducing-balance-loans}

- **Learn to:** Formulate reducing-balance loan recurrence relations \(A_n = A_{n-1}(1 + r) - M\), derive closed-form balances, solve for monthly repayments or loan terms, and quantify total interest.
- **NESA Keywords:** `Show`, `Calculate`

In a reducing-balance loan, interest compounds on the *remaining* unpaid principal before each repayment \(M\) is deducted, creating a recurrence relation whose closed form balances the compounded principal against the future value of all repayments.

### Key Concepts

#### Recurrence Relation, Closed Form & Interest Analysis
- Loan Recurrence Step: Starting with principal \(A_0 = P\), after \(n\) periods the balance is \(A_n = A_{n-1}(1 + r) - M\).
- Unrolled Closed Form: Expanding recursively gives \(A_n = P(1 + r)^n - M\big[1 + (1 + r) + \dots + (1 + r)^{n-1}\big] = P(1 + r)^n - M\left[\frac{(1 + r)^n - 1}{r}\right]\).
- Full Repayment Condition: Setting \(A_N = 0\) solves directly for the regular instalment \(M\) or for the loan duration \(N\) via logarithms.
- Total Interest & Early Overpayments: Total interest paid equals \(N M - P\); increasing \(M\) cuts \(N\) nonlinearly, saving substantial cumulative interest.

### Comparison: Key Calculations on a Reducing-Balance Loan
| Quantity Sought | Equation Setup | Financial Interpretation |
| --- | --- | --- |
| Balance after \(k\) months (\(A_k\)) | \(P(1 + r)^k - M\left[\frac{(1 + r)^k - 1}{r}\right]\) | Payout figure remaining at month \(k\) (notice slow principal drop early on!) |
| Required repayment \(M\) for \(N\) periods | Set \(A_N = 0 \implies M = \frac{P r (1 + r)^N}{(1 + r)^N - 1}\) | Constant instalment paying principal plus accrued interest down to zero |
| Final fractional payment | Find integer \(n\) with \(A_n > 0\) then compute \(A_n(1 + r)\) | Exact dollar figure needed to clear the final sub-instalment balance |

### Key Examples, Laws & Formulas
- **[Formula] Reducing-Balance Recurrence & Closed Form:**
  $$
  \begin{aligned}
  A_n &= A_{n-1}(1 + r) - M \\
  A_n &= P(1 + r)^n - M\left[\frac{(1 + r)^n - 1}{r}\right]
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Deriving Loan Repayment and Interest Paid:** A \(\$20\,000\) car loan at \(12\%\text{ p.a.}\) compounded monthly (\(r = 0.01\)) is repaid in equal monthly instalments \(M\) over \(36\) months.
  1. Set the balance after \(36\) months to zero:
     $$A_{36} = 20\,000(1.01)^{36} - M\left(\frac{1.01^{36} - 1}{0.01}\right) = 0$$
  2. Isolate and evaluate the monthly repayment \(M\):
     $$
     \begin{aligned}
     20\,000(1.01)^{36} &= M\left(\frac{1.01^{36} - 1}{0.01}\right) \\
     M &= \frac{200(1.01)^{36}}{1.01^{36} - 1} \\
     &\approx \frac{286.1538}{0.430769} \approx \$664.29\text{ per month}
     \end{aligned}
     $$
  3. Compute total repaid and total interest:
     $$
     \begin{aligned}
     \text{Total Repaid} &= 36 \times 664.29 = \$23\,914.44 \\
     \text{Total Interest} &= 23\,914.44 - 20\,000 = \$3\,914.44
     \end{aligned}
     $$

### Cases & Evidence
- **Mid-Loan Rate Rise or Extra Lump Sum:** If the interest rate jumps or a borrower drops an extra lump sum into the loan at month \(k\), compute \(A_k\) first and treat \(A_k\) as the brand-new starting principal \(P_{\text{new}}\) from month \(k\) onward!

### Non-Legal & Stakeholder Context
- **[Framework] HSC Multi-Part Scaffold Structure:** Almost always asks students to write \(A_1\) and show \(A_2 = P(1+r)^2 - M(1 + (1+r))\) first to lock in the geometric pattern cleanly before setting \(A_N = 0\).

### Key Tension
Students often confuse \(P(1 + r)^n\) with \(P\), miss the negative sign distribution when expanding \(A_2 = (P(1+r) - M)(1+r) - M\), or forget to add interest for one more period when paying off a small residual balance after the last full payment.

### NESA Framing (`Show`)
Never skip directly from \(A_1\) to \(A_n\) without factoring \(-M\) out of \(A_2\) (and \(A_3\) if asked) to display the geometric series \(1 + (1 + r) + (1 + r)^2 + \dots + (1 + r)^{n-1}\) explicitly.

## 2.4 Using future value and present value annuity tables {#ma-m1-annuity-tables}

- **Learn to:** Read and interpret NESA Future Value (FV) and Present Value (PV) interest-factor tables for \(\$1\) annuities, distinguish multiplication vs division steps, and combine tables with lump sums.
- **NESA Keywords:** `Calculate`, `Solve`

Annuity tables pre-compute the geometric series factors \(\frac{(1+r)^n - 1}{r}\) (Future Value) and \(\frac{1 - (1+r)^{-n}}{r}\) (Present Value) for a \(\$1\) end-of-period payment, streamlining loan, retirement-payout, and savings comparisons.

### Key Concepts

#### Reading FV vs PV Tables Correctly
- Future Value (FV) Factor: Multiplies each end-of-period deposit \(M\) to give accumulated savings at the end of \(n\) periods: \(FV = M \times \text{Factor}_{FV}(r, n)\).
- Present Value (PV) Factor: Equals the lump sum today that funds \(n\) equal future withdrawals (or loan repayments) of \(M\): \(PV = M \times \text{Factor}_{PV}(r, n)\).
- Finding Instalments or Deposits: Divide the target fund by the FV factor (\(M = \frac{FV}{\text{Factor}_{FV}}\)) or divide a borrowed loan principal by the PV factor (\(M = \frac{\text{Loan}}{\text{Factor}_{PV}}\)).
- Table Timing Convention: Standard NESA tables assume **end-of-period** payments and match the *per-period* rate \(r\) and *total number of periods* \(n\) (not years when compounding monthly/quarterly!).

### Comparison: Future Value vs Present Value Annuity Table Usage
| Scenario | Which Table? | Multiplication or Division? | Formula |
| --- | --- | --- | --- |
| Find accumulated savings from regular deposit \(M\) | Future Value (`FV`) | Multiply by table factor | \(FV = M \times \text{Factor}_{FV}(r, n)\) |
| Find regular deposit \(M\) to reach savings goal \(FV\) | Future Value (`FV`) | Divide target by table factor | \(M = \frac{FV}{\text{Factor}_{FV}(r, n)}\) |
| Find loan amount supported by repayment \(M\) (or lump sum needed for pension) | Present Value (`PV`) | Multiply by table factor | \(PV = M \times \text{Factor}_{PV}(r, n)\) |
| Find loan repayment \(M\) for principal \(P\) | Present Value (`PV`) | Divide loan by table factor | \(M = \frac{P}{\text{Factor}_{PV}(r, n)}\) |

### Key Examples, Laws & Formulas
- **[Formula] Underlying Mathematical Factors for \(\$1\) End-of-Period Annuity:**
  $$
  \begin{aligned}
  \text{Factor}_{FV}(r, n) &= \frac{(1 + r)^n - 1}{r} \\
  \text{Factor}_{PV}(r, n) &= \frac{1 - (1 + r)^{-n}}{r}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Applying Table Factors to Both a Loan and a Savings Plan:** Suppose a financial table lists \(\text{Factor}_{PV}(0.5\%, 60) = 51.7256\) and \(\text{Factor}_{FV}(1.5\%, 20) = 23.1237\).
  1. Part (a) \(\$40\,000\) \(5\)-year loan at \(6\%\text{ p.a.}\) monthly (\(r = 0.5\%\), \(n = 60\)): divide principal by the `PV` factor:
     $$M = \frac{40\,000}{51.7256} \approx \$773.31\text{ per month}$$
  2. Part (b) \(\$1500\) deposited at the end of each quarter for \(5\) years at \(6\%\text{ p.a.}\) quarterly (\(r = 1.5\%\), \(n = 20\)): multiply deposit by the `FV` factor:
     $$FV = 1500 \times 23.1237 = \$34\,685.55$$

### Cases & Evidence
- **Converting an Ordinary Table to Start-of-Period (Annuity Due):** Because every deposit in a start-of-period annuity earns one extra period of interest, multiply the standard end-of-period table result by \((1 + r)\): \(FV_{\text{start}} = M \times \text{Factor}_{FV}(r, n) \times (1 + r)\).

### Non-Legal & Stakeholder Context
- **[Framework] HSC Multi-Currency / Unit Checks:** Exam tables often display annual rates at the top (`1%`, `2%`, `4%`, `6%`) alongside row counts (`4`, `8`, `12`, `20`); always convert the quoted nominal annual rate into the *compounding-period rate* before picking your column!

### Key Tension
Students frequently select the annual interest-rate column (e.g. \(6\%\)) instead of the periodic rate (\(0.5\%\) monthly or \(1.5\%\) quarterly), or confuse `FV` and `PV` tables when solving loan repayments versus savings targets.

### NESA Framing (`Calculate`)
Identify `(r, n)` explicitly in the same units as the payment frequency, circle whether the question asks for a *future accumulated total* (`FV`) or *current loan/lump-sum equivalent* (`PV`), and verify magnitude plausibility (e.g. a loan `PV` factor must always be slightly *less* than `n`).
