---
coursePart: "Year 12 · Module 5: Advanced Mechanics"
weighting: "25% of Year 12 Physics course (30 indicative hours)"
principalFocus: "Students develop an understanding of how motion in two dimensions, circular motion, and gravitational fields govern trajectories, orbits, and planetary systems using Newton’s laws and energy conservation."
themesAndChallenges:
  - "Resolve two-dimensional projectile motion into independent horizontal and vertical components"
  - "Derive and apply trajectory equations and validate them through first-hand practical investigations"
  - "Analyse forces, acceleration, work, energy, and torque in uniform circular and rotational systems"
  - "Apply Newton’s Law of Universal Gravitation and field strength across planetary surfaces and altitudes"
  - "Explain orbital motion, Kepler’s Laws, escape velocity, and orbital energy transfers"
groups:
  - id: "projectile-motion"
    index: "01"
    title: "Projectile Motion"
  - id: "circular-motion"
    index: "02"
    title: "Circular Motion"
  - id: "gravitational-fields"
    index: "03"
    title: "Motion in Gravitational Fields"
---

# 01. Projectile Motion {#projectile-motion}

## 1.1 Resolving projectile motion into horizontal and vertical components (idealised assumptions) {#phys-m5-projectile-components}

- **Learn to:** Analyse the motion of projectiles by resolving the motion into independent horizontal and vertical components under constant gravity and zero air resistance.
- **NESA Keywords:** `Analyse`, `Describe`, `Explain`

Idealised projectile motion combines constant horizontal velocity with uniform downward gravitational acceleration, forming a symmetrical parabolic path when air drag is neglected.

### Key Concepts

#### Core Modelling Assumptions & Vector Independence
- Vector Independence: Horizontal and vertical motions share only scalar time \(t\) and do not alter each other.
- Constant Vertical Acceleration: Gravity acts purely downward at \(g = 9.8\text{ m s}^{-2}\) near Earth’s surface.
- Zero Air Resistance: Drag is neglected, keeping net horizontal force zero so horizontal speed remains constant.
- Parabolic Trajectory: Combining constant \(x\)-motion with quadratic \(y\)-motion traces a downward-opening parabola.

#### Resolving Initial & Instantaneous Velocity
- Horizontal Velocity Component: Equals \(u_x = u\cos\theta\) throughout flight because \(a_x = 0\text{ m s}^{-2}\).
- Vertical Velocity Component: Starts at \(u_y = u\sin\theta\) and decreases linearly by \(9.8\text{ m s}^{-1}\) each second.
- Velocity at the Apex: Vertical speed reaches zero instantaneously while horizontal speed stays \(u\cos\theta\).

### Comparison: Horizontal vs Vertical Components of Ideal Projectile Motion
| Quantity | Horizontal (\(x\)-axis) | Vertical (\(y\)-axis, up positive) |
| --- | --- | --- |
| Net Force | \(0\text{ N}\) (air resistance neglected). | \(F_y = -mg\) downward throughout flight. |
| Acceleration | \(a_x = 0\text{ m s}^{-2}\) (constant velocity). | \(a_y = -g = -9.8\text{ m s}^{-2}\) (constant). |
| Initial Velocity | \(u_x = u\cos\theta\). | \(u_y = u\sin\theta\). |
| Velocity at Time \(t\) | \(v_x = u_x\) (unchanged). | \(v_y = u_y - gt\) (zero at peak). |
| Displacement | \(s_x = u_x t\). | \(s_y = u_y t - \tfrac{1}{2}gt^2\). |

### Key Examples, Laws & Formulas
- **[Formula] Component Resolution & Rectilinear Equations:**
  $$
  \begin{aligned}
  u_x &= u\cos\theta \\
  u_y &= u\sin\theta \\
  s_x &= u_x t \\
  v_y &= u_y + a_y t \qquad (a_y = -9.8\text{ m s}^{-2}) \\
  s_y &= u_y t + \tfrac{1}{2}a_y t^2 \\
  v_y^2 &= u_y^2 + 2a_y s_y
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Resolving Initial Launch Velocity:** A ball is launched at \(u = 20.0\text{ m s}^{-1}\) at \(\theta = 30^\circ\) above horizontal.
  1. Horizontal component: \(u_x = 20.0\cos 30^\circ = 17.3\text{ m s}^{-1}\) (stays constant)
  2. Vertical component: \(u_y = 20.0\sin 30^\circ = 10.0\text{ m s}^{-1}\) upward
  3. Velocity at the apex: \(v_y = 0\text{ m s}^{-1}\), leaving purely horizontal speed \(17.3\text{ m s}^{-1}\)

### Cases & Evidence
- **Galileo’s Drop-and-Launch Demonstration:** A ball dropped vertically and an identical ball fired horizontally from the same height hit level ground simultaneously because vertical acceleration is identical.

### Non-Legal & Stakeholder Context
- **[Research / Reform] Ballistics & Sports Biomechanics Analysts:** Use high-speed motion capture to separate ideal parabolic gravity predictions from aerodynamic drag and lift.

### Key Tension
Assuming zero air resistance and uniform \(g\) simplifies equations to exact parabolas, yet overpredicts range for light, fast, or high-altitude projectiles.

### NESA Framing (`Analyse`)
Always treat horizontal and vertical motion as separate one-dimensional problems linked strictly by the scalar variable time \(t\).

## 1.2 Deriving projectile relationships: time of flight, maximum height, and horizontal range (level ground) {#phys-m5-projectile-deriving-symmetrical}

- **Learn to:** Quantitatively derive relationships connecting initial velocity, launch angle, maximum height, time of flight, and horizontal range.
- **NESA Keywords:** `Derive`, `Calculate`, `Analyse`

Setting vertical velocity or displacement conditions to zero yields closed-form equations linking launch speed and angle to apex height, flight duration, and level range.

### Key Concepts

#### Analytical Derivations on Level Ground (\(\Delta y = 0\))
- Time to Maximum Height: Setting \(v_y = 0\) in \(v_y = u_y - gt\) gives \(t_{\text{peak}} = \frac{u\sin\theta}{g}\).
- Symmetrical Flight Duration: On level ground, ascent equals descent so total time is \(T = \frac{2u\sin\theta}{g}\).
- Maximum Height Formula: Substituting \(v_y = 0\) into \(v_y^2 = u_y^2 - 2gs_y\) yields \(H = \frac{u^2\sin^2\theta}{2g}\).
- Horizontal Range Equation: Combining \(s_x = (u\cos\theta)T\) with \(2\sin\theta\cos\theta = \sin 2\theta\) gives \(R = \frac{u^2\sin 2\theta}{g}\).

#### Angle Optimisation & Complementary Pairs
- Optimal Level Launch Angle: Maximising \(\sin 2\theta\) occurs at \(2\theta = 90^\circ\), giving greatest range at \(\theta = 45^\circ\).
- Complementary Angle Symmetry: Angles \(\theta\) and \((90^\circ - \theta)\) yield identical range since \(\sin 2\theta = \sin(180^\circ - 2\theta)\).
- Higher Trajectory Trade-Off: Among complementary pairs, the steeper angle stays airborne longer and climbs higher.

### Comparison: Comparing Launch Angles at Equal Launch Speed (Level Ground)
| Launch Angle | Time of Flight & Height | Horizontal Range |
| --- | --- | --- |
| \(\theta = 30^\circ\) | Shorter flight time; lower apex. | \(R = \frac{u^2\sin 60^\circ}{g} = 0.866\frac{u^2}{g}\). |
| \(\theta = 45^\circ\) | Balanced vertical and horizontal components. | Maximum range: \(R_{\max} = \frac{u^2}{g}\). |
| \(\theta = 60^\circ\) | Longer flight time; higher apex than \(30^\circ\). | Identical range to \(30^\circ\): \(0.866\frac{u^2}{g}\). |

### Key Examples, Laws & Formulas
- **[Formula] Symmetrical Projectile Formulas (Level Ground):**
  $$
  \begin{aligned}
  t_{\text{peak}} &= \frac{u\sin\theta}{g} \\
  T &= \frac{2u\sin\theta}{g} \\
  H &= \frac{u^2\sin^2\theta}{2g} \\
  R &= \frac{u^2\sin 2\theta}{g}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Flight Time, Height & Level Range:** Launched at \(u = 25.0\text{ m s}^{-1}\), \(\theta = 40^\circ\) from level ground (\(g = 9.8\text{ m s}^{-2}\)).
  1. Vertical component: \(u_y = 25.0\sin 40^\circ = 16.07\text{ m s}^{-1}\)
  2. Total time of flight: \(T = \frac{2(16.07)}{9.8} = 3.28\text{ s}\)
  3. Maximum height: \(H = \frac{16.07^2}{2(9.8)} = 13.2\text{ m}\)
  4. Horizontal range: \(R = (25.0\cos 40^\circ) \times 3.280 = 62.8\text{ m}\)

### Cases & Evidence
- **Olympic Shot Put & Long Jump Launch Mechanics:** Level-ground theory predicts \(45^\circ\) maximum range, while elevated release height lowers the true biomechanical optimum slightly below \(45^\circ\).

### Non-Legal & Stakeholder Context
- **[Regulator] NESA Physics Examination Committee:** Requires derivations directly from the data-sheet SUVAT equations rather than memorising level-ground range shortcuts blindly.

### Key Tension
Increasing launch angle above \(45^\circ\) boosts maximum height and hang time, yet reduces horizontal speed \(u\cos\theta\) faster than extra flight time compensates.

### NESA Framing (`Derive`)
Exam markers award full credit only when students derive \(H\), \(T\), and \(R\) from fundamental SUVAT equations and state \(\Delta y = 0\) explicitly.

