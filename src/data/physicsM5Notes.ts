import {
  SyllabusDotPoint,
  SyllabusGroupMeta,
  SyllabusOverview,
} from '../types/syllabus';

export const PHYSICS_M5_OVERVIEW: SyllabusOverview = {
  coursePart: 'HSC Module 5: Advanced Mechanics',
  weighting: '25% of Year 12 Physics course (30 indicative hours)',
  principalFocus:
    'Students develop an understanding of how motion in two dimensions, circular motion, and gravitational fields govern trajectories, orbits, and planetary systems using Newton’s laws and energy conservation.',
  themesAndChallenges: [
    'Resolve two-dimensional projectile motion into independent horizontal and vertical components',
    'Derive and apply trajectory equations and validate them through first-hand practical investigations',
    'Analyse forces, acceleration, work, energy, and torque in uniform circular and rotational systems',
    'Apply Newton’s Law of Universal Gravitation and field strength across planetary surfaces and altitudes',
    'Explain orbital motion, Kepler’s Laws, escape velocity, and orbital energy transfers',
  ],
};

export const PHYSICS_M5_GROUPS: SyllabusGroupMeta[] = [
  { id: 'projectile-motion', index: '01', title: 'Projectile Motion' },
  { id: 'circular-motion', index: '02', title: 'Circular Motion' },
  { id: 'gravitational-fields', index: '03', title: 'Motion in Gravitational Fields' },
];

