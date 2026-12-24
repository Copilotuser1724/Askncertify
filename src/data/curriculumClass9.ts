import { NCERTChapter } from '../types';

// ==========================================
// CLASS 9 - LATEST NCERT RATIONALISED CURRICULUM (2025-26 & 2026-27)
// Full alignment with CBSE Board & NEP 2020 curriculum guidelines
// ==========================================

export const CLASS_9_CHAPTERS: NCERTChapter[] = [
  // --- MATHEMATICS ---
  {
    id: 'c9-math-1',
    grade: 'Class 9',
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Number Systems',
    keyConcepts: [
      'Irrational Numbers: Definition and representation on the number line (e.g., √2, √3, √5 using spiral method)',
      'Real Numbers and their Decimal Expansions: Terminating, Non-terminating recurring (Rational p/q), Non-terminating non-recurring (Irrational)',
      'Operations on Real Numbers: Closure, Commutative, Associative, Distributive laws',
      'Rationalising the Denominator: Multiplying by conjugate of (a + √b) or (√a + √b)',
      'Laws of Exponents for Real Numbers: a^m × a^n = a^(m+n), (a^m)^n = a^(mn), a^m / a^n = a^(m-n), a^m × b^m = (ab)^m'
    ],
    sampleQuestions: [
      'Express 0.2353535... in the form p/q, where p and q are integers and q ≠ 0.',
      'Rationalise the denominator of: 1 / (7 + 3√2).',
      'Represent √9.3 on the number line geometrically.',
      'Simplify: (64)^(-1/3) × [ (64)^(1/3) - (64)^(2/3) ].'
    ],
    summary: 'Foundations of real numbers, decimal expansions, radical expressions, surds rationalisation, and algebraic exponential laws.'
  },
  {
    id: 'c9-math-2',
    grade: 'Class 9',
    subject: 'Mathematics',
    chapterNumber: 2,
    title: 'Polynomials',
    keyConcepts: [
      'Polynomial in one variable: Degree, Coefficients, Constant polynomial, Zero polynomial',
      'Types of polynomials: Linear (degree 1), Quadratic (degree 2), Cubic (degree 3)',
      'Zeros of a Polynomial: Values of x where P(x) = 0',
      'Remainder Theorem & Factor Theorem: If P(a) = 0, then (x - a) is a factor of P(x)',
      'Factorisation of quadratic polynomials by splitting the middle term and cubic polynomials using trial + factor theorem',
      'Algebraic Identities: (x+y)², (x-y)², x²-y², (x+a)(x+b), (x+y+z)², (x±y)³, x³+y³+z³-3xyz'
    ],
    sampleQuestions: [
      'Factorise by splitting the middle term: 6x² + 17x + 5.',
      'Factorise the cubic polynomial: x³ - 23x² + 142x - 120.',
      'Evaluate without direct calculation using algebraic identity: (103)³ and 99 × 101.',
      'If x + y + z = 0, prove that x³ + y³ + z³ = 3xyz. Hence find the value of (-12)³ + (7)³ + (5)³.'
    ],
    summary: 'Polynomial algebra, zeros, remainder/factor theorems, middle-term splitting, and algebraic identities.'
  },
  {
    id: 'c9-math-3',
    grade: 'Class 9',
    subject: 'Mathematics',
    chapterNumber: 3,
    title: 'Coordinate Geometry',
    keyConcepts: [
      'Cartesian plane: Horizontal axis (x-axis / Abscissa), Vertical axis (y-axis / Ordinate), Origin (0,0)',
      'Four Quadrants: Quadrant I (+,+), Quadrant II (-,+), Quadrant III (-,-), Quadrant IV (+,-)',
      'Plotting ordered pairs (x, y) on the coordinate plane',
      'Coordinates of points lying on axes: (x, 0) on x-axis and (0, y) on y-axis'
    ],
    sampleQuestions: [
      'Write the quadrant or axis on which each of the following points lie: (-2, 4), (3, -1), (-1, 0), (1, 2), (-3, -5), (0, -3).',
      'Plot the points A(1, 4), B(-2, 1), C(3, -2) on a graph sheet and find the figure formed by joining them.'
    ],
    summary: 'Cartesian coordinate system, plotting ordered pairs, sign conventions in four quadrants.'
  },
  {
    id: 'c9-math-4',
    grade: 'Class 9',
    subject: 'Mathematics',
    chapterNumber: 4,
    title: 'Linear Equations in Two Variables',
    keyConcepts: [
      'Standard form: ax + by + c = 0, where a, b, c are real numbers and a, b ≠ 0',
      'A linear equation in two variables has infinitely many solutions',
      'Graph of a linear equation in two variables is a straight line',
      'Equations of lines parallel to x-axis (y = k) and y-axis (x = k)'
    ],
    sampleQuestions: [
      'Express 2x + 3y = 9.355... in the standard form ax + by + c = 0 and indicate the values of a, b, and c.',
      'Find four different solutions of the equation 2x + y = 7.',
      'Draw the graph of the linear equation x + y = 4 on a Cartesian coordinate plane.'
    ],
    summary: 'Bivariate linear equations, parametric solution sets, standard linear graph plotting.'
  },
  {
    id: 'c9-math-5',
    grade: 'Class 9',
    subject: 'Mathematics',
    chapterNumber: 5,
    title: 'Lines and Angles',
    keyConcepts: [
      'Basic terms: Collinear points, Intersecting and non-intersecting lines',
      'Linear Pair Axiom: If a ray stands on a line, the sum of adjacent angles is 180°',
      'Vertically Opposite Angles Theorem: If two lines intersect, vertically opposite angles are equal',
      'Parallel Lines and a Transversal: Corresponding angles axiom, Alternate interior angles theorem, Interior angles on the same side of transversal sum to 180°'
    ],
    sampleQuestions: [
      'In a figure, lines AB and CD intersect at O. If ∠AOC + ∠BOE = 70° and ∠BOD = 40°, find ∠BOE and reflex ∠COE.',
      'If two lines are parallel to the same line, prove that they are parallel to each other.'
    ],
    summary: 'Formal geometric proofs for transversals, linear pair axioms, and parallel line angle relationships.'
  },
  {
    id: 'c9-math-6',
    grade: 'Class 9',
    subject: 'Mathematics',
    chapterNumber: 6,
    title: 'Triangles & Congruence',
    keyConcepts: [
      'Congruence of Triangles: Two figures are congruent if they have identical shape and size',
      'Criteria for Congruence: SAS (Side-Angle-Side), ASA (Angle-Side-Angle), AAS (Angle-Angle-Side), SSS (Side-Side-Side), RHS (Right angle-Hypotenuse-Side)',
      'Isosceles triangle theorems: Angles opposite to equal sides of a triangle are equal; Sides opposite to equal angles are equal',
      'CPCTC: Corresponding Parts of Congruent Triangles are Congruent'
    ],
    sampleQuestions: [
      'In quadrilateral ACBD, AC = AD and AB bisects ∠A. Show that ΔABC ≅ ΔABD. What can you say about BC and BD?',
      'ΔABC is an isosceles triangle with AB = AC. Altitudes BE and CF are drawn to sides AC and AB respectively. Prove that BE = CF.'
    ],
    summary: 'Triangle congruence theorems, axiomatic geometric proofs, and isosceles triangle symmetry.'
  },
  {
    id: 'c9-math-7',
    grade: 'Class 9',
    subject: 'Mathematics',
    chapterNumber: 7,
    title: 'Quadrilaterals & Mid-Point Theorem',
    keyConcepts: [
      'Properties of a Parallelogram: Opposite sides are equal, opposite angles are equal, diagonals bisect each other',
      'Conditions for a quadrilateral to be a parallelogram',
      'Mid-Point Theorem: The line segment joining the mid-points of two sides of a triangle is parallel to the third side and half of it (EF || BC and EF = 1/2 BC)',
      'Converse of Mid-Point Theorem'
    ],
    sampleQuestions: [
      'Show that the diagonals of a square are equal and bisect each other at right angles.',
      'In ΔABC, D, E, and F are respectively the mid-points of sides AB, BC, and CA. Show that ΔABC is divided into four congruent triangles by joining D, E, and F.'
    ],
    summary: 'Parallelogram theorems, special quadrilaterals (Rhombus, Rectangle, Square), and the Mid-Point theorem proofs.'
  },
  {
    id: 'c9-math-8',
    grade: 'Class 9',
    subject: 'Mathematics',
    chapterNumber: 8,
    title: 'Circles',
    keyConcepts: [
      'Equal chords of a circle subtend equal angles at the centre, and its converse',
      'The perpendicular from the centre of a circle to a chord bisects the chord',
      'Equal chords of a circle are equidistant from the centre',
      'Angle subtended by an arc at the centre is double the angle subtended by it at any point on the remaining circle',
      'Angles in the same segment of a circle are equal; Angle in a semicircle is a right angle',
      'Cyclic Quadrilateral: Sum of either pair of opposite angles of a cyclic quadrilateral is 180°'
    ],
    sampleQuestions: [
      'If two intersecting chords of a circle make equal angles with the diameter passing through their point of intersection, prove that the chords are equal.',
      'ABCD is a cyclic quadrilateral in which AC and BD are its diagonals. If ∠DBC = 55° and ∠BAC = 45°, find ∠BCD.'
    ],
    summary: 'Circle theorems: chord properties, subtended angle relationships, semicircle angle proofs, and cyclic quadrilaterals.'
  },
  {
    id: 'c9-math-9',
    grade: 'Class 9',
    subject: 'Mathematics',
    chapterNumber: 9,
    title: "Heron's Formula",
    keyConcepts: [
      'Area of triangle using base and height: Area = 1/2 × base × height',
      "Heron's Formula for any triangle with sides a, b, c: Area = √[s(s - a)(s - b)(s - c)]",
      'Semi-perimeter: s = (a + b + c) / 2',
      'Application to triangles with given ratios of sides and finding altitudes'
    ],
    sampleQuestions: [
      'Find the area of a triangle whose sides are 18 cm, 24 cm, and 30 cm using Heron’s formula. Also find the length of altitude corresponding to the longest side.',
      'The sides of a triangular park are in the ratio 3 : 5 : 7 and its perimeter is 300 m. Find its area.'
    ],
    summary: "Area of scalene triangles using semi-perimeter radical formula without requiring altitude measurements."
  },
  {
    id: 'c9-math-10',
    grade: 'Class 9',
    subject: 'Mathematics',
    chapterNumber: 10,
    title: 'Surface Areas and Volumes',
    keyConcepts: [
      'Right Circular Cone: Curved Surface Area = πrl, Total Surface Area = πr(l + r), Volume = 1/3 πr²h, Slant height l = √(r² + h²)',
      'Sphere: Surface Area = 4πr², Volume = 4/3 πr³',
      'Hemisphere: Curved Surface Area = 2πr², Total Surface Area = 3πr², Volume = 2/3 πr³'
    ],
    sampleQuestions: [
      'The diameter of the base of a cone is 10.5 cm and its slant height is 10 cm. Find its curved surface area.',
      'Find the volume of a sphere whose surface area is 154 cm².',
      'A hemispherical bowl made of brass has inner diameter 10.5 cm. Find the cost of tin-plating it on the inside at the rate of ₹ 16 per 100 cm².'
    ],
    summary: 'Mensuration of 3D solids: curved/total surface areas and capacities of right circular cones, spheres, and hemispheres.'
  },
  {
    id: 'c9-math-11',
    grade: 'Class 9',
    subject: 'Mathematics',
    chapterNumber: 11,
    title: 'Statistics',
    keyConcepts: [
      'Graphical representation of data: Bar graphs, Histograms of uniform width and varying width',
      'Frequency polygons with and without histograms',
      'Class marks = (Upper limit + Lower limit) / 2'
    ],
    sampleQuestions: [
      'Construct a histogram and frequency polygon for the given frequency distribution of marks scored by 50 students.',
      'How does a histogram differ from a bar graph in representation of continuous class intervals?'
    ],
    summary: 'Statistical frequency distributions, histogram constructions for continuous variables, and frequency polygons.'
  },

  // --- SCIENCE ---
  {
    id: 'c9-sci-1',
    grade: 'Class 9',
    subject: 'Science',
    chapterNumber: 1,
    title: 'Matter in Our Surroundings',
    keyConcepts: [
      'Particulate nature of matter: Particles have space between them, move continuously, attract each other',
      'States of matter: Solid (fixed shape/volume), Liquid (no fixed shape, fixed volume), Gas (neither fixed shape nor volume)',
      'Interconversion of states of matter: Melting (latent heat of fusion), Boiling (latent heat of vaporisation), Sublimation, Deposition',
      'Evaporation: Surface phenomenon causing cooling; Factors affecting evaporation (surface area, temperature, humidity, wind speed)'
    ],
    sampleQuestions: [
      'Define Latent Heat of Vaporisation. Why does steam produce more severe burns than boiling water at the same temperature?',
      'Why do people wear cotton clothes in summer and sprinkle water on the roof after a hot sunny day?'
    ],
    summary: 'Kinetic molecular theory of matter, phase transitions, latent heat, and thermodynamics of evaporation.'
  },
  {
    id: 'c9-sci-2',
    grade: 'Class 9',
    subject: 'Science',
    chapterNumber: 2,
    title: 'Is Matter Around Us Pure',
    keyConcepts: [
      'Pure substances: Elements (metals, non-metals, metalloids) and Compounds (fixed chemical proportion)',
      'Mixtures: Homogeneous (solutions, alloys) and Heterogeneous (suspensions, colloids)',
      'True Solution: Particle size < 1 nm, stable, passes through filter paper, does not show Tyndall effect',
      'Colloids: Dispersed phase and Dispersion medium, shows Tyndall effect (scattering of light)',
      'Suspension: Heterogeneous mixture with visible particles (> 100 nm) that settle down',
      'Concentration of solutions: Mass by mass percentage, Mass by volume percentage'
    ],
    sampleQuestions: [
      'Differentiate between True Solution, Colloid, and Suspension on the basis of particle size, stability, and Tyndall effect.',
      'A solution contains 40 g of common salt in 320 g of water. Calculate the concentration in terms of mass by mass percentage of the solution.'
    ],
    summary: 'Chemical classification of matter: solutions, suspensions, colloids, Tyndall scattering, and concentration mathematics.'
  },
  {
    id: 'c9-sci-3',
    grade: 'Class 9',
    subject: 'Science',
    chapterNumber: 3,
    title: 'Atoms and Molecules',
    keyConcepts: [
      'Laws of Chemical Combination: Law of Conservation of Mass (Lavoisier) and Law of Constant Proportions (Proust)',
      "Dalton's Atomic Theory and its postulates",
      'Atomic Mass Unit (u, unified mass defined as 1/12th of mass of C-12 atom)',
      'Molecules of elements and compounds; Atomicity (monatomic, diatomic, polyatomic)',
      'Ions (Cations and Anions); Writing Chemical Formulae using valency and criss-cross method',
      'Molecular Mass and Formula Unit Mass calculations'
    ],
    sampleQuestions: [
      'State the Law of Constant Proportions. In water (H₂O), the ratio of mass of hydrogen to oxygen is always 1:8. What mass of oxygen is required to react completely with 3 g of hydrogen?',
      'Write the chemical formula of: (a) Aluminium sulphate, (b) Calcium carbonate, (c) Magnesium hydroxide using valencies.'
    ],
    summary: 'Fundamental laws of chemical stoichiometry, atomic notation, ionic compounds, and chemical formula derivation.'
  },
  {
    id: 'c9-sci-4',
    grade: 'Class 9',
    subject: 'Science',
    chapterNumber: 4,
    title: 'Structure of the Atom',
    keyConcepts: [
      'Subatomic particles: Electron (J.J. Thomson), Proton (Goldstein/Rutherford), Neutron (Chadwick)',
      "Thomson's Plum Pudding Model and Rutherford's Alpha Particle Scattering Experiment (discovery of nucleus)",
      "Bohr's Model of Atom: Discrete orbits/energy levels (K, L, M, N shells); 2n² rule",
      'Valency and Valence electrons',
      'Atomic Number (Z = number of protons) and Mass Number (A = protons + neutrons)',
      'Isotopes (same Z, different A; e.g., Protium, Deuterium, Tritium) and Isobars (same A, different Z)'
    ],
    sampleQuestions: [
      'Describe Rutherford’s alpha-particle scattering experiment. What were the observations and conclusions drawn regarding the nucleus?',
      'Write the electronic configuration of: (a) Chlorine (Z = 17), (b) Magnesium (Z = 12). Determine their valencies.'
    ],
    summary: 'Subatomic physics, nuclear atom model, quantum electronic shell configurations, isotopes, and valency rules.'
  },
  {
    id: 'c9-sci-5',
    grade: 'Class 9',
    subject: 'Science',
    chapterNumber: 5,
    title: 'The Fundamental Unit of Life (Cell)',
    keyConcepts: [
      'Discovery of cell (Robert Hooke 1665) and Cell Theory (Schleiden, Schwann, Virchow)',
      'Prokaryotic vs Eukaryotic cells',
      'Plasma Membrane: Fluid mosaic model, selectively permeable, Osmosis (Hypotonic, Hypertonic, Isotonic solutions)',
      'Cell Wall: Rigid cellulose structure in plant cells providing turgidity',
      'Nucleus: Nuclear membrane, chromatin, chromosomes (DNA + histone proteins)',
      'Cell Organelles: Endoplasmic Reticulum (RER & SER), Golgi Apparatus, Lysosomes (suicide bags), Mitochondria (powerhouse of cell, ATP, has its own DNA/ribosomes), Plastids (chloroplasts, chromoplasts, leucoplasts), Vacuoles'
    ],
    sampleQuestions: [
      'What will happen if a plant cell is placed in a hypertonic solution? Explain the phenomenon of plasmolysis.',
      'Why are mitochondria called the powerhouse of the cell, and why are lysosomes known as suicide bags?'
    ],
    summary: 'Cytology, organelle functions, membrane transport (osmosis/diffusion), and cellular bioenergetics.'
  },
  {
    id: 'c9-sci-6',
    grade: 'Class 9',
    subject: 'Science',
    chapterNumber: 6,
    title: 'Tissues',
    keyConcepts: [
      'Plant Tissues: Meristematic (Apical, Intercalary, Lateral/Cambium) and Permanent Tissues',
      'Simple Permanent Tissues: Parenchyma (storage), Collenchyma (flexibility), Sclerenchyma (mechanical strength, lignin)',
      'Complex Permanent Tissues: Xylem (tracheids, vessels, xylem parenchyma, xylem fibres - water transport) and Phloem (sieve tubes, companion cells, phloem parenchyma, phloem fibres - food translocation)',
      'Animal Tissues: Epithelial (Squamous, Cuboidal, Columnar, Ciliated, Stratified)',
      'Connective Tissue: Blood (plasma + RBC/WBC/platelets), Bone (osteocytes), Cartilage, Areolar, Adipose (fat storage)',
      'Muscular Tissue: Striated (voluntary), Smooth (involuntary), Cardiac (involuntary, branching)',
      'Nervous Tissue: Neuron structure (cyton, axon, dendrites, myelin sheath, synapse)'
    ],
    sampleQuestions: [
      'Differentiate between Xylem and Phloem with respect to their components and functions.',
      'Draw a neat labelled diagram of a neuron and describe how an impulse travels across it.'
    ],
    summary: 'Histology: structural and functional specialisation in plant xylem/phloem and animal connective/muscular/nervous tissues.'
  },
  {
    id: 'c9-sci-7',
    grade: 'Class 9',
    subject: 'Science',
    chapterNumber: 7,
    title: 'Motion',
    keyConcepts: [
      'Distance (scalar) vs Displacement (vector)',
      'Uniform motion vs Non-uniform motion',
      'Speed = Distance / Time; Velocity = Displacement / Time (SI: m/s)',
      'Acceleration: a = (v - u) / t (SI: m/s²)',
      'Distance-Time graphs and Velocity-Time graphs (Area under v-t graph = Displacement; Slope of v-t graph = Acceleration)',
      'Three Equations of Motion for uniform acceleration: 1) v = u + at, 2) s = ut + 1/2 at², 3) v² = u² + 2as',
      'Uniform Circular Motion: v = 2πr / t'
    ],
    sampleQuestions: [
      'Derive the three equations of motion graphically: (a) v = u + at, (b) s = ut + 1/2 at², (c) v² - u² = 2as.',
      'A train starting from rest attains a velocity of 72 km/h in 5 minutes. Assuming that the acceleration is uniform, find: (i) the acceleration, (ii) the distance travelled by the train for attaining this velocity.'
    ],
    summary: 'Kinematics: vector quantities, graphical derivation of kinematic equations, and circular motion.'
  },
  {
    id: 'c9-sci-8',
    grade: 'Class 9',
    subject: 'Science',
    chapterNumber: 8,
    title: 'Force and Laws of Motion',
    keyConcepts: [
      'Balanced and Unbalanced forces',
      "Newton's First Law of Motion: Inertia (mass as a measure of inertia); Types of inertia (rest, motion, direction)",
      "Momentum: p = mv (SI: kg·m/s)",
      "Newton's Second Law of Motion: Rate of change of momentum is directly proportional to applied unbalanced force (F = ma; 1 N = 1 kg·m/s²)",
      "Newton's Third Law of Motion: To every action, there is an equal and opposite reaction acting on different bodies",
      'Conservation of Momentum: Initial momentum = Final momentum (m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂)'
    ],
    sampleQuestions: [
      'State Newton’s second law of motion and derive the mathematical formula F = ma.',
      'A bullet of mass 20 g is horizontally fired with a velocity 150 m/s from a pistol of mass 2 kg. What is the recoil velocity of the pistol?',
      'Why does a fielder pull his hands backwards while catching a fast cricket ball?'
    ],
    summary: 'Classical dynamics: Newton’s three laws, inertia, impulse, conservation of linear momentum, and recoil mechanics.'
  },
  {
    id: 'c9-sci-9',
    grade: 'Class 9',
    subject: 'Science',
    chapterNumber: 9,
    title: 'Gravitation',
    keyConcepts: [
      'Universal Law of Gravitation: F = G(m₁m₂) / d², where G = 6.673 × 10⁻¹¹ N·m²/kg²',
      'Acceleration due to gravity: g = GM / R² (on Earth surface g ≈ 9.8 m/s²)',
      'Difference between Mass (constant scalar, kg) and Weight (W = mg, variable vector, N)',
      'Free fall: Equations of motion under gravity (v = u + gt, h = ut + 1/2 gt², v² = u² + 2gh)',
      'Thrust and Pressure: P = F / A (SI: N/m² or Pascal, Pa)',
      'Buoyancy, Archimedes’ Principle: Upthrust = Weight of fluid displaced',
      'Relative Density = Density of substance / Density of water'
    ],
    sampleQuestions: [
      'State the Universal Law of Gravitation. What happens to the force between two objects if the distance between them is doubled and tripled?',
      'Mass of an object is 10 kg. What is its weight on Earth and what would be its weight on the Moon (where g_moon = 1/6 g_earth)?',
      'State Archimedes’ principle. Why does an iron nail sink in water while a massive ship made of iron floats?'
    ],
    summary: 'Gravitational forces, planetary orbital mechanics, free fall kinematics, fluid hydrostatic pressure, and buoyancy.'
  },
  {
    id: 'c9-sci-10',
    grade: 'Class 9',
    subject: 'Science',
    chapterNumber: 10,
    title: 'Work and Energy',
    keyConcepts: [
      'Work done: W = F × s × cos θ (SI unit: Joule, J; 1 J = 1 N × 1 m); Positive, negative, and zero work',
      'Energy: Capacity of doing work',
      'Kinetic Energy: KE = 1/2 mv²',
      'Potential Energy: Gravitational PE = mgh',
      'Law of Conservation of Energy: Total mechanical energy (KE + PE) is conserved during free fall',
      'Power: Rate of doing work; P = W / t (SI: Watt, W; 1 kW = 1000 W)',
      'Commercial unit of electric energy: 1 kilowatt-hour (1 kWh = 1 unit = 3.6 × 10⁶ J)'
    ],
    sampleQuestions: [
      'Derive the expression for the Kinetic Energy of an object of mass m moving with velocity v.',
      'Show that the total mechanical energy of a freely falling body under gravity remains constant at all points of its path.',
      'An electric heater of rating 1500 W is used for 10 hours daily. How many units of electrical energy are consumed in 30 days?'
    ],
    summary: 'Mechanical work definitions, kinetic/potential energy transformations, mechanical energy conservation, and power consumption.'
  },
  {
    id: 'c9-sci-11',
    grade: 'Class 9',
    subject: 'Science',
    chapterNumber: 11,
    title: 'Sound',
    keyConcepts: [
      'Production and propagation of sound as mechanical longitudinal waves requiring a medium (cannot travel in vacuum)',
      'Wave characteristics: Compression and Rarefaction, Wavelength (λ), Frequency (ν), Time period (T), Amplitude (A)',
      'Wave Speed equation: v = ν × λ',
      'Pitch (determined by frequency) and Loudness (determined by amplitude)',
      'Speed of sound in solids > liquids > gases',
      'Reflection of Sound: Echo (minimum distance for distinct echo in air at 22°C is 17.2 m)',
      'Reverberation and its reduction in auditoriums',
      'Ultrasound applications: SONAR (Sound Navigation and Ranging: 2d = v × t), Echocardiography, Ultrasonography'
    ],
    sampleQuestions: [
      'Derive the relationship between wave speed, frequency, and wavelength: v = ν × λ.',
      'A ship sends out ultrasound that returns from the seabed and is detected after 3.42 s. If the speed of ultrasound through seawater is 1531 m/s, what is the distance of the seabed from the ship?',
      'What is reverberation? How can it be reduced in an auditorium or cinema hall?'
    ],
    summary: 'Acoustic wave physics, longitudinal wave parameters, speed of sound, echo calculation, SONAR, and ultrasound imaging.'
  },
  {
    id: 'c9-sci-12',
    grade: 'Class 9',
    subject: 'Science',
    chapterNumber: 12,
    title: 'Improvement in Food Resources',
    keyConcepts: [
      'Sustainable agriculture and food security; Green Revolution and White Revolution',
      'Crop variety improvement: Hybridisation, high yield, disease resistance, climate tolerance',
      'Crop production management: Nutrient management (Macro-nutrients: N, P, K, Ca, Mg, S; Micro-nutrients: Fe, Mn, B, Zn, Cu, Mo, Cl)',
      'Manures (Compost, Vermicompost, Green manure) vs Chemical Fertilisers',
      'Irrigation systems: Drip irrigation, sprinkler, canals, wells',
      'Cropping patterns: Mixed cropping, Inter-cropping, Crop rotation',
      'Crop protection: Weeds (Xanthium, Parthenium), pests, storage losses',
      'Animal Husbandry: Cattle farming, Poultry farming, Fish production (Capture vs Culture, Composite fish culture), Bee-keeping (Apiculture - Apis mellifera)'
    ],
    sampleQuestions: [
      'Compare fertilisers and manures with respect to their impact on soil fertility, water retention, and environmental safety.',
      'What are the advantages of composite fish culture? What is one major problem faced in this system and how is it overcome?'
    ],
    summary: 'Agricultural biotechnology, agronomic nutrient management, integrated pest control, and animal husbandry sciences.'
  },

  // --- SOCIAL SCIENCE ---
  {
    id: 'c9-sst-1',
    grade: 'Class 9',
    subject: 'Social Science',
    chapterNumber: 1,
    title: 'The French Revolution (History)',
    keyConcepts: [
      'French society in the late 18th century: Three Estates (Clergy, Nobility, Commoners; tax burden on Third Estate)',
      'The Outbreak of the Revolution: Storming of the Bastille (14 July 1789), Tennis Court Oath, National Assembly',
      'Declaration of the Rights of Man and of the Citizen',
      'Reign of Terror under Robespierre and Jacobins (1793–1794); Guillotine',
      'Abolition of slavery, rise of Napoleon Bonaparte, and global legacy of liberty, equality, fraternity'
    ],
    sampleQuestions: [
      'Explain the social, economic, and political causes that led to the outbreak of the French Revolution in 1789.',
      'Describe the "Reign of Terror" under Maximilien Robespierre and the measures adopted during this period.'
    ],
    summary: 'Origins, socioeconomic catalysts, political transformations, and worldwide ideological impact of the French Revolution.'
  },
  {
    id: 'c9-sst-2',
    grade: 'Class 9',
    subject: 'Social Science',
    chapterNumber: 2,
    title: 'India - Size and Location (Geography)',
    keyConcepts: [
      'Latitudinal extent: 8°4\' N to 37°6\' N; Longitudinal extent: 68°7\' E to 97°25\' E',
      'Tropic of Cancer (23°30\' N) divides India into almost two equal parts',
      'Total area of India: 3.28 million sq km (2.4% of total world geographical area; 7th largest country)',
      'Standard Meridian of India: 82°30\' E passing through Mirzapur (UP), determining Indian Standard Time (IST)',
      'Strategic central location at the head of the Indian Ocean, trans-Indian Ocean routes'
    ],
    sampleQuestions: [
      'Why has 82°30\' E been selected as the Standard Meridian of India?',
      'Why is the difference between the durations of day and night hardly felt at Kanyakumari, but not so in Kashmir?'
    ],
    summary: 'Geographic coordinate bounds, Indian subcontinent territorial extent, and standard time determination.'
  },
  {
    id: 'c9-sst-3',
    grade: 'Class 9',
    subject: 'Social Science',
    chapterNumber: 3,
    title: 'What is Democracy? Why Democracy? (Civics)',
    keyConcepts: [
      'Definition of Democracy: Form of government in which the rulers are elected by the people',
      'Core features of democracy: Major decisions by elected leaders, Free and fair electoral competition, One person one vote one value, Rule of law and respect for rights',
      'Arguments against democracy: Instability, delays, political competition, corruption',
      'Arguments for democracy: More accountable, improves quality of decision making, provides method to deal with differences, enhances citizen dignity'
    ],
    sampleQuestions: [
      'State the four essential features of a democratic government with relevant global examples.',
      'Evaluate five arguments in favor of democracy that establish it as superior to other forms of government.'
    ],
    summary: 'Democratic political philosophy, constitutional governance criteria, and comparative government systems.'
  }
];