## 1.3 Launch height, asymmetrical trajectories, and final velocity vectors {#phys-m5-projectile-asymmetrical-final-velocity}

- **Learn to:** Determine time of flight, horizontal range, and final velocity vector when launch and landing elevations differ.
- **NESA Keywords:** `Calculate`, `Analyse`, `Predict`

When launch and landing heights differ, flight duration comes from solving the vertical displacement quadratic and final velocity combines orthogonal \(x\) and \(y\) components via Pythagoras.

### Key Concepts

#### Asymmetrical Trajectory Analysis (\(\Delta y \neq 0\))
- Sign Convention Discipline: Define upward as positive so elevated downward displacement becomes negative (\(s_y = -h\)).
- Quadratic Flight Time: Solve \(\tfrac{1}{2}gt^2 - u_y t + s_y = 0\) and discard negative unphysical roots.
- Horizontal Launch Case: Firing horizontally sets \(u_y = 0\), simplifying flight time to \(t = \sqrt{\frac{2h}{g}}\).
- Shifted Optimal Angle: Launching from a cliff drops the range-maximising angle below \(45^\circ\) to exploit extra horizontal speed.

#### Recombining the Final Velocity Vector
- Final Vertical Speed: Compute \(v_y = u_y - gt\) (or \(v_y^2 = u_y^2 - 2g\Delta y\)) preserving downward negative sign.
- Impact Speed Magnitude: Recombine perpendicular vectors using \(v = \sqrt{v_x^2 + v_y^2}\).
- Impact Bearing Angle: Calculate angle below horizontal via \(\phi = \tan^{-1}\!\left(\frac{|v_y|}{v_x}\right)\).

### Key Examples, Laws & Formulas
- **[Formula] Asymmetrical Time & Final Velocity Formulas:**
  $$
  \begin{aligned}
  s_y &= u_y t - \tfrac{1}{2}gt^2 \\
  t &= \frac{u_y \pm \sqrt{u_y^2 - 2gs_y}}{g} \\
  v &= \sqrt{v_x^2 + v_y^2} \\
  \phi &= \tan^{-1}\!\left(\frac{|v_y|}{v_x}\right)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Elevated Cliff Launch & Impact Vector:** Stone thrown at \(u = 15.0\text{ m s}^{-1}\), \(\theta = 20^\circ\) above horizontal from a \(45.0\text{ m}\) cliff.
  1. Resolve launch components:
     \(u_x = 15.0\cos 20^\circ = 14.10\text{ m s}^{-1}\)
     \(u_y = 15.0\sin 20^\circ = 5.13\text{ m s}^{-1}\)
  2. Solve vertical displacement quadratic (\(-45.0 = 5.13t - 4.9t^2\)):
     \(t = 3.599\text{ s}\) (discard negative root)
  3. Horizontal range:
     \(R = 14.095 \times 3.599 = 50.7\text{ m}\)
  4. Final vertical velocity:
     \(v_y = 5.13 - 9.8(3.599) = -30.14\text{ m s}^{-1}\)
  5. Recombine velocity vector:
     \(v = \sqrt{14.10^2 + 30.14^2} = 33.3\text{ m s}^{-1}\) at \(64.9^\circ\) below horizontal

### Cases & Evidence
- **Horizontal Drops vs Elevated Angled Launches:** Horizontal release from height \(h\) gives impact speed \(\sqrt{u^2 + 2gh}\), identical in magnitude to any launch angle \(\theta\) from the same height by energy conservation.

### Non-Legal & Stakeholder Context
- **[Stakeholder] Civil & Mining Engineering Blasting Teams:** Calculate flyrock landing zones from elevated quarry benches using asymmetrical \(s_y < 0\) trajectory bounds.

### Key Tension
Applying level-ground shortcuts like \(T = \frac{2u\sin\theta}{g}\) to cliff launches or upward slopes produces severe errors because ascent and descent times differ.

### NESA Framing (`Calculate`)
A complete final velocity answer must always state both magnitude (\(\text{m s}^{-1}\)) and direction (angle above or below horizontal).

## 1.4 Practical investigation to collect primary data and validate projectile relationships {#phys-m5-projectile-practical-validation}

- **Learn to:** Design and conduct a valid first-hand investigation using primary data to test derived projectile motion relationships.
- **NESA Keywords:** `Investigate`, `Analyse`, `Evaluate`

Practical projectile investigations measure initial speed independently and compare predicted vs measured range across controlled launch angles or drop heights.

### Key Concepts

#### Experimental Design & Variable Control
- Independent Launch Calibration: Measure \(u\) using photogates or a zero-angle horizontal drop before varying \(\theta\).
- Controlled Variables: Keep ball mass, surface smoothness, launch spring compression, and release height constant.
- Data Capture Techniques: Use carbon paper impact sheets or video frame tracking (Tracker) for position vs time.
- Linearisation Check: Plot range \(R\) against \(\sin(2\theta)\) so a straight line of gradient \(\frac{u^2}{g}\) validates theory.

#### Validity, Reliability & Error Analysis
- Air Resistance Minimisation: Select a dense, small steel sphere over a light ping-pong ball to suppress drag.
- Parallax & Release Errors: Position eye level with scale marks and clamp the launcher firmly to prevent recoil.
- Reliability Practice: Repeat each launch angle at least five times, discard clear outliers, and average measurements.

### Key Examples, Laws & Formulas
- **[Formula] Linearised Range Validation Equation:**
  $$
  \begin{aligned}
  R &= \left(\frac{u^2}{g}\right)\sin(2\theta) \\
  \text{Gradient } m &= \frac{u^2}{g} \quad \text{(when plotting } R \text{ against } \sin(2\theta)\text{)}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Photogate & Carbon Paper Validation:** A steel ball of diameter \(20\text{ mm}\) blocks a photogate for \(0.0080\text{ s}\) before launching at \(\theta = 30^\circ\).
  1. Launch speed: \(u = \frac{0.020}{0.0080} = 2.50\text{ m s}^{-1}\)
  2. Predicted range: \(R = \frac{2.50^2\sin 60^\circ}{9.8} = 0.552\text{ m}\)
  3. Comparison: Five primary trials average \(0.541\text{ m}\) (\(2.0\%\) below prediction due to air drag and barrel friction)

### Cases & Evidence
- **Ramp-and-Marble Horizontal Drop Experiment:** Measuring horizontal displacement across varying table heights \(h\) validates \(s_x \propto \sqrt{h}\) and confirms constant \(g = 9.8\text{ m s}^{-2}\) independently of horizontal speed.

### Non-Legal & Stakeholder Context
- **[Regulator] NSW Stage 6 Depth Study Assessment Standards:** Assess students on distinguishing accuracy (closeness to theoretical \(u^2/g\)), precision (repeat scatter), and validity (controlling \(u\) and drag).

### Key Tension
A flexible or unclamped launcher absorbs kinetic energy via recoil at high compression, introducing systematic range underprediction.

### NESA Framing (`Evaluate`)
Strong practical evaluations identify why measured ranges fall slightly below theoretical predictions, citing drag, launcher friction, or recoil rather than vague human error.

## 1.5 Solving projectile problems and real-world deviations from ideal models {#phys-m5-projectile-problem-solving-models}

- **Learn to:** Solve multi-step projectile problems and evaluate how air resistance alters real trajectories compared to ideal predictions.
- **NESA Keywords:** `Calculate`, `Compare`, `Evaluate`

Multi-step projectile problems resolve clearances over obstacles or moving targets, while real aerodynamics shorten range, lower apex height, and skew trajectories asymmetrically.

### Key Concepts

#### Multi-Step Problem Solving Strategies
- Obstacle Clearance Check: Find time \(t = \frac{x_{\text{wall}}}{u_x}\) to reach a barrier, then check if \(y(t)\) exceeds barrier height.
- Target Elevation Matching: Given range \(x\) and height \(y\), solve \(t = \frac{x}{u\cos\theta}\) and substitute into \(s_y\).
- Energy Cross-Check: Verify impact speed \(v = \sqrt{u^2 - 2g\Delta y}\) independently of angle to catch arithmetic slips.

#### Effects of Air Resistance on Real Projectiles
- Reduced Range & Apex: Drag continuously opposes velocity, shrinking both maximum height and horizontal distance.
- Asymmetrical Descent Path: Horizontal speed decays continuously so the falling branch becomes steeper than the rising branch.
- Lower Optimal Angle: Peak range shifts below \(45^\circ\) (often \(\sim 35^\circ\text{–}42^\circ\)) because shorter flight times suffer less cumulative drag.

### Comparison: Ideal Model vs Real Trajectory with Air Resistance
| Feature | Ideal Model (No Drag) | With Air Resistance |
| --- | --- | --- |
| Horizontal Velocity | Constant \(u\cos\theta\) throughout. | Decreases continuously opposing motion. |
| Path Shape | Symmetric parabola about apex. | Asymmetric; descent angle steeper than launch. |
| Optimal Level Angle | Exactly \(45^\circ\). | Less than \(45^\circ\) (minimises time in drag). |
| Impact Speed (\(\Delta y = 0\)) | Equals launch speed \(u\). | Strictly less than launch speed \(u\). |

### Key Examples, Laws & Formulas
- **[Formula] Trajectory Equation y(x) Without Time:**
  $$y(x) = x\tan\theta - \frac{g x^2}{2u^2\cos^2\theta}$$
