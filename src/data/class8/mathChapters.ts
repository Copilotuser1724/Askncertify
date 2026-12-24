import { NCERTChapter } from '../../types';

// =========================================================================
// NCERT CLASS 8 MATHEMATICS - OFFICIAL RATIONALISED SYLLABUS
// Direct from official NCERT Class 8 Mathematics Textbook
// =========================================================================

export const CLASS_8_MATH_CHAPTERS: NCERTChapter[] = [
  {
    id: 'c8-math-1',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Rational Numbers',
    summary: 'Properties of rational numbers (closure, commutativity, associativity, distributivity), identity and inverse elements, and operations on rational numbers.',
    keyConcepts: [
      'Definition of Rational Number: Any number that can be expressed in the form p/q, where p and q are integers and q ≠ 0',
      'Closure Property: Rational numbers are closed under addition, subtraction, and multiplication, but not division (division by 0 is undefined)',
      'Commutative Property: a + b = b + a and a × b = b × a (Holds for addition and multiplication; does not hold for subtraction and division)',
      'Associative Property: (a + b) + c = a + (b + c) and (a × b) × c = a × (b × c) (Holds for addition and multiplication)',
      'Role of Zero (Additive Identity): a/b + 0 = 0 + a/b = a/b',
      'Role of One (Multiplicative Identity): a/b × 1 = 1 × a/b = a/b',
      'Additive Inverse (Negative): a/b + (-a/b) = 0',
      'Multiplicative Inverse (Reciprocal): a/b × (b/a) = 1 (Zero has no reciprocal)',
      'Distributivity of Multiplication over Addition and Subtraction: a(b + c) = ab + ac and a(b - c) = ab - ac'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 1 - Rational Numbers

1. **Definition**:
   - A number that can be written in the form $\\frac{p}{q}$, where $p$ and $q$ are integers and $q \\neq 0$, is called a rational number.
   - Examples: $\\frac{2}{3}, -\\frac{5}{7}, 0 = \\frac{0}{1}, 5 = \\frac{5}{1}$.

2. **Fundamental Properties**:
   - **Closure**: If $a, b \\in \\mathbb{Q}$, then $a + b \\in \\mathbb{Q}$, $a - b \\in \\mathbb{Q}$, and $a \\times b \\in \\mathbb{Q}$.
   - **Commutativity**:
     - Addition: $a + b = b + a$
     - Multiplication: $a \\times b = b \\times a$
   - **Associativity**:
     - Addition: $(a + b) + c = a + (b + c)$
     - Multiplication: $(a \\times b) \\times c = a \\times (b \\times c)$
   - **Distributive Property**:
     $$a \\times (b + c) = (a \\times b) + (a \\times c)$$
     $$a \\times (b - c) = (a \\times b) - (a \\times c)$$

3. **Identities and Inverses**:
   - **Additive Identity**: $0$ is the additive identity. $a + 0 = a$.
   - **Additive Inverse**: The additive inverse of $\\frac{a}{b}$ is $-\\frac{a}{b}$ because $\\frac{a}{b} + \\left(-\\frac{a}{b}\\right) = 0$.
   - **Multiplicative Identity**: $1$ is the multiplicative identity. $a \\times 1 = a$.
   - **Multiplicative Inverse**: The reciprocal of $\\frac{a}{b}$ ($a, b \\neq 0$) is $\\frac{b}{a}$. Note that $0$ has no reciprocal.`,
    ncertDefinitions: [
      {
        term: 'Rational Number',
        definition: 'A number that can be expressed in the form p/q, where p and q are integers and q ≠ 0.',
        context: 'NCERT Class 8 Maths Chapter 1, Section 1.1'
      },
      {
        term: 'Additive Inverse',
        definition: 'For any rational number a/b, -a/b is called its additive inverse because their sum is zero: a/b + (-a/b) = 0.',
        context: 'NCERT Class 8 Maths Chapter 1, Section 1.2'
      }
    ],
    formulas: [
      { name: 'Distributive Law', formula: 'a(b + c) = ab + ac', explanation: 'Distributes multiplication over addition' },
      { name: 'Multiplicative Inverse', formula: '(a/b) × (b/a) = 1', explanation: 'Product of a number and its reciprocal is 1' }
    ],
    sampleQuestions: [
      'Using appropriate properties find: -2/3 × 3/5 + 5/2 - 3/5 × 1/6.',
      'Write the additive inverse of: (i) 2/8, (ii) -5/9, (iii) -6/-5.',
      'Find the multiplicative inverse of: (i) -13, (ii) -13/19, (iii) 1/5.'
    ],
    hotsQuestions: [
      {
        question: 'Is 0.3 the multiplicative inverse of 3 1/3? Justify your answer.',
        reasoning: '3 1/3 = 10/3. 0.3 = 3/10. Multiplying the two: (10/3) × (3/10) = 1. Since their product is 1, 0.3 is indeed the multiplicative inverse of 3 1/3.',
        ncertConcept: 'Multiplicative Inverses and Reciprocals'
      }
    ]
  },
  {
    id: 'c8-math-2',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 2,
    title: 'Linear Equations in One Variable',
    summary: 'Solving linear equations with variable on one side and variables on both sides, transposition method, cross-multiplication, and word problems.',
    keyConcepts: [
      'Linear equation: An algebraic equation in which the highest power of the variable is 1',
      'Solution / Root of an equation: The numerical value of the variable which makes LHS = RHS',
      'Rules of transposition: Adding/subtracting/multiplying/dividing both sides by the same non-zero quantity',
      'Equations with variable on both sides: Transpose variable terms to LHS and constants to RHS',
      'Reducing equations to simpler linear form: Using LCM and clearing fractions',
      'Word problems on numbers, age relations, perimeter/area, and currency denominations'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 2 - Linear Equations in One Variable

1. **Definition & Form**:
   - Standard form: $ax + b = 0$ (where $a \\neq 0$).
   - The expression on the left of equality sign is the Left Hand Side (LHS) and on the right is the Right Hand Side (RHS).

2. **Solving Equations having Variables on both sides**:
   - Step 1: Eliminate parentheses using distributive property.
   - Step 2: Combine like terms on both sides.
   - Step 3: Transpose variable terms to one side and constant terms to the opposite side.
   - Step 4: Divide both sides by the coefficient of the variable.
   - Example:
     $$5x + 9 = 5 + 3x \\implies 5x - 3x = 5 - 9 \\implies 2x = -4 \\implies x = -2$$

3. **Equations Reducible to Linear Form (Cross Multiplication)**:
   - If $\\frac{ax + b}{cx + d} = \\frac{m}{n}$, then $n(ax + b) = m(cx + d)$.`,
    ncertDefinitions: [
      {
        term: 'Linear Equation',
        definition: 'An algebraic equation in which the highest power of the involved variable is one.',
        context: 'NCERT Class 8 Maths Chapter 2, Section 2.1'
      },
      {
        term: 'Transposition',
        definition: 'The mathematical operation of moving a term from one side of an equation to the other while changing its sign.',
        context: 'NCERT Class 8 Maths Chapter 2, Section 2.2'
      }
    ],
    formulas: [
      { name: 'Cross Multiplication', formula: 'If (ax + b)/(cx + d) = m/n, then n(ax + b) = m(cx + d)', explanation: 'Solves rational linear expressions' }
    ],
    sampleQuestions: [
      'Solve: 5x + 7/2 = 3/2 x - 14.',
      'The ages of Hari and Harry are in the ratio 5:7. Four years from now the ratio of their ages will be 3:4. Find their present ages.',
      'The perimeter of a rectangular swimming pool is 154 m. Its length is 2 m more than twice its breadth. What are the length and breadth?'
    ],
    hotsQuestions: [
      {
        question: 'A two-digit number has digits whose sum is 9. If 27 is added to the number, its digits reverse. Find the original number.',
        reasoning: 'Let unit digit be x, then tens digit is 9 - x. Original number = 10(9 - x) + x = 90 - 9x. Reversed number = 10x + (9 - x) = 9x + 9. Given: (90 - 9x) + 27 = 9x + 9 ⇒ 117 - 9x = 9x + 9 ⇒ 18x = 108 ⇒ x = 6. Tens digit = 9 - 6 = 3. The original number is 36.',
        ncertConcept: 'Two-digit Number Value Representation in Linear Equations'
      }
    ]
  },
  {
    id: 'c8-math-3',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 3,
    title: 'Understanding Quadrilaterals',
    summary: 'Polygons (convex, concave, regular), angle sum property, exterior angles property, and properties of special parallelograms (rhombus, rectangle, square, trapezium, kite).',
    keyConcepts: [
      'Polygon: Simple closed curve made up of only line segments',
      'Convex vs Concave Polygons: In convex, all diagonals lie inside; in concave, at least one diagonal lies outside',
      'Regular Polygon: Both equiangular (all angles equal) and equilateral (all sides equal)',
      'Angle Sum Property: Sum of interior angles of an n-sided polygon is (n - 2) × 180°',
      'Exterior Angles Theorem: Sum of exterior angles of ANY convex polygon is strictly 360°',
      'Each exterior angle of a regular n-gon = 360° / n',
      'Properties of Parallelogram: Opposite sides are equal, opposite angles are equal, adjacent angles are supplementary, diagonals bisect each other',
      'Special Quadrilaterals: Rhombus (diagonals are perpendicular bisectors), Rectangle (all angles 90°, diagonals equal), Square (all sides equal, all angles 90°, diagonals equal and perpendicular)'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 3 - Understanding Quadrilaterals

1. **Sum of Angles Formulas**:
   - For an $n$-sided polygon:
     $$\\text{Sum of Interior Angles} = (n - 2) \\times 180^\\circ$$
   - Each interior angle of regular $n$-gon:
     $$\\frac{(n - 2) \\times 180^\\circ}{n}$$
   - Sum of exterior angles = $360^\\circ$
   - Number of sides $n = \\frac{360^\\circ}{\\text{measure of each exterior angle}}$

2. **Properties of Special Parallelograms**:
   - **Parallelogram**: Opposite sides parallel and equal. Diagonals bisect each other.
   - **Rhombus**: Parallelogram with all 4 sides equal. Diagonals bisect each other at right angles ($90^\\circ$).
   - **Rectangle**: Parallelogram with each angle equal to $90^\\circ$. Diagonals are of equal length.
   - **Square**: Rectangle with all sides equal. Diagonals are equal and bisect perpendicularly.
   - **Trapezium**: Exactly one pair of parallel opposite sides.
   - **Kite**: Two pairs of equal adjacent sides. Diagonals are perpendicular to each other.`,
    ncertDefinitions: [
      {
        term: 'Regular Polygon',
        definition: 'A polygon which is both equilateral (all sides equal) and equiangular (all angles equal).',
        context: 'NCERT Class 8 Maths Chapter 3, Section 3.2'
      },
      {
        term: 'Parallelogram',
        definition: 'A quadrilateral whose opposite sides are parallel.',
        context: 'NCERT Class 8 Maths Chapter 3, Section 3.4'
      }
    ],
    formulas: [
      { name: 'Interior Angle Sum', formula: 'Sum = (n - 2) × 180°', explanation: 'Calculates total angle measure for n-sided polygon' },
      { name: 'Exterior Angle Rule', formula: 'Sum of exterior angles = 360°', explanation: 'Applies to any convex polygon' }
    ],
    sampleQuestions: [
      'Find the angle measure x in a quadrilateral whose other angles are 50°, 130°, and 120°.',
      'Find the number of sides of a regular polygon whose each exterior angle has a measure of 45°.',
      'Two adjacent angles of a parallelogram have equal measure. Find the measure of each of the angles of the parallelogram.'
    ],
    hotsQuestions: [
      {
        question: 'Can a regular polygon have an interior angle of 108°? If so, identify the polygon and the number of sides.',
        reasoning: 'If interior angle is 108°, then exterior angle = 180° - 108° = 72°. Number of sides n = 360° / 72° = 5. Since n is a whole number (5), yes, it is a regular pentagon.',
        ncertConcept: 'Interior-Exterior Angle Relations in Regular Polygons'
      }
    ]
  },
  {
    id: 'c8-math-4',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 4,
    title: 'Data Handling',
    summary: 'Organizing data, frequency distribution tables, grouped frequency distributions, histograms, circle graphs (pie charts), and chance and probability.',
    keyConcepts: [
      'Raw data, tally marks, and frequency distribution tables',
      'Grouped data: Class intervals, lower class limit, upper class limit, class size (width), class mark',
      'Histograms: Graphical representation of grouped continuous data where bar widths represent class intervals without gaps',
      'Pie Chart (Circle Graph): Shows relationship between a whole and its parts; central angle θ = (component value / total value) × 360°',
      'Probability: Measure of certainty of an outcome in a random experiment',
      'Equally likely outcomes, events, and probability formula: P(E) = Number of favourable outcomes / Total number of possible outcomes'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 4 - Data Handling

1. **Grouped Frequency Distribution**:
   - In interval $20 - 30$: $20$ is the Lower Limit, $30$ is the Upper Limit.
   - Class size = Upper limit - Lower limit = $30 - 20 = 10$.
   - Class mark = $\\frac{\\text{Upper limit} + \\text{Lower limit}}{2} = 25$.

2. **Pie Charts**:
   - The total angle at the centre of a circle is $360^\\circ$.
   - Central Angle of a component:
     $$\\theta = \\frac{\\text{Value of component}}{\\text{Total value}} \\times 360^\\circ$$

3. **Probability**:
   - Probability of an event $E$:
     $$P(E) = \\frac{n(E)}{n(S)} = \\frac{\\text{Number of outcomes favourable to } E}{\\text{Total number of equally likely outcomes}}$$
   - Range: $0 \\le P(E) \\le 1$. Impossible event = $0$, Certain event = $1$.`,
    ncertDefinitions: [
      {
        term: 'Histogram',
        definition: 'A two-dimensional graphical representation of a grouped frequency distribution with continuous classes, where the areas of the rectangles are proportional to the corresponding frequencies.',
        context: 'NCERT Class 8 Maths Chapter 4, Section 4.2'
      },
      {
        term: 'Probability',
        definition: 'The quantitative measure of the likelihood that an event will occur, calculated as the ratio of favourable outcomes to total outcomes.',
        context: 'NCERT Class 8 Maths Chapter 4, Section 4.4'
      }
    ],
    formulas: [
      { name: 'Pie Chart Central Angle', formula: 'θ = (Value / Total) × 360°', explanation: 'Finds sector angle for circle graph' },
      { name: 'Probability of Event', formula: 'P(E) = Favourable Outcomes / Total Outcomes', explanation: 'Calculates chance of an event' }
    ],
    sampleQuestions: [
      'Draw a histogram for the frequency table of weekly wages of 30 workers in a factory.',
      'A survey was made to find the type of music that a certain group of young people liked in a city. Draw a pie chart for the given data.',
      'When a die is thrown, find the probability of getting: (i) a prime number, (ii) not a prime number, (iii) a number greater than 5.'
    ],
    hotsQuestions: [
      {
        question: 'In a spinning wheel with 3 green sectors, 1 blue sector, and 1 red sector, what is the probability of getting a non-blue sector?',
        reasoning: 'Total sectors = 3 + 1 + 1 = 5. Non-blue sectors = green + red = 3 + 1 = 4. Probability of getting a non-blue sector = 4/5.',
        ncertConcept: 'Complementary Probability of Random Outcomes'
      }
    ]
  },
  {
    id: 'c8-math-5',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 5,
    title: 'Squares and Square Roots',
    summary: 'Properties of square numbers, ending digits, Pythagorean triplets, finding square roots by prime factorisation, repeated subtraction, and division method.',
    keyConcepts: [
      'Perfect Square: A natural number that can be expressed as n = m²',
      'Ending digits: Perfect squares always end with 0, 1, 4, 5, 6, or 9 (never 2, 3, 7, 8)',
      'Number of zeros: A square number can only end with an even number of zeros',
      'Between n² and (n+1)², there are 2n non-perfect square numbers',
      'Sum of first n consecutive odd natural numbers is n²: 1 + 3 + 5 + ... + (2n - 1) = n²',
      'Pythagorean Triplets: For any natural number m > 1, (2m, m² - 1, m² + 1) forms a Pythagorean triplet',
      'Square Root methods: Repeated subtraction of odd numbers, Prime factorisation, and Long Division method',
      'Square roots of decimals and finding least number to add/subtract to make a number a perfect square'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 5 - Squares and Square Roots

1. **Properties of Squares**:
   - Numbers ending with $2, 3, 7, 8$ are never perfect squares.
   - Squares of even numbers are even; squares of odd numbers are odd.
   - Sum of first $n$ odd natural numbers $= n^2$.
     Example: $1 + 3 + 5 + 7 + 9 = 5^2 = 25$.

2. **Pythagorean Triplets**:
   - Three positive integers $a, b, c$ such that $a^2 + b^2 = c^2$.
   - General form for any $m > 1$:
     $$(2m)^2 + (m^2 - 1)^2 = (m^2 + 1)^2$$
   - Example: If smallest number is $6$, $2m = 6 \\implies m = 3$. Other numbers: $m^2 - 1 = 8$, $m^2 + 1 = 10$. Triplet: $(6, 8, 10)$.

3. **Square Root by Division Method**:
   - Place bars over pairs of digits from right to left.
   - Find largest number whose square is less than or equal to first group.`,
    ncertDefinitions: [
      {
        term: 'Square Number',
        definition: 'If a natural number m can be expressed as n², where n is also a natural number, then m is called a square number or perfect square.',
        context: 'NCERT Class 8 Maths Chapter 5, Section 5.1'
      },
      {
        term: 'Square Root',
        definition: 'The inverse operation of squaring; the square root of a number x is a number y such that y² = x, denoted by √x.',
        context: 'NCERT Class 8 Maths Chapter 5, Section 5.4'
      }
    ],
    formulas: [
      { name: 'Pythagorean Triplet Formula', formula: '2m, m² - 1, m² + 1', explanation: 'Generates triplets for any integer m > 1' },
      { name: 'Sum of Consecutive Odds', formula: '1 + 3 + ... + (2n - 1) = n²', explanation: 'Sum of first n odd numbers equals n squared' }
    ],
    sampleQuestions: [
      'Find the square root of 6400 using prime factorisation.',
      'Write a Pythagorean triplet whose smallest member is 8.',
      'Find the least number which must be subtracted from 402 to get a perfect square.'
    ],
    hotsQuestions: [
      {
        question: 'Find the least number of 6 digits which is a perfect square. Also find its square root.',
        reasoning: 'The least 6-digit number is 100000. Applying long division: 316² = 99856 (5 digits) and 317² = 100489 (6 digits). Therefore, the least 6-digit perfect square is 100489, and its square root is 317.',
        ncertConcept: 'Finding Extremal Square Numbers via Division Method'
      }
    ]
  },
  {
    id: 'c8-math-6',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 6,
    title: 'Cubes and Cube Roots',
    summary: 'Cube numbers, prime factorisation for perfect cubes, finding cube root through prime factorisation and estimation method.',
    keyConcepts: [
      'Cube of a number: Product of a number multiplied by itself three times (n³ = n × n × n)',
      'Units digit of cubes: 1→1, 2→8, 3→7, 4→4, 5→5, 6→6, 7→3, 8→2, 9→9, 0→0',
      'Prime factorisation of perfect cubes: Each prime factor appears in triplets (groups of 3)',
      'Smallest multiple to make a number a perfect cube: Multiply/divide by missing factors to complete triplets',
      'Cube root (∛): Inverse operation of finding cube',
      'Finding cube root: By prime factorisation and by grouping digits into periods of 3 from right for estimation'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 6 - Cubes and Cube Roots

1. **Perfect Cubes**:
   - A natural number $n$ is a perfect cube if $n = m^3$ for some natural number $m$.
   - In prime factorisation of a perfect cube, every prime factor appears in groups of three.
   - Example: $216 = 2 \\times 2 \\times 2 \\times 3 \\times 3 \\times 3 = 2^3 \\times 3^3 = 6^3$.

2. **Cube Root $\\sqrt[3]{n}$**:
   - The cube root is the number that when multiplied by itself three times gives $n$.
   - **Prime factorisation method**: Express $n$ as product of prime triplets, take one factor from each triplet and multiply.
     $$\\sqrt[3]{1728} = \\sqrt[3]{2^3 \\times 2^3 \\times 3^3} = 2 \\times 2 \\times 3 = 12$$

3. **Hardy-Ramanujan Numbers**:
   - Smallest number expressible as sum of two cubes in two different ways is $1729$:
     $$1729 = 1728 + 1 = 12^3 + 1^3 = 1000 + 729 = 10^3 + 9^3$$`,
    ncertDefinitions: [
      {
        term: 'Perfect Cube',
        definition: 'A natural number that is the product of three identical natural numbers, i.e., n = m × m × m.',
        context: 'NCERT Class 8 Maths Chapter 6, Section 6.1'
      },
      {
        term: 'Hardy-Ramanujan Number',
        definition: 'A number that can be expressed as the sum of two cubes in two different ways (e.g. 1729 = 12³ + 1³ = 10³ + 9³).',
        context: 'NCERT Class 8 Maths Chapter 6, Section 6.2'
      }
    ],
    formulas: [
      { name: 'Cube Formula', formula: 'n³ = n × n × n', explanation: 'Volume of cube with side n' },
      { name: 'Cube Root Formula', formula: '∛(a³ × b³) = a × b', explanation: 'Extraction of cube root from grouped prime triplets' }
    ],
    sampleQuestions: [
      'Is 243 a perfect cube? If not, find the smallest number by which 243 must be multiplied to make it a perfect cube.',
      'Find the cube root of 13824 by prime factorisation method.',
      'Find the cube root of 857375 through estimation.'
    ],
    hotsQuestions: [
      {
        question: 'Three numbers are in the ratio 2:3:4. The sum of their cubes is 0.334125. Find the numbers.',
        reasoning: 'Let numbers be 2x, 3x, 4x. Sum of cubes = (2x)³ + (3x)³ + (4x)³ = 8x³ + 27x³ + 64x³ = 99x³. Given 99x³ = 0.334125 ⇒ x³ = 0.334125 / 99 = 0.003375 = 3375/1000000. x = ∛(3375/1000000) = 15/100 = 0.15. The numbers are: 2(0.15) = 0.3, 3(0.15) = 0.45, 4(0.15) = 0.6.',
        ncertConcept: 'Ratio-based Equations Involving Cubic Powers'
      }
    ]
  },
  {
    id: 'c8-math-7',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 7,
    title: 'Comparing Quantities',
    summary: 'Ratios and percentages, discount, overhead expenses, sales tax, VAT, Goods and Services Tax (GST), and compound interest compounded annually and half-yearly.',
    keyConcepts: [
      'Ratio and percentage conversions',
      'Discount = Marked Price (MP) - Sale Price (SP); Discount % = (Discount / MP) × 100',
      'Profit and Loss: Profit = SP - CP; Loss = CP - SP; Profit/Loss % is always calculated on CP',
      'Sales Tax, VAT, and GST: Tax added to the bill amount; Total bill = Cost of item + GST',
      'Simple Interest: SI = (P × R × T) / 100; Amount A = P + SI',
      'Compound Interest (CI): Interest calculated on initial principal and accumulated interest; CI = A - P',
      'CI Formula: A = P(1 + R/100)^n (compounded annually)',
      'Compounded Half-Yearly: Rate becomes R/2 %, Time n becomes 2n half-years; A = P(1 + R/200)^(2n)',
      'Applications of CI formula: Population growth and depreciation of machine assets'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 7 - Comparing Quantities

1. **Commercial Discounts and Taxes**:
   - **Discount**: $\\text{Discount} = \\text{Marked Price (MP)} - \\text{Selling Price (SP)}$
     $$\\text{Discount \\%} = \\frac{\\text{Discount}}{\\text{MP}} \\times 100$$
   - **GST (Goods and Services Tax)**:
     $$\\text{Total Bill} = \\text{Cost Price} + \\left(\\frac{\\text{GST \\%}}{100} \\times \\text{Cost Price}\\right)$$

2. **Compound Interest Formulas**:
   - **Compounded Annually**:
     $$A = P \\left(1 + \\frac{R}{100}\\right)^n, \\quad CI = A - P$$
   - **Compounded Half-Yearly**:
     $$A = P \\left(1 + \\frac{R/2}{100}\\right)^{2n} = P \\left(1 + \\frac{R}{200}\\right)^{2n}$$
   - **Depreciation (Asset losing value at rate R%)**:
     $$\\text{Value after } n \\text{ years} = P \\left(1 - \\frac{R}{100}\\right)^n$$`,
    ncertDefinitions: [
      {
        term: 'Compound Interest',
        definition: 'Interest calculated on the initial principal which also includes all of the accumulated interest from previous periods.',
        context: 'NCERT Class 8 Maths Chapter 7, Section 7.5'
      },
      {
        term: 'Marked Price',
        definition: 'The price labelled on an article by a seller before any discount is deducted.',
        context: 'NCERT Class 8 Maths Chapter 7, Section 7.2'
      }
    ],
    formulas: [
      { name: 'Compound Interest (Annual)', formula: 'A = P(1 + R/100)^n', explanation: 'Calculates maturity amount with annual compounding' },
      { name: 'Half-Yearly Compounding', formula: 'A = P(1 + R/200)^(2n)', explanation: 'Compounding frequency twice a year' },
      { name: 'Depreciation Formula', formula: 'V = P(1 - R/100)^n', explanation: 'Value of asset depreciating over n periods' }
    ],
    sampleQuestions: [
      'An item marked at ₹840 is sold for ₹714. What is the discount and discount %?',
      'Calculate the amount and compound interest on ₹10,800 for 3 years at 12 1/2 % per annum compounded annually.',
      'A scooter was bought at ₹42,000. Its value depreciated at the rate of 8% per annum. Find its value after one year.'
    ],
    hotsQuestions: [
      {
        question: 'Find the compound interest on ₹160,000 for 1 year at 10% per annum compounded half-yearly. Compare this with annual compounding.',
        reasoning: 'Half-yearly: P = 160000, R = 10/2 = 5%, n = 2 periods. A = 160000(1 + 5/100)² = 160000(21/20)² = 160000 × 441/400 = ₹176,400. CI_half = 176400 - 160000 = ₹16,400. Annually: A = 160000(1 + 10/100)¹ = ₹176,000. CI_annual = ₹16,000. Compounding half-yearly yields ₹400 more interest.',
        ncertConcept: 'Frequency of Compounding and Effective Yield Differential'
      }
    ]
  },
  {
    id: 'c8-math-8',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 8,
    title: 'Algebraic Expressions and Identities',
    summary: 'Terms, factors, coefficients, monomials, binomials, polynomials, addition/subtraction of expressions, multiplication of polynomials, and standard algebraic identities.',
    keyConcepts: [
      'Terms, factors, and numerical coefficients in an algebraic expression',
      'Like terms (same algebraic factors) vs Unlike terms',
      'Monomials (1 term), Binomials (2 terms), Trinomials (3 terms), Polynomials',
      'Addition and subtraction of expressions (combining like terms)',
      'Multiplication: Monomial by monomial, monomial by polynomial, binomial by binomial, binomial by trinomial',
      'Identity: An equality that holds true for all values of the variables',
      'Identity I: (a + b)² = a² + 2ab + b²',
      'Identity II: (a - b)² = a² - 2ab + b²',
      'Identity III: (a + b)(a - b) = a² - b²',
      'Identity IV: (x + a)(x + b) = x² + (a + b)x + ab'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 8 - Algebraic Expressions and Identities

1. **Multiplication of Algebraic Expressions**:
   - Binomial by Binomial:
     $$(a + b)(c + d) = a(c + d) + b(c + d) = ac + ad + bc + bd$$

2. **Standard Algebraic Identities**:
   - **Identity I**:
     $$(a + b)^2 = a^2 + 2ab + b^2$$
   - **Identity II**:
     $$(a - b)^2 = a^2 - 2ab + b^2$$
   - **Identity III (Difference of Squares)**:
     $$(a + b)(a - b) = a^2 - b^2$$
   - **Identity IV**:
     $$(x + a)(x + b) = x^2 + (a + b)x + ab$$

3. **Applications in Numerical Evaluation**:
   - $103 \\times 104 = (100 + 3)(100 + 4) = 100^2 + (3 + 4)100 + 3 \\times 4 = 10000 + 700 + 12 = 10712$.
   - $99^2 = (100 - 1)^2 = 100^2 - 2(100)(1) + 1^2 = 10000 - 200 + 1 = 9801$.`,
    ncertDefinitions: [
      {
        term: 'Identity',
        definition: 'An algebraic equation which is satisfied by every value of the variable(s) involved.',
        context: 'NCERT Class 8 Maths Chapter 8, Section 8.7'
      },
      {
        term: 'Like Terms',
        definition: 'Terms that have the same algebraic variables raised to the exact same powers, differing only by their numerical coefficients.',
        context: 'NCERT Class 8 Maths Chapter 8, Section 8.2'
      }
    ],
    formulas: [
      { name: 'Identity 1', formula: '(a + b)² = a² + 2ab + b²', explanation: 'Square of sum of two terms' },
      { name: 'Identity 2', formula: '(a - b)² = a² - 2ab + b²', explanation: 'Square of difference of two terms' },
      { name: 'Identity 3', formula: '(a + b)(a - b) = a² - b²', explanation: 'Product of sum and difference (Difference of Squares)' },
      { name: 'Identity 4', formula: '(x + a)(x + b) = x² + (a + b)x + ab', explanation: 'Product of two binomials with common first term' }
    ],
    sampleQuestions: [
      'Multiply: (2x + 5) and (4x - 3).',
      'Use identity to evaluate: (i) 105 × 106, (ii) 98², (iii) 153² - 147².',
      'Simplify: (a + b)(2a - 3b + c) - (2a - 3b)c.'
    ],
    hotsQuestions: [
      {
        question: 'If x + 1/x = 5, find the value of (i) x² + 1/x², and (ii) x⁴ + 1/x⁴.',
        reasoning: '(i) Squaring both sides: (x + 1/x)² = 5² ⇒ x² + 2(x)(1/x) + 1/x² = 25 ⇒ x² + 2 + 1/x² = 25 ⇒ x² + 1/x² = 23. (ii) Squaring again: (x² + 1/x²)² = 23² ⇒ x⁴ + 2 + 1/x⁴ = 529 ⇒ x⁴ + 1/x⁴ = 527.',
        ncertConcept: 'Chained Symmetrical Algebraic Identity Evaluation'
      }
    ]
  },
  {
    id: 'c8-math-9',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 9,
    title: 'Mensuration',
    summary: 'Area of trapezium, general quadrilateral, special quadrilaterals (rhombus), surface area and volume of cuboid, cube, and right circular cylinder.',
    keyConcepts: [
      'Area of Trapezium: 1/2 × (sum of parallel sides) × height = 1/2 × (a + b) × h',
      'Area of General Quadrilateral: 1/2 × d × (h₁ + h₂), where d is diagonal and h₁, h₂ are perpendicular heights from opposite vertices',
      'Area of Rhombus: 1/2 × d₁ × d₂ (product of diagonals divided by 2)',
      'Area of Polygon: Triangulation and division into trapeziums and triangles',
      'Cuboid: Total Surface Area = 2(lb + bh + hl); Lateral Surface Area = 2h(l + b); Volume = l × b × h',
      'Cube: Total Surface Area = 6a²; Lateral Surface Area = 4a²; Volume = a³',
      'Cylinder: Curved Surface Area (CSA) = 2πrh; Total Surface Area (TSA) = 2πr(r + h); Volume = πr²h',
      'Unit conversions: 1 m³ = 1000 L, 1 L = 1000 cm³, 1 m² = 10000 cm²'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 9 - Mensuration

1. **Area of 2D Figures**:
   - **Trapezium**:
     $$\\text{Area} = \\frac{1}{2} (a + b) h$$
   - **Rhombus**:
     $$\\text{Area} = \\frac{1}{2} d_1 d_2$$

2. **Surface Areas of 3D Solids**:
   - **Cuboid** ($l, b, h$):
     $$\\text{TSA} = 2(lb + bh + hl), \\quad \\text{LSA} = 2h(l + b)$$
   - **Cube** ($a$):
     $$\\text{TSA} = 6a^2, \\quad \\text{LSA} = 4a^2$$
   - **Cylinder** ($r, h$):
     $$\\text{CSA} = 2\\pi rh, \\quad \\text{TSA} = 2\\pi r(h + r)$$

3. **Volumes**:
   - **Cuboid**: $V = l \\times b \\times h$
   - **Cube**: $V = a^3$
   - **Cylinder**: $V = \\pi r^2 h$`,
    ncertDefinitions: [
      {
        term: 'Lateral Surface Area',
        definition: 'The total surface area of all the sides of a 3D solid excluding its top and bottom base faces.',
        context: 'NCERT Class 8 Maths Chapter 9, Section 9.5'
      },
      {
        term: 'Volume',
        definition: 'The measure of three-dimensional space enclosed by a closed surface or geometric solid.',
        context: 'NCERT Class 8 Maths Chapter 9, Section 9.7'
      }
    ],
    formulas: [
      { name: 'Area of Trapezium', formula: 'Area = 1/2(a + b)h', explanation: 'Half sum of parallel bases times altitude' },
      { name: 'Area of Rhombus', formula: 'Area = 1/2 × d₁ × d₂', explanation: 'Half product of perpendicular diagonals' },
      { name: 'Cylinder TSA', formula: 'TSA = 2πr(h + r)', explanation: 'Sum of curved boundary and two circle circular lids' },
      { name: 'Cylinder Volume', formula: 'V = πr²h', explanation: 'Base area times vertical height' }
    ],
    sampleQuestions: [
      'The shape of the top surface of a table is a trapezium. Find its area if its parallel sides are 1 m and 1.2 m and perpendicular distance between them is 0.8 m.',
      'A rectangular paper of width 14 cm is rolled along its width and a cylinder of radius 20 cm is formed. Find the volume of the cylinder.',
      'A godown is in the form of a cuboid of measures 60 m × 40 m × 30 m. How many cuboidal boxes can be stored in it if the volume of one box is 0.8 m³?'
    ],
    hotsQuestions: [
      {
        question: 'A cylindrical well of depth 20 m and diameter 7 m is dug. The earth taken out of it is spread evenly all around to form an embankment of width 14 m. Find the height of the embankment.',
        reasoning: 'Well: r = 7/2 = 3.5 m, h = 20 m. Volume of dug earth = π × (3.5)² × 20 = (22/7) × 12.25 × 20 = 770 m³. Embankment is a hollow circular ring: Inner radius r₁ = 3.5 m; Outer radius r₂ = 3.5 + 14 = 17.5 m. Base area of embankment = π(r₂² - r₁²) = (22/7) × (17.5² - 3.5²) = (22/7) × (17.5 - 3.5)(17.5 + 3.5) = (22/7) × 14 × 21 = 924 m². Height of embankment H = Volume / Base area = 770 / 924 = 5/6 m ≈ 0.833 m.',
        ncertConcept: 'Conservation of Volume between Solids and Embankments'
      }
    ]
  },
  {
    id: 'c8-math-10',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 10,
    title: 'Exponents and Powers',
    summary: 'Powers with negative exponents, laws of exponents for integral powers, expressing very small and large numbers in standard scientific form.',
    keyConcepts: [
      'Negative exponent meaning: a^(-m) = 1 / a^m (where a ≠ 0 and m is a positive integer)',
      'Multiplicative inverse: a^(-m) is the multiplicative inverse of a^m',
      'Laws of Exponents (for any non-zero integers a and b):',
      '1. Multiplication rule: a^m × a^n = a^(m + n)',
      '2. Division rule: a^m ÷ a^n = a^(m - n)',
      '3. Power of power: (a^m)^n = a^(mn)',
      '4. Power of product: a^m × b^m = (ab)^m',
      '5. Power of quotient: a^m / b^m = (a/b)^m',
      '6. Zero exponent rule: a^0 = 1',
      'Standard Form (Scientific Notation): A number expressed as m × 10^k, where 1.0 ≤ m < 10 and k is an integer'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 10 - Exponents and Powers

1. **Laws of Exponents**:
   For any non-zero integers $a, b$ and integers $m, n$:
   - $a^m \\times a^n = a^{m+n}$
   - $\\frac{a^m}{a^n} = a^{m-n}$
   - $(a^m)^n = a^{mn}$
   - $a^m \\times b^m = (ab)^m$
   - $\\frac{a^m}{b^m} = \\left(\\frac{a}{b}\\right)^m$
   - $a^0 = 1$
   - $a^{-m} = \\frac{1}{a^m}$ and $\\left(\\frac{a}{b}\\right)^{-m} = \\left(\\frac{b}{a}\\right)^m$

2. **Standard Form (Scientific Notation)**:
   - Used to write extremely small numbers (size of plant cell $= 0.00001275\\text{ m} = 1.275 \\times 10^{-5}\\text{ m}$) or very large numbers (distance from Earth to Sun $= 149,600,000,000\\text{ m} = 1.496 \\times 10^{11}\\text{ m}$).`,
    ncertDefinitions: [
      {
        term: 'Standard Form',
        definition: 'A number written as the product of a number between 1.0 and 10.0 (including 1.0) and an integral power of 10.',
        context: 'NCERT Class 8 Maths Chapter 10, Section 10.3'
      }
    ],
    formulas: [
      { name: 'Product Law', formula: 'a^m × a^n = a^(m+n)', explanation: 'Exponents add when bases are multiplied' },
      { name: 'Quotient Law', formula: 'a^m ÷ a^n = a^(m-n)', explanation: 'Exponents subtract when bases are divided' },
      { name: 'Negative Exponent Rule', formula: 'a^(-m) = 1 / a^m', explanation: 'Converts negative exponent to reciprocal' }
    ],
    sampleQuestions: [
      'Evaluate: (i) 3^(-2), (ii) (-4)^(-2), (iii) (1/2)^(-5).',
      'Find the value of m for which 5^m ÷ 5^(-3) = 5^5.',
      'Express the following numbers in standard form: (i) 0.0000000000085, (ii) 6020000000000000.'
    ],
    hotsQuestions: [
      {
        question: 'Simplify: [25 × t^(-4)] / [5^(-3) × 10 × t^(-8)] (t ≠ 0).',
        reasoning: 'Write 25 = 5² and 10 = 2 × 5. Expression = [5² × t^(-4)] / [5^(-3) × (2 × 5¹) × t^(-8)] = [5² × t^(-4)] / [5^(-2) × 2 × t^(-8)] = (5^(2 - (-2)) / 2) × t^(-4 - (-8)) = (5⁴ / 2) × t⁴ = (625/2) t⁴.',
        ncertConcept: 'Laws of Exponents with Combined Prime Factor Bases'
      }
    ]
  },
  {
    id: 'c8-math-11',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 11,
    title: 'Direct and Inverse Proportions',
    summary: 'Direct proportion (constant ratio x/y = k), inverse proportion (constant product x × y = k), unit conversions, speed-distance-time, and work-time problems.',
    keyConcepts: [
      'Direct Proportion: Two quantities x and y vary directly if their ratio x/y remains constant: x/y = k or x₁/y₁ = x₂/y₂',
      'Examples of direct proportion: Cost vs quantity of items, distance covered vs petrol consumed at constant speed, scale of map vs actual distance',
      'Inverse Proportion: Two quantities x and y vary inversely if their product x × y remains constant: x × y = k or x₁ × y₁ = x₂ × y₂',
      'Examples of inverse proportion: Number of workers vs time to complete a job, speed of vehicle vs time to travel fixed distance, number of pipes vs time to fill a tank',
      'Solving proportion tables by identifying the constant ratio or constant product'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 11 - Direct and Inverse Proportions

1. **Direct Proportion**:
   - Two quantities $x$ and $y$ are said to be in direct proportion if an increase in $x$ causes a proportional increase in $y$, such that:
     $$\\frac{x}{y} = k \\quad \\implies \\quad \\frac{x_1}{y_1} = \\frac{x_2}{y_2}$$

2. **Inverse Proportion**:
   - Two quantities $x$ and $y$ are said to be in inverse proportion if an increase in $x$ causes a proportional decrease in $y$, such that their product remains constant:
     $$x \\times y = k \\quad \\implies \\quad x_1 y_1 = x_2 y_2$$`,
    ncertDefinitions: [
      {
        term: 'Direct Proportion',
        definition: 'Two quantities x and y are said to be in direct proportion if they increase or decrease together in such a manner that the ratio of their corresponding values remains constant.',
        context: 'NCERT Class 8 Maths Chapter 11, Section 11.2'
      },
      {
        term: 'Inverse Proportion',
        definition: 'Two quantities x and y are said to be in inverse proportion if an increase in x causes a proportional decrease in y (and vice-versa) such that their product xy remains constant.',
        context: 'NCERT Class 8 Maths Chapter 11, Section 11.4'
      }
    ],
    formulas: [
      { name: 'Direct Proportion Rule', formula: 'x₁ / y₁ = x₂ / y₂', explanation: 'Constant quotient for direct variations' },
      { name: 'Inverse Proportion Rule', formula: 'x₁ × y₁ = x₂ × y₂', explanation: 'Constant product for inverse variations' }
    ],
    sampleQuestions: [
      'A train is moving at a uniform speed of 75 km/h. (i) How far will it travel in 20 minutes? (ii) Find the time required to cover a distance of 250 km.',
      'A factory requires 42 machines to produce a given number of articles in 63 days. How many machines would be required to produce the same number of articles in 54 days?',
      'If 15 workers can build a wall in 48 hours, how many workers will be required to do the same work in 30 hours?'
    ],
    hotsQuestions: [
      {
        question: 'A hostel had rations for 100 students for 20 days. After 4 days, 20 new students joined the hostel. How long will the remaining food last at the same rate of consumption?',
        reasoning: 'After 4 days, the remaining food would last 100 students for 20 - 4 = 16 days. Total student-days of food left = 100 × 16 = 1600. New number of students = 100 + 20 = 120. Since number of students and days are inversely proportional: 120 × d = 1600 ⇒ d = 1600 / 120 = 40 / 3 = 13 1/3 days (13 days and 8 hours).',
        ncertConcept: 'Inverse Proportion in Consumption and Man-Day Capacities'
      }
    ]
  },
  {
    id: 'c8-math-12',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 12,
    title: 'Factorisation',
    summary: 'Factors of natural numbers and algebraic expressions, method of common factors, factorisation by regrouping terms, factorisation using standard identities, and division of polynomials.',
    keyConcepts: [
      'Factors of algebraic terms: Irreducible factor form (e.g. 3x(x + 2) = 3 × x × (x + 2))',
      'Method of Common Factors: Factor out the Greatest Common Monomial factor',
      'Factorisation by Regrouping Terms: Rearrange terms into pairs sharing common factors',
      'Factorisation using Algebraic Identities:',
      '- a² + 2ab + b² = (a + b)²',
      '- a² - 2ab + b² = (a - b)²',
      '- a² - b² = (a + b)(a - b)',
      'Factors of the form (x + a)(x + b): Splitting the middle term: x² + (a + b)x + ab',
      'Division of Algebraic Expressions: Monomial by monomial, polynomial by monomial, polynomial by polynomial via factor cancellation'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 12 - Factorisation

1. **Methods of Factorisation**:
   - **Common Factor Method**:
     $$2x + 4 = 2(x + 2)$$
   - **Regrouping**:
     $$2xy + 2y + 3x + 3 = 2y(x + 1) + 3(x + 1) = (x + 1)(2y + 3)$$
   - **Using Identities**:
     $$49p^2 - 36 = (7p)^2 - 6^2 = (7p - 6)(7p + 6)$$
     $$a^2 + 8a + 16 = a^2 + 2(a)(4) + 4^2 = (a + 4)^2$$
   - **Splitting the Middle Term**:
     $$x^2 + 5x + 6 = x^2 + 2x + 3x + 6 = x(x + 2) + 3(x + 2) = (x + 2)(x + 3)$$

2. **Division of Polynomials**:
   - Factorise numerator completely and cancel common factors with the denominator:
     $$\\frac{7x^2 + 14x}{x + 2} = \\frac{7x(x + 2)}{x + 2} = 7x$$`,
    ncertDefinitions: [
      {
        term: 'Factorisation',
        definition: 'The mathematical process of writing an algebraic expression as the product of two or more irreducible factors.',
        context: 'NCERT Class 8 Maths Chapter 12, Section 12.1'
      },
      {
        term: 'Irreducible Factor',
        definition: 'A factor which cannot be expressed further as the product of simpler factors.',
        context: 'NCERT Class 8 Maths Chapter 12, Section 12.1'
      }
    ],
    formulas: [
      { name: 'Difference of Squares Factor', formula: 'a² - b² = (a + b)(a - b)', explanation: 'Factorisation of difference of two square terms' },
      { name: 'Middle Term Splitting', formula: 'x² + (a+b)x + ab = (x + a)(x + b)', explanation: 'Factorising quadratic trinomials' }
    ],
    sampleQuestions: [
      'Factorise: (i) 12a²b + 15ab², (ii) 6xy - 4y + 6 - 9x.',
      'Factorise: (i) 4p² - 9q², (ii) 49x² - 36, (iii) x² + 8x + 16.',
      'Divide: 44(x⁴ - 5x³ - 24x²) by 11x(x - 8).'
    ],
    hotsQuestions: [
      {
        question: 'Factorise completely: x⁴ - (y + z)⁴.',
        reasoning: 'Treat as difference of squares: x⁴ - (y + z)⁴ = [x²]² - [(y + z)²]² = [x² - (y + z)²][x² + (y + z)²]. Now apply difference of squares to the first bracket: x² - (y + z)² = [x - (y + z)][x + (y + z)] = (x - y - z)(x + y + z). Thus, complete factors are: (x - y - z)(x + y + z)[x² + (y + z)²].',
        ncertConcept: 'Recursive Application of Difference of Squares Identity'
      }
    ]
  },
  {
    id: 'c8-math-13',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 13,
    title: 'Introduction to Graphs',
    summary: 'Bar graphs, pie graphs, histograms, line graphs, linear graphs, Cartesian coordinates (x-coordinate/abscissa, y-coordinate/ordinate), and real-life independent vs dependent variable relations.',
    keyConcepts: [
      'Review of graphical data formats: Bar graph, double bar graph, pie graph, histogram',
      'Line Graph: Displays data that changes continuously over periods of time',
      'Linear Graph: A line graph which is a whole unbroken line',
      'Cartesian Coordinate System: Horizontal x-axis, vertical y-axis, intersecting at origin O(0, 0)',
      'Coordinates of a point (x, y): x is the x-coordinate (abscissa), y is the y-coordinate (ordinate)',
      'Plotting points on graph paper and identifying quadrants and axes (points on x-axis have y = 0; points on y-axis have x = 0)',
      'Independent variable (chosen freely, plotted on x-axis) vs Dependent variable (depends on independent variable, plotted on y-axis)',
      'Applications: Distance-time graphs, Simple interest vs deposit graphs, Cost of petrol vs quantity graphs'
    ],
    detailedNotes: `### NCERT Class 8 Maths Notes: Chapter 13 - Introduction to Graphs

1. **Cartesian Coordinates**:
   - A point on the plane is represented as an ordered pair $(x, y)$.
   - $x$-coordinate is the perpendicular distance from the $y$-axis.
   - $y$-coordinate is the perpendicular distance from the $x$-axis.
   - The origin $O$ has coordinates $(0, 0)$.

2. **Linear Graphs in Everyday Life**:
   - **Independent Variable**: A quantity whose value does not depend on another variable (e.g. Time). Always plotted on the horizontal $x$-axis.
   - **Dependent Variable**: A quantity whose value depends on the independent variable (e.g. Distance covered, Temperature, Cost). Plotted on the vertical $y$-axis.
   - When a linear graph passes through the origin $(0, 0)$, the relation is directly proportional ($y = kx$).`,
    ncertDefinitions: [
      {
        term: 'Linear Graph',
        definition: 'A line graph in which the data points join to form a single, unbroken straight line.',
        context: 'NCERT Class 8 Maths Chapter 13, Section 13.2'
      },
      {
        term: 'Coordinates',
        definition: 'An ordered pair of numbers (x, y) that uniquely determines the position of a point in a two-dimensional Cartesian plane relative to perpendicular axes.',
        context: 'NCERT Class 8 Maths Chapter 13, Section 13.3'
      }
    ],
    formulas: [
      { name: 'Linear Function Form', formula: 'y = mx + c', explanation: 'Equation representing an unbroken straight line graph' },
      { name: 'Origin Coordinates', formula: 'O = (0, 0)', explanation: 'Intersection of horizontal and vertical axes' }
    ],
    sampleQuestions: [
      'Plot the points A(4, 0), B(4, 2), C(4, 6), D(4, 2.5) on a graph sheet. Do they lie on a line?',
      'Draw the graph for the cost of apples: (Number of apples: 1, 2, 3, 4, 5; Cost in ₹: 5, 10, 15, 20, 25).',
      'A car covers a distance of 160 km in 4 hours at a uniform speed. Draw a distance-time graph and find the distance covered in 2.5 hours.'
    ],
    hotsQuestions: [
      {
        question: 'A bank gives 10% Simple Interest on deposits. Draw a graph showing the relation between the sum deposited (from ₹100 to ₹1000) and Simple Interest earned per year. Use the graph to find: (a) Annual interest for a deposit of ₹250, (b) The investment needed to get ₹70 annual interest.',
        reasoning: 'SI = (P × 10 × 1) / 100 = P / 10. The relation is SI = 0.1 × P, which passes through (0, 0), (100, 10), (500, 50), (1000, 100). The graph is a straight line through origin. (a) For P = ₹250: SI = 250 / 10 = ₹25. (b) For SI = ₹70: P = 70 × 10 = ₹700.',
        ncertConcept: 'Interpolation and Direct Variation via Linear Coordinate Graphs'
      }
    ]
  }
];
