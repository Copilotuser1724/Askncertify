import { NCERTChapter } from '../../types';

// =========================================================================
// NCERT CLASS 8 SCIENCE - BRAND NEW NCF-SE / NEP TEXTBOOK: "CURIOSITY"
// Aligned with the official NCERT NCF-SE (NEP 2020) curriculum
// =========================================================================

export const CLASS_8_CURIOSITY_SCIENCE_CHAPTERS: NCERTChapter[] = [
  {
    id: 'c8-nep-sci-1',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 1,
    part: 'Unit 1: The World of Science',
    title: 'Exploring the Investigative World of Science',
    summary: 'The scientific method, curiosity as the foundation of inquiry, asking testable questions, designing controlled experiments, and understanding human agency in environmental stewardship.',
    keyConcepts: [
      'The Essence of Scientific Inquiry: Science begins with observation, wonder, and asking "Why?" and "How?"',
      'The Scientific Method: Formulating a hypothesis, testing through fair tests/controlled experiments, gathering data, and drawing evidence-based conclusions',
      'Observation vs Inference: Directly recorded sensory evidence vs logical deductions drawn from observed patterns',
      'Variables in Experiments: Independent (what is changed), Dependent (what is measured), and Controlled variables (what is kept constant)',
      'Science and Society: The dual role of science in advancing human welfare while examining environmental impacts like climate change'
    ],
    detailedNotes: `### NCERT Class 8 Science (Curiosity): Chapter 1 - Exploring the Investigative World of Science

1. **Foundations of Scientific Inquiry**:
   - Science is not merely a collection of static facts to memorize; it is an active, ongoing journey of discovery driven by curiosity.
   - Every scientific breakthrough starts with asking focused, testable questions about everyday phenomena (e.g., why dough rises unevenly, or why oil floats on water).

2. **The Investigative Process (Scientific Method)**:
   - **Step 1: Observation**: Noticing a phenomenon using sight, touch, hearing, or instruments.
   - **Step 2: Asking Questions**: Framing questions that can be investigated empirically.
   - **Step 3: Hypothesis Formulation**: Proposing a tentative, testable explanation.
   - **Step 4: Fair Testing**: Designing an experiment where only one variable is deliberately changed (independent variable) while all other conditions are kept strictly constant (controlled variables).
   - **Step 5: Data Analysis & Conclusion**: Tabulating measurements, recognizing patterns, and determining whether results support or refute the hypothesis.

3. **Human Role and Planetary Health**:
   - Modern science investigates how human activity impacts natural cycles, from resource consumption to climate change, requiring sustainable scientific solutions.`,
    ncertDefinitions: [
      {
        term: 'Scientific Inquiry',
        definition: 'A systematic approach to exploring questions, proposing hypotheses, collecting empirical evidence through fair tests, and developing explanations about the natural world.',
        context: 'NCERT Curiosity Class 8 Chapter 1'
      },
      {
        term: 'Fair Test',
        definition: 'An investigation where only one variable is changed while all others are kept constant to ensure that the outcome is solely caused by the manipulated factor.',
        context: 'NCERT Curiosity Class 8 Chapter 1'
      }
    ],
    sampleQuestions: [
      'What are the core steps of the scientific investigation process?',
      'Why is it essential to keep controlled variables constant in a scientific experiment?',
      'How does scientific curiosity differ from passive observation?'
    ],
    hotsQuestions: [
      {
        question: 'A student wants to test if adding salt to water makes it boil faster. Identify the independent, dependent, and controlled variables for a fair test.',
        reasoning: 'Independent variable: The amount of salt dissolved in the water. Dependent variable: The time taken for the water to reach a rolling boil. Controlled variables: The volume of water, initial temperature of water, type and size of container, heat intensity of the stove burner, and atmospheric pressure.',
        ncertConcept: 'Experimental Design and Variable Isolation'
      }
    ]
  },
  {
    id: 'c8-nep-sci-2',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 2,
    part: 'Unit 2: Life and Living World',
    title: 'The Invisible Living World: Beyond Our Naked Eye',
    summary: 'The discovery of the microscopic realm, structure and functions of compound microscopes, classification of microorganisms (bacteria, fungi, protozoa, algae, viruses), and their ecological roles.',
    keyConcepts: [
      'Limits of Human Vision: The naked human eye cannot resolve objects smaller than approximately 0.1 mm (100 micrometres)',
      'The Invention of the Microscope: Anton van Leeuwenhoek observing "animalcules" and Robert Hooke observing cork cells',
      'Compound Microscope Components: Eyepiece (ocular lens), objective lenses (10x, 40x), stage, condenser, mirror, coarse and fine adjustment knobs',
      'Microbial Diversity: Bacteria (single-celled prokaryotes), Fungi (yeast, moulds), Protozoa (Amoeba, Paramecium), Algae (Chlamydomonas, Spirogyra)',
      'Viruses: Borderline entities between living and non-living; crystal-like outside a host, replicating only inside living host cells',
      'Beneficial Microbes: Fermentation (Lactobacillus, yeast), nitrogen fixation, decomposition, antibiotics production'
    ],
    detailedNotes: `### NCERT Class 8 Science (Curiosity): Chapter 2 - The Invisible Living World

1. **Exploring the Microscopic World**:
   - The world teems with living organisms invisible to our naked eyes, thriving in air, water, soil, and even hot thermal springs and polar ice.
   - Magnification power equals the magnification of the eyepiece lens multiplied by the objective lens ($10\\times \\times 40\\times = 400\\times$).

2. **Classification of Microorganisms**:
   - **Bacteria**: Simple single-celled organisms lacking a true nuclear membrane (e.g., *Lactobacillus*, *E. coli*). Shapes include rod-like (bacilli), spherical (cocci), and spiral.
   - **Fungi**: Non-green organisms with cell walls containing chitin. Examples: Unicellular *Yeast*, multicellular bread mould (*Rhizopus*), and *Penicillium*.
   - **Protozoa**: Unicellular animal-like organisms (e.g., *Amoeba* with pseudopodia, *Paramecium* with cilia).
   - **Algae**: Photosynthetic aquatic organisms containing chlorophyll (e.g., *Spirogyra*, *Chlamydomonas*).
   - **Viruses**: Sub-microscopic entities requiring a living host cell machinery to reproduce.

3. **Staining and Specimen Preparation**:
   - Temporary slides are prepared using stains like methylene blue or safranin to highlight cell boundaries and nuclei under the microscope.`,
    ncertDefinitions: [
      {
        term: 'Microorganism',
        definition: 'Organisms that are too small to be seen with the unaided human eye and can only be observed using a microscope.',
        context: 'NCERT Curiosity Class 8 Chapter 2'
      },
      {
        term: 'Magnification',
        definition: 'The ability of an optical instrument (such as a lens or microscope) to produce an image that appears larger than the actual object.',
        context: 'NCERT Curiosity Class 8 Chapter 2'
      }
    ],
    sampleQuestions: [
      'Why are viruses considered to be on the borderline between the living and non-living worlds?',
      'Describe the correct method to focus a specimen under a compound microscope using coarse and fine adjustments.',
      'How do beneficial bacteria assist in soil fertility and food production?'
    ],
    hotsQuestions: [
      {
        question: 'Why do wet bread slices develop mould within a few days when kept in a warm, dark cupboard, whereas dry toasted bread does not?',
        reasoning: 'Fungal spores (*Rhizopus*) are ubiquitously present in the air. For spores to germinate, they require three vital conditions: moisture, organic nutrients, and warmth. Wet bread provides both moisture and starch nutrients. Toasted bread is dehydrated, and without moisture, metabolic enzymatic reactions cannot commence, preventing spore germination.',
        ncertConcept: 'Conditions Necessary for Microbial Growth'
      }
    ]
  },
  {
    id: 'c8-nep-sci-3',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 3,
    part: 'Unit 2: Life and Living World',
    title: 'Health: The Ultimate Treasure',
    summary: 'Holistic concept of health (physical, mental, emotional, and social), communicable vs non-communicable diseases, vectors, immune response, vaccines, and adolescent lifestyle wellness.',
    keyConcepts: [
      'WHO Definition of Health: A state of complete physical, mental, and social well-being, not merely the absence of disease or infirmity',
      'Signs vs Symptoms: Symptoms are subjective experiences reported by a patient (headache, nausea); signs are objective indications measured by a doctor (fever temperature, rash, blood pressure)',
      'Disease Classification: Infectious/Communicable (spread by pathogens via air, water, contact, vectors) vs Non-communicable (lifestyle, deficiency, genetic)',
      'Pathogens and Vectors: Female Anopheles mosquito (Malaria parasite *Plasmodium*), Aedes mosquito (Dengue virus)',
      'Vaccines and Immunity: Introducing weakened/inactivated antigens to trigger antibody production and immunological memory',
      'Mental and Emotional Well-being: Stress management, sleep hygiene, balanced nutrition, and positive social engagement'
    ],
    detailedNotes: `### NCERT Class 8 Science (Curiosity): Chapter 3 - Health: The Ultimate Treasure

1. **The Spectrum of Health**:
   - Physical health includes balanced nutrition, exercise, and physiological fitness.
   - Mental and social health involves coping with emotional stress, maintaining empathy, and living harmoniously within a community.

2. **Mechanisms of Disease Transmission**:
   - **Airborne**: Droplet infection via coughing/sneezing (Tuberculosis, Influenza, Common Cold).
   - **Waterborne**: Ingestion of contaminated water (Cholera, Typhoid, Hepatitis A).
   - **Vector-borne**: Biological carriers transmitting parasites (Malaria via female *Anopheles*, Dengue via *Aedes*).

3. **Immune System and Vaccination**:
   - The body generates specialized proteins called **antibodies** when invaded by foreign antigens.
   - Memory cells retain the pathogen blueprint. Subsequent exposures trigger rapid, robust neutralisation.
   - Edward Jenner discovered the smallpox vaccine in 1798.`,
    ncertDefinitions: [
      {
        term: 'Health',
        definition: 'A state of complete physical, mental, and social well-being, and not merely the absence of disease or infirmity.',
        context: 'NCERT Curiosity Class 8 Chapter 3'
      },
      {
        term: 'Vaccine',
        definition: 'A biological preparation containing weakened or killed pathogens, or their components, administered to stimulate the body\'s immune system to produce antibodies and provide immunity against specific diseases.',
        context: 'NCERT Curiosity Class 8 Chapter 3'
      }
    ],
    sampleQuestions: [
      'Distinguish between symptoms and signs of a disease with two examples of each.',
      'Explain how vaccines work to develop long-term active immunity in the human body.',
      'What measures should be taken to prevent the breeding of mosquito vectors in our neighbourhood?'
    ],
    hotsQuestions: [
      {
        question: 'Why are antibiotics completely ineffective against illnesses like influenza and COVID-19, but effective against bacterial pneumonia?',
        reasoning: 'Antibiotics are biochemical agents designed to block specific metabolic pathways unique to bacteria, such as the synthesis of peptidoglycan cell walls (penicillin) or bacterial ribosomes. Viruses lack cellular structure, cytoplasm, and cell walls, and utilize the host cell\'s own machinery to replicate. Because viruses lack the metabolic targets that antibiotics attack, antibiotics have zero efficacy against viral pathogens.',
        ncertConcept: 'Pathogen Biology and Antibiotic Specificity'
      }
    ]
  },
  {
    id: 'c8-nep-sci-4',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 4,
    part: 'Unit 3: Energy and Physical Phenomena',
    title: 'Electricity: Magnetic and Heating Effects',
    summary: 'Electric circuits, Joule\'s heating effect and appliance design, fuse wires and MCBs, Oersted\'s discovery of electromagnetism, solenoids, electromagnets, and electric bells.',
    keyConcepts: [
      'Electric Current and Circuit Continuity: Closed circuit loop allowing charge flow; circuit symbols for cell, battery, key, bulb, and wire',
      'Heating Effect of Current ($H = I^2 R t$): Heat produced when electric current flows through a conductor of high resistance',
      'Heating Elements: Nichrome wire in toasters, geysers, and irons (high resistivity and high melting point, does not oxidize readily)',
      'Safety Devices: Electric fuse with low melting point alloy; Miniature Circuit Breakers (MCBs) utilizing electromagnetic tripping',
      'Hans Christian Oersted\'s Discovery (1820): Electric current flowing through a conductor deflects a nearby magnetic compass needle',
      'Electromagnet: An insulated copper wire coil wound around a soft iron core that behaves as a magnet when current passes through it',
      'Working of an Electric Bell: Gong, hammer, electromagnet, contact screw, and spring-loaded armature'
    ],
    detailedNotes: `### NCERT Class 8 Science (Curiosity): Chapter 4 - Electricity: Magnetic and Heating Effects

1. **Heating Effect of Electric Current**:
   - When electric current passes through a high-resistance wire, electrical energy is converted into thermal energy.
   - The incandescent bulb uses a thin **tungsten** filament heated to white-hot temperatures ($>2500^\\circ\\text{C}$); the bulb is filled with inert argon/nitrogen gas to prevent filament oxidation.
   - **Electric Fuse**: A thin safety wire of low melting point (tin-lead alloy). When excess current flows due to overloading or short-circuiting, the fuse melts and breaks the circuit, saving costly equipment.

2. **Magnetic Effect of Electric Current**:
   - A current-carrying wire produces a magnetic field around itself.
   - The strength of an electromagnet increases with:
     - Increasing the number of turns in the coil.
     - Increasing the electric current magnitude.
     - Using a soft iron core.

3. **Applications of Electromagnets**:
   - Electric bells, telegraphs, relay switches, MRI machines, maglev trains, and cranes for lifting heavy scrap iron.`,
    ncertDefinitions: [
      {
        term: 'Heating Effect of Current',
        definition: 'The phenomenon whereby thermal energy is generated in a conductor due to resistance when an electric current flows through it.',
        context: 'NCERT Curiosity Class 8 Chapter 4'
      },
      {
        term: 'Electromagnet',
        definition: 'A temporary magnet formed by passing electric current through an insulated wire wrapped around a soft iron core, which loses its magnetism when the current is switched off.',
        context: 'NCERT Curiosity Class 8 Chapter 4'
      }
    ],
    sampleQuestions: [
      'Why is a fuse wire made of a material having a low melting point?',
      'How does an electric bell use an electromagnet to produce repeated ringing sounds?',
      'State two methods to increase the magnetic strength of a solenoid.'
    ],
    hotsQuestions: [
      {
        question: 'Why can a steel needle be used to make a permanent magnet using an electric current, while a soft iron core is used for an electromagnet?',
        reasoning: 'Soft iron has high magnetic permeability and very low retentivity; it magnetizes strongly when current flows but instantly loses magnetism when current stops, making it ideal for electromagnets (e.g. electric bell, crane). Steel, once magnetized, retains magnetic orientation due to high retentivity, making it suitable for permanent magnets.',
        ncertConcept: 'Magnetic Retentivity and Material Suitability'
      }
    ]
  },
  {
    id: 'c8-nep-sci-5',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 5,
    part: 'Unit 3: Energy and Physical Phenomena',
    title: 'Exploring Forces',
    summary: 'Concept of force as a push or pull, contact forces (muscular, friction) vs non-contact forces (gravitational, electrostatic, magnetic), resultant forces, and balanced vs unbalanced forces.',
    keyConcepts: [
      'Force Definition: An interaction that changes or tends to change the state of rest, motion, direction, or shape of an object',
      'Magnitude and Direction: Force is a vector quantity measured in Newtons (N); represented by magnitude and arrow direction',
      'Effects of Force: Changing speed, changing direction of motion, starting or stopping motion, and deforming shape',
      'Contact Forces: Muscular force (exerted by muscles) and Frictional force (opposing relative motion between surfaces)',
      'Non-Contact Forces: Gravitational force (universal attraction between masses), Electrostatic force (attraction/repulsion between charges), Magnetic force',
      'Balanced Forces: Net resultant force is zero ($F_{\\text{net}} = 0$); object maintains velocity or stays at rest',
      'Unbalanced Forces: Net force is non-zero ($F_{\\text{net}} \\neq 0$); causes acceleration or deceleration'
    ],
    detailedNotes: `### NCERT Class 8 Science (Curiosity): Chapter 5 - Exploring Forces

1. **Understanding Force**:
   - A force does not exist in isolation; it requires an interaction between at least two objects.
   - When forces act along the same direction on an object, they add up: $F_{\\text{net}} = F_1 + F_2$.
   - When two forces act in opposite directions, the net force is the difference: $F_{\\text{net}} = |F_1 - F_2|$ towards the larger force.

2. **Types of Forces**:
   - **Muscular Force**: Exerted through physical body contact (lifting a school bag, pedaling a bicycle).
   - **Friction**: Always opposes relative motion between contacting surfaces.
   - **Gravitational Force**: Every object in the universe attracts every other object; Earth pulls objects toward its center with gravitational acceleration $g \\approx 9.8\\,\\text{m/s}^2$.
   - **Electrostatic Force**: Like charges repel, unlike charges attract (e.g., charged comb picking up paper pieces).
   - **Magnetic Force**: Poles attract (unlike) or repel (like) without physical contact.`,
    ncertDefinitions: [
      {
        term: 'Force',
        definition: 'A push or pull upon an object resulting from its interaction with another object, capable of altering its velocity or shape.',
        context: 'NCERT Curiosity Class 8 Chapter 5'
      },
      {
        term: 'Non-Contact Force',
        definition: 'A force that can act on an object from a distance without any physical contact between the interacting bodies.',
        context: 'NCERT Curiosity Class 8 Chapter 5'
      }
    ],
    sampleQuestions: [
      'Give two examples each of situations where force changes the shape of an object and the direction of motion of an object.',
      'Differentiate between contact and non-contact forces with two examples of each.',
      'Two boys pull a cart in opposite directions with forces of 40 N and 25 N. Calculate the net force and the direction of movement.'
    ],
    hotsQuestions: [
      {
        question: 'When a coin is dropped from a flying aeroplane, does it fall straight down or along a curved trajectory? Explain in terms of forces.',
        reasoning: 'To an observer on the ground, the coin moves in a curved parabolic trajectory. This is because the coin possesses horizontal velocity imparted by the aeroplane (inertia of motion), while simultaneously being subjected to an unbalanced vertical downward gravitational force from the Earth. The combination of horizontal inertial motion and vertical gravitational acceleration produces a curved path.',
        ncertConcept: 'Combination of Inertia and Gravitational Force'
      }
    ]
  },
  {
    id: 'c8-nep-sci-6',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 6,
    part: 'Unit 3: Energy and Physical Phenomena',
    title: 'Pressure, Winds, Storms, and Cyclones',
    summary: 'Pressure as force per unit area, liquid and atmospheric pressure, barometers, Bernoulli principle basics (high wind speed creates low pressure), convection currents, thunderstorms, and cyclones.',
    keyConcepts: [
      'Pressure Formula: $P = \\frac{\\text{Force}}{\\text{Area}} = \\frac{F}{A}$; measured in Pascals ($1\\,\\text{Pa} = 1\\,\\text{N/m}^2$)',
      'Inverse Relation with Area: Smaller contact area produces larger pressure (sharp knife cuts easily; camel\'s broad feet do not sink in desert sand)',
      'Liquid Pressure: Exerted equally in all directions at a given depth; increases linearly with depth ($P = h \\rho g$)',
      'Atmospheric Pressure: The weight of air column per unit surface area; maximum at sea level and decreases with altitude',
      'Wind Generation: Uneven solar heating of Earth creates temperature differences, generating convection currents from high-pressure to low-pressure zones',
      'High Wind Speed Causes Low Pressure: Bernoulli principle demonstration (blowing over a paper strip lifts it)',
      'Structure of a Cyclone: Calm central "Eye", eye wall with ferocious rotational winds, and spiral rainbands driven by warm ocean waters'
    ],
    detailedNotes: `### NCERT Class 8 Science (Curiosity): Chapter 6 - Pressure, Winds, Storms, and Cyclones

1. **Pressure Principles**:
   - $P = \\frac{F}{A}$. For a constant force, decreasing contact area drastically magnifies pressure.
   - Nails and needles have sharp pointed ends so that even moderate muscular force generates immense pressure to penetrate walls or fabric.
   - Dam walls are constructed significantly thicker at the bottom because hydrostatic pressure increases with water depth.

2. **Atmospheric Pressure**:
   - A Magdeburg hemispheres experiment demonstrated the tremendous power of atmospheric pressure holding evacuated hollow halves together.
   - Suction cups stick to smooth glass because pressing out air creates a partial vacuum inside, allowing outer atmospheric pressure to press them firmly.

3. **Wind, Convection & Storms**:
   - Warm air expands, becomes less dense, and ascends. Cooler, denser air from surrounding high-pressure areas rushes in to fill the void, creating **wind**.
   - **Thunderstorm**: Formed in hot, humid tropical areas where rising updrafts carry water droplets that freeze and collide with descending downdrafts, producing electrostatic lightning and thunder.
   - **Cyclone**: A low-pressure center surrounded by high-speed swirling winds driven by latent heat of condensation from warm ocean waters ($>26.5^\\circ\\text{C}$).`,
    ncertDefinitions: [
      {
        term: 'Pressure',
        definition: 'The perpendicular force acting on a unit surface area of an object (P = F / A).',
        context: 'NCERT Curiosity Class 8 Chapter 6'
      },
      {
        term: 'Cyclone',
        definition: 'A massive rotating weather system characterized by a calm low-pressure central eye surrounded by violent spiraling winds and torrential rain.',
        context: 'NCERT Curiosity Class 8 Chapter 6'
      }
    ],
    sampleQuestions: [
      'Why do heavy school bags have broad straps instead of thin strings?',
      'Describe an experiment to show that air pressure decreases as air speed increases.',
      'Explain why the eye of a cyclone is relatively calm and cloudless.'
    ],
    hotsQuestions: [
      {
        question: 'Why do high-speed winds during a severe storm often blow off the tin roofs of houses without blowing down the concrete walls?',
        reasoning: 'When fierce winds blow at high speed over the roof of a house, it creates a region of very low atmospheric pressure above the roof according to the principle that high air velocity reduces pressure. Meanwhile, the air trapped inside the house remains relatively still and exerts normal high atmospheric pressure. This pressure difference creates a massive net upward lifting force that rips off the lightweight roof.',
        ncertConcept: 'Pressure Difference Caused by Wind Velocity'
      }
    ]
  },
  {
    id: 'c8-nep-sci-7',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 7,
    part: 'Unit 4: Matter and Its Transformations',
    title: 'Particulate Nature of Matter',
    summary: 'Evidence for the particle nature of matter, Brownian motion, states of matter (solid, liquid, gas), intermolecular forces and spaces, kinetic theory, and phase changes (melting, boiling, sublimation).',
    keyConcepts: [
      'Particulate Nature: Matter is composed of minute particles (atoms and molecules) that cannot be seen with ordinary optical microscopes',
      'Characteristics of Particles: They have intermolecular spaces, are in continuous random motion, and exert attractive forces on one another',
      'Diffusion: Spontaneous intermingling of particles of two different substances; rate of diffusion increases with temperature (hot food aroma travels faster)',
      'Brownian Motion: Continuous zigzag random motion of particles suspended in a fluid caused by collisions with fluid molecules',
      'Solid, Liquid, and Gas Comparison: Kinetic energy, intermolecular spacing, compressibility, fluidity, and rigidity',
      'Phase Transitions: Melting (fusion), Vaporization, Condensation, Solidification, and Sublimation (camphor, ammonium chloride)'
    ],
    detailedNotes: `### NCERT Class 8 Science (Curiosity): Chapter 7 - Particulate Nature of Matter

1. **Experimental Proofs of Particulate Nature**:
   - Dissolving potassium permanganate crystals in water: A single tiny crystal tints hundreds of litres of water, proving it contains millions of particles.
   - Adding salt to water does not increase water volume initially because salt particles occupy the vacant **intermolecular spaces** between water molecules.

2. **Kinetic Theory of Matter**:
   - Particles possess kinetic energy that is directly proportional to absolute temperature.
   - In solids, particles vibrate about fixed lattice positions.
   - In liquids, particles slide past one another with moderate kinetic energy and moderate spacing.
   - In gases, particles move freely at high speeds with negligible attraction and large intermolecular spaces, making gases highly compressible.`,
    ncertDefinitions: [
      {
        term: 'Diffusion',
        definition: 'The spontaneous intermixing of particles of two or more different substances on their own, driven by continuous random kinetic motion.',
        context: 'NCERT Curiosity Class 8 Chapter 7'
      },
      {
        term: 'Sublimation',
        definition: 'The direct phase transition of a substance from solid to gaseous state without passing through the intermediate liquid state upon heating.',
        context: 'NCERT Curiosity Class 8 Chapter 7'
      }
    ],
    sampleQuestions: [
      'Why does the fragrance of an incense stick lit in one corner of a room spread quickly to the entire room?',
      'Compare solids, liquids, and gases on the basis of intermolecular space, compressibility, and rigidity.',
      'Explain what happens to the kinetic energy of particles during the melting of ice.'
    ],
    hotsQuestions: [
      {
        question: 'Why does ice at 0°C feel significantly colder to the touch and absorb more heat than water at 0°C?',
        reasoning: 'Both ice and water at 0°C are at the same temperature, but water contains additional latent heat of fusion (approx. 334 kJ/kg). When ice at 0°C contacts the skin, it must first absorb this latent heat of fusion from the body to melt into water at 0°C before warming further. Consequently, ice extracts far more heat energy from the skin than water at 0°C does, producing a much colder sensation.',
        ncertConcept: 'Latent Heat of Fusion and Particle Energetics'
      }
    ]
  },
  {
    id: 'c8-nep-sci-8',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 8,
    part: 'Unit 4: Matter and Its Transformations',
    title: 'Nature of Matter: Elements, Compounds, and Mixtures',
    summary: 'Classification of matter into pure substances and mixtures, elements (metals, non-metals, metalloids), chemical compounds with fixed mass proportions, homogeneous vs heterogeneous mixtures, and separation techniques.',
    keyConcepts: [
      'Pure Substances vs Mixtures: Pure substances have definite chemical composition and sharp melting/boiling points; mixtures have variable composition',
      'Elements: Simplest chemical substances that cannot be broken down into simpler substances by chemical means; symbols of elements',
      'Metals, Non-metals, and Metalloids: Malleability, ductility, electrical and thermal conductivity, sonority, and lustre',
      'Compounds: Substances formed by chemical combination of two or more elements in a fixed ratio by mass (e.g., Water $H_2O$ has $H:O = 1:8$ by mass)',
      'Mixtures: Physical combination of substances without chemical bonding; homogeneous (uniform composition, e.g. brass, air) vs heterogeneous (e.g. sand in water, oil-water)',
      'Separation Techniques: Filtration, Evaporation, Crystallization, Magnetic separation, Centrifugation, Chromatography'
    ],
    detailedNotes: `### NCERT Class 8 Science (Curiosity): Chapter 8 - Nature of Matter

1. **Elements & Periodic Families**:
   - There are 118 known elements; 94 occur naturally.
   - **Metals**: Iron, Copper, Aluminium (lustrous, malleable, ductile, good conductors).
   - **Non-metals**: Oxygen, Nitrogen, Carbon, Sulphur (brittle, poor conductors, non-sonorous).
   - **Metalloids**: Silicon, Germanium, Arsenic (intermediate properties).

2. **Compounds vs Mixtures**:
   - In a compound (like Iron Sulphide, $FeS$), the constituent elements lose their original properties (iron no longer attracts a magnet, sulphur no longer dissolves in $CS_2$).
   - In a mixture of iron filings and sulphur powder, each component retains its individual chemical properties and can be separated using a magnet.

3. **Law of Constant Proportions**:
   - In a chemical substance, the elements are always present in definite proportions by mass regardless of the source.`,
    ncertDefinitions: [
      {
        term: 'Element',
        definition: 'A pure chemical substance consisting of only one type of atom that cannot be broken down into simpler substances by ordinary chemical reactions.',
        context: 'NCERT Curiosity Class 8 Chapter 8'
      },
      {
        term: 'Compound',
        definition: 'A pure substance formed when two or more chemical elements are chemically bonded together in a fixed proportion by mass.',
        context: 'NCERT Curiosity Class 8 Chapter 8'
      }
    ],
    sampleQuestions: [
      'Tabulate four key differences between a compound and a mixture.',
      'Why is air considered a mixture while water is classified as a compound?',
      'How would you separate a mixture containing iron filings, ammonium chloride, and sand?'
    ],
    hotsQuestions: [
      {
        question: 'Hydrogen is a highly combustible gas and oxygen supports combustion. Yet, their compound, water ($H_2O$), is used to extinguish fires. Explain this paradox.',
        reasoning: 'A chemical compound does not exhibit the individual properties of its constituent elements. When hydrogen and oxygen react chemically, they form polar covalent bonds with entirely new physical and chemical properties. Water molecules form strong hydrogen bonds, possess high specific heat capacity, and effectively cool combustible materials while smothering oxygen supply, acting as a fire extinguisher despite its components.',
        ncertConcept: 'Distinct Chemical Identity of Compounds'
      }
    ]
  },
  {
    id: 'c8-nep-sci-9',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 9,
    part: 'Unit 4: Matter and Its Transformations',
    title: 'The Amazing World of Solutes, Solvents, and Solutions',
    summary: 'Components of a solution, saturated and unsaturated solutions, solubility and temperature dependence, colloidal suspensions, Tyndall effect, and true solutions vs suspensions.',
    keyConcepts: [
      'Solution Anatomy: Solute (substance dissolved in smaller quantity) + Solvent (medium dissolving the solute in larger quantity)',
      'Types of Solutions: Solid in liquid (salt water), gas in liquid (aerated soda), liquid in liquid (vinegar), solid in solid (brass alloy)',
      'Saturated vs Unsaturated: Saturated solution cannot dissolve any more solute at a given temperature; unsaturated can dissolve more',
      'Solubility Curve: Maximum mass of solute that dissolves in 100 g of solvent at a specific temperature; increases with temperature for most solids',
      'Colloids and Suspensions: True solution ($<1\\,\\text{nm}$ particle size, transparent, no settling) vs Colloid ($1\\text{--}1000\\,\\text{nm}$, Tyndall effect) vs Suspension ($>1000\\,\\text{nm}$, settles on standing)',
      'Tyndall Effect: Scattering of a light beam by colloidal particles, rendering the light path visible (sunlight through forest canopy or milk glass)'
    ],
    detailedNotes: `### NCERT Class 8 Science (Curiosity): Chapter 9 - Solutes, Solvents, and Solutions

1. **Characteristics of True Solutions**:
   - Homogeneous mixture at the molecular scale.
   - Particles pass through filter paper without residue.
   - Solute particles do not settle when left undisturbed.

2. **Solubility & Supersaturation**:
   - If a saturated solution prepared at high temperature is allowed to cool slowly, excess solute crystallizes out.
   - **Concentration of Solution**:
     $$\\text{Mass \\% of solute} = \\frac{\\text{Mass of solute}}{\\text{Mass of solution}} \\times 100$$

3. **Colloids and Tyndall Effect**:
   - Milk, fog, and smoke are colloids. Because colloidal particles are comparable in size to the wavelength of light, they scatter incident light rays.`,
    ncertDefinitions: [
      {
        term: 'Solubility',
        definition: 'The maximum amount of a solute in grams that can dissolve in 100 grams of a given solvent at a specified temperature to form a saturated solution.',
        context: 'NCERT Curiosity Class 8 Chapter 9'
      },
      {
        term: 'Tyndall Effect',
        definition: 'The scattering of a visible light beam by colloidal or fine suspended particles, making the path of light illuminated and visible.',
        context: 'NCERT Curiosity Class 8 Chapter 9'
      }
    ],
    sampleQuestions: [
      'What happens when a saturated sugar solution prepared at 60°C is cooled down to 20°C?',
      'How will you differentiate between a true solution, a colloidal solution, and a suspension using a torch beam?',
      'Calculate the concentration of a solution prepared by dissolving 40 g of salt in 360 g of water.'
    ],
    hotsQuestions: [
      {
        question: 'Why does an open bottle of cold carbonated soda release fewer gas bubbles than a warm bottle opened at room temperature?',
        reasoning: 'Unlike solid solutes whose solubility typically increases with temperature, the solubility of gases in liquids is inversely proportional to temperature. At lower temperatures, dissolved gas molecules have lower kinetic energy and remain securely solvated by water molecules. At higher temperatures, dissolved gas molecules gain kinetic energy, overcome intermolecular forces, and rapidly escape into the gas phase as bubbles.',
        ncertConcept: 'Gas Solubility Dependence on Temperature'
      }
    ]
  },
  {
    id: 'c8-nep-sci-10',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 10,
    part: 'Unit 3: Energy and Physical Phenomena',
    title: 'Light: Mirrors and Lenses',
    summary: 'Laws of reflection, plane mirrors, spherical mirrors (concave and convex), real vs virtual images, refraction of light, convex and concave lenses, optical instruments, and dispersion into the spectrum.',
    keyConcepts: [
      'Laws of Reflection: Angle of incidence equals angle of reflection ($\\angle i = \\angle r$); incident ray, reflected ray, and normal lie in the same plane',
      'Plane Mirror Images: Virtual, erect, laterally inverted, same size as object, and image distance equals object distance ($u = v$)',
      'Spherical Mirrors: Concave (converging, forms real/inverted or virtual/magnified images, used by dentists) vs Convex (diverging, always virtual, erect, diminished, used as rear-view mirrors)',
      'Refraction: Bending of light when traveling obliquely from one optical medium to another due to change in speed of light',
      'Spherical Lenses: Convex lens (converging, thicker at center) vs Concave lens (diverging, thinner at center)',
      'Dispersion: Splitting of white light into seven spectral colours (VIBGYOR) through a glass prism, demonstrated by Isaac Newton'
    ],
    detailedNotes: `### NCERT Class 8 Science (Curiosity): Chapter 10 - Light: Mirrors and Lenses

1. **Reflection & Mirror Types**:
   - **Concave Mirror**: Focuses parallel rays to a principal focus $F$. Used in vehicle headlights and solar furnaces to concentrate heat.
   - **Convex Mirror**: Offers a wide field of view because it diverges rays and always forms an erect, diminished image.

2. **Lenses**:
   - **Convex Lens**: Can focus sunlight onto a paper point to ignite it. Used in magnifying glasses, microscopes, and cameras.
   - **Concave Lens**: Always produces virtual, erect, and diminished images. Used to correct myopia (nearsightedness).

3. **Dispersion of Light**:
   - White light is a combination of seven wavelengths. Red light bends the least; violet light bends the most because it travels slower in glass.`,
    ncertDefinitions: [
      {
        term: 'Refraction of Light',
        definition: 'The change in the direction and speed of a ray of light as it passes obliquely from one transparent optical medium to another of different optical density.',
        context: 'NCERT Curiosity Class 8 Chapter 10'
      },
      {
        term: 'Dispersion',
        definition: 'The splitting of composite white light into its seven constituent spectral colours (VIBGYOR) when passed through a transparent prism.',
        context: 'NCERT Curiosity Class 8 Chapter 10'
      }
    ],
    sampleQuestions: [
      'Why are convex mirrors preferred over plane mirrors as side rear-view mirrors in automobiles?',
      'Distinguish between a real image and a virtual image with ray diagram characteristics.',
      'Explain how a rainbow is formed in nature using the concepts of refraction and dispersion.'
    ],
    hotsQuestions: [
      {
        question: 'Why does a swimming pool appear shallower than its actual depth when viewed from above?',
        reasoning: 'This optical illusion is caused by the refraction of light. Light rays originating from the bottom of the pool travel through water and enter the less dense medium of air. As they enter air, they speed up and bend away from the normal. When these refracted rays reach the viewer\'s eyes, the brain traces them back along straight lines, perceiving a virtual image of the pool floor higher than its true physical location.',
        ncertConcept: 'Apparent Depth Caused by Optical Refraction'
      }
    ]
  },
  {
    id: 'c8-nep-sci-11',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 11,
    part: 'Unit 5: Earth, Space, and Universe',
    title: 'Keeping Time with the Skies',
    summary: 'Celestial cycles, Earth\'s rotation and revolution, phases of the moon, sundials and ancient Indian astronomy (Aryabhata, Jantar Mantar), solar and lunar eclipses, constellations, and the solar system.',
    keyConcepts: [
      'Earth\'s Movements: Rotation on its tilted axis ($23.5^\\circ$) causing day and night (24 hours); Revolution around the Sun causing seasonal variations (365.25 days)',
      'Phases of the Moon: 29.5-day synodic month; New Moon (Amavasya) to Full Moon (Purnima) caused by changing geometry between Sun, Earth, and Moon',
      'Eclipses: Solar eclipse (Moon casts shadow on Earth during New Moon) vs Lunar eclipse (Earth casts shadow on Moon during Full Moon)',
      'Ancient Astronomical Timekeeping: Sundials (Samrat Yantra at Jantar Mantar), water clocks (Ghati Yantra), nakshatras, and solar calendars',
      'Constellations: Recognizable star patterns (Ursa Major/Saptarshi, Orion the Hunter, Cassiopeia) and locating the Pole Star (Polaris)',
      'Planetary System: Terrestrial rocky planets vs Jovian gas giants; asteroids, meteoroids, and comets'
    ],
    detailedNotes: `### NCERT Class 8 Science (Curiosity): Chapter 11 - Keeping Time with the Skies

1. **Celestial Mechanics and Time**:
   - The rhythm of human civilisation—hours, days, months, and years—is grounded in orbital geometry.
   - **Pole Star (Dhruv Tara)**: Positioned directly above Earth\'s northern rotational axis, remaining stationary in the night sky and serving as a navigational beacon.

2. **The Phases of the Moon**:
   - The Moon does not emit light; it reflects sunlight. As the Moon orbits Earth, the proportion of its illuminated hemisphere visible from Earth changes continuously.

3. **India\'s Astronomical Heritage**:
   - **Aryabhata (476 CE)**: Discovered that Earth is spherical, rotates on its own axis, and that eclipses are caused by planetary shadows rather than mythical demons.
   - **Maharaja Sawai Jai Singh II**: Constructed architectural observatories (Jantar Mantar) in Jaipur, Delhi, and Ujjain with massive sundials accurate to two seconds.`,
    ncertDefinitions: [
      {
        term: 'Constellation',
        definition: 'A recognizable pattern or group of celestial stars forming an imaginary outline, named after mythological figures, animals, or objects.',
        context: 'NCERT Curiosity Class 8 Chapter 11'
      },
      {
        term: 'Solar Eclipse',
        definition: 'An astronomical phenomenon occurring when the Moon passes directly between the Sun and Earth, casting its shadow upon the Earth during a new moon.',
        context: 'NCERT Curiosity Class 8 Chapter 11'
      }
    ],
    sampleQuestions: [
      'How does the Saptarshi (Ursa Major) constellation help in locating the Pole Star?',
      'Why do we not experience a solar and lunar eclipse during every single month?',
      'Explain the scientific principle behind a sundial for measuring daytime hours.'
    ],
    hotsQuestions: [
      {
        question: 'Why does the Moon always present the exact same face towards Earth, concealing its far side from terrestrial observers?',
        reasoning: 'The Moon is in tidal locking (synchronous rotation) with Earth. The gravitational tidal forces exerted by Earth over billions of years slowed the Moon\'s rotation until its orbital period around Earth (27.3 days) became identical to its axial rotation period (27.3 days). Because it rotates on its axis at the exact same rate it orbits Earth, the same hemisphere perpetually faces Earth.',
        ncertConcept: 'Tidal Locking and Synchronous Planetary Rotation'
      }
    ]
  },
  {
    id: 'c8-nep-sci-12',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 12,
    part: 'Unit 5: Earth, Space, and Universe',
    title: 'How Nature Works in Harmony',
    summary: 'Ecosystem dynamics, biotic and abiotic interactions, food chains and trophic webs, ecological balance, carbon and water cycles, human interventions, biodiversity conservation, and sustainable co-existence.',
    keyConcepts: [
      'Ecosystem Components: Biotic factors (producers, consumers, decomposers) interacting continuously with abiotic factors (air, water, sunlight, soil, temperature)',
      'Energy Flow: Unidirectional flow of solar energy through trophic levels; 10% energy transfer rule',
      'Decomposers: Fungi and bacteria recycling organic nutrients back into the soil, closing ecological loops',
      'Biogeochemical Cycles: Water cycle (evaporation, condensation, precipitation), Carbon-Oxygen cycle, and Nitrogen cycle maintaining atmospheric balance',
      'Biodiversity & Ecological Niches: Every species has a specialized role; loss of a single keystone species disrupts the entire food web',
      'Anthropogenic Impact: Deforestation, biomagnification of toxic pesticides (DDT), greenhouse effect, global warming, and conservation strategies'
    ],
    detailedNotes: `### NCERT Class 8 Science (Curiosity): Chapter 12 - How Nature Works in Harmony

1. **The Web of Life**:
   - Nature functions as an interconnected self-regulating super-organism.
   - Producers (green plants) capture radiant solar energy via photosynthesis.
   - Herbivores consume producers, carnivores consume herbivores, and apex predators balance populations.

2. **Nutrient Recycling & Decomposition**:
   - Without decomposers, life on Earth would cease as essential mineral elements ($C, N, P$) would remain locked permanently in dead organic matter.

3. **Restoring Ecological Balance**:
   - Sacred groves in India preserve rare endemic species through traditional community stewardship.
   - Project Tiger, biosphere reserves, and national parks provide inviolate habitats to safeguard biodiversity against extinction.`,
    ncertDefinitions: [
      {
        term: 'Ecosystem',
        definition: 'A self-sustaining biological community of interacting living organisms (biotic) together with the non-living physical environment (abiotic) functioning as a unit.',
        context: 'NCERT Curiosity Class 8 Chapter 12'
      },
      {
        term: 'Biomagnification',
        definition: 'The progressive accumulation and increasing concentration of toxic, non-biodegradable chemicals (such as pesticides or heavy metals) at successively higher trophic levels in a food chain.',
        context: 'NCERT Curiosity Class 8 Chapter 12'
      }
    ],
    sampleQuestions: [
      'Describe the flow of energy through a typical forest food chain starting from the Sun.',
      'Why are decomposers indispensable for sustaining life on Earth?',
      'What is biomagnification, and how does it harm top carnivores and humans?'
    ],
    hotsQuestions: [
      {
        question: 'What ecological consequences would unfold if top predators (like tigers and wolves) were completely eradicated from a forest ecosystem?',
        reasoning: 'Eradicating apex predators triggers a trophic cascade. Without predatory checks, herbivore populations (such as deer and wild boar) explode exponentially. Overgrazing destroys understory saplings, forest ground cover, and soil-holding roots, leading to massive soil erosion, loss of floral biodiversity, drying up of natural watersheds, and eventual collapse of the entire forest ecosystem.',
        ncertConcept: 'Trophic Cascades and Keystone Predator Roles'
      }
    ]
  }
];
