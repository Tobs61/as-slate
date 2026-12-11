import { McqQuestion } from '../types/syllabus';

export const PHYSICS_M5_MCQS: McqQuestion[] = [
  // 1.1 Resolving projectile motion into horizontal and vertical components
  {
    id: 'phys-m5-mcq-1',
    dotPointId: 'phys-m5-projectile-components',
    question:
      'Under idealised projectile motion assumptions (zero air resistance, constant \\(g = 9.8\\text{ m s}^{-2}\\)), which quantity remains constant throughout the entire flight?',
    options: [
      'Vertical velocity \\(v_y\\)',
      'Total scalar speed \\(v\\)',
      'Angle of the velocity vector',
      'Horizontal velocity \\(u_x = u\\cos\\theta\\)',
    ],
    correctIndex: 3,
    explanation:
      'Because air resistance is neglected, net horizontal force and horizontal acceleration are zero, keeping \\(u_x = u\\cos\\theta\\) constant.',
  },
  {
    id: 'phys-m5-mcq-2',
    dotPointId: 'phys-m5-projectile-components',
    question:
      'A ball is projected at \\(20.0\\text{ m s}^{-1}\\) at \\(60^\\circ\\) above level ground. Neglecting air drag, what are its speed and acceleration magnitude at the very top of its trajectory?',
    options: [
      'Speed \\(= 0\\text{ m s}^{-1}\\), acceleration \\(= 0\\text{ m s}^{-2}\\)',
      'Speed \\(= 10.0\\text{ m s}^{-1}\\), acceleration \\(= 0\\text{ m s}^{-2}\\)',
      'Speed \\(= 10.0\\text{ m s}^{-1}\\), acceleration \\(= 9.8\\text{ m s}^{-2}\\) downward',
      'Speed \\(= 17.3\\text{ m s}^{-1}\\), acceleration \\(= 9.8\\text{ m s}^{-2}\\) downward',
    ],
    correctIndex: 2,
    explanation:
      'At the apex, \\(v_y = 0\\) while horizontal speed stays \\(u_x = 20.0\\cos 60^\\circ = 10.0\\text{ m s}^{-1}\\), and gravity still provides \\(9.8\\text{ m s}^{-2}\\) downward.',
  },
  {
    id: 'phys-m5-mcq-3',
    dotPointId: 'phys-m5-projectile-components',
    question:
      'In Galileo’s drop-and-launch demonstration, Ball A is dropped from rest at height \\(h\\) while identical Ball B is fired horizontally at \\(15\\text{ m s}^{-1}\\) from the same height. Ignoring air resistance, which hits the flat floor first?',
    options: [
      'Ball A, because it travels a shorter straight path',
      'Ball B, because its horizontal speed boosts downward force',
      'Both hit simultaneously because vertical motion is independent of horizontal velocity',
      'Neither hits at the same time unless their masses differ',
    ],
    correctIndex: 2,
    explanation:
      'Horizontal and vertical components are independent; both balls start with \\(u_y = 0\\) and accelerate downward at \\(9.8\\text{ m s}^{-2}\\) over height \\(h\\).',
  },

  // 1.2 Deriving projectile equations — symmetrical level ground
  {
    id: 'phys-m5-mcq-4',
    dotPointId: 'phys-m5-projectile-deriving-symmetrical',
    question:
      'A projectile is launched from flat ground at \\(19.6\\text{ m s}^{-1}\\) at \\(30^\\circ\\) above the horizontal (\\(g = 9.8\\text{ m s}^{-2}\\)). What are its total time of flight \\(T\\) and maximum height \\(H\\)?',
    options: [
      '\\(T = 1.0\\text{ s},\\; H = 4.9\\text{ m}\\)',
      '\\(T = 2.0\\text{ s},\\; H = 4.9\\text{ m}\\)',
      '\\(T = 2.0\\text{ s},\\; H = 9.8\\text{ m}\\)',
      '\\(T = 4.0\\text{ s},\\; H = 19.6\\text{ m}\\)',
    ],
    correctIndex: 1,
    explanation:
      '\\(u_y = 19.6\\sin 30^\\circ = 9.8\\text{ m s}^{-1}\\). \\(T = \\frac{2u_y}{g} = \\frac{2(9.8)}{9.8} = 2.0\\text{ s}\\); \\(H = \\frac{u_y^2}{2g} = \\frac{9.8^2}{19.6} = 4.9\\text{ m}\\).',
  },
  {
    id: 'phys-m5-mcq-5',
    dotPointId: 'phys-m5-projectile-deriving-symmetrical',
    question:
      'On flat ground with zero air resistance, which launch angle gives the exact same horizontal range as a \\(28^\\circ\\) launch at identical initial speed?',
    options: ['\\(45^\\circ\\)', '\\(56^\\circ\\)', '\\(62^\\circ\\)', '\\(72^\\circ\\)'],
    correctIndex: 2,
    explanation:
      'Complementary angles \\(\\theta\\) and \\((90^\\circ - \\theta)\\) yield equal range because \\(\\sin(2\\theta) = \\sin(180^\\circ - 2\\theta)\\); \\(90^\\circ - 28^\\circ = 62^\\circ\\).',
  },
  {
    id: 'phys-m5-mcq-6',
    dotPointId: 'phys-m5-projectile-deriving-symmetrical',
    question:
      'If a cannon’s launch speed \\(u\\) is doubled while its launch angle on level ground remains unchanged, how does the horizontal range \\(R\\) change (neglecting air drag)?',
    options: [
      'It doubles (\\(2R\\))',
      'It increases by \\(\\sqrt{2}\\)',
      'It quadruples (\\(4R\\))',
      'It increases by a factor of \\(8\\)',
    ],
    correctIndex: 2,
    explanation:
      'From \\(R = \\frac{u^2\\sin(2\\theta)}{g}\\), horizontal range is proportional to \\(u^2\\), so doubling \\(u\\) multiplies \\(R\\) by \\(2^2 = 4\\).',
  },
  {
    id: 'phys-m5-mcq-7',
    dotPointId: 'phys-m5-projectile-deriving-symmetrical',
    question:
      'Which trigonometric identity is used when deriving \\(R = \\frac{u^2\\sin(2\\theta)}{g}\\) from \\(s_x = (u\\cos\\theta) \\times \\frac{2u\\sin\\theta}{g}\\)?',
    options: [
      '\\(\\sin^2\\theta + \\cos^2\\theta = 1\\)',
      '\\(\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}\\)',
      '\\(\\cos(2\\theta) = \\cos^2\\theta - \\sin^2\\theta\\)',
      '\\(2\\sin\\theta\\cos\\theta = \\sin(2\\theta)\\)',
    ],
    correctIndex: 3,
    explanation:
      'Multiplying \\((u\\cos\\theta)\\) by \\(\\frac{2u\\sin\\theta}{g}\\) produces \\(\\frac{u^2}{g}(2\\sin\\theta\\cos\\theta)\\), which simplifies via \\(2\\sin\\theta\\cos\\theta = \\sin(2\\theta)\\).',
  },

  // 1.3 Launch height, asymmetrical trajectories, and final velocity vectors
  {
    id: 'phys-m5-mcq-8',
    dotPointId: 'phys-m5-projectile-asymmetrical-final-velocity',
    question:
      'A ball rolls horizontally off a \\(19.6\\text{ m}\\) high cliff at \\(10.0\\text{ m s}^{-1}\\) (\\(g = 9.8\\text{ m s}^{-2}\\)). How far horizontally from the cliff base does it land?',
    options: ['\\(10.0\\text{ m}\\)', '\\(14.1\\text{ m}\\)', '\\(20.0\\text{ m}\\)', '\\(40.0\\text{ m}\\)'],
    correctIndex: 2,
    explanation:
      'With \\(u_y = 0\\), \\(t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{39.2}{9.8}} = 2.0\\text{ s}\\). Horizontal range \\(= u_x t = 10.0 \\times 2.0 = 20.0\\text{ m}\\).',
  },
  {
    id: 'phys-m5-mcq-9',
    dotPointId: 'phys-m5-projectile-asymmetrical-final-velocity',
    question:
      'For the ball rolling horizontally at \\(10.0\\text{ m s}^{-1}\\) off the \\(19.6\\text{ m}\\) cliff (landing at \\(t = 2.0\\text{ s}\\)), what is its final impact speed just before hitting the ground?',
    options: [
      '\\(10.0\\text{ m s}^{-1}\\)',
      '\\(19.6\\text{ m s}^{-1}\\)',
      '\\(22.0\\text{ m s}^{-1}\\)',
      '\\(29.6\\text{ m s}^{-1}\\)',
    ],
    correctIndex: 2,
    explanation:
      '\\(v_x = 10.0\\text{ m s}^{-1}\\) and \\(v_y = -9.8 \\times 2.0 = -19.6\\text{ m s}^{-1}\\), so \\(v = \\sqrt{10.0^2 + 19.6^2} = \\sqrt{484.16} = 22.0\\text{ m s}^{-1}\\).',
  },
  {
    id: 'phys-m5-mcq-10',
    dotPointId: 'phys-m5-projectile-asymmetrical-final-velocity',
    question:
      'When launching a projectile from the top of a tall cliff onto lower ground at fixed speed \\(u\\), how does the angle for maximum horizontal range compare to \\(45^\\circ\\)?',
    options: [
      'It is strictly greater than \\(45^\\circ\\) to gain extra vertical height',
      'It remains exactly \\(45^\\circ\\) regardless of cliff height',
      'It drops below \\(45^\\circ\\) to exploit higher horizontal velocity over the extended fall time',
      'It equals \\(0^\\circ\\) for every cliff height',
    ],
    correctIndex: 2,
    explanation:
      'Extra drop height already provides extra flight time, so firing slightly below \\(45^\\circ\\) increases \\(u\\cos\\theta\\) and maximises horizontal range.',
  },

  // 1.4 Practical investigation to validate projectile relationships
  {
    id: 'phys-m5-mcq-11',
    dotPointId: 'phys-m5-projectile-practical-validation',
    question:
      'A student varies launch angle \\(\\theta\\) at constant launch speed \\(u\\) and plots measured range \\(R\\) (\\(y\\)-axis) against \\(\\sin(2\\theta)\\) (\\(x\\)-axis). What gradient should the line of best fit have if ideal theory holds?',
    options: ['\\(\\frac{u^2}{g}\\)', '\\(\\frac{g}{u^2}\\)', '\\(\\frac{2u}{g}\\)', '\\(\\frac{u}{2g}\\)'],
    correctIndex: 0,
    explanation:
      'Writing \\(R = \\left(\\frac{u^2}{g}\\right)\\sin(2\\theta)\\) in the form \\(y = mx\\) shows plotting \\(R\\) against \\(\\sin(2\\theta)\\) gives gradient \\(m = \\frac{u^2}{g}\\).',
  },
  {
    id: 'phys-m5-mcq-12',
    dotPointId: 'phys-m5-projectile-practical-validation',
    question:
      'A \\(20\\text{ mm}\\) diameter steel sphere passes through a photogate in \\(0.0080\\text{ s}\\) at launch. What is the sphere’s initial launch speed \\(u\\)?',
    options: [
      '\\(0.16\\text{ m s}^{-1}\\)',
      '\\(1.25\\text{ m s}^{-1}\\)',
      '\\(2.50\\text{ m s}^{-1}\\)',
      '\\(4.00\\text{ m s}^{-1}\\)',
    ],
    correctIndex: 2,
    explanation:
      'Convert diameter to \\(0.020\\text{ m}\\); speed \\(u = \\frac{d}{\\Delta t} = \\frac{0.020}{0.0080} = 2.50\\text{ m s}^{-1}\\).',
  },
  {
    id: 'phys-m5-mcq-13',
    dotPointId: 'phys-m5-projectile-practical-validation',
    question:
      'Why is a small dense steel sphere preferred over a light table-tennis ball in a classroom projectile validation investigation?',
    options: [
      'Steel spheres experience stronger air resistance that slows horizontal motion',
      'Steel spheres accelerate faster vertically than \\(g = 9.8\\text{ m s}^{-2}\\)',
      'Steel spheres eliminate the need to repeat trials for reliability',
      'Higher mass-to-area ratio minimises aerodynamic drag relative to weight, improving validity',
    ],
    correctIndex: 3,
    explanation:
      'Dense small steel spheres make air drag negligible compared to \\(mg\\), closely matching the zero-drag assumption.',
  },

  // 1.5 Solving projectile problems and real-world deviations from ideal models
  {
    id: 'phys-m5-mcq-14',
    dotPointId: 'phys-m5-projectile-problem-solving-models',
    question:
      'A ball is kicked at \\(20.0\\text{ m s}^{-1}\\) at \\(45^\\circ\\) above level ground (\\(u_x = u_y = 14.14\\text{ m s}^{-1}\\), \\(g = 9.8\\text{ m s}^{-2}\\)). At what height does it pass a vertical wall \\(28.28\\text{ m}\\) horizontally from the kick?',
    options: ['\\(4.90\\text{ m}\\)', '\\(8.68\\text{ m}\\)', '\\(14.14\\text{ m}\\)', '\\(19.60\\text{ m}\\)'],
    correctIndex: 1,
    explanation:
      'Time to wall \\(t = \\frac{28.28}{14.14} = 2.00\\text{ s}\\); height \\(y = 14.14(2.00) - 4.9(2.00)^2 = 28.28 - 19.60 = 8.68\\text{ m}\\).',
  },
  {
    id: 'phys-m5-mcq-15',
    dotPointId: 'phys-m5-projectile-problem-solving-models',
    question:
      'Compared to an ideal vacuum trajectory with the same launch velocity, how does air resistance alter a real projectile’s path?',
    options: [
      'Increases maximum height and produces a shallower landing angle',
      'Leaves range unchanged while lowering impact speed',
      'Makes horizontal velocity increase as the projectile falls',
      'Lowers maximum height, shortens range, and makes the descent steeper than the ascent',
    ],
    correctIndex: 3,
    explanation:
      'Drag opposes instantaneous motion continuously, shrinking apex height and range while decaying \\(v_x\\) so the falling branch is steeper.',
  },
  {
    id: 'phys-m5-mcq-16',
    dotPointId: 'phys-m5-projectile-problem-solving-models',
    question:
      'Why does air resistance shift the angle of maximum level range below \\(45^\\circ\\)?',
    options: [
      'Lower angles give shorter flight times, reducing cumulative horizontal speed loss from drag',
      'Gravity weakens at launch angles below \\(45^\\circ\\)',
      'Air drag pushes upward on projectiles launched below \\(45^\\circ\\)',
      'Horizontal velocity becomes independent of launch angle in air',
    ],
    correctIndex: 0,
    explanation:
      'A slightly flatter launch starts with larger \\(u\\cos\\theta\\) and spends less time decelerating in air, yielding greater real range.',
  },

  // 2.1 Uniform circular motion kinematics
  {
    id: 'phys-m5-mcq-17',
    dotPointId: 'phys-m5-ucm-kinematics',
    question:
      'An object moves in a horizontal circle of radius \\(2.0\\text{ m}\\) with a constant period of \\(2.0\\text{ s}\\). What are its angular velocity \\(\\omega\\) and centripetal acceleration \\(a_c\\)?',
    options: [
      '\\(\\omega = 1.57\\text{ rad s}^{-1},\\; a_c = 4.9\\text{ m s}^{-2}\\)',
      '\\(\\omega = 3.14\\text{ rad s}^{-1},\\; a_c = 19.7\\text{ m s}^{-2}\\)',
      '\\(\\omega = 6.28\\text{ rad s}^{-1},\\; a_c = 39.5\\text{ m s}^{-2}\\)',
      '\\(\\omega = 3.14\\text{ rad s}^{-1},\\; a_c = 9.9\\text{ m s}^{-2}\\)',
    ],
    correctIndex: 1,
    explanation:
      '\\(\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{2.0} = \\pi = 3.14\\text{ rad s}^{-1}\\); \\(a_c = r\\omega^2 = 2.0 \\times \\pi^2 = 19.7\\text{ m s}^{-2}\\) toward the centre.',
  },
  {
    id: 'phys-m5-mcq-18',
    dotPointId: 'phys-m5-ucm-kinematics',
    question:
      'Why does a satellite moving at constant speed in a circular orbit have non-zero acceleration?',
    options: [
      'Its velocity vector changes direction continuously, producing inward \\(\\Delta\\vec{v}\\)',
      'Its mass increases continuously along the orbit',
      'Its angular velocity increases every quarter revolution',
      'Tangential velocity points directly toward the centre',
    ],
    correctIndex: 0,
    explanation:
      'Velocity is a vector; continuous turning changes velocity direction so \\(\\Delta\\vec{v} = \\vec{v}_2 - \\vec{v}_1\\) points radially inward.',
  },
  {
    id: 'phys-m5-mcq-19',
    dotPointId: 'phys-m5-ucm-kinematics',
    question:
      'Two riders sit on a rotating merry-go-round turning at steady angular velocity \\(\\omega\\): Rider P sits at radius \\(r\\) and Rider Q sits at radius \\(2r\\). How does Q’s centripetal acceleration compare to P’s?',
    options: [
      'Half as large (\\(0.5\\,a_P\\))',
      'Identical (\\(a_P\\))',
      'Twice as large (\\(2\\,a_P\\))',
      'Four times as large (\\(4\\,a_P\\))',
    ],
    correctIndex: 2,
    explanation:
      'Both riders share the same \\(\\omega\\); using \\(a_c = r\\omega^2\\), doubling radius \\(r\\) doubles centripetal acceleration.',
  },

  // 2.2 Centripetal force and investigations
  {
    id: 'phys-m5-mcq-20',
    dotPointId: 'phys-m5-ucm-centripetal-force-investigations',
    question:
      'A \\(2.0\\text{ kg}\\) puck slides in a frictionless horizontal circle of radius \\(4.0\\text{ m}\\) at a constant speed of \\(6.0\\text{ m s}^{-1}\\). What net centripetal force acts on the puck?',
    options: ['\\(3.0\\text{ N}\\)', '\\(9.0\\text{ N}\\)', '\\(18\\text{ N}\\)', '\\(36\\text{ N}\\)'],
    correctIndex: 2,
    explanation: '\\(F_c = \\frac{mv^2}{r} = \\frac{2.0 \\times 6.0^2}{4.0} = \\frac{72}{4.0} = 18\\text{ N}\\) inward.',
  },
  {
    id: 'phys-m5-mcq-21',
    dotPointId: 'phys-m5-ucm-centripetal-force-investigations',
    question:
      'In a whirling rubber stopper investigation, the string snaps instantaneously when the stopper is at the northernmost point of an anticlockwise horizontal circle (viewed from above). Which direction does the stopper travel immediately afterward (ignoring gravity)?',
    options: [
      'Directly north (radially outward)',
      'Directly south (radially inward)',
      'Directly west (along the instantaneous tangent)',
      'In a wider spiral curve',
    ],
    correctIndex: 2,
    explanation:
      'In an anticlockwise circle viewed from above, velocity at the north point points west along the tangent; without centripetal force, inertia keeps it moving west.',
  },
  {
    id: 'phys-m5-mcq-22',
    dotPointId: 'phys-m5-ucm-centripetal-force-investigations',
    question:
      'In the glass-tube whirling bung experiment, why is it impossible for the spinning string above the tube to remain strictly horizontal?',
    options: [
      'Centrifugal force pushes the bung upward above the tube',
      'Gravity acts horizontally on the spinning stopper',
      'Air resistance forces the bung to climb above the tube',
      'String tension must retain an upward vertical component \\(T\\sin\\phi = mg\\) to balance the bung’s weight',
    ],
    correctIndex: 3,
    explanation:
      'The bung has downward weight \\(mg\\), so the string must sag at a small angle \\(\\phi\\) below horizontal so \\(T\\sin\\phi\\) balances \\(mg\\).',
  },
  {
    id: 'phys-m5-mcq-23',
    dotPointId: 'phys-m5-ucm-centripetal-force-investigations',
    question:
      'A student whirls a fixed-mass stopper at constant radius \\(r\\) and triples its speed \\(v\\). By what factor does the required centripetal force increase?',
    options: ['\\(3\\) times', '\\(6\\) times', '\\(9\\) times', '\\(27\\) times'],
    correctIndex: 2,
    explanation:
      'From \\(F_c = \\frac{mv^2}{r}\\), centripetal force scales with \\(v^2\\); tripling speed multiplies \\(F_c\\) by \\(3^2 = 9\\).',
  },

  // 2.3 Horizontal bends and masses on strings
  {
    id: 'phys-m5-mcq-24',
    dotPointId: 'phys-m5-ucm-horizontal-bends-strings',
    question:
      'A car enters a flat horizontal curve of radius \\(40.0\\text{ m}\\) where the coefficient of static friction between tyres and road is \\(\\mu_s = 0.40\\) (\\(g = 9.8\\text{ m s}^{-2}\\)). What is the maximum safe speed before skidding?',
    options: [
      '\\(12.5\\text{ m s}^{-1}\\)',
      '\\(6.3\\text{ m s}^{-1}\\)',
      '\\(15.7\\text{ m s}^{-1}\\)',
      '\\(19.8\\text{ m s}^{-1}\\)',
    ],
    correctIndex: 0,
    explanation:
      'Setting \\(\\frac{mv^2}{r} = \\mu_s mg\\) gives \\(v_{\\max} = \\sqrt{\\mu_s g r} = \\sqrt{0.40 \\times 9.8 \\times 40.0} = \\sqrt{156.8} = 12.5\\text{ m s}^{-1}\\).',
  },
  {
    id: 'phys-m5-mcq-25',
    dotPointId: 'phys-m5-ucm-horizontal-bends-strings',
    question:
      'A \\(1.0\\text{ kg}\\) mass on a string swings in a vertical circle of radius \\(2.0\\text{ m}\\). At the lowest point of the circle its speed is \\(4.0\\text{ m s}^{-1}\\) (\\(g = 9.8\\text{ m s}^{-2}\\)). What is the tension in the string at that instant?',
    options: ['\\(1.8\\text{ N}\\)', '\\(8.0\\text{ N}\\)', '\\(9.8\\text{ N}\\)', '\\(17.8\\text{ N}\\)'],
    correctIndex: 3,
    explanation:
      'At the bottom, \\(T - mg = \\frac{mv^2}{r}\\), so \\(T = \\frac{1.0 \\times 4.0^2}{2.0} + (1.0 \\times 9.8) = 8.0 + 9.8 = 17.8\\text{ N}\\).',
  },
  {
    id: 'phys-m5-mcq-26',
    dotPointId: 'phys-m5-ucm-horizontal-bends-strings',
    question:
      'A conical pendulum swings in a horizontal circle of radius \\(1.0\\text{ m}\\) with the string inclined at \\(45^\\circ\\) to the vertical (\\(g = 9.8\\text{ m s}^{-2}\\)). What is the speed of the bob?',
    options: [
      '\\(2.21\\text{ m s}^{-1}\\)',
      '\\(4.43\\text{ m s}^{-1}\\)',
      '\\(9.80\\text{ m s}^{-1}\\)',
      '\\(3.13\\text{ m s}^{-1}\\)',
    ],
    correctIndex: 3,
    explanation:
      'For a conical pendulum, \\(v = \\sqrt{r g \\tan\\theta} = \\sqrt{1.0 \\times 9.8 \\times \\tan 45^\\circ} = \\sqrt{9.8} = 3.13\\text{ m s}^{-1}\\).',
  },

  // 2.4 Banked tracks
  {
    id: 'phys-m5-mcq-27',
    dotPointId: 'phys-m5-ucm-banked-tracks',
    question:
      'A velodrome turn of radius \\(50.0\\text{ m}\\) is banked at \\(30^\\circ\\) to the horizontal (\\(g = 9.8\\text{ m s}^{-2}\\)). What is the frictionless design speed for this curve?',
    options: [
      '\\(11.9\\text{ m s}^{-1}\\)',
      '\\(16.8\\text{ m s}^{-1}\\)',
      '\\(22.1\\text{ m s}^{-1}\\)',
      '\\(29.2\\text{ m s}^{-1}\\)',
    ],
    correctIndex: 1,
    explanation:
      'Design speed \\(v = \\sqrt{rg\\tan\\theta} = \\sqrt{50.0 \\times 9.8 \\times \\tan 30^\\circ} = \\sqrt{282.9} = 16.8\\text{ m s}^{-1}\\).',
  },
  {
    id: 'phys-m5-mcq-28',
    dotPointId: 'phys-m5-ucm-banked-tracks',
    question:
      'Which physical force component supplies the centripetal acceleration of a car travelling at exact design speed on a frictionless banked track?',
    options: [
      'The component of weight acting parallel to the slope',
      'Static friction acting up the slope',
      'An outward centrifugal reaction force',
      'The horizontal component of the normal reaction force, \\(N\\sin\\theta\\)',
    ],
    correctIndex: 3,
    explanation:
      'Tilting the track angles the normal force inward so \\(N\\cos\\theta\\) balances \\(mg\\) and \\(N\\sin\\theta\\) provides horizontal centripetal force \\(\\frac{mv^2}{r}\\).',
  },
  {
    id: 'phys-m5-mcq-29',
    dotPointId: 'phys-m5-ucm-banked-tracks',
    question:
      'If a car rounds a banked track faster than the design speed \\(v = \\sqrt{rg\\tan\\theta}\\), in which direction must static friction act to stop the car sliding off the outer edge?',
    options: [
      'Down the incline (inward toward the turn centre)',
      'Up the incline (outward away from the turn centre)',
      'Vertically upward perpendicular to the ground',
      'Zero friction is needed above design speed',
    ],
    correctIndex: 0,
    explanation:
      'Above design speed, \\(N\\sin\\theta\\) alone is insufficient for \\(\\frac{mv^2}{r}\\), so static friction acts down the incline to supply extra inward radial force.',
  },

  // 2.5 Work done and total energy in uniform circular motion
  {
    id: 'phys-m5-mcq-30',
    dotPointId: 'phys-m5-ucm-work-energy',
    question:
      'A \\(500\\text{ kg}\\) satellite orbits Earth in a perfectly circular orbit while Earth exerts \\(4100\\text{ N}\\) of gravitational force toward the centre. How much work does gravity do on the satellite during one quarter-orbit?',
    options: [
      '\\(0\\text{ J}\\)',
      '\\(4.1 \\times 10^7\\text{ J}\\)',
      '\\(1.6 \\times 10^{10}\\text{ J}\\)',
      '\\(-1.6 \\times 10^{10}\\text{ J}\\)',
    ],
    correctIndex: 0,
    explanation:
      'In a circular orbit, gravitational force is everywhere perpendicular (\\(\\theta = 90^\\circ\\)) to instantaneous displacement, so \\(W = Fs\\cos 90^\\circ = 0\\text{ J}\\).',
  },
  {
    id: 'phys-m5-mcq-31',
    dotPointId: 'phys-m5-ucm-work-energy',
    question:
      'How does the Work-Energy Theorem explain why kinetic energy remains constant in uniform circular motion?',
    options: [
      'Net work equals zero because centripetal force is perpendicular to velocity, making \\(\\Delta K = W_{\\text{net}} = 0\\text{ J}\\)',
      'Centripetal force accelerates speed positively and friction removes equal heat',
      'Potential energy rises to cancel rising kinetic energy',
      'Centripetal force acts parallel to displacement',
    ],
    correctIndex: 0,
    explanation:
      'Because \\(\\vec{F}_c \\perp \\vec{v}\\) at every instant, \\(W_{\\text{net}} = 0\\text{ J}\\), and by the Work-Energy Theorem \\(\\Delta K = W_{\\text{net}} = 0\\text{ J}\\) so speed stays constant.',
  },
  {
    id: 'phys-m5-mcq-32',
    dotPointId: 'phys-m5-ucm-work-energy',
    question:
      'Unlike uniform horizontal circular motion, why does a comet’s kinetic energy change along an eccentric elliptical orbit?',
    options: [
      'Gravity ceases to act near aphelion',
      'Comets violate conservation of mechanical energy',
      'Solar radiation provides constant tangential thrust equal to gravity',
      'Gravitational force has a component parallel to displacement, doing positive work inward and negative work outward',
    ],
    correctIndex: 3,
    explanation:
      'Along an ellipse, the angle between gravity and velocity is not \\(90^\\circ\\) (except at perihelion/aphelion), so gravity does work converting \\(U\\) and \\(K\\).',
  },

  // 2.6 Rotation of mechanical systems and applied torque
  {
    id: 'phys-m5-mcq-33',
    dotPointId: 'phys-m5-torque-mechanical-systems',
    question:
      'A mechanic applies a \\(50\\text{ N}\\) force to the end of a \\(0.40\\text{ m}\\) spanner at an angle of \\(30^\\circ\\) to the handle. What is the magnitude of the applied torque?',
    options: ['\\(10.0\\text{ N m}\\)', '\\(17.3\\text{ N m}\\)', '\\(20.0\\text{ N m}\\)', '\\(125\\text{ N m}\\)'],
    correctIndex: 0,
    explanation: '\\(\\tau = r F\\sin\\theta = 0.40 \\times 50 \\times \\sin 30^\\circ = 20 \\times 0.5 = 10.0\\text{ N m}\\).',
  },
  {
    id: 'phys-m5-mcq-34',
    dotPointId: 'phys-m5-torque-mechanical-systems',
    question:
      'Why are door handles placed near the outer edge opposite the hinges and pushed perpendicular to the door surface?',
    options: [
      'To minimise lever arm \\(r\\) while pushing along \\(\\theta = 0^\\circ\\)',
      'To increase the door’s moment of inertia',
      'To make mechanical work zero as the door swings',
      'To maximise both lever arm \\(r\\) and \\(\\sin\\theta\\) (\\(\\sin 90^\\circ = 1\\)), producing maximum torque \\(\\tau\\) for a given force',
    ],
    correctIndex: 3,
    explanation:
      'From \\(\\tau = rF\\sin\\theta\\), placing the handle at largest \\(r\\) and pushing at \\(90^\\circ\\) maximises turning effect for the smallest effort.',
  },
  {
    id: 'phys-m5-mcq-35',
    dotPointId: 'phys-m5-torque-mechanical-systems',
    question:
      'Which pair of conditions must both hold for a rigid beam to remain in complete static equilibrium?',
    options: [
      '\\(\\Sigma F = 0\\) and \\(\\Sigma\\tau = 0\\)',
      '\\(\\Sigma F \\neq 0\\) and \\(\\Sigma\\tau = 0\\)',
      '\\(\\Sigma F = 0\\) and angular velocity \\(\\omega > 0\\)',
      'Torque measured in Joules equals kinetic energy',
    ],
    correctIndex: 0,
    explanation:
      'Static equilibrium requires both zero net translational force (\\(\\Sigma F = 0\\)) and zero net rotational torque (\\(\\Sigma\\tau = 0\\)).',
  },

  // 3.1 Newton's Law of Universal Gravitation
  {
    id: 'phys-m5-mcq-36',
    dotPointId: 'phys-m5-universal-gravitation-force',
    question:
      'Two masses attract each other with gravitational force \\(F\\) when separated by distance \\(r\\). If one mass is doubled and the centre-to-centre separation is halved to \\(\\frac{r}{2}\\), what is the new gravitational force?',
    options: ['\\(F\\)', '\\(2F\\)', '\\(4F\\)', '\\(8F\\)'],
    correctIndex: 3,
    explanation:
      'From \\(F = \\frac{GMm}{r^2}\\), doubling one mass multiplies \\(F\\) by \\(2\\) while halving \\(r\\) divides by \\((1/2)^2 = 1/4\\), giving \\(2 \\times 4 = 8F\\).',
  },
  {
    id: 'phys-m5-mcq-37',
    dotPointId: 'phys-m5-universal-gravitation-force',
    question:
      'Earth’s mass is roughly \\(81\\) times the Moon’s mass. How does the magnitude of the gravitational force exerted by Earth on the Moon compare to the force exerted by the Moon on Earth?',
    options: [
      'Earth pulls \\(81\\) times harder on the Moon',
      'Earth pulls \\(9\\) times harder on the Moon',
      'Both forces have identical magnitude in opposite directions',
      'The Moon pulls harder because it is smaller',
    ],
    correctIndex: 2,
    explanation:
      'By Newton’s Third Law and \\(F = \\frac{GMm}{r^2}\\), gravitational attraction forms an equal-and-opposite action-reaction pair.',
  },
  {
    id: 'phys-m5-mcq-38',
    dotPointId: 'phys-m5-universal-gravitation-force',
    question:
      'A student calculating the gravitational force on a satellite orbiting \\(400\\text{ km}\\) above Earth substitutes \\(r = 4.0 \\times 10^5\\text{ m}\\) into \\(F = \\frac{GMm}{r^2}\\). Why is this result far too large?',
    options: [
      '\\(G\\) should be negative for orbital altitudes',
      'Universal gravitation applies only to planets, not satellites',
      'Force scales with \\(\\frac{1}{r}\\) rather than \\(\\frac{1}{r^2}\\) above Earth',
      '\\(r\\) must be measured centre-to-centre (\\(R_E + h\\)), not altitude \\(h\\) above the surface alone',
    ],
    correctIndex: 3,
    explanation:
      'Distance \\(r\\) in Newton’s Law of Universal Gravitation is always centre-to-centre: \\(r = R_E + h\\).',
  },

  // 3.2 Gravitational field strength
  {
    id: 'phys-m5-mcq-39',
    dotPointId: 'phys-m5-gravitational-field-strength',
    question:
      'At Earth’s surface (distance \\(R_E\\) from centre), gravitational field strength is \\(9.8\\text{ m s}^{-2}\\). What is the gravitational field strength at an altitude equal to Earth’s radius (\\(h = R_E\\), so \\(r = 2R_E\\))?',
    options: [
      '\\(4.9\\text{ m s}^{-2}\\)',
      '\\(2.45\\text{ m s}^{-2}\\)',
      '\\(1.23\\text{ m s}^{-2}\\)',
      '\\(0\\text{ m s}^{-2}\\)',
    ],
    correctIndex: 1,
    explanation:
      'Since \\(g = \\frac{GM}{r^2}\\), doubling centre distance from \\(R_E\\) to \\(2R_E\\) reduces \\(g\\) by \\((1/2)^2 = 1/4\\): \\(\\frac{9.8}{4} = 2.45\\text{ m s}^{-2}\\).',
  },
  {
    id: 'phys-m5-mcq-40',
    dotPointId: 'phys-m5-gravitational-field-strength',
    question:
      'An exoplanet has twice Earth’s mass (\\(2M_E\\)) and twice Earth’s radius (\\(2R_E\\)). What is the gravitational field strength at its surface?',
    options: [
      '\\(4.9\\text{ m s}^{-2}\\)',
      '\\(9.8\\text{ m s}^{-2}\\)',
      '\\(19.6\\text{ m s}^{-2}\\)',
      '\\(2.45\\text{ m s}^{-2}\\)',
    ],
    correctIndex: 0,
    explanation:
      '\\(g_{\\text{planet}} = g_E \\left(\\frac{M}{M_E}\\right)\\left(\\frac{R_E}{R}\\right)^2 = 9.8 \\times 2 \\times \\left(\\frac{1}{2}\\right)^2 = 4.9\\text{ m s}^{-2}\\).',
  },
  {
    id: 'phys-m5-mcq-41',
    dotPointId: 'phys-m5-gravitational-field-strength',
    question:
      'At the International Space Station’s \\(408\\text{ km}\\) orbit, Earth’s gravitational field strength is still \\(\\sim 8.66\\text{ m s}^{-2}\\). Why do astronauts float in apparent weightlessness?',
    options: [
      'Earth’s atmosphere cancels gravity inside the hull',
      'Both astronauts and the station are in continuous free fall together with zero normal reaction force',
      'Centrifugal force cancels Earth’s mass',
      'Gravitational field lines point radially outward above \\(400\\text{ km}\\)',
    ],
    correctIndex: 1,
    explanation:
      'Astronauts and station share identical centripetal acceleration \\(g = 8.66\\text{ m s}^{-2}\\), eliminating the normal contact force that gives weight sensation.',
  },

  // 3.3 Orbital motion — velocity and period
  {
    id: 'phys-m5-mcq-42',
    dotPointId: 'phys-m5-orbital-velocity-period',
    question:
      'Satellite A orbits Earth in a circle of radius \\(r\\) at speed \\(v_A\\) and period \\(T_A\\). Satellite B orbits in a circle of radius \\(4r\\). What are Satellite B’s orbital speed and period?',
    options: [
      '\\(v_B = \\tfrac{1}{2}v_A,\\; T_B = 8T_A\\)',
      '\\(v_B = \\tfrac{1}{4}v_A,\\; T_B = 4T_A\\)',
      '\\(v_B = 2v_A,\\; T_B = 8T_A\\)',
      '\\(v_B = \\tfrac{1}{2}v_A,\\; T_B = 4T_A\\)',
    ],
    correctIndex: 0,
    explanation:
      '\\(v = \\sqrt{\\frac{GM}{r}}\\) scales as \\(r^{-1/2} \\implies 4^{-1/2} = \\tfrac{1}{2}\\); \\(T = 2\\pi\\sqrt{\\frac{r^3}{GM}}\\) scales as \\(r^{3/2} \\implies 4^{3/2} = 8\\).',
  },
  {
    id: 'phys-m5-mcq-43',
    dotPointId: 'phys-m5-orbital-velocity-period',
    question:
      'A \\(200\\text{ kg}\\) probe and a \\(2000\\text{ kg}\\) space telescope orbit Earth at the exact same circular altitude. How do their orbital speeds compare?',
    options: [
      'The \\(2000\\text{ kg}\\) telescope orbits \\(10\\) times faster',
      'The \\(200\\text{ kg}\\) probe orbits \\(\\sqrt{10}\\) times faster',
      'Both have the exact same orbital speed because satellite mass \\(m\\) cancels in \\(v = \\sqrt{\\frac{GM}{r}}\\)',
      'The telescope must orbit lower to match speed',
    ],
    correctIndex: 2,
    explanation:
      'Equating \\(\\frac{GMm}{r^2} = \\frac{mv^2}{r}\\) cancels satellite mass \\(m\\) on both sides, making \\(v = \\sqrt{\\frac{GM}{r}}\\) independent of satellite mass.',
  },
  {
    id: 'phys-m5-mcq-44',
    dotPointId: 'phys-m5-orbital-velocity-period',
    question:
      'How can astronomers determine the mass of Jupiter without landing a probe on it?',
    options: [
      'Measure Jupiter’s surface colour spectrum',
      'Measure the mass of Io and multiply by \\(100\\)',
      'Use \\(v = u + at\\) for Jupiter’s rotation',
      'Measure the orbital radius \\(r\\) and period \\(T\\) of a moon like Io and solve \\(M = \\frac{4\\pi^2 r^3}{GT^2}\\)',
    ],
    correctIndex: 3,
    explanation:
      'Rearranging \\(T = 2\\pi\\sqrt{\\frac{r^3}{GM}}\\) gives central planet mass \\(M = \\frac{4\\pi^2 r^3}{GT^2}\\) solely from a moon’s orbital \\(r\\) and \\(T\\).',
  },

  // 3.4 LEO vs Geostationary Orbits
  {
    id: 'phys-m5-mcq-45',
    dotPointId: 'phys-m5-leo-geostationary-orbits',
    question:
      'Which set of conditions must a satellite satisfy to remain genuinely geostationary above a single point on Earth?',
    options: [
      'Polar orbit, \\(90\\)-minute period, altitude \\(400\\text{ km}\\)',
      'Equatorial plane, west-to-east prograde direction, sidereal period \\(23\\text{ h } 56\\text{ min}\\) (altitude \\(\\sim 35,786\\text{ km}\\))',
      'Any inclined orbit with period \\(24\\text{ h } 00\\text{ min}\\)',
      'Equatorial orbit travelling east-to-west at \\(7.8\\text{ km s}^{-1}\\)',
    ],
    correctIndex: 1,
    explanation:
      'A geostationary satellite must orbit west-to-east directly above the equator with Earth’s sidereal period of \\(86,164\\text{ s}\\) (\\(\\sim 35,786\\text{ km}\\) altitude).',
  },
  {
    id: 'phys-m5-mcq-46',
    dotPointId: 'phys-m5-leo-geostationary-orbits',
    question:
      'Why are Low Earth Orbit (LEO) constellations such as Starlink preferred over GEO satellites for low-latency internet, despite requiring thousands of satellites?',
    options: [
      'LEO satellites sit much closer (\\(\\sim 550\\text{ km}\\) vs \\(35,786\\text{ km}\\)), drastically cutting signal round-trip delay and power loss',
      'LEO satellites hover permanently stationary over one house',
      'LEO satellites experience zero atmospheric drag',
      'LEO satellites travel slower than GEO satellites',
    ],
    correctIndex: 0,
    explanation:
      'Proximity at \\(\\sim 160\\text{–}2000\\text{ km}\\) gives minimal propagation latency and strong signals, though rapid \\(\\sim 90\\)-minute orbits demand constellations for continuous coverage.',
  },
  {
    id: 'phys-m5-mcq-47',
    dotPointId: 'phys-m5-leo-geostationary-orbits',
    question:
      'Why does a geosynchronous satellite placed in an orbit inclined at \\(30^\\circ\\) to the equator fail to stay stationary above one fixed ground dish?',
    options: [
      'Its orbital speed exceeds escape velocity',
      'It oscillates north and south across the equator in a daily figure-eight relative to Earth’s surface',
      'Earth’s gravity vanishes at \\(30^\\circ\\) latitude',
      'Its period drops to \\(90\\text{ minutes}\\)',
    ],
    correctIndex: 1,
    explanation:
      'Only an equatorial orbital plane remains fixed over one latitude; an inclined \\(24\\)-hour orbit drifts north and south each day.',
  },

  // 3.5 Kepler's Laws of Planetary Motion
  {
    id: 'phys-m5-mcq-48',
    dotPointId: 'phys-m5-keplers-laws',
    question:
      'Planet Alpha orbits a distant star at radius \\(1.0\\text{ AU}\\) with period \\(1.0\\text{ Earth year}\\). Planet Beta orbits the same star in a circular orbit of radius \\(4.0\\text{ AU}\\). What is Planet Beta’s orbital period?',
    options: ['\\(2.0\\text{ years}\\)', '\\(4.0\\text{ years}\\)', '\\(8.0\\text{ years}\\)', '\\(16.0\\text{ years}\\)'],
    correctIndex: 2,
    explanation:
      'By Kepler’s Third Law, \\(\\frac{r_B^3}{T_B^2} = \\frac{r_A^3}{T_A^2} \\implies T_B = \\sqrt{4.0^3} = \\sqrt{64} = 8.0\\text{ years}\\).',
  },
  {
    id: 'phys-m5-mcq-49',
    dotPointId: 'phys-m5-keplers-laws',
    question:
      'Which fundamental conservation law directly underpins Kepler’s Second Law (equal areas swept in equal times)?',
    options: [
      'Conservation of electric charge',
      'Conservation of angular momentum because central gravity exerts zero torque',
      'Conservation of constant linear velocity',
      'Conservation of atmospheric mass',
    ],
    correctIndex: 1,
    explanation:
      'Central gravitational force acts along the radius vector (\\(\\theta = 180^\\circ\\)), producing zero torque (\\(\\tau = 0\\)) and conserving angular momentum \\(L = mvr\\sin\\theta\\).',
  },
  {
    id: 'phys-m5-mcq-50',
    dotPointId: 'phys-m5-keplers-laws',
    question:
      'At perihelion (closest approach to the Sun) compared to aphelion in an elliptical orbit, which statement is correct?',
    options: [
      'Kinetic energy is minimum and potential energy is most negative',
      'Speed and kinetic energy are maximum, while gravitational potential energy is most negative',
      'Total mechanical energy \\(E\\) is greater at perihelion than at aphelion',
      'Orbital speed is identical at both points',
    ],
    correctIndex: 1,
    explanation:
      'Total energy \\(E = K + U\\) stays constant; at minimum \\(r\\) (perihelion), \\(U = -\\frac{GMm}{r}\\) is lowest (most negative), forcing \\(K\\) and speed to peak.',
  },
  {
    id: 'phys-m5-mcq-51',
    dotPointId: 'phys-m5-keplers-laws',
    question:
      'Why does the numerical constant \\(\\frac{r^3}{T^2}\\) for Jupiter’s moons differ from the value of \\(\\frac{r^3}{T^2}\\) for planets orbiting the Sun?',
    options: [
      'Kepler’s Third Law fails for moons',
      'Jupiter’s moons orbit in straight lines',
      'Time \\(T\\) is measured in days instead of years',
      'Because \\(\\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}\\) depends directly on the central host mass \\(M\\)',
    ],
    correctIndex: 3,
    explanation:
      '\\(\\frac{r^3}{T^2}\\) equals \\(\\frac{GM}{4\\pi^2}\\), so its value is fixed only for satellites sharing the same central mass \\(M\\).',
  },

  // 3.6 Gravitational potential energy in radial fields
  {
    id: 'phys-m5-mcq-52',
    dotPointId: 'phys-m5-gravitational-potential-energy',
    question:
      'Why is radial gravitational potential energy \\(U = -\\frac{GMm}{r}\\) negative for a satellite orbiting Earth?',
    options: [
      'Because gravity repels satellites at high altitudes',
      'Because \\(U = 0\\) is defined at infinite distance and positive work must be added to separate bound masses outward to infinity',
      'Because kinetic energy is always negative',
      'Because mass \\(m\\) becomes negative outside Earth’s atmosphere',
    ],
    correctIndex: 1,
    explanation:
      'With \\(U = 0\\) set at \\(r \\to \\infty\\), attractive gravity means finite bound separations sit at lower energy than infinity, giving \\(U < 0\\).',
  },
  {
    id: 'phys-m5-mcq-53',
    dotPointId: 'phys-m5-gravitational-potential-energy',
    question:
      'A probe at radius \\(R_E\\) has potential energy \\(U_i = -6.28 \\times 10^9\\text{ J}\\). How much work is required to lift it slowly to radius \\(2R_E\\)?',
    options: [
      '\\(+3.14 \\times 10^9\\text{ J}\\)',
      '\\(+1.57 \\times 10^9\\text{ J}\\)',
      '\\(-3.14 \\times 10^9\\text{ J}\\)',
      '\\(+6.28 \\times 10^9\\text{ J}\\)',
    ],
    correctIndex: 0,
    explanation:
      'At \\(2R_E\\), \\(U_f = \\tfrac{1}{2}U_i = -3.14 \\times 10^9\\text{ J}\\). Work \\(= \\Delta U = U_f - U_i = -3.14\\times 10^9 - (-6.28\\times 10^9) = +3.14 \\times 10^9\\text{ J}\\).',
  },
  {
    id: 'phys-m5-mcq-54',
    dotPointId: 'phys-m5-gravitational-potential-energy',
    question:
      'Why does the local formula \\(\\Delta U = mg\\Delta h\\) overestimate the work needed to lift a rocket to an altitude of \\(3000\\text{ km}\\)?',
    options: [
      'Because \\(\\Delta U = mg\\Delta h\\) assumes constant \\(g = 9.8\\text{ m s}^{-2}\\), ignoring that gravitational field strength weakens as \\(\\frac{1}{r^2}\\)',
      'Because air drag makes potential energy negative',
      'Because rocket mass increases during ascent',
      'Because \\(U = 0\\) at Earth’s centre',
    ],
    correctIndex: 0,
    explanation:
      '\\(\\Delta U = mg\\Delta h\\) is valid only when \\(h \\ll R_E\\); over \\(3000\\text{ km}\\), weakening gravity requires integrating or using \\(U = -\\frac{GMm}{r}\\).',
  },

  // 3.7 Escape velocity
  {
    id: 'phys-m5-mcq-55',
    dotPointId: 'phys-m5-escape-velocity',
    question:
      'At a given altitude \\(r\\) above a planet, a satellite’s circular orbital speed is \\(7.0\\text{ km s}^{-1}\\). What is the escape velocity from that exact altitude?',
    options: [
      '\\(3.5\\text{ km s}^{-1}\\)',
      '\\(7.0\\text{ km s}^{-1}\\)',
      '\\(9.9\\text{ km s}^{-1}\\)',
      '\\(14.0\\text{ km s}^{-1}\\)',
    ],
    correctIndex: 2,
    explanation:
      'From \\(v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}} = \\sqrt{2}\\,v_{\\text{orb}}\\), escape speed \\(= 7.0 \\times \\sqrt{2} = 9.9\\text{ km s}^{-1}\\).',
  },
  {
    id: 'phys-m5-mcq-56',
    dotPointId: 'phys-m5-escape-velocity',
    question:
      'Which boundary condition at infinite distance \\(r \\to \\infty\\) is used to derive \\(v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}\\) from conservation of mechanical energy?',
    options: [
      '\\(K_f = 0\\) and \\(U_f = 0\\), so total mechanical energy \\(E = 0\\text{ J}\\)',
      '\\(K_f = \\tfrac{1}{2}mv_{\\text{esc}}^2\\) and \\(U_f = -\\frac{GMm}{r}\\)',
      '\\(K_f = -U_f \\neq 0\\)',
      'Acceleration equals \\(9.8\\text{ m s}^{-2}\\) at infinity',
    ],
    correctIndex: 0,
    explanation:
      'Minimum escape means just reaching \\(r \\to \\infty\\) (\\(U_f = 0\\)) with zero residual speed (\\(K_f = 0\\)), setting \\(\\tfrac{1}{2}mv_{\\text{esc}}^2 - \\frac{GMm}{r} = 0\\).',
  },
  {
    id: 'phys-m5-mcq-57',
    dotPointId: 'phys-m5-escape-velocity',
    question:
      'How does the escape velocity of a \\(10,000\\text{ kg}\\) spacecraft from Earth’s surface compare to that of a \\(1\\text{ kg}\\) rock (ignoring air drag)?',
    options: [
      'The spacecraft needs \\(100\\) times greater escape velocity',
      'The rock needs higher escape velocity because it has less inertia',
      'Only powered rockets can escape Earth at \\(11.2\\text{ km s}^{-1}\\)',
      'Both have the exact same escape velocity (\\(\\sim 11.2\\text{ km s}^{-1}\\)) because projectile mass cancels',
    ],
    correctIndex: 3,
    explanation:
      'In \\(\\tfrac{1}{2}mv_{\\text{esc}}^2 = \\frac{GMm}{r}\\), object mass \\(m\\) cancels from both sides, though heavier craft require proportionally more kinetic energy (propellant).',
  },

  // 3.8 Total orbital energy and orbital transfers
  {
    id: 'phys-m5-mcq-58',
    dotPointId: 'phys-m5-orbital-energy-transfers',
    question:
      'A satellite in a stable circular orbit has kinetic energy \\(K = +4.0 \\times 10^9\\text{ J}\\). What are its gravitational potential energy \\(U\\) and total mechanical energy \\(E\\)?',
    options: [
      '\\(U = -4.0 \\times 10^9\\text{ J},\\; E = 0\\text{ J}\\)',
      '\\(U = -8.0 \\times 10^9\\text{ J},\\; E = -4.0 \\times 10^9\\text{ J}\\)',
      '\\(U = -2.0 \\times 10^9\\text{ J},\\; E = +2.0 \\times 10^9\\text{ J}\\)',
      '\\(U = +8.0 \\times 10^9\\text{ J},\\; E = +12.0 \\times 10^9\\text{ J}\\)',
    ],
    correctIndex: 1,
    explanation:
      'For any circular orbit, \\(U = -\\frac{GMm}{r} = -2K = -8.0 \\times 10^9\\text{ J}\\), and total energy \\(E = K + U = -K = -4.0 \\times 10^9\\text{ J}\\).',
  },
  {
    id: 'phys-m5-mcq-59',
    dotPointId: 'phys-m5-orbital-energy-transfers',
    question:
      'The same satellite (initial \\(E_1 = -4.0 \\times 10^9\\text{ J}\\) at radius \\(r_1\\)) is boosted into a circular orbit of double the radius (\\(r_2 = 2r_1\\)). How much net work must its thrusters supply?',
    options: [
      '\\(+2.0 \\times 10^9\\text{ J}\\)',
      '\\(+1.0 \\times 10^9\\text{ J}\\)',
      '\\(+4.0 \\times 10^9\\text{ J}\\)',
      '\\(-2.0 \\times 10^9\\text{ J}\\)',
    ],
    correctIndex: 0,
    explanation:
      'Since \\(E = -\\frac{GMm}{2r}\\), doubling \\(r\\) halves the negative magnitude: \\(E_2 = -2.0 \\times 10^9\\text{ J}\\). Work \\(W = E_2 - E_1 = -2.0\\times 10^9 - (-4.0\\times 10^9) = +2.0 \\times 10^9\\text{ J}\\).',
  },
  {
    id: 'phys-m5-mcq-60',
    dotPointId: 'phys-m5-orbital-energy-transfers',
    question:
      'When upper-atmosphere drag drains total mechanical energy from an unboosted Low Earth Orbit satellite, what happens to its orbital radius and orbital speed?',
    options: [
      'Orbital radius decreases and orbital speed increases',
      'Orbital radius decreases and orbital speed decreases',
      'Orbital radius increases and orbital speed decreases',
      'Both radius and speed stay constant while mass drops',
    ],
    correctIndex: 0,
    explanation:
      'Drag lowers total energy \\(E\\) (more negative), shrinking radius \\(r\\); as \\(r\\) drops, potential energy drops by \\(2|\\Delta E|\\) so kinetic energy \\(K = +\\frac{GMm}{2r}\\) and speed \\(v = \\sqrt{\\frac{GM}{r}}\\) increase.',
  },
  {
    id: 'phys-m5-mcq-61',
    dotPointId: 'phys-m5-orbital-energy-transfers',
    question:
      'A satellite sits in a circular orbit with total mechanical energy \\(E = -2.5 \\times 10^9\\text{ J}\\). What minimum energy must thrusters supply to allow it to escape Earth’s gravity completely?',
    options: [
      '\\(+1.25 \\times 10^9\\text{ J}\\)',
      '\\(+2.5 \\times 10^9\\text{ J}\\)',
      '\\(+5.0 \\times 10^9\\text{ J}\\)',
      '\\(0\\text{ J}\\)',
    ],
    correctIndex: 1,
    explanation:
      'Escape requires raising total mechanical energy to \\(E = 0\\text{ J}\\), so \\(\\Delta E = 0 - (-2.5 \\times 10^9\\text{ J}) = +2.5 \\times 10^9\\text{ J}\\).',
  },
];
