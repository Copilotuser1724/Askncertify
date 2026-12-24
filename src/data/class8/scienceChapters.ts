import { NCERTChapter } from '../../types';

// =========================================================================
// NCERT CLASS 8 SCIENCE - LATEST CURRICULUM (2025-26 & 2026-27)
// Official 13 Chapters following the NCERT Rationalised Syllabus
// =========================================================================

export const CLASS_8_SCIENCE_CHAPTERS: NCERTChapter[] = [
  {
    id: 'c8-sci-1',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 1,
    title: 'Crop Production and Management',
    summary: 'Agricultural practices, Kharif and Rabi crop seasons, soil preparation, sowing methods, manures vs fertilizers, modern irrigation techniques, harvesting, and safe food storage.',
    keyConcepts: [
      'Crop classification: Kharif (monsoon crops, June–Sept: paddy, maize, soyabean) and Rabi (winter crops, Oct–March: wheat, gram, mustard)',
      'Basic Agricultural Practices: Preparation of soil, Sowing, Adding manure and fertilisers, Irrigation, Protecting from weeds, Harvesting, Storage',
      'Preparation of soil: Ploughing/tilling loosens soil for root aeration, moisture retention, and earthworm growth',
      'Sowing & Seed Selection: Traditional funnel tool vs modern Seed Drill (ensures uniform depth and bird protection)',
      'Manure vs Fertilisers: Organic manure adds humus and improves soil texture; chemical fertilisers (NPK, Urea) are nutrient-rich but harm soil texture in excess',
      'Modern Irrigation Systems: Drip irrigation (drop by drop near roots, zero water wastage in arid areas) and Sprinkler system (ideal for uneven sandy land)',
      'Weeding: Removing unwanted plants using weedicides (2,4-D) or manual khurpa to prevent nutrient competition',
      'Harvesting, Threshing, and Winnowing: Combines and Harvesters',
      'Food Storage: Granaries, silos, and cold storage with neem leaf treatment to guard against moisture, rodents, and fungi'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Crop Production and Management

1. **Crop Classification in India**:
   - **Kharif Crops**: Sown in the rainy season (June to September). Require abundant water and warm climate.
     - *Examples*: Paddy, maize, soyabean, groundnut, and cotton.
   - **Rabi Crops**: Grown in the winter season (October to March).
     - *Examples*: Wheat, gram, pea, mustard, and linseed.

2. **Sequential Steps of Agricultural Practices**:
   - **Soil Preparation**: Tilling or ploughing turns the soil and loosens it, allowing deep root penetration and aeration. It helps in the proliferation of earthworms and beneficial microbes that produce humus.
   - **Sowing**: Healthy and viable seeds are selected by floating in water (damaged hollow seeds float; healthy heavy seeds sink). Sowing using a **seed drill** distributes seeds at uniform distance and depth, covering them with soil to prevent bird damage.
   - **Adding Manure and Fertilisers**:
     - *Manure*: Organic substance obtained from the decomposition of plant or animal wastes. Enhances water holding capacity, aerates soil, and increases friendly microbes.
     - *Fertilisers*: Commercially synthesized chemical salts rich in specific inorganic plant nutrients ($N, P, K$, Urea, Ammonium sulphate). Excessive use causes soil acidity/alkalinity and water eutrophication.
   - **Crop Rotation**: Growing different crops alternately (e.g., legumes after cereals) to naturally replenish nitrogen via symbiotic *Rhizobium* bacteria in root nodules.

3. **Irrigation Methods**:
   - **Traditional Methods**: Moat (pulley system), Chain pump, Dhekli, and Rahat (lever system). High labour, low efficiency.
   - **Modern Water-Saving Methods**:
     - *Sprinkler System*: Perpendicular pipes with rotating nozzles spray water like rain; highly effective for uneven lawns and sandy soils.
     - *Drip Irrigation*: Water falls drop by drop directly near root zones. Prevents evaporation and runoff; best for fruit orchards, gardens, and water-scarce regions.

4. **Crop Protection & Safe Storage**:
   - **Weeding**: Undesirable plants (*weeds* like *Amaranthus* and *Chenopodium*) compete for light, space, and nutrients. Controlled with weedicides like $2,4\\text{-D}$.
   - **Harvesting & Storage**: Harvested grains contain moisture ($>14\\%$). Must be sundried before storage in jute bags, metallic bins, or large-scale **silos and granaries** with chemical repellents.`,
    ncertDefinitions: [
      {
        term: 'Crop',
        definition: 'When plants of the same kind are cultivated at one place on a large scale, it is called a crop.',
        context: 'NCERT Science Class 8 Chapter 1, Section 1.1'
      },
      {
        term: 'Drip System',
        definition: 'A modern method of irrigation in which water falls drop by drop directly near the roots of plants, completely preventing water wastage.',
        context: 'NCERT Science Class 8 Chapter 1, Section 1.5'
      }
    ],
    sampleQuestions: [
      'State two major differences between Kharif and Rabi crops with two textbook examples of each.',
      'Explain how drip irrigation conserves water in arid and drought-prone regions.',
      'Distinguish between manure and chemical fertilisers on the basis of origin, humus content, and environmental impact.'
    ],
    hotsQuestions: [
      {
        question: 'Why does continuous plantation of identical crops in a field make the soil infertile, and how does crop rotation solve this problem?',
        reasoning: 'Continuous cultivation of identical crops leads to progressive depletion of the specific mineral nutrients required by that crop. For instance, cereal crops consume vast quantities of soil nitrogen. Practicing crop rotation by planting leguminous plants (such as peas or beans) in the alternate season replenishes soil nitrogen naturally because symbiotic Rhizobium bacteria present in their root nodules fix atmospheric nitrogen directly into water-soluble nitrates.',
        ncertConcept: 'Soil Nutrient Depletion and Symbiotic Nitrogen Fixation'
      }
    ]
  },
  {
    id: 'c8-sci-2',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 2,
    title: 'Microorganisms: Friend and Foe',
    summary: 'Major microbial groups, beneficial uses in food, industry, medicine and agriculture, pathogens and disease transmission, food preservation, and the nitrogen cycle.',
    keyConcepts: [
      'Four major groups of microorganisms: Bacteria, Fungi, Protozoa, and Algae; Viruses as borderline acellular entities requiring a living host cell',
      'Commercial & Domestic uses: Lactobacillus in curd formation, Yeast in bread/alcohol fermentation, Antibiotics (Penicillin discovered by Alexander Fleming, 1929)',
      'Vaccines: Dead or weakened microbes introduce antibodies; Edward Jenner discovered the Smallpox vaccine in 1798',
      'Agricultural role: Rhizobium and blue-green algae (Cyanobacteria) fix atmospheric nitrogen into nitrates',
      'Harmful Microorganisms: Pathogens cause communicable diseases spread through air, water, food, or vectors (Female Anopheles mosquito for Malaria, Aedes for Dengue)',
      'Plant diseases: Citrus canker (Bacteria), Rust of wheat (Fungi), Yellow vein mosaic of bhindi (Virus)',
      'Food Preservation: Chemical methods (Sodium benzoate, Sodium metabisulphite), common salt, sugar, oil, vinegar, heat and cold treatments (Pasteurisation at 70°C for 15–30s)',
      'Nitrogen Cycle: Atmospheric N₂ (78%) → Biological/Lightning fixation → Soil nitrates → Plants → Animals → Decomposers & Denitrifying bacteria → Atmospheric N₂'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Microorganisms: Friend and Foe

1. **Classification of Microorganisms**:
   - **Bacteria**: Single-celled prokaryotes (e.g., *Bacillus anthracis*, *Lactobacillus*, *Rhizobium*).
   - **Fungi**: Non-green multicellular/unicellular saprophytic organisms (e.g., Bread mould *Rhizopus*, *Penicillium*, *Aspergillus*, Yeast).
   - **Protozoa**: Single-celled eukaryotic organisms (e.g., *Amoeba*, *Paramecium*, *Plasmodium*).
   - **Algae**: Photosynthetic organisms found in moist environments (e.g., *Chlamydomonas*, *Spirogyra*).
   - **Viruses**: Sub-microscopic agents reproducing only within living host cells (bacterium, plant, or animal).

2. **Useful Microorganisms**:
   - **Fermentation**: Conversion of sugar into alcohol by yeast under anaerobic conditions (discovered by Louis Pasteur in 1857).
   - **Antibiotics**: Medicines produced by microorganisms to kill or halt pathogen growth (e.g., Streptomycin, Tetracycline, Erythromycin).
   - **Vaccination**: Introducing weakened or attenuated pathogens into the human body to induce antibody memory against future infections.

3. **Food Preservation Techniques**:
   - **Pasteurisation**: Milk is heated to approximately $70^\\circ\\text{C}$ for $15$ to $30$ seconds and suddenly chilled and stored, destroying spoilage microbes without altering flavour.
   - **Chemical Preservatives**: Sodium benzoate and sodium metabisulphite inhibit microbial growth in jams and squashes.
   - **Osmotic Dehydration**: Sugar reduces moisture content, inhibiting bacterial proliferation. Salt dehydrates bacterial cells via osmosis.`,
    ncertDefinitions: [
      {
        term: 'Fermentation',
        definition: 'The process of conversion of sugar into alcohol by the biological action of yeast in the absence of oxygen.',
        context: 'NCERT Science Class 8 Chapter 2, Section 2.2'
      },
      {
        term: 'Pasteurisation',
        definition: 'A process of heating milk to about 70°C for 15 to 30 seconds and then suddenly chilling and storing it to prevent microbial growth.',
        context: 'NCERT Science Class 8 Chapter 2, Section 2.5'
      }
    ],
    sampleQuestions: [
      'Name the four major groups of microorganisms with one representative organism for each.',
      'How does Louis Pasteur\'s pasteurisation technique prevent milk spoilage?',
      'Draw and explain the stages of the atmospheric Nitrogen Cycle.'
    ],
    hotsQuestions: [
      {
        question: 'Why are antibiotics completely ineffective against viral diseases like influenza or COVID-19, but highly effective against bacterial throat infections?',
        reasoning: 'Antibiotics specifically target biochemical pathways unique to bacteria, such as the synthesis of bacterial peptidoglycan cell walls or bacterial ribosome translation mechanisms. Viruses do not possess their own cell walls, cytoplasm, or independent metabolic machinery; instead, they hijack the host cell\'s biochemical apparatus to replicate. Therefore, antibacterial drugs cannot selectively disrupt viral replication without damaging human host cells.',
        ncertConcept: 'Cellular Specificity of Antibiotics vs Viral Replication'
      }
    ]
  },
  {
    id: 'c8-sci-3',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 3,
    title: 'Coal and Petroleum',
    summary: 'Exhaustible vs inexhaustible natural resources, fossil fuel formation, carbonisation, destructive distillation of coal, petroleum refining, and petrochemicals.',
    keyConcepts: [
      'Classification of Natural Resources: Inexhaustible (sunlight, air) vs Exhaustible (coal, petroleum, natural gas, minerals, forests)',
      'Fossil Fuels: Formed from the dead remains of living organisms buried millions of years ago under intense pressure and heat',
      'Coal & Carbonisation: Slow conversion of dead vegetation into coal under high temperature and high pressure',
      'Products of Destructive Distillation of Coal: Coke (almost pure carbon), Coal Tar (thick black liquid yielding dyes, drugs, perfumes), Coal Gas (fuel)',
      'Petroleum Formation & Fractional Distillation: Formed from microscopic marine organisms buried in sea beds; refined into petroleum gas (LPG), petrol, kerosene, diesel, lubricating oil, and paraffin wax',
      'Natural Gas & Compressed Natural Gas (CNG): Clean, non-polluting fuel stored under high pressure; transported easily through pipelines (e.g. Vadodara, Delhi network)',
      'Petrochemicals: Useful industrial compounds derived from petroleum and natural gas; used in detergents, fibres (nylon, polyester), and plastics'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Coal and Petroleum

1. **Formation of Coal (Carbonisation)**:
   - About 300 million years ago, Earth had dense forests in low-lying wetland areas. Flooding and seismic events buried these forests under soil.
   - Under tremendous pressure and temperature, the buried vegetation slowly transformed into coal.
   - Since coal contains mainly carbon, the slow chemical conversion of dead vegetation into coal is termed **carbonisation**.

2. **Destructive Distillation of Coal**:
   - Heating coal in the absence of air produces:
     - **Coke**: Tough, porous, black substance; almost pure form of carbon. Used in steel manufacturing and metal extraction.
     - **Coal Tar**: Mixture of about 200 substances; raw material for synthetic dyes, drugs, explosives, perfumes, plastics, and naphthalene balls.
     - **Coal Gas**: Combustible byproduct used as an industrial heating source.

3. **Petroleum Refining**:
   - Petroleum is a dark, oily liquid with an unpleasant odour. It is a mixture of petroleum gas, petrol, diesel, lubricating oil, paraffin wax, etc.
   - Separating its various constituents/fractions by boiling point differences in a refining tower is called **fractional distillation**.
   - **CNG (Compressed Natural Gas)**: Causes very low carbon emissions and burns without smoke, making it an environmentally preferable automotive fuel.`,
    ncertDefinitions: [
      {
        term: 'Carbonisation',
        definition: 'The slow chemical process by which dead vegetation buried under high temperature and high pressure inside the Earth is converted into coal.',
        context: 'NCERT Science Class 8 Chapter 3, Section 3.1'
      },
      {
        term: 'Petroleum Refining',
        definition: 'The process of separating the various fractions and constituents of crude petroleum using fractional distillation in a petroleum refinery.',
        context: 'NCERT Science Class 8 Chapter 3, Section 3.2'
      }
    ],
    sampleQuestions: [
      'Distinguish between exhaustible and inexhaustible natural resources with two examples each.',
      'Describe the three major fractions obtained from the destructive distillation of coal and state their uses.',
      'Why is CNG considered a cleaner and superior fuel compared to petrol and diesel?'
    ],
    hotsQuestions: [
      {
        question: 'Why can fossil fuels not be synthesized artificially in chemical laboratories to prevent their exhaustion?',
        reasoning: 'The formation of fossil fuels is an extremely slow natural geological process that took hundreds of millions of years under specific conditions of tremendous pressure, geothermal heat, and complete absence of air deep beneath Earth’s crust. Recreating these extreme geological conditions over millions of years is physically and economically impossible in laboratory environments.',
        ncertConcept: 'Exhaustible Nature of Geological Fossil Fuels'
      }
    ]
  },
  {
    id: 'c8-sci-4',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 4,
    title: 'Combustion and Flame',
    summary: 'Chemical process of combustion, combustible vs non-combustible substances, ignition temperature, inflammable substances, fire extinguishing mechanics, flame zones, and calorific values.',
    keyConcepts: [
      'Combustion: Chemical process in which a substance reacts with oxygen to give off heat and light',
      'Conditions necessary for combustion: (1) Combustible substance (fuel), (2) Supporter of combustion (Oxygen/Air), (3) Attainment of Ignition Temperature',
      'Ignition Temperature: The lowest temperature at which a substance catches fire',
      'Inflammable Substances: Materials with extremely low ignition temperature that catch fire easily (petrol, alcohol, LPG)',
      'Fire Fighting Principles: Cut off air supply, lower temperature below ignition point, or remove combustible fuel (CO₂ extinguishers vs water limitations for electrical/oil fires)',
      'Types of Combustion: Rapid combustion (LPG gas stove), Spontaneous combustion (white phosphorus in air), Explosion (fireworks generating heat, light, sound, gas)',
      'Structure of a Flame: Non-luminous outer zone (blue, complete combustion, hottest), middle luminous zone (yellow, incomplete combustion, moderately hot), inner dark zone (black, unburnt wax vapours, least hot)',
      'Calorific Value: Amount of heat energy produced on complete combustion of 1 kg of a fuel (measured in kJ/kg); Hydrogen has the highest (150,000 kJ/kg)',
      'Harmful combustion byproducts: Carbon monoxide (poisonous), unburnt carbon particles (respiratory diseases, asthma), CO₂ (global warming), SO₂ and NO₂ (acid rain)'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Combustion and Flame

1. **The Combustion Triangle**:
   - Combustion is an exothermic redox reaction between fuel and atmospheric oxygen.
   - For combustion to occur and sustain:
     $$\\text{Fuel} + \\text{Oxygen } (\\text{O}_2) \\xrightarrow{\\text{Ignition Temp}} \\text{Oxides} + \\text{Heat} + \\text{Light}$$
   - **Water as Fire Extinguisher**: Water cools combustible material below its ignition temperature and generates steam to smother oxygen. However, water cannot be used on:
     - *Electrical fires*: Water conducts electricity and can electrocute firefighters.
     - *Oil/petrol fires*: Oil is lighter than water and floats on top, continuing to burn.
   - **Carbon Dioxide (\\text{CO}_2)**: Heavier than air, non-conducting, smothers flames and cools fuel without leaving damaging residue.

2. **Flame Structure Analysis**:
   - A flame is produced only by substances that vaporize during burning (e.g., wax, kerosene; charcoal does not vaporize and glows without flame).
   - **Outer Zone**: Complete combustion; blue colour; hottest zone ($>1400^\\circ\\text{C}$); used by goldsmiths with metallic blowpipes.
   - **Middle Zone**: Incomplete combustion; yellow luminous zone; produces unburnt carbon soot particles.
   - **Inner Zone**: Unburnt wax vapours; dark/black zone; least hot.`,
    ncertDefinitions: [
      {
        term: 'Ignition Temperature',
        definition: 'The lowest temperature at which a combustible substance catches fire and initiates combustion.',
        context: 'NCERT Science Class 8 Chapter 4, Section 4.1'
      },
      {
        term: 'Calorific Value',
        definition: 'The total amount of heat energy liberated upon complete combustion of 1 kilogram of a fuel, expressed in kilojoules per kilogram (kJ/kg).',
        context: 'NCERT Science Class 8 Chapter 4, Section 4.4'
      }
    ],
    formulas: [
      {
        name: 'Heat Released Equation',
        formula: 'Q = m \\times \\text{Calorific Value}',
        description: 'Heat generated in kilojoules (kJ) equals mass of fuel consumed in kg multiplied by its specific calorific value in kJ/kg.'
      }
    ],
    sampleQuestions: [
      'List the three essential conditions required for combustion to take place.',
      'Why is water never used to extinguish fires involving electrical equipment or burning oil?',
      'Draw a neat labelled diagram showing the three distinct zones of a candle flame.'
    ],
    hotsQuestions: [
      {
        question: 'Why does a piece of paper burn instantly when touched with a matchstick, but a paper cup filled with water fails to catch fire even when held directly over a burner flame?',
        reasoning: 'Water has a very high specific heat capacity and absorbs the heat supplied by the burner via thermal conduction through the thin paper. Consequently, the temperature of the paper cup never reaches its ignition temperature as long as water remains inside it. In contrast, dry paper has very low mass and heat capacity, quickly reaching its ignition temperature and catching fire immediately.',
        ncertConcept: 'Thermal Conduction and Ignition Temperature Threshold'
      }
    ]
  },
  {
    id: 'c8-sci-5',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 5,
    title: 'Conservation of Plants and Animals',
    summary: 'Deforestation causes and ecological consequences, biosphere reserves, wildlife sanctuaries, national parks, endemic species, Red Data Book, and reforestation.',
    keyConcepts: [
      'Deforestation: Clearing of forests causing increased CO₂ levels, global warming, lowered water table, soil erosion, and desertification',
      'Desertification: Conversion of fertile agricultural land into barren deserts due to progressive topsoil erosion',
      'Biodiversity: Variety of plants, animals, and microorganisms existing in a specific habitat',
      'Protected Areas: Wildlife Sanctuaries (protection to animals), National Parks (preservation of flora, fauna, landscape, and historic objects), Biosphere Reserves (multipurpose conservation preserving tribal culture, e.g. Pachmarhi Biosphere Reserve)',
      'Flora (plants) and Fauna (animals) of a specific region',
      'Endemic Species: Exclusively found in a particular geographical area and naturally nowhere else (e.g., Sal and Wild Mango, Indian Giant Squirrel in Pachmarhi)',
      'Red Data Book: Source book maintained internationally by IUCN recording all endangered animals and plants',
      'Migration: Seasonal movement of birds (e.g. Siberian Crane) travelling thousands of kilometers to escape harsh winter climates',
      'Recycling Paper (saving trees and water) and Reforestation (restocking destroyed forests by planting new trees)'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Conservation of Plants and Animals

1. **Consequences of Deforestation**:
   - Trees consume atmospheric $\\text{CO}_2$ during photosynthesis. Fewer trees result in higher atmospheric $\\text{CO}_2$ concentrations, trapping infrared heat radiation and causing **global warming**.
   - Soil erosion removes the nutrient-rich humus layer, exposing hard rocky subsoil and leading to **desertification**.
   - Decreased soil infiltration capacity reduces groundwater recharge, resulting in floods and severe droughts.

2. **Classification of Protected Ecosystems**:
   - **Sanctuary**: Area where animals are protected from any disturbance to them and their habitat. Limited human activities like grazing or medicinal plant collection are permitted under strict forest department supervision.
   - **National Park**: Strictly reserved for the welfare of wildlife; human activities, forestry, cultivation, and cattle grazing are prohibited (e.g., Satpura National Park, Jim Corbett).
   - **Biosphere Reserve**: Large multipurpose protected area comprising core, buffer, and transition zones. Designed to conserve biodiversity along with traditional tribal lifestyles (e.g., Pachmarhi Biosphere Reserve includes Bori Sanctuary and Satpura National Park).`,
    ncertDefinitions: [
      {
        term: 'Endemic Species',
        definition: 'Species of plants and animals that are found exclusively in a particular geographical area and are naturally not found anywhere else.',
        context: 'NCERT Science Class 8 Chapter 5, Section 5.3'
      },
      {
        term: 'Red Data Book',
        definition: 'The official reference source book which keeps an exhaustive international record of all endangered animal and plant species.',
        context: 'NCERT Science Class 8 Chapter 5, Section 5.5'
      }
    ],
    sampleQuestions: [
      'What is desertification and how does deforestation cause it?',
      'Differentiate between a Wildlife Sanctuary and a Biosphere Reserve.',
      'Explain the significance of the Red Data Book in global wildlife conservation.'
    ],
    hotsQuestions: [
      {
        question: 'Why does cutting trees on mountain slopes result in severe flooding in plains located hundreds of kilometres downstream?',
        reasoning: 'Forest canopies and extensive root networks on mountain slopes act as a natural sponge, slowing surface runoff, binding topsoil, and facilitating deep groundwater infiltration. When trees are removed, heavy rain causes massive unhindered surface runoff and topsoil erosion. Silt accumulates in river beds downstream, reducing river carrying capacity and causing catastrophic overflow and flooding in the plains.',
        ncertConcept: 'Hydrological Regulation by Forest Ecosystems'
      }
    ]
  },
  {
    id: 'c8-sci-6',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 6,
    title: 'Reproduction in Animals',
    summary: 'Modes of reproduction, male and female human reproductive systems, fertilization, embryo development, viviparous vs oviparous animals, metamorphosis, and asexual reproduction (budding, binary fission).',
    keyConcepts: [
      'Modes of Reproduction: Sexual (involves fusion of male and female gametes) and Asexual (single parent without gametes)',
      'Male Reproductive System: A pair of Testes (produce millions of sperm gametes and testosterone), Sperm ducts (Vas deferens), and Penis',
      'Female Reproductive System: A pair of Ovaries (produce ova/eggs), Oviducts (Fallopian tubes), and Uterus (where embryo implants and develops)',
      'Fertilization: Fusion of sperm nucleus with ovum nucleus to form a single diploid cell called Zygote; Internal (inside female body, humans, cows) vs External (in water, frogs, fish)',
      'Development of Embryo: Zygote divides repeatedly into a ball of cells → Embryo embeds in uterine wall → Develops body parts becoming a Foetus',
      'Viviparous (give birth to live young: humans, dogs) vs Oviparous (lay eggs: birds, reptiles, amphibians)',
      'Metamorphosis: Drastic biological transformation of larva into an adult (e.g. Tadpole → Frog; Silkworm caterpillar → Pupa → Moth)',
      'Asexual Reproduction: Binary Fission in Amoeba (nucleus divides followed by cytoplasm division) and Budding in Hydra (new individual develops from an outgrowth bud)'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Reproduction in Animals

1. **Human Sexual Reproduction**:
   - **Sperm Structure**: Microscopic single cell comprising a Head, Middle piece (mitochondria for energy), and a long Tail (for motility).
   - **Fertilization**: Takes place in the **Fallopian tube (oviduct)**. The sperm head penetrates the ovum, and their nuclei fuse to form a **zygote**.
   - **In-Vitro Fertilization (IVF)**: For women with blocked oviducts, egg and sperm are fertilized outside the body in a test tube, and the resulting zygote is transferred to the uterus (Test Tube Babies).

2. **Embryonic Development**:
   - The zygote divides repeatedly by mitosis into a ball of hundreds of cells called an **embryo**.
   - The embryo travels down the oviduct and implants in the soft wall of the **uterus**.
   - As body structures (hands, legs, head, eyes, ears) become identifiable, the embryo is termed a **foetus**.

3. **Asexual Mechanisms**:
   - **Budding in Hydra**: Repeated cell division at one specific site produces an outgrowth (bud). As it matures, it develops tiny tentacles and detaches as an independent organism.
   - **Binary Fission in Amoeba**: Unicellular parent organism divides its nucleus into two, followed by cytoplasmic constriction, yielding two identical daughter amoebae.`,
    ncertDefinitions: [
      {
        term: 'Fertilization',
        definition: 'The process of fusion of a male gamete (sperm) with a female gamete (ovum) to form a single diploid cell called a zygote.',
        context: 'NCERT Science Class 8 Chapter 6, Section 6.1'
      },
      {
        term: 'Metamorphosis',
        definition: 'The biological transformation of the larva into an adult through drastic morphological changes during the animal lifecycle.',
        context: 'NCERT Science Class 8 Chapter 6, Section 6.2'
      }
    ],
    sampleQuestions: [
      'Explain the sequence of events from fertilization of an ovum to the birth of a baby in humans.',
      'Differentiate between internal and external fertilization with two examples of each.',
      'Describe with diagrams the process of binary fission in Amoeba.'
    ],
    hotsQuestions: [
      {
        question: 'Why do aquatic animals like frogs and fish lay hundreds of eggs in water, whereas humans and terrestrial mammals produce only one ovum at a time?',
        reasoning: 'In aquatic animals, fertilization is external and takes place in open water exposed to water currents, predators, and fluctuating temperatures. Producing hundreds of eggs ensures that at least a small percentage survives predation and environmental hazards to reach fertilization and adult maturity. In mammals, internal fertilization and maternal uterine nourishment provide high protection, ensuring survival with single offspring.',
        ncertConcept: 'Evolutionary Survival Strategies: External vs Internal Fertilization'
      }
    ]
  },
  {
    id: 'c8-sci-7',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 7,
    title: 'Reaching the Age of Adolescence',
    summary: 'Adolescence and puberty, hormonal triggers, secondary sexual characteristics, endocrine glands, role of hormones in reproduction, sex determination, and adolescent health.',
    keyConcepts: [
      'Adolescence: The period of transition between childhood and adulthood (approx. 11 to 19 years, teenagers)',
      'Puberty: The phase during which human beings attain reproductive maturity, triggered by hormones',
      'Changes at Puberty: Sudden increase in height, broadening of shoulders in boys, widening of hips in girls, voice change (Adam\'s apple in boys caused by larynx growth)',
      'Development of Secondary Sexual Characteristics: Facial hair and chest hair in boys, development of mammary glands in girls',
      'Endocrine System & Hormones: Ductless glands secrete hormones directly into bloodstream; Pituitary Gland (master gland), Thyroid (Thyroxine), Pancreas (Insulin), Adrenal (Adrenaline for stress), Testes (Testosterone), Ovaries (Estrogen)',
      'Menstrual Cycle: Monthly cycle (~28–30 days) of ovum maturation, uterine thickening, and uterine lining shedding (menstruation) if fertilization does not occur; Menarche (first cycle) and Menopause (cessation around 45–50 years)',
      'Sex Determination in Humans: All eggs carry X chromosome; Sperm carries either X or Y chromosome; XX results in female child, XY results in male child',
      'Nutritional needs of adolescents (iron for blood, calcium for bones) and personal hygiene'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Reaching the Age of Adolescence

1. **Endocrine Glands and Their Secretions**:
   - **Pituitary Gland**: Attached to the brain; secretes Growth Hormone (GH) and Tropic Hormones that stimulate testes and ovaries to release testosterone and estrogen.
   - **Thyroid Gland**: Secretes **Thyroxine** (requires iodine; deficiency causes Goitre, a swelling in the neck).
   - **Pancreas**: Secretes **Insulin** (regulates blood glucose levels; deficiency causes Diabetes).
   - **Adrenal Glands**: Located atop kidneys; secrete **Adrenaline** (regulates salt balance and triggers "fight or flight" response during anger, stress, or fear).

2. **Scientific Basis of Sex Determination**:
   - Human body cells contain 23 pairs (46) of chromosomes. 22 pairs are autosomes; 1 pair is sex chromosomes ($X$ and $Y$).
   - Females have identical sex chromosomes: **$XX$**. All ova carry an $X$ chromosome.
   - Males have two distinct sex chromosomes: **$XY$**. $50\\%$ of sperms carry an $X$ chromosome, and $50\\%$ carry a $Y$ chromosome.
   - Fusion of $X$-egg with $X$-sperm $\\rightarrow XX$ (Girl).
   - Fusion of $X$-egg with $Y$-sperm $\\rightarrow XY$ (Boy).
   - **Scientific Fact**: The biological father\'s sperm determines the sex of the unborn child, not the mother.`,
    ncertDefinitions: [
      {
        term: 'Adolescence',
        definition: 'The transitional period of human physical and psychological development during which the body undergoes changes leading to reproductive maturity, typically between ages 11 and 19.',
        context: 'NCERT Science Class 8 Chapter 7, Section 7.1'
      },
      {
        term: 'Hormones',
        definition: 'Chemical substances secreted by ductless endocrine glands directly into the bloodstream to act upon specific target organs.',
        context: 'NCERT Science Class 8 Chapter 7, Section 7.3'
      }
    ],
    sampleQuestions: [
      'What is Adam\'s apple? Why is it more prominent in adolescent boys than in girls?',
      'With a genetic cross diagram, explain how the sex of a human child is determined at fertilization.',
      'List four major endocrine glands in the human body, the hormone each secretes, and their primary function.'
    ],
    hotsQuestions: [
      {
        question: 'Why is it medically and socially false to hold a mother responsible for the birth of a female child in Indian society?',
        reasoning: 'Genetically, a mother produces only one type of gamete (all unfertilized eggs strictly carry an X chromosome). The father produces two distinct types of sperm gametes in equal proportions (50% carrying X and 50% carrying Y). The sex of the zygote is determined solely by whether an X-bearing or Y-bearing sperm fertilizes the ovum. Therefore, the sex of the child is determined strictly by the male gamete.',
        ncertConcept: 'Chromosome Segregation in Human Sex Determination'
      }
    ]
  },
  {
    id: 'c8-sci-8',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 8,
    title: 'Force and Pressure',
    summary: 'Vector dynamics of force, contact and non-contact forces, resultant force calculations, pressure formula P = F/A, hydrostatic liquid pressure, manometers, and atmospheric pressure.',
    keyConcepts: [
      'Force: A push or pull resulting from an interaction between two objects (measured in Newtons, N)',
      'Effects of Force: Change in speed, change in direction of motion, change from rest to motion, and deformation of shape/size',
      'Contact Forces: Muscular force and Friction force (opposes relative motion)',
      'Non-Contact Forces: Gravitational force (attractive), Electrostatic force (Coulomb attraction/repulsion), Magnetic force',
      'Resultant Force: Forces in the same direction add (F_net = F₁ + F₂); forces in opposite directions subtract (F_net = |F₁ - F₂|)',
      'Pressure P = Force / Area (N/m² or Pascal, Pa); Inverse relationship with contact area (sharp needles vs flat boots)',
      'Liquid Pressure: Exerted equally in all directions at the same depth; increases linearly with depth (P = hρg)',
      'Atmospheric Pressure: Weight of the atmospheric air column per unit area (~101.3 kPa at sea level); balanced by internal human blood pressure'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Force and Pressure

1. **Dynamics of Forces**:
   - Force has both magnitude and direction. A change in either magnitude or direction alters the effect of force.
   - If two forces act in opposite directions on an object, the net force is the difference between them. If the forces are equal ($F_1 = F_2$), the net force is zero and the object remains in equilibrium.

2. **Mathematical Pressure Principle**:
   - Pressure is force acting perpendicularly per unit area:
     $$P = \\frac{F}{A}$$
   - **Area Invariance**: For a constant force, halving the surface area doubles the pressure. Hence:
     - School bag straps are made broad to minimize pressure on shoulders.
     - Knives have sharp cutting edges to concentrate muscular force over a tiny area, creating immense pressure to slice vegetables.

3. **Fluid and Atmospheric Pressure Mechanics**:
   - Liquids exert pressure on the walls of containers (lateral pressure) and on the bottom (basal pressure).
   - Atmospheric pressure is illustrated by a rubber suction cup: pressing it against a smooth surface expels the air underneath. Atmospheric pressure presses it against the surface with immense force, requiring large force to pull it away.`,
    ncertDefinitions: [
      {
        term: 'Force',
        definition: 'A push or a pull upon an object resulting from its interaction with another object, capable of altering its velocity or shape.',
        context: 'NCERT Science Class 8 Chapter 8, Section 8.1'
      },
      {
        term: 'Pressure',
        definition: 'The magnitude of force acting perpendicularly per unit area of a surface, given by Pressure = Force / Area (measured in Pascals or N/m²).',
        context: 'NCERT Science Class 8 Chapter 8, Section 8.5'
      }
    ],
    formulas: [
      {
        name: 'Pressure Formula',
        formula: 'P = \\frac{F}{A}',
        description: 'Pressure P (in Pascals, Pa) equals perpendicular Force F (in Newtons, N) divided by surface contact Area A (in m²).'
      }
    ],
    sampleQuestions: [
      'Explain why heavy transport trucks have 6 to 14 broad tires instead of just 4 tires.',
      'A force of 200 N acts on an area of 0.05 m². Calculate the pressure exerted.',
      'Describe an experiment using a plastic bottle with holes at different depths to demonstrate liquid pressure variation.'
    ],
    hotsQuestions: [
      {
        question: 'Why do deep-sea divers wear reinforced rigid metallic diving suits, whereas high-altitude mountaineers require pressurized oxygen masks?',
        reasoning: 'At great ocean depths, the hydrostatic water pressure exerted by the overlying liquid column (P = hρg) is immense and can crush human internal organs without a rigid pressurized suit. Conversely, at high mountain altitudes, atmospheric pressure drops significantly, causing lower oxygen availability and creating a pressure imbalance where internal blood pressure can cause nasal blood capillaries to burst.',
        ncertConcept: 'Hydrostatic Depth Pressure vs High-Altitude Atmospheric Decompression'
      }
    ]
  },
  {
    id: 'c8-sci-9',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 9,
    title: 'Friction',
    summary: 'Frictional force origins, microscopic interlocking, static vs sliding vs rolling friction, friction as a necessary evil, methods of increasing and reducing friction, ball bearings, and fluid friction (drag).',
    keyConcepts: [
      'Origin of Friction: Microscopic irregularities and interlocking between two contacting surfaces; always opposes relative motion',
      'Factors affecting friction: Nature of surfaces (roughness vs smoothness) and normal force pressing the surfaces together',
      'Types of Friction: Static Friction (self-adjusting force opposing impending motion) > Sliding Friction (opposes ongoing sliding) > Rolling Friction (wheel rolling)',
      'Why Sliding Friction is smaller than Static Friction: Interlocking ridges do not get sufficient time to lock into depressions when moving',
      'Friction as a Necessary Evil: Essential for walking, writing with pen on paper, holding glass tumblers, applying vehicle brakes; destructive due to heat generation and machine wear/tear',
      'Methods of Increasing Friction: Grooved tire treads, spiked shoes for athletes, brake pads in bicycles, kabaddi players rubbing hands with soil',
      'Methods of Reducing Friction: Lubricants (oil, grease, graphite), polishing, air cushions, ball bearings in ceiling fans and bicycle hubs',
      'Fluid Friction (Drag): Friction exerted by liquids and gases on moving objects; depends on speed, shape, and fluid viscosity; streamlined shapes reduce drag (aeroplanes, fish, birds)'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Friction

1. **The Nature of Friction**:
   - Friction arises due to interlocking of microscopic irregularities (ridges and grooves) present even on polished surfaces.
   - When we attempt to move one surface over another, we have to apply a force to overcome this interlocking.
   - The force of friction increases if the two surfaces are pressed harder against each other (e.g. dragging a heavy mat vs dragging an empty mat).

2. **Order of Magnitude of Frictional Forces**:
   $$\\text{Static Friction } (f_s) > \\text{Sliding Friction } (f_k) > \\text{Rolling Friction } (f_r)$$
   - When a body rolls over the surface of another body, the resistance to its motion is called **rolling friction**. Rolling reduces friction drastically. Hence, ball bearings and wheels are among humanity's greatest mechanical inventions.

3. **Fluid Friction & Streamlining**:
   - Fluids (liquids and gases) exert a resistive frictional drag on objects travelling through them.
   - **Streamlined Body Shape**: Tapered at both ends and broader in the middle. Minimizes fluid friction by allowing air/water streams to glide smoothly without creating turbulent resistance (e.g., body silhouettes of aeroplanes, high-speed trains, sharks).`,
    ncertDefinitions: [
      {
        term: 'Friction',
        definition: 'The resistive contact force that opposes the relative motion between two surfaces in contact, acting parallel to the surface interface.',
        context: 'NCERT Science Class 8 Chapter 9, Section 9.1'
      },
      {
        term: 'Drag',
        definition: 'The frictional force exerted by fluids (liquids and gases) on objects moving through them.',
        context: 'NCERT Science Class 8 Chapter 9, Section 9.4'
      }
    ],
    sampleQuestions: [
      'Why is sliding friction always slightly less than static friction between the same surfaces?',
      'Give three examples demonstrating that friction is a necessary evil in everyday life.',
      'Explain why aeroplanes and birds possess streamlined shapes.'
    ],
    hotsQuestions: [
      {
        question: 'Why do racing cars spin out of control on wet or oil-spilled roads, and how does applying sand to icy roads restore traction?',
        reasoning: 'On wet or oily roads, a continuous thin liquid film fills the microscopic irregularities of both tire rubber and asphalt, drastically reducing the coefficient of friction and causing tires to slide. Spreading coarse sand over icy surfaces introduces thousands of sharp mineral particles that bite into the ice, restoring surface roughness and mechanical interlocking to provide traction.',
        ncertConcept: 'Microscopic Surface Interlocking and Lubricant Interposition'
      }
    ]
  },
  {
    id: 'c8-sci-10',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 10,
    title: 'Sound',
    summary: 'Sound generation via vibrating bodies, propagation through solids, liquids and gases, structure and mechanism of the human ear, amplitude, frequency, pitch, loudness, and noise pollution control.',
    keyConcepts: [
      'Sound Production: Produced exclusively by vibrating objects (stretched membranes, strings, air columns, vocal cords)',
      'Propagation of Sound: Requires a material medium (solid, liquid, or gas); cannot propagate through a complete vacuum',
      'Human Voice: Produced by vocal cords vibrating across the larynx (voice box) when air is expelled from lungs',
      'Human Ear Anatomy: Outer pinna collects sound → Ear canal → Tympanic membrane (eardrum) vibrates → Three tiny bones (Hammer, Anvil, Stirrup) amplify → Cochlea converts to electrical signals → Auditory nerve to brain',
      'Wave Characteristics: Frequency (number of oscillations per second, Hertz, Hz) determines Pitch/Shrillness; Amplitude determines Loudness (proportional to amplitude², measured in decibels, dB)',
      'Audible Range for Humans: 20 Hz to 20,000 Hz (Infrasonic: < 20 Hz; Ultrasonic: > 20,000 Hz used by bats and ultrasound scanners)',
      'Noise vs Music: Noise is unpleasant, irregular sound; Music is pleasant, rhythmic sound',
      'Noise Pollution: Causes hearing impairment, hypertension, insomnia; controlled by mufflers on vehicles, silencers in industries, and roadside tree belts (Green Muffler scheme)'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Sound

1. **Mechanisms of Wave Propagation**:
   - When a body vibrates, it sets surrounding air particles into oscillatory motion, creating alternating zones of compressions and rarefactions.
   - **Medium Velocity**: Sound travels fastest in solids (iron $\\approx 5000\\text{ m/s}$), slower in liquids (water $\\approx 1500\\text{ m/s}$), and slowest in gases (air $\\approx 340\\text{ m/s}$). It cannot travel through a vacuum (demonstrated by the ringing bell jar experiment).

2. **Loudness and Pitch (Frequency)**:
   - **Loudness**: Directly proportional to the square of the amplitude of vibration:
     $$\\text{Loudness} \\propto (\\text{Amplitude})^2$$
     If amplitude is doubled, loudness increases fourfold. Measured in **Decibels (dB)**. Sounds above $80\\text{ dB}$ become physically painful.
   - **Pitch / Shrillness**: Governed exclusively by **Frequency** ($f = 1/T$). Higher frequency produces a higher pitched sound (e.g., woman\'s voice, whistle, bird chirping), whereas lower frequency yields a low-pitched sound (e.g., drum, lion\'s roar, man\'s voice).`,
    ncertDefinitions: [
      {
        term: 'Frequency',
        definition: 'The number of complete oscillations or cycles executed by a vibrating body in one second, measured in Hertz (Hz).',
        context: 'NCERT Science Class 8 Chapter 10, Section 10.3'
      },
      {
        term: 'Amplitude',
        definition: 'The maximum displacement of a vibrating particle from its central mean equilibrium position.',
        context: 'NCERT Science Class 8 Chapter 10, Section 10.3'
      }
    ],
    formulas: [
      {
        name: 'Frequency Equation',
        formula: 'f = \\frac{\\text{Total Oscillations}}{\\text{Time in Seconds}}',
        description: 'Frequency f (in Hz) equals the total count of oscillations divided by elapsed time in seconds.'
      },
      {
        name: 'Loudness Amplitude Law',
        formula: '\\text{Loudness} \\propto A^2',
        description: 'Sound loudness scales quadratically with vibration amplitude A.'
      }
    ],
    sampleQuestions: [
      'Describe the Bell-Jar experiment to demonstrate that sound cannot travel through a vacuum.',
      'A pendulum oscillates 40 times in 4 seconds. Calculate its time period and frequency.',
      'Distinguish between loudness and pitch of sound, stating the wave parameter on which each depends.'
    ],
    hotsQuestions: [
      {
        question: 'Why can two astronauts standing on the surface of the Moon not converse directly through sound waves without using two-way radio headsets?',
        reasoning: 'Sound is a mechanical longitudinal wave that propagates via sequential collisions between material particles of a medium. The Moon has no atmosphere, meaning outer lunar space is a near-complete vacuum. Without gas particles to transmit acoustic vibrations from one astronaut\'s vocal cords to the other\'s eardrums, acoustic transmission is impossible. Radio waves are electromagnetic waves that do not require any physical medium and propagate through vacuum.',
        ncertConcept: 'Mechanical Nature of Sound Waves vs Electromagnetic Propagation'
      }
    ]
  },
  {
    id: 'c8-sci-11',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 11,
    title: 'Chemical Effects of Electric Current',
    summary: 'Electrical conductivity of liquids and solutions, electrolysis, ionization, tester devices (LED and magnetic needle), electroplating processes, and industrial applications.',
    keyConcepts: [
      'Conductors vs Insulators in liquids: Pure distilled water is an insulator; water containing dissolved salts, acids, or bases conducts electricity via free ions',
      'LED (Light Emitting Diode): Sensitive tester capable of detecting even extremely weak electric currents (longer lead connects to positive terminal, shorter to negative)',
      'Chemical Effects of Current: Passing electric current through a conducting solution causes chemical reactions (electrolysis): gas bubbles at electrodes, metal deposits, or solution colour change',
      'Electrolysis of Water: Discovered by William Nicholson (1800); Oxygen gas bubbles form at the positive electrode (anode), Hydrogen gas bubbles form at the negative electrode (cathode) in 1:2 volume ratio',
      'Electroplating: Process of depositing a thin layer of a superior metal over a cheaper metallic object by electric current',
      'Applications of Electroplating: Chromium plating on car bumpers, cycle handles and taps (corrosion and scratch resistant); Gold/Silver plating on imitation jewellery; Tin plating on iron food cans; Zinc galvanizing on iron bridges'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Chemical Effects of Electric Current

1. **Electrolytic Conduction**:
   - Conduction in liquids occurs due to the migration of positively charged cations towards the negative cathode and negatively charged anions towards the positive anode.
   - Adding common salt ($\\text{NaCl}$), copper sulphate ($\\text{CuSO}_4$), or lemon juice (citric acid) introduces free ions, making distilled water a good conductor.

2. **Electroplating of Copper onto Iron**:
   - Electrolyte: Acidified Copper Sulphate solution ($\\text{CuSO}_4$).
   - Anode (Positive Terminal): Pure copper plate.
   - Cathode (Negative Terminal): Iron plate/spoon to be plated.
   - **Mechanism**:
     - When current flows, $\\text{CuSO}_4$ dissociates:
       $$\\text{CuSO}_4 \\rightarrow \\text{Cu}^{2+} + \\text{SO}_4^{2-}$$
     - Free copper ions ($\\text{Cu}^{2+}$) are drawn to the negative cathode and deposit as pure copper metal:
       $$\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$$
     - From the positive copper anode, an equivalent amount of copper dissolves into the solution, maintaining constant copper concentration.`,
    ncertDefinitions: [
      {
        term: 'Electroplating',
        definition: 'The chemical process of depositing a uniform thin layer of any desired metal on another material by passing an electric current through an electrolyte.',
        context: 'NCERT Science Class 8 Chapter 11, Section 11.2'
      },
      {
        term: 'Electrolyte',
        definition: 'A liquid or solution containing free ions capable of conducting an electric current and undergoing chemical decomposition in the process.',
        context: 'NCERT Science Class 8 Chapter 11, Section 11.1'
      }
    ],
    sampleQuestions: [
      'Why is pure distilled water a poor conductor of electricity, and how can it be transformed into a good conductor?',
      'With a neat circuit diagram, explain the process of electroplating a copper layer onto an iron key.',
      'Why are bathroom taps and bicycle handles coated with chromium rather than being cast entirely from solid chromium?'
    ],
    hotsQuestions: [
      {
        question: 'During electroplating of copper onto an iron spoon, why must the iron spoon always be connected strictly to the negative terminal of the battery?',
        reasoning: 'In an electrolyte solution, copper sulphate dissociates into positively charged copper cations (Cu²⁺) and negatively charged sulphate anions (SO₄²⁻). Positively charged copper ions are electrostaticly attracted exclusively towards the negatively charged electrode (the cathode). Connecting the iron spoon to the negative terminal ensures that copper ions migrate towards and deposit evenly onto the spoon.',
        ncertConcept: 'Ionic Migration and Electrostatic Cathode Attraction'
      }
    ]
  },
  {
    id: 'c8-sci-12',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 12,
    title: 'Some Natural Phenomena',
    summary: 'Electrostatic charging by friction, positive and negative charges, electroscope, lightning mechanics, lightning conductors, earthquakes, tectonic plate dynamics, Richter scale, and seismographs.',
    keyConcepts: [
      'Electric Charges: Two types of charges—Positive (+) and Negative (-); like charges repel each other, unlike charges attract each other',
      'Charging by Rubbing (Frictional Electricity): Transfer of electrons between insulators (e.g. glass rod rubbed with silk gets positive charge; amber/plastic rubbed with wool gets negative charge)',
      'Electroscope: Device used to test whether an object is carrying an electric charge via divergence of thin metallic/gold leaves',
      'Lightning Mechanics: In violent storm clouds, positive charges accumulate near top edges, negative charges accumulate near lower edges, and positive charges gather near the ground; huge electric discharge jumps across air gap producing blinding lightning and thunder',
      'Lightning Conductors: Metallic rod taller than the building, running from top to deep inside the earth, providing a safe zero-resistance earthing path for lightning strikes',
      'Earthquakes: Sudden shaking or trembling of the earth caused by disturbance deep inside Earth\'s crust',
      'Tectonic Plates: Earth\'s crust is fragmented into multiple tectonic plates; brush past or collide along fault zones (seismic zones) causing earthquakes',
      'Richter Scale: Logarithmic scale measuring earthquake magnitude (magnitude 7+ causes catastrophic destruction)',
      'Seismograph: Instrument that records seismic waves on a rotating drum'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Some Natural Phenomena

1. **Electrostatics and Earthing**:
   - An object that has gained or lost electrons is an **electrically charged object**.
   - **Earthing**: The process of transferring an electric charge from a charged object directly into the Earth via a conductor. Protects buildings and appliances from electrical shocks and lightning strikes.

2. **Lightning Protection Systems**:
   - Benjamin Franklin demonstrated that lightning and sparks from human clothes are identical phenomena (1752).
   - A **Lightning Rod** has sharp spikes extending above the highest point of a building, connected to a thick copper strip embedded in a metal plate deep in moist underground soil.

3. **Earthquake Science**:
   - The outermost layer of Earth is fragmented into pieces called **plates**. These plates are in continual slow motion.
   - When plates brush past one another or collide, stress builds up along boundary fractures called **fault zones** or **seismic zones** (e.g., Kashmir, Western and Central Himalayas, Rann of Kutch).
   - Earthquake energy travels outward as **seismic waves**, detected and graphed by a **seismograph**.`,
    ncertDefinitions: [
      {
        term: 'Electroscope',
        definition: 'A laboratory scientific device used to detect the presence and nature of an electric charge on an object.',
        context: 'NCERT Science Class 8 Chapter 12, Section 12.2'
      },
      {
        term: 'Lightning Conductor',
        definition: 'A thick metallic rod installed along the height of a building to protect the structure by providing a direct discharge path for lightning into the ground.',
        context: 'NCERT Science Class 8 Chapter 12, Section 12.3'
      }
    ],
    sampleQuestions: [
      'Describe with a labelled diagram the construction and working of a simple gold-leaf electroscope.',
      'What precautions should a person take if caught outdoors in an open field during an intense thunderstorm with lightning?',
      'Explain how tectonic plate collisions cause earthquakes and how the Richter scale measures their destructive magnitude.'
    ],
    hotsQuestions: [
      {
        question: 'Why does an earthquake of magnitude 7 on the Richter scale cause over 1,000 times more destructive energy release than an earthquake of magnitude 5?',
        reasoning: 'The Richter scale is logarithmic rather than linear. Each whole-number increase on the scale represents an increase of approximately 31.6 times in seismic energy release. Therefore, an increase of 2 units (from 5 to 7) corresponds to an exponential energy increase of approximately (31.6)² ≈ 1,000 times greater destructive wave energy.',
        ncertConcept: 'Logarithmic Energy Scaling of the Richter Magnitude'
      }
    ]
  },
  {
    id: 'c8-sci-13',
    grade: 'Class 8',
    subject: 'Science',
    chapterNumber: 13,
    title: 'Light',
    summary: 'Laws of reflection, regular vs diffused reflection, multiple reflections, kaleidoscopes, dispersion of light, human eye anatomy, eye defects, and Braille system for visually challenged.',
    keyConcepts: [
      'Laws of Reflection: (1) Angle of incidence equals angle of reflection (∠i = ∠r); (2) Incident ray, reflected ray, and the normal at the point of incidence all lie in the same plane',
      'Regular Reflection (from smooth mirror surfaces, produces clear images) vs Diffused/Irregular Reflection (from rough surfaces, scatters light in all directions)',
      'Characteristics of Plane Mirror Image: Virtual, erect, laterally inverted (left appears right), same size as object, located at equal distance behind mirror',
      'Multiple Reflections: Mirrors placed at angle θ form n = (360°/θ) - 1 images; Two parallel mirrors form infinite images; used in Periscopes and Kaleidoscopes',
      'Dispersion of Light: Splitting of white sunlight into its seven constituent spectral colours (VIBGYOR) when passing through a prism or water droplets',
      'Anatomy of Human Eye: Cornea (transparent front) → Iris (controls pupil size) → Pupil (aperture) → Convex Crystalline Lens → Retina (screen with Rods for dim light and Cones for bright light/colour) → Optic Nerve → Blind Spot',
      'Persistence of Vision: Visual impression remains on the retina for about 1/16th of a second, enabling the perception of smooth motion in movies (24 frames/sec)',
      'Braille System: Tactile reading and writing system for visually challenged persons invented by Louis Braille (1821), utilizing 63 embossed dot patterns'
    ],
    detailedNotes: `### NCERT Class 8 Science Notes: Light

1. **The Laws of Reflection**:
   - When a beam of light strikes a polished planar surface:
     $$\\angle i = \\angle r$$
   - The incident ray, the reflected ray, and the perpendicular normal line drawn at the point of incidence all reside within the same geometric plane.

2. **Structure and Physiology of the Human Eye**:
   - **Cornea**: Tough, transparent spherical front covering that protects internal structures and provides initial light refraction.
   - **Iris & Pupil**: The coloured diaphragm (iris) automatically adjusts the aperture of the dark central opening (pupil), constricting in bright light and expanding in darkness.
   - **Lens & Ciliary Muscles**: The flexible convex crystalline lens changes curvature via ciliary muscles to focus near or distant objects onto the retina.
   - **Retina**: Photoreceptive layer containing:
     - *Cones*: Sensitive to bright illumination; detect colour.
     - *Rods*: Sensitive to dim light; detect shapes and shades.
   - **Blind Spot**: Junction of optic nerve and retina where no photoreceptors exist; light falling here is undetected.

3. **Multiple Reflections and Kaleidoscopes**:
   - When two mirrors are arranged at an angle $\\theta$:
     $$n = \\frac{360^\\circ}{\\theta} - 1$$
   - In a kaleidoscope, three rectangular mirror strips inclined at $60^\\circ$ form hexagonal symmetrical patterns from coloured glass pieces.`,
    ncertDefinitions: [
      {
        term: 'Dispersion',
        definition: 'The optical phenomenon of splitting of white light into its constituent seven spectral colours when passing through a refracting medium.',
        context: 'NCERT Science Class 8 Chapter 13, Section 13.5'
      },
      {
        term: 'Persistence of Vision',
        definition: 'The physiological phenomenon wherein the visual image formed on the human retina persists for about 1/16th of a second after the removal of the visual stimulus.',
        context: 'NCERT Science Class 8 Chapter 13, Section 13.7'
      }
    ],
    formulas: [
      {
        name: 'Law of Reflection',
        formula: '\\angle i = \\angle r',
        description: 'Angle of incidence equals angle of reflection relative to the normal.'
      },
      {
        name: 'Multiple Reflections Formula',
        formula: 'n = \\frac{360^\\circ}{\\theta} - 1',
        description: 'Number of images n formed between two plane mirrors inclined at an angle θ in degrees.'
      }
    ],
    sampleQuestions: [
      'State the two fundamental Laws of Reflection and verify them with a labelled diagram.',
      'Explain the role of the Iris and Pupil in regulating the amount of light entering the human eye.',
      'Calculate the number of images formed when an object is placed between two plane mirrors inclined at an angle of 45°.'
    ],
    hotsQuestions: [
      {
        question: 'Why do nocturnal animals like owls see extraordinarily well in dark nights but are virtually blinded by daylight, whereas eagles see sharply only in daylight?',
        reasoning: 'The retina of an owl possesses an exceptionally large number of Rod photoreceptor cells that have extreme sensitivity to minute amounts of dim light, coupled with very few Cone cells. In bright daylight, this huge density of rods becomes completely saturated and overwhelmed. In contrast, eagles possess mostly Cones for high-resolution daylight visual acuity and colour discrimination, but lack sufficient Rods to see in the dark.',
        ncertConcept: 'Photoreceptor Specialization: Rods vs Cones Density'
      }
    ]
  }
];
