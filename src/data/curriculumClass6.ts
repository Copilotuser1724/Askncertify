import { NCERTChapter } from '../types';

// ==========================================
// CLASS 6 - LATEST NCERT CURRICULUM (2025-26 & 2026-27)
// Developed under the New National Curriculum Framework (NCF-SE / NEP)
// Textbooks: Ganita Prakash (Math), Curiosity (Science), Exploring Society (Social Science), Poorvi (English)
// ==========================================

export const CLASS_6_CHAPTERS: NCERTChapter[] = [
  // --- MATHEMATICS (Ganita Prakash) ---
  {
    id: 'c6-math-1',
    grade: 'Class 6',
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Patterns in Mathematics',
    keyConcepts: [
      'Visual patterns, number patterns, and shape progressions',
      'Odd and Even numbers patterns and sums',
      'Triangular numbers (1, 3, 6, 10, 15...) and Square numbers',
      'Introduction to algebraic thinking using geometric tiles'
    ],
    sampleQuestions: [
      'Find the 6th triangular number and explain how it can be represented as a triangle of dots.',
      'If the sum of consecutive odd numbers starting from 1 is computed (1 + 3 + 5 + 7), what pattern emerges? Find the sum of first 8 odd numbers.'
    ],
    summary: 'Explores number and visual sequences, geometric configurations, and foundational algebraic pattern recognition.'
  },
  {
    id: 'c6-math-2',
    grade: 'Class 6',
    subject: 'Mathematics',
    chapterNumber: 2,
    title: 'Lines and Angles',
    keyConcepts: [
      'Points, line segments, rays, and straight lines',
      'Intersecting lines and parallel lines',
      'Types of angles: Acute (< 90°), Right (90°), Obtuse (> 90° and < 180°), Straight (180°), Reflex (> 180°)',
      'Measuring angles with a protractor and clockwise/anticlockwise turns'
    ],
    sampleQuestions: [
      'Classify the following angles: 35°, 90°, 125°, 180°, 240°.',
      'What fraction of a clockwise revolution does the hour hand of a clock turn through when it goes from 3 to 9?'
    ],
    summary: 'Fundamentals of Euclidean geometry: rays, line segments, angle measurements, and classification.'
  },
  {
    id: 'c6-math-3',
    grade: 'Class 6',
    subject: 'Mathematics',
    chapterNumber: 3,
    title: 'Number Play',
    keyConcepts: [
      'Place value system (Indian and International numeral systems)',
      'Estimation and rounding off to nearest tens, hundreds, thousands',
      'BODMAS / Order of Operations in mental calculations',
      'Divisibility tests for 2, 3, 4, 5, 6, 8, 9, 10, and 11'
    ],
    sampleQuestions: [
      'Using the digits 4, 0, 7, 9 without repetition, write the greatest and smallest 4-digit numbers. Find their difference.',
      'Check whether the number 308 is divisible by 11 using the divisibility rule.'
    ],
    summary: 'Number operations, place value conversions, estimation, and divisibility rules.'
  },
  {
    id: 'c6-math-4',
    grade: 'Class 6',
    subject: 'Mathematics',
    chapterNumber: 4,
    title: 'Data Handling and Presentation',
    keyConcepts: [
      'Collection and organisation of raw data using Tally Marks',
      'Pictographs and interpreting scales',
      'Bar Graphs: Choosing uniform width and proper scale on axes'
    ],
    sampleQuestions: [
      'The number of books sold by a store over 4 days is: Mon 20, Tue 35, Wed 15, Thu 40. Draw a bar graph representing this data.',
      'What is a pictograph? How does choosing a suitable scale prevent confusion?'
    ],
    summary: 'Statistical representation using tally tables, pictographs, and bar charts.'
  },
  {
    id: 'c6-math-5',
    grade: 'Class 6',
    subject: 'Mathematics',
    chapterNumber: 5,
    title: 'Prime Time',
    keyConcepts: [
      'Factors and Multiples',
      'Prime numbers and Composite numbers; Sieve of Eratosthenes',
      'Prime factorisation of numbers (factor tree method)',
      'Highest Common Factor (HCF) and Lowest Common Multiple (LCM)'
    ],
    sampleQuestions: [
      'Find the HCF and LCM of 24, 36, and 40 using the prime factorisation method.',
      'Three traffic lights change after 48s, 72s, and 108s. If they change simultaneously at 7 a.m., when will they change together next?'
    ],
    summary: 'Prime factorisation, HCF, LCM, and real-life synchronization word problems.'
  },
  {
    id: 'c6-math-6',
    grade: 'Class 6',
    subject: 'Mathematics',
    chapterNumber: 6,
    title: 'Perimeter and Area',
    keyConcepts: [
      'Perimeter of regular and irregular closed figures',
      'Perimeter of rectangle = 2(l + b), Perimeter of square = 4 × side, Perimeter of equilateral triangle = 3 × side',
      'Area of rectangle = length × breadth, Area of square = side × side',
      'Unit conversions: 1 m² = 10,000 cm²'
    ],
    sampleQuestions: [
      'A rectangular park is 45 m long and 30 m wide. A path 2.5 m wide is built around it. Find the cost of fencing the park at ₹ 20 per metre.',
      'Find the area of a square whose perimeter is 64 cm.'
    ],
    summary: 'Calculations of perimeter and area for 2D quadrilaterals and regular shapes.'
  },
  {
    id: 'c6-math-7',
    grade: 'Class 6',
    subject: 'Mathematics',
    chapterNumber: 7,
    title: 'Fractions',
    keyConcepts: [
      'Fraction as a part of a whole; Representation on number line',
      'Proper fractions (numerator < denominator), Improper fractions, Mixed fractions',
      'Equivalent fractions and simplest (lowest) form',
      'Addition and subtraction of like and unlike fractions'
    ],
    sampleQuestions: [
      'Simplify: 2/5 + 3/10 + 1/2 by finding the LCM of denominators.',
      'Convert 17/4 into a mixed fraction and represent it on a number line.'
    ],
    summary: 'Fraction types, equivalence, common denominator arithmetic, and number line mapping.'
  },
  {
    id: 'c6-math-8',
    grade: 'Class 6',
    subject: 'Mathematics',
    chapterNumber: 8,
    title: 'The Other Side of Zero (Integers)',
    keyConcepts: [
      'Positive and Negative numbers; The set of Integers (Z)',
      'Number line representation of negative numbers',
      'Comparison and ordering of integers; Absolute value',
      'Addition and Subtraction of integers using rules of signs'
    ],
    sampleQuestions: [
      'Evaluate: (-15) + (+28) - (-12) - (+5).',
      'A submarine is 800 m below sea level. If it ascends 350 m, what is its new elevation relative to sea level?'
    ],
    summary: 'Introduction to negative numbers, integer rules, and real-world directional coordinates.'
  },

  // --- SCIENCE (Curiosity) ---
  {
    id: 'c6-sci-1',
    grade: 'Class 6',
    subject: 'Science',
    chapterNumber: 1,
    title: 'The Wonderful World of Science',
    keyConcepts: [
      'What is science? Observation, hypothesis, experimentation, and inference',
      'Scientific method in daily life',
      'Curiosity and asking questions about nature',
      'Safety precautions in scientific activities'
    ],
    sampleQuestions: [
      'Explain the steps involved in the scientific method with an everyday example.',
      'Why is recording observations accurately crucial in scientific experiments?'
    ],
    summary: 'Introduction to scientific inquiry, observation-driven hypotheses, and experimental validation.'
  },
  {
    id: 'c6-sci-2',
    grade: 'Class 6',
    subject: 'Science',
    chapterNumber: 2,
    title: 'Diversity in the Living World',
    keyConcepts: [
      'Habitats: Terrestrial (deserts, forests, grasslands, mountains) and Aquatic (ponds, rivers, oceans)',
      'Adaptations in plants and animals (e.g., camel in desert, fish in water, cactus leaves modified to spines)',
      'Biotic and Abiotic components of ecosystems',
      'Biodiversity and interconnectedness in ecosystems'
    ],
    sampleQuestions: [
      'Describe three specific adaptations of a camel that enable it to survive in arid desert climates.',
      'How are aquatic plants adapted to survive in flowing water?'
    ],
    summary: 'Ecological habitats, biotic/abiotic factors, and morphological adaptations.'
  },
  {
    id: 'c6-sci-3',
    grade: 'Class 6',
    subject: 'Science',
    chapterNumber: 3,
    title: 'Mindful Eating: A Path to a Healthy Body',
    keyConcepts: [
      'Major nutrients: Carbohydrates, Proteins, Fats, Vitamins, Minerals, Dietary Fibre (Roughage), and Water',
      'Tests for Starch (Iodine test), Protein (Copper sulphate + Caustic soda), and Fats (paper translucency)',
      'Balanced Diet and deficiency diseases (Scurvy - Vit C, Beriberi - Vit B1, Rickets - Vit D, Goitre - Iodine, Anaemia - Iron)',
      'Mindful eating habits and digestion'
    ],
    sampleQuestions: [
      'How do you test the presence of starch in a food item? What color change indicates a positive result?',
      'Complete the deficiency table: (a) Vitamin A deficiency causes ___, (b) Iron deficiency leads to ___.'
    ],
    summary: 'Nutrition science, food chemistry tests, balanced diet composition, and deficiency pathologies.'
  },
  {
    id: 'c6-sci-4',
    grade: 'Class 6',
    subject: 'Science',
    chapterNumber: 4,
    title: 'Exploring Magnets',
    keyConcepts: [
      'Discovery of magnets (Magnes the shepherd); Magnetic and Non-magnetic materials',
      'Poles of a magnet: North (N) and South (S); Poles always exist in pairs',
      'Law of magnetism: Like poles repel, unlike poles attract',
      'Magnetic compass and navigation; Caring for magnets (demagnetisation by heating, dropping, hammering)'
    ],
    sampleQuestions: [
      'Where are the poles of a bar magnet located? How can you show that magnetic attraction is strongest at the poles?',
      'A bar magnet has no markings to indicate its poles. How would you find out near which end is its north pole located?'
    ],
    summary: 'Magnetic properties, pole interactions, geomagnetic navigation, and handling protocols.'
  },
  {
    id: 'c6-sci-5',
    grade: 'Class 6',
    subject: 'Science',
    chapterNumber: 5,
    title: 'Measurement of Length and Motion',
    keyConcepts: [
      'Need for standard units of measurement (SI Unit of length: Metre, m)',
      'Sub-multiples and multiples (mm, cm, km: 1 m = 100 cm = 1000 mm, 1 km = 1000 m)',
      'Correct method of reading a scale (parallax error avoidance)',
      'Types of Motion: Rectilinear (straight line), Circular (along a circle), Periodic (repeats after fixed interval)'
    ],
    sampleQuestions: [
      'Why can a pace or footstep not be used as a standard unit of length?',
      'Identify the type of motion in: (a) Motion of a child on a swing, (b) Motion of the needle of a sewing machine, (c) Motion of a wheel of a bicycle.'
    ],
    summary: 'SI units, precision measurement practices, and classification of motion.'
  },
  {
    id: 'c6-sci-6',
    grade: 'Class 6',
    subject: 'Science',
    chapterNumber: 6,
    title: 'Materials Around Us',
    keyConcepts: [
      'Properties of materials: Appearance (lustre), Hardness, Solubility (soluble vs insoluble), Flotation (density relative to water)',
      'Transparency: Transparent, Translucent, and Opaque objects',
      'Classification of materials for convenience and systematic study'
    ],
    sampleQuestions: [
      'Differentiate between transparent, translucent, and opaque objects with two examples of each.',
      'Why is a tumbler not made with a piece of cloth? Explain based on material properties.'
    ],
    summary: 'Material science classification based on physical and optical properties.'
  },
  {
    id: 'c6-sci-7',
    grade: 'Class 6',
    subject: 'Science',
    chapterNumber: 7,
    title: 'Temperature and Its Measurement',
    keyConcepts: [
      'Concept of heat vs temperature (measure of hotness/coldness)',
      'Clinical thermometer (range 35°C to 42°C, kink to prevent backflow of mercury)',
      'Laboratory thermometer (range -10°C to 110°C)',
      'Digital thermometers and safe modern temperature reading'
    ],
    sampleQuestions: [
      'What is the function of the kink in a clinical thermometer?',
      'Why can a clinical thermometer not be used to measure the boiling temperature of water?'
    ],
    summary: 'Thermodynamic temperature measurement, thermometer construction, and reading protocols.'
  },

  // --- SOCIAL SCIENCE (Exploring Society: India and Beyond) ---
  {
    id: 'c6-sst-1',
    grade: 'Class 6',
    subject: 'Social Science',
    chapterNumber: 1,
    title: 'Locating Places on the Earth',
    keyConcepts: [
      'Globe: Model of the Earth; Equator, North Pole, South Pole',
      'Parallels of Latitude: Tropic of Cancer (23.5° N), Tropic of Capricorn (23.5° S), Arctic Circle, Antarctic Circle',
      'Heat Zones of Earth: Torrid Zone, Temperate Zones, Frigid Zones',
      'Meridians of Longitude: Prime Meridian (0° at Greenwich), Longitude and Time, Indian Standard Time (82.5° E)'
    ],
    sampleQuestions: [
      'Differentiate between Latitudes and Longitudes with three key points.',
      'Why does the Torrid Zone receive maximum amount of heat from the Sun?'
    ],
    summary: 'Geographic coordinate system, latitude/longitude grids, heat zones, and standard time calculations.'
  },
  {
    id: 'c6-sst-2',
    grade: 'Class 6',
    subject: 'Social Science',
    chapterNumber: 2,
    title: 'Oceans and Continents',
    keyConcepts: [
      'Four realms of the Earth: Lithosphere, Hydrosphere, Atmosphere, and Biosphere',
      'Seven continents: Asia, Africa, North America, South America, Antarctica, Europe, Australia',
      'Major oceans: Pacific, Atlantic, Indian, Southern, Arctic Ocean',
      'Continental drift and marine biodiversity basics'
    ],
    sampleQuestions: [
      'Name the major continents and identify which continent the Equator, Tropic of Cancer, and Tropic of Capricorn all pass through.',
      'Why is the Biosphere considered the most vital domain of the Earth for living organisms?'
    ],
    summary: 'Planetary physical geography: continental landmasses, oceanic bodies, and biosphere dynamics.'
  },
  {
    id: 'c6-sst-5',
    grade: 'Class 6',
    subject: 'Social Science',
    chapterNumber: 5,
    title: 'India, That Is Bharat',
    keyConcepts: [
      'Geographical extent and boundaries of India (Himalayas in north, Arabian Sea in west, Bay of Bengal in east, Indian Ocean in south)',
      'Political and administrative divisions (28 States and 8 Union Territories)',
      'Physical divisions: Northern Mountains, Northern Indian Plains, Peninsular Plateau, Great Indian Desert, Coastal Plains, Islands',
      'Unity in diversity across geography and culture'
    ],
    sampleQuestions: [
      'Describe the major physical divisions of India with their distinct geographical features.',
      'What are the neighbouring countries of India sharing land borders?'
    ],
    summary: 'Geopolitical and physical geography of the Indian subcontinent.'
  },
  {
    id: 'c6-sst-10',
    grade: 'Class 6',
    subject: 'Social Science',
    chapterNumber: 10,
    title: 'Grassroots Democracy: Governance in Rural and Urban Areas',
    keyConcepts: [
      'Panchayati Raj system: Gram Sabha, Gram Panchayat, Panchayat Samiti, and Zila Parishad',
      'Functions of the Sarpanch and Ward Members',
      'Urban Local Governance: Municipal Corporation and Municipal Council',
      'Importance of citizen participation in local development'
    ],
    sampleQuestions: [
      'What is the Gram Sabha? What is the relationship between the Gram Sabha and the Gram Panchayat?',
      'Explain the key responsibilities of a Municipal Corporation in a city.'
    ],
    summary: 'Local democratic self-governance in Indian villages and municipal urban centers.'
  },

  // --- ENGLISH (Poorvi) ---
  {
    id: 'c6-eng-1',
    grade: 'Class 6',
    subject: 'English',
    chapterNumber: 1,
    title: 'A Bottle of Dew & The Raven and the Fox',
    keyConcepts: [
      'Prose: A Bottle of Dew (Story of hard work, agriculture, and wisdom over superstition)',
      'Poetry: The Raven and the Fox (Aesop fable on flattery and gullibility)',
      'Grammar: Nouns (Common, Proper, Collective, Abstract), Simple Present Tense'
    ],
    sampleQuestions: [
      'How did Rama Natha realise the true value of hard work in "A Bottle of Dew"?',
      'Identify the abstract nouns in: "Honesty and wisdom bring true happiness."'
    ],
    summary: 'Reading comprehension on perseverance, fable analysis, and noun classification.'
  }
];
