import { NCERTChapter } from '../types';

// ==========================================
// CLASS 10 - LATEST NCERT & CBSE BOARD CURRICULUM (2025-26 & 2026-27)
// Full alignment with CBSE Class 10 Board Exam Blueprint & Rationalised Syllabus
// ==========================================

export const CLASS_10_CHAPTERS: NCERTChapter[] = [
  // --- MATHEMATICS (All 14 CBSE Board Chapters) ---
  {
    id: 'c10-math-1',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Real Numbers',
    keyConcepts: [
      'Fundamental Theorem of Arithmetic: Every composite number can be expressed as a unique product of primes, apart from the order',
      'HCF and LCM relationship: HCF(a, b) × LCM(a, b) = a × b',
      'Revisiting Irrational Numbers: Proving that √2, √3, √5, 2 + 3√5 are irrational by contradiction method',
      'Decimal expansions and rational numbers criteria'
    ],
    sampleQuestions: [
      'Prove by method of contradiction that √5 is an irrational number.',
      'Find the HCF and LCM of 96 and 404 by the prime factorisation method. Hence, verify that HCF × LCM = Product of the two numbers.',
      'Explain why 7 × 11 × 13 + 13 and 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 are composite numbers.'
    ],
    summary: 'Fundamental Theorem of Arithmetic, prime factorization for HCF and LCM, and algebraic contradiction proofs for irrational radicals.'
  },
  {
    id: 'c10-math-2',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 2,
    title: 'Polynomials',
    keyConcepts: [
      'Geometric meaning of the zeros of a polynomial (number of points where graph crosses x-axis)',
      'Quadratic polynomial P(x) = ax² + bx + c (a ≠ 0)',
      'Relationship between zeros and coefficients: Sum of zeros α + β = -b/a, Product of zeros αβ = c/a',
      'Forming a quadratic polynomial when zeros are given: k[x² - (α + β)x + αβ]'
    ],
    sampleQuestions: [
      'Find the zeros of the quadratic polynomial 6x² - 3 - 7x and verify the relationship between the zeros and the coefficients.',
      'Find a quadratic polynomial whose sum and product of zeros are respectively -1/4 and 1/4.',
      'If α and β are the zeros of the polynomial 2x² - 5x + 7, find the value of (α² + β²) and (1/α + 1/β).'
    ],
    summary: 'Zeros of polynomials, parabola graphing, coefficient relations, and symmetric expressions of roots.'
  },
  {
    id: 'c10-math-3',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 3,
    title: 'Pair of Linear Equations in Two Variables',
    keyConcepts: [
      'Standard form: a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0',
      'Consistency criteria: 1) Intersecting lines (Unique solution): a₁/a₂ ≠ b₁/b₂, 2) Coincident lines (Infinitely many solutions): a₁/a₂ = b₁/b₂ = c₁/c₂, 3) Parallel lines (Inconsistent / No solution): a₁/a₂ = b₁/b₂ ≠ c₁/c₂',
      'Algebraic Methods: 1) Substitution Method, 2) Elimination Method',
      'Word problems on fraction modifications, age problems, two-digit numbers (10x + y), upstream/downstream boats, speed-distance'
    ],
    sampleQuestions: [
      'Solve the pair of equations by elimination: 2x + 3y = 11 and 2x - 4y = -24. Hence find the value of m for which y = mx + 3.',
      'A fraction becomes 9/11 if 2 is added to both numerator and denominator. If 3 is added to both numerator and denominator it becomes 5/6. Find the fraction.',
      'A boat goes 30 km upstream and 44 km downstream in 10 hours. In 13 hours, it can go 40 km upstream and 55 km downstream. Determine the speed of the stream and that of the boat in still water.'
    ],
    summary: 'Linear systems, graphical consistency conditions, algebraic substitution and elimination, and commercial word problems.'
  },
  {
    id: 'c10-math-4',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 4,
    title: 'Quadratic Equations',
    keyConcepts: [
      'Standard form: ax² + bx + c = 0, where a, b, c ∈ ℝ and a ≠ 0',
      'Solving by Factorisation (splitting middle term)',
      'Quadratic Formula (Sridharacharya’s rule): x = [-b ± √(b² - 4ac)] / (2a)',
      'Discriminant D = b² - 4ac and Nature of Roots: 1) D > 0: Two distinct real roots, 2) D = 0: Two equal real roots (x = -b/2a), 3) D < 0: No real roots'
    ],
    sampleQuestions: [
      'Find the discriminant of the quadratic equation 2x² - 4x + 3 = 0, and hence find the nature of its roots.',
      'Find the value of k for which the quadratic equation kx(x - 2) + 6 = 0 has two equal real roots.',
      'An express train takes 1 hour less than a passenger train to travel 132 km between Mysore and Bangalore. If the average speed of the express train is 11 km/h more than that of the passenger train, find the average speed of the two trains.'
    ],
    summary: 'Quadratic equations, discriminant analysis for root typology, quadratic formula derivation, and speed-time applications.'
  },
  {
    id: 'c10-math-5',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 5,
    title: 'Arithmetic Progressions (AP)',
    keyConcepts: [
      'Arithmetic Progression definition: Sequence where difference between consecutive terms is constant (common difference d)',
      'General term of an AP: a_n = a + (n - 1)d',
      'Sum of first n terms of an AP: S_n = n/2 [2a + (n - 1)d] = n/2 [a + l], where l is the last term',
      'Arithmetic Mean: A = (a + b) / 2'
    ],
    sampleQuestions: [
      'The 17th term of an AP exceeds its 10th term by 7. Find the common difference.',
      'Find the sum of the first 40 positive integers divisible by 6.',
      'If the sum of first 7 terms of an AP is 49 and that of 17 terms is 289, find the sum of first n terms.'
    ],
    summary: 'Sequences and series: nth term formulas, finite series summation, and arithmetic progression word problems.'
  },
  {
    id: 'c10-math-6',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 6,
    title: 'Triangles & Similarity',
    keyConcepts: [
      'Similarity of Triangles: Corresponding angles are equal and corresponding sides are in the same ratio',
      'Basic Proportionality Theorem (BPT / Thales Theorem): If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio (AD/DB = AE/EC), and its converse',
      'Criteria for Similarity of Triangles: AAA (or AA) similarity criterion, SSS similarity criterion, SAS similarity criterion'
    ],
    sampleQuestions: [
      'State and prove the Basic Proportionality Theorem (Thales Theorem).',
      'In ΔABC, DE || BC intersecting AB at D and AC at E. If AD = 1.5 cm, DB = 3 cm, and AE = 1 cm, find EC.',
      'A vertical pole of length 6 m casts a shadow 4 m long on the ground, and at the same time a tower casts a shadow 28 m long. Find the height of the tower using triangle similarity.'
    ],
    summary: 'Geometric proofs of Thales Basic Proportionality Theorem, similarity criteria (AA, SSS, SAS), and geometric altitude problems.'
  },
  {
    id: 'c10-math-7',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 7,
    title: 'Coordinate Geometry',
    keyConcepts: [
      'Distance Formula between points P(x₁, y₁) and Q(x₂, y₂): d = √[(x₂ - x₁)² + (y₂ - y₁)²]',
      'Distance from origin (0, 0): d = √(x² + y²)',
      'Section Formula (Internal division): P(x, y) = [ (m₁x₂ + m₂x₁) / (m₁ + m₂), (m₁y₂ + m₂y₁) / (m₁ + m₂) ]',
      'Mid-point formula: M = [ (x₁ + x₂) / 2, (y₁ + y₂) / 2 ]'
    ],
    sampleQuestions: [
      'Find the point on the x-axis which is equidistant from (2, -5) and (-2, 9).',
      'Find the ratio in which the line segment joining the points (-3, 10) and (6, -8) is divided by (-1, 6).',
      'Find the coordinates of the points of trisection of the line segment joining (4, -1) and (-2, -3).'
    ],
    summary: 'Coordinate geometry formulas: Euclidean distance metric, section ratio formula, and trisection coordinates.'
  },
  {
    id: 'c10-math-8',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 8,
    title: 'Introduction to Trigonometry',
    keyConcepts: [
      'Trigonometric Ratios in a right triangle: sin θ = P/H, cos θ = B/H, tan θ = P/B, cot θ = B/P, sec θ = H/B, cosec θ = H/P',
      'Trigonometric values of standard angles (0°, 30°, 45°, 60°, 90°)',
      'Reciprocal relations: tan θ = sin θ / cos θ, cot θ = cos θ / sin θ',
      'Fundamental Trigonometric Identities: 1) sin² θ + cos² θ = 1, 2) 1 + tan² θ = sec² θ, 3) 1 + cot² θ = cosec² θ'
    ],
    sampleQuestions: [
      'If tan A = 4/3, find the other trigonometric ratios of the angle A.',
      'Evaluate: [5 cos² 60° + 4 sec² 30° - tan² 45°] / [sin² 30° + cos² 30°].',
      'Prove the trigonometric identity: (sin θ - 2 sin³ θ) / (2 cos³ θ - cos θ) = tan θ.',
      'Prove: (cosec A - sin A)(sec A - cos A) = 1 / (tan A + cot A).'
    ],
    summary: 'Trigonometric ratios of acute angles, standard trigonometric tables, and formal identity proofs.'
  },
  {
    id: 'c10-math-9',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 9,
    title: 'Some Applications of Trigonometry (Heights and Distances)',
    keyConcepts: [
      'Line of sight, Angle of elevation (observer looking upward), Angle of depression (observer looking downward)',
      'Setting up right-angled triangles with tan θ, sin θ, cos θ',
      'Problems with one right triangle and two right triangles (angles 30°, 45°, 60°)'
    ],
    sampleQuestions: [
      'A tower stands vertically on the ground. From a point on the ground, which is 15 m away from the foot of the tower, the angle of elevation of the top of the tower is found to be 60°. Find the height of the tower.',
      'From the top of a 7 m high building, the angle of elevation of the top of a cable tower is 60° and the angle of depression of its foot is 45°. Determine the height of the tower.',
      'Two poles of equal heights are standing opposite each other on either side of the road, which is 80 m wide. From a point between them on the road, the angles of elevation of the tops of the poles are 60° and 30°. Find the height of the poles and the distances of the point from the poles.'
    ],
    summary: 'Trigonometric surveying: angles of elevation/depression, multi-triangle trigonometry, and physical height determination.'
  },
  {
    id: 'c10-math-10',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 10,
    title: 'Circles',
    keyConcepts: [
      'Tangent to a circle: A line that intersects the circle at only one point (Point of contact)',
      'Theorem 10.1: The tangent at any point of a circle is perpendicular to the radius through the point of contact (OP ⊥ AB)',
      'Theorem 10.2: The lengths of tangents drawn from an external point to a circle are equal (PA = PB)',
      'Number of tangents from a point: Inside (0), On the circle (1), Outside (2)'
    ],
    sampleQuestions: [
      'Prove that the lengths of tangents drawn from an external point to a circle are equal.',
      'Prove that the angle between the two tangents drawn from an external point to a circle is supplementary to the angle subtended by the line-segment joining the points of contact at the centre.',
      'A quadrilateral ABCD is drawn to circumscribe a circle. Prove that AB + CD = AD + BC.'
    ],
    summary: 'Circle tangents: radius-tangent orthogonality theorem, external tangent congruence theorem, and circumscribed polygon proofs.'
  },
  {
    id: 'c10-math-11',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 11,
    title: 'Areas Related to Circles',
    keyConcepts: [
      'Perimeter (Circumference) = 2πr and Area = πr²',
      'Area of a Sector of angle θ: Area = (θ / 360°) × πr²',
      'Length of an Arc of a sector of angle θ: l = (θ / 360°) × 2πr',
      'Area of Minor Segment = Area of sector - Area of corresponding triangle',
      'Area of Major Segment = πr² - Area of minor segment'
    ],
    sampleQuestions: [
      'Find the area of a sector of a circle with radius 6 cm if angle of the sector is 60° (take π = 22/7).',
      'In a circle of radius 21 cm, an arc subtends an angle of 60° at the centre. Find: (i) length of the arc, (ii) area of the sector, (iii) area of the segment formed by the corresponding chord.',
      'A horse is tied to a peg at one corner of a square shaped grass field of side 15 m by means of a 5 m long rope. Find the area of that part of the field in which the horse can graze.'
    ],
    summary: 'Planar circular mensuration: sector areas, arc lengths, circular segment areas, and geometric combination figures.'
  },
  {
    id: 'c10-math-12',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 12,
    title: 'Surface Areas and Volumes',
    keyConcepts: [
      'Surface Area and Volume of Combinations of Solids (Cubes, Cuboids, Right circular cylinders, Cones, Spheres, Hemispheres)',
      'Conversion of Solid from One Shape to Another: Volume remains conserved (Volume of original solid = Total volume of recast solids)',
      'TSA of combination = Sum of exposed curved surface areas of constituent solids'
    ],
    sampleQuestions: [
      '2 cubes each of volume 64 cm³ are joined end to end. Find the surface area of the resulting cuboid.',
      'A solid toy is in the form of a hemisphere surmounted by a right circular cone. The height of the cone is 2 cm and the diameter of the base is 4 cm. Determine the volume of the toy.',
      'Metallic spheres of radii 6 cm, 8 cm, and 10 cm, respectively, are melted to form a single solid sphere. Find the radius of the resulting sphere.'
    ],
    summary: '3D composite geometry: volumes and surface areas of joined solids, remelting recasting conservation theorems.'
  },
  {
    id: 'c10-math-13',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 13,
    title: 'Statistics',
    keyConcepts: [
      'Mean of Grouped Data: 1) Direct Method: x̄ = Σ(f_i x_i) / Σf_i, 2) Assumed Mean Method: x̄ = a + [Σ(f_i d_i) / Σf_i] where d_i = x_i - a',
      'Mode of Grouped Data: Mode = l + [ (f₁ - f₀) / (2f₁ - f₀ - f₂) ] × h, where l is lower limit of modal class',
      'Median of Grouped Data: Median = l + [ (n/2 - cf) / f ] × h, where cf is cumulative frequency of preceding class',
      'Empirical Relationship between 3 measures: 3 Median = Mode + 2 Mean'
    ],
    sampleQuestions: [
      'The mean of the following data is 18. Find the missing frequency f: Class intervals: 11-13 (3), 13-15 (6), 15-17 (9), 17-19 (13), 19-21 (f), 21-23 (5), 23-25 (4).',
      'Find the mode and median of the given grouped distribution of monthly expenditures of 200 families.',
      'State the empirical relationship between mean, median, and mode. If the mode of a data is 24 and its mean is 60, find its median.'
    ],
    summary: 'Statistical grouping: mean calculations (direct and assumed mean), modal class algorithms, median cumulative frequencies, and empirical laws.'
  },
  {
    id: 'c10-math-14',
    grade: 'Class 10',
    subject: 'Mathematics',
    chapterNumber: 14,
    title: 'Probability',
    keyConcepts: [
      'Classical / Theoretical Probability: P(E) = Number of outcomes favorable to E / Total number of possible outcomes',
      'Probability of an event E satisfies: 0 ≤ P(E) ≤ 1',
      'Probability of Sure / Certain event = 1; Probability of Impossible event = 0',
      'Complementary Events: P(E) + P(not E) = 1 (P(Ē) = 1 - P(E))',
      'Elementary events, deck of 52 playing cards (Suits: Spades, Hearts, Diamonds, Clubs; Face cards: 12), rolling dice, tossing coins'
    ],
    sampleQuestions: [
      'One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting: (i) a king of red color, (ii) a face card, (iii) a spade, (iv) the queen of diamonds.',
      'Two dice are thrown at the same time. What is the probability that the sum of the two numbers appearing on the top of the dice is: (i) 8, (ii) 13, (iii) less than or equal to 12?',
      'If P(E) = 0.05, what is the probability of ‘not E’?'
    ],
    summary: 'Classical probability axiomatic models, event spaces, complementary event calculations, and card/dice permutations.'
  },

  // --- SCIENCE (All 13 CBSE Board Chapters) ---
  {
    id: 'c10-sci-1',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 1,
    title: 'Chemical Reactions and Equations',
    keyConcepts: [
      'Writing and Balancing Chemical Equations (Law of Conservation of Mass)',
      'Types of Chemical Reactions: 1) Combination (CaO + H₂O → Ca(OH)₂ + Heat), 2) Decomposition (Thermal: FeSO₄, CaCO₃; Electrolytic: 2H₂O → 2H₂ + O₂; Photolytic: 2AgCl → 2Ag + Cl₂)',
      '3) Displacement reaction (Fe + CuSO₄ → FeSO₄ + Cu), 4) Double Displacement & Precipitation (Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl)',
      'Oxidation and Reduction (Redox reactions; Oxidising and Reducing agents)',
      'Corrosion of metals (rusting of iron, black silver sulphide, green basic copper carbonate) and Rancidity prevention'
    ],
    sampleQuestions: [
      'Balance the chemical equation: Fe + H₂O → Fe₃O₄ + H₂ and identify the oxidising and reducing agents.',
      'What happens when quicklime (calcium oxide) reacts with water? Write the balanced chemical equation, state whether the reaction is exothermic or endothermic, and identify the product formed.',
      'Why is respiration considered an exothermic reaction? Write the chemical equation.'
    ],
    summary: 'Stoichiometry of chemical equations, reaction classifications (thermal/electrolytic/photolytic decomposition, redox), corrosion, and rancidity.'
  },
  {
    id: 'c10-sci-2',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 2,
    title: 'Acids, Bases and Salts',
    keyConcepts: [
      'Chemical properties: Reaction of acids with metals (Acid + Metal → Salt + H₂↑), carbonates and hydrogen-carbonates (generates CO₂ turning lime water milky)',
      'Reaction of acids with metal oxides (basic) and bases with non-metallic oxides (acidic)',
      'pH Scale (0 to 14): pH = -log[H⁺]; Acidic (pH < 7), Neutral (pH = 7), Basic (pH > 7)',
      'Importance of pH in everyday life: Digestive system, tooth decay (pH < 5.5), acid rain (pH < 5.6), soil pH',
      'Salts from Common Salt (NaCl): Sodium Hydroxide (Chlor-alkali process: 2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂), Bleaching Powder (CaOCl₂), Baking Soda (NaHCO₃), Washing Soda (Na₂CO₃·10H₂O), Plaster of Paris (CaSO₄·1/2H₂O)'
    ],
    sampleQuestions: [
      'Describe the Chlor-Alkali process with chemical equation and list the major products formed at the anode, cathode, and in solution.',
      'What is Plaster of Paris? Write its chemical formula and equation showing its reaction with water. Why should it be stored in moisture-proof containers?',
      'Why does dry HCl gas not change the color of dry litmus paper whereas dilute HCl does?'
    ],
    summary: 'Acid-base chemistry, Arrhenius ionisation, pH scale, indicator metrics, industrial salts (chlor-alkali, bleaching powder, POP).'
  },
  {
    id: 'c10-sci-3',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 3,
    title: 'Metals and Non-metals',
    keyConcepts: [
      'Physical and Chemical Properties of Metals and Non-metals: Malleability, Ductility, Conductivity, Sonorous, Lustre',
      'Reactions with oxygen (amphoteric oxides: Al₂O₃, ZnO), water (cold water: Na, K; hot water: Mg; steam: Al, Fe; no reaction: Cu, Ag, Au), and acids',
      'Reactivity Series of Metals (K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au)',
      'Ionic Compounds: Electron transfer formation (e.g. NaCl, MgCl₂); High melting point, crystalline, soluble in water, conducts electricity in molten/aqueous state',
      'Metallurgy: Roasting (sulphide ores in presence of excess air) and Calcination (carbonate ores in limited air), Thermite process (Fe₂O₃ + 2Al → 2Fe + Al₂O₃ + Heat), Electrolytic refining of copper'
    ],
    sampleQuestions: [
      'Differentiate between Roasting and Calcination with chemical equations for Zinc blende (ZnS) and Calamine (ZnCO₃).',
      'Explain the formation of Magnesium Chloride (MgCl₂) by electron dot transfer. Mention three physical properties of ionic compounds.',
      'What is an amphoteric oxide? Give two examples and write their reactions with both acid and base.'
    ],
    summary: 'Inorganic chemistry of metals: reactivity series, electron-dot ionic structures, extraction metallurgy (roasting/calcination), and refining.'
  },
  {
    id: 'c10-sci-4',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 4,
    title: 'Carbon and Its Compounds',
    keyConcepts: [
      'Covalent Bonding in carbon: Tetravalency and Catenation (self-linking ability); Allotropes of Carbon (Diamond, Graphite, Fullerenes C-60)',
      'Versatile nature of carbon: Saturated hydrocarbons (Alkanes C_n H_{2n+2}) and Unsaturated hydrocarbons (Alkenes C_n H_{2n}, Alkynes C_n H_{2n-2})',
      'Homologous Series: Successive members differ by -CH₂- unit and 14 u molecular mass',
      'Functional Groups: Halogens (-Cl, -Br), Alcohol (-OH), Aldehyde (-CHO), Ketone (>C=O), Carboxylic Acid (-COOH)',
      'Nomenclature of carbon compounds according to IUPAC rules',
      'Chemical Properties of Carbon Compounds: Combustion, Oxidation (Alkaline KMnO₄), Addition reaction (Hydrogenation of vegetable oils), Substitution reaction',
      'Important compounds: Ethanol (C₂H₅OH) and Ethanoic Acid (CH₃COOH); Esterification reaction and Saponification reaction',
      'Soaps and Detergents: Micelle formation and cleansing action mechanism'
    ],
    sampleQuestions: [
      'What is a homologous series? State two characteristics and write molecular formulas for first two members of the alkyne series.',
      'What is esterification? Write the chemical equation for the reaction between ethanol and ethanoic acid in the presence of concentrated H₂SO₄.',
      'Explain the mechanism of the cleansing action of soaps with a neat diagram of a micelle.'
    ],
    summary: 'Organic chemistry: covalent bonding, homologous series, IUPAC nomenclature, functional group reactions, esters, and soap micelles.'
  },
  {
    id: 'c10-sci-5',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 5,
    title: 'Life Processes',
    keyConcepts: [
      'Nutrition: Autotrophic (Photosynthesis light and dark reactions) and Heterotrophic (Holozoic nutrition in Amoeba and Humans)',
      'Human Digestive System: Salivary amylase, gastric pepsin + HCl, bile emulsification, pancreatic trypsin + lipase, intestinal villi',
      'Respiration: Aerobic (mitochondria: 38 ATP) vs Anaerobic (yeast: ethanol + CO₂; muscle cramps: lactic acid); Human respiratory system (alveoli for gas exchange)',
      'Transportation in Human Beings: Heart structure (double circulation: pulmonary and systemic circuits), arteries, veins, capillaries, lymph',
      'Transportation in Plants: Xylem (ascent of sap via transpirational pull) and Phloem (translocation of sucrose using ATP energy)',
      'Excretion: Human excretory system; Structure and functioning of a Nephron (ultrafiltration in Bowmans capsule, selective reabsorption, tubular secretion)'
    ],
    sampleQuestions: [
      'Draw a neat labelled diagram of a Nephron and explain the three steps involved in urine formation.',
      'Explain Double Circulation in human beings with a schematic diagram. Why is it necessary in birds and mammals?',
      'Differentiate between aerobic and anaerobic respiration with biochemical pathway equations.'
    ],
    summary: 'Physiological processes: human nutrition, double circulatory cardiovascular dynamics, respiratory biochemistry, and nephron renal excretion.'
  },
  {
    id: 'c10-sci-6',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 6,
    title: 'Control and Coordination',
    keyConcepts: [
      'Nervous System: Structure of neuron; Synapse (neurotransmitter transmission); Reflex arc mechanism',
      'Human Brain: Forebrain (Cerebrum - thinking, memory), Midbrain, Hindbrain (Cerebellum - balance and posture, Pons - respiration, Medulla - involuntary actions like BP, salivation, vomiting)',
      'Coordination in Plants: Immediate response to stimulus (Nastic movement: Mimosa pudica) and Growth-dependent movement (Tropic movements: Phototropism, Geotropism, Chemotropism, Hydrotropism)',
      'Plant Hormones (Phytohormones): Auxins (cell elongation), Gibberellins (stem growth), Cytokinins (cell division), Abscisic Acid (stress hormone, leaf wilting)',
      'Hormones in Animals: Endocrine glands (Pituitary - Growth hormone, Thyroid - Thyroxine / Iodine, Pancreas - Insulin / Diabetes, Adrenal - Adrenaline / fight-or-flight, Testes - Testosterone, Ovaries - Oestrogen); Feedback mechanism'
    ],
    sampleQuestions: [
      'Draw a labelled diagram of the human brain and state the functions of: (a) Cerebrum, (b) Cerebellum, (c) Medulla oblongata.',
      'What are plant hormones? Name the hormone responsible for: (i) phototropic curvature of shoot, (ii) wilting of leaves, (iii) promoting cell division.',
      'What is a reflex arc? Trace the sequence of events when your hand accidentally touches a hot plate.'
    ],
    summary: 'Neurobiology, brain anatomy, plant tropisms, phytohormones, and endocrine hormone feedback control systems.'
  },
  {
    id: 'c10-sci-7',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 7,
    title: 'How Do Organisms Reproduce?',
    keyConcepts: [
      'Modes of Asexual Reproduction: Binary fission (Amoeba, Leishmania), Multiple fission (Plasmodium), Fragmentation (Spirogyra), Regeneration (Planaria), Budding (Hydra, Yeast), Vegetative propagation (Bryophyllum, rose, layering, grafting), Spore formation (Rhizopus)',
      'Sexual Reproduction in Flowering Plants: Structure of flower (stamen: anther + filament; carpel: stigma + style + ovary)',
      'Pollination (Self and Cross) and Double Fertilisation: Syngamy (zygote 2n) and Triple Fusion (endosperm 3n); Seed formation',
      'Sexual Reproduction in Humans: Male reproductive system (testes, scrotum, vas deferens, prostate, seminal vesicles), Female reproductive system (ovaries, fallopian tubes, uterus, cervix, vagina)',
      'Fertilisation, Menstrual Cycle, Placenta structure and function',
      'Reproductive Health and Contraceptive methods (Mechanical barriers/condoms, Chemical pills, IUCDs/Copper-T, Surgical vasectomy and tubectomy); STDs (Bacterial: Gonorrhoea, Syphilis; Viral: Warts, HIV-AIDS)'
    ],
    sampleQuestions: [
      'Explain Double Fertilisation and Triple Fusion in flowering plants with a neat labelled diagram of a pistil showing pollen tube growth.',
      'What is placenta? State its structural features and two vital physiological functions during pregnancy.',
      'Describe four different contraceptive methods used for family planning and disease prevention.'
    ],
    summary: 'Reproductive biology: asexual fission/budding, floral double fertilization, human reproductive systems, embryology, and contraception.'
  },
  {
    id: 'c10-sci-8',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 8,
    title: 'Heredity and Genetics',
    keyConcepts: [
      'Heredity: Transmission of genetically based characteristics from parents to offspring; Variations (sexual reproduction advantage)',
      "Mendel's Laws of Inheritance: Gregor Johann Mendel working on garden pea (Pisum sativum)",
      'Monohybrid Cross: Inheritance of single trait (Tall TT × Short tt); F1 generation all tall (Tt); F2 generation Phenotypic ratio = 3:1, Genotypic ratio = 1:2:1; Law of Segregation and Law of Dominance',
      'Dihybrid Cross: Round Yellow (RRYY) × Wrinkled Green (rryy); F2 Phenotypic ratio = 9:3:3:1; Law of Independent Assortment',
      'Sex Determination in Humans: All human cells have 23 pairs of chromosomes (22 autosomes + 1 sex chromosome pair; Female XX, Male XY); 50% probability of boy or girl determined entirely by father’s sperm'
    ],
    sampleQuestions: [
      'Show the monohybrid cross between a pure tall pea plant (TT) and a pure dwarf pea plant (tt) up to F2 generation using a Punnett square. Write the phenotypic and genotypic ratios.',
      'Explain how sex is determined genetically in human beings. Why is the statement "mother determines the sex of the child" scientifically incorrect?'
    ],
    summary: 'Classical Mendelian genetics, monohybrid/dihybrid Punnett squares, chromosome inheritance, and human sex determination.'
  },
  {
    id: 'c10-sci-9',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 9,
    title: 'Light - Reflection and Refraction',
    keyConcepts: [
      'Laws of Reflection: 1) Angle of incidence = Angle of reflection (∠i = ∠r), 2) Incident ray, normal, and reflected ray all lie in the same plane',
      'Spherical Mirrors: Concave mirror and Convex mirror; Pole (P), Centre of curvature (C), Focus (F), Focal length (f = R/2)',
      'Ray diagrams for Concave mirror (6 cases: infinity, beyond C, at C, between C and F, at F, between F and P - virtual/magnified)',
      'Ray diagrams for Convex mirror (always virtual, erect, diminished)',
      'Mirror Formula: 1/v + 1/u = 1/f; Magnification: m = h\'/h = -v/u',
      'Refraction of Light and Snell’s Law: sin i / sin r = Constant (Refractive Index n₂₁ = v₁/v₂ = c/v)',
      'Lens Formula: 1/v - 1/u = 1/f; Magnification: m = h\'/h = +v/u',
      'Power of a Lens: P = 1/f(in metres); SI unit: Dioptre (D); P = P₁ + P₂'
    ],
    sampleQuestions: [
      'A convex mirror used for rear-view on an automobile has a radius of curvature of 3.00 m. If a bus is located at 5.00 m from this mirror, find the position, nature and size of the image.',
      'A concave lens has focal length of 15 cm. At what distance should the object from the lens be placed so that it forms an image at 10 cm from the lens? Also, find the magnification produced by the lens.',
      'State Snell’s law of refraction of light. A ray of light travelling in air enters obliquely into water. Does the light ray bend towards the normal or away from the normal? Why?'
    ],
    summary: 'Optics: spherical mirrors, Snells law of refraction, lens formula ray mechanics, focal lengths, and optical dioptre powers.'
  },
  {
    id: 'c10-sci-10',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 10,
    title: 'The Human Eye and the Colorful World',
    keyConcepts: [
      'Human Eye structure: Cornea, Iris (controls pupil size), Pupil, Crystalline lens (flexible convex lens), Ciliary muscles (accommodation), Retina (rods and cones, photoreceptors), Optic nerve',
      'Power of Accommodation: Ability of eye lens to adjust its focal length; Near point = 25 cm, Far point = Infinity',
      'Defects of Vision and their Corrections: 1) Myopia (near-sightedness; image in front of retina; corrected by Concave lens), 2) Hypermetropia (far-sightedness; image behind retina; corrected by Convex lens), 3) Presbyopia (aging ciliary muscles; corrected by Bifocal lens), 4) Cataract (cloudy crystalline lens; surgery)',
      'Refraction through a Glass Prism: Angle of deviation (D)',
      'Dispersion of White Light: Splitting into spectrum (VIBGYOR) due to different speeds of colored light; Rainbow formation (dispersion + refraction + internal reflection)',
      'Atmospheric Refraction: Twinkling of stars, Advanced sunrise (2 min) and Delayed sunset (2 min)',
      'Scattering of Light and Tyndall Effect: Rayleigh scattering (Scattering ∝ 1/λ⁴); Why is the sky blue? Why does the Sun appear reddish at sunrise and sunset?'
    ],
    sampleQuestions: [
      'A person with a myopic eye cannot see objects beyond 1.2 m distinctly. What should be the type and power of the lens used to restore proper vision?',
      'Explain the formation of a rainbow in the sky with a neat ray diagram showing dispersion, refraction, and internal reflection in a water droplet.',
      'Why do stars twinkle while planets do not twinkle? Explain on the basis of atmospheric refraction.'
    ],
    summary: 'Physiological and atmospheric optics: ocular accommodation, corrective lenses for myopia/hypermetropia, prism dispersion, and Rayleigh scattering.'
  },
  {
    id: 'c10-sci-11',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 11,
    title: 'Electricity',
    keyConcepts: [
      'Electric Current: I = Q / t (SI: Ampere, A; 1 A = 1 C / 1 s); Measured by Ammeter (connected in series, low resistance)',
      'Electric Potential and Potential Difference: V = W / Q (SI: Volt, V; 1 V = 1 J / 1 C); Measured by Voltmeter (connected in parallel, high resistance)',
      'Ohm’s Law: V = IR (at constant temperature)',
      'Resistance factors: R = ρ(l / A), where ρ is Resistivity (SI: Ω·m); Factors: length, cross-sectional area, material, temperature',
      'Resistors in Series: R_s = R₁ + R₂ + R₃ (Current is same, voltage divides)',
      'Resistors in Parallel: 1/R_p = 1/R₁ + 1/R₂ + 1/R₃ (Voltage is same, current divides)',
      'Joule’s Law of Heating: H = I²Rt = VIt = (V²/R)t (SI: Joule)',
      'Electric Power: P = VI = I²R = V²/R (SI: Watt, W; 1 kW = 1000 W); Commercial unit: 1 kWh = 3.6 × 10⁶ J'
    ],
    sampleQuestions: [
      'State Ohm’s law. How is an ammeter and a voltmeter connected in an electric circuit to verify this law? Draw the circuit diagram.',
      'Three resistors 2 Ω, 3 Ω, and 6 Ω are given. How can they be connected to give a total resistance of: (a) 4 Ω, (b) 1 Ω?',
      'An electric refrigerator rated 400 W operates 8 hours/day and an electric iron rated 750 W operates 2 hours/day. What is the cost of the energy to operate them for 30 days at ₹ 3.00 per kWh?'
    ],
    summary: 'Electrodynamics: Ohms law, electrical resistivity, series/parallel networks, Joules heating effect, and commercial power consumption.'
  },
  {
    id: 'c10-sci-12',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 12,
    title: 'Magnetic Effects of Electric Current',
    keyConcepts: [
      'Magnetic field lines and their properties: Form closed continuous loops, emerge from North pole and enter South pole outside magnet, never intersect each other',
      'Right-Hand Thumb Rule (Maxwell’s corkscrew rule) for magnetic field around a straight current-carrying conductor (concentric circles)',
      'Magnetic field due to a Circular Loop and a Solenoid (behaves like a bar magnet; B = μ₀nI)',
      'Electromagnet vs Permanent Magnet',
      'Force on a current-carrying conductor in a magnetic field: F = BIl sin θ (Maximum when perpendicular θ = 90°)',
      'Fleming’s Left-Hand Rule: Thumb = Force/Motion, Forefinger = Magnetic Field, Middle finger = Current (F-B-I)',
      'Domestic Electric Circuits: Live wire (red/brown, 220 V), Neutral wire (black/blue, 0 V), Earth wire (green/yellow, safety grounding); Short-circuiting and Overloading; Electric fuse and Earthing'
    ],
    sampleQuestions: [
      'State Fleming’s Left-Hand Rule. Explain how it determines the direction of force on a current-carrying conductor placed in a magnetic field.',
      'What is a solenoid? Draw the pattern of magnetic field lines through and around a current-carrying solenoid. What happens when a soft iron rod is placed inside it?',
      'What is the function of an earth wire? Why is it necessary to earth metallic appliances?'
    ],
    summary: 'Electromagnetism: Biot-Savart circular fields, solenoids, Flemings left-hand rule, and domestic 220V three-wire electrical safety.'
  },
  {
    id: 'c10-sci-13',
    grade: 'Class 10',
    subject: 'Science',
    chapterNumber: 13,
    title: 'Our Environment',
    keyConcepts: [
      'Ecosystem and its components: Biotic (producers, consumers, decomposers) and Abiotic (temperature, rainfall, wind, soil)',
      'Food Chains and Food Webs: Trophic levels (Producers → Primary consumers → Secondary consumers → Tertiary consumers)',
      'Lindeman’s 10% Law of Energy Transfer: Only 10% of energy is transferred to next trophic level; 90% lost as metabolic heat',
      'Biological Magnification (Biomagnification): Progressive increase in concentration of non-biodegradable pesticides (e.g. DDT) at successive trophic levels',
      'Environmental Problems: 1) Ozone Layer Depletion: Ozone (O₃) shielding Earth from harmful UV radiation; Chlorofluorocarbons (CFCs) breaking down ozone; Montreal Protocol (1987), 2) Managing garbage: Biodegradable vs Non-biodegradable waste'
    ],
    sampleQuestions: [
      'What is biological magnification? Explain with an example of an aquatic food chain how top carnivores accumulate maximum pesticide concentrations.',
      'State the 10% law of energy transfer. If 20,000 J of solar energy is captured by producers in an ecosystem, calculate the amount of energy available to: (a) primary consumers, (b) secondary consumers.',
      'How is the ozone layer formed in the stratosphere? Write the photochemical reactions and explain the effect of CFCs on ozone depletion.'
    ],
    summary: 'Ecology: trophic energy transfer dynamics, 10% thermodynamic dissipation rule, biomagnification, and stratospheric ozone conservation.'
  },

  // --- SOCIAL SCIENCE (CBSE Board Core) ---
  {
    id: 'c10-sst-1',
    grade: 'Class 10',
    subject: 'Social Science',
    chapterNumber: 1,
    title: 'The Rise of Nationalism in Europe (History)',
    keyConcepts: [
      'Frederic Sorrieu’s utopian vision of democratic and social republics (1848)',
      'French Revolution and the Idea of the Nation: Civil Code of 1804 (Napoleonic Code)',
      'Liberalism and Zollverein customs union (1834)',
      'Unification of Germany (Otto von Bismarck, Prussian militarism 1871) and Italy (Mazzini, Cavour, Garibaldi, Victor Emmanuel II)',
      'Visualising the Nation: Female allegories (Marianne in France, Germania in Germany)',
      'Nationalism and Imperialism: Balkan nationalist tensions leading to World War I'
    ],
    sampleQuestions: [
      'Explain the revolutionary measures and ideas introduced by French revolutionaries to create a sense of collective identity among the French people.',
      'Describe the process of German unification under the leadership of Otto von Bismarck.',
      'What were the provisions and impact of the Napoleonic Civil Code of 1804?'
    ],
    summary: 'European nationalist movements: French civic nationalism, Napoleonic reforms, German/Italian statecraft, and Balkan geopolitical tensions.'
  },
  {
    id: 'c10-sst-2',
    grade: 'Class 10',
    subject: 'Social Science',
    chapterNumber: 2,
    title: 'Nationalism in India (History)',
    keyConcepts: [
      'First World War, Khilafat, and Non-Cooperation Movement (1920–1922)',
      'Mahatma Gandhi and the idea of Satyagraha (Champaran 1917, Kheda 1918, Ahmedabad 1918)',
      'Rowlatt Act (1919) and Jallianwala Bagh Massacre (13 April 1919 under General Dyer)',
      'Differing strands within the movement: Towns, Countryside (Baba Ramchandra in Awadh, Alluri Sitaram Raju in Gudem Hills), Plantations (Assam tea workers)',
      'Chauri Chaura incident (1922) and withdrawal of Non-Cooperation',
      'Civil Disobedience Movement: Simon Commission, Purna Swaraj (1929 Lahore session), Salt March to Dandi (6 April 1930)',
      'Limits of Civil Disobedience: Dalit participation (Dr. B.R. Ambedkar, Poona Pact 1932), Muslim League concerns',
      'The Sense of Collective Belonging: Bharat Mata image (Abanindranath Tagore), Vande Mataram, folklore, tricolor flag'
    ],
    sampleQuestions: [
      'Why did Mahatma Gandhi choose Salt as a powerful symbol of resistance against British colonial rule? Describe the Dandi March.',
      'Explain the significance of the Poona Pact (1932) signed between Dr. B.R. Ambedkar and Mahatma Gandhi.',
      'How did different social groups (rich peasants, poor peasants, business classes, industrial workers) participate in the Civil Disobedience Movement?'
    ],
    summary: 'Indian freedom struggle: Gandhian Satyagraha, Non-Cooperation, Dandi Salt March, Poona Pact, and cultural anti-colonial collective identity.'
  },
  {
    id: 'c10-sst-3',
    grade: 'Class 10',
    subject: 'Social Science',
    chapterNumber: 3,
    title: 'Resources and Development (Geography)',
    keyConcepts: [
      'Classification of Resources: On the basis of origin (biotic/abiotic), exhaustibility (renewable/non-renewable), ownership (individual, community, national, international), status of development (potential, developed, stock, reserves)',
      'Sustainable Development and Rio de Janeiro Earth Summit 1992 (Agenda 21)',
      'Resource Planning in India and conservation',
      'Land Resources and Land degradation: Soil erosion by water and wind, deforestation, over-irrigation causing salinity',
      'Classification of Soils in India: Alluvial soil (Khadar and Bhangar), Black soil (Regur soil for cotton), Red and Yellow soil, Laterite soil, Arid soil, Forest and Mountain soil'
    ],
    sampleQuestions: [
      'Differentiate between Khadar and Bhangar alluvial soils on the basis of age, texture, and fertility.',
      'Explain the major factors responsible for land degradation in India and suggest three measures to conserve land resources.'
    ],
    summary: 'Economic geography of resource management, Rio Agenda 21, land degradation, and pedological classification of Indian soils.'
  },
  {
    id: 'c10-sst-4',
    grade: 'Class 10',
    subject: 'Social Science',
    chapterNumber: 4,
    title: 'Power Sharing (Political Science)',
    keyConcepts: [
      'Ethnic composition of Belgium (59% Dutch in Flemish, 40% French in Wallonia, 1% German; Brussels: 80% French, 20% Dutch)',
      'Ethnic composition of Sri Lanka (74% Sinhala, 18% Tamil: 13% Sri Lankan Tamil, 5% Indian Tamil; Buddhists vs Hindus/Muslims)',
      'Majoritarianism in Sri Lanka: Sinhala Act of 1956, state preference for Sinhala in jobs/universities, alienation of Tamils leading to civil war',
      'Belgian Model of Accommodation: Equal representation of Dutch and French ministers, Community Government',
      'Why Power Sharing is desirable: Prudential reasons (reduces conflict, ensures political stability) and Moral reasons (spirit of democracy)',
      'Forms of Power Sharing: Horizontal (Legislature, Executive, Judiciary - Checks and Balances), Vertical (Federalism: Centre, State, Local), Social Groups, Political Parties/Coalitions'
    ],
    sampleQuestions: [
      'Compare the ways in which the governments of Belgium and Sri Lanka dealt with the problem of cultural diversity.',
      'Differentiate between horizontal and vertical power-sharing with examples from the Indian constitutional framework.',
      'Why is power sharing desirable in democracies? Distinguish between prudential and moral reasons.'
    ],
    summary: 'Democratic power-sharing models: Belgian constitutional accommodation vs Sri Lankan majoritarian crisis, and horizontal checks and balances.'
  },
  {
    id: 'c10-sst-5',
    grade: 'Class 10',
    subject: 'Social Science',
    chapterNumber: 5,
    title: 'Sectors of the Indian Economy (Economics)',
    keyConcepts: [
      'Three sectors of economic activities: Primary (Agriculture, forestry, fishing), Secondary (Manufacturing, industry), Tertiary (Services, banking, transport, communication)',
      'Gross Domestic Product (GDP): Value of all final goods and services produced within a country during a particular year',
      'Historical change in sectors: Shift from primary to secondary, and then to tertiary dominance in GDP',
      'Disguised Unemployment (Underemployment) in agricultural sector',
      'Creating more employment: MGNREGA 2005 (Mahatma Gandhi National Rural Employment Guarantee Act: 100 days guaranteed wage employment)',
      'Division of sectors: Organised (job security, paid leaves, PF, fixed hours) vs Unorganised (informal, low wages, no job security)'
    ],
    sampleQuestions: [
      'Explain the meaning of Disguised Unemployment with an agricultural example. How can employment opportunities be generated in rural areas?',
      'Why is the tertiary sector gaining immense importance in India? State three reasons.',
      'Distinguish between organised and unorganised sectors with respect to employment conditions.'
    ],
    summary: 'Macroeconomic sectoral analysis: Primary/Secondary/Tertiary GDP contribution, disguised underemployment, and labor protections.'
  },

  // --- ENGLISH (First Flight Core) ---
  {
    id: 'c10-eng-1',
    grade: 'Class 10',
    subject: 'English',
    chapterNumber: 1,
    title: 'A Letter to God & Dust of Snow',
    keyConcepts: [
      'Prose: A Letter to God by G.L. Fuentes (Lencho’s unshakeable faith in God, devastation of corn field by hailstorm, letter asking for 100 pesos, irony of post office employees)',
      'Poetry: Dust of Snow by Robert Frost (Transformation of mood from depressive regret to uplifting appreciation through crow and hemlock tree)',
      'Poetry: Fire and Ice by Robert Frost (Desire/lust as Fire, Hatred/indifference as Ice ending humanity)',
      'Grammar: Subject-Verb Concord, Reported Speech, Analytical Paragraph Writing based on charts/data'
    ],
    sampleQuestions: [
      'Bring out the irony at the end of the story "A Letter to God". Why did Lencho describe the post office employees as a "bunch of crooks"?',
      'How does Robert Frost use nature to signify a change of heart in "Dust of Snow"?',
      'Write an analytical paragraph in 100-120 words analyzing a bar chart representing student career choices.'
    ],
    summary: 'Faith and dramatic irony in Lencho’s epistle, Frost’s modernist symbolic lyricism, and analytical paragraph composition.'
  }
];