- **[Worked Example] Worked Example: Clearing a Stadium Fence:** A ball is kicked at \(u = 24.0\text{ m s}^{-1}\), \(\theta = 42^\circ\) toward a \(3.0\text{ m}\) high wall \(45.0\text{ m}\) away.
  1. Resolve initial velocity:
     \(u_x = 24.0\cos 42^\circ = 17.84\text{ m s}^{-1}\)
     \(u_y = 24.0\sin 42^\circ = 16.06\text{ m s}^{-1}\)
  2. Time to reach wall:
     \(t = \frac{45.0}{17.836} = 2.523\text{ s}\)
  3. Height at wall:
     \(y = 16.059(2.523) - 4.9(2.523)^2 = 9.33\text{ m}\)
  4. Clearance: Clears the \(3.0\text{ m}\) wall by \(6.33\text{ m}\)

### Cases & Evidence
- **Golf Ball Dimples & Shuttlecock Drag:** High-drag shuttlecocks decelerate horizontally into an almost vertical drop, whereas golf ball dimples trip turbulent boundary layers to cut drag and extend range.

### Non-Legal & Stakeholder Context
- **[Research / Reform] Computational Fluid Dynamics (CFD) Engineers:** Replace ideal parabolic models with numerical step-by-step integration of quadratic drag \(F_d \propto v^2\) in sports and aerospace.

### Key Tension
Aerodynamic drag acts opposite instantaneous velocity rather than along fixed axes, coupling \(x\) and \(y\) motions and breaking exact analytical closed-form solutions.

### NESA Framing (`Compare`)
When sketching real vs ideal trajectories, draw the drag path strictly inside the ideal curve with an earlier, lower apex and a steeper descent.

# 02. Circular Motion {#circular-motion}

## 2.1 Uniform circular motion: angular velocity, orbital speed, period, and centripetal acceleration {#phys-m5-ucm-kinematics}

- **Learn to:** Solve quantitative problems involving angular velocity, period, tangential speed, and centripetal acceleration in uniform circular motion.
- **NESA Keywords:** `Calculate`, `Describe`, `Explain`

Objects in uniform circular motion travel at constant scalar speed yet accelerate continuously toward the circle’s centre because their velocity vector changes direction.

### Key Concepts

#### Kinematics of Uniform Circular Motion (UCM)
- Tangential Velocity: Instantaneous velocity always points tangent to the circle, perpendicular to the radius vector.
- Constant Speed, Changing Velocity: Although speed \(v\) stays fixed, continuous turning means \(\Delta\vec{v} \neq \vec{0}\), requiring acceleration.
- Angular Velocity (\(\omega\)): Rate of angular sweep \(\frac{\Delta\theta}{t}\) measured in radians per second (\(\text{rad s}^{-1}\)).
- Period & Frequency Link: One revolution sweeps \(2\pi\text{ rad}\) in period \(T\), giving \(v = \frac{2\pi r}{T}\) and \(\omega = \frac{2\pi}{T}\).

#### Centripetal Acceleration Direction & Magnitude
- Centre-Seeking Direction: Vector subtraction \(\Delta\vec{v} = \vec{v}_2 - \vec{v}_1\) points radially inward toward the centre of rotation.
- Magnitude Formula: Scales as speed squared over radius (\(a_c = \frac{v^2}{r}\)), or equivalently \(a_c = r\omega^2\).

### Comparison: Linear vs Angular Quantities in Uniform Circular Motion
| Quantity | Symbol & SI Unit | Circular Relationship |
| --- | --- | --- |
| Angular Displacement | \(\Delta\theta\; (\text{rad})\) | \(2\pi\text{ rad} = 360^\circ\); arc length \(s = r\,\Delta\theta\). |
| Angular Velocity | \(\omega\; (\text{rad s}^{-1})\) | \(\omega = \frac{\Delta\theta}{t} = \frac{2\pi}{T} = 2\pi f\). |
| Orbital / Tangential Speed | \(v\; (\text{m s}^{-1})\) | \(v = \frac{2\pi r}{T} = r\omega\). |
| Centripetal Acceleration | \(a_c\; (\text{m s}^{-2})\) | \(a_c = \frac{v^2}{r} = r\omega^2 = \frac{4\pi^2 r}{T^2}\) (inward). |

### Key Examples, Laws & Formulas
- **[Formula] Uniform Circular Kinematics Formulas:**
  $$
  \begin{aligned}
  \omega &= \frac{\Delta\theta}{t} = \frac{2\pi}{T} \\
  v &= \frac{2\pi r}{T} = r\omega \\
  a_c &= \frac{v^2}{r} = r\omega^2 = \frac{4\pi^2 r}{T^2}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Centrifuge Angular & Centripetal Calculation:** A sample spins at \(3000\text{ rpm}\) (\(50\text{ Hz}\)) at radius \(r = 0.12\text{ m}\).
  1. Period: \(T = \frac{1}{50} = 0.020\text{ s}\)
  2. Angular velocity: \(\omega = \frac{2\pi}{0.020} = 314\text{ rad s}^{-1}\)
  3. Tangential speed: \(v = r\omega = 0.12 \times 314.2 = 37.7\text{ m s}^{-1}\)
  4. Centripetal acceleration: \(a_c = \frac{37.70^2}{0.12} = 1.18 \times 10^4\text{ m s}^{-2}\) inward

### Cases & Evidence
- **Ultracentrifuge Separation & Merry-Go-Round Kinematics:** Points at twice the radius share the same angular velocity \(\omega\) yet experience double the tangential speed \(v\) and double the centripetal acceleration \(r\omega^2\).

### Non-Legal & Stakeholder Context
- **[Regulator] BIPM / SI Measurement Standards:** Defines the radian as the dimensionless SI unit for plane angle so \(v = r\omega\) and \(a_c = r\omega^2\) require no conversion factors.

### Key Tension
Students often think uniform speed implies zero acceleration, forgetting that velocity is a vector whose changing direction demands inward acceleration.

### NESA Framing (`Explain`)
Always specify direction, tangential for velocity and radially inward for centripetal acceleration, when interpreting uniform circular motion.

## 2.2 Centripetal force and investigations of mass, speed, and orbital radius {#phys-m5-ucm-centripetal-force-investigations}

- **Learn to:** Conduct investigations to explain and evaluate relationships between centripetal force, centripetal acceleration, mass, speed, and radius.
- **NESA Keywords:** `Investigate`, `Analyse`, `Evaluate`

Centripetal force \(F_c = \frac{mv^2}{r}\) is the net radial force required to sustain circular motion, validated experimentally by balancing hanging weights against a whirling stopper.

### Key Concepts

#### Physical Meaning of Centripetal Force
- Net Force Role: Centripetal force is not a separate interaction; it is the radial resultant of tension, gravity, friction, or normal forces.
- Proportional Scaling: At constant radius, required net force rises linearly with mass and quadratically with speed.
- Radius Dependence: At fixed speed \(v\), halving radius doubles \(F_c\); at fixed period \(T\), doubling radius doubles \(F_c\).
- Release Behaviour: If centripetal force vanishes suddenly, the object flies off along the straight tangent via inertia.

#### Whirling Rubber Stopper Investigation
- Force Balance: Hanging mass \(M\) supplies string tension \(T \approx Mg\) horizontally (neglecting slight droop angle).
- Period Timing Method: Time \(20\) revolutions to shrink human reaction-time error and divide by \(20\) for \(T\).
- Linearisation Validation: Plotting \(v^2\) against hanging force \(Mg\) yields a straight line of gradient \(\frac{r}{m}\).

### Key Examples, Laws & Formulas
- **[Formula] Centripetal Force & Whirling Bung Equations:**
  $$
  \begin{aligned}
  F_c &= \frac{mv^2}{r} = mr\omega^2 = \frac{4\pi^2 mr}{T^2} \\
  Mg &= \frac{4\pi^2 mr}{T^2} \\
  T^2 &= \left(\frac{4\pi^2 m}{Mg}\right)r
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Linearising Whirling Bung Data:** A \(0.050\text{ kg}\) bung spins at \(r = 0.60\text{ m}\) held by a \(0.20\text{ kg}\) hanging mass.
  1. Tension supplied: \(F_c = Mg = 0.20 \times 9.8 = 1.96\text{ N}\)
  2. Expected speed: \(v = \sqrt{\frac{F_c r}{m}} = \sqrt{\frac{1.96 \times 0.60}{0.050}} = 4.85\text{ m s}^{-1}\)
  3. Orbital period: \(T = \frac{2\pi(0.60)}{4.850} = 0.78\text{ s}\)

### Cases & Evidence
- **Glass-Tube & String Centripetal Apparatus:** Marking a paperclip just below the glass tube maintains constant radius \(r\) while friction at the tube lip introduces slight systematic scatter.

### Non-Legal & Stakeholder Context
- **[Regulator] Secondary Physics Lab Safety Guidelines:** Mandate safety goggles and clear floor zones during whirling-mass trials in case a knot slips along the tangent.

### Key Tension
A whirling stopper never swings truly horizontally because string tension must retain a vertical component \(T\sin\phi = mg\) to balance the stopper’s weight.

### NESA Framing (`Evaluate`)
Never label "centrifugal force" on an inertial free-body diagram; explain outward sensation purely as the object’s straight-line inertia.

## 2.3 Forces in uniform circular motion: horizontal circular bends and masses on strings {#phys-m5-ucm-horizontal-bends-strings}

- **Learn to:** Analyse free-body forces acting on cars rounding horizontal bends, conical pendulums, and masses swung on strings.
- **NESA Keywords:** `Analyse`, `Calculate`, `Explain`

Flat circular bends rely solely on static tyre friction for inward acceleration, whereas conical pendulums use the horizontal component of angled string tension.

### Key Concepts

#### Cars on Flat Horizontal Circular Bends
- Vertical Equilibrium: Normal reaction balances weight (\(N = mg\)) on level road surfaces.
- Static Friction Supply: Sideways static friction between tyres and bitumen provides \(F_c = \frac{mv^2}{r}\).
- Maximum Safe Speed: Setting \(\frac{mv^2}{r} = \mu_s mg\) yields \(v_{\max} = \sqrt{\mu_s g r}\), independent of vehicle mass.
- Wet-Road Hazard: Water lowers static friction coefficient \(\mu_s\), forcing slower cornering to prevent tangential skidding.

