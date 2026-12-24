import { NCERTChapter } from '../../types';

// =========================================================================
// NCERT CLASS 8 MATHEMATICS - BRAND NEW NCF-SE / NEP TEXTBOOK:
// "GANITA PRAKASH" (PART 1 & PART 2)
// Aligned with the official NCERT NCF-SE (NEP 2020) curriculum
// =========================================================================

export const CLASS_8_GANITA_PRAKASH_MATH_CHAPTERS: NCERTChapter[] = [
  // --- PART 1 ---
  {
    id: 'c8-nep-math-1',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 1,
    part: 'Part 1',
    title: 'A Square and A Cube',
    summary: 'Geometric exploration of square numbers and cube numbers, spatial arrays, visual patterns, Pythagorean triplets, and finding roots through prime factorisation and geometric estimation.',
    keyConcepts: [
      'Square Numbers: Product of a number multiplied by itself ($n \\times n = n^2$); geometric representation as a square grid',
      'Properties of Square Numbers: Ending digits ($0, 1, 4, 5, 6, 9$); numbers ending in $2, 3, 7, 8$ are never perfect squares',
      'Sum of Odd Numbers: Sum of first $n$ consecutive odd natural numbers is $n^2$ ($1 + 3 + 5 + \\dots + (2n-1) = n^2$)',
      'Pythagorean Triplets: Three positive integers $(a, b, c)$ satisfying $a^2 + b^2 = c^2$; algebraic form $(2m, m^2 - 1, m^2 + 1)$ for $m > 1$',
      'Cube Numbers: Product of three identical factors ($n \\times n \\times n = n^3$); geometric representation as 3D block volumes',
      'Interesting Cube Patterns: Sum of consecutive odd numbers yielding cubes ($1 = 1^3$, $3 + 5 = 2^3 = 8$, $7 + 9 + 11 = 3^3 = 27$)'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 1 - A Square and A Cube

1. **Geometric Representation**:
   - Square numbers correspond to the number of dots in a square lattice.
   - The difference between consecutive squares is always an odd number: $(n+1)^2 - n^2 = 2n + 1$.
   - Between $n^2$ and $(n+1)^2$, there are exactly $2n$ non-perfect square numbers.

2. **Pythagorean Triplets**:
   - For any integer $m > 1$, $(2m, m^2 - 1, m^2 + 1)$ forms a Pythagorean triplet.
   - Example: If $2m = 6 \\implies m = 3$, triplet is $(6, 3^2 - 1, 3^2 + 1) = (6, 8, 10)$. Verify: $6^2 + 8^2 = 36 + 64 = 100 = 10^2$.

3. **Cube Numbers and Indian Mathematics**:
   - Ancient Indian mathematicians like Aryabhata formulated formulas for summing series of cubes:
     $$1^3 + 2^3 + 3^3 + \\dots + n^3 = \\left(\\frac{n(n+1)}{2}\\right)^2$$`,
    ncertDefinitions: [
      {
        term: 'Perfect Square',
        definition: 'A natural number that can be expressed as the square of another integer, represented spatially as an equilateral grid array of dots.',
        context: 'Ganita Prakash Class 8 Chapter 1'
      },
      {
        term: 'Pythagorean Triplet',
        definition: 'A set of three positive integers a, b, and c such that a² + b² = c².',
        context: 'Ganita Prakash Class 8 Chapter 1'
      }
    ],
    sampleQuestions: [
      'How many non-square numbers lie between 12² and 13²?',
      'Find a Pythagorean triplet whose smallest member is 8.',
      'Express 49 as the sum of 7 consecutive odd natural numbers.'
    ],
    hotsQuestions: [
      {
        question: 'Prove algebraically why the sum of the first n odd numbers is always equal to n² using mathematical induction or visual geometry.',
        reasoning: 'Visually, starting with 1 dot (1²), adding the next odd number 3 forms an L-shaped "gnomon" around the corner of the 1×1 square, creating a 2×2 square (4 dots). Adding the next odd number 5 adds another outer L-shaped border of 5 dots, expanding it into a 3×3 square (9 dots). Each successive odd number $(2k+1)$ neatly forms the exact perimeter gnomon needed to expand a $k \\times k$ square into a $(k+1) \\times (k+1)$ square, proving $1 + 3 + 5 + \\dots + (2n-1) = n^2$.',
        ncertConcept: 'Visual Gnomon Proofs of Square Identities'
      }
    ]
  },
  {
    id: 'c8-nep-math-2',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 2,
    part: 'Part 1',
    title: 'Power Play (Exponents and Powers)',
    summary: 'Laws of exponents for integer exponents, negative powers, scientific notation/standard form for astronomical and subatomic measurements, and algebraic simplification.',
    keyConcepts: [
      'Concept of Negative Exponents: $a^{-m} = \\frac{1}{a^m}$ (where $a \\neq 0$ is a non-zero integer)',
      'Multiplication Law: $a^m \\times a^n = a^{m+n}$',
      'Division Law: $a^m \\div a^n = a^{m-n}$',
      'Power of a Power: $(a^m)^n = a^{m \\times n}$',
      'Powers of Products & Quotients: $(ab)^m = a^m b^m$ and $\\left(\\frac{a}{b}\\right)^m = \\frac{a^m}{b^m}$',
      'Zero Exponent Rule: $a^0 = 1$ for any $a \\neq 0$',
      'Standard Scientific Notation: Expressing microscopic sizes (diameter of a red blood cell $0.000007\\,\\text{m} = 7 \\times 10^{-6}\\,\\text{m}$) and cosmic distances in the form $k \\times 10^n$ ($1 \\le k < 10$)'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 2 - Power Play

1. **Meaning of Negative Indices**:
   - $10^2 = 100$
   - $10^1 = 10$
   - $10^0 = 1$
   - $10^{-1} = \\frac{1}{10} = 0.1$
   - $10^{-2} = \\frac{1}{100} = 0.01$
   - Each step to the right divides by the base 10.

2. **Standard Form vs Usual Form**:
   - Distance from Earth to Sun: $149,600,000,000\\,\\text{m} = 1.496 \\times 10^{11}\\,\\text{m}$.
   - Size of plant cell: $0.00001275\\,\\text{m} = 1.275 \\times 10^{-5}\\,\\text{m}$.`,
    ncertDefinitions: [
      {
        term: 'Exponent',
        definition: 'A mathematical notation indicating the number of times a base number is multiplied by itself.',
        context: 'Ganita Prakash Class 8 Chapter 2'
      },
      {
        term: 'Standard Form',
        definition: 'A method of writing very large or very small numbers as the product of a decimal number between 1 and 10 multiplied by an integer power of 10.',
        context: 'Ganita Prakash Class 8 Chapter 2'
      }
    ],
    sampleQuestions: [
      'Simplify: (3⁻⁷ ÷ 3⁻¹⁰) × 3⁻⁵ and write the answer in exponential form.',
      'Express the thickness of a piece of paper (0.0016 cm) in standard scientific form.',
      'Find the value of m for which: 5ᵐ ÷ 5⁻³ = 5⁵.'
    ],
    hotsQuestions: [
      {
        question: 'Why is 0⁰ considered undefined in mathematics, whereas any non-zero number raised to the power 0 equals 1?',
        reasoning: 'For non-zero bases, $a^0 = a^{n-n} = \\frac{a^n}{a^n} = 1$, which is consistent with the quotient law of exponents. However, if $a = 0$, applying this yields $\\frac{0^n}{0^n} = \\frac{0}{0}$, which is an indeterminate division by zero. Furthermore, from the perspective of $0^x = 0$ for all $x > 0$, taking the limit as $x \\to 0$ suggests 0, while from $x^0 = 1$ for all $x > 0$, the limit suggests 1. These conflicting mathematical limits make $0^0$ an indeterminate expression.',
        ncertConcept: 'Foundations of Exponent Laws and Indeterminate Forms'
      }
    ]
  },
  {
    id: 'c8-nep-math-3',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 3,
    part: 'Part 1',
    title: 'A Story of Numbers (Rational Numbers)',
    summary: 'The evolutionary journey of numbers from natural to rational numbers, dense continuum on number lines, algebraic properties (closure, commutative, associative, distributive), and finding rational numbers between any two numbers.',
    keyConcepts: [
      'The Rational Number System: Numbers written as $p/q$, where $p, q \\in \\mathbb{Z}$ and $q \\neq 0$',
      'Closure Property: Rational numbers are closed under addition, subtraction, and multiplication, but not division ($q=0$ undefined)',
      'Commutative and Associative Properties: Valid for $+$ and $\\times$; invalid for $-$ and $\\div$',
      'Identities & Inverses: 0 is additive identity; 1 is multiplicative identity; negative $-a/b$ is additive inverse; reciprocal $b/a$ is multiplicative inverse',
      'Distributive Law: $a(b + c) = ab + ac$ and $a(b - c) = ab - ac$',
      'Density Property of Rational Numbers: Between any two rational numbers, there are infinitely many rational numbers (found using arithmetic mean $\\frac{a+b}{2}$)'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 3 - A Story of Numbers

1. **Properties of Operations**:
   - The rational number system $\\mathbb{Q}$ completes the arithmetic operations that cannot be performed in integers (such as dividing 3 by 5).
   - **Density**: Unlike integers where there is no integer between 2 and 3, there are infinitely many rationals between any two distinct rationals.`,
    ncertDefinitions: [
      {
        term: 'Rational Number',
        definition: 'A number that can be expressed in the form p/q, where p and q are integers and q is not equal to 0.',
        context: 'Ganita Prakash Class 8 Chapter 3'
      },
      {
        term: 'Reciprocal',
        definition: 'For a non-zero rational number a/b, its reciprocal or multiplicative inverse is b/a such that their product is 1.',
        context: 'Ganita Prakash Class 8 Chapter 3'
      }
    ],
    sampleQuestions: [
      'Find five rational numbers lying between -2/5 and 1/2.',
      'Verify the associative property of addition for rational numbers x = -2/3, y = 3/5, and z = -5/6.',
      'Using appropriate distributive properties, evaluate: (2/5 × -3/7) - (1/6 × 3/2) + (1/14 × 2/5).'
    ],
    hotsQuestions: [
      {
        question: 'Is every rational number a fraction, and is every fraction a rational number? Explain with precise mathematical reasoning.',
        reasoning: 'Every fraction is a rational number, but NOT every rational number is a fraction. A fraction is historically and strictly defined as a part of a whole, represented by $a/b$ where both $a$ and $b$ are non-negative natural numbers ($a, b > 0$). Rational numbers, however, include negative numbers ($-\\frac{3}{4}$, $-7 = -\\frac{7}{1}$) and zero ($0 = \\frac{0}{1}$). Because negative quantities and zero do not represent physical portions of a tangible whole, they are rational numbers but not fractions.',
        ncertConcept: 'Structural Taxonomy of the Real Number System'
      }
    ]
  },
  {
    id: 'c8-nep-math-4',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 4,
    part: 'Part 1',
    title: 'Understanding Quadrilaterals',
    summary: 'Polygons, convex and concave polygons, angle sum property ($ (n-2) \\times 180^\\circ $), exterior angles ($360^\\circ$), classification of quadrilaterals (trapezium, kite, parallelogram, rhombus, rectangle, square), and diagonal properties.',
    keyConcepts: [
      'Polygons: Simple closed curves made entirely of line segments; regular polygons (equiangular and equilateral)',
      'Angle Sum Formulas: Interior angle sum of an $n$-gon is $(n-2) \\times 180^\\circ$; sum of exterior angles of ANY polygon is always $360^\\circ$',
      'Parallelogram Properties: Opposite sides are equal, opposite angles are equal, adjacent angles are supplementary ($180^\\circ$), diagonals bisect each other',
      'Rhombus: Parallelogram with all 4 sides equal; diagonals bisect each other perpendicularly at $90^\\circ$',
      'Rectangle: Parallelogram with four right angles; diagonals are of equal length and bisect each other',
      'Square: Regular quadrilateral possessing all properties of a parallelogram, rhombus, and rectangle'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 4 - Understanding Quadrilaterals

1. **Polygon Characteristics**:
   - Interior angle of a regular $n$-gon $= \\frac{(n-2) \\times 180^\\circ}{n}$.
   - Exterior angle of a regular $n$-gon $= \\frac{360^\\circ}{n}$.

2. **Hierarchical Taxonomy of Quadrilaterals**:
   - Every square is a rectangle, a rhombus, and a parallelogram.
   - Diagonals of a kite intersect at $90^\\circ$, with the main diagonal bisecting the cross diagonal.`,
    ncertDefinitions: [
      {
        term: 'Regular Polygon',
        definition: 'A polygon that is both equilateral (all sides equal) and equiangular (all interior angles equal).',
        context: 'Ganita Prakash Class 8 Chapter 4'
      },
      {
        term: 'Parallelogram',
        definition: 'A quadrilateral with both pairs of opposite sides parallel and equal.',
        context: 'Ganita Prakash Class 8 Chapter 4'
      }
    ],
    sampleQuestions: [
      'Find the number of sides of a regular polygon whose each exterior angle measures 45°.',
      'Two adjacent angles of a parallelogram are in the ratio 3 : 2. Find the measures of all four angles.',
      'State two properties where the diagonals of a rhombus differ from those of a rectangle.'
    ],
    hotsQuestions: [
      {
        question: 'Why does the sum of the exterior angles of ANY convex polygon always equal 360°, regardless of whether it has 3 sides, 10 sides, or 100 sides?',
        reasoning: 'Imagine walking along the perimeter of any closed polygon. At each vertex, you turn through the exterior angle to align yourself with the next edge. By the time you travel around all the edges and return to the starting vertex facing your original orientation, your body has completed exactly one full 360° circular rotation. Therefore, the sum of all directional turns (exterior angles) around any closed convex loop must always total 360°.',
        ncertConcept: 'Total Angular Deflection and Geometric Turning Invariant'
      }
    ]
  },
  {
    id: 'c8-nep-math-5',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 5,
    part: 'Part 1',
    title: 'Data Handling (Number Play & Probability)',
    summary: 'Organising data, frequency distribution tables, grouped frequency histograms, pie charts (central angle calculations), and empirical and theoretical probability of random events.',
    keyConcepts: [
      'Data Organization: Raw data, tally marks, class intervals, upper and lower class limits, class width/size, and class marks',
      'Histograms: Graphical display of grouped continuous data where bars touch with no gaps; area of bars proportional to frequency',
      'Pie Charts (Circle Graphs): Proportional sector representations; Central angle of sector $\\theta = \\left(\\frac{\\text{Frequency}}{\\text{Total Frequency}}\\right) \\times 360^\\circ$',
      'Random Experiments & Outcomes: Outcomes that cannot be predicted with certainty; Sample Space $S$',
      'Probability of an Event: $P(E) = \\frac{\\text{Number of favourable outcomes}}{\\text{Total number of equally likely outcomes}}$, where $0 \\le P(E) \\le 1$',
      'Equally Likely Outcomes: Rolling an unbiased fair die, tossing an unbiased coin'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 5 - Data Handling

1. **Central Angle Computation for Pie Charts**:
   - Each category\'s frequency is converted into a sector angle out of $360^\\circ$.
   - The total sum of all central angles in the circle graph must equal $360^\\circ$.

2. **Probability Fundamentals**:
   - An event that is certain to occur has $P(E) = 1$.
   - An impossible event has $P(E) = 0$.
   - Complementary events: $P(E) + P(\\text{not } E) = 1$.`,
    ncertDefinitions: [
      {
        term: 'Histogram',
        definition: 'A graphical representation of continuous grouped frequency distribution using adjacent rectangles without gaps between them.',
        context: 'Ganita Prakash Class 8 Chapter 5'
      },
      {
        term: 'Probability',
        definition: 'The mathematical measure of the likelihood or chance that a particular random event will occur.',
        context: 'Ganita Prakash Class 8 Chapter 5'
      }
    ],
    sampleQuestions: [
      'Draw a frequency distribution table with class interval width 10 for the marks of 30 students.',
      'In a survey of 360 people, 90 prefer tea, 120 prefer coffee, and 150 prefer fruit juice. Calculate the sector angles for a pie chart.',
      'A die is thrown once. Find the probability of getting: (i) a prime number, (ii) a number greater than 4.'
    ],
    hotsQuestions: [
      {
        question: 'When two coins are tossed simultaneously, why is the probability of obtaining exactly one head 1/2, rather than 1/3?',
        reasoning: 'A common misconception is assuming there are only 3 outcomes: two heads, two tails, or one head. However, probability requires counting all equally likely elementary outcomes in the sample space. With two distinguishable coins (Coin 1, Coin 2), the complete sample space is $S = \\{HH, HT, TH, TT\\}$, totaling 4 equally likely outcomes. Exactly one head occurs in two distinct ways ($HT$ and $TH$). Thus, $P(\\text{one head}) = \\frac{2}{4} = \\frac{1}{2}$.',
        ncertConcept: 'Sample Space Decomposition and Equally Likely Events'
      }
    ]
  },
  {
    id: 'c8-nep-math-6',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 6,
    part: 'Part 1',
    title: 'Mensuration (We Distribute, Yet Things Multiply)',
    summary: 'Perimeter and area of trapeziums, general quadrilaterals, rhombuses, surface area and volume of cuboids, cubes, cylinders, and visual decomposition of complex solids.',
    keyConcepts: [
      'Area of a Trapezium: $\\text{Area} = \\frac{1}{2} \\times (a + b) \\times h$ (half the sum of parallel sides times perpendicular height)',
      'Area of a General Quadrilateral: $\\text{Area} = \\frac{1}{2} \\times d \\times (h_1 + h_2)$ by dividing along diagonal $d$',
      'Area of a Rhombus: $\\text{Area} = \\frac{1}{2} \\times d_1 \\times d_2$',
      'Total & Lateral Surface Area of Cuboid: $\\text{TSA} = 2(lb + bh + hl)$; $\\text{LSA} = 2h(l + b)$',
      'Total & Lateral Surface Area of Cylinder: $\\text{Curved Surface Area (CSA)} = 2\\pi r h$; $\\text{TSA} = 2\\pi r (r + h)$',
      'Volumes of 3D Solids: $\\text{Volume of Cuboid} = l \\times b \\times h$; $\\text{Volume of Cube} = s^3$; $\\text{Volume of Cylinder} = \\pi r^2 h$',
      'Volume-Capacity Conversion: $1\\,\\text{m}^3 = 1000\\,\\text{litres}$; $1000\\,\\text{cm}^3 = 1\\,\\text{litre}$'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 6 - Mensuration

1. **Decomposition Strategy**:
   - Irregular polygons (field books) are calculated by triangulating into right-angled triangles and trapeziums and summing their individual areas.
   - Surface area represents the 2D area needed to wrap a solid; volume represents the 3D space occupied.`,
    ncertDefinitions: [
      {
        term: 'Volume',
        definition: 'The amount of three-dimensional space enclosed or occupied by a closed solid boundary.',
        context: 'Ganita Prakash Class 8 Chapter 6'
      },
      {
        term: 'Lateral Surface Area',
        definition: 'The surface area of all the vertical sides of a solid, excluding the top and bottom base areas.',
        context: 'Ganita Prakash Class 8 Chapter 6'
      }
    ],
    sampleQuestions: [
      'The diagonal of a quadrilateral-shaped field is 24 m and the perpendiculars dropped on it from the remaining opposite vertices are 8 m and 13 m. Find the area of the field.',
      'A cylindrical water tank has a radius of 1.4 m and height of 7 m. How many litres of water can it store?',
      'Find the height of a cuboid whose base area is 180 cm² and volume is 900 cm³.'
    ],
    hotsQuestions: [
      {
        question: 'If each edge of a cube is doubled, how many times will its surface area increase, and how many times will its volume increase?',
        reasoning: 'Let the original side be $s$. Original surface area $A_1 = 6s^2$, and original volume $V_1 = s^3$. When edge is doubled to $2s$: New surface area $A_2 = 6(2s)^2 = 6(4s^2) = 4 \\times (6s^2) = 4 A_1$ (increases 4-fold). New volume $V_2 = (2s)^3 = 8s^3 = 8 V_1$ (increases 8-fold). Surface area scales with the square of linear dimension ($k^2 = 2^2 = 4$), while volume scales with the cube of linear dimension ($k^3 = 2^3 = 8$).',
        ncertConcept: 'Dimensional Scaling Laws of Surface Area and Volume'
      }
    ]
  },
  {
    id: 'c8-nep-math-7',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 7,
    part: 'Part 1',
    title: 'Linear Equations in One Variable',
    summary: 'Linear algebraic equations, balancing and transposition techniques, solving equations with variables on both sides, reducing equations to simpler linear forms, and real-life word problem models.',
    keyConcepts: [
      'Linear Equation in One Variable: An equation where the highest power of the variable is 1, in the form $ax + b = c$ ($a \\neq 0$)',
      'Balancing Method: Performing identical mathematical operations (addition, subtraction, multiplication, division) on both sides of the equal sign',
      'Transposition Method: Moving terms across the equality sign with sign reversal ($+$ becomes $-$, $\\times$ becomes $\\div$)',
      'Variables on Both Sides: Grouping variable terms on one side and constant numerical terms on the other side',
      'Cross Multiplication: For fractional linear forms $\\frac{ax+b}{cx+d} = \\frac{p}{q}$, applying $q(ax+b) = p(cx+d)$',
      'Word Problem Applications: Age problems, digit interchange problems, perimeter/geometry models, and speed-distance-time problems'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 7 - Linear Equations

1. **Step-by-Step Problem Solving**:
   - Translate English linguistic conditions into algebraic expressions.
   - Equate and isolate the unknown variable $x$.
   - Verify solution by substituting back into LHS and RHS.`,
    ncertDefinitions: [
      {
        term: 'Linear Equation',
        definition: 'An algebraic equation involving one or more terms, where the highest degree of the variable involved is one.',
        context: 'Ganita Prakash Class 8 Chapter 7'
      }
    ],
    sampleQuestions: [
      'Solve: 5x + 9 = 5 + 3x.',
      'The present age of Sahil\'s mother is three times the present age of Sahil. After 5 years, their ages will add to 66 years. Find their present ages.',
      'Solve: (x + 1) / (2x + 3) = 3/8.'
    ],
    hotsQuestions: [
      {
        question: 'The sum of the digits of a two-digit number is 9. When we interchange the digits, the resulting new number is greater than the original number by 27. Find the original number.',
        reasoning: 'Let units digit be $x$. Then tens digit is $9 - x$. Original number $= 10(9-x) + x = 90 - 10x + x = 90 - 9x$. When digits are interchanged, tens digit becomes $x$ and units digit becomes $9 - x$. Reversed number $= 10x + (9-x) = 9x + 9$. Given: $(9x + 9) - (90 - 9x) = 27 \\implies 18x - 81 = 27 \\implies 18x = 108 \\implies x = 6$. Tens digit $= 9 - 6 = 3$. The original number is 36. (Verification: $63 - 36 = 27$).',
        ncertConcept: 'Algebraic Modeling of Positional Digit Systems'
      }
    ]
  },

  // --- PART 2 ---
  {
    id: 'c8-nep-math-8',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 8,
    part: 'Part 2',
    title: 'Fractions in Disguise',
    summary: 'Decimals and percentages as alternative representations of fractions, converting between fractions, decimals, and percents, recurring decimals, and proportional reasoning in consumer math.',
    keyConcepts: [
      'Unifying Fractions, Decimals, and Percentages: Different linguistic and notations for expressing fractional parts of a unit whole',
      'Converting Percentages: Fraction to percent (multiply by 100); percent to fraction (divide by 100 and simplify)',
      'Recurring Decimals: Converting non-terminating repeating decimals ($0.\\bar{3} = 1/3$, $0.\\bar{6} = 2/3$) into rational fractions $p/q$',
      'Percentage Increase and Decrease: $\\text{Percentage Change} = \\frac{\\text{Absolute Change}}{\\text{Original Amount}} \\times 100\\%$',
      'Discounts and List Price: $\\text{Discount} = \\text{Marked Price} - \\text{Selling Price}$; $\\text{Discount \\%} = \\frac{\\text{Discount}}{\\text{Marked Price}} \\times 100$'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 8 - Fractions in Disguise

1. **Consumer Calculations**:
   - Marked Price (MP), Selling Price (SP), Cost Price (CP).
   - Taxes like Goods and Services Tax (GST) are calculated on the discounted selling price.`,
    ncertDefinitions: [
      {
        term: 'Discount',
        definition: 'A reduction given on the marked price (list price) of an article to incentivize sale.',
        context: 'Ganita Prakash Class 8 Chapter 8'
      }
    ],
    sampleQuestions: [
      'Convert 4/5 into a percentage and decimal form.',
      'An item marked at Rs 840 is sold for Rs 714. Find the discount and discount percentage.',
      'A shopkeeper bought an almirah for Rs 5000 and spent Rs 500 on transport. He sold it for Rs 6050. Find his profit percentage.'
    ],
    hotsQuestions: [
      {
        question: 'If the price of petrol increases by 25%, by what percentage must a motorist reduce petrol consumption so that their total expenditure remains unchanged?',
        reasoning: 'Let initial price be Rs 100 per litre, and initial consumption be 100 litres (Total expenditure = Rs 10,000). New price after 25% increase = Rs 125 per litre. To keep total expenditure fixed at Rs 10,000, new consumption $= \\frac{10000}{125} = 80$ litres. Reduction in consumption $= 100 - 80 = 20$ litres. Percentage reduction in consumption $= \\frac{20}{100} \\times 100 = 20\\%$.',
        ncertConcept: 'Inverse Proportionality in Percentage and Expenditure Models'
      }
    ]
  },
  {
    id: 'c8-nep-math-9',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 9,
    part: 'Part 2',
    title: 'Comparing Quantities',
    summary: 'Ratios, compound interest vs simple interest, interest compounded annually and half-yearly, population growth formulas, and financial math.',
    keyConcepts: [
      'Simple Interest vs Compound Interest: SI calculated only on principal ($SI = \\frac{P \\times R \\times T}{100}$); CI calculated on accumulated amount ($A = P(1 + R/100)^n$)',
      'Interest Compounded Half-Yearly: Rate halved ($R/2$) and time period doubled ($2n$)',
      'Applications of Compound Interest Formula: Bacterial culture growth, population increase, and depreciation of machinery ($A = P(1 - R/100)^n$)'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 9 - Comparing Quantities

1. **Power of Compounding**:
   - Compound interest represents "interest earned on interest", causing exponential curve growth compared to linear simple interest.`,
    ncertDefinitions: [
      {
        term: 'Compound Interest',
        definition: 'Interest calculated on the initial principal and also on the accumulated interest of previous periods.',
        context: 'Ganita Prakash Class 8 Chapter 9'
      }
    ],
    sampleQuestions: [
      'Calculate the compound interest on Rs 10,800 for 3 years at 12.5% per annum compounded annually.',
      'Find the amount and compound interest on Rs 8,000 for 1.5 years at 10% per annum compounded half-yearly.',
      'The population of a city was 20,000 in the year 1997. It increased at the rate of 5% per annum. Find the population at the end of the year 2000.'
    ],
    hotsQuestions: [
      {
        question: 'Why does compound interest compounded half-yearly yield more money than interest compounded annually on the same principal and nominal interest rate?',
        reasoning: 'When compounding occurs half-yearly, half of the annual interest is added to the principal at the end of the first 6 months. During the second 6 months, interest is calculated not just on the initial principal, but also on the interest earned in the first six months. This earlier conversion of interest into earning principal increases the effective annual yield.',
        ncertConcept: 'Frequency of Compounding and Effective Annual Rate'
      }
    ]
  },
  {
    id: 'c8-nep-math-10',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 10,
    part: 'Part 2',
    title: 'Squares and Square Roots',
    summary: 'Square roots as the inverse operation of squaring, finding square roots through repeated subtraction, prime factorisation, and the long division method for large integers and decimals.',
    keyConcepts: [
      'Square Root Concept: If $x^2 = y$, then $\\sqrt{y} = x$',
      'Repeated Subtraction Method: Subtracting consecutive odd numbers ($1, 3, 5, 7, \\dots$) until zero is reached; number of subtractions is the square root',
      'Prime Factorisation Method: Pairing identical prime factors',
      'Long Division Method: Grouping digits into pairs (periods) starting from the units place; essential for finding roots of large numbers and decimal numbers'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 10 - Squares and Square Roots

1. **Division Algorithm**:
   - Place bars over every pair of digits starting from units place.
   - For decimals, bar pairs of whole numbers to the left of the decimal, and decimal pairs to the right.`,
    ncertDefinitions: [
      {
        term: 'Square Root',
        definition: 'A value that, when multiplied by itself, produces the original specified number.',
        context: 'Ganita Prakash Class 8 Chapter 10'
      }
    ],
    sampleQuestions: [
      'Find the square root of 7056 using prime factorisation.',
      'Find the square root of 529 using the long division method.',
      'Find the least number that must be subtracted from 5607 to make it a perfect square.'
    ],
    hotsQuestions: [
      {
        question: 'How do you find the square root of a non-perfect square like 2 correct to two decimal places using the long division algorithm?',
        reasoning: 'Write 2 as $2.000000$. Place bars in pairs: $\\overline{2}.\\overline{00}\\,\\overline{00}\\,\\overline{00}$. The largest square $\\le 2$ is $1^2 = 1$. Remainder is 1. Double divisor 1 to 2. Bring down 00, giving 100. Choose digit 4 ($24 \\times 4 = 96$). Remainder 4. Bring down 00 (400), divisor becomes 28. Choose digit 1 ($281 \\times 1 = 281$). Continuing this process yields $1.414\\dots$, which rounds to 1.41.',
        ncertConcept: 'Iterative Approximation of Irrational Roots via Division'
      }
    ]
  },
  {
    id: 'c8-nep-math-11',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 11,
    part: 'Part 2',
    title: 'The Pythagoras Theorem (Geometric Themes)',
    summary: 'The Baudhayana–Pythagoras theorem in ancient India (Shulba Sutras), geometric visual dissections, proofs through rearrangement, and real-world geometric applications.',
    keyConcepts: [
      'The Baudhayana Shulba Sutra: "The diagonal of a rectangle produces by itself both the areas which the length and the breadth produce separately"',
      'Pythagorean Formula: In any right-angled triangle, $a^2 + b^2 = c^2$, where $c$ is the hypotenuse opposite the right angle',
      'Visual Proof by Dissection: Rearranging 4 congruent right triangles inside a square of side $(a+b)$ to reveal $c^2 = a^2 + b^2$',
      'Distance in a Coordinate Plane: Application in calculating Euclidean straight-line distance between two points'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 11 - The Pythagoras Theorem

1. **Indian Historical Context**:
   - Baudhayana (c. 800 BCE) articulated this relationship centuries prior to Pythagoras in the context of designing Vedic brick altars (*yajnas*).`,
    ncertDefinitions: [
      {
        term: 'Hypotenuse',
        definition: 'The longest side of a right-angled triangle, situated directly opposite the 90-degree right angle.',
        context: 'Ganita Prakash Class 8 Chapter 11'
      }
    ],
    sampleQuestions: [
      'A ladder 13 m long reaches a window 12 m above the ground. Find the distance of the foot of the ladder from the wall.',
      'Explain the geometric dissection proof of the Pythagoras theorem using a square of side (a + b).',
      'Determine whether a triangle with sides 7 cm, 24 cm, and 25 cm is a right-angled triangle.'
    ],
    hotsQuestions: [
      {
        question: 'If the hypotenuse of a right-angled triangle is 17 cm and one of the other sides is 15 cm, find its perimeter and area.',
        reasoning: 'By Pythagoras theorem: $a^2 + b^2 = c^2 \\implies a^2 + 15^2 = 17^2 \\implies a^2 + 225 = 289 \\implies a^2 = 64 \\implies a = 8\\,\\text{cm}$. Perimeter $= 8 + 15 + 17 = 40\\,\\text{cm}$. Area $= \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} \\times 15 \\times 8 = 60\\,\\text{cm}^2$.',
        ncertConcept: 'Geometric Synthesis and Pythagorean Applications'
      }
    ]
  },
  {
    id: 'c8-nep-math-12',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 12,
    part: 'Part 2',
    title: 'Proportional Reasoning (Tales by Dots and Lines)',
    summary: 'Direct and inverse proportions, constant of proportionality ($k$), unitary method, graphing proportional relationships, and real-world rates (speed, work, pipes).',
    keyConcepts: [
      'Direct Proportion: Two quantities $x$ and $y$ increase or decrease together such that their ratio is constant: $\\frac{x}{y} = k$ (e.g., cost of articles, distance covered at constant speed)',
      'Inverse Proportion: An increase in $x$ causes a proportional decrease in $y$ such that their product is constant: $x \\times y = k$ (e.g., speed and travel time for a fixed distance, number of workers and days to complete a job)',
      'Graphing Direct Proportion: Produces a straight line passing through the origin $(0,0)$',
      'Time and Work Problems: If $A$ can finish a work in $n$ days, $A$\'s one-day work is $\\frac{1}{n}$'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 12 - Proportional Reasoning

1. **Mathematical Models**:
   - Direct: $\\frac{x_1}{y_1} = \\frac{x_2}{y_2}$.
   - Inverse: $x_1 y_1 = x_2 y_2$.`,
    ncertDefinitions: [
      {
        term: 'Direct Proportion',
        definition: 'A relationship between two variables in which their ratio remains constant; as one increases, the other increases at a constant rate.',
        context: 'Ganita Prakash Class 8 Chapter 12'
      },
      {
        term: 'Inverse Proportion',
        definition: 'A relationship between two variables such that their product remains constant; an increase in one variable leads to a proportional decrease in the other.',
        context: 'Ganita Prakash Class 8 Chapter 12'
      }
    ],
    sampleQuestions: [
      'If 15 men can build a wall in 48 hours, how many men will be required to do the same work in 30 hours?',
      'A train is moving at a uniform speed of 75 km/h. (i) How far will it travel in 20 minutes? (ii) Find the time required to cover a distance of 250 km.',
      'Differentiate between direct and inverse variation with real-world examples.'
    ],
    hotsQuestions: [
      {
        question: 'Pipe A can fill a tank in 4 hours, while Pipe B can empty the full tank in 6 hours. If both pipes are opened simultaneously in an empty tank, how long will it take to fill the tank completely?',
        reasoning: 'In 1 hour, Pipe A fills $\\frac{1}{4}$ of the tank. In 1 hour, Pipe B empties $\\frac{1}{6}$ of the tank. When both are open simultaneously, net water filled in 1 hour $= \\frac{1}{4} - \\frac{1}{6} = \\frac{3 - 2}{12} = \\frac{1}{12}$ of the tank. Since $\\frac{1}{12}$ of the tank is filled each hour, the full tank will be completely filled in $1 \\div \\frac{1}{12} = 12$ hours.',
        ncertConcept: 'Compound Rates and Rational Algebraic Work Modeling'
      }
    ]
  },
  {
    id: 'c8-nep-math-13',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 13,
    part: 'Part 2',
    title: 'Algebra Play (Expressions & Identities)',
    summary: 'Algebraic terms, monomials, binomials, polynomials, addition and subtraction, polynomial multiplication, and standard algebraic identities with geometric tile models.',
    keyConcepts: [
      'Anatomy of Algebraic Expressions: Terms, numerical coefficients, like terms (identical variable powers) and unlike terms',
      'Polynomial Operations: Horizontal and column methods for addition, subtraction, and multiplication of polynomials',
      'Standard Identity 1: $(a + b)^2 = a^2 + 2ab + b^2$',
      'Standard Identity 2: $(a - b)^2 = a^2 - 2ab + b^2$',
      'Standard Identity 3 (Difference of Squares): $(a + b)(a - b) = a^2 - b^2$',
      'Standard Identity 4: $(x + a)(x + b) = x^2 + (a + b)x + ab$',
      'Geometric Tile Verification: Visualizing $(a+b)^2$ as a large square dissected into an $a^2$ square, two $ab$ rectangles, and a $b^2$ square'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 13 - Algebra Play

1. **Identity vs Equation**:
   - An equation is true only for specific values of the variable (e.g., $2x + 3 = 7$ is true only for $x = 2$).
   - An identity is an equality that is valid for **all** values of the variables.`,
    ncertDefinitions: [
      {
        term: 'Algebraic Identity',
        definition: 'An algebraic equality that remains true for every possible value assigned to the variables within it.',
        context: 'Ganita Prakash Class 8 Chapter 13'
      }
    ],
    sampleQuestions: [
      'Multiply: (2x + 5) and (4x - 3).',
      'Using standard algebraic identities, evaluate: (i) (103)², (ii) (998)², (iii) 105 × 95.',
      'Show geometrically how a square of side (a + b) demonstrates the identity (a + b)² = a² + 2ab + b².'
    ],
    hotsQuestions: [
      {
        question: 'If x + 1/x = 5, find the value of: (i) x² + 1/x², (ii) x⁴ + 1/x⁴.',
        reasoning: 'Given $x + \\frac{1}{x} = 5$. Squaring both sides: $\\left(x + \\frac{1}{x}\\right)^2 = 5^2 \\implies x^2 + 2(x)\\left(\\frac{1}{x}\\right) + \\frac{1}{x^2} = 25 \\implies x^2 + 2 + \\frac{1}{x^2} = 25 \\implies x^2 + \\frac{1}{x^2} = 23$. For (ii), square both sides again: $\\left(x^2 + \\frac{1}{x^2}\\right)^2 = 23^2 \\implies x^4 + 2 + \\frac{1}{x^4} = 529 \\implies x^4 + \\frac{1}{x^4} = 527$.',
        ncertConcept: 'Iterative Algebraic Identity Transformations'
      }
    ]
  },
  {
    id: 'c8-nep-math-14',
    grade: 'Class 8',
    subject: 'Mathematics',
    chapterNumber: 14,
    part: 'Part 2',
    title: 'Factorisation and Area',
    summary: 'Factorisation as the inverse of algebraic expansion, common factors, regrouping terms, factorisation using algebraic identities, splitting the middle term, and polynomial division.',
    keyConcepts: [
      'Factorisation: Writing an algebraic expression as the product of irreducible factors',
      'Method of Common Factors: Factoring out the greatest common divisor monomial (e.g., $2x + 4 = 2(x + 2)$)',
      'Factorisation by Regrouping: Rearranging terms to factor out common binomials ($xy + 2y + 3x + 6 = y(x+2) + 3(x+2) = (x+2)(y+3)$)',
      'Using Identities: $a^2 - b^2 = (a-b)(a+b)$; $a^2 + 2ab + b^2 = (a+b)^2$; $a^2 - 2ab + b^2 = (a-b)^2$',
      'Splitting the Middle Term: Factoring quadratics $x^2 + (a+b)x + ab = (x+a)(x+b)$',
      'Division of Polynomials: Dividing a monomial by a monomial, a polynomial by a monomial, and a polynomial by a polynomial using cancellation of factors'
    ],
    detailedNotes: `### NCERT Class 8 Maths (Ganita Prakash): Chapter 14 - Factorisation and Area

1. **Geometric Intuition**:
   - Factoring a quadratic expression corresponds to finding the length and breadth of a rectangle whose total area is represented by that quadratic polynomial!
   - Area $= x^2 + 5x + 6 = (x + 2)(x + 3)$. The rectangle has length $(x+3)$ and breadth $(x+2)$.`,
    ncertDefinitions: [
      {
        term: 'Factorisation',
        definition: 'The process of decomposing an algebraic expression into a product of simpler irreducible factors.',
        context: 'Ganita Prakash Class 8 Chapter 14'
      }
    ],
    sampleQuestions: [
      'Factorise: (i) 12a²b + 15ab², (ii) 49p² - 36, (iii) x² + 8x + 16.',
      'Factorise by splitting the middle term: y² - 7y + 12.',
      'Divide: (5x² - 25x + 20) ÷ (x - 1).'
    ],
    hotsQuestions: [
      {
        question: 'Factorise completely: x⁴ - (y + z)⁴.',
        reasoning: 'Recognize this as a difference of squares: $[x^2]^2 - [(y+z)^2]^2$. Applying $a^2 - b^2 = (a - b)(a + b)$: $= [x^2 - (y+z)^2][x^2 + (y+z)^2]$. Notice that the first bracket is itself a difference of squares: $x^2 - (y+z)^2 = [x - (y+z)][x + (y+z)] = (x - y - z)(x + y + z)$. Therefore, the complete irreducible factorisation is: $(x - y - z)(x + y + z)[x^2 + (y + z)^2]$.',
        ncertConcept: 'Nested Difference of Squares Factorisation'
      }
    ]
  }
];