export const PHYSICS_M5_DOT_POINTS: SyllabusDotPoint[] = [
  // =========================================================================
  // 1. PROJECTILE MOTION
  // =========================================================================
  {
    id: 'phys-m5-projectile-components',
    code: '1.1',
    groupId: 'projectile-motion',
    groupTitle: '1. Projectile Motion',
    syllabusTitle:
      'Resolving projectile motion into horizontal and vertical components (idealised assumptions)',
    learnTo:
      'Analyse the motion of projectiles by resolving the motion into independent horizontal and vertical components under constant gravity and zero air resistance.',
    nesaKeywords: ['Analyse', 'Describe', 'Explain'],
    summary:
      'Idealised projectile motion combines constant horizontal velocity with uniform downward gravitational acceleration, forming a symmetrical parabolic path when air drag is neglected.',
    keyConcepts: [
      {
        heading: 'Core Modelling Assumptions & Vector Independence',
        points: [
          'Vector Independence: Horizontal and vertical motions share only scalar time \\(t\\) and do not alter each other.',
          'Constant Vertical Acceleration: Gravity acts purely downward at \\(g = 9.8\\text{ m s}^{-2}\\) near Earth’s surface.',
          'Zero Air Resistance: Drag is neglected, keeping net horizontal force zero so horizontal speed remains constant.',
          'Parabolic Trajectory: Combining constant \\(x\\)-motion with quadratic \\(y\\)-motion traces a downward-opening parabola.',
        ],
      },
      {
        heading: 'Resolving Initial & Instantaneous Velocity',
        points: [
          'Horizontal Velocity Component: Equals \\(u_x = u\\cos\\theta\\) throughout flight because \\(a_x = 0\\text{ m s}^{-2}\\).',
          'Vertical Velocity Component: Starts at \\(u_y = u\\sin\\theta\\) and decreases linearly by \\(9.8\\text{ m s}^{-1}\\) each second.',
          'Velocity at the Apex: Vertical speed reaches zero instantaneously while horizontal speed stays \\(u\\cos\\theta\\).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Horizontal vs Vertical Components of Ideal Projectile Motion',
      columns: ['Quantity', 'Horizontal (\\(x\\)-axis)', 'Vertical (\\(y\\)-axis, up positive)'],
      rows: [
        ['Net Force', '\\(0\\text{ N}\\) (air resistance neglected).', '\\(F_y = -mg\\) downward throughout flight.'],
        ['Acceleration', '\\(a_x = 0\\text{ m s}^{-2}\\) (constant velocity).', '\\(a_y = -g = -9.8\\text{ m s}^{-2}\\) (constant).'],
        ['Initial Velocity', '\\(u_x = u\\cos\\theta\\).', '\\(u_y = u\\sin\\theta\\).'],
        ['Velocity at Time \\(t\\)', '\\(v_x = u_x\\) (unchanged).', '\\(v_y = u_y - gt\\) (zero at peak).'],
        ['Displacement', '\\(s_x = u_x t\\).', '\\(s_y = u_y t - \\tfrac{1}{2}gt^2\\).'],
      ],
    },
    tensionAnalysis:
      'Assuming zero air resistance and uniform \\(g\\) simplifies equations to exact parabolas, yet overpredicts range for light, fast, or high-altitude projectiles.',
    legislationAndInstruments: [
      {
        name: 'Component Resolution & Rectilinear Equations',
        jurisdiction: 'Formula',
        detail:
          '\\(u_x = u\\cos\\theta,\\; u_y = u\\sin\\theta,\\; s_x = u_x t,\\; v_y = u_y + a_y t,\\; s_y = u_y t + \\tfrac{1}{2}a_y t^2,\\; v_y^2 = u_y^2 + 2a_y s_y\\) (with \\(a_y = -9.8\\text{ m s}^{-2}\\))',
      },
      {
        name: 'Worked Example — Resolving Initial Launch Velocity',
        jurisdiction: 'Worked Example',
        detail:
          'Ball launched at \\(u = 20.0\\text{ m s}^{-1}\\) at \\(\\theta = 30^\\circ\\) above horizontal: \\(u_x = 20.0\\cos 30^\\circ = 17.3\\text{ m s}^{-1}\\) (constant); \\(u_y = 20.0\\sin 30^\\circ = 10.0\\text{ m s}^{-1}\\) upward. At the apex, \\(v_y = 0\\) while speed is \\(17.3\\text{ m s}^{-1}\\).',
      },
    ],
    cases: [
      {
        citation: 'Galileo’s Drop-and-Launch Demonstration',
        principle:
          'A ball dropped vertically and an identical ball fired horizontally from the same height hit level ground simultaneously because vertical acceleration is identical.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Ballistics & Sports Biomechanics Analysts',
        type: 'Research / Reform',
        impact:
          'Use high-speed motion capture to separate ideal parabolic gravity predictions from aerodynamic drag and lift.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'Always treat horizontal and vertical motion as separate one-dimensional problems linked strictly by the scalar variable time \\(t\\).',
    },
    examPractice: {
      directive: 'Explain',
      question:
        'A cannonball is fired at \\(35^\\circ\\) above flat ground. Explain why its acceleration remains non-zero and constant at the highest point of its trajectory. (3 marks)',
      marks: 3,
      scaffold: [
        'Identify that at the apex \\(v_y = 0\\text{ m s}^{-1}\\), yet horizontal velocity \\(v_x = u\\cos 35^\\circ\\) remains non-zero.',
        'State that gravitational force \\(F = mg\\) acts continuously downward throughout the entire flight.',
        'Conclude via Newton’s Second Law (\\(a = F/m\\)) that acceleration stays \\(9.8\\text{ m s}^{-2}\\) downward at every instant, including the peak.',
      ],
    },
  },
  {
    id: 'phys-m5-projectile-deriving-symmetrical',
    code: '1.2',
    groupId: 'projectile-motion',
    groupTitle: '1. Projectile Motion',
    syllabusTitle:
      'Deriving projectile relationships — time of flight, maximum height, and horizontal range (level ground)',
    learnTo:
      'Quantitatively derive relationships connecting initial velocity, launch angle, maximum height, time of flight, and horizontal range.',
    nesaKeywords: ['Derive', 'Calculate', 'Analyse'],
    summary:
      'Setting vertical velocity or displacement conditions to zero yields closed-form equations linking launch speed and angle to apex height, flight duration, and level range.',
    keyConcepts: [
      {
        heading: 'Analytical Derivations on Level Ground (\\(\\Delta y = 0\\))',
        points: [
          'Time to Maximum Height: Setting \\(v_y = 0\\) in \\(v_y = u_y - gt\\) gives \\(t_{\\text{peak}} = \\frac{u\\sin\\theta}{g}\\).',
          'Symmetrical Flight Duration: On level ground, ascent equals descent so total time is \\(T = \\frac{2u\\sin\\theta}{g}\\).',
          'Maximum Height Formula: Substituting \\(v_y = 0\\) into \\(v_y^2 = u_y^2 - 2gs_y\\) yields \\(H = \\frac{u^2\\sin^2\\theta}{2g}\\).',
          'Horizontal Range Equation: Combining \\(s_x = (u\\cos\\theta)T\\) with \\(2\\sin\\theta\\cos\\theta = \\sin 2\\theta\\) gives \\(R = \\frac{u^2\\sin 2\\theta}{g}\\).',
        ],
      },
      {
        heading: 'Angle Optimisation & Complementary Pairs',
        points: [
          'Optimal Level Launch Angle: Maximising \\(\\sin 2\\theta\\) occurs at \\(2\\theta = 90^\\circ\\), giving greatest range at \\(\\theta = 45^\\circ\\).',
          'Complementary Angle Symmetry: Angles \\(\\theta\\) and \\((90^\\circ - \\theta)\\) yield identical range since \\(\\sin 2\\theta = \\sin(180^\\circ - 2\\theta)\\).',
          'Higher Trajectory Trade-Off: Among complementary pairs, the steeper angle stays airborne longer and climbs higher.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparing Launch Angles at Equal Launch Speed (Level Ground)',
      columns: ['Launch Angle', 'Time of Flight & Height', 'Horizontal Range'],
      rows: [
        ['\\(\\theta = 30^\\circ\\)', 'Shorter flight time; lower apex.', '\\(R = \\frac{u^2\\sin 60^\\circ}{g} = 0.866\\frac{u^2}{g}\\).'],
        ['\\(\\theta = 45^\\circ\\)', 'Balanced vertical and horizontal components.', 'Maximum range: \\(R_{\\max} = \\frac{u^2}{g}\\).'],
        ['\\(\\theta = 60^\\circ\\)', 'Longer flight time; higher apex than \\(30^\\circ\\).', 'Identical range to \\(30^\\circ\\): \\(0.866\\frac{u^2}{g}\\).'],
      ],
    },
    tensionAnalysis:
      'Increasing launch angle above \\(45^\\circ\\) boosts maximum height and hang time, yet reduces horizontal speed \\(u\\cos\\theta\\) faster than extra flight time compensates.',
    legislationAndInstruments: [
      {
        name: 'Symmetrical Projectile Formulas (Level Ground)',
        jurisdiction: 'Formula',
        detail:
          '$$t_{\\text{peak}} = \\frac{u\\sin\\theta}{g}, \\quad T = \\frac{2u\\sin\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}, \\quad R = \\frac{u^2\\sin 2\\theta}{g}$$',
      },
      {
        name: 'Worked Example — Flight Time, Height & Level Range',
        jurisdiction: 'Worked Example',
        detail:
          'Launched at \\(u = 25.0\\text{ m s}^{-1}\\), \\(\\theta = 40^\\circ\\) from level ground (\\(g = 9.8\\text{ m s}^{-2}\\)): \\(u_y = 25.0\\sin 40^\\circ = 16.07\\text{ m s}^{-1}\\); \\(T = \\frac{2(16.07)}{9.8} = 3.28\\text{ s}\\); \\(H = \\frac{16.07^2}{2(9.8)} = 13.2\\text{ m}\\); \\(R = (25.0\\cos 40^\\circ)\\times 3.280 = 62.8\\text{ m}\\).',
      },
    ],
    cases: [
      {
        citation: 'Olympic Shot Put & Long Jump Launch Mechanics',
        principle:
          'Level-ground theory predicts \\(45^\\circ\\) maximum range, while elevated release height lowers the true biomechanical optimum slightly below \\(45^\\circ\\).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NESA Physics Examination Committee',
        type: 'Regulator',
        impact:
          'Requires derivations directly from the data-sheet SUVAT equations rather than memorising level-ground range shortcuts blindly.',
      },
    ],
    nesaFraming: {
      directive: 'Derive',
      judgement:
        'Exam markers award full credit only when students derive \\(H\\), \\(T\\), and \\(R\\) from fundamental SUVAT equations and state \\(\\Delta y = 0\\) explicitly.',
    },
    examPractice: {
      directive: 'Derive',
      question:
        'From the equations of uniformly accelerated motion, derive an expression for the horizontal range \\(R\\) of a projectile launched at speed \\(u\\) and angle \\(\\theta\\) onto level ground. (4 marks)',
      marks: 4,
      scaffold: [
        'Resolve initial velocity into \\(u_x = u\\cos\\theta\\) and \\(u_y = u\\sin\\theta\\).',
        'Set \\(s_y = 0\\) in \\(s_y = u_y t - \\tfrac{1}{2}gt^2\\) (for \\(t > 0\\)) to obtain total flight time \\(T = \\frac{2u\\sin\\theta}{g}\\).',
        'Substitute \\(T\\) into \\(s_x = u_x T\\) and apply \\(2\\sin\\theta\\cos\\theta = \\sin 2\\theta\\) to get \\(R = \\frac{u^2\\sin 2\\theta}{g}\\).',
      ],
    },
  },
  {
    id: 'phys-m5-projectile-asymmetrical-final-velocity',
    code: '1.3',
    groupId: 'projectile-motion',
    groupTitle: '1. Projectile Motion',
    syllabusTitle:
      'Launch height, asymmetrical trajectories, and final velocity vectors',
    learnTo:
      'Determine time of flight, horizontal range, and final velocity vector when launch and landing elevations differ.',
    nesaKeywords: ['Calculate', 'Analyse', 'Predict'],
    summary:
      'When launch and landing heights differ, flight duration comes from solving the vertical displacement quadratic and final velocity combines orthogonal \\(x\\) and \\(y\\) components via Pythagoras.',
    keyConcepts: [
      {
        heading: 'Asymmetrical Trajectory Analysis (\\(\\Delta y \\neq 0\\))',
        points: [
          'Sign Convention Discipline: Define upward as positive so elevated downward displacement becomes negative (\\(s_y = -h\\)).',
          'Quadratic Flight Time: Solve \\(\\tfrac{1}{2}gt^2 - u_y t + s_y = 0\\) and discard negative unphysical roots.',
          'Horizontal Launch Case: Firing horizontally sets \\(u_y = 0\\), simplifying flight time to \\(t = \\sqrt{\\frac{2h}{g}}\\).',
          'Shifted Optimal Angle: Launching from a cliff drops the range-maximising angle below \\(45^\\circ\\) to exploit extra horizontal speed.',
        ],
      },
      {
        heading: 'Recombining the Final Velocity Vector',
        points: [
          'Final Vertical Speed: Compute \\(v_y = u_y - gt\\) (or \\(v_y^2 = u_y^2 - 2g\\Delta y\\)) preserving downward negative sign.',
          'Impact Speed Magnitude: Recombine perpendicular vectors using \\(v = \\sqrt{v_x^2 + v_y^2}\\).',
          'Impact Bearing Angle: Calculate angle below horizontal via \\(\\phi = \\tan^{-1}\\!\\left(\\frac{|v_y|}{v_x}\\right)\\).',
        ],
      },
    ],
    tensionAnalysis:
      'Applying level-ground shortcuts like \\(T = \\frac{2u\\sin\\theta}{g}\\) to cliff launches or upward slopes produces severe errors because ascent and descent times differ.',
    legislationAndInstruments: [
      {
        name: 'Asymmetrical Time & Final Velocity Formulas',
        jurisdiction: 'Formula',
        detail:
          '$$s_y = u_y t - \\tfrac{1}{2}gt^2 \\implies t = \\frac{u_y \\pm \\sqrt{u_y^2 - 2gs_y}}{g}, \\quad v = \\sqrt{v_x^2 + v_y^2}, \\quad \\phi = \\tan^{-1}\\!\\left(\\frac{|v_y|}{v_x}\\right)$$',
      },
      {
        name: 'Worked Example — Elevated Cliff Launch & Impact Vector',
        jurisdiction: 'Worked Example',
        detail:
          'Stone thrown at \\(u = 15.0\\text{ m s}^{-1}\\), \\(\\theta = 20^\\circ\\) above horizontal from a \\(45.0\\text{ m}\\) cliff: \\(u_x = 14.10\\text{ m s}^{-1}\\), \\(u_y = 5.13\\text{ m s}^{-1}\\). Solving \\(-45.0 = 5.13t - 4.9t^2\\) gives \\(t = 3.599\\text{ s}\\). Range \\(= 14.095 \\times 3.599 = 50.7\\text{ m}\\). \\(v_y = 5.13 - 9.8(3.599) = -30.14\\text{ m s}^{-1} \\implies v = \\sqrt{14.10^2 + 30.14^2} = 33.3\\text{ m s}^{-1}\\) at \\(64.9^\\circ\\) below horizontal.',
      },
    ],
    cases: [
      {
        citation: 'Horizontal Drops vs Elevated Angled Launches',
        principle:
          'Horizontal release from height \\(h\\) gives impact speed \\(\\sqrt{u^2 + 2gh}\\), identical in magnitude to any launch angle \\(\\theta\\) from the same height by energy conservation.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Civil & Mining Engineering Blasting Teams',
        type: 'Stakeholder',
        impact:
          'Calculate flyrock landing zones from elevated quarry benches using asymmetrical \\(s_y < 0\\) trajectory bounds.',
      },
    ],
    nesaFraming: {
      directive: 'Calculate',
      judgement:
        'A complete final velocity answer must always state both magnitude (\\(\\text{m s}^{-1}\\)) and direction (angle above or below horizontal).',
    },
    examPractice: {
      directive: 'Calculate',
      question:
        'A rescue package is released horizontally at \\(60.0\\text{ m s}^{-1}\\) from an aircraft flying \\(180\\text{ m}\\) above level ground. Calculate its horizontal distance travelled and final velocity on impact. (5 marks)',
      marks: 5,
      scaffold: [
        'Take \\(u_y = 0\\), \\(s_y = -180\\text{ m}\\), \\(a_y = -9.8\\text{ m s}^{-2}\\) to find \\(t = \\sqrt{\\frac{2\\times 180}{9.8}} = 6.06\\text{ s}\\).',
        'Calculate horizontal range \\(s_x = 60.0 \\times 6.061 = 364\\text{ m}\\).',
        'Compute \\(v_y = -9.8 \\times 6.061 = -59.4\\text{ m s}^{-1}\\), then recombine \\(v = \\sqrt{60.0^2 + 59.4^2} = 84.4\\text{ m s}^{-1}\\) at \\(44.7^\\circ\\) below horizontal.',
      ],
    },
  },
  {
    id: 'phys-m5-projectile-practical-validation',
    code: '1.4',
    groupId: 'projectile-motion',
    groupTitle: '1. Projectile Motion',
    syllabusTitle:
      'Practical investigation to collect primary data and validate projectile relationships',
    learnTo:
      'Design and conduct a valid first-hand investigation using primary data to test derived projectile motion relationships.',
    nesaKeywords: ['Investigate', 'Analyse', 'Evaluate'],
    summary:
      'Practical projectile investigations measure initial speed independently and compare predicted vs measured range across controlled launch angles or drop heights.',
    keyConcepts: [
      {
        heading: 'Experimental Design & Variable Control',
        points: [
          'Independent Launch Calibration: Measure \\(u\\) using photogates or a zero-angle horizontal drop before varying \\(\\theta\\).',
          'Controlled Variables: Keep ball mass, surface smoothness, launch spring compression, and release height constant.',
          'Data Capture Techniques: Use carbon paper impact sheets or video frame tracking (Tracker) for position vs time.',
          'Linearisation Check: Plot range \\(R\\) against \\(\\sin(2\\theta)\\) so a straight line of gradient \\(\\frac{u^2}{g}\\) validates theory.',
        ],
      },
      {
        heading: 'Validity, Reliability & Error Analysis',
        points: [
          'Air Resistance Minimisation: Select a dense, small steel sphere over a light ping-pong ball to suppress drag.',
          'Parallax & Release Errors: Position eye level with scale marks and clamp the launcher firmly to prevent recoil.',
          'Reliability Practice: Repeat each launch angle at least five times, discard clear outliers, and average measurements.',
        ],
      },
    ],
    tensionAnalysis:
      'A flexible or unclamped launcher absorbs kinetic energy via recoil at high compression, introducing systematic range underprediction.',
    legislationAndInstruments: [
      {
        name: 'Linearised Range Validation Equation',
        jurisdiction: 'Formula',
        detail:
          '$$R = \\left(\\frac{u^2}{g}\\right)\\sin(2\\theta) \\implies \\text{plotting } R \\text{ vs } \\sin(2\\theta) \\text{ gives gradient } m = \\frac{u^2}{g}$$',
      },
      {
        name: 'Worked Example — Photogate & Carbon Paper Validation',
        jurisdiction: 'Worked Example',
        detail:
          'A steel ball (diameter \\(20\\text{ mm}\\)) blocks a photogate for \\(0.0080\\text{ s} \\implies u = \\frac{0.020}{0.0080} = 2.50\\text{ m s}^{-1}\\). At \\(\\theta = 30^\\circ\\), predicted \\(R = \\frac{2.50^2\\sin 60^\\circ}{9.8} = 0.552\\text{ m}\\); five trials average \\(0.541\\text{ m}\\) (\\(2.0\\%\\) lower due to slight drag and barrel friction).',
      },
    ],
    cases: [
      {
        citation: 'Ramp-and-Marble Horizontal Drop Experiment',
        principle:
          'Measuring horizontal displacement across varying table heights \\(h\\) validates \\(s_x \\propto \\sqrt{h}\\) and confirms constant \\(g = 9.8\\text{ m s}^{-2}\\) independently of horizontal speed.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NSW Stage 6 Depth Study Assessment Standards',
        type: 'Regulator',
        impact:
          'Assess students on distinguishing accuracy (closeness to theoretical \\(u^2/g\\)), precision (repeat scatter), and validity (controlling \\(u\\) and drag).',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Strong practical evaluations identify why measured ranges fall slightly below theoretical predictions—citing drag, launcher friction, or recoil rather than vague human error.',
    },
    examPractice: {
      directive: 'Investigate',
      question:
        'A student measures projectile range \\(R\\) for launch angles \\(15^\\circ\\) to \\(75^\\circ\\) and plots \\(R\\) against \\(\\sin(2\\theta)\\). Explain how this graph validates projectile theory and identify one systematic error. (4 marks)',
      marks: 4,
      scaffold: [
        'State \\(R = \\frac{u^2}{g}\\sin(2\\theta)\\) shows direct proportionality between \\(R\\) and \\(\\sin(2\\theta)\\) when \\(u\\) and \\(g\\) are constant.',
        'Explain that a linear trend through the origin with slope matching independently measured \\(\\frac{u^2}{g}\\) validates the model.',
        'Identify a concrete systematic error (e.g. air drag, launcher recoil, or unmeasured height offset between muzzle and landing floor).',
      ],
    },
  },
  {
    id: 'phys-m5-projectile-problem-solving-models',
    code: '1.5',
    groupId: 'projectile-motion',
    groupTitle: '1. Projectile Motion',
    syllabusTitle:
      'Solving projectile problems and real-world deviations from ideal models',
    learnTo:
      'Solve multi-step projectile problems and evaluate how air resistance alters real trajectories compared to ideal predictions.',
    nesaKeywords: ['Calculate', 'Compare', 'Evaluate'],
    summary:
      'Multi-step projectile problems resolve clearances over obstacles or moving targets, while real aerodynamics shorten range, lower apex height, and skew trajectories asymmetrically.',
    keyConcepts: [
      {
        heading: 'Multi-Step Problem Solving Strategies',
        points: [
          'Obstacle Clearance Check: Find time \\(t = \\frac{x_{\\text{wall}}}{u_x}\\) to reach a barrier, then check if \\(y(t)\\) exceeds barrier height.',
          'Target Elevation Matching: Given range \\(x\\) and height \\(y\\), solve \\(t = \\frac{x}{u\\cos\\theta}\\) and substitute into \\(s_y\\).',
          'Energy Cross-Check: Verify impact speed \\(v = \\sqrt{u^2 - 2g\\Delta y}\\) independently of angle to catch arithmetic slips.',
        ],
      },
      {
        heading: 'Effects of Air Resistance on Real Projectiles',
        points: [
          'Reduced Range & Apex: Drag continuously opposes velocity, shrinking both maximum height and horizontal distance.',
          'Asymmetrical Descent Path: Horizontal speed decays continuously so the falling branch becomes steeper than the rising branch.',
          'Lower Optimal Angle: Peak range shifts below \\(45^\\circ\\) (often \\(\\sim 35^\\circ\\text{–}42^\\circ\\)) because shorter flight times suffer less cumulative drag.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Ideal Model vs Real Trajectory with Air Resistance',
      columns: ['Feature', 'Ideal Model (No Drag)', 'With Air Resistance'],
      rows: [
        ['Horizontal Velocity', 'Constant \\(u\\cos\\theta\\) throughout.', 'Decreases continuously opposing motion.'],
        ['Path Shape', 'Symmetric parabola about apex.', 'Asymmetric; descent angle steeper than launch.'],
        ['Optimal Level Angle', 'Exactly \\(45^\\circ\\).', 'Less than \\(45^\\circ\\) (minimises time in drag).'],
        ['Impact Speed (\\(\\Delta y = 0\\))', 'Equals launch speed \\(u\\).', 'Strictly less than launch speed \\(u\\).'],
      ],
    },
    tensionAnalysis:
      'Aerodynamic drag acts opposite instantaneous velocity rather than along fixed axes, coupling \\(x\\) and \\(y\\) motions and breaking exact analytical closed-form solutions.',
    legislationAndInstruments: [
      {
        name: 'Trajectory Equation y(x) Without Time',
        jurisdiction: 'Formula',
        detail:
          '$$y(x) = x\\tan\\theta - \\frac{g x^2}{2u^2\\cos^2\\theta}$$',
      },
      {
        name: 'Worked Example — Clearing a Stadium Fence',
        jurisdiction: 'Worked Example',
        detail:
          'Ball kicked at \\(u = 24.0\\text{ m s}^{-1}\\), \\(\\theta = 42^\\circ\\) toward a \\(3.0\\text{ m}\\) high wall \\(45.0\\text{ m}\\) away: \\(u_x = 17.84\\text{ m s}^{-1}\\), \\(u_y = 16.06\\text{ m s}^{-1}\\). Arrival time \\(t = \\frac{45.0}{17.836} = 2.523\\text{ s}\\). Height \\(y = 16.059(2.523) - 4.9(2.523)^2 = 9.33\\text{ m} \\implies\\) clears the \\(3.0\\text{ m}\\) wall by \\(6.33\\text{ m}\\).',
      },
    ],
    cases: [
      {
        citation: 'Golf Ball Dimples & Shuttlecock Drag',
        principle:
          'High-drag shuttlecocks decelerate horizontally into an almost vertical drop, whereas golf ball dimples trip turbulent boundary layers to cut drag and extend range.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Computational Fluid Dynamics (CFD) Engineers',
        type: 'Research / Reform',
        impact:
          'Replace ideal parabolic models with numerical step-by-step integration of quadratic drag \\(F_d \\propto v^2\\) in sports and aerospace.',
      },
    ],
    nesaFraming: {
      directive: 'Compare',
      judgement:
        'When sketching real vs ideal trajectories, draw the drag path strictly inside the ideal curve with an earlier, lower apex and a steeper descent.',
    },
    examPractice: {
      directive: 'Compare',
      question:
        'Compare the trajectory, apex height, and impact speed of a golf ball launched in air versus in a vacuum at the same initial velocity. (4 marks)',
      marks: 4,
      scaffold: [
        'Contrast ideal parabolic symmetry (vacuum, constant \\(v_x\\)) against the asymmetric drag trajectory (air).',
        'Note drag opposes instantaneous motion, reducing both horizontal speed and maximum height.',
        'Conclude that impact speed in air is lower than \\(u\\) and the descent leg is steeper than the ascent.',
      ],
    },
  },

  // =========================================================================
  // 2. CIRCULAR MOTION
  // =========================================================================
  {
    id: 'phys-m5-ucm-kinematics',
    code: '2.1',
    groupId: 'circular-motion',
    groupTitle: '2. Circular Motion',
    syllabusTitle:
      'Uniform circular motion — angular velocity, orbital speed, period, and centripetal acceleration',
    learnTo:
      'Solve quantitative problems involving angular velocity, period, tangential speed, and centripetal acceleration in uniform circular motion.',
    nesaKeywords: ['Calculate', 'Describe', 'Explain'],
    summary:
      'Objects in uniform circular motion travel at constant scalar speed yet accelerate continuously toward the circle’s centre because their velocity vector changes direction.',
    keyConcepts: [
      {
        heading: 'Kinematics of Uniform Circular Motion (UCM)',
        points: [
          'Tangential Velocity: Instantaneous velocity always points tangent to the circle, perpendicular to the radius vector.',
          'Constant Speed, Changing Velocity: Although speed \\(v\\) stays fixed, continuous turning means \\(\\Delta\\vec{v} \\neq \\vec{0}\\), requiring acceleration.',
          'Angular Velocity (\\(\\omega\\)): Rate of angular sweep \\(\\frac{\\Delta\\theta}{t}\\) measured in radians per second (\\(\\text{rad s}^{-1}\\)).',
          'Period & Frequency Link: One revolution sweeps \\(2\\pi\\text{ rad}\\) in period \\(T\\), giving \\(v = \\frac{2\\pi r}{T}\\) and \\(\\omega = \\frac{2\\pi}{T}\\).',
        ],
      },
      {
        heading: 'Centripetal Acceleration Direction & Magnitude',
        points: [
          'Centre-Seeking Direction: Vector subtraction \\(\\Delta\\vec{v} = \\vec{v}_2 - \\vec{v}_1\\) points radially inward toward the centre of rotation.',
          'Magnitude Formula: Scales as speed squared over radius (\\(a_c = \\frac{v^2}{r}\\)), or equivalently \\(a_c = r\\omega^2\\).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Linear vs Angular Quantities in Uniform Circular Motion',
      columns: ['Quantity', 'Symbol & SI Unit', 'Circular Relationship'],
      rows: [
        ['Angular Displacement', '\\(\\Delta\\theta\\; (\\text{rad})\\)', '\\(2\\pi\\text{ rad} = 360^\\circ\\); arc length \\(s = r\\,\\Delta\\theta\\).'],
        ['Angular Velocity', '\\(\\omega\\; (\\text{rad s}^{-1})\\)', '\\(\\omega = \\frac{\\Delta\\theta}{t} = \\frac{2\\pi}{T} = 2\\pi f\\).'],
        ['Orbital / Tangential Speed', '\\(v\\; (\\text{m s}^{-1})\\)', '\\(v = \\frac{2\\pi r}{T} = r\\omega\\).'],
        ['Centripetal Acceleration', '\\(a_c\\; (\\text{m s}^{-2})\\)', '\\(a_c = \\frac{v^2}{r} = r\\omega^2 = \\frac{4\\pi^2 r}{T^2}\\) (inward).'],
      ],
    },
    tensionAnalysis:
      'Students often think uniform speed implies zero acceleration, forgetting that velocity is a vector whose changing direction demands inward acceleration.',
    legislationAndInstruments: [
      {
        name: 'Uniform Circular Kinematics Formulas',
        jurisdiction: 'Formula',
        detail:
          '$$\\omega = \\frac{\\Delta\\theta}{t} = \\frac{2\\pi}{T}, \\quad v = \\frac{2\\pi r}{T} = r\\omega, \\quad a_c = \\frac{v^2}{r} = r\\omega^2 = \\frac{4\\pi^2 r}{T^2}$$',
      },
      {
        name: 'Worked Example — Centrifuge Angular & Centripetal Calculation',
        jurisdiction: 'Worked Example',
        detail:
          'Sample spins at \\(3000\\text{ rpm}\\) (\\(50\\text{ Hz} \\implies T = 0.020\\text{ s}\\)) at radius \\(r = 0.12\\text{ m}\\): \\(\\omega = \\frac{2\\pi}{0.020} = 314\\text{ rad s}^{-1}\\); \\(v = r\\omega = 0.12 \\times 314.2 = 37.7\\text{ m s}^{-1}\\); \\(a_c = \\frac{37.70^2}{0.12} = 1.18 \\times 10^4\\text{ m s}^{-2}\\) inward.',
      },
    ],
    cases: [
      {
        citation: 'Ultracentrifuge Separation & Merry-Go-Round Kinematics',
        principle:
          'Points at twice the radius share the same angular velocity \\(\\omega\\) yet experience double the tangential speed \\(v\\) and double the centripetal acceleration \\(r\\omega^2\\).',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'BIPM / SI Measurement Standards',
        type: 'Regulator',
        impact:
          'Defines the radian as the dimensionless SI unit for plane angle so \\(v = r\\omega\\) and \\(a_c = r\\omega^2\\) require no conversion factors.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Always specify direction—tangential for velocity and radially inward for centripetal acceleration—when interpreting uniform circular motion.',
    },
    examPractice: {
      directive: 'Calculate',
      question:
        'A rotor blade tip of radius \\(1.8\\text{ m}\\) completes \\(12\\) revolutions in \\(4.0\\text{ s}\\). Calculate its angular velocity, tangential speed, and centripetal acceleration. (4 marks)',
      marks: 4,
      scaffold: [
        'Find period \\(T = \\frac{4.0}{12} = 0.333\\text{ s}\\) (or \\(\\Delta\\theta = 24\\pi\\text{ rad}\\)).',
        'Calculate \\(\\omega = \\frac{24\\pi}{4.0} = 6\\pi = 18.85\\text{ rad s}^{-1}\\).',
        'Compute \\(v = r\\omega = 1.8 \\times 18.85 = 33.9\\text{ m s}^{-1}\\) and \\(a_c = r\\omega^2 = 1.8(6\\pi)^2 = 640\\text{ m s}^{-2}\\) toward the hub.',
      ],
    },
  },
  {
    id: 'phys-m5-ucm-centripetal-force-investigations',
    code: '2.2',
    groupId: 'circular-motion',
    groupTitle: '2. Circular Motion',
    syllabusTitle:
      'Centripetal force and investigations of mass, speed, and orbital radius',
    learnTo:
      'Conduct investigations to explain and evaluate relationships between centripetal force, centripetal acceleration, mass, speed, and radius.',
    nesaKeywords: ['Investigate', 'Analyse', 'Evaluate'],
    summary:
      'Centripetal force \\(F_c = \\frac{mv^2}{r}\\) is the net radial force required to sustain circular motion, validated experimentally by balancing hanging weights against a whirling stopper.',
    keyConcepts: [
      {
        heading: 'Physical Meaning of Centripetal Force',
        points: [
          'Net Force Role: Centripetal force is not a separate interaction; it is the radial resultant of tension, gravity, friction, or normal forces.',
          'Proportional Scaling: At constant radius, required net force rises linearly with mass and quadratically with speed.',
          'Radius Dependence: At fixed speed \\(v\\), halving radius doubles \\(F_c\\); at fixed period \\(T\\), doubling radius doubles \\(F_c\\).',
          'Release Behaviour: If centripetal force vanishes suddenly, the object flies off along the straight tangent via inertia.',
        ],
      },
      {
        heading: 'Whirling Rubber Stopper Investigation',
        points: [
          'Force Balance: Hanging mass \\(M\\) supplies string tension \\(T \\approx Mg\\) horizontally (neglecting slight droop angle).',
          'Period Timing Method: Time \\(20\\) revolutions to shrink human reaction-time error and divide by \\(20\\) for \\(T\\).',
          'Linearisation Validation: Plotting \\(v^2\\) against hanging force \\(Mg\\) yields a straight line of gradient \\(\\frac{r}{m}\\).',
        ],
      },
    ],
    tensionAnalysis:
      'A whirling stopper never swings truly horizontally because string tension must retain a vertical component \\(T\\sin\\phi = mg\\) to balance the stopper’s weight.',
    legislationAndInstruments: [
      {
        name: 'Centripetal Force & Whirling Bung Equations',
        jurisdiction: 'Formula',
        detail:
          '$$F_c = \\frac{mv^2}{r} = mr\\omega^2 = \\frac{4\\pi^2 mr}{T^2}, \\qquad Mg = \\frac{4\\pi^2 mr}{T^2} \\implies T^2 = \\left(\\frac{4\\pi^2 m}{Mg}\\right)r$$',
      },
      {
        name: 'Worked Example — Linearising Whirling Bung Data',
        jurisdiction: 'Worked Example',
        detail:
          'A \\(0.050\\text{ kg}\\) bung spins at \\(r = 0.60\\text{ m}\\) held by a \\(0.20\\text{ kg}\\) hanging mass (\\(Mg = 1.96\\text{ N}\\)): expected \\(v = \\sqrt{\\frac{F_c r}{m}} = \\sqrt{\\frac{1.96\\times 0.60}{0.050}} = 4.85\\text{ m s}^{-1}\\) and period \\(T = \\frac{2\\pi(0.60)}{4.850} = 0.78\\text{ s}\\).',
      },
    ],
    cases: [
      {
        citation: 'Glass-Tube & String Centripetal Apparatus',
        principle:
          'Marking a paperclip just below the glass tube maintains constant radius \\(r\\) while friction at the tube lip introduces slight systematic scatter.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Secondary Physics Lab Safety Guidelines',
        type: 'Regulator',
        impact:
          'Mandate safety goggles and clear floor zones during whirling-mass trials in case a knot slips along the tangent.',
      },
    ],
    nesaFraming: {
      directive: 'Evaluate',
      judgement:
        'Never label "centrifugal force" on an inertial free-body diagram; explain outward sensation purely as the object’s straight-line inertia.',
    },
    examPractice: {
      directive: 'Evaluate',
      question:
        'In a whirling rubber stopper experiment, a student holds radius constant and doubles the hanging mass. Predict the effect on speed and evaluate two sources of experimental error. (5 marks)',
      marks: 5,
      scaffold: [
        'Use \\(F_c = \\frac{mv^2}{r}\\) to show doubling \\(F_c\\) at fixed \\(m\\) and \\(r\\) increases speed by \\(\\sqrt{2}\\) (\\(\\approx 1.41\\times\\)).',
        'Identify error 1: friction between the nylon string and glass tube alters tension slightly.',
        'Identify error 2: downward sag angle of the string means only \\(T\\cos\\phi\\) provides horizontal centripetal force, plus stopwatch reaction time reduced by timing \\(20\\) cycles.',
      ],
    },
  },
  {
    id: 'phys-m5-ucm-horizontal-bends-strings',
    code: '2.3',
    groupId: 'circular-motion',
    groupTitle: '2. Circular Motion',
    syllabusTitle:
      'Forces in uniform circular motion — horizontal circular bends and masses on strings',
    learnTo:
      'Analyse free-body forces acting on cars rounding horizontal bends, conical pendulums, and masses swung on strings.',
    nesaKeywords: ['Analyse', 'Calculate', 'Explain'],
    summary:
      'Flat circular bends rely solely on static tyre friction for inward acceleration, whereas conical pendulums use the horizontal component of angled string tension.',
    keyConcepts: [
      {
        heading: 'Cars on Flat Horizontal Circular Bends',
        points: [
          'Vertical Equilibrium: Normal reaction balances weight (\\(N = mg\\)) on level road surfaces.',
          'Static Friction Supply: Sideways static friction between tyres and bitumen provides \\(F_c = \\frac{mv^2}{r}\\).',
          'Maximum Safe Speed: Setting \\(\\frac{mv^2}{r} = \\mu_s mg\\) yields \\(v_{\\max} = \\sqrt{\\mu_s g r}\\), independent of vehicle mass.',
          'Wet-Road Hazard: Water lowers static friction coefficient \\(\\mu_s\\), forcing slower cornering to prevent tangential skidding.',
        ],
      },
      {
        heading: 'Masses on Strings (Conical Pendulum & Vertical Circles)',
        points: [
          'Conical Pendulum Geometry: String angle \\(\\theta\\) from vertical resolves into \\(T\\cos\\theta = mg\\) and \\(T\\sin\\theta = \\frac{mv^2}{r}\\).',
          'Conical Speed Relation: Dividing horizontal by vertical equilibrium gives \\(\\tan\\theta = \\frac{v^2}{rg}\\), or \\(v = \\sqrt{rg\\tan\\theta}\\).',
          'Vertical Circle Extremes: Tension peaks at the bottom (\\(T = \\frac{mv^2}{r} + mg\\)) and drops to minimum at top (\\(T = \\frac{mv^2}{r} - mg\\)).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparing Flat Bends and Conical Pendulums',
      columns: ['System', 'Vertical Force Balance', 'Source of Centripetal Force'],
      rows: [
        ['Car on Flat Bend', '\\(N = mg\\).', 'Static friction: \\(f_s = \\frac{mv^2}{r} \\le \\mu_s mg\\).'],
        ['Conical Pendulum', '\\(T\\cos\\theta = mg\\).', 'Horizontal tension: \\(T\\sin\\theta = \\frac{mv^2}{r}\\).'],
        ['Vertical Loop (Bottom)', '\\(T - mg = \\frac{mv^2}{r}\\).', 'Net upward force: \\(T = \\frac{mv^2}{r} + mg\\) (max tension).'],
      ],
    },
    tensionAnalysis:
      'Because static friction peaks at \\(\\mu_s mg\\) and required centripetal force scales with \\(v^2\\), doubling cornering speed demands four times the tyre grip.',
    legislationAndInstruments: [
      {
        name: 'Flat Bend & Conical Pendulum Formulas',
        jurisdiction: 'Formula',
        detail:
          '$$v_{\\max} = \\sqrt{\\mu_s g r}, \\qquad T\\cos\\theta = mg, \\quad T\\sin\\theta = \\frac{mv^2}{r}, \\quad v = \\sqrt{rg\\tan\\theta}\\; (r = L\\sin\\theta)$$',
      },
      {
        name: 'Worked Example — Flat Corner Limit & Conical Pendulum',
        jurisdiction: 'Worked Example',
        detail:
          'Car on flat \\(r = 80\\text{ m}\\) bend with \\(\\mu_s = 0.65\\): \\(v_{\\max} = \\sqrt{0.65 \\times 9.8 \\times 80} = 22.6\\text{ m s}^{-1}\\) (\\(81.3\\text{ km h}^{-1}\\)). Conical pendulum (\\(m = 0.40\\text{ kg}\\), \\(\\theta = 30^\\circ\\) to vertical): \\(T = \\frac{mg}{\\cos 30^\\circ} = \\frac{3.92}{0.866} = 4.53\\text{ N}\\); \\(F_c = T\\sin 30^\\circ = 2.26\\text{ N}\\).',
      },
    ],
    cases: [
      {
        citation: 'Hammer Throw & Wet Roundabout Skid Dynamics',
        principle:
          'If tyre static friction saturates on an icy bend or a hammer-thrower releases the wire, net radial force drops to zero and the mass continues tangentially.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Transport for NSW Road Safety Engineering',
        type: 'Regulator',
        impact:
          'Applies \\(v_{\\max} = \\sqrt{\\mu_s g r}\\) with wet-weather safety margins to post advisory speed signs before sharp bends.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'Draw only real physical contact and field forces (weight, normal, tension, friction) on free-body diagrams—never add a separate "\\(F_c\\)" arrow.',
    },
    examPractice: {
      directive: 'Calculate',
      question:
        'A \\(1.2\\text{ kg}\\) mass on a \\(1.5\\text{ m}\\) string swings as a conical pendulum at \\(35^\\circ\\) to the vertical. Calculate the tension in the string and the speed of the mass. (4 marks)',
      marks: 4,
      scaffold: [
        'Use vertical equilibrium \\(T\\cos 35^\\circ = 1.2 \\times 9.8\\) to find \\(T = \\frac{11.76}{0.8192} = 14.4\\text{ N}\\).',
        'Find horizontal circle radius \\(r = L\\sin 35^\\circ = 1.5 \\times 0.5736 = 0.860\\text{ m}\\).',
        'Apply \\(T\\sin 35^\\circ = \\frac{mv^2}{r}\\) (or \\(v = \\sqrt{rg\\tan 35^\\circ}\\)) to obtain \\(v = 2.43\\text{ m s}^{-1}\\).',
      ],
    },
  },
  {
    id: 'phys-m5-ucm-banked-tracks',
    code: '2.4',
    groupId: 'circular-motion',
    groupTitle: '2. Circular Motion',
    syllabusTitle: 'Forces in uniform circular motion — objects on banked tracks',
    learnTo:
      'Analyse the normal and frictional forces on objects navigating banked tracks and calculate ideal design speed.',
    nesaKeywords: ['Analyse', 'Calculate', 'Explain'],
    summary:
      'Tilting a curved road inward rotates the normal reaction force so its horizontal component \\(N\\sin\\theta\\) supplies centripetal acceleration without needing tyre friction at design speed.',
    keyConcepts: [
      {
        heading: 'Frictionless Banked Track Physics',
        points: [
          'Tilted Normal Vector: Normal force \\(N\\) acts perpendicular to the inclined surface, tilting inward at angle \\(\\theta\\).',
          'Vertical Component: \\(N\\cos\\theta\\) balances downward weight \\(mg\\) so the vehicle neither climbs nor slides down.',
          'Horizontal Centripetal Supply: \\(N\\sin\\theta\\) points strictly horizontally toward the turn’s centre, supplying \\(\\frac{mv^2}{r}\\).',
          'Design Speed Formula: Dividing \\(N\\sin\\theta\\) by \\(N\\cos\\theta\\) gives \\(v = \\sqrt{rg\\tan\\theta}\\), independent of vehicle mass.',
        ],
      },
      {
        heading: 'Role of Friction Off Design Speed',
        points: [
          'Above Design Speed (\\(v > v_d\\)): Tendency to drift up-slope triggers inward-down-slope friction to assist \\(N\\sin\\theta\\).',
          'Below Design Speed (\\(v < v_d\\)): Tendency to slip inward triggers up-slope friction opposing inward slide.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Force Regimes on a Banked Curve (Angle \\(\\theta\\), Radius \\(r\\))',
      columns: ['Speed Regime', 'Static Friction Direction', 'Driver / Structural Outcome'],
      rows: [
        ['\\(v = \\sqrt{rg\\tan\\theta}\\)', 'Zero sideways friction needed.', 'Ideal design speed; normal force alone turns vehicle.'],
        ['\\(v > \\sqrt{rg\\tan\\theta}\\)', 'Acts down the incline (inward).', 'Supplements \\(N\\sin\\theta\\) until grip limit; risk of sliding out.'],
        ['\\(v < \\sqrt{rg\\tan\\theta}\\)', 'Acts up the incline (outward).', 'Prevents vehicle sliding down toward inner kerb.'],
      ],
    },
    tensionAnalysis:
      'Raising the bank angle allows faster safe cornering without relying on wet-weather tyre grip, yet increases slow-vehicle inward slip risk in icy conditions.',
    legislationAndInstruments: [
      {
        name: 'Banked Track Design Speed Equations',
        jurisdiction: 'Formula',
        detail:
          '$$N\\cos\\theta = mg, \\quad N\\sin\\theta = \\frac{mv^2}{r} \\implies v_{\\text{design}} = \\sqrt{rg\\tan\\theta}, \\quad N = \\frac{mg}{\\cos\\theta} > mg$$',
      },
      {
        name: 'Worked Example — Velodrome Banking Angle',
        jurisdiction: 'Worked Example',
        detail:
          'Velodrome curve of radius \\(r = 25.0\\text{ m}\\) designed for cyclists at \\(v = 18.0\\text{ m s}^{-1}\\) without friction: \\(\\tan\\theta = \\frac{18.0^2}{25.0\\times 9.8} = \\frac{324}{245} = 1.322 \\implies \\theta = \\tan^{-1}(1.322) = 52.9^\\circ\\).',
      },
    ],
    cases: [
      {
        citation: 'Anna Meares Velodrome & Highway Superelevation',
        principle:
          'Steeply banked timber cycling tracks (\\(\\sim 42^\\circ\\text{–}50^\\circ\\)) let riders corner above \\(65\\text{ km h}^{-1}\\) relying primarily on normal force \\(N\\sin\\theta\\) rather than narrow tyre friction.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Austroads Highway Geometric Design Standards',
        type: 'Regulator',
        impact:
          'Cap urban highway banking (superelevation) near \\(6\\%\\text{–}10\\%\\) so heavy slow trucks do not topple or slide inward.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Be careful to resolve \\(N\\) horizontally and vertically (not parallel/perpendicular to the ramp) because circular acceleration is strictly horizontal.',
    },
    examPractice: {
      directive: 'Explain',
      question:
        'A \\(1400\\text{ kg}\\) car travels around a banked curve of radius \\(120\\text{ m}\\) tilted at \\(15^\\circ\\) at its design speed. Calculate the design speed and explain why the normal force exceeds the car’s weight. (4 marks)',
      marks: 4,
      scaffold: [
        'Apply \\(v = \\sqrt{120 \\times 9.8 \\times \\tan 15^\\circ} = \\sqrt{315.1} = 17.8\\text{ m s}^{-1}\\).',
        'Explain that \\(N\\cos 15^\\circ\\) must balance \\(mg\\) vertically, meaning \\(N = \\frac{mg}{\\cos 15^\\circ} > mg\\).',
        'Note that the extra magnitude produces the horizontal component \\(N\\sin 15^\\circ\\) supplying \\(F_c\\).',
      ],
    },
  },
  {
    id: 'phys-m5-ucm-work-energy',
    code: '2.5',
    groupId: 'circular-motion',
    groupTitle: '2. Circular Motion',
    syllabusTitle:
      'Total energy and work done on an object executing uniform circular motion',
    learnTo:
      'Investigate and explain the relationship between work done, kinetic energy, and total energy during uniform circular motion.',
    nesaKeywords: ['Investigate', 'Explain', 'Analyse'],
    summary:
      'Because centripetal force always acts perpendicular to instantaneous tangential displacement, zero net work is done on an object in uniform circular motion and its kinetic energy stays constant.',
    keyConcepts: [
      {
        heading: 'Zero Work & Constant Energy in UCM',
        points: [
          'Work-Displacement Angle: Mechanical work \\(W = Fs\\cos\\theta\\) depends on the angle between net force and displacement.',
          'Perpendicular Centripetal Force: Radial force and tangential velocity meet at \\(\\theta = 90^\\circ\\) at every instant, making \\(\\cos 90^\\circ = 0\\).',
          'Work-Energy Theorem: Since net work \\(W_{\\text{net}} = \\Delta K = 0\\text{ J}\\), speed and kinetic energy \\(K = \\tfrac{1}{2}mv^2\\) remain constant.',
          'Uniform Horizontal Potential: In level circular motion, height stays fixed so gravitational potential energy is unchanged too.',
        ],
      },
      {
        heading: 'Contrast with Non-Uniform & Elliptical Motion',
        points: [
          'Vertical Circle Speed Changes: Gravity acts partly parallel to motion on the sides, doing positive/negative work.',
          'Elliptical Orbit Work: Non-perpendicular gravity speeds planets up toward perihelion while conserving total mechanical energy.',
        ],
      },
    ],
    tensionAnalysis:
      'Exerting a massive centripetal force—such as Earth pulling the Moon at \\(\\sim 2 \\times 10^{20}\\text{ N}\\)—transfers zero energy per circular orbit because force and motion stay orthogonal.',
    legislationAndInstruments: [
      {
        name: 'Work & Kinetic Energy in Circular Motion',
        jurisdiction: 'Formula',
        detail:
          '$$W = F_\\parallel s = F_c s\\cos 90^\\circ = 0\\text{ J} \\implies \\Delta K = W_{\\text{net}} = 0\\text{ J}, \\quad K = \\tfrac{1}{2}mv^2 = \\text{constant}$$',
      },
      {
        name: 'Worked Example — Satellite in Perfectly Circular Orbit',
        jurisdiction: 'Worked Example',
        detail:
          'A \\(500\\text{ kg}\\) satellite orbits Earth at constant radius with \\(F_g = 4100\\text{ N}\\) and \\(v = 7600\\text{ m s}^{-1}\\). Over one \\(4.0 \\times 10^7\\text{ m}\\) orbit, \\(\\vec{F}_g \\perp \\vec{v}\\) everywhere so \\(W = 4100 \\times 4.0\\times 10^7 \\times \\cos 90^\\circ = 0\\text{ J}\\) and \\(K\\) stays \\(1.44 \\times 10^{10}\\text{ J}\\).',
      },
    ],
    cases: [
      {
        citation: 'Circular Planetary Orbits vs Eccentric Comets',
        principle:
          'A circular satellite maintains constant speed and zero gravitational work, whereas Halley’s Comet exchanges potential and kinetic energy as gravity has a tangential component.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Spacecraft Attitude & Orbit Propulsion Engineers',
        type: 'Stakeholder',
        impact:
          'Exploit zero gravitational work on circular paths so satellites coast indefinitely without propellant once atmospheric drag is negligible.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Connect \\(W = Fs\\cos 90^\\circ = 0\\) directly to the Work-Energy Theorem (\\(W_{\\text{net}} = \\Delta K\\)) to justify why speed remains unchanged.',
    },
    examPractice: {
      directive: 'Explain',
      question:
        'A train rounds a flat circular track at constant speed while a large centripetal friction force acts toward the centre. Explain why this centripetal force does zero work on the train. (3 marks)',
      marks: 3,
      scaffold: [
        'State the work formula \\(W = Fs\\cos\\theta\\), where \\(\\theta\\) is the angle between force and instantaneous displacement.',
        'Identify that centripetal force is radially inward while instantaneous velocity/displacement is tangential (\\(\\theta = 90^\\circ\\)).',
        'Conclude \\(\\cos 90^\\circ = 0\\) gives \\(W = 0\\text{ J}\\), matching \\(\\Delta K = 0\\text{ J}\\) at constant speed.',
      ],
    },
  },
  {
    id: 'phys-m5-torque-mechanical-systems',
    code: '2.6',
    groupId: 'circular-motion',
    groupTitle: '2. Circular Motion',
    syllabusTitle:
      'Rotation of mechanical systems and applied torque (\\(\\tau = r_\\perp F = rF\\sin\\theta\\))',
    learnTo:
      'Investigate the relationship between applied force, lever arm, angle, and torque in rotating mechanical systems.',
    nesaKeywords: ['Calculate', 'Investigate', 'Explain'],
    summary:
      'Torque measures the turning effect of a force about a pivot axis, equalling the product of lever-arm radius, applied force, and the sine of the angle between them.',
    keyConcepts: [
      {
        heading: 'Torque Mechanics & Vector Geometry',
        points: [
          'Turning Effect Definition: \\(\\tau = r_\\perp F = rF\\sin\\theta\\) quantifies rotational tendency around a fulcrum in \\(\\text{N m}\\).',
          'Lever Arm Distance: Increasing radial distance \\(r\\) from the pivot multiplies turning effectiveness proportionally.',
          'Perpendicular Force Efficiency: Pushing at \\(\\theta = 90^\\circ\\) maximises \\(\\sin\\theta = 1\\), while pushing through the pivot (\\(\\theta = 0^\\circ\\)) yields zero.',
          'Directional Convention: Assign anticlockwise torques positive and clockwise torques negative around the chosen pivot.',
        ],
      },
      {
        heading: 'Rotational Equilibrium & Mechanical Systems',
        points: [
          'Static Equilibrium Conditions: A rigid body stays stationary only when both net force (\\(\\Sigma F = 0\\)) and net torque (\\(\\Sigma\\tau = 0\\)) vanish.',
          'Angular Acceleration Link: Unbalanced net torque accelerates rotation proportionally (\\(\\tau_{\\text{net}} = I\\alpha\\) in rigid mechanics).',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparing Torque vs Mechanical Work (\\(\\text{N m}\\) vs \\(\\text{J}\\))',
      columns: ['Feature', 'Torque (\\(\\tau = rF\\sin\\theta\\))', 'Work (\\(W = Fs\\cos\\theta\\))'],
      rows: [
        ['Quantity Type', 'Vector (clockwise / anticlockwise).', 'Scalar energy transfer.'],
        ['Angle Function', 'Maximised at \\(\\theta = 90^\\circ\\) (\\(\\sin 90^\\circ = 1\\)).', 'Maximised at \\(\\theta = 0^\\circ\\) (\\(\\cos 0^\\circ = 1\\)).'],
        ['SI Unit Convention', 'Newton-metre (\\(\\text{N m}\\)) — never write Joules.', 'Joule (\\(\\text{J} = \\text{N m}\\)).'],
      ],
    },
    tensionAnalysis:
      'Although torque and work share dimensions of force times distance, applying force at \\(90^\\circ\\) maximises torque while doing zero radial work on a fixed pivot.',
    legislationAndInstruments: [
      {
        name: 'Applied Torque & Static Equilibrium Formulas',
        jurisdiction: 'Formula',
        detail:
          '$$\\tau = r_\\perp F = rF\\sin\\theta\\; (\\text{N m}), \\qquad \\Sigma F_x = 0,\\; \\Sigma F_y = 0,\\; \\Sigma\\tau_{\\text{ACW}} = \\Sigma\\tau_{\\text{CW}}$$',
      },
      {
        name: 'Worked Example — Angled Spanner & Balanced Beam',
        jurisdiction: 'Worked Example',
        detail:
          'A mechanic pulls a \\(0.35\\text{ m}\\) spanner with \\(120\\text{ N}\\) at \\(\\theta = 60^\\circ\\) to the handle: \\(\\tau = 0.35 \\times 120 \\times \\sin 60^\\circ = 36.4\\text{ N m}\\). To match \\(36.4\\text{ N m}\\) at \\(90^\\circ\\), required force drops to \\(F = \\frac{36.37}{0.35} = 104\\text{ N}\\).',
      },
    ],
    cases: [
      {
        citation: 'Door Handles, Spanners & Electric Motor Armatures',
        principle:
          'Door handles sit at the far edge to maximise \\(r\\), while DC motors orient coil currents perpendicular to magnetic fields (\\(\\theta = 90^\\circ\\)) for peak torque.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Automotive & Mechanical Calibration Standards',
        type: 'Stakeholder',
        impact:
          'Specify torque-wrench limits in \\(\\text{N m}\\) so wheel nuts and cylinder bolts achieve clamping preload without shearing threads.',
      },
    ],
    nesaFraming: {
      directive: 'Calculate',
      judgement:
        'Always express torque in \\(\\text{N m}\\) (never \\(\\text{J}\\)) and specify rotation sense—clockwise or anticlockwise—in final answers.',
    },
    examPractice: {
      directive: 'Calculate',
      question:
        'A uniform \\(4.0\\text{ m}\\) plank of mass \\(20\\text{ kg}\\) is pivoted at its left end and held horizontal by a cable attached \\(3.0\\text{ m}\\) from the pivot at \\(30^\\circ\\) above the plank. Calculate the tension in the cable. (4 marks)',
      marks: 4,
      scaffold: [
        'Weight acts at the midpoint (\\(r_w = 2.0\\text{ m}\\)): clockwise torque \\(\\tau_w = 2.0 \\times (20 \\times 9.8) = 392\\text{ N m}\\).',
        'Cable pulls at \\(r_T = 3.0\\text{ m}\\) at \\(\\theta = 30^\\circ\\): anticlockwise torque \\(\\tau_T = 3.0 \\times T \\sin 30^\\circ = 1.5\\,T\\).',
        'Equate \\(\\Sigma\\tau_{\\text{ACW}} = \\Sigma\\tau_{\\text{CW}} \\implies 1.5\\,T = 392 \\implies T = 261\\text{ N}\\).',
      ],
    },
  },

  // =========================================================================
  // 3. MOTION IN GRAVITATIONAL FIELDS
  // =========================================================================
  {
    id: 'phys-m5-universal-gravitation-force',
    code: '3.1',
    groupId: 'gravitational-fields',
    groupTitle: '3. Motion in Gravitational Fields',
    syllabusTitle: 'Newton’s Law of Universal Gravitation (\\(F = \\frac{GMm}{r^2}\\))',
    learnTo:
      'Apply Newton’s Law of Universal Gravitation qualitatively and quantitatively to determine gravitational forces between masses.',
    nesaKeywords: ['Calculate', 'Describe', 'Explain'],
    summary:
      'Every pair of masses in the universe attracts each other with equal and opposite gravitational forces proportional to their mass product and inversely proportional to separation squared.',
    keyConcepts: [
      {
        heading: 'Inverse-Square Universal Gravitation',
        points: [
          'Universal Force Law: Attractive force equals \\(F = \\frac{GMm}{r^2}\\), with \\(G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}\\).',
          'Centre-to-Centre Distance: Separation \\(r\\) measures between centres of mass, meaning orbital radius equals \\(R_{\\text{planet}} + h\\).',
          'Inverse-Square Scaling: Doubling separation quarters gravitational force, while tripling distance cuts force to one-ninth.',
          'Action-Reaction Symmetry: By Newton’s Third Law, Earth pulls the Moon with the exact same force magnitude the Moon exerts on Earth.',
        ],
      },
    ],
    tensionAnalysis:
      'Students frequently substitute surface altitude \\(h\\) instead of total centre-to-centre distance (\\(R + h\\)) for \\(r\\), vastly overestimating gravitational force on satellites.',
    legislationAndInstruments: [
      {
        name: 'Newton’s Law of Universal Gravitation',
        jurisdiction: 'Formula',
        detail:
          '$$F = \\frac{G M m}{r^2}, \\qquad G = 6.67 \\times 10^{-11}\\text{ N m}^2\\text{ kg}^{-2}, \\qquad r = R_{\\text{body}} + h$$',
      },
      {
        name: 'Worked Example — Earth–Satellite Gravitational Force',
        jurisdiction: 'Worked Example',
        detail:
          'A \\(1200\\text{ kg}\\) satellite orbits \\(600\\text{ km}\\) above Earth (\\(M_E = 6.0 \\times 10^{24}\\text{ kg}\\), \\(R_E = 6.37 \\times 10^6\\text{ m}\\)): \\(r = 6.37\\times 10^6 + 0.60\\times 10^6 = 6.97 \\times 10^6\\text{ m}\\). \\(F = \\frac{6.67\\times 10^{-11} \\times 6.0\\times 10^{24} \\times 1200}{(6.97\\times 10^6)^2} = 9.89 \\times 10^3\\text{ N}\\).',
      },
    ],
    cases: [
      {
        citation: 'Cavendish Torsion Balance Experiment (1798)',
        principle:
          'Measured tiny horizontal gravitational twists between lead spheres in a lab to determine \\(G\\) and effectively weigh Earth for the first time.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'CODATA / International Metrology Task Group',
        type: 'Research / Reform',
        impact:
          'Continues refining \\(G\\) precision—currently the least precisely measured fundamental physical constant due to gravity’s weakness at lab scales.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Emphasise that while mutual forces on Earth and a satellite are equal in magnitude, Earth’s huge mass makes its resulting acceleration negligible.',
    },
    examPractice: {
      directive: 'Calculate',
      question:
        'Two spherical asteroids of masses \\(4.0 \\times 10^{12}\\text{ kg}\\) and \\(9.0 \\times 10^{12}\\text{ kg}\\) have centres separated by \\(2.5\\text{ km}\\). Calculate the gravitational force each exerts on the other, and state how the force changes if separation doubles. (3 marks)',
      marks: 3,
      scaffold: [
        'Convert \\(r = 2.5\\text{ km} = 2.5 \\times 10^3\\text{ m}\\).',
        'Compute \\(F = \\frac{6.67\\times 10^{-11} \\times 4.0\\times 10^{12} \\times 9.0\\times 10^{12}}{(2.5\\times 10^3)^2} = 3.84 \\times 10^8\\text{ N}\\).',
        'State via \\(F \\propto \\frac{1}{r^2}\\) that doubling separation reduces the force by a factor of \\(4\\) (to \\(9.60 \\times 10^7\\text{ N}\\)).',
      ],
    },
  },
  {
    id: 'phys-m5-gravitational-field-strength',
    code: '3.2',
    groupId: 'gravitational-fields',
    groupTitle: '3. Motion in Gravitational Fields',
    syllabusTitle:
      'Gravitational field strength (\\(g = \\frac{GM}{r^2}\\)) at the surface and at altitude',
    learnTo:
      'Investigate factors affecting gravitational field strength and predict g at any point in a gravitational field, including planetary surfaces.',
    nesaKeywords: ['Predict', 'Calculate', 'Explain'],
    summary:
      'Gravitational field strength \\(g = \\frac{GM}{r^2}\\) equals the gravitational force per unit mass, pointing radially inward and decaying inversely with distance squared independently of test mass.',
    keyConcepts: [
      {
        heading: 'Radial Field Geometry & Determinants of g',
        points: [
          'Field Strength Definition: Equating \\(F = mg\\) and \\(F = \\frac{GMm}{r^2}\\) defines \\(g = \\frac{F}{m} = \\frac{GM}{r^2}\\) (in \\(\\text{m s}^{-2}\\) or \\(\\text{N kg}^{-1}\\)).',
          'Test Mass Independence: Field strength depends strictly on source mass \\(M\\) and centre distance \\(r\\), never the falling object’s mass \\(m\\).',
          'Radial Vector Lines: Field lines point radially inward toward the mass centre; closer line spacing indicates stronger gravity.',
          'Altitude Ratio Shortcut: Knowing surface gravity \\(g_0\\) lets us find \\(g_h = g_0 \\left(\\frac{R}{R + h}\\right)^2\\) without knowing \\(G\\) or \\(M\\).',
        ],
      },
      {
        heading: 'Local Variations on Earth’s Surface',
        points: [
          'Equatorial Bulge & Spin: Earth’s larger equatorial radius slightly weakens surface \\(g\\) compared to the flattened poles.',
          'Crust Density Anomalies: Dense underground ore bodies locally increase \\(g\\) slightly, enabling geophysical mineral surveys.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Surface Gravitational Field Strength Across Bodies',
      columns: ['Celestial Body', 'Mass & Radius Relative to Earth', 'Surface Field Strength \\(g\\)'],
      rows: [
        ['Earth', '\\(1.00\\,M_E,\\; 1.00\\,R_E\\) (\\(6.371 \\times 10^6\\text{ m}\\)).', '\\(9.81\\text{ m s}^{-2}\\) (varies \\(\\sim 9.78\\text{–}9.83\\) pole-to-equator).'],
        ['Moon', '\\(0.0123\\,M_E,\\; 0.273\\,R_E\\).', '\\(1.62\\text{ m s}^{-2}\\) (\\(\\sim \\tfrac{1}{6}\\) Earth gravity).'],
        ['Jupiter', '\\(317.8\\,M_E,\\; 11.2\\,R_E\\).', '\\(24.8\\text{ m s}^{-2}\\) (\\(\\sim 2.53\\times\\) Earth gravity).'],
      ],
    },
    tensionAnalysis:
      'Astronauts aboard the ISS float in apparent weightlessness even though Earth’s gravitational field strength at \\(400\\text{ km}\\) altitude remains \\(\\sim 89\\%\\) of surface gravity.',
    legislationAndInstruments: [
      {
        name: 'Gravitational Field Strength Formulas',
        jurisdiction: 'Formula',
        detail:
          '$$g = \\frac{F}{m} = \\frac{GM}{r^2}\\; (\\text{N kg}^{-1}\\text{ or m s}^{-2}), \\qquad \\frac{g_2}{g_1} = \\left(\\frac{r_1}{r_2}\\right)^2 = \\left(\\frac{R}{R+h}\\right)^2$$',
      },
      {
        name: 'Worked Example — Gravity Aboard the International Space Station',
        jurisdiction: 'Worked Example',
        detail:
          'At ISS altitude \\(h = 408\\text{ km}\\) (\\(R_E = 6371\\text{ km}\\), \\(g_0 = 9.80\\text{ m s}^{-2}\\)): \\(r = 6371 + 408 = 6779\\text{ km}\\). \\(g_{\\text{ISS}} = 9.80 \\times \\left(\\frac{6371}{6779}\\right)^2 = 8.66\\text{ m s}^{-2}\\) (\\(\\sim 88.3\\%\\) of surface gravity).',
      },
    ],
    cases: [
      {
        citation: 'GRACE-FO Satellite Gravimetry & Apparent Weightlessness',
        principle:
          'Twin satellites map Earth’s subtle crust and ice-mass gravity variations while experiencing continuous free fall around Earth.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Geoscience Australia Gravity Surveys',
        type: 'Research / Reform',
        impact:
          'Use precision gravimeters to map density variations across mineral basins and monitor sea-level mass redistribution.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Explain orbital weightlessness as continuous free fall where astronaut and spacecraft share identical inward acceleration \\(g\\), reducing normal reaction to zero—not "zero gravity".',
    },
    examPractice: {
      directive: 'Predict',
      question:
        'Planet X has three times Earth’s mass and twice Earth’s radius. Predict the gravitational field strength on Planet X’s surface and explain why astronauts still have weight there. (4 marks)',
      marks: 4,
      scaffold: [
        'Use \\(g = \\frac{GM}{r^2}\\) ratio: \\(g_X = g_E \\left(\\frac{M_X}{M_E}\\right)\\left(\\frac{R_E}{R_X}\\right)^2 = 9.8 \\times 3 \\times \\left(\\frac{1}{2}\\right)^2\\).',
        'Calculate \\(g_X = 9.8 \\times 0.75 = 7.35\\text{ m s}^{-2}\\).',
        'Distinguish mass (intrinsic, unchanged) from weight force \\(W = m g_X\\) acting toward Planet X’s centre.',
      ],
    },
  },
  {
    id: 'phys-m5-orbital-velocity-period',
    code: '3.3',
    groupId: 'gravitational-fields',
    groupTitle: '3. Motion in Gravitational Fields',
    syllabusTitle:
      'Orbital motion — gravitational force, centripetal force, orbital velocity, and orbital period',
    learnTo:
      'Investigate orbital motion of planets and satellites by equating gravitational force to centripetal force.',
    nesaKeywords: ['Derive', 'Calculate', 'Analyse'],
    summary:
      'In circular orbit, universal gravity provides the exact centripetal force needed, fixing orbital speed \\(v = \\sqrt{\\frac{GM}{r}}\\) and period \\(T = 2\\pi\\sqrt{\\frac{r^3}{GM}}\\) solely by central mass and radius.',
    keyConcepts: [
      {
        heading: 'Dynamics of Circular Orbits',
        points: [
          'Gravity as Centripetal Force: Setting \\(\\frac{GMm}{r^2} = \\frac{mv^2}{r}\\) cancels satellite mass \\(m\\) on both sides.',
          'Orbital Speed Equation: Simplifies to \\(v = \\sqrt{\\frac{GM}{r}}\\), showing higher orbits require slower tangential speeds.',
          'Orbital Period Derivation: Substituting \\(v = \\frac{2\\pi r}{T}\\) gives \\(T = 2\\pi\\sqrt{\\frac{r^3}{GM}}\\), scaling with \\(r^{3/2}\\).',
          'Central Mass Measurement: Measuring any moon’s radius \\(r\\) and period \\(T\\) lets astronomers weigh the host planet \\(M\\).',
        ],
      },
    ],
    tensionAnalysis:
      'Contrary to everyday intuition, moving a satellite to a higher orbit slows its orbital speed down because gravity weakens faster than orbital radius grows.',
    legislationAndInstruments: [
      {
        name: 'Circular Orbital Velocity & Period Formulas',
        jurisdiction: 'Formula',
        detail:
          '$$v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}} = \\frac{2\\pi r}{T}, \\qquad T = 2\\pi\\sqrt{\\frac{r^3}{GM}}, \\qquad a_c = g = \\frac{GM}{r^2}$$',
      },
      {
        name: 'Worked Example — Weighing Jupiter Using Io’s Orbit',
        jurisdiction: 'Worked Example',
        detail:
          'Jupiter’s moon Io orbits at \\(r = 4.22 \\times 10^8\\text{ m}\\) with period \\(T = 1.528 \\times 10^5\\text{ s}\\) (\\(1.77\\text{ days}\\)). Orbital speed \\(v = \\frac{2\\pi(4.22\\times 10^8)}{1.528\\times 10^5} = 1.74 \\times 10^4\\text{ m s}^{-1}\\). Jupiter mass \\(M = \\frac{4\\pi^2 r^3}{GT^2} = 1.90 \\times 10^{27}\\text{ kg}\\).',
      },
    ],
    cases: [
      {
        citation: 'Galilean Moons Weighing Jupiter & Exoplanet Transits',
        principle:
          'Tracking orbital radius and period of moons or exoplanets directly reveals central body mass \\(M\\) without ever visiting the object.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'International Astronomical Union (IAU)',
        type: 'IGO / Body',
        impact:
          'Standardises astrometric orbital parameters used worldwide to compute planetary masses and asteroid trajectories.',
      },
    ],
    nesaFraming: {
      directive: 'Derive',
      judgement:
        'Always begin orbital derivations by explicitly writing \\(F_g = F_c \\implies \\frac{GMm}{r^2} = \\frac{mv^2}{r}\\) before cancelling \\(m\\).',
    },
    examPractice: {
      directive: 'Calculate',
      question:
        'A weather satellite orbits Earth at an altitude of \\(800\\text{ km}\\) (\\(M_E = 6.0 \\times 10^{24}\\text{ kg}\\), \\(R_E = 6.37 \\times 10^6\\text{ m}\\)). Calculate its orbital velocity and orbital period in minutes. (4 marks)',
      marks: 4,
      scaffold: [
        'Compute orbital radius \\(r = 6.37\\times 10^6 + 0.80\\times 10^6 = 7.17 \\times 10^6\\text{ m}\\).',
        'Calculate \\(v = \\sqrt{\\frac{6.67\\times 10^{-11} \\times 6.0\\times 10^{24}}{7.17\\times 10^6}} = 7471\\text{ m s}^{-1}\\).',
        'Compute \\(T = \\frac{2\\pi r}{v} = 6030\\text{ s} = 100.5\\text{ minutes}\\).',
      ],
    },
  },
  {
    id: 'phys-m5-leo-geostationary-orbits',
    code: '3.4',
    groupId: 'gravitational-fields',
    groupTitle: '3. Motion in Gravitational Fields',
    syllabusTitle:
      'Low Earth Orbits (LEO) vs Geostationary Orbits (GEO) — properties and uses',
    learnTo:
      'Predict quantitatively the properties of near-Earth and geostationary satellites and relate orbital characteristics to their practical applications.',
    nesaKeywords: ['Predict', 'Compare', 'Explain'],
    summary:
      'Low Earth orbits deliver high-resolution imaging and low-latency communications despite atmospheric drag, while equatorial geostationary orbits stay fixed over one longitude for continuous broadcast and weather coverage.',
    keyConcepts: [
      {
        heading: 'Low Earth Orbit (LEO) Characteristics & Uses',
        points: [
          'Altitude & Period Band: Spans \\(\\sim 160\\text{–}2000\\text{ km}\\) altitude with rapid \\(\\sim 88\\text{–}125\\text{ min}\\) periods and speeds near \\(7.8\\text{ km s}^{-1}\\).',
          'Imaging & Latency Advantage: Proximity gives crisp optical/radar resolution and minimal signal time delay.',
          'Orbital Decay Drag: Residual upper atmosphere exerts friction, slowly draining mechanical energy and lowering altitude.',
        ],
      },
      {
        heading: 'Geostationary Orbit (GEO) Requirements & Uses',
        points: [
          'Sidereal Period Match: Must orbit in exactly \\(23\\text{ h } 56\\text{ min } 4\\text{ s}\\) (\\(86,164\\text{ s}\\)) to match Earth’s true rotation.',
          'Equatorial & Prograde Plane: Must sit directly above the equator moving west-to-east so ground dishes never track.',
          'Fixed Orbital Radius: Setting \\(T = 86,164\\text{ s}\\) fixes \\(r \\approx 4.22 \\times 10^7\\text{ m}\\) (altitude \\(h \\approx 35,786\\text{ km}\\), speed \\(\\approx 3.07\\text{ km s}^{-1}\\)).',
          'Coverage & Latency Limits: Three satellites cover most populated latitudes, yet high altitude weakens signals and adds \\(\\sim 0.24\\text{ s}\\) latency.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparing Low Earth Orbit (LEO) and Geostationary Orbit (GEO)',
      columns: ['Property', 'Low Earth Orbit (LEO)', 'Geostationary Orbit (GEO)'],
      rows: [
        ['Altitude & Speed', '\\(\\sim 160\\text{–}2000\\text{ km}\\); \\(\\sim 7.5\\text{–}7.8\\text{ km s}^{-1}\\).', '\\(\\sim 35,786\\text{ km}\\); \\(\\sim 3.07\\text{ km s}^{-1}\\).'],
        ['Orbital Period', '\\(\\sim 88\\text{–}125\\text{ minutes}\\) (12–16 orbits/day).', '\\(23\\text{ h } 56\\text{ min}\\) (\\(86,164\\text{ s}\\) — stationary in sky).'],
        ['Plane & Drag', 'Polar/inclined; suffers orbital decay.', 'Equatorial only; virtually zero atmospheric drag.'],
        ['Primary Uses', 'ISS, Earth observation, Starlink.', 'Foxtel/NBN Sky Muster comms, Himawari weather.'],
      ],
    },
    tensionAnalysis:
      'LEO satellites achieve sharp imaging and low ping yet streak across the sky in minutes and decay without reboosts, whereas GEO satellites stay fixed overhead yet suffer weak signals and high launch cost.',
    legislationAndInstruments: [
      {
        name: 'Geostationary Radius Calculation',
        jurisdiction: 'Formula',
        detail:
          '$$r_{\\text{GEO}} = \\sqrt[3]{\\frac{GM_E T^2}{4\\pi^2}} \\approx 4.22 \\times 10^7\\text{ m}\\; (T = 86,164\\text{ s}), \\quad h_{\\text{GEO}} \\approx 35,800\\text{ km}, \\quad v_{\\text{GEO}} \\approx 3.07\\text{ km s}^{-1}$$',
      },
      {
        name: 'Worked Example — Verifying Geostationary Altitude',
        jurisdiction: 'Worked Example',
        detail:
          'Using \\(M_E = 6.0 \\times 10^{24}\\text{ kg}\\), \\(R_E = 6.37 \\times 10^6\\text{ m}\\), \\(T = 86,164\\text{ s}\\): \\(r = \\sqrt[3]{\\frac{6.67\\times 10^{-11} \\times 6.0\\times 10^{24} \\times 86164^2}{4\\pi^2}} = 4.222 \\times 10^7\\text{ m}\\). Altitude \\(h = 4.222\\times 10^7 - 6.37\\times 10^6 = 3.59 \\times 10^7\\text{ m}\\) (\\(35,850\\text{ km}\\); \\(35,786\\text{ km}\\) using exact \\(M_E = 5.972\\times 10^{24}\\text{ kg}\\)).',
      },
    ],
    cases: [
      {
        citation: 'Himawari-9 Weather & Starlink LEO Constellations',
        principle:
          'Japan/Australia’s Himawari-9 stays parked at \\(140.7^\\circ\\text{ E}\\) GEO for continuous cyclone tracking, whereas Starlink deploys thousands of LEO satellites for low-latency internet.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'International Telecommunication Union (ITU)',
        type: 'IGO / Body',
        impact:
          'Allocates scarce orbital slots along the equatorial GEO belt to prevent radio interference and space collisions.',
      },
    ],
    nesaFraming: {
      directive: 'Compare',
      judgement:
        'Distinguish geostationary (strictly equatorial and stationary over one spot) from geosynchronous (\\(24\\text{ h}\\) period at any inclination, tracing a figure-eight in the sky).',
    },
    examPractice: {
      directive: 'Explain',
      question:
        'Explain why geostationary satellites must orbit exclusively above the equator and why polar-orbiting LEO satellites are preferred for bushfire mapping. (5 marks)',
      marks: 5,
      scaffold: [
        'Explain that gravity pulls toward Earth’s centre, so only an equatorial orbital plane stays centred while matching Earth’s rotation axis.',
        'Note that an inclined \\(24\\)-hour orbit oscillates north-south daily, preventing fixed ground dishes.',
        'Explain that polar LEO satellites sweep over every latitude as Earth turns underneath at \\(\\sim 400\\text{–}800\\text{ km}\\), giving high-resolution global bushfire imagery.',
      ],
    },
  },
  {
    id: 'phys-m5-keplers-laws',
    code: '3.5',
    groupId: 'gravitational-fields',
    groupTitle: '3. Motion in Gravitational Fields',
    syllabusTitle:
      'Kepler’s Laws of Planetary Motion — circular and non-circular orbits (\\(\\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}\\))',
    learnTo:
      'Investigate how Kepler’s three laws relate to gravitational forces, angular momentum, and total energy in circular and elliptical orbits.',
    nesaKeywords: ['Investigate', 'Analyse', 'Calculate'],
    summary:
      'Kepler’s three laws describe elliptical orbital paths, equal area sweeping driven by angular momentum conservation, and the universal \\(\\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}\\) ratio governing every body around a common mass.',
    keyConcepts: [
      {
        heading: 'Kepler’s Three Empirical & Newtonian Laws',
        points: [
          'First Law (Ellipses): Every planet orbits along an ellipse with the Sun positioned at one focus.',
          'Second Law (Equal Areas): A radius vector sweeps equal areas in equal times because central gravity exerts zero torque.',
          'Perihelion vs Aphelion Speed: Closer approach converts potential energy into kinetic energy, making planets fastest at perihelion.',
          'Third Law (Harmonic Ratio): Every satellite orbiting central mass \\(M\\) obeys \\(\\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}\\) identically.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Perihelion vs Aphelion in an Elliptical Orbit',
      columns: ['Property', 'Perihelion (Closest Approach)', 'Aphelion (Furthest Point)'],
      rows: [
        ['Gravitational Force', 'Maximum (smallest \\(r\\) in \\(\\frac{GMm}{r^2}\\)).', 'Minimum (largest \\(r\\) in \\(\\frac{GMm}{r^2}\\)).'],
        ['Orbital Speed & Kinetic Energy', 'Maximum speed & \\(K\\); zero radial torque.', 'Minimum speed & \\(K\\).'],
        ['Gravitational Potential Energy', 'Most negative (lowest \\(U\\)).', 'Least negative (highest \\(U\\)).'],
        ['Total Mechanical Energy', 'Constant \\(E = K + U\\) throughout orbit.', 'Identical constant \\(E = K + U\\).'],
      ],
    },
    tensionAnalysis:
      'Students often misread Kepler’s Third Law as matching across different solar systems, forgetting that \\(\\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}\\) changes whenever the central host mass \\(M\\) changes.',
    legislationAndInstruments: [
      {
        name: 'Kepler’s Third Law (Newtonian Form)',
        jurisdiction: 'Formula',
        detail:
          '$$\\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}, \\qquad \\frac{r_1^3}{T_1^2} = \\frac{r_2^3}{T_2^2}\\; (\\text{same central mass } M)$$',
      },
      {
        name: 'Worked Example — Comparing Mars and Earth Using Kepler’s 3rd Law',
        jurisdiction: 'Worked Example',
        detail:
          'Earth orbits the Sun at \\(1.00\\text{ AU}\\) with \\(T = 1.00\\text{ yr}\\). Mars has semi-major axis \\(r = 1.524\\text{ AU} \\implies T_{\\text{Mars}} = \\sqrt{1.524^3} = \\sqrt{3.540} = 1.88\\text{ Earth years}\\).',
      },
    ],
    cases: [
      {
        citation: 'Halley’s Comet & Mars’s Elliptical Orbit',
        principle:
          'Gravity pulls obliquely along Halley’s elongated ellipse, accelerating it dramatically toward perihelion while conserving angular momentum \\(L = mvr\\sin\\theta\\) and total energy.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'ESA Gaia & NASA Exoplanet Archive Teams',
        type: 'Research / Reform',
        impact:
          'Apply Kepler’s Third Law across thousands of multi-planet systems to determine host star and exoplanet densities.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'Connect Kepler’s Second Law explicitly to zero gravitational torque (\\(\\tau = rF\\sin 180^\\circ = 0 \\implies\\) angular momentum \\(L\\) conserved) and energy conservation (\\(\\Delta K = -\\Delta U\\)).',
    },
    examPractice: {
      directive: 'Analyse',
      question:
        'Explain why a comet moves fastest at perihelion and slowest at aphelion using both Kepler’s Second Law and conservation of energy. (4 marks)',
      marks: 4,
      scaffold: [
        'State Kepler’s Second Law: equal areas swept in equal times means shorter radius \\(r\\) requires greater tangential speed \\(v\\).',
        'Note central gravity exerts zero torque about the focus, conserving angular momentum (\\(L = mvr_\\perp\\)).',
        'Explain via energy conservation (\\(E = K + U\\)) that \\(U = -\\frac{GMm}{r}\\) is lowest (most negative) at perihelion, forcing \\(K = \\tfrac{1}{2}mv^2\\) to peak.',
      ],
    },
  },
  {
    id: 'phys-m5-gravitational-potential-energy',
    code: '3.6',
    groupId: 'gravitational-fields',
    groupTitle: '3. Motion in Gravitational Fields',
    syllabusTitle:
      'Gravitational potential energy in radial fields (\\(U = -\\frac{GMm}{r}\\))',
    learnTo:
      'Derive and apply radial gravitational potential energy U = -GMm/r and explain why it is negative for bound systems.',
    nesaKeywords: ['Explain', 'Calculate', 'Compare'],
    summary:
      'Setting zero gravitational potential energy at infinite separation makes all bound radial potential energies negative, increasing toward zero as work lifts a mass away from the planet.',
    keyConcepts: [
      {
        heading: 'Radial Potential Energy & Infinity Reference',
        points: [
          'Zero Reference Point: Potential energy is defined as \\(U = 0\\text{ J}\\) at \\(r \\to \\infty\\) where gravitational attraction vanishes.',
          'Why U Is Negative: Since external work must pull a mass outward to reach \\(U = 0\\) at infinity, bound values at finite \\(r\\) satisfy \\(U < 0\\).',
          'Radial Potential Formula: Integrating inward force from infinity gives \\(U = -\\frac{GMm}{r}\\).',
          'Energy Change on Lifting: Raising radius from \\(r_i\\) to \\(r_f\\) increases potential energy by \\(\\Delta U = GMm\\left(\\frac{1}{r_i} - \\frac{1}{r_f}\\right) > 0\\).',
        ],
      },
      {
        heading: 'Comparison with Local Formula \\(\\Delta U = mg\\Delta h\\)',
        points: [
          'Uniform Field Approximation: \\(\\Delta U = mg\\Delta h\\) remains accurate only when \\(\\Delta h \\ll R\\) so \\(g\\) stays effectively constant.',
          'Spacecraft Failure of mgΔh: Over planetary altitudes, weakening gravity means \\(mg\\Delta h\\) vastly overestimates true work required.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Local \\(\\Delta U = mg\\Delta h\\) vs Radial \\(U = -\\frac{GMm}{r}\\)',
      columns: ['Criterion', 'Uniform Model (\\(\\Delta U = mg\\Delta h\\))', 'Universal Radial Model (\\(U = -\\frac{GMm}{r}\\))'],
      rows: [
        ['Zero Reference', 'Arbitrary local floor (\\(h = 0\\)).', 'Fixed universal zero at \\(r = \\infty\\).'],
        ['Gravity Assumption', 'Constant \\(g = 9.8\\text{ m s}^{-2}\\).', 'Inverse-square \\(g = \\frac{GM}{r^2}\\) varying with distance.'],
        ['Validity Domain', 'Near surface where \\(h \\ll R_{\\text{planet}}\\).', 'All distances \\(r \\ge R_{\\text{planet}}\\) out to infinity.'],
      ],
    },
    tensionAnalysis:
      'A larger altitude gives a less negative number (for example moving from \\(-60\\text{ MJ}\\) to \\(-20\\text{ MJ}\\) means \\(\\Delta U = +40\\text{ MJ}\\)), which often confuses students unfamiliar with negative potential wells.',
    legislationAndInstruments: [
      {
        name: 'Radial Gravitational Potential Energy',
        jurisdiction: 'Formula',
        detail:
          '$$U = -\\frac{GMm}{r}, \\qquad W = \\Delta U = U_f - U_i = GMm\\left(\\frac{1}{r_i} - \\frac{1}{r_f}\\right)$$',
      },
      {
        name: 'Worked Example — Lifting a Satellite Payload',
        jurisdiction: 'Worked Example',
        detail:
          'Work to lift \\(m = 500\\text{ kg}\\) from Earth’s surface (\\(r_i = 6.37\\times 10^6\\text{ m}\\)) to \\(r_f = 1.274\\times 10^7\\text{ m}\\) (\\(2R_E\\)): \\(U_i = -3.14\\times 10^{10}\\text{ J}\\); \\(U_f = -1.57\\times 10^{10}\\text{ J}\\); \\(\\Delta U = U_f - U_i = +1.57 \\times 10^{10}\\text{ J}\\).',
      },
    ],
    cases: [
      {
        citation: 'Rocket Staging & Gravity Well Diagrams',
        principle:
          'Planetary gravity acts like an inverted potential funnel; climbing halfway out in radius (\\(R_E\\) to \\(2R_E\\)) already climbs half the total energy needed to reach infinity.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Aerospace Mission Launch Analysts',
        type: 'Stakeholder',
        impact:
          'Budget propellant \\(\\Delta v\\) budgets against true radial \\(\\Delta U\\) curves rather than constant-\\(g\\) approximations.',
      },
    ],
    nesaFraming: {
      directive: 'Explain',
      judgement:
        'Explain negative \\(U\\) in two crisp steps: \\(U = 0\\) is chosen at infinity where \\(F_g = 0\\), and positive work must be added to escape outward, so bound states below infinity sit below zero.',
    },
    examPractice: {
      directive: 'Explain',
      question:
        'Explain why gravitational potential energy is defined as zero at infinite distance and takes negative values near Earth, and calculate \\(\\Delta U\\) when a \\(200\\text{ kg}\\) probe rises from \\(r = R_E\\) to \\(r = 3R_E\\). (4 marks)',
      marks: 4,
      scaffold: [
        'Explain that \\(U = 0\\) is placed at \\(r \\to \\infty\\) because gravitational force decays to zero there, giving a universal reference.',
        'State that gravity is purely attractive, so positive external work is needed to separate masses to zero energy—making finite separations negative.',
        'Calculate \\(\\Delta U = GM_E m\\left(\\frac{1}{R_E} - \\frac{1}{3R_E}\\right) = \\frac{2}{3}\\frac{GM_E m}{R_E} = +8.38 \\times 10^9\\text{ J}\\).',
      ],
    },
  },
  {
    id: 'phys-m5-escape-velocity',
    code: '3.7',
    groupId: 'gravitational-fields',
    groupTitle: '3. Motion in Gravitational Fields',
    syllabusTitle: 'Escape velocity — derivation and applications (\\(v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}\\))',
    learnTo:
      'Quantitatively derive escape velocity using conservation of mechanical energy and apply it across celestial bodies.',
    nesaKeywords: ['Derive', 'Calculate', 'Explain'],
    summary:
      'Escape velocity is the minimum unpowered launch speed required at radius \\(r\\) so initial kinetic energy cancels negative gravitational potential energy, allowing an object to coast to infinity.',
    keyConcepts: [
      {
        heading: 'Energy Conservation Derivation & Properties',
        points: [
          'Minimum Escape Condition: At \\(r \\to \\infty\\), both \\(U_f = 0\\) and minimum residual speed \\(v_f = 0\\), making total energy zero.',
          'Conservation Equation: Equating \\(\\tfrac{1}{2}m v_{\\text{esc}}^2 - \\frac{GMm}{r} = 0\\) directly yields \\(v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}\\).',
          'Mass & Direction Independence: Projectile mass \\(m\\) cancels completely, and launch angle (avoiding ground) does not change \\(v_{\\text{esc}}\\).',
          'Orbital Speed Ratio: Escape speed from radius \\(r\\) is always \\(\\sqrt{2}\\) (\\(\\approx 1.414\\)) times circular orbital speed at \\(r\\).',
        ],
      },
      {
        heading: 'Atmospheric & Launch Realities',
        points: [
          'Planetary Atmosphere Retention: Light gases like hydrogen exceed the Moon’s low escape speed (\\(2.37\\text{ km s}^{-1}\\)) and leak into space.',
          'Powered Rockets Exception: Rockets do not need instant \\(v_{\\text{esc}}\\) at liftoff because engines continuously add thrust work.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Comparing Escape Velocity and Orbital Velocity at Radius \\(r\\)',
      columns: ['Property', 'Circular Orbital Velocity', 'Escape Velocity'],
      rows: [
        ['Formula', '\\(v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}}\\).', '\\(v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}} = \\sqrt{2}\\,v_{\\text{orb}}\\).'],
        ['Total Mechanical Energy', '\\(E = -\\frac{GMm}{2r} < 0\\) (bound).', '\\(E = 0\\text{ J}\\) (just unbound, reaches \\(\\infty\\)).'],
        ['Earth Surface Value', '\\(\\sim 7.9\\text{ km s}^{-1}\\) (ignoring air drag).', '\\(\\sim 11.2\\text{ km s}^{-1}\\) (ignoring air drag).'],
      ],
    },
    tensionAnalysis:
      'A projectile fired straight up at \\(11.2\\text{ km s}^{-1}\\) from Earth’s surface would vaporise or stall in dense atmosphere—real spacecraft escape gradually using sustained staged thrust.',
    legislationAndInstruments: [
      {
        name: 'Escape Velocity Derivation & Ratio',
        jurisdiction: 'Formula',
        detail:
          '$$K_i + U_i = 0 \\implies \\tfrac{1}{2}mv_{\\text{esc}}^2 - \\frac{GMm}{r} = 0 \\implies v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}} = \\sqrt{2gr} = \\sqrt{2}\\,v_{\\text{orb}}$$',
      },
      {
        name: 'Worked Example — Earth & Moon Escape Speeds',
        jurisdiction: 'Worked Example',
        detail:
          'Earth (\\(M = 6.0\\times 10^{24}\\text{ kg}\\), \\(R = 6.37\\times 10^6\\text{ m}\\)): \\(v_{\\text{esc}} = \\sqrt{\\frac{2\\times 6.67\\times 10^{-11}\\times 6.0\\times 10^{24}}{6.37\\times 10^6}} = 1.12\\times 10^4\\text{ m s}^{-1}\\) (\\(11.2\\text{ km s}^{-1}\\)). Moon (\\(M = 7.35\\times 10^{22}\\text{ kg}\\), \\(R = 1.74\\times 10^6\\text{ m}\\)): \\(v_{\\text{esc}} = 2.37\\text{ km s}^{-1}\\).',
      },
    ],
    cases: [
      {
        citation: 'Apollo 11 Lunar Module Liftoff vs Saturn V',
        principle:
          'Because lunar escape speed is only \\(2.37\\text{ km s}^{-1}\\) without air drag, the tiny Apollo ascent engine could lift astronauts directly back to lunar orbit.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'Planetary Atmospheres Researchers',
        type: 'Research / Reform',
        impact:
          'Compare thermal root-mean-square molecular speeds against planetary escape speeds to explain why Earth retains \\(\\text{N}_2\\)/\\(\\text{O}_2\\) while losing \\(\\text{H}_2\\)/\\(\\text{He}\\).',
      },
    ],
    nesaFraming: {
      directive: 'Derive',
      judgement:
        'Explicitly state \\(K_f = 0\\) and \\(U_f = 0\\) at \\(r \\to \\infty\\) as boundary conditions when deriving \\(v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}\\).',
    },
    examPractice: {
      directive: 'Derive',
      question:
        'Using conservation of mechanical energy, derive \\(v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}\\) and calculate Earth’s escape velocity from an altitude of \\(500\\text{ km}\\). (4 marks)',
      marks: 4,
      scaffold: [
        'State \\(E_i = E_f\\) with boundary condition \\(K_f = 0\\) and \\(U_f = 0\\) at \\(r \\to \\infty\\).',
        'Write \\(\\tfrac{1}{2}mv_{\\text{esc}}^2 - \\frac{GMm}{r} = 0\\) and rearrange to obtain \\(v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}\\).',
        'Substitute \\(r = 6.37\\times 10^6 + 5.0\\times 10^5 = 6.87\\times 10^6\\text{ m}\\) to get \\(v_{\\text{esc}} = 1.08 \\times 10^4\\text{ m s}^{-1}\\) (\\(10.8\\text{ km s}^{-1}\\)).',
      ],
    },
  },
  {
    id: 'phys-m5-orbital-energy-transfers',
    code: '3.8',
    groupId: 'gravitational-fields',
    groupTitle: '3. Motion in Gravitational Fields',
    syllabusTitle:
      'Total orbital energy (\\(E = -\\frac{GMm}{2r}\\)) and energy changes during orbital transfers',
    learnTo:
      'Derive total energy of a satellite in circular orbit and analyse work, kinetic, and potential energy changes when moving between orbits.',
    nesaKeywords: ['Derive', 'Analyse', 'Calculate'],
    summary:
      'Total mechanical energy of a circular orbit equals \\(E = -\\frac{GMm}{2r}\\), so climbing to a higher orbit increases total energy by \\(\\Delta E\\) while paradoxically reducing kinetic energy.',
    keyConcepts: [
      {
        heading: 'Total Energy of a Bound Circular Orbit',
        points: [
          'Orbital Kinetic Energy: Substituting \\(v^2 = \\frac{GM}{r}\\) into \\(\\tfrac{1}{2}mv^2\\) gives \\(K = +\\frac{GMm}{2r}\\).',
          'Total Mechanical Energy: Adding \\(K = +\\frac{GMm}{2r}\\) and \\(U = -\\frac{GMm}{r}\\) yields \\(E = -\\frac{GMm}{2r}\\).',
          'Virial Energy Ratios: In circular orbits, total energy always satisfies \\(E = -K = \\tfrac{1}{2}U\\) (\\(< 0\\) for bound systems).',
          'Escape From Orbit: Supplying \\(+\\frac{GMm}{2r}\\) of thruster work raises total energy from \\(-\\frac{GMm}{2r}\\) to \\(0\\text{ J}\\).',
        ],
      },
      {
        heading: 'Moving Between Orbits & Atmospheric Drag Paradox',
        points: [
          'Raising Orbit (\\(r_1 \\to r_2\\)): Requires positive thruster work \\(W = \\Delta E = GMm\\left(\\frac{1}{2r_1} - \\frac{1}{2r_2}\\right) > 0\\).',
          'Higher Orbit Energy Shift: Potential energy climbs twice as much as kinetic energy falls, yielding net positive \\(\\Delta E\\).',
          'Orbital Decay Paradox: Drag removes total energy (\\(E\\) becomes more negative), dropping altitude and speeding up the satellite.',
        ],
      },
    ],
    comparisonTable: {
      title: 'Energy Shifts When Transferring to a Higher Circular Orbit (\\(r_2 > r_1\\))',
      columns: ['Energy Quantity', 'Formula', 'Change When Moving Higher (\\(r_2 > r_1\\))'],
      rows: [
        ['Kinetic Energy (\\(K\\))', '\\(+\\frac{GMm}{2r}\\)', 'Decreases (\\(\\Delta K < 0\\); satellite orbits slower).'],
        ['Potential Energy (\\(U\\))', '\\(-\\frac{GMm}{r}\\)', 'Increases significantly (\\(\\Delta U = -2\\Delta K > 0\\)).'],
        ['Total Energy (\\(E = K + U\\))', '\\(-\\frac{GMm}{2r}\\)', 'Increases (\\(W_{\\text{thrusters}} = \\Delta E = +\\tfrac{1}{2}\\Delta U > 0\\)).'],
      ],
    },
    tensionAnalysis:
      'Atmospheric drag does negative work and lowers a satellite’s total energy, yet gravitational conversion speeds the satellite up as it spirals down into lower, faster orbits.',
    legislationAndInstruments: [
      {
        name: 'Circular Orbital Energy & Transfer Work Formulas',
        jurisdiction: 'Formula',
        detail:
          '$$K = \\frac{GMm}{2r}, \\quad U = -\\frac{GMm}{r}, \\quad E = -\\frac{GMm}{2r} = -K = \\tfrac{1}{2}U, \\quad W = \\Delta E = GMm\\left(\\frac{1}{2r_1} - \\frac{1}{2r_2}\\right)$$',
      },
      {
        name: 'Worked Example — Raising a 400 kg Satellite Orbit',
        jurisdiction: 'Worked Example',
        detail:
          'Shifting \\(m = 400\\text{ kg}\\) from \\(r_1 = 7.0\\times 10^6\\text{ m}\\) to \\(r_2 = 1.4\\times 10^7\\text{ m}\\) around Earth (\\(GM_E = 4.00\\times 10^{14}\\)): \\(E_1 = -1.14\\times 10^{10}\\text{ J}\\); \\(E_2 = -5.71\\times 10^9\\text{ J}\\). Thruster work \\(W = \\Delta E = +5.71 \\times 10^9\\text{ J}\\), while \\(K\\) falls by \\(5.71\\times 10^9\\text{ J}\\) and \\(U\\) rises by \\(1.14\\times 10^{10}\\text{ J}\\).',
      },
    ],
    cases: [
      {
        citation: 'ISS Periodic Reboost Burns & Hohmann Transfers',
        principle:
          'Progress and Cygnus spacecraft fire prograde thrusters periodically to inject positive \\(\\Delta E\\) and counteract upper-atmosphere orbital decay.',
      },
    ],
    nonLegalResponses: [
      {
        actor: 'NASA & Australian Space Agency Mission Control',
        type: 'IGO / Body',
        impact:
          'Execute two-impulse Hohmann transfer burns at perigee and apogee to move satellites between LEO and GEO with minimal propellant.',
      },
    ],
    nesaFraming: {
      directive: 'Analyse',
      judgement:
        'A Band 6 orbital decay explanation tracks all three curves—\\(E\\) drops via drag heat, \\(r\\) falls, \\(U\\) becomes more negative by \\(2|\\Delta E|\\), and \\(K\\) rises by \\(|\\Delta E|\\).',
    },
    examPractice: {
      directive: 'Analyse',
      question:
        'A \\(600\\text{ kg}\\) satellite in Low Earth Orbit slowly loses altitude due to atmospheric drag. Derive \\(E = -\\frac{GMm}{2r}\\) and analyse what happens to its potential energy, kinetic energy, speed, and total energy. (5 marks)',
      marks: 5,
      scaffold: [
        'Substitute \\(v^2 = \\frac{GM}{r}\\) into \\(K = \\tfrac{1}{2}mv^2 = \\frac{GMm}{2r}\\) and sum with \\(U = -\\frac{GMm}{r}\\) to obtain \\(E = -\\frac{GMm}{2r}\\).',
        'Explain drag converts mechanical energy into heat, lowering total energy \\(E\\) (making it more negative) so \\(r\\) decreases.',
        'Show as \\(r\\) drops, \\(U\\) becomes more negative while \\(K = \\frac{GMm}{2r}\\) and orbital speed \\(v = \\sqrt{\\frac{GM}{r}}\\) both increase.',
      ],
    },
  },
];