#### Masses on Strings (Conical Pendulum & Vertical Circles)
- Conical Pendulum Geometry: String angle \(\theta\) from vertical resolves into \(T\cos\theta = mg\) and \(T\sin\theta = \frac{mv^2}{r}\).
- Conical Speed Relation: Dividing horizontal by vertical equilibrium gives \(\tan\theta = \frac{v^2}{rg}\), or \(v = \sqrt{rg\tan\theta}\).
- Vertical Circle Extremes: Tension peaks at the bottom (\(T = \frac{mv^2}{r} + mg\)) and drops to minimum at top (\(T = \frac{mv^2}{r} - mg\)).

### Comparison: Comparing Flat Bends and Conical Pendulums
| System | Vertical Force Balance | Source of Centripetal Force |
| --- | --- | --- |
| Car on Flat Bend | \(N = mg\). | Static friction: \(f_s = \frac{mv^2}{r} \le \mu_s mg\). |
| Conical Pendulum | \(T\cos\theta = mg\). | Horizontal tension: \(T\sin\theta = \frac{mv^2}{r}\). |
| Vertical Loop (Bottom) | \(T - mg = \frac{mv^2}{r}\). | Net upward force: \(T = \frac{mv^2}{r} + mg\) (max tension). |

### Key Examples, Laws & Formulas
- **[Formula] Flat Bend & Conical Pendulum Formulas:**
  $$
  \begin{aligned}
  v_{\max} &= \sqrt{\mu_s g r} \\
  T\cos\theta &= mg \\
  T\sin\theta &= \frac{mv^2}{r} \\
  v &= \sqrt{rg\tan\theta} \qquad (r = L\sin\theta)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Flat Corner Limit & Conical Pendulum:** Find the cornering limit for a car on a flat \(r = 80\text{ m}\) bend (\(\mu_s = 0.65\)), and forces on a conical pendulum (\(m = 0.40\text{ kg}\), \(\theta = 30^\circ\)).
  1. Flat bend maximum speed:
     \(v_{\max} = \sqrt{0.65 \times 9.8 \times 80} = 22.6\text{ m s}^{-1} \quad (81.3\text{ km h}^{-1})\)
  2. Conical pendulum tension:
     \(T = \frac{mg}{\cos 30^\circ} = \frac{0.40 \times 9.8}{0.866} = 4.53\text{ N}\)
  3. Centripetal force:
     \(F_c = T\sin 30^\circ = 2.26\text{ N}\) inward

### Cases & Evidence
- **Hammer Throw & Wet Roundabout Skid Dynamics:** If tyre static friction saturates on an icy bend or a hammer-thrower releases the wire, net radial force drops to zero and the mass continues tangentially.

### Non-Legal & Stakeholder Context
- **[Regulator] Transport for NSW Road Safety Engineering:** Applies \(v_{\max} = \sqrt{\mu_s g r}\) with wet-weather safety margins to post advisory speed signs before sharp bends.

### Key Tension
Because static friction peaks at \(\mu_s mg\) and required centripetal force scales with \(v^2\), doubling cornering speed demands four times the tyre grip.

### NESA Framing (`Analyse`)
Draw only real physical contact and field forces (weight, normal, tension, friction) on free-body diagrams, never add a separate "\(F_c\)" arrow.

## 2.4 Forces in uniform circular motion: objects on banked tracks {#phys-m5-ucm-banked-tracks}

- **Learn to:** Analyse the normal and frictional forces on objects navigating banked tracks and calculate ideal design speed.
- **NESA Keywords:** `Analyse`, `Calculate`, `Explain`

Tilting a curved road inward rotates the normal reaction force so its horizontal component \(N\sin\theta\) supplies centripetal acceleration without needing tyre friction at design speed.

### Key Concepts

#### Frictionless Banked Track Physics
- Tilted Normal Vector: Normal force \(N\) acts perpendicular to the inclined surface, tilting inward at angle \(\theta\).
- Vertical Component: \(N\cos\theta\) balances downward weight \(mg\) so the vehicle neither climbs nor slides down.
- Horizontal Centripetal Supply: \(N\sin\theta\) points strictly horizontally toward the turn’s centre, supplying \(\frac{mv^2}{r}\).
- Design Speed Formula: Dividing \(N\sin\theta\) by \(N\cos\theta\) gives \(v = \sqrt{rg\tan\theta}\), independent of vehicle mass.

#### Role of Friction Off Design Speed
- Above Design Speed (\(v > v_d\)): Tendency to drift up-slope triggers inward-down-slope friction to assist \(N\sin\theta\).
- Below Design Speed (\(v < v_d\)): Tendency to slip inward triggers up-slope friction opposing inward slide.

### Comparison: Force Regimes on a Banked Curve (Angle \(\theta\), Radius \(r\))
| Speed Regime | Static Friction Direction | Driver / Structural Outcome |
| --- | --- | --- |
| \(v = \sqrt{rg\tan\theta}\) | Zero sideways friction needed. | Ideal design speed; normal force alone turns vehicle. |
| \(v > \sqrt{rg\tan\theta}\) | Acts down the incline (inward). | Supplements \(N\sin\theta\) until grip limit; risk of sliding out. |
| \(v < \sqrt{rg\tan\theta}\) | Acts up the incline (outward). | Prevents vehicle sliding down toward inner kerb. |

### Key Examples, Laws & Formulas
- **[Formula] Banked Track Design Speed Equations:**
  $$
  \begin{aligned}
  N\cos\theta &= mg \\
  N\sin\theta &= \frac{mv^2}{r} \\
  v_{\text{design}} &= \sqrt{rg\tan\theta} \\
  N &= \frac{mg}{\cos\theta} > mg
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Velodrome Banking Angle:** Find the frictionless banking angle for a velodrome curve of radius \(r = 25.0\text{ m}\) at \(v = 18.0\text{ m s}^{-1}\).
  1. Rearrange design speed equation: \(\tan\theta = \frac{v^2}{rg}\)
  2. Substitute values: \(\tan\theta = \frac{18.0^2}{25.0 \times 9.8} = \frac{324}{245} = 1.322\)
  3. Solve for angle: \(\theta = \tan^{-1}(1.322) = 52.9^\circ\)

### Cases & Evidence
- **Anna Meares Velodrome & Highway Superelevation:** Steeply banked timber cycling tracks (\(\sim 42^\circ\text{–}50^\circ\)) let riders corner above \(65\text{ km h}^{-1}\) relying primarily on normal force \(N\sin\theta\) rather than narrow tyre friction.

### Non-Legal & Stakeholder Context
- **[Regulator] Austroads Highway Geometric Design Standards:** Cap urban highway banking (superelevation) near \(6\%\text{–}10\%\) so heavy slow trucks do not topple or slide inward.

### Key Tension
Raising the bank angle allows faster safe cornering without relying on wet-weather tyre grip, yet increases slow-vehicle inward slip risk in icy conditions.

### NESA Framing (`Explain`)
Be careful to resolve \(N\) horizontally and vertically (not parallel/perpendicular to the ramp) because circular acceleration is strictly horizontal.

## 2.5 Total energy and work done on an object executing uniform circular motion {#phys-m5-ucm-work-energy}

- **Learn to:** Investigate and explain the relationship between work done, kinetic energy, and total energy during uniform circular motion.
- **NESA Keywords:** `Investigate`, `Explain`, `Analyse`

Because centripetal force always acts perpendicular to instantaneous tangential displacement, zero net work is done on an object in uniform circular motion and its kinetic energy stays constant.

### Key Concepts

#### Zero Work & Constant Energy in UCM
- Work-Displacement Angle: Mechanical work \(W = Fs\cos\theta\) depends on the angle between net force and displacement.
- Perpendicular Centripetal Force: Radial force and tangential velocity meet at \(\theta = 90^\circ\) at every instant, making \(\cos 90^\circ = 0\).
- Work-Energy Theorem: Since net work \(W_{\text{net}} = \Delta K = 0\text{ J}\), speed and kinetic energy \(K = \tfrac{1}{2}mv^2\) remain constant.
- Uniform Horizontal Potential: In level circular motion, height stays fixed so gravitational potential energy is unchanged too.

#### Contrast with Non-Uniform & Elliptical Motion
- Vertical Circle Speed Changes: Gravity acts partly parallel to motion on the sides, doing positive/negative work.
- Elliptical Orbit Work: Non-perpendicular gravity speeds planets up toward perihelion while conserving total mechanical energy.

### Key Examples, Laws & Formulas
- **[Formula] Work & Kinetic Energy in Circular Motion:**
  $$
  \begin{aligned}
  W &= F_\parallel s = F_c s\cos 90^\circ = 0\text{ J} \\
  \Delta K &= W_{\text{net}} = 0\text{ J} \\
  K &= \tfrac{1}{2}mv^2 = \text{constant}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Satellite in Perfectly Circular Orbit:** A \(500\text{ kg}\) satellite orbits Earth at constant radius with \(F_g = 4100\text{ N}\), \(v = 7600\text{ m s}^{-1}\), and circumference \(4.0 \times 10^7\text{ m}\).
  1. Force-displacement angle: \(\vec{F}_g \perp \vec{v}\) at every instant (\(\theta = 90^\circ\))
  2. Work over one orbit: \(W = 4100 \times (4.0 \times 10^7) \times \cos 90^\circ = 0\text{ J}\)
  3. Kinetic energy: Remains constant at \(K = \tfrac{1}{2}(500)(7600)^2 = 1.44 \times 10^{10}\text{ J}\)

