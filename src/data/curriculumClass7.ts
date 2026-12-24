import { NCERTChapter } from '../types';

// ==========================================
// CLASS 7 - LATEST NCERT NEP CURRICULUM (2025-26 & 2026-27)
// Official Textbooks: Ganita Prakash (Math), Curiosity (Science),
// Exploring Society (Social Science), Poorvi (English)
// ==========================================

export const CLASS_7_CHAPTERS: NCERTChapter[] = [
  // --- MATHEMATICS: GANITA PRAKASH (GRADE 7) ---
  {
    id: 'c7-gp-1',
    grade: 'Class 7',
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Large Numbers Around Us',
    keyConcepts: [
      'Indian and International number systems up to 8 and 9 digits (crores, billions)',
      'Place value, face value, expanded forms, and commas grouping rules',
      'Estimation of large quantities using rounding off to nearest tens, hundreds, thousands, and lakhs',
      'Roman Numerals (rules of addition, subtraction, and non-repetition: I, V, X, L, C, D, M)',
      'Real-world data handling: national budgets, cosmic distances, population census numbers'
    ],
    sampleQuestions: [
      'Write the number 73,75,307 in expanded form and in the International system of numeration.',
      'Estimate the product: 5281 × 3491 by rounding off each number to its greatest place.',
      'Express the following numbers in Roman numerals: (a) 73, (b) 92, (c) 1984.'
    ],
    summary: 'Mastery of large multi-digit numbers, Indian vs International place value systems, estimation arithmetic, and Roman numerals.'
  },
  {
    id: 'c7-gp-2',
    grade: 'Class 7',
    subject: 'Mathematics',
    chapterNumber: 2,
    title: 'Arithmetic Expressions',
    keyConcepts: [
      'Order of operations: The BODMAS / PEMDAS rule (Brackets, Orders, Division, Multiplication, Addition, Subtraction)',
      'Types of brackets and their hierarchy: Vinculum / bar, Parentheses ( ), Braces { }, Square brackets [ ]',
      'Evaluation of complex arithmetic expressions with integers, negative numbers, and fractions',
      'Formulating arithmetic expressions from word scenarios and problem statements',
      'Distributive property application in rapid mental arithmetic'
    ],
    sampleQuestions: [
      'Simplify: 25 - [20 - {10 - (7 - 5 - 3)}].',
      'Evaluate using BODMAS: (-20) + (-8) ÷ (-2) - 3 × (-4).',
      'A fruit seller bought 15 boxes of apples with 24 apples each and 10 boxes with 18 apples each. Write a single arithmetic expression and calculate total apples.'
    ],
    summary: 'Systematic evaluation of complex expressions with bracket hierarchy, BODMAS rule, and integer operations.'
  },
  {
    id: 'c7-gp-3',
    grade: 'Class 7',
    subject: 'Mathematics',
    chapterNumber: 3,
    title: 'A Peek Beyond the Point',
    keyConcepts: [
      'Decimal representation of fractions and place value to tenths, hundredths, thousandths',
      'Multiplication of decimals by powers of 10 and decimals by decimals',
      'Division of decimal numbers by whole numbers and decimals',
      'Conversion of units using decimals: money (Rupees/Paise), length (mm, cm, m, km), mass (g, kg)',
      'Non-terminating recurring vs terminating decimal patterns'
    ],
    sampleQuestions: [
      'Find: 0.2 × 0.16 and evaluate 76.5 ÷ 0.15.',
      'Each side of a regular polygon is 2.5 cm. The perimeter is 12.5 cm. How many sides does the polygon have?',
      'Express 45 mm in cm, m, and km using decimal notation.'
    ],
    summary: 'Decimal arithmetic, place value expansions beyond the decimal point, unit metric conversions, and division techniques.'
  },
  {
    id: 'c7-gp-4',
    grade: 'Class 7',
    subject: 'Mathematics',
    chapterNumber: 4,
    title: 'Expressions using Letter-Numbers',
    keyConcepts: [
      'Transition from arithmetic to algebra: variables, constants, and algebraic terms',
      'Coefficients, like terms, and unlike terms in algebraic expressions',
      'Addition and subtraction of algebraic expressions: horizontal and column methods',
      'Evaluating algebraic expressions by substituting numerical values for variables',
      'Formulating linear equations from daily life scenarios'
    ],
    sampleQuestions: [
      'Add: 7xy + 5yz - 3zx, 4yz + 9zx - 4y, and -3xz + 5x - 2xy.',
      'Subtract (2a - 3b + 4c) from (5a + 7b - 2c).',
      'If m = 2 and n = -3, find the numerical value of: 3m²n - 2mn² + 5.'
    ],
    summary: 'Foundational algebra: letter-number variables, monomial/binomial operations, like-term grouping, and value substitution.'
  },
  {
    id: 'c7-gp-5',
    grade: 'Class 7',
    subject: 'Mathematics',
    chapterNumber: 5,
    title: 'Parallel and Intersecting Lines',
    keyConcepts: [
      'Basic geometric entities: Point, Line segment, Ray, and Line',
      'Pairs of angles: Complementary (sum = 90°), Supplementary (sum = 180°), Adjacent angles, Linear pair, Vertically opposite angles',
      'Transversal intersecting two lines: Interior angles, Exterior angles, Corresponding angles, Alternate interior and exterior angles',
      'Properties of angles when lines are parallel: Corresponding angles are equal, Alternate interior angles are equal, Interior angles on same side of transversal are supplementary',
      'Checking for parallelism using angle criteria'
    ],
    sampleQuestions: [
      'Two complementary angles are in the ratio 4:5. Find the measure of each angle.',
      'In a figure, two parallel lines l and m are cut by a transversal t. If one interior alternate angle is 65°, find all other angles.',
      'Prove that if two lines intersect, the vertically opposite angles are equal.'
    ],
    summary: 'Geometric line relationships, transversals, angle pairs, and parallel line validation theorems.'
  },
  {
    id: 'c7-gp-6',
    grade: 'Class 7',
    subject: 'Mathematics',
    chapterNumber: 6,
    title: 'Number Play',
    keyConcepts: [
      'Divisibility tests for 2, 3, 4, 5, 6, 8, 9, 10, and 11 with algebraic justifications',
      'Generalised form of 2-digit and 3-digit numbers (10a + b and 100a + 10b + c)',
      'Number puzzles, cryptarithms (letters for digits), and magic squares',
      'Prime factorisation, HCF (Highest Common Factor), and LCM (Lowest Common Multiple) properties',
      'Patterns in square numbers and triangular numbers'
    ],
    sampleQuestions: [
      'If the 4-digit number 24x8 is divisible by 9, find the possible values of digit x.',
      'Find the values of letters A and B in the cryptarithm: 3 A + 2 5 = B 2.',
      'Construct a 3 × 3 magic square using numbers from 1 to 9 where the magic sum is 15.'
    ],
    summary: 'Number theory exploration: divisibility proofs, cryptarithms, generalised place values, and mathematical puzzles.'
  },
  {
    id: 'c7-gp-7',
    grade: 'Class 7',
    subject: 'Mathematics',
    chapterNumber: 7,
    title: 'A Tale of Three Intersecting Lines',
    keyConcepts: [
      'Definition of triangle, vertices, sides, and interior angles',
      'Classification of triangles: By sides (Scalene, Isosceles, Equilateral) and By angles (Acute, Right, Obtuse)',
      'Medians and Altitudes of a triangle',
      'Exterior Angle Property of a triangle: Exterior angle = Sum of two interior opposite angles',
      'Angle Sum Property: Sum of interior angles of a triangle = 180°',
      'Triangle Inequality Theorem: Sum of lengths of any two sides > length of third side',
      'The Pythagoras Property in Right-angled Triangles: Hypotenuse² = Base² + Perpendicular²'
    ],
    sampleQuestions: [
      'An exterior angle of a triangle is 110° and its two interior opposite angles are equal. Find each of these angles.',
      'Is it possible to have a triangle with sides 3 cm, 6 cm, and 7 cm? Justify using triangle inequality.',
      'A 15 m long ladder reaches a window 12 m high from the ground on placing it against a wall. Find the distance of the foot of the ladder from the wall.'
    ],
    summary: 'Triangular geometry, angle sum and exterior angle theorems, side inequality laws, and the Pythagorean theorem.'
  },
  {
    id: 'c7-gp-8',
    grade: 'Class 7',
    subject: 'Mathematics',
    chapterNumber: 8,
    title: 'Working with Fractions',
    keyConcepts: [
      'Proper fractions, improper fractions, and mixed fractions representation',
      'Multiplication of fractions: Product of numerators / Product of denominators',
      'Reciprocal of a fraction and division of fractions (keep, change, flip)',
      'Fraction as an operator "of" (e.g., 1/2 of 24 = 12)',
      'Comparing and ordering fractions with unlike denominators using LCM',
      'Real-world fraction word problems (sharing, recipes, measurements)'
    ],
    sampleQuestions: [
      'Evaluate: (3/7) × (21/15) ÷ (9/5).',
      'Vidya and Pratap went for a picnic. Their mother gave them a water bottle that contained 5 litres of water. Vidya consumed 2/5 of the water. Pratap consumed the remaining water. How much water did Pratap drink?',
      'Arrange in descending order: 2/9, 2/3, 8/21.'
    ],
    summary: 'Fraction arithmetic, multiplication, division reciprocals, order operations, and practical application problems.'
  },

  // --- SCIENCE: CURIOSITY (GRADE 7) ---
  {
    id: 'c7-cur-1',
    grade: 'Class 7',
    subject: 'Science',
    chapterNumber: 1,
    title: 'The Ever-Evolving World of Science',
    keyConcepts: [
      'The nature of scientific inquiry: observation, hypothesizing, experimentation, and conclusion',
      'Scientific method in daily life and historical milestones in Indian and global science',
      'Laboratory safety rules, handling glassware, measuring instruments, and burner precautions',
      'Interdisciplinary nature of science connecting physics, chemistry, biology, and earth systems'
    ],
    sampleQuestions: [
      'What are the core steps of the scientific method? Illustrate with a simple daily life problem.',
      'Why is accurate measurement and documentation crucial in scientific experiments?'
    ],
    summary: 'Foundations of scientific investigation, hypothesis testing, lab ethics, and experimental methodologies.'
  },
  {
    id: 'c7-cur-2',
    grade: 'Class 7',
    subject: 'Science',
    chapterNumber: 2,
    title: 'Exploring Substances: Acidic, Basic, and Neutral',
    keyConcepts: [
      'Acids: Sour taste, turn blue litmus red (Hydrochloric acid, Acetic acid in vinegar, Citric acid in lemon, Lactic acid in curd)',
      'Bases: Bitter taste, soapy to touch, turn red litmus blue (Sodium hydroxide, Calcium hydroxide in lime water, Magnesium hydroxide)',
      'Natural Indicators: Litmus (lichens), Turmeric paper, China rose petals; Synthetic indicators: Phenolphthalein',
      'Neutralisation reaction: Acid + Base → Salt + Water + Heat (e.g. HCl + NaOH → NaCl + H₂O)',
      'Everyday applications: Antacid treatment for acidity (Milk of Magnesia), Calamine lotion for ant stings (Formic acid), Soil treatment with slaked lime'
    ],
    sampleQuestions: [
      'What is a neutralisation reaction? Write a balanced equation and explain what happens to temperature during neutralisation.',
      'You are given three liquids: hydrochloric acid, sodium hydroxide, and sugar solution. How will you identify them using only turmeric indicator?'
    ],
    summary: 'Chemical characterisation of acids, bases, and neutral solutions, indicator testing, and real-world neutralisation applications.'
  },
  {
    id: 'c7-cur-3',
    grade: 'Class 7',
    subject: 'Science',
    chapterNumber: 3,
    title: 'Electricity: Circuits and their Components',
    keyConcepts: [
      'Standard circuit symbols for electric cell, bulb, switch in ON/OFF positions, battery, and connecting wires',
      'Closed vs open electric circuits and current flow direction (positive to negative terminal)',
      'Heating effect of electric current: Joule heating, Nichrome filament wire, Electric fuse and MCB (Miniature Circuit Breaker)',
      'Magnetic effect of electric current: Oersted’s experiment (compass needle deflection)',
      'Electromagnet construction and working mechanism of an Electric Bell'
    ],
    sampleQuestions: [
      'Draw the circuit diagram of a simple closed circuit containing a battery of two cells, an open switch, and an electric bulb.',
      'Explain the working of an electric fuse. Why is copper wire not recommended as a fuse wire?',
      'How does an electric bell ring continuously using an electromagnet and striker mechanism?'
    ],
    summary: 'Circuit diagrams, Joule heating effects, electrical safety with fuses/MCBs, and magnetic electromagnetism.'
  },
  {
    id: 'c7-cur-4',
    grade: 'Class 7',
    subject: 'Science',
    chapterNumber: 4,
    title: 'The World of Metals and Non-metals',
    keyConcepts: [
      'Physical properties of metals: Malleability, Ductility, Sonorous, Good conductors of heat and electricity, Metallic lustre',
      'Physical properties of non-metals: Brittle, Poor conductors (except graphite), Dull appearance (except iodine)',
      'Chemical reactions: Reaction with oxygen (formation of basic metal oxides vs acidic non-metal oxides)',
      'Reaction with water and dilute acids (evolution of Hydrogen gas tested with popping sound)',
      'Displacement reactions in aqueous solutions (more reactive metal displaces less reactive metal, e.g., Fe + CuSO₄ → FeSO₄ + Cu)'
    ],
    sampleQuestions: [
      'What happens when an iron nail is dipped in copper sulphate solution? State the color change and write the chemical equation.',
      'Why are bells in temples made of metals rather than wood or plastics? Explain the physical property involved.'
    ],
    summary: 'Physical and chemical properties of metallic and non-metallic elements, reactivity series, and displacement reactions.'
  },
  {
    id: 'c7-cur-5',
    grade: 'Class 7',
    subject: 'Science',
    chapterNumber: 5,
    title: 'Changes Around Us: Physical and Chemical',
    keyConcepts: [
      'Physical changes: Reversible changes in physical state/shape/size with no new substance formed (e.g., melting ice, boiling water)',
      'Chemical changes: Irreversible transformation producing new substances with energy change, gas release, or color shift',
      'Rusting of iron: 4Fe + 3O₂ + 2xH₂O → 2Fe₂O₃·xH₂O (requires both moisture and oxygen)',
      'Prevention of rusting: Painting, Greasing, Galvanisation (coating with zinc)',
      'Crystallisation: Physical technique for purifying soluble substances (e.g. Copper sulphate crystals)'
    ],
    sampleQuestions: [
      'Classify the following into physical and chemical changes: (a) Rusting of iron, (b) Burning of candle wax, (c) Melting of wax, (d) Digestion of food.',
      'Explain why rusting is faster in coastal areas compared to desert areas.'
    ],
    summary: 'Physical reversibility vs chemical transformation, corrosion kinetics of iron, and crystal purification.'
  },
  {
    id: 'c7-cur-6',
    grade: 'Class 7',
    subject: 'Science',
    chapterNumber: 6,
    title: 'Adolescence: A Stage of Growth and Change',
    keyConcepts: [
      'Puberty and physical transitions: Growth spurt, change in body proportions, voice deepening (larynx development)',
      'Secondary sexual characteristics in boys and girls',
      'Hormonal regulation: Endocrine system, Pituitary gland, Testosterone, Estrogen',
      'Nutritional requirements during adolescence: Balanced diet rich in proteins, iron, calcium, and vitamins',
      'Mental and emotional well-being and personal hygiene'
    ],
    sampleQuestions: [
      'What is Adam’s apple? Why is it more prominent in boys during puberty?',
      'Why is iron an essential mineral in the diet of growing adolescents?'
    ],
    summary: 'Biological changes during puberty, hormonal orchestration, nutritional needs, and adolescent health.'
  },
  {
    id: 'c7-cur-7',
    grade: 'Class 7',
    subject: 'Science',
    chapterNumber: 7,
    title: 'Heat Transfer in Nature',
    keyConcepts: [
      'Temperature: Degree of hotness or coldness measured by thermometers (Clinical vs Laboratory thermometer, Celsius scale)',
      'Three modes of heat transfer:',
      '1. Conduction: Heat transfer in solids from particle to particle without actual movement of matter (Conductors vs Insulators)',
      '2. Convection: Heat transfer in liquids and gases by bulk movement of heated fluids (Convection currents, Sea breeze and Land breeze)',
      '3. Radiation: Heat transfer through electromagnetic waves without requiring any material medium (Solar radiation, absorption by dark vs light surfaces)',
      'Thermos flask construction minimizing all three modes of heat loss'
    ],
    sampleQuestions: [
      'Explain the mechanism of Sea Breeze and Land Breeze in coastal areas with the help of a neat sketch.',
      'Why are cooking utensils made of metals like aluminium and copper, while their handles are made of bakelite or wood?'
    ],
    summary: 'Thermodynamics of heat: conduction, convection currents, radiation thermodynamics, and thermal insulation.'
  },
  {
    id: 'c7-cur-8',
    grade: 'Class 7',
    subject: 'Science',
    chapterNumber: 8,
    title: 'Measurement of Time and Motion',
    keyConcepts: [
      'Speed = Distance / Time; Standard SI Unit: m/s (1 km/h = 5/18 m/s)',
      'Uniform motion (equal distances in equal intervals of time) vs Non-uniform motion',
      'Simple pendulum: Periodic oscillation, Length of pendulum, Mean position, Amplitude, Time period',
      'Time period equation: T = Total time / Number of complete oscillations',
      'Distance-Time graphs: Straight line graph represents uniform speed; Slope = Speed'
    ],
    sampleQuestions: [
      'A simple pendulum completes 40 oscillations in 64 seconds. Calculate its time period and frequency.',
      'A car travels a distance of 180 km in 3 hours. Calculate its speed in: (a) km/h, (b) m/s.'
    ],
    summary: 'Kinematics: distance, time, velocity, simple pendulum periodicity, and distance-time graphical interpretation.'
  },
  {
    id: 'c7-cur-9',
    grade: 'Class 7',
    subject: 'Science',
    chapterNumber: 9,
    title: 'Life Processes in Animals',
    keyConcepts: [
      'Animal nutrition: Ingestion, Digestion, Absorption, Assimilation, and Egestion',
      'Human digestive system: Mouth (salivary amylase), Oesophagus (peristalsis), Stomach (HCl, pepsin), Small intestine (bile, pancreatic juice, villi), Large intestine',
      'Respiration in animals: Aerobic vs Anaerobic respiration; Breathing organs (Lungs in humans, Gills in fish, Moist skin in earthworms, Spiracles/tracheae in insects)',
      'Circulation: Heart (4 chambers), Blood components (RBC, WBC, Platelets, Plasma), Blood vessels (Arteries, Veins, Capillaries)',
      'Excretion in animals: Human excretory system (Kidneys, Ureters, Urinary bladder, Urethra, Nephrons)'
    ],
    sampleQuestions: [
      'Describe the role of hydrochloric acid and mucus secreted by the gastric glands of the stomach.',
      'Differentiate between Arteries and Veins on structure, blood pressure, valves, and direction of blood flow.'
    ],
    summary: 'Comprehensive animal physiology: digestive anatomy, respiration mechanics, circulatory dynamics, and kidney excretion.'
  },
  {
    id: 'c7-cur-10',
    grade: 'Class 7',
    subject: 'Science',
    chapterNumber: 10,
    title: 'Life Processes in Plants',
    keyConcepts: [
      'Autotrophic nutrition: Photosynthesis equation: 6CO₂ + 6H₂O + Sunlight + Chlorophyll → C₆H₁₂O₆ + 6O₂',
      'Heterotrophic plants: Parasitic (Cuscuta/Amarbel), Insectivorous (Pitcher plant), Saprotrophic (Fungi/mushrooms), Symbiotic (Lichens)',
      'Transport of water and minerals: Xylem vessels, Transpiration pull in stomata',
      'Transport of food: Phloem (Translocation)',
      'Reproduction in plants: Asexual (Vegetative propagation, Budding in yeast, Fragmentation in Spirogyra, Spore formation) vs Sexual reproduction (Flower anatomy, Pollination, Fertilisation, Seed dispersal)'
    ],
    sampleQuestions: [
      'Draw a labelled diagram of the reproductive parts of a flower (Stamen and Pistil) and explain self-pollination vs cross-pollination.',
      'Explain how transpiration helps in pulling water to great heights in tall forest trees.'
    ],
    summary: 'Plant biology: photosynthesis biochemistry, vascular xylem/phloem transport, and sexual/asexual botanical reproduction.'
  },
  {
    id: 'c7-cur-11',
    grade: 'Class 7',
    subject: 'Science',
    chapterNumber: 11,
    title: 'Light: Shadows and Reflections',
    keyConcepts: [
      'Rectilinear propagation: Light travels in straight lines (demonstrated by bent pipe experiment)',
      'Reflection from a plane mirror: Virtual, erect, same size, same distance behind mirror, Laterally inverted',
      'Spherical mirrors: Concave mirror (converging; real/inverted images, used in solar cookers, dentist mirrors) and Convex mirror (diverging; virtual, erect, diminished images, rear-view automobile mirrors)',
      'Lenses: Convex lens (converging) vs Concave lens (diverging)',
      'Dispersion of light: Splitting white light into 7 constituent colors (VIBGYOR) through glass prism; Newton’s colour disc'
    ],
    sampleQuestions: [
      'State the two laws of reflection and describe two properties of images formed by a plane mirror.',
      'Why is a convex mirror used as a rear-view mirror in vehicles instead of a plane mirror?'
    ],
    summary: 'Optics: rectilinear propagation, laws of reflection, spherical concave/convex mirrors, refractive lenses, and rainbow dispersion.'
  },
  {
    id: 'c7-cur-12',
    grade: 'Class 7',
    subject: 'Science',
    chapterNumber: 12,
    title: 'Earth, Moon, and the Sun',
    keyConcepts: [
      'Celestial motions: Earth’s rotation (day and night, 24 hours) and revolution (seasons, 365.25 days)',
      'Phases of the Moon: Waxing and waning cycle (New moon, Crescent, Gibbous, Full moon in ~29.5 days)',
      'Eclipses: Solar Eclipse (Moon between Sun and Earth) and Lunar Eclipse (Earth between Sun and Moon)',
      'Tides in oceans: Gravitational pull of Moon and Sun (Spring tides and Neap tides)',
      'Solar system overview and space exploration missions (Chandrayaan, Aditya-L1)'
    ],
    sampleQuestions: [
      'With a neat labelled diagram, explain the celestial arrangement during a Total Solar Eclipse.',
      'What causes the different phases of the Moon as viewed from Earth?'
    ],
    summary: 'Astronomy: planetary rotation/revolution, lunar phases, solar/lunar eclipses, and oceanic gravitational tides.'
  },

  // --- ENGLISH: POORVI (GRADE 7) ---
  {
    id: 'c7-eng-1',
    grade: 'Class 7',
    subject: 'English',
    chapterNumber: 1,
    title: 'The Day the River Spoke & Try Again',
    keyConcepts: [
      'Prose: The Day the River Spoke (Janu, a young girl with physical limitations, learns about determination, education, and observing nature along the riverbank)',
      'Poem: Try Again by William Edward Hickson (Perseverance, resilience after initial failure, patience, and unwavering effort)',
      'Grammar: Simple Present vs Present Continuous tense, Synonyms and Antonyms'
    ],
    sampleQuestions: [
      'How did the river inspire Janu to pursue her dreams despite her physical challenges?',
      'What moral lesson does William Edward Hickson convey in "Try Again" regarding repeated effort?'
    ],
    summary: 'Resilience, inclusion, determination against odds, and grammatical verb tense mastery.'
  },
  {
    id: 'c7-eng-2',
    grade: 'Class 7',
    subject: 'English',
    chapterNumber: 2,
    title: 'Animals, Birds, and Dr. Dolittle',
    keyConcepts: [
      'Prose: Dr. Dolittle learning animal languages from Polynesia the parrot, empathy towards all living creatures, animal welfare',
      'Grammar: Subject-Verb Agreement, Collective nouns for animals and birds, Direct and Indirect Speech basics'
    ],
    sampleQuestions: [
      'How did Dr. Dolittle discover that animals have their own languages and modes of communication?',
      'Rewrite the sentences correcting subject-verb agreement errors.'
    ],
    summary: 'Empathy toward nature, animal communication themes, and subject-verb concord.'
  },
  {
    id: 'c7-eng-3',
    grade: 'Class 7',
    subject: 'English',
    chapterNumber: 3,
    title: 'My Brother’s Great Invention & Paper Boats',
    keyConcepts: [
      'Prose: My Brother’s Great Invention (Curiosity, engineering mindset, childhood imagination and humorous trials)',
      'Poem: Paper Boats by Rabindranath Tagore (Childhood dreams, innocence, sending messages to distant lands, connection with nature)',
      'Grammar: Adjectives of Quality and Quantity, Degrees of Comparison (Positive, Comparative, Superlative)'
    ],
    sampleQuestions: [
      'What desires and thoughts does the child send with his paper boats in Rabindranath Tagore’s poem?',
      'Change the degrees of comparison: Iron is more useful than any other metal.'
    ],
    summary: 'Poetic nostalgia, childhood creative curiosity, and adjective degree transformations.'
  },
  {
    id: 'c7-eng-4',
    grade: 'Class 7',
    subject: 'English',
    chapterNumber: 4,
    title: 'The Tunnel & Travel',
    keyConcepts: [
      'Prose: The Tunnel by Ruskin Bond (Ranji watching trains pass through the hill tunnel, encounters with leopard, peaceful coexistence with wild nature)',
      'Poem: Travel by Edna St. Vincent Millay (Wanderlust, the romance of railway travel, yearning to explore distant worlds)',
      'Grammar: Prepositions of Place, Time, and Movement; Paragraph Writing on Travel Experiences'
    ],
    sampleQuestions: [
      'Describe Ranji’s encounter with the watchman Sunder Singh at the tunnel.',
      'Write a descriptive paragraph (100-120 words) on an exciting train journey through mountains.'
    ],
    summary: 'Ruskin Bond nature narrative, wanderlust poetry, and prepositional accuracy in descriptive writing.'
  },
  {
    id: 'c7-eng-5',
    grade: 'Class 7',
    subject: 'English',
    chapterNumber: 5,
    title: 'A Homage to Our Brave Soldiers & Rani Abbakka',
    keyConcepts: [
      'Prose: National War Memorial, supreme sacrifices of Indian soldiers in defending national integrity, Param Vir Chakra awardees',
      'Historical Play: Rani Abbakka Chowta of Ullal (The fearless 16th-century coastal queen who repeatedly defeated Portuguese colonial naval forces)',
      'Grammar: Active and Passive Voice, Formal Letter to the Editor regarding patriotism and youth discipline'
    ],
    sampleQuestions: [
      'Why is Rani Abbakka remembered as one of the earliest freedom fighters against European colonial powers?',
      'Convert to Passive Voice: (a) The brave soldiers defended the mountain pass. (b) The nation honours the martyrs.'
    ],
    summary: 'National valor, historical anti-colonial resistance of Rani Abbakka, and active-passive voice mechanics.'
  },

  // --- SOCIAL SCIENCE: EXPLORING SOCIETY (GRADE 7) ---
  {
    id: 'c7-soc-1',
    grade: 'Class 7',
    subject: 'Social Science',
    chapterNumber: 1,
    title: 'Locating Places on Earth & The Changing Planet',
    keyConcepts: [
      'Latitudes (Equator 0°, Tropics, Polar circles) and Longitudes (Prime Meridian 0° Greenwich, International Date Line)',
      'Standard Time and Indian Standard Time (IST: 82°30\' E passing through Mirzapur, +5:30 GMT)',
      'Endogenic forces (Earthquakes, Volcanoes) and Exogenic forces (Weathering, River erosion, Glacial moraines, Wind sand dunes)',
      'Plate tectonics and continental drift dynamics'
    ],
    sampleQuestions: [
      'Why is 82°30\' E chosen as the Standard Meridian of India? Explain its relationship with Greenwich Mean Time.',
      'Explain how sea waves create coastal landforms: Sea caves, Sea arches, Stacks, and Sea cliffs.'
    ],
    summary: 'Cartographic coordinate systems, time zones, internal plate tectonics, and external weathering landforms.'
  },
  {
    id: 'c7-soc-2',
    grade: 'Class 7',
    subject: 'Social Science',
    chapterNumber: 2,
    title: 'Medieval India: Polities, Kingdoms, and Administration',
    keyConcepts: [
      'Rise of regional kingdoms between 7th and 12th centuries: Cholas, Rashtrakutas, Gurjara-Pratiharas, Palas',
      'The Chola Empire: Local self-government, Ur and Sabha, agrarian expansion through Kaveri river canal irrigation',
      'Delhi Sultanate administration: Iqtadars / Muqtis, taxation under Alauddin Khalji and Muhammad bin Tughlaq',
      'Mughal Empire: Akbar’s administrative policies, Mansabdari and Jagirdari systems, Sulh-i-Kul (universal peace)'
    ],
    sampleQuestions: [
      'Describe the distinctive features of village administration under the Cholas based on Uttaramerur inscriptions.',
      'What were the key features of the Mansabdari system introduced by Emperor Akbar?'
    ],
    summary: 'Medieval political structures: Chola agrarian democracy, Delhi Sultanate military revenue, and Mughal Mansabdari systems.'
  },
  {
    id: 'c7-soc-3',
    grade: 'Class 7',
    subject: 'Social Science',
    chapterNumber: 3,
    title: 'Democracy in Action: Equality, Gender, and Media',
    keyConcepts: [
      'Equality in Indian Democracy: Article 15 (prohibition of discrimination), Universal Adult Suffrage, Midday Meal Scheme',
      'Role of State Government: Legislative Assembly (MLAs), Governor, Chief Minister, Council of Ministers',
      'Growing up as Boys and Girls: Gender socialisation, devaluation of domestic unpaid care work, Domestic Workers rights',
      'Role of Media in Democracy: Balanced reporting, censorship, public opinion formation, media ethics'
    ],
    sampleQuestions: [
      'What steps has the Government of India taken to implement the constitutional mandate of equality in society?',
      'How does mass media play a vital role in forming public opinion in a democratic society?'
    ],
    summary: 'Constitutional equality, state legislative mechanisms, gender sociology, and independent democratic media.'
  }
];
