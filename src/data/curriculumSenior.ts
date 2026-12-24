import { NCERTChapter } from '../types';

// ==========================================
// CLASS 11 & CLASS 12 - LATEST NCERT & CBSE CURRICULUM (2025-26 & 2026-27)
// Comprehensive coverage of Senior Secondary core concepts, formulas, and board questions
// ==========================================

export const SENIOR_CURRICULUM_CHAPTERS: NCERTChapter[] = [
  // ==========================================
  // CLASS 11 - PHYSICS
  // ==========================================
  {
    id: 'c11-phy-1',
    grade: 'Class 11',
    subject: 'Physics',
    chapterNumber: 1,
    title: 'Units and Measurements',
    keyConcepts: [
      'Fundamental and Derived SI units (Length: m, Mass: kg, Time: s, Current: A, Temp: K, Luminous intensity: cd, Amount of substance: mol)',
      'Dimensional Analysis: Principles of homogeneity of dimensions',
      'Applications: Checking correctness of equations, deriving relations, converting units across systems',
      'Significant Figures, Rules of rounding off, and propagation of errors (Absolute, Relative, and Percentage error: ΔZ/Z = ΔA/A + ΔB/B)'
    ],
    sampleQuestions: [
      'Check the dimensional consistency of the equation: 1/2 mv² = mgh.',
      'A physical quantity P is related to four observables a, b, c, and d as P = (a³ b²) / (√c · d). The percentage errors of measurement in a, b, c, and d are 1%, 3%, 4%, and 2% respectively. What is the percentage error in quantity P?'
    ],
    summary: 'SI dimensional algebra, error propagation theory, significant figure arithmetic, and dimensional verification.'
  },
  {
    id: 'c11-phy-2',
    grade: 'Class 11',
    subject: 'Physics',
    chapterNumber: 2,
    title: 'Motion in a Straight Line & Plane (Kinematics)',
    keyConcepts: [
      'Kinematics in 1D: Instantaneous velocity v = dx/dt, acceleration a = dv/dt = d²x/dt²',
      'Calculus derivation of kinematic equations: v = u + at, s = ut + 1/2 at², v² = u² + 2as',
      'Vectors: Scalar and Vector products (Dot product A·B = AB cos θ, Cross product A×B = AB sin θ n̂)',
      'Projectile Motion: Trajectory parabola y = x tan θ - [g/(2u² cos² θ)] x²',
      'Time of Flight T = (2u sin θ)/g, Maximum Height H = (u² sin² θ)/(2g), Horizontal Range R = (u² sin 2θ)/g (Max range at 45°)'
    ],
    sampleQuestions: [
      'Prove that the trajectory of a projectile fired at an angle θ with the horizontal is a parabola. Hence derive the expressions for time of flight and horizontal range.',
      'Two vectors A = 2î + 3ĵ - k̂ and B = -î + ĵ + 2k̂ are given. Find: (a) A · B, (b) the unit vector perpendicular to both A and B.'
    ],
    summary: 'Vector calculus kinematics, differential derivations of equations of motion, and 2D projectile ballistic mechanics.'
  },
  {
    id: 'c11-phy-3',
    grade: 'Class 11',
    subject: 'Physics',
    chapterNumber: 3,
    title: 'Laws of Motion & Friction',
    keyConcepts: [
      'Newton’s Three Laws: Impulse J = ∫F dt = Δp',
      'Conservation of Linear Momentum and rocket propulsion',
      'Friction: Static friction f_s ≤ μ_s N, Kinetic friction f_k = μ_k N, Rolling friction; Angle of repose',
      'Circular Motion Dynamics: Centripetal force F_c = mv²/r; Banking of roads: v_max = √[rg (tan θ + μ) / (1 - μ tan θ)]'
    ],
    sampleQuestions: [
      'Derive an expression for the optimum and maximum safe speed of a vehicle navigating a circular banked road of radius r with coefficient of friction μ.',
      'A body of mass 5 kg is suspended by a light string from a ceiling. A horizontal force F is applied to the mass such that the string makes an angle of 30° with the vertical. Calculate the tension in the string and magnitude of F (take g = 9.8 m/s²).'
    ],
    summary: 'Newtonian mechanics: impulse-momentum theorem, frictional force modeling, free-body diagrams, and banked curve dynamics.'
  },
  {
    id: 'c11-phy-4',
    grade: 'Class 11',
    subject: 'Physics',
    chapterNumber: 4,
    title: 'Work, Energy, Power & Collisions',
    keyConcepts: [
      'Work done by variable force: W = ∫F · dx (area under F-x curve)',
      'Work-Energy Theorem: W_net = ΔKE = 1/2 mv² - 1/2 mu²',
      'Conservative vs Non-conservative forces; Potential energy of spring: U = 1/2 kx²',
      'Collisions in 1D & 2D: Elastic collisions (momentum and KE both conserved; coefficient of restitution e = 1) vs Inelastic collisions'
    ],
    sampleQuestions: [
      'State and prove the Work-Energy Theorem for a variable force acting on a particle.',
      'Two bodies of masses m₁ and m₂ moving with velocities u₁ and u₂ undergo head-on perfectly elastic collision. Derive the expressions for their final velocities v₁ and v₂.'
    ],
    summary: 'Conservative field potential theory, Work-Energy integration theorem, spring mechanics, and elastic collision kinematics.'
  },
  {
    id: 'c11-phy-5',
    grade: 'Class 11',
    subject: 'Physics',
    chapterNumber: 5,
    title: 'Thermodynamics & Kinetic Theory',
    keyConcepts: [
      'Zeroth Law (Thermal equilibrium), First Law of Thermodynamics: ΔQ = ΔU + ΔW (where dW = P dV)',
      'Thermodynamic Processes: Isothermal (T = const, PV = const, W = nRT ln(V₂/V₁)), Adiabatic (PV^γ = const, W = (P₁V₁ - P₂V₂)/(γ - 1)), Isobaric, Isochoric',
      'Second Law of Thermodynamics: Clausius and Kelvin-Planck statements; Carnot Engine efficiency η = 1 - T₂/T₁',
      'Kinetic Theory of Gases: Pressure P = 1/3 ρ v_rms²; Equipartition of energy and specific heats C_p - C_v = R (Mayer’s relation)'
    ],
    sampleQuestions: [
      'Derive the work done during the isothermal and adiabatic expansion of an ideal gas.',
      'State the First Law of Thermodynamics and apply it to explain why adiabatic expansion produces cooling in a gas.'
    ],
    summary: 'First and Second Laws of Thermodynamics, Carnot heat engines, adiabatic invariants, and Maxwellian kinetic gas theory.'
  },

  // ==========================================
  // CLASS 11 - CHEMISTRY
  // ==========================================
  {
    id: 'c11-chem-1',
    grade: 'Class 11',
    subject: 'Chemistry',
    chapterNumber: 1,
    title: 'Some Basic Concepts of Chemistry',
    keyConcepts: [
      'Mole Concept and Molar Mass: 1 mole = 6.022 × 10²³ entities (Avogadro’s constant N_A)',
      'Empirical and Molecular Formula calculations from percentage composition',
      'Stoichiometry and Limiting Reagent in chemical reactions',
      'Concentration terms: Molarity (M = moles of solute / volume in litres), Molality (m = moles of solute / mass of solvent in kg), Mole fraction (χ), Mass percentage'
    ],
    sampleQuestions: [
      'Calculate the mass of CO₂ produced when 1 mole of carbon is burnt in 16 g of dioxygen. Identify the limiting reagent.',
      'A compound contains 4.07% hydrogen, 24.27% carbon, and 71.65% chlorine. Its molar mass is 98.96 g/mol. Determine its empirical and molecular formulas.'
    ],
    summary: 'Chemical stoichiometry, Avogadro mole relations, empirical formula algorithms, and aqueous solution molarity/molality.'
  },
  {
    id: 'c11-chem-2',
    grade: 'Class 11',
    subject: 'Chemistry',
    chapterNumber: 2,
    title: 'Structure of Atom',
    keyConcepts: [
      'Electromagnetic Radiation: Planck’s Quantum Theory (E = hν = hc/λ), Photoelectric effect (hν = hν₀ + 1/2 m v²)',
      'Bohr’s Model of Hydrogen Atom: Quantized angular momentum mvr = nh/2π; Energy levels E_n = -13.6/n² eV; Rydberg formula 1/λ = R_H (1/n₁² - 1/n₂²)',
      'Dual nature of matter: de Broglie wavelength λ = h / p = h / mv',
      'Heisenberg’s Uncertainty Principle: Δx · Δp ≥ h / (4π)',
      'Quantum Numbers (n, l, m_l, m_s); Aufbau Principle, Pauli Exclusion Principle, and Hund’s Rule of maximum multiplicity'
    ],
    sampleQuestions: [
      'State Heisenberg’s uncertainty principle. If the position of an electron is measured with an accuracy of ±0.002 nm, calculate the uncertainty in its velocity.',
      'Write the electronic configuration of Cr (Z = 24) and Cu (Z = 29) and explain why half-filled and completely filled subshells possess extra stability.'
    ],
    summary: 'Quantum mechanical model of atom, de Broglie duality, Heisenberg uncertainty relations, and Pauli/Hund electronic Aufbau.'
  },
  {
    id: 'c11-chem-3',
    grade: 'Class 11',
    subject: 'Chemistry',
    chapterNumber: 3,
    title: 'Chemical Bonding and Molecular Structure',
    keyConcepts: [
      'Lewis Structures, Formal Charge, Octet rule limitations',
      'VSEPR Theory (Valence Shell Electron Pair Repulsion) for predicting molecular shapes (Linear, Trigonal planar, Tetrahedral, Trigonal bipyramidal, Octahedral, Bent, Pyramidal)',
      'Valence Bond Theory (VBT) and Hybridisation: sp, sp², sp³, sp³d, sp³d² with examples (CH₄, C₂H₄, C₂H₂, PCl₅, SF₆)',
      'Molecular Orbital Theory (MOT): Bonding and Antibonding MOs; Electronic configuration of homonuclear diatomic molecules (O₂, N₂); Bond Order = 1/2 (N_b - N_a); Paramagnetism of O₂',
      'Hydrogen Bonding: Intermolecular and Intramolecular H-bonding and its physical anomalies'
    ],
    sampleQuestions: [
      'Using Molecular Orbital Theory, write the molecular orbital configuration of O₂ and N₂. Calculate their bond orders and explain their magnetic behavior.',
      'Explain the hybridisation and geometry of PCl₅ and SF₆. Why are the axial bonds in PCl₅ longer than equatorial bonds?'
    ],
    summary: 'Covalent bonding models, VSEPR geometries, orbital hybridisation, and LCAO Molecular Orbital energy diagrams.'
  },

  // ==========================================
  // CLASS 11 - MATHEMATICS
  // ==========================================
  {
    id: 'c11-math-1',
    grade: 'Class 11',
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Sets, Relations and Functions',
    keyConcepts: [
      'Sets: Roster and Set-builder form, Subsets, Power set P(A) having 2^n elements, Universal set',
      'Venn diagrams and Set Operations: Union (A ∪ B), Intersection (A ∩ B), Difference (A - B), Complement (A′); De Morgan’s Laws',
      'Cartesian product A × B; Relations (Domain, Range, Co-domain)',
      'Functions: One-to-one, Onto, Real functions (Polynomial, Rational, Modulus |x|, Signum sgn(x), Greatest Integer [x])'
    ],
    sampleQuestions: [
      'Prove De Morgan’s Laws: (A ∪ B)′ = A′ ∩ B′ using Venn diagrams and algebraic element proofs.',
      'Find the domain and range of the real function f(x) = √(9 - x²).'
    ],
    summary: 'Axiomatic set theory, Boolean algebra, Cartesian relations, and domains/ranges of piecewise real functions.'
  },
  {
    id: 'c11-math-2',
    grade: 'Class 11',
    subject: 'Mathematics',
    chapterNumber: 2,
    title: 'Trigonometric Functions',
    keyConcepts: [
      'Radian measure: π radians = 180°; Arc length l = rθ',
      'Trigonometric functions on unit circle and signs in quadrants (All Silver Tea Cups)',
      'Addition and Subtraction Formulas: sin(A ± B), cos(A ± B), tan(A ± B)',
      'Transformation formulas: 2 sin A cos B = sin(A + B) + sin(A - B), sin C + sin D = 2 sin[(C+D)/2] cos[(C-D)/2]',
      'Multiple angle formulas: sin 2A, cos 2A (cos²A - sin²A = 2cos²A - 1 = 1 - 2sin²A), tan 2A, sin 3A, cos 3A'
    ],
    sampleQuestions: [
      'Prove the identity: [cos 4x + cos 3x + cos 2x] / [sin 4x + sin 3x + sin 2x] = cot 3x.',
      'Find the value of sin 15° and tan 75° using compound angle formulas.'
    ],
    summary: 'Radian analytical trigonometry, compound angle transformations, multiple-angle trigonometric reductions, and proofs.'
  },
  {
    id: 'c11-math-3',
    grade: 'Class 11',
    subject: 'Mathematics',
    chapterNumber: 3,
    title: 'Limits and Derivatives (Introduction to Calculus)',
    keyConcepts: [
      'Intuitive idea of limits; Left hand limit (LHL) and Right hand limit (RHL); lim_{x→a} f(x)',
      'Standard algebraic and trigonometric limits: lim_{x→a} (x^n - a^n)/(x - a) = n a^(n-1), lim_{x→0} (sin x)/x = 1',
      'Derivative as rate of change: First Principle of Derivative f′(x) = lim_{h→0} [f(x+h) - f(x)] / h',
      'Derivatives of polynomial, trigonometric, and algebraic functions: Product rule (uv)′ = u′v + uv′, Quotient rule (u/v)′ = (u′v - uv′)/v²'
    ],
    sampleQuestions: [
      'Find the derivative of f(x) = sin x and f(x) = cos x from the first principle of derivatives.',
      'Evaluate the limit: lim_{x→0} (1 - cos 2x) / x².'
    ],
    summary: 'Infinitesimal calculus foundations: limits evaluation, first principle of differentiation, and Leibniz product/quotient rules.'
  },

  // ==========================================
  // CLASS 12 - PHYSICS
  // ==========================================
  {
    id: 'c12-phy-1',
    grade: 'Class 12',
    subject: 'Physics',
    chapterNumber: 1,
    title: 'Electric Charges and Fields',
    keyConcepts: [
      'Coulomb’s Law: F = (1 / 4πε₀) · (q₁q₂ / r²) r̂, where 1/4πε₀ = 8.988 × 10⁹ N·m²/C²',
      'Electric Field: E = F/q; Electric field due to a point charge, system of charges (Superposition Principle)',
      'Electric Dipole: Dipole moment p = q · 2a; Field on Axial line E_axial = (1/4πε₀) · (2pr / (r² - a²)²) ≈ 2p / 4πε₀r³; Field on Equatorial line E_eq ≈ p / 4πε₀r³; Torque τ = p × E',
      'Electric Flux Φ = ∮ E · dA; Gauss’s Law: ∮ E · dA = q_enc / ε₀',
      'Applications of Gauss’s Law: 1) Infinitely long straight wire: E = λ / (2πε₀r), 2) Uniformly charged infinite plane sheet: E = σ / (2ε₀), 3) Thin spherical shell'
    ],
    sampleQuestions: [
      'State Gauss’s theorem in electrostatics. Using it, derive an expression for the electric field intensity at a point near an infinitely long, uniformly charged thin straight wire.',
      'Derive the expression for electric field intensity at an axial and an equatorial point of an electric dipole of dipole length 2a.'
    ],
    summary: 'Electrostatics: Coulombs law, dipole vector fields, Gauss theorem surface flux integrations, and field geometries.'
  },
  {
    id: 'c12-phy-2',
    grade: 'Class 12',
    subject: 'Physics',
    chapterNumber: 2,
    title: 'Electrostatic Potential and Capacitance',
    keyConcepts: [
      'Electric Potential V = W / q; Potential due to a point charge V = q / (4πε₀r); Relation E = -dV/dr',
      'Equipotential Surfaces: Surfaces where potential is constant everywhere; E is always perpendicular to equipotential surface; No work done in moving a charge on equipotential surface',
      'Electrostatic Potential Energy of system of charges: U = (1/4πε₀) · (q₁q₂ / r)',
      'Capacitance: C = Q / V; Parallel Plate Capacitor C = ε₀A / d (with dielectric of constant K: C = Kε₀A / d)',
      'Combination of Capacitors: Series (1/C_s = 1/C₁ + 1/C₂), Parallel (C_p = C₁ + C₂)',
      'Energy stored in a capacitor: U = 1/2 CV² = 1/2 Q²/C = 1/2 QV; Energy density u = 1/2 ε₀E²'
    ],
    sampleQuestions: [
      'Derive an expression for the capacitance of a parallel plate capacitor having a dielectric slab of dielectric constant K and thickness t (t < d) introduced between its plates.',
      'State two properties of equipotential surfaces. Why do two equipotential surfaces never intersect each other?'
    ],
    summary: 'Electrostatic potential gradients, equipotential surfaces, parallel-plate capacitor electrodynamics, and dielectric polarization.'
  },
  {
    id: 'c12-phy-3',
    grade: 'Class 12',
    subject: 'Physics',
    chapterNumber: 3,
    title: 'Current Electricity',
    keyConcepts: [
      'Electric Current, Drift Velocity: v_d = eEτ / m; Current relation I = n e A v_d',
      'Ohm’s Law in microscopic form: j = σE, where conductivity σ = n e² τ / m and resistivity ρ = m / (n e² τ)',
      'Temperature dependence of resistance: R_T = R₀(1 + α ΔT)',
      'EMF and Internal Resistance (r) of a cell: Terminal voltage V = E - Ir',
      'Kirchhoff’s Laws: 1) Junction Rule (ΣI = 0, conservation of charge), 2) Loop Rule (ΣΔV = 0, conservation of energy)',
      'Wheatstone Bridge balanced condition: P / Q = R / S; Metre Bridge principle'
    ],
    sampleQuestions: [
      'Derive the relation between electric current I and drift velocity v_d of electrons in a metallic conductor. Hence deduce Ohm’s law.',
      'State Kirchhoff’s rules for an electrical network. Using them, derive the condition for balance in a Wheatstone bridge.'
    ],
    summary: 'Conduction electron drift kinetics, microscopic Ohms law, Kirchhoff loop circuit analysis, and Wheatstone bridge networks.'
  },
  {
    id: 'c12-phy-4',
    grade: 'Class 12',
    subject: 'Physics',
    chapterNumber: 4,
    title: 'Electromagnetic Induction & Alternating Currents',
    keyConcepts: [
      'Magnetic Flux Φ_B = B · A cos θ; Faraday’s Laws of Electromagnetic Induction: Induced EMF ε = -dΦ_B / dt',
      'Lenz’s Law: The direction of induced current opposes the change in magnetic flux (conservation of energy)',
      'Self-Inductance (L) and Mutual Inductance (M): ε = -L (dI/dt); Energy stored in an inductor U = 1/2 LI²',
      'Alternating Current: RMS values I_rms = I₀ / √2 ≈ 0.707 I₀, V_rms = V₀ / √2',
      'Series LCR Circuit: Impedance Z = √[R² + (X_L - X_C)²], where X_L = ωL and X_C = 1 / (ωC)',
      'Resonance in LCR Circuit: ω₀ = 1 / √(LC), Resonance frequency f₀ = 1 / [2π√(LC)]; Quality factor Q; Power factor cos φ = R / Z',
      'Transformer: Principle of mutual induction; Voltage ratio V_s / V_p = N_s / N_p = I_p / I_s'
    ],
    sampleQuestions: [
      'State Faraday’s laws of electromagnetic induction and Lenz’s law. Derive an expression for the motional EMF induced across a conductor of length l moving with velocity v perpendicular to magnetic field B.',
      'For a series LCR circuit connected to an AC source V = V₀ sin ωt, derive expressions for impedance Z, resonant frequency, and power dissipated.'
    ],
    summary: 'Faraday-Lenz induction, AC circuit phasor diagrams, LCR resonance frequency, transformer flux linkage, and reactive impedance.'
  },
  {
    id: 'c12-phy-5',
    grade: 'Class 12',
    subject: 'Physics',
    chapterNumber: 5,
    title: 'Optics: Ray and Wave Optics',
    keyConcepts: [
      'Ray Optics: Lens Maker’s Formula 1/f = (μ - 1) [1/R₁ - 1/R₂]; Compound Microscope and Astronomical Telescope magnifying powers',
      'Wave Optics: Huygens’ Wave Theory of secondary wavelets; Proof of laws of reflection and refraction using wave theory',
      'Young’s Double Slit Experiment (YDSE): Path difference Δx = yd / D; Fringe width β = λD / d (equal for bright and dark fringes)',
      'Diffraction at a Single Slit: Central maximum width = 2λD / a; Secondary minima at a sin θ = nλ'
    ],
    sampleQuestions: [
      'State Huygens’ principle. Using it, prove the laws of refraction of light at a plane interface.',
      'In Young’s double slit experiment, derive the expression for the fringe width β = λD / d for bright and dark fringes.',
      'Derive the Lens Maker’s formula for a thin convex lens.'
    ],
    summary: 'Wavefront propagation, Huygens refraction theorem, double-slit interference fringe derivations, and single-slit diffraction.'
  },

  // ==========================================
  // CLASS 12 - CHEMISTRY
  // ==========================================
  {
    id: 'c12-chem-1',
    grade: 'Class 12',
    subject: 'Chemistry',
    chapterNumber: 1,
    title: 'Solutions & Colligative Properties',
    keyConcepts: [
      'Raoult’s Law for volatile solutes: P_total = P_A° χ_A + P_B° χ_B; Ideal and Non-ideal solutions (Positive and Negative deviations, Azeotropes)',
      'Colligative Properties (depend only on number of solute particles):',
      '1) Relative Lowering of Vapour Pressure: (P° - P) / P° = χ_solute = (w_B / M_B) / (w_A / M_A)',
      '2) Elevation of Boiling Point: ΔT_b = K_b · m (where K_b is molal boiling point elevation / ebullioscopic constant)',
      '3) Depression of Freezing Point: ΔT_f = K_f · m (where K_f is cryoscopic constant)',
      '4) Osmotic Pressure: Π = CRT = (w_B / M_B V) RT; Reverse osmosis and water purification',
      'Van’t Hoff Factor (i): i = Normal molar mass / Abnormal molar mass; Degree of dissociation α = (i - 1) / (n - 1)'
    ],
    sampleQuestions: [
      'State Raoult’s law. What are the essential conditions for a solution to show: (a) positive deviation, (b) negative deviation from Raoult’s law?',
      'Calculate the boiling point of a solution prepared by dissolving 15.0 g of NaCl in 250.0 g of water (K_b for water = 0.512 K kg/mol, molar mass of NaCl = 58.5 g/mol, i = 1.9).',
      'What is reverse osmosis? Mention its main practical application.'
    ],
    summary: 'Raoults law thermodynamics, ideal/non-ideal binary solutions, four colligative properties, and Vant Hoff abnormal molar mass.'
  },
  {
    id: 'c12-chem-2',
    grade: 'Class 12',
    subject: 'Chemistry',
    chapterNumber: 2,
    title: 'Electrochemistry',
    keyConcepts: [
      'Galvanic Cells: Daniell Cell (Zn | Zn²⁺ || Cu²⁺ | Cu); Standard Hydrogen Electrode (SHE, E° = 0.00 V)',
      'Nernst Equation: E_cell = E°_cell - (2.303 RT / nF) log Q = E°_cell - (0.0591 / n) log [Anode]/[Cathode] at 298 K',
      'Equilibrium constant from Nernst: E°_cell = (0.0591 / n) log K_c; Gibbs Free Energy: ΔG° = -n F E°_cell',
      'Conductivity (κ) and Molar Conductivity (Λ_m = κ × 1000 / M); Kohlrausch’s Law of independent migration of ions (Λ°_m = ν₊ λ°₊ + ν₋ λ°₋)',
      'Batteries: Primary (Dry cell), Secondary (Lead storage battery: Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O), Fuel cells (H₂-O₂ fuel cell: clean, 70% efficiency)'
    ],
    sampleQuestions: [
      'State Kohlrausch’s law of independent migration of ions. How does it help in calculating the limiting molar conductivity of weak electrolytes like CH₃COOH?',
      'Calculate the EMF of the cell at 298 K: Mg(s) | Mg²⁺(0.001 M) || Cu²⁺(0.0001 M) | Cu(s). (Given E°_Mg²⁺/Mg = -2.37 V, E°_Cu²⁺/Cu = +0.34 V).',
      'Write the chemistry of the recharging process of a Lead storage battery with overall cell reactions.'
    ],
    summary: 'Electrochemical thermodynamics, Nernst potential equations, Kohlrausch ionic conductivity, and fuel cell electrochemical energy.'
  },
  {
    id: 'c12-chem-3',
    grade: 'Class 12',
    subject: 'Chemistry',
    chapterNumber: 3,
    title: 'Chemical Kinetics',
    keyConcepts: [
      'Rate of Reaction: Average and Instantaneous rates; Rate Law: Rate = k [A]^x [B]^y; Order of reaction (x + y) vs Molecularity',
      'Zero Order Reactions: Rate = k, Integrated rate equation [A] = [A]₀ - kt; Half-life t_{1/2} = [A]₀ / 2k',
      'First Order Reactions: Rate = k[A], Integrated rate equation k = (2.303 / t) log([A]₀ / [A]); Half-life t_{1/2} = 0.693 / k (independent of initial concentration)',
      'Temperature dependence: Arrhenius Equation k = A e^(-E_a / RT); log(k₂ / k₁) = (E_a / 2.303 R) [ (T₂ - T₁) / (T₁ T₂) ]',
      'Collision Theory of chemical reactions; Activation Energy (E_a) and Activated Complex'
    ],
    sampleQuestions: [
      'Derive the integrated rate equation for a First-Order chemical reaction. Show that the half-life period is independent of initial concentration.',
      'The rate of a reaction quadruples when the temperature changes from 293 K to 313 K. Calculate the activation energy (E_a) of the reaction (R = 8.314 J/K·mol).',
      'Differentiate between Order of a reaction and Molecularity of a reaction with four points.'
    ],
    summary: 'Reaction stoichiometry kinetics, integrated first-order rate laws, Arrhenius activation energy calculations, and collision theory.'
  },

  // ==========================================
  // CLASS 12 - MATHEMATICS
  // ==========================================
  {
    id: 'c12-math-1',
    grade: 'Class 12',
    subject: 'Mathematics',
    chapterNumber: 1,
    title: 'Continuity, Differentiability & Derivatives',
    keyConcepts: [
      'Continuity of a function at x = a: lim_{x→a⁻} f(x) = lim_{x→a⁺} f(x) = f(a)',
      'Differentiability implies continuity, but converse is not true (e.g. |x| at x = 0)',
      'Chain Rule of Differentiation: d/dx [f(g(x))] = f′(g(x)) · g′(x)',
      'Derivatives of Implicit functions, Inverse Trigonometric functions, and Logarithmic Differentiation (y = u^v → ln y = v ln u)',
      'Parametric Differentiation: dy/dx = (dy/dt) / (dx/dt); Second order derivatives d²y/dx²'
    ],
    sampleQuestions: [
      'Check the continuity of the function f(x) = |x| / x for x ≠ 0 and f(0) = 0 at x = 0.',
      'If y = (sin x)^x + x^(sin x), find dy/dx using logarithmic differentiation.',
      'If x = a(cos θ + θ sin θ) and y = a(sin θ - θ cos θ), find d²y/dx² at θ = π/4.'
    ],
    summary: 'Analysis of continuity, differentiability metrics, chain rule differentiation, and logarithmic parametric derivatives.'
  },
  {
    id: 'c12-math-2',
    grade: 'Class 12',
    subject: 'Mathematics',
    chapterNumber: 2,
    title: 'Integrals (Calculus: Indefinite & Definite)',
    keyConcepts: [
      'Integration as inverse process of differentiation: Fundamental formulas',
      'Methods of Integration: 1) By Substitution, 2) Using Partial Fractions, 3) Integration by Parts: ∫u v dx = u ∫v dx - ∫[u′ ∫v dx] dx (ILATE rule)',
      'Definite Integrals and Fundamental Theorem of Calculus: ∫_a^b f(x) dx = F(b) - F(a)',
      'Properties of Definite Integrals: P4 King’s Property: ∫_0^a f(x) dx = ∫_0^a f(a - x) dx, Even/Odd property: ∫_{-a}^a f(x) dx'
    ],
    sampleQuestions: [
      'Evaluate using properties of definite integrals: ∫_0^(π/2) [√sin x / (√sin x + √cos x)] dx.',
      'Evaluate: ∫ [ (3x + 1) / (x² - x - 2) ] dx using partial fractions.',
      'Evaluate: ∫ x² e^(3x) dx using integration by parts.'
    ],
    summary: 'Integral calculus: substitution techniques, partial fraction decomposition, integration by parts (ILATE), and Kings property integrals.'
  },
  {
    id: 'c12-math-3',
    grade: 'Class 12',
    subject: 'Mathematics',
    chapterNumber: 3,
    title: 'Vectors and Three-Dimensional Geometry',
    keyConcepts: [
      'Vectors: Dot product a · b = |a||b| cos θ; Cross product a × b = |a||b| sin θ n̂',
      'Direction Cosines (l, m, n: l² + m² + n² = 1) and Direction Ratios (a, b, c)',
      'Equation of a Line in 3D: Vector equation r = a + λb, Cartesian equation (x - x₁)/a = (y - y₁)/b = (z - z₁)/c',
      'Shortest Distance between two skew lines: d = | (b₁ × b₂) · (a₂ - a₁) | / |b₁ × b₂|',
      'Angle between two lines: cos θ = | (a₁a₂ + b₁b₂ + c₁c₂) | / [ √(a₁²+b₁²+c₁²) √(a₂²+b₂²+c₂²) ]'
    ],
    sampleQuestions: [
      'Find the shortest distance between the two skew lines: r = (î + 2ĵ + k̂) + λ(î - ĵ + k̂) and r = (2î - ĵ - k̂) + μ(2î + ĵ + 2k̂).',
      'Find the angle between the lines whose direction ratios are proportional to 2, 2, -1 and 1, 2, 2.'
    ],
    summary: 'Vector Euclidean spaces, direction cosines/ratios, 3D line Cartesian parameters, and skew line shortest distance proofs.'
  }
];