### Cases & Evidence
- **Circular Planetary Orbits vs Eccentric Comets:** A circular satellite maintains constant speed and zero gravitational work, whereas Halley’s Comet exchanges potential and kinetic energy as gravity has a tangential component.

### Non-Legal & Stakeholder Context
- **[Stakeholder] Spacecraft Attitude & Orbit Propulsion Engineers:** Exploit zero gravitational work on circular paths so satellites coast indefinitely without propellant once atmospheric drag is negligible.

### Key Tension
Exerting a massive centripetal force, such as Earth pulling the Moon at \(\sim 2 \times 10^{20}\text{ N}\), transfers zero energy per circular orbit because force and motion stay orthogonal.

### NESA Framing (`Explain`)
Connect \(W = Fs\cos 90^\circ = 0\) directly to the Work-Energy Theorem (\(W_{\text{net}} = \Delta K\)) to justify why speed remains unchanged.

## 2.6 Rotation of mechanical systems and applied torque (\(\tau = r_\perp F = rF\sin\theta\)) {#phys-m5-torque-mechanical-systems}

- **Learn to:** Investigate the relationship between applied force, lever arm, angle, and torque in rotating mechanical systems.
- **NESA Keywords:** `Calculate`, `Investigate`, `Explain`

Torque measures the turning effect of a force about a pivot axis, equalling the product of lever-arm radius, applied force, and the sine of the angle between them.

### Key Concepts

#### Torque Mechanics & Vector Geometry
- Turning Effect Definition: \(\tau = r_\perp F = rF\sin\theta\) quantifies rotational tendency around a fulcrum in \(\text{N m}\).
- Lever Arm Distance: Increasing radial distance \(r\) from the pivot multiplies turning effectiveness proportionally.
- Perpendicular Force Efficiency: Pushing at \(\theta = 90^\circ\) maximises \(\sin\theta = 1\), while pushing through the pivot (\(\theta = 0^\circ\)) yields zero.
- Directional Convention: Assign anticlockwise torques positive and clockwise torques negative around the chosen pivot.

#### Rotational Equilibrium & Mechanical Systems
- Static Equilibrium Conditions: A rigid body stays stationary only when both net force (\(\Sigma F = 0\)) and net torque (\(\Sigma\tau = 0\)) vanish.
- Angular Acceleration Link: Unbalanced net torque accelerates rotation proportionally (\(\tau_{\text{net}} = I\alpha\) in rigid mechanics).

### Comparison: Comparing Torque vs Mechanical Work (\(\text{N m}\) vs \(\text{J}\))
| Feature | Torque (\(\tau = rF\sin\theta\)) | Work (\(W = Fs\cos\theta\)) |
| --- | --- | --- |
| Quantity Type | Vector (clockwise / anticlockwise). | Scalar energy transfer. |
| Angle Function | Maximised at \(\theta = 90^\circ\) (\(\sin 90^\circ = 1\)). | Maximised at \(\theta = 0^\circ\) (\(\cos 0^\circ = 1\)). |
| SI Unit Convention | Newton-metre (\(\text{N m}\)): never write Joules. | Joule (\(\text{J} = \text{N m}\)). |

### Key Examples, Laws & Formulas
- **[Formula] Applied Torque & Static Equilibrium Formulas:**
  $$
  \begin{aligned}
  \tau &= r_\perp F = rF\sin\theta \quad (\text{N m}) \\
  \Sigma F_x &= 0, \quad \Sigma F_y = 0 \\
  \Sigma\tau_{\text{ACW}} &= \Sigma\tau_{\text{CW}}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Angled Spanner & Balanced Beam:** A mechanic pulls a \(0.35\text{ m}\) spanner with \(120\text{ N}\) at \(\theta = 60^\circ\) to the handle.
  1. Applied torque: \(\tau = 0.35 \times 120 \times \sin 60^\circ = 36.4\text{ N m}\)
  2. Minimum perpendicular force for equal torque (\(\theta = 90^\circ\)): \(F = \frac{36.37}{0.35} = 104\text{ N}\)

### Cases & Evidence
- **Door Handles, Spanners & Electric Motor Armatures:** Door handles sit at the far edge to maximise \(r\), while DC motors orient coil currents perpendicular to magnetic fields (\(\theta = 90^\circ\)) for peak torque.

### Non-Legal & Stakeholder Context
- **[Stakeholder] Automotive & Mechanical Calibration Standards:** Specify torque-wrench limits in \(\text{N m}\) so wheel nuts and cylinder bolts achieve clamping preload without shearing threads.

### Key Tension
Although torque and work share dimensions of force times distance, applying force at \(90^\circ\) maximises torque while doing zero radial work on a fixed pivot.

### NESA Framing (`Calculate`)
Always express torque in \(\text{N m}\) (never \(\text{J}\)) and specify rotation sense, clockwise or anticlockwise, in final answers.

# 03. Motion in Gravitational Fields {#gravitational-fields}

## 3.1 Newton’s Law of Universal Gravitation (\(F = \frac{GMm}{r^2}\)) {#phys-m5-universal-gravitation-force}

- **Learn to:** Apply Newton’s Law of Universal Gravitation qualitatively and quantitatively to determine gravitational forces between masses.
- **NESA Keywords:** `Calculate`, `Describe`, `Explain`

Every pair of masses in the universe attracts each other with equal and opposite gravitational forces proportional to their mass product and inversely proportional to separation squared.

### Key Concepts

#### Inverse-Square Universal Gravitation
- Universal Force Law: Attractive force equals \(F = \frac{GMm}{r^2}\), with \(G = 6.67 \times 10^{-11}\text{ N m}^2\text{ kg}^{-2}\).
- Centre-to-Centre Distance: Separation \(r\) measures between centres of mass, meaning orbital radius equals \(R_{\text{planet}} + h\).
- Inverse-Square Scaling: Doubling separation quarters gravitational force, while tripling distance cuts force to one-ninth.
- Action-Reaction Symmetry: By Newton’s Third Law, Earth pulls the Moon with the exact same force magnitude the Moon exerts on Earth.

### Key Examples, Laws & Formulas
- **[Formula] Newton’s Law of Universal Gravitation:**
  $$
  \begin{aligned}
  F &= \frac{G M m}{r^2} \\
  G &= 6.67 \times 10^{-11}\text{ N m}^2\text{ kg}^{-2} \\
  r &= R_{\text{body}} + h
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Earth–Satellite Gravitational Force:** A \(1200\text{ kg}\) satellite orbits \(600\text{ km}\) above Earth (\(M_E = 6.0 \times 10^{24}\text{ kg}\), \(R_E = 6.37 \times 10^6\text{ m}\)).
  1. Centre-to-centre separation: \(r = 6.37 \times 10^6 + 0.60 \times 10^6 = 6.97 \times 10^6\text{ m}\)
  2. Universal gravitation force:
     $$
     \begin{aligned}
     F &= \frac{6.67 \times 10^{-11} \times 6.0 \times 10^{24} \times 1200}{(6.97 \times 10^6)^2} \\
     &= 9.89 \times 10^3\text{ N}
     \end{aligned}
     $$

### Cases & Evidence
- **Cavendish Torsion Balance Experiment (1798):** Measured tiny horizontal gravitational twists between lead spheres in a lab to determine \(G\) and effectively weigh Earth for the first time.

### Non-Legal & Stakeholder Context
- **[Research / Reform] CODATA / International Metrology Task Group:** Continues refining \(G\) precision, currently the least precisely measured fundamental physical constant due to gravity’s weakness at lab scales.

### Key Tension
Students frequently substitute surface altitude \(h\) instead of total centre-to-centre distance (\(R + h\)) for \(r\), vastly overestimating gravitational force on satellites.

### NESA Framing (`Explain`)
Emphasise that while mutual forces on Earth and a satellite are equal in magnitude, Earth’s huge mass makes its resulting acceleration negligible.

## 3.2 Gravitational field strength (\(g = \frac{GM}{r^2}\)) at the surface and at altitude {#phys-m5-gravitational-field-strength}

- **Learn to:** Investigate factors affecting gravitational field strength and predict g at any point in a gravitational field, including planetary surfaces.
- **NESA Keywords:** `Predict`, `Calculate`, `Explain`

Gravitational field strength \(g = \frac{GM}{r^2}\) equals the gravitational force per unit mass, pointing radially inward and decaying inversely with distance squared independently of test mass.

### Key Concepts

#### Radial Field Geometry & Determinants of g
- Field Strength Definition: Equating \(F = mg\) and \(F = \frac{GMm}{r^2}\) defines \(g = \frac{F}{m} = \frac{GM}{r^2}\) (in \(\text{m s}^{-2}\) or \(\text{N kg}^{-1}\)).
- Test Mass Independence: Field strength depends strictly on source mass \(M\) and centre distance \(r\), never the falling object’s mass \(m\).
- Radial Vector Lines: Field lines point radially inward toward the mass centre; closer line spacing indicates stronger gravity.
- Altitude Ratio Shortcut: Knowing surface gravity \(g_0\) lets us find \(g_h = g_0 \left(\frac{R}{R + h}\right)^2\) without knowing \(G\) or \(M\).

#### Local Variations on Earth’s Surface
- Equatorial Bulge & Spin: Earth’s larger equatorial radius slightly weakens surface \(g\) compared to the flattened poles.
- Crust Density Anomalies: Dense underground ore bodies locally increase \(g\) slightly, enabling geophysical mineral surveys.

### Comparison: Surface Gravitational Field Strength Across Bodies
| Celestial Body | Mass & Radius Relative to Earth | Surface Field Strength \(g\) |
| --- | --- | --- |
| Earth | \(1.00\,M_E,\; 1.00\,R_E\) (\(6.371 \times 10^6\text{ m}\)). | \(9.81\text{ m s}^{-2}\) (varies \(\sim 9.78\text{–}9.83\) pole-to-equator). |
| Moon | \(0.0123\,M_E,\; 0.273\,R_E\). | \(1.62\text{ m s}^{-2}\) (\(\sim \tfrac{1}{6}\) Earth gravity). |
| Jupiter | \(317.8\,M_E,\; 11.2\,R_E\). | \(24.8\text{ m s}^{-2}\) (\(\sim 2.53\times\) Earth gravity). |

### Key Examples, Laws & Formulas
- **[Formula] Gravitational Field Strength Formulas:**
  $$
  \begin{aligned}
  g &= \frac{F}{m} = \frac{GM}{r^2} \quad (\text{N kg}^{-1}\text{ or m s}^{-2}) \\
  \frac{g_2}{g_1} &= \left(\frac{r_1}{r_2}\right)^2 = \left(\frac{R}{R+h}\right)^2
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Gravity Aboard the International Space Station:** Find gravitational field strength at ISS altitude \(h = 408\text{ km}\) (\(R_E = 6371\text{ km}\), \(g_0 = 9.80\text{ m s}^{-2}\)).
  1. Total orbital radius: \(r = 6371 + 408 = 6779\text{ km}\)
  2. Inverse-square scaling:
     $$
     \begin{aligned}
     g_{\text{ISS}} &= 9.80 \times \left(\frac{6371}{6779}\right)^2 \\
     &= 8.66\text{ m s}^{-2} \quad (\sim 88.3\%\text{ of } g_0)
     \end{aligned}
     $$

### Cases & Evidence
- **GRACE-FO Satellite Gravimetry & Apparent Weightlessness:** Twin satellites map Earth’s subtle crust and ice-mass gravity variations while experiencing continuous free fall around Earth.

### Non-Legal & Stakeholder Context
- **[Research / Reform] Geoscience Australia Gravity Surveys:** Use precision gravimeters to map density variations across mineral basins and monitor sea-level mass redistribution.

### Key Tension
Astronauts aboard the ISS float in apparent weightlessness even though Earth’s gravitational field strength at \(400\text{ km}\) altitude remains \(\sim 89\%\) of surface gravity.

### NESA Framing (`Explain`)
Explain orbital weightlessness as continuous free fall where astronaut and spacecraft share identical inward acceleration \(g\), reducing normal reaction to zero, not "zero gravity".

## 3.3 Orbital motion: gravitational force, centripetal force, orbital velocity, and orbital period {#phys-m5-orbital-velocity-period}

- **Learn to:** Investigate orbital motion of planets and satellites by equating gravitational force to centripetal force.
- **NESA Keywords:** `Derive`, `Calculate`, `Analyse`

In circular orbit, universal gravity provides the exact centripetal force needed, fixing orbital speed \(v = \sqrt{\frac{GM}{r}}\) and period \(T = 2\pi\sqrt{\frac{r^3}{GM}}\) solely by central mass and radius.

### Key Concepts

#### Dynamics of Circular Orbits
- Gravity as Centripetal Force: Setting \(\frac{GMm}{r^2} = \frac{mv^2}{r}\) cancels satellite mass \(m\) on both sides.
- Orbital Speed Equation: Simplifies to \(v = \sqrt{\frac{GM}{r}}\), showing higher orbits require slower tangential speeds.
- Orbital Period Derivation: Substituting \(v = \frac{2\pi r}{T}\) gives \(T = 2\pi\sqrt{\frac{r^3}{GM}}\), scaling with \(r^{3/2}\).
- Central Mass Measurement: Measuring any moon’s radius \(r\) and period \(T\) lets astronomers weigh the host planet \(M\).

### Key Examples, Laws & Formulas
- **[Formula] Circular Orbital Velocity & Period Formulas:**
  $$
  \begin{aligned}
  v_{\text{orb}} &= \sqrt{\frac{GM}{r}} = \frac{2\pi r}{T} \\
  T &= 2\pi\sqrt{\frac{r^3}{GM}} \\
  a_c &= g = \frac{GM}{r^2}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Weighing Jupiter Using Io’s Orbit:** Jupiter’s moon Io orbits at \(r = 4.22 \times 10^8\text{ m}\) with period \(T = 1.528 \times 10^5\text{ s}\) (\(1.77\text{ days}\)).
  1. Orbital speed: \(v = \frac{2\pi(4.22 \times 10^8)}{1.528 \times 10^5} = 1.74 \times 10^4\text{ m s}^{-1}\)
  2. Jupiter mass from Kepler/Newton relation:
     $$
     \begin{aligned}
     M &= \frac{4\pi^2 r^3}{G T^2} \\
     &= \frac{4\pi^2 (4.22 \times 10^8)^3}{(6.67 \times 10^{-11})(1.528 \times 10^5)^2} \\
     &= 1.90 \times 10^{27}\text{ kg}
     \end{aligned}
     $$

### Cases & Evidence
- **Galilean Moons Weighing Jupiter & Exoplanet Transits:** Tracking orbital radius and period of moons or exoplanets directly reveals central body mass \(M\) without ever visiting the object.

### Non-Legal & Stakeholder Context
- **[IGO / Body] International Astronomical Union (IAU):** Standardises astrometric orbital parameters used worldwide to compute planetary masses and asteroid trajectories.

### Key Tension
Contrary to everyday intuition, moving a satellite to a higher orbit slows its orbital speed down because gravity weakens faster than orbital radius grows.

### NESA Framing (`Derive`)
Always begin orbital derivations by explicitly writing \(F_g = F_c \implies \frac{GMm}{r^2} = \frac{mv^2}{r}\) before cancelling \(m\).

## 3.4 Low Earth Orbits (LEO) vs Geostationary Orbits (GEO): properties and uses {#phys-m5-leo-geostationary-orbits}

- **Learn to:** Predict quantitatively the properties of near-Earth and geostationary satellites and relate orbital characteristics to their practical applications.
- **NESA Keywords:** `Predict`, `Compare`, `Explain`

Low Earth orbits deliver high-resolution imaging and low-latency communications despite atmospheric drag, while equatorial geostationary orbits stay fixed over one longitude for continuous broadcast and weather coverage.

### Key Concepts

#### Low Earth Orbit (LEO) Characteristics & Uses
- Altitude & Period Band: Spans \(\sim 160\text{–}2000\text{ km}\) altitude with rapid \(\sim 88\text{–}125\text{ min}\) periods and speeds near \(7.8\text{ km s}^{-1}\).
- Imaging & Latency Advantage: Proximity gives crisp optical/radar resolution and minimal signal time delay.
- Orbital Decay Drag: Residual upper atmosphere exerts friction, slowly draining mechanical energy and lowering altitude.

#### Geostationary Orbit (GEO) Requirements & Uses
- Sidereal Period Match: Must orbit in exactly \(23\text{ h } 56\text{ min } 4\text{ s}\) (\(86,164\text{ s}\)) to match Earth’s true rotation.
- Equatorial & Prograde Plane: Must sit directly above the equator moving west-to-east so ground dishes never track.
- Fixed Orbital Radius: Setting \(T = 86,164\text{ s}\) fixes \(r \approx 4.22 \times 10^7\text{ m}\) (altitude \(h \approx 35,786\text{ km}\), speed \(\approx 3.07\text{ km s}^{-1}\)).
- Coverage & Latency Limits: Three satellites cover most populated latitudes, yet high altitude weakens signals and adds \(\sim 0.24\text{ s}\) latency.

### Comparison: Comparing Low Earth Orbit (LEO) and Geostationary Orbit (GEO)
| Property | Low Earth Orbit (LEO) | Geostationary Orbit (GEO) |
| --- | --- | --- |
| Altitude & Speed | \(\sim 160\text{–}2000\text{ km}\); \(\sim 7.5\text{–}7.8\text{ km s}^{-1}\). | \(\sim 35,786\text{ km}\); \(\sim 3.07\text{ km s}^{-1}\). |
| Orbital Period | \(\sim 88\text{–}125\text{ minutes}\) (12–16 orbits/day). | \(23\text{ h } 56\text{ min}\) (\(86,164\text{ s}\): stationary in sky). |
| Plane & Drag | Polar/inclined; suffers orbital decay. | Equatorial only; virtually zero atmospheric drag. |
| Primary Uses | ISS, Earth observation, Starlink. | Foxtel/NBN Sky Muster comms, Himawari weather. |

### Key Examples, Laws & Formulas
- **[Formula] Geostationary Radius Calculation:**
  $$
  \begin{aligned}
  r_{\text{GEO}} &= \sqrt[3]{\frac{GM_E T^2}{4\pi^2}} \approx 4.22 \times 10^7\text{ m} \quad (T = 86,164\text{ s}) \\
  h_{\text{GEO}} &= r_{\text{GEO}} - R_E \approx 35,800\text{ km} \\
  v_{\text{GEO}} &= \frac{2\pi r_{\text{GEO}}}{T} \approx 3.07\text{ km s}^{-1}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Verifying Geostationary Altitude:** Using \(M_E = 6.0 \times 10^{24}\text{ kg}\), \(R_E = 6.37 \times 10^6\text{ m}\), and \(T = 86,164\text{ s}\):
  1. Compute orbital radius:
     $$
     \begin{aligned}
     r &= \sqrt[3]{\frac{6.67 \times 10^{-11} \times 6.0 \times 10^{24} \times 86164^2}{4\pi^2}} \\
     &= 4.222 \times 10^7\text{ m}
     \end{aligned}
     $$
  2. Subtract Earth’s radius for altitude:
     $$
     \begin{aligned}
     h &= 4.222 \times 10^7 - 6.37 \times 10^6 \\
     &= 3.59 \times 10^7\text{ m} \quad (35,850\text{ km};\; 35,786\text{ km using } M_E = 5.972 \times 10^{24}\text{ kg})
     \end{aligned}
     $$

### Cases & Evidence
- **Himawari-9 Weather & Starlink LEO Constellations:** Japan/Australia’s Himawari-9 stays parked at \(140.7^\circ\text{ E}\) GEO for continuous cyclone tracking, whereas Starlink deploys thousands of LEO satellites for low-latency internet.

### Non-Legal & Stakeholder Context
- **[IGO / Body] International Telecommunication Union (ITU):** Allocates scarce orbital slots along the equatorial GEO belt to prevent radio interference and space collisions.

### Key Tension
LEO satellites achieve sharp imaging and low ping yet streak across the sky in minutes and decay without reboosts, whereas GEO satellites stay fixed overhead yet suffer weak signals and high launch cost.

### NESA Framing (`Compare`)
Distinguish geostationary (strictly equatorial and stationary over one spot) from geosynchronous (\(24\text{ h}\) period at any inclination, tracing a figure-eight in the sky).

## 3.5 Kepler’s Laws of Planetary Motion: circular and non-circular orbits (\(\frac{r^3}{T^2} = \frac{GM}{4\pi^2}\)) {#phys-m5-keplers-laws}

- **Learn to:** Investigate how Kepler’s three laws relate to gravitational forces, angular momentum, and total energy in circular and elliptical orbits.
- **NESA Keywords:** `Investigate`, `Analyse`, `Calculate`

Kepler’s three laws describe elliptical orbital paths, equal area sweeping driven by angular momentum conservation, and the universal \(\frac{r^3}{T^2} = \frac{GM}{4\pi^2}\) ratio governing every body around a common mass.

### Key Concepts

#### Kepler’s Three Empirical & Newtonian Laws
- First Law (Ellipses): Every planet orbits along an ellipse with the Sun positioned at one focus.
- Second Law (Equal Areas): A radius vector sweeps equal areas in equal times because central gravity exerts zero torque.
- Perihelion vs Aphelion Speed: Closer approach converts potential energy into kinetic energy, making planets fastest at perihelion.
- Third Law (Harmonic Ratio): Every satellite orbiting central mass \(M\) obeys \(\frac{r^3}{T^2} = \frac{GM}{4\pi^2}\) identically.

### Comparison: Perihelion vs Aphelion in an Elliptical Orbit
| Property | Perihelion (Closest Approach) | Aphelion (Furthest Point) |
| --- | --- | --- |
| Gravitational Force | Maximum (smallest \(r\) in \(\frac{GMm}{r^2}\)). | Minimum (largest \(r\) in \(\frac{GMm}{r^2}\)). |
| Orbital Speed & Kinetic Energy | Maximum speed & \(K\); zero radial torque. | Minimum speed & \(K\). |
| Gravitational Potential Energy | Most negative (lowest \(U\)). | Least negative (highest \(U\)). |
| Total Mechanical Energy | Constant \(E = K + U\) throughout orbit. | Identical constant \(E = K + U\). |

### Key Examples, Laws & Formulas
- **[Formula] Kepler’s Third Law (Newtonian Form):**
  $$
  \begin{aligned}
  \frac{r^3}{T^2} &= \frac{GM}{4\pi^2} \\
  \frac{r_1^3}{T_1^2} &= \frac{r_2^3}{T_2^2} \qquad (\text{same central mass } M)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Comparing Mars and Earth Using Kepler’s 3rd Law:** Earth orbits the Sun at \(r_1 = 1.00\text{ AU}\) with \(T_1 = 1.00\text{ yr}\); Mars has semi-major axis \(r_2 = 1.524\text{ AU}\).
  1. Equate orbital ratios: \(\frac{r_2^3}{T_{\text{Mars}}^2} = \frac{1.00^3}{1.00^2} = 1\)
  2. Solve for Mars period:
     $$
     \begin{aligned}
     T_{\text{Mars}} &= \sqrt{1.524^3} \\
     &= \sqrt{3.540} \\
     &= 1.88\text{ Earth years}
     \end{aligned}
     $$

### Cases & Evidence
- **Halley’s Comet & Mars’s Elliptical Orbit:** Gravity pulls obliquely along Halley’s elongated ellipse, accelerating it dramatically toward perihelion while conserving angular momentum \(L = mvr\sin\theta\) and total energy.

### Non-Legal & Stakeholder Context
- **[Research / Reform] ESA Gaia & NASA Exoplanet Archive Teams:** Apply Kepler’s Third Law across thousands of multi-planet systems to determine host star and exoplanet densities.

### Key Tension
Students often misread Kepler’s Third Law as matching across different solar systems, forgetting that \(\frac{r^3}{T^2} = \frac{GM}{4\pi^2}\) changes whenever the central host mass \(M\) changes.

### NESA Framing (`Analyse`)
Connect Kepler’s Second Law explicitly to zero gravitational torque (\(\tau = rF\sin 180^\circ = 0 \implies\) angular momentum \(L\) conserved) and energy conservation (\(\Delta K = -\Delta U\)).

## 3.6 Gravitational potential energy in radial fields (\(U = -\frac{GMm}{r}\)) {#phys-m5-gravitational-potential-energy}

- **Learn to:** Derive and apply radial gravitational potential energy U = -GMm/r and explain why it is negative for bound systems.
- **NESA Keywords:** `Explain`, `Calculate`, `Compare`

Setting zero gravitational potential energy at infinite separation makes all bound radial potential energies negative, increasing toward zero as work lifts a mass away from the planet.

### Key Concepts

#### Radial Potential Energy & Infinity Reference
- Zero Reference Point: Potential energy is defined as \(U = 0\text{ J}\) at \(r \to \infty\) where gravitational attraction vanishes.
- Why U Is Negative: Since external work must pull a mass outward to reach \(U = 0\) at infinity, bound values at finite \(r\) satisfy \(U < 0\).
- Radial Potential Formula: Integrating inward force from infinity gives \(U = -\frac{GMm}{r}\).
- Energy Change on Lifting: Raising radius from \(r_i\) to \(r_f\) increases potential energy by \(\Delta U = GMm\left(\frac{1}{r_i} - \frac{1}{r_f}\right) > 0\).

#### Comparison with Local Formula \(\Delta U = mg\Delta h\)
- Uniform Field Approximation: \(\Delta U = mg\Delta h\) remains accurate only when \(\Delta h \ll R\) so \(g\) stays effectively constant.
- Spacecraft Failure of mgΔh: Over planetary altitudes, weakening gravity means \(mg\Delta h\) vastly overestimates true work required.

### Comparison: Local \(\Delta U = mg\Delta h\) vs Radial \(U = -\frac{GMm}{r}\)
| Criterion | Uniform Model (\(\Delta U = mg\Delta h\)) | Universal Radial Model (\(U = -\frac{GMm}{r}\)) |
| --- | --- | --- |
| Zero Reference | Arbitrary local floor (\(h = 0\)). | Fixed universal zero at \(r = \infty\). |
| Gravity Assumption | Constant \(g = 9.8\text{ m s}^{-2}\). | Inverse-square \(g = \frac{GM}{r^2}\) varying with distance. |
| Validity Domain | Near surface where \(h \ll R_{\text{planet}}\). | All distances \(r \ge R_{\text{planet}}\) out to infinity. |

### Key Examples, Laws & Formulas
- **[Formula] Radial Gravitational Potential Energy:**
  $$
  \begin{aligned}
  U &= -\frac{GMm}{r} \\
  W &= \Delta U = U_f - U_i = GMm\left(\frac{1}{r_i} - \frac{1}{r_f}\right)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Lifting a Satellite Payload:** Find the work required to lift \(m = 500\text{ kg}\) from Earth’s surface (\(r_i = 6.37 \times 10^6\text{ m}\)) to \(r_f = 1.274 \times 10^7\text{ m}\) (\(2R_E\)).
  1. Initial potential energy: \(U_i = -\frac{GMm}{r_i} = -3.14 \times 10^{10}\text{ J}\)
  2. Final potential energy: \(U_f = -\frac{GMm}{2R_E} = -1.57 \times 10^{10}\text{ J}\)
  3. Work added: \(\Delta U = U_f - U_i = (-1.57 \times 10^{10}) - (-3.14 \times 10^{10}) = +1.57 \times 10^{10}\text{ J}\)

### Cases & Evidence
- **Rocket Staging & Gravity Well Diagrams:** Planetary gravity acts like an inverted potential funnel; climbing halfway out in radius (\(R_E\) to \(2R_E\)) already climbs half the total energy needed to reach infinity.

### Non-Legal & Stakeholder Context
- **[Stakeholder] Aerospace Mission Launch Analysts:** Budget propellant \(\Delta v\) budgets against true radial \(\Delta U\) curves rather than constant-\(g\) approximations.

### Key Tension
A larger altitude gives a less negative number (for example moving from \(-60\text{ MJ}\) to \(-20\text{ MJ}\) means \(\Delta U = +40\text{ MJ}\)), which often confuses students unfamiliar with negative potential wells.

### NESA Framing (`Explain`)
Explain negative \(U\) in two crisp steps: \(U = 0\) is chosen at infinity where \(F_g = 0\), and positive work must be added to escape outward, so bound states below infinity sit below zero.

## 3.7 Escape velocity: derivation and applications (\(v_{\text{esc}} = \sqrt{\frac{2GM}{r}}\)) {#phys-m5-escape-velocity}

- **Learn to:** Quantitatively derive escape velocity using conservation of mechanical energy and apply it across celestial bodies.
- **NESA Keywords:** `Derive`, `Calculate`, `Explain`

Escape velocity is the minimum unpowered launch speed required at radius \(r\) so initial kinetic energy cancels negative gravitational potential energy, allowing an object to coast to infinity.

### Key Concepts

#### Energy Conservation Derivation & Properties
- Minimum Escape Condition: At \(r \to \infty\), both \(U_f = 0\) and minimum residual speed \(v_f = 0\), making total energy zero.
- Conservation Equation: Equating \(\tfrac{1}{2}m v_{\text{esc}}^2 - \frac{GMm}{r} = 0\) directly yields \(v_{\text{esc}} = \sqrt{\frac{2GM}{r}}\).
- Mass & Direction Independence: Projectile mass \(m\) cancels completely, and launch angle (avoiding ground) does not change \(v_{\text{esc}}\).
- Orbital Speed Ratio: Escape speed from radius \(r\) is always \(\sqrt{2}\) (\(\approx 1.414\)) times circular orbital speed at \(r\).

#### Atmospheric & Launch Realities
- Planetary Atmosphere Retention: Light gases like hydrogen exceed the Moon’s low escape speed (\(2.37\text{ km s}^{-1}\)) and leak into space.
- Powered Rockets Exception: Rockets do not need instant \(v_{\text{esc}}\) at liftoff because engines continuously add thrust work.

### Comparison: Comparing Escape Velocity and Orbital Velocity at Radius \(r\)
| Property | Circular Orbital Velocity | Escape Velocity |
| --- | --- | --- |
| Formula | \(v_{\text{orb}} = \sqrt{\frac{GM}{r}}\). | \(v_{\text{esc}} = \sqrt{\frac{2GM}{r}} = \sqrt{2}\,v_{\text{orb}}\). |
| Total Mechanical Energy | \(E = -\frac{GMm}{2r} < 0\) (bound). | \(E = 0\text{ J}\) (just unbound, reaches \(\infty\)). |
| Earth Surface Value | \(\sim 7.9\text{ km s}^{-1}\) (ignoring air drag). | \(\sim 11.2\text{ km s}^{-1}\) (ignoring air drag). |

### Key Examples, Laws & Formulas
- **[Formula] Escape Velocity Derivation & Ratio:**
  $$
  \begin{aligned}
  K_i + U_i &= 0 \\
  \tfrac{1}{2}mv_{\text{esc}}^2 - \frac{GMm}{r} &= 0 \\
  v_{\text{esc}} &= \sqrt{\frac{2GM}{r}} = \sqrt{2gr} = \sqrt{2}\,v_{\text{orb}}
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Earth & Moon Escape Speeds:** Calculate escape velocity for Earth (\(M = 6.0\times 10^{24}\text{ kg}\), \(R = 6.37\times 10^6\text{ m}\)) and the Moon (\(M = 7.35\times 10^{22}\text{ kg}\), \(R = 1.74\times 10^6\text{ m}\)).
  1. Earth escape speed:
     $$
     \begin{aligned}
     v_{\text{esc, Earth}} &= \sqrt{\frac{2 \times 6.67 \times 10^{-11} \times 6.0 \times 10^{24}}{6.37 \times 10^6}} \\
     &= 1.12 \times 10^4\text{ m s}^{-1} \quad (11.2\text{ km s}^{-1})
     \end{aligned}
     $$
  2. Moon escape speed:
     $$
     \begin{aligned}
     v_{\text{esc, Moon}} &= \sqrt{\frac{2 \times 6.67 \times 10^{-11} \times 7.35 \times 10^{22}}{1.74 \times 10^6}} \\
     &= 2.37 \times 10^3\text{ m s}^{-1} \quad (2.37\text{ km s}^{-1})
     \end{aligned}
     $$

### Cases & Evidence
- **Apollo 11 Lunar Module Liftoff vs Saturn V:** Because lunar escape speed is only \(2.37\text{ km s}^{-1}\) without air drag, the tiny Apollo ascent engine could lift astronauts directly back to lunar orbit.

### Non-Legal & Stakeholder Context
- **[Research / Reform] Planetary Atmospheres Researchers:** Compare thermal root-mean-square molecular speeds against planetary escape speeds to explain why Earth retains \(\text{N}_2\)/\(\text{O}_2\) while losing \(\text{H}_2\)/\(\text{He}\).

### Key Tension
A projectile fired straight up at \(11.2\text{ km s}^{-1}\) from Earth’s surface would vaporise or stall in dense atmosphere, real spacecraft escape gradually using sustained staged thrust.

### NESA Framing (`Derive`)
Explicitly state \(K_f = 0\) and \(U_f = 0\) at \(r \to \infty\) as boundary conditions when deriving \(v_{\text{esc}} = \sqrt{\frac{2GM}{r}}\).

## 3.8 Total orbital energy (\(E = -\frac{GMm}{2r}\)) and energy changes during orbital transfers {#phys-m5-orbital-energy-transfers}

- **Learn to:** Derive total energy of a satellite in circular orbit and analyse work, kinetic, and potential energy changes when moving between orbits.
- **NESA Keywords:** `Derive`, `Analyse`, `Calculate`

Total mechanical energy of a circular orbit equals \(E = -\frac{GMm}{2r}\), so climbing to a higher orbit increases total energy by \(\Delta E\) while paradoxically reducing kinetic energy.

### Key Concepts

#### Total Energy of a Bound Circular Orbit
- Orbital Kinetic Energy: Substituting \(v^2 = \frac{GM}{r}\) into \(\tfrac{1}{2}mv^2\) gives \(K = +\frac{GMm}{2r}\).
- Total Mechanical Energy: Adding \(K = +\frac{GMm}{2r}\) and \(U = -\frac{GMm}{r}\) yields \(E = -\frac{GMm}{2r}\).
- Virial Energy Ratios: In circular orbits, total energy always satisfies \(E = -K = \tfrac{1}{2}U\) (\(< 0\) for bound systems).
- Escape From Orbit: Supplying \(+\frac{GMm}{2r}\) of thruster work raises total energy from \(-\frac{GMm}{2r}\) to \(0\text{ J}\).

#### Moving Between Orbits & Atmospheric Drag Paradox
- Raising Orbit (\(r_1 \to r_2\)): Requires positive thruster work \(W = \Delta E = GMm\left(\frac{1}{2r_1} - \frac{1}{2r_2}\right) > 0\).
- Higher Orbit Energy Shift: Potential energy climbs twice as much as kinetic energy falls, yielding net positive \(\Delta E\).
- Orbital Decay Paradox: Drag removes total energy (\(E\) becomes more negative), dropping altitude and speeding up the satellite.

### Comparison: Energy Shifts When Transferring to a Higher Circular Orbit (\(r_2 > r_1\))
| Energy Quantity | Formula | Change When Moving Higher (\(r_2 > r_1\)) |
| --- | --- | --- |
| Kinetic Energy (\(K\)) | \(+\frac{GMm}{2r}\) | Decreases (\(\Delta K < 0\); satellite orbits slower). |
| Potential Energy (\(U\)) | \(-\frac{GMm}{r}\) | Increases significantly (\(\Delta U = -2\Delta K > 0\)). |
| Total Energy (\(E = K + U\)) | \(-\frac{GMm}{2r}\) | Increases (\(W_{\text{thrusters}} = \Delta E = +\tfrac{1}{2}\Delta U > 0\)). |

### Key Examples, Laws & Formulas
- **[Formula] Circular Orbital Energy & Transfer Work Formulas:**
  $$
  \begin{aligned}
  K &= \frac{GMm}{2r} \\
  U &= -\frac{GMm}{r} \\
  E &= -\frac{GMm}{2r} = -K = \tfrac{1}{2}U \\
  W &= \Delta E = GMm\left(\frac{1}{2r_1} - \frac{1}{2r_2}\right)
  \end{aligned}
  $$
- **[Worked Example] Worked Example: Raising a 400 kg Satellite Orbit:** Shift \(m = 400\text{ kg}\) from \(r_1 = 7.0\times 10^6\text{ m}\) to \(r_2 = 1.4\times 10^7\text{ m}\) around Earth (\(GM_E = 4.00\times 10^{14}\)).
  1. Initial total energy: \(E_1 = -\frac{4.00\times 10^{14} \times 400}{2(7.0\times 10^6)} = -1.14 \times 10^{10}\text{ J}\)
  2. Final total energy: \(E_2 = -\frac{4.00\times 10^{14} \times 400}{2(1.4\times 10^7)} = -5.71 \times 10^9\text{ J}\)
  3. Thruster work required: \(W = \Delta E = E_2 - E_1 = +5.71 \times 10^9\text{ J}\)
  4. Energy trade-off: Kinetic energy \(K\) falls by \(5.71 \times 10^9\text{ J}\) while potential energy \(U\) rises by \(1.14 \times 10^{10}\text{ J}\)

### Cases & Evidence
- **ISS Periodic Reboost Burns & Hohmann Transfers:** Progress and Cygnus spacecraft fire prograde thrusters periodically to inject positive \(\Delta E\) and counteract upper-atmosphere orbital decay.

### Non-Legal & Stakeholder Context
- **[IGO / Body] NASA & Australian Space Agency Mission Control:** Execute two-impulse Hohmann transfer burns at perigee and apogee to move satellites between LEO and GEO with minimal propellant.

### Key Tension
Atmospheric drag does negative work and lowers a satellite’s total energy, yet gravitational conversion speeds the satellite up as it spirals down into lower, faster orbits.

### NESA Framing (`Analyse`)
A Band 6 orbital decay explanation tracks all three curves, \(E\) drops via drag heat, \(r\) falls, \(U\) becomes more negative by \(2|\Delta E|\), and \(K\) rises by \(|\Delta E|\).
