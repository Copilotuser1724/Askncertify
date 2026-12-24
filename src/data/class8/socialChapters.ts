import { NCERTChapter } from '../../types';

// =========================================================================
// NCERT CLASS 8 SOCIAL SCIENCE - LATEST CURRICULUM (2025-26 & 2026-27)
// Comprehensive syllabus covering History, Geography, and Civics
// =========================================================================

export const CLASS_8_SOCIAL_CHAPTERS: NCERTChapter[] = [
  // --- GEOGRAPHY: RESOURCES AND DEVELOPMENT ---
  {
    id: 'c8-soc-1',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 1,
    part: 'Geography',
    title: 'Resources',
    summary: 'Utility and value of resources, classification into Natural, Human-made, and Human resources, renewable vs non-renewable resources, and principles of sustainable development.',
    keyConcepts: [
      'Resource concept: Anything that satisfies human needs and possesses utility and economic value',
      'Classification of resources: Natural, Human-made, and Human resources',
      'Renewable resources (solar, wind, water) vs Non-renewable resources (coal, petroleum, natural gas with limited stock)',
      'Distribution factors: Physical factors like terrain, climate, and altitude',
      'Human Resource Development: Improving people\'s skills through education and healthcare to create more resources',
      'Sustainable Development: Carefully utilizing resources so current needs are met without compromising future generations'
    ],
    detailedNotes: `### NCERT Class 8 Geography Notes: Resources

1. **Classification of Resources**:
   - **Natural Resources**: Drawn directly from nature and used without much modification (air we breathe, water in rivers, soils, minerals).
     - *Renewable*: Replenished quickly by nature (solar, wind, water, forests).
     - *Non-Renewable*: Limited reserves; take thousands of years to renew once depleted (coal, petroleum, natural gas).
   - **Human-Made Resources**: Natural substances become resources only when their original form is transformed by human technology (iron ore transformed into steel to make bridges, roads, vehicles).
   - **Human Resources**: The quantity and abilities (mental and physical) of the people. Skilled and educated human beings transform physical materials into valuable assets.

2. **Principles of Sustainable Development**:
   - Respect and care for all forms of life.
   - Improve the quality of human life.
   - Conserve Earth's vitality and biodiversity.
   - Minimize the depletion of natural resources.
   - Enable communities to care for their own environment.`,
    ncertDefinitions: [
      {
        term: 'Resource',
        definition: 'Anything that can be used to satisfy a human need, possessing utility, usability, and value.',
        context: 'NCERT Geography Class 8 Chapter 1, Section 1.1'
      },
      {
        term: 'Sustainable Development',
        definition: 'Carefully utilising resources so that besides meeting the requirements of the present, it also takes care of future generations.',
        context: 'NCERT Geography Class 8 Chapter 1, Section 1.3'
      }
    ],
    sampleQuestions: [
      'Why are resources distributed unequally over the earth?',
      'What is sustainable development? State three basic principles to achieve it.',
      'Why are human beings considered the most vital resource?'
    ],
    hotsQuestions: [
      {
        question: 'Why does a substance have resource value in one historical era or region, but not in another?',
        reasoning: 'A physical substance possesses resource value only when human society possesses the technological knowledge, economic need, and extraction capability to utilize it. For instance, crude oil under desert sands had no resource value to ancient nomads, but with the invention of internal combustion engines and petroleum refining, it became the world\'s most prized energy resource.',
        ncertConcept: 'Dynamic Value and Technological Determinants of Resources'
      }
    ]
  },
  {
    id: 'c8-soc-2',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 2,
    part: 'Geography',
    title: 'Land, Soil, Water, Natural Vegetation and Wildlife',
    summary: 'Land use patterns, soil formation factors, soil degradation and conservation methods, freshwater distribution, rainwater harvesting, and forest ecosystems.',
    keyConcepts: [
      'Land use: Determined by physical factors (topography, soil, climate, minerals) and human factors (population density, technology)',
      'Common Property Resources (CPR) vs Private land',
      'Soil profile: Topsoil with humus and vegetation, Subsoil with sand/silt/clay, Weathered rock material, Parent rock',
      'Factors of soil formation: Parent rock, Climate (temperature, rainfall), Relief, Flora/fauna/microorganisms, and Time',
      'Soil conservation methods: Mulching, Contour barriers, Rock dams, Terrace farming, Intercropping, Contour ploughing, Shelter belts',
      'Freshwater crisis: Only 2.7% of Earth\'s water is fresh, and nearly 70% is trapped in ice sheets and glaciers; only 1% is accessible',
      'Rainwater Harvesting: Collecting rainwater from rooftops to recharge underground aquifers',
      'CITES (Convention on International Trade in Endangered Species): International treaty protecting wild animals and plants from commercial exploitation'
    ],
    detailedNotes: `### NCERT Class 8 Geography Notes: Land, Soil, Water, Vegetation and Wildlife

1. **Soil Formation and Conservation**:
   - Soil is the thin layer of grainy substance covering Earth's surface. It takes hundreds of years to make just one centimetre of soil!
   - **Factors of Soil Formation**:
     - *Parent Rock*: Determines colour, texture, chemical properties, and mineral content.
     - *Climate*: Temperature and rainfall determine rate of weathering and humus formation.
     - *Relief*: Altitude and slope determine accumulation of soil.
   - **Soil Conservation Techniques**:
     - *Terrace Farming*: Broad flat steps built on steep slopes to reduce surface run-off and erosion.
     - *Contour Ploughing*: Ploughing parallel to contours of a hill slope to create a natural barrier.
     - *Shelter Belts*: Rows of trees planted in coastal and dry areas to break wind velocity.
     - *Mulching*: Covering bare ground between crops with organic straw to retain moisture.

2. **Water Resource Management**:
   - Water can neither be added nor subtracted from the earth; its total volume remains constant through the hydrological cycle.
   - **Rainwater Harvesting**: Technique of collecting rainwater directly from roofs and surface catchments and storing it in underground tanks or pits to replenish groundwater tables.`,
    ncertDefinitions: [
      {
        term: 'Weathering',
        definition: 'The natural breaking up and decay of exposed rocks by temperature changes, frost action, plants, animals, and human activity.',
        context: 'NCERT Geography Class 8 Chapter 2, Section 2.2'
      },
      {
        term: 'Rainwater Harvesting',
        definition: 'The process of collecting rainwater from roof tops and directing it to an appropriate location where it is stored for future use or recharged into groundwater.',
        context: 'NCERT Geography Class 8 Chapter 2, Section 2.3'
      }
    ],
    sampleQuestions: [
      'Name any three factors that determine soil formation.',
      'Explain four modern techniques adopted for soil conservation in hilly and coastal regions.',
      'What are the primary causes of water scarcity across the globe?'
    ],
    hotsQuestions: [
      {
        question: 'Why is drip irrigation and contour ploughing critical for sustainable agriculture on undulating terrain and arid tracts?',
        reasoning: 'On undulating terrain, conventional furrow or flood irrigation creates rapid downhill surface runoff that carries away fertile topsoil and leaches vital nutrients. Contour ploughing creates horizontal water barriers that slow runoff and allow water to percolate gently. In arid tracts, high evaporation rates cause high water loss; drip irrigation supplies water directly to plant root zones drop by drop, eliminating evaporation and surface runoff.',
        ncertConcept: 'Soil Erosion Mitigation and Precision Hydrology'
      }
    ]
  },
  {
    id: 'c8-soc-3',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 3,
    part: 'Geography',
    title: 'Agriculture',
    summary: 'Economic sectors, farm systems, subsistence vs commercial farming, major crops (rice, wheat, millets, cotton, jute), and agricultural development comparisons (India vs USA).',
    keyConcepts: [
      'Economic activities: Primary (agriculture, fishing), Secondary (manufacturing, baking bread), Tertiary (services, transport, banking)',
      'Farm System inputs (seeds, fertilisers, machinery, labour), processes (ploughing, sowing, spraying), and outputs (crops, wool, dairy)',
      'Subsistence Farming: Primitive subsistence (shifting cultivation, nomadic herding) vs Intensive subsistence (small plots, high labour, multiple crops/year)',
      'Commercial Farming: Commercial grain farming, Mixed farming, and Plantations (tea, coffee, rubber grown over extensive estates)',
      'Major Food Crops: Rice (high temp, high humidity, alluvial clayey soil), Wheat (moderate temp, well-drained loamy soil), Millets/Coarse grains (Jowar, Bajra, Ragi on sandy soils)',
      'Fibre Crops: Cotton (black/alluvial soil, 210 frost-free days) and Jute ("Golden Fibre", alluvial soil, high rainfall)',
      'Comparative Agricultural Case Study: Small fragmented family farms in India (Munna Lal in Ghazipur, UP) vs large mechanized corporate agribusiness in USA (Joe Horan in Iowa, 300 hectares)'
    ],
    detailedNotes: `### NCERT Class 8 Geography Notes: Agriculture

1. **Classification of Agricultural Systems**:
   - **Intensive Subsistence Farming**: Practised in densely populated regions of South, Southeast, and East Asia. Farmers cultivate small plots of land using simple tools and intensive family labour, harvesting two or three crops annually.
   - **Commercial Grain Farming & Agribusiness**: Crops grown for sale in commercial markets. Characterized by large capital investment, expansive farm sizes (hundreds of hectares), and heavy mechanization (combine harvesters, tractors).
   - **Plantations**: A single cash crop (tea, coffee, sugarcane, rubber, cotton) is cultivated on a vast estate using migrant labour and modern processing factories on or near the estate.

2. **Major Cash and Food Crops**:
   - **Rice**: Staple diet of the tropical and sub-tropical world. Requires high temperatures ($>25^\\circ\\text{C}$), high humidity, and annual rainfall over $100\\text{ cm}$. Grows best in clayey alluvial soil that retains water.
   - **Wheat**: Requires moderate temperatures and rainfall during growing season and bright sunshine at harvest. Thrives in well-drained loamy soils.
   - **Cotton**: Requires high temperature, light rainfall, 210 frost-free days, and bright sunshine. Grows best on black cotton soil (Regur) and alluvial soils.`,
    ncertDefinitions: [
      {
        term: 'Agriculture',
        definition: 'The primary economic science and art of cultivating the soil, growing crops, and raising livestock.',
        context: 'NCERT Geography Class 8 Chapter 3, Section 3.1'
      },
      {
        term: 'Plantation',
        definition: 'A type of commercial farming where a single cash crop like tea, coffee, rubber, or sugarcane is grown over a large area requiring large capital and migrant labour.',
        context: 'NCERT Geography Class 8 Chapter 3, Section 3.2'
      }
    ],
    sampleQuestions: [
      'Differentiate between subsistence farming and commercial farming.',
      'State the climatic and soil conditions required for the successful cultivation of rice and cotton.',
      'Compare farming practices in a small village in India with commercial farm practices in the USA.'
    ],
    hotsQuestions: [
      {
        question: 'Why do farms in the USA produce much higher yields per worker, while farms in India often achieve higher yield per unit of land?',
        reasoning: 'In the USA, farms are vast (averaging 250–300 hectares) and operated with high mechanization, automated soil sensors, GPS-guided tractors, and planes for spraying fertilizers, resulting in high output per worker. In India, agricultural land is fragmented into small plots due to inheritance laws, but high population density leads to intensive multi-cropping and continuous family labour, maximizing output per hectare despite lower labor productivity.',
        ncertConcept: 'Land Holding Fragmentation vs Mechanized Agribusiness Productivity'
      }
    ]
  },
  {
    id: 'c8-soc-4',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 4,
    part: 'Geography',
    title: 'Industries',
    summary: 'Classification of industries by raw material, size, and ownership, industrial systems, industrial regions of the world, iron and steel industry (Jamshedpur vs Pittsburgh), and information technology (Bengaluru vs Silicon Valley).',
    keyConcepts: [
      'Secondary economic activities: Manufacturing and processing raw materials into finished goods of higher value',
      'Classification by Raw Material: Agro-based (food processing, textiles), Mineral-based (iron & steel), Marine-based (fish oil), Forest-based (paper, furniture)',
      'Classification by Size: Small-scale (cottage, handicrafts, low capital) vs Large-scale (automobiles, heavy machinery, high capital)',
      'Classification by Ownership: Private sector, Public sector (SAIL, BHEL), Joint sector (Maruti Suzuki), Co-operative sector (Amul, Sudha Dairy)',
      'Industrial System: Inputs (raw materials, labour, land, transport, power) → Processes (refining, fabricating) → Outputs (finished product and profit)',
      'Major World Industrial Regions: Eastern North America, Western/Central Europe, Eastern Europe, and Eastern Asia',
      'Comparative Study 1: Iron and Steel at Jamshedpur (TISCO founded by Jamsetji Tata in 1907 near Subarnarekha river) vs Pittsburgh (USA steel capital near Appalachian coal and Great Lakes iron)',
      'Comparative Study 2: Silicon Plateau (Bengaluru, Karnataka) vs Silicon Valley (Santa Clara, California) based on tech talent, pleasant climate, and venture capital'
    ],
    detailedNotes: `### NCERT Class 8 Geography Notes: Industries

1. **Locational Factors of Industries**:
   - Availability of raw materials, cheap and skilled labour, abundant freshwater, uninterrupted power supply, capital, market access, and efficient transport networks.

2. **Iron and Steel: The Backbone of Modern Industry**:
   - It is a mineral-based feeder industry whose products are used as raw materials for other industries.
   - **Smelting Process**: Iron ore, coking coal, and limestone are heated in a blast furnace to molten state, oxidized, and refined into steel.
   - Steel is tough, easily shaped, welded, or rolled. Adding small amounts of nickel, chromium, or manganese creates stainless alloys that resist rust.

3. **Information Technology Hubs**:
   - Bengaluru has the highest number of engineering colleges and research institutions in India, coupled with a pleasant year-round climate.
   - Silicon Valley in California pioneered semiconductor and microchip research near Stanford University. Both regions benefit from strong venture capital, intellectual property frameworks, and tech talent pools.`,
    ncertDefinitions: [
      {
        term: 'Smelting',
        definition: 'The chemical process of extracting a pure metal from its mineral ore by heating beyond the melting point in a blast furnace.',
        context: 'NCERT Geography Class 8 Chapter 4, Section 4.2'
      },
      {
        term: 'Cottage Industries',
        definition: 'Small-scale household manufacturing industries where products are crafted by hand by artisans using local raw materials and minimal capital.',
        context: 'NCERT Geography Class 8 Chapter 4, Section 4.1'
      }
    ],
    sampleQuestions: [
      'Classify industries on the basis of ownership with one example of each.',
      'Why is the iron and steel industry called the basic or backbone industry of modern industrial development?',
      'Discuss the factors that led to Bengaluru becoming the Silicon Valley of India.'
    ],
    hotsQuestions: [
      {
        question: 'Why did early iron and steel plants locate near coalfields, while modern integrated steel plants prefer coastal deep-water ports?',
        reasoning: 'Historically, producing one tonne of steel required several tonnes of coking coal and iron ore. Because coal was bulky and transport expensive, mills were built near coalfields (e.g. Ruhr in Germany, Pittsburgh in USA). Modern steelmaking is more energy-efficient and relies on imported high-grade iron ore and global scrap metal, making coastal deep-water ports cheaper for ocean shipping.',
        ncertConcept: 'Transport Geography and Historical Shifts in Industrial Locational Advantage'
      }
    ]
  },
  {
    id: 'c8-soc-5',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 5,
    part: 'Geography',
    title: 'Human Resources',
    summary: 'Population distribution, population density, factors affecting population distribution, population change (birth rate, death rate, migration), population growth rates, and population pyramids.',
    keyConcepts: [
      'Human beings as the ultimate resource: Skilled, educated, and healthy people develop societies and economies',
      'Population Distribution: Extremely uneven; over 90% of world population lives on 30% of land surface; crowded river valleys of South Asia vs sparse polar/desert regions',
      'Population Density: Number of people living in unit area of Earth\'s surface (average world density ≈ 54 persons/km²; India ≈ 382 persons/km²)',
      'Factors influencing population distribution: Geographical (topography, climate, soil, water, minerals) and Social/Cultural/Economic (employment, industrial cities)',
      'Population Change: Natural growth rate = Birth rate - Death rate; Migration (Emigrants leaving vs Immigrants arriving)',
      'Population Pyramid (Age-Sex Pyramid): Graphical representation of age cohorts and male/female distribution',
      'Pyramid Types: Expanding young population (Kenya: broad base, high birth and infant death rate), Contracting/Aging population (Japan: narrow base, low birth and death rate), Stable population (Australia/USA)'
    ],
    detailedNotes: `### NCERT Class 8 Geography Notes: Human Resources

1. **Demographic Dynamics**:
   - **Birth Rate**: Number of live births per 1,000 people in a year.
   - **Death Rate**: Number of deaths per 1,000 people in a year.
   - **Migration**: Movement of people in and out of an area.
   - The world population reached 1 billion in 1804, 3 billion in 1959, and exploded past 6 billion by 1999, driven by modern medical advances, sanitation, and food security that lowered infant and maternal mortality.

2. **Analysis of Population Pyramids**:
   - The shape of the population pyramid reflects the demographic story of a nation:
     - **Broad Base and Rapidly Tapering Top**: High birth rates, but high infant and childhood mortality; indicates a young population with a high dependency ratio (e.g., Kenya).
     - **Broad Middle and Narrow Base**: Low birth rates and low death rates; high proportion of working-age adults and aging elderly (e.g., Japan).`,
    ncertDefinitions: [
      {
        term: 'Population Density',
        definition: 'The average number of people living in a unit area of the earth’s surface, normally expressed as persons per square kilometre.',
        context: 'NCERT Geography Class 8 Chapter 5, Section 5.1'
      },
      {
        term: 'Population Pyramid',
        definition: 'A graphical diagram showing the total population divided into various age groups and the percentage of males and females in each group.',
        context: 'NCERT Geography Class 8 Chapter 5, Section 5.3'
      }
    ],
    sampleQuestions: [
      'What are the three main components that determine population change in any country?',
      'Explain how the shape of a population pyramid reveals the socio-economic status and future workforce of a nation.',
      'Why are river plains and deltaic regions across the world the most densely populated habitats?'
    ],
    hotsQuestions: [
      {
        question: 'Why is an expanding youth population both a demographic dividend and a potential crisis for a developing nation?',
        reasoning: 'A large proportion of young working-age individuals (broad middle in the pyramid) provides a "demographic dividend"—a large, energetic workforce with fewer elderly dependents. However, if the state fails to provide quality education, healthcare, technical training, and productive employment, this advantage can lead to widespread unemployment, poverty, and social unrest.',
        ncertConcept: 'Demographic Dividend vs Youth Unemployment Dependencies'
      }
    ]
  },

  // --- HISTORY: OUR PASTS - III ---
  {
    id: 'c8-soc-6',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 6,
    part: 'History',
    title: 'From Trade to Territory: The Company Establishes Power',
    summary: 'Arrival of European trading companies, the English East India Company’s royal charter from Queen Elizabeth I (1600), Battle of Plassey (1757), Battle of Buxar (1764), Diwani rights of Bengal, Subsidiary Alliance, and Doctrine of Lapse.',
    keyConcepts: [
      'Charter of 1600: Queen Elizabeth I granted EIC exclusive monopoly to trade with the East',
      'Mercantile Trade Rivalry: Portuguese (Vasco da Gama reached Calicut in 1498), Dutch, French, and British fought naval battles to monopolize spices (pepper, cloves, cardamom, cinnamon)',
      'Battle of Plassey (1757): Robert Clive conspired with Mir Jafar to defeat Nawab Sirajuddaulah of Bengal; marked the beginning of British territorial rule in India',
      'Battle of Buxar (1764) & Diwani Rights (1765): Mughal Emperor Shah Alam II granted the Company the Diwani (revenue administration) of Bengal, Bihar, and Orissa',
      'Subsidiary Alliance: Formulated by Lord Wellesley; Indian rulers could not maintain independent armed forces and had to pay for Company troops or forfeit territory (e.g. Awadh, Hyderabad)',
      'Tipu Sultan – The Tiger of Mysore: Four Anglo-Mysore wars (1767–99); Tipu modernized army with French help and rocket artillery; fell defending Seringapatam in 1799',
      'Doctrine of Lapse: Devised by Lord Dalhousie; if an Indian ruler died without a natural male heir, his kingdom "lapsed" to the British (annexed Satara, Sambalpur, Udaipur, Nagpur, Jhansi)'
    ],
    detailedNotes: `### NCERT Class 8 History Notes: From Trade to Territory

1. **Transformation from Merchant to Sovereign**:
   - The British arrived as a tiny trading venture seeking spices and textiles.
   - After the **Battle of Plassey (1757)** and **Battle of Buxar (1764)**, the Company secured the **Diwani of Bengal (1765)**.
   - This was a turning point: revenue extracted from Bengal's peasantry was used to purchase Indian silk and cotton for export to Britain, finance military campaigns, and build British administrative headquarters, ending the inflow of gold and silver from Britain.

2. **Instruments of Colonial Territorial Expansion**:
   - **Subsidiary Alliance**: Devised by Lord Wellesley (Governor-General 1798–1805). Rulers were forced to house a British Resident and subsidize Company troops. Failure to pay resulted in annexation (e.g., Nawab of Awadh had to surrender half his territory in 1801).
   - **Doctrine of Lapse**: Lord Dalhousie (1848–1856) decreed that adopted sons of rulers could inherit only private ancestral property, not royal governance. Consequently, Satara (1848), Sambalpur (1850), Udaipur (1852), Nagpur (1853), and Jhansi (1854) were annexed.`,
    ncertDefinitions: [
      {
        term: 'Mercantile',
        definition: 'A business enterprise that makes profit primarily through trade, buying goods cheap and selling them at higher prices.',
        context: 'NCERT History Class 8 Chapter 2, Section 2.1'
      },
      {
        term: 'Doctrine of Lapse',
        definition: 'A colonial annexation policy devised by Lord Dalhousie stating that if an Indian ruler died without a natural male heir, his kingdom would automatically lapse into Company territory.',
        context: 'NCERT History Class 8 Chapter 2, Section 2.5'
      }
    ],
    sampleQuestions: [
      'What were the primary causes and historical consequences of the Battle of Plassey (1757)?',
      'Explain the terms and conditions of Lord Wellesley\'s Subsidiary Alliance system.',
      'How did the acquisition of the Diwani of Bengal benefit the English East India Company?'
    ],
    hotsQuestions: [
      {
        question: 'How did the British East India Company use legalistic doctrines like the Subsidiary Alliance and Doctrine of Lapse to annex Indian states without direct military invasion?',
        reasoning: 'Rather than launching costly military offensives, the Company used legalistic frameworks to exploit internal succession disputes and financial vulnerabilities. The Subsidiary Alliance forced states into heavy debt through upkeep costs for British regiments and posted Residents who intervened in court politics. The Doctrine of Lapse ignored traditional Hindu adoption customs, allowing the Company to annex prosperous states on legalistic grounds without declaring war.',
        ncertConcept: 'Diplomatic Encirclement and Legalist Imperial Annexation'
      }
    ]
  },
  {
    id: 'c8-soc-7',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 7,
    part: 'History',
    title: 'The Rise of the Marathas',
    summary: 'Chhatrapati Shivaji Maharaj, Hindavi Swarajya concept, guerrilla warfare (Ganimi Kawa), the Ashtapradhan administrative council, Chauth and Sardeshmukhi revenue systems, the Peshwas (Baji Rao I), and the Third Battle of Panipat (1761).',
    keyConcepts: [
      'Chhatrapati Shivaji Maharaj (1630–1680): Founder of the Maratha Empire and visionary of Hindavi Swarajya (self-rule)',
      'Military Strategy: Fort architecture, naval fleet (Father of the Indian Navy), and Ganimi Kawa (guerrilla tactics utilizing rugged Sahyadri hill geography)',
      'Ashtapradhan: Shivaji\'s council of eight ministers including the Peshwa (Prime Minister), Amatya (Finance), and Senapati (Commander-in-Chief)',
      'Revenue Systems: Chauth (one-fourth of land revenue paid to avoid Maratha raids) and Sardeshmukhi (additional 10% levy claimed as hereditary head)',
      'The Peshwa Era: Under Peshwa Balaji Vishwanath and Peshwa Baji Rao I (famed for rapid cavalry warfare), the Marathas expanded across Gujarat, Malwa, and Bundelkhand',
      'Third Battle of Panipat (1761): Decisive clash between Ahmad Shah Abdali of Afghanistan and the Maratha army under Sadashivrao Bhau; halted Maratha imperial advance towards Delhi'
    ],
    detailedNotes: `### NCERT Class 8 History Notes: The Rise of the Marathas

1. **Foundation of Swarajya by Chhatrapati Shivaji Maharaj**:
   - Shivaji challenged the hegemony of the Bijapur Sultanate and the Mughal Emperor Aurangzeb.
   - Built an impregnable network of hill forts (Torna, Raigad, Sinhagad, Pratapgad) and established a maritime naval armada based at Sindhudurg and Vijaydurg.
   - **Coronation (1674)**: Crowned as *Chhatrapati* at Raigad Fort, proclaiming a sovereign state governed by Hindu ethical principles while ensuring complete religious tolerance for Muslim subjects.

2. **Administrative Excellence and Military Innovations**:
   - **Ashtapradhan Mandal**: Eight-minister cabinet overseeing civil, diplomatic, military, and financial governance directly under the Chhatrapati.
   - **Ganimi Kawa**: Asymmetric guerrilla warfare where light, agile cavalry struck Mughal supply lines and retreated into mountain terrain before heavy enemy artillery could mobilize.

3. **Panipat (1761) and Resurgence**:
   - Maratha expansion into Punjab brought them into direct conflict with Afghan conqueror Ahmad Shah Abdali.
   - The Third Battle of Panipat (January 14, 1761) resulted in massive casualties for the Marathas, but under Mahadji Shinde and Nana Fadnavis, Maratha authority was restored over North and Central India by the 1770s.`,
    ncertDefinitions: [
      {
        term: 'Chauth',
        definition: 'A tax amounting to one-fourth (25%) of the assessed land revenue collected by the Marathas from neighbouring non-Maratha territories in exchange for protection from raids.',
        context: 'NCERT History Class 8 Chapter 3, Section 3.2'
      },
      {
        term: 'Ashtapradhan',
        definition: 'The council of eight prominent ministers appointed by Chhatrapati Shivaji Maharaj to administer the civil and military affairs of the Maratha Empire.',
        context: 'NCERT History Class 8 Chapter 3, Section 3.1'
      }
    ],
    sampleQuestions: [
      'Describe the military and naval strategies employed by Chhatrapati Shivaji Maharaj to resist the Mughal Empire.',
      'Explain the significance of the Chauth and Sardeshmukhi taxes in Maratha administration.',
      'What were the major historical causes and outcomes of the Third Battle of Panipat in 1761?'
    ],
    hotsQuestions: [
      {
        question: 'How did geographical features of the Western Ghats (Sahyadris) shape the guerrilla warfare tactics (Ganimi Kawa) of Shivaji Maharaj against the vast Mughal armies?',
        reasoning: 'The rugged, forested Western Ghats with deep ravines, narrow mountain passes, and precipitous hilltops were unsuited to heavy Mughal artillery, supply wagons, and large cavalry columns. Shivaji built self-sustaining hill forts along these ridges and trained light cavalry and infantry drawn from local Mavala peasants. These troops knew every mountain trail, ambushed Mughal columns in narrow gorges, and vanished into hill sanctuaries before the enemy could organize a counter-attack.',
        ncertConcept: 'Terrain-Adapted Asymmetric Warfare in Military History'
      }
    ]
  },
  {
    id: 'c8-soc-8',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 8,
    part: 'History',
    title: 'Ruling the Countryside and Tribal Societies',
    summary: 'Colonial land revenue settlements (Permanent Settlement, Mahalwari, Ryotwari), commercialization of agriculture (Indigo and Opium), the Indigo Rebellion (Blue Rebellion of 1859), and tribal uprisings (Birsa Munda).',
    keyConcepts: [
      'Permanent Settlement of Bengal (1793): Introduced by Lord Cornwallis; Rajas and Taluqdars recognized as Zamindars collecting fixed, non-negotiable rent from peasants',
      'Mahalwari System: Devised by Holt Mackenzie (1822) in North-Western Provinces; revenue assessed village by village (Mahal) and collected by village headmen',
      'Ryotwari System (Munro System): Devised by Thomas Munro in Madras and Bombay; revenue settled directly with the cultivating cultivators (ryots)',
      'Commercial Cash Crops: British forced cultivation of Indigo (for European cloth dyes) and Opium (smuggled into China to finance tea trade)',
      'Nij and Ryoti Indigo cultivation systems; vicious cycle of advance loans, forced contracts, and depleted peasant soils',
      'The Blue Rebellion (1859): Bengal ryots refused to grow indigo, attacked planters\' factories (kachehris), and forced the Indigo Commission (1860) to declare planters coercive',
      'Tribal Societies and the Forest Laws: British classified forests as "Reserved Forests", banning shifting cultivation (jhum) and gathering of minor forest produce',
      'Birsa Munda and the Ulgulan: Munda rebellion in Chhotanagpur against British forest laws, moneylenders (mahajans), and dikus (outsiders)'
    ],
    detailedNotes: `### NCERT Class 8 History Notes: Ruling the Countryside and Tribal Societies

1. **Colonial Land Revenue Settlements**:
   - **Permanent Settlement (1793)**: Fixed the revenue demand perpetually. If a Zamindar failed to pay on the due date, his estate was auctioned. Peasants were reduced to tenants on their own lands with no security of tenure.
   - **Ryotwari System**: In the South, where there were no traditional zamindars, the British assessed land revenue directly on the cultivators (*ryots*). The high assessments forced peasants into heavy debt.

2. **The Blue Rebellion (1859)**:
   - In March 1859, thousands of ryots in Bengal refused to take cash advances to plant indigo.
   - Peasants attacked planters with bows, spears, and clay pots. Indian magistrates and Bengali intellectuals rallied in support.
   - The government appointed an **Indigo Commission**, which ruled that indigo cultivation was not profitable for the ryots, protecting them from compulsory planting.

3. **Birsa Munda and the Munda Rebellion**:
   - Birsa urged the Mundas to give up liquor, clean their villages, and resist Christian missionaries, Hindu landlords, and British administrators (*dikus*).
   - The uprising sought to establish a *Munda Raj*. Following Birsa\'s death in 1900, the British enacted the **Chotanagpur Tenancy Act (1908)** to protect tribal land from easy transfer to non-tribals.`,
    ncertDefinitions: [
      {
        term: 'Ryot',
        definition: 'An Indian peasant cultivator who held hereditary rights to cultivate agricultural land under colonial revenue administration.',
        context: 'NCERT History Class 8 Chapter 4, Section 4.1'
      },
      {
        term: 'Dikus',
        definition: 'A term used by tribal communities like the Mundas and Santhals to describe exploitative outsiders, including British officials, zamindars, and moneylenders.',
        context: 'NCERT History Class 8 Chapter 4, Section 4.3'
      }
    ],
    sampleQuestions: [
      'Compare the key features of the Permanent Settlement with the Ryotwari System.',
      'What were the causes and consequences of the Blue Rebellion of 1859 in Bengal?',
      'Why did tribal communities in Chhotanagpur rebel under the leadership of Birsa Munda?'
    ],
    hotsQuestions: [
      {
        question: 'Why did the British colonial state classify forests into "Reserved Forests", and how did this disrupt the traditional economy and cultural identity of tribal societies?',
        reasoning: 'The British required timber for railway sleeper tracks and Royal Navy shipbuilding. By declaring timber-rich forests "Reserved", they criminalized traditional tribal practices like jhum (shifting cultivation), grazing, and collecting fuel wood. This displaced forest communities into bonded labour for tea plantations and mines, destroying their self-sufficient barter economy and spiritual connection to ancestral lands.',
        ncertConcept: 'Forest Enclosure and Subjugation of Indigenous Subsistence'
      }
    ]
  },
  {
    id: 'c8-soc-9',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 9,
    part: 'History',
    title: 'When People Rebel: 1857 and After',
    summary: 'Causes of the Revolt of 1857 (political, economic, military, religious), the greased cartridge spark, Mangal Pandey at Barrackpore, outbreak at Meerut, Bahadur Shah Zafar as Emperor, key rebellion centers, and the Government of India Act 1858.',
    keyConcepts: [
      'Discontent among Indian Rulers: Annexation of Awadh (1856) on charges of "misgovernance"; pension denial to Nana Saheb; removal of Mughal royal titles',
      'Sepoy Grievances: Unequal pay compared to British soldiers, racial discrimination, General Service Enlistment Act of 1856 (mandatory overseas deployment violating religious taboos)',
      'Peasant & Artisan Ruin: Destructive revenue extraction, loss of ancestral lands, and de-industrialization by imported British machine-made textiles',
      'The Immediate Spark: The new Enfield rifle cartridges greased with cow and pig fat, offending both Hindu and Muslim sepoy religious beliefs',
      'Mangal Pandey: Sepoy of the 34th Bengal Native Infantry hanged at Barrackpore on March 29, 1857, for defying British officers',
      'Outbreak at Meerut (May 10, 1857): Sepoys mutinied, marched to the Red Fort in Delhi, and proclaimed 82-year-old Bahadur Shah Zafar as Emperor of India',
      'Prominent Rebellion Leaders: Rani Lakshmibai of Jhansi, Nana Saheb and Tatya Tope in Kanpur, Begum Hazrat Mahal in Lucknow, Kunwar Singh in Arrah (Bihar), Bakht Khan in Delhi',
      'Consequences & Administrative Changes: End of Company rule; Government of India Act 1858 transferred power to the British Crown under a Secretary of State; Queen Victoria\'s Proclamation'
    ],
    detailedNotes: `### NCERT Class 8 History Notes: When People Rebel: 1857 and After

1. **Origins of the 1857 Uprising**:
   - The revolt was a culmination of a century of accumulated grievances across Indian society.
   - The **Enfield Rifle Cartridge**: Soldiers had to bite off the greased cartridge paper before loading. Rumours that the grease contained cow and pig tallow united Hindu and Muslim soldiers against the British.

2. **Epicentres and Leaders of the Struggle**:
   - **Delhi**: Nominal leadership under Bahadur Shah Zafar; actual military command held by Bakht Khan.
   - **Kanpur**: Nana Saheb (adopted son of Peshwa Baji Rao II) expelled the British garrison. Supported by military general Tatya Tope.
   - **Lucknow**: Begum Hazrat Mahal declared her son Birjis Qadr the Nawab; joined by thousands of Awadh peasants and sepoys.
   - **Jhansi**: Rani Lakshmibai joined forces with Tatya Tope, fighting valiantly after her state was annexed under the Doctrine of Lapse.

3. **Major Administrative Reforms after 1858**:
   - The British East India Company was abolished; the British Crown assumed direct governance.
   - The Governor-General of India was given the title of **Viceroy** (personal representative of the Crown).
   - Rulers were assured their territories would not be annexed, and adoption rights were restored.
   - The proportion of European soldiers in the army was increased, and recruitment from Awadh, Bihar, and Central India was curtailed in favour of Gurkhas, Sikhs, and Pathans.`,
    ncertDefinitions: [
      {
        term: 'Mutiny',
        definition: 'A collective rebellion by soldiers against officers in the army.',
        context: 'NCERT History Class 8 Chapter 5, Section 5.1'
      },
      {
        term: 'Viceroy',
        definition: 'The official representative of the British Crown in India, replacing the title of Governor-General following the Government of India Act of 1858.',
        context: 'NCERT History Class 8 Chapter 5, Section 5.4'
      }
    ],
    sampleQuestions: [
      'What were the major political and military causes of the Revolt of 1857?',
      'Explain how the issue of the greased Enfield rifle cartridges acted as the immediate spark for the uprising.',
      'List the principal constitutional and military changes introduced by the British Crown after suppressing the 1857 revolt.'
    ],
    hotsQuestions: [
      {
        question: 'Why did the British policy of dividing military recruitment along regional, caste, and communal lines ("Martial Races") intensify after the 1857 rebellion?',
        reasoning: 'Prior to 1857, the Bengal Army was drawn largely from high-caste Hindu and Muslim peasants of Awadh and Bihar who shared strong regional and cultural bonds, facilitating coordinated rebellion. Following 1857, the British sought to prevent united Indian military resistance. They classified communities into "martial" and "non-martial" groups, recruiting heavily from Gurkhas, Sikhs, and Pathans who had stayed loyal during the rebellion, and organizing regiments by caste and religion to deter future united mutinies.',
        ncertConcept: 'Divide and Rule Restructuring of the Post-1857 British Indian Army'
      }
    ]
  },
  {
    id: 'c8-soc-10',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 10,
    part: 'History',
    title: 'Women, Caste and Reform',
    summary: 'Social reform movements in 19th-century India, abolition of Sati (Raja Rammohan Roy, 1829), widow remarriage (Ishwar Chandra Vidyasagar), girls\' education (Jyotirao Phule, Savitribai Phule, Begum Rokeya), caste reform (Ghasidas, Periyar, Dr. B.R. Ambedkar).',
    keyConcepts: [
      'Social Injustices in 19th-Century India: Child marriage, Sati, polygamy, purdah system, ban on female literacy, and rigid caste untouchability',
      'Raja Rammohan Roy & Brahmo Samaj: Founded Brahmo Sabha in Calcutta (1828); argued that ancient Sanskrit texts did not sanction Sati; Sati was banned in 1829 under Governor-General William Bentinck',
      'Ishwar Chandra Vidyasagar: Championed widow remarriage using ancient Sanskrit scriptures; British passed the Hindu Widows\' Remarriage Act in 1856; established schools for girls',
      'Women Reformers: Savitribai Phule and Jyotirao Phule opened schools for lower-caste girls in Pune (1848); Begum Rokeya Sakhawat Hossain founded schools for Muslim girls in Patna and Calcutta; Pandita Ramabai established Sharada Sadan for widows',
      'Caste Reform Movements: Satnami movement by Ghasidas in Central India; Shri Narayana Guru in Kerala ("Oru Jathi, Oru Matham, Oru Daivam Manushyanu"); Jyotirao Phule wrote Gulamgiri (1873) and founded Satyashodhak Samaj',
      'Dr. B.R. Ambedkar: Led Temple Entry Movements (1927–1935) at Kalaram temple to dismantle upper-caste monopolies over public spaces and water tanks'
    ],
    detailedNotes: `### NCERT Class 8 History Notes: Women, Caste and Reform

1. **Reforms for Women\'s Emancipation**:
   - **Abolition of Sati (1829)**: Raja Rammohan Roy used textual evidence from Sanskrit scriptures to persuade British authorities that the immolation of widows was a later distortion. Sati was outlawed by law in 1829.
   - **Widow Remarriage**: Ishwar Chandra Vidyasagar\'s persistent advocacy led to the legalization of widow remarriage in 1856. In Telugu-speaking areas of the Madras Presidency, Veerasalingam Pantulu formed an association for widow remarriage.
   - **Education for Girls**: Reformers like Vidyasagar in Calcutta and the Phules in Maharashtra faced fierce social ostracism to establish the first schools for girls.

2. **Struggles Against Caste Oppression**:
   - **Jyotirao Phule and Gulamgiri (1873)**: Phule dedicated his book *Gulamgiri* (Slavery) to the American abolitionists who fought to end Black slavery, drawing an explicit parallel between American slavery and upper-caste oppression of Shudras and Ati-Shudras in India.
   - **E.V. Ramaswamy Naicker (Periyar)**: Founded the **Self-Respect Movement** in Tamil Nadu, asserting that Dalits were the original custodians of Dravidian culture and must free themselves from all religious sanctions that justify caste inequality.
   - **Ambedkar\'s Temple Entry Movement**: Between 1927 and 1935, Dr. Ambedkar led three nonviolent temple entry satyagrahas to prove that public sacred spaces belonged equally to all human beings.`,
    ncertDefinitions: [
      {
        term: 'Sati',
        definition: 'A historical practice in which a widow was coerced or forced to burn herself to death on the funeral pyre of her deceased husband.',
        context: 'NCERT History Class 8 Chapter 6, Section 6.1'
      },
      {
        term: 'Satyashodhak Samaj',
        definition: 'An association founded by social reformer Jyotirao Phule in 1873 to propagate caste equality, social justice, and education for the oppressed castes.',
        context: 'NCERT History Class 8 Chapter 6, Section 6.3'
      }
    ],
    sampleQuestions: [
      'Describe the contributions of Raja Rammohan Roy and Ishwar Chandra Vidyasagar in improving the condition of women in India.',
      'How did Jyotirao Phule justify his criticism of the caste system in his seminal work Gulamgiri?',
      'Why did Dr. B.R. Ambedkar organize temple entry movements during the late 1920s?'
    ],
    hotsQuestions: [
      {
        question: 'Why did early 19th-century social reformers frequently quote ancient religious scriptures to challenge superstitious customs like Sati and child marriage?',
        reasoning: 'In 19th-century orthodox Indian society, socio-religious traditions held immense authority, and direct secular attacks on customs were dismissed as foreign British interference. By searching original Sanskrit and Vedic texts, reformers proved that regressive customs like Sati or bans on widow remarriage had no legitimate sanction in ancient scriptures, but were later corruptions. This allowed them to convince both orthodox scholars and colonial administrators using their own traditional sources.',
        ncertConcept: 'Hermeneutic Strategy of Scriptural Justification in Reform'
      }
    ]
  },
  {
    id: 'c8-soc-11',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 11,
    part: 'History',
    title: 'The Making of the National Movement: 1870s–1947',
    summary: 'Formation of the Indian National Congress (1885), Moderates vs Radicals, Partition of Bengal (1905), Swadeshi Movement, arrival of Mahatma Gandhi (1915), Rowlatt Satyagraha, Jallianwala Bagh (1919), Non-Cooperation Movement, Civil Disobedience (Salt March 1930), Quit India Movement (1942), and Independence with Partition (1947).',
    keyConcepts: [
      'Early Nationalist Awakenings: Arms Act (1878), Vernacular Press Act (1878), and the Ilbert Bill controversy (1883) uniting Indian public opinion',
      'Foundation of Indian National Congress (INC, Dec 1885): Established at Bombay with 72 delegates; A.O. Hume, W.C. Bonnerjee, Dadabhai Naoroji (Drain of Wealth theory)',
      'Moderates (Petiations, resolutions, British sense of justice) vs Radicals ("Swaraj is my birthright and I shall have it" – Bal Gangadhar Tilak, Bipin Chandra Pal, Lala Lajpat Rai)',
      'Partition of Bengal (1905) by Viceroy Curzon: Triggered the Swadeshi and Boycott Movement; bonfire of British cloth, promotion of national schools and industries',
      'Mahatma Gandhi\'s Entry (1915): Principles of Satyagraha and Ahimsa; early victories at Champaran (1917, indigo farmers), Kheda (1918, peasant tax remission), and Ahmedabad (1918, cotton mill strike)',
      'Rowlatt Satyagraha & Jallianwala Bagh Massacre (April 13, 1919): General Dyer opened fire on peaceful gathering in Amritsar; Rabindranath Tagore renounced his Knighthood',
      'Non-Cooperation and Khilafat Movements (1920–22): Boycott of courts, schools, and foreign goods; suspended after Chauri Chaura incident (Feb 1922)',
      'Civil Disobedience Movement & Dandi Salt March (1930): 240-mile march from Sabarmati to Dandi to break the British salt monopoly law',
      'Quit India Movement (August 1942): "Do or Die" call by Gandhi; nationwide mass uprising despite immediate arrest of all Congress leaders'
    ],
    detailedNotes: `### NCERT Class 8 History Notes: The Making of the National Movement

1. **The Phase of Moderate and Radical Nationalism**:
   - **Moderates (1885–1905)**: Believed in constitutional methods, prayers, and petitions. Their major contribution was exposing the **Economic Drain of India** through Dadabhai Naoroji\'s writings (*Poverty and Un-British Rule in India*).
   - **Radicals (Lal-Bal-Pal)**: Emphasized mass mobilization, boycott of foreign cloth, and self-reliance (*Atmashakti*).

2. **The Gandhian Mass Mobilization**:
   - Gandhi transformed the national movement from an elite middle-class forum into a broad-based peasant and working-class movement.
   - **Dandi March (March 12 – April 6, 1930)**: Salt was an everyday necessity taxed heavily by the British, burdening the poorest citizens. Making salt at Dandi was a masterstroke of political symbolism that united Indians of all castes, classes, and creeds.

3. **Towards Partition and Independence**:
   - In 1940, the Muslim League under Muhammad Ali Jinnah passed the Lahore Resolution demanding independent Muslim-majority states.
   - Following the failure of the Cabinet Mission (1946) and the Direct Action Day, Lord Mountbatten announced the partition plan, resulting in the birth of independent India and Pakistan in August 1947.`,
    ncertDefinitions: [
      {
        term: 'Satyagraha',
        definition: 'A philosophy and method of nonviolent resistance developed by Mahatma Gandhi, based on the power of truth and moral soul force.',
        context: 'NCERT History Class 8 Chapter 7, Section 7.2'
      },
      {
        term: 'Swadeshi',
        definition: 'The socio-political practice of relying on indigenous goods and services while boycotting foreign manufactured products to foster national self-reliance.',
        context: 'NCERT History Class 8 Chapter 7, Section 7.1'
      }
    ],
    sampleQuestions: [
      'What were the economic arguments presented by the early Moderates against British rule in India?',
      'Why did Mahatma Gandhi choose the abolition of the Salt Tax as the central issue for launching the Civil Disobedience Movement in 1930?',
      'Describe the significance of the Non-Cooperation Movement and the circumstances leading to its withdrawal in 1922.'
    ],
    hotsQuestions: [
      {
        question: 'Why did Mahatma Gandhi insist on immediately calling off the nationwide Non-Cooperation Movement following the Chauri Chaura incident in February 1922, despite strong protests from other nationalist leaders?',
        reasoning: 'Satyagraha was predicated on complete nonviolence. If a protest turned violent, it gave the colonial government a moral and legal justification to deploy overwhelming armed force against unarmed civilians. At Chauri Chaura, an angry crowd burnt 22 policemen alive inside a police station. Gandhi recognized that the masses had not yet internalized the discipline of nonviolence, and that continuing the agitation would lead to bloody suppression and delegitimize the freedom movement.',
        ncertConcept: 'The Ethical and Strategic Imperative of Nonviolence in Satyagraha'
      }
    ]
  },
  {
    id: 'c8-soc-12',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 12,
    part: 'History',
    title: 'India After Independence',
    summary: 'Challenges of a newly independent nation: rehabilitation of 8 million refugees, integration of 500+ princely states (Sardar Vallabhbhai Patel), framing of the Constitution, linguistic reorganization of states, planning for development (Planning Commission), and Non-Aligned Movement (NAM).',
    keyConcepts: [
      'Immediate Crises of 1947: Resettlement of 8 million refugees from Pakistan, communal violence, and integrating 565 princely states into the Indian Union',
      'Role of Sardar Vallabhbhai Patel: The "Iron Man of India" integrated princely states (Junagadh, Hyderabad, Kashmir) through the Instrument of Accession',
      'Framing of the Constitution: Constituent Assembly headed by Dr. Rajendra Prasad; Drafting Committee chaired by Dr. B.R. Ambedkar; adopted on Nov 26, 1949, came into effect Jan 26, 1950',
      'Key Pillars of the Indian Constitution: Universal Adult Suffrage (guaranteeing every adult voting rights regardless of gender, wealth, or caste), Equality before law, and Affirmative Action (reservations for SC/STs)',
      'Linguistic Reorganisation of States: Martyrdom of Potti Sreeramulu led to creation of Andhra State for Telugu speakers in 1953; States Reorganisation Commission (1956) created linguistic states',
      'Economic Planning: Establishment of the Planning Commission in 1950; mixed economy model combining private enterprise and public-sector heavy industries (Bhilai, Durgapur, Rourkela steel plants and multi-purpose dams like Bhakra Nangal)',
      'Foreign Policy of Non-Alignment (NAM): Led by Jawaharlal Nehru along with Tito (Yugoslavia), Nasser (Egypt), Sukarno (Indonesia), and Nkrumah (Ghana) to avoid joining either Cold War bloc'
    ],
    detailedNotes: `### NCERT Class 8 History Notes: India After Independence

1. **Constitutional Foundations**:
   - The Indian Constitution granted **Universal Adult Suffrage** from its inception, a bold democratic step when even Western democracies had extended voting rights to women and working classes only after decades of struggle.
   - Provided reservations in legislatures and public employment for Scheduled Castes and Scheduled Tribes to redress centuries of historical discrimination.

2. **Linguistic Reorganisation of Indian States**:
   - Although national leaders initially feared linguistic states would cause national disintegration, the creation of linguistic states strengthened Indian unity by recognizing cultural identities within a federal structure.

3. **Non-Aligned Movement (NAM)**:
   - During the Cold War between the USA and the Soviet Union, India formulated a foreign policy of **Non-Alignment**—not of isolationism or neutrality, but of maintaining independence to judge international issues on their merits without becoming a military satellite of superpowers.`,
    ncertDefinitions: [
      {
        term: 'Universal Adult Suffrage',
        definition: 'The constitutional right of all adult citizens of a nation to vote in democratic elections without discrimination based on property, caste, religion, or gender.',
        context: 'NCERT History Class 8 Chapter 8, Section 8.2'
      },
      {
        term: 'Non-Alignment',
        definition: 'A foreign policy principle whereby a nation refuses to formally ally with any military superpower bloc during international conflicts, pursuing an independent global path.',
        context: 'NCERT History Class 8 Chapter 8, Section 8.4'
      }
    ],
    sampleQuestions: [
      'What were the three major challenges confronting the newly born independent India in 1947?',
      'Why did the decision to organize states on a linguistic basis strengthen rather than weaken Indian national unity?',
      'Explain the significance of the Non-Aligned Movement (NAM) in India\'s post-independence foreign policy.'
    ],
    hotsQuestions: [
      {
        question: 'Why did Jawaharlal Nehru and Sardar Patel initially oppose the linguistic reorganisation of states, and what led them to eventually accept it?',
        reasoning: 'In the aftermath of the partition of 1947, Nehru and Patel feared that redrawing state borders along linguistic identities would unleash regional sub-nationalisms that could tear India apart. However, following the 58-day hunger strike and death of Potti Sreeramulu for an Andhra state, mass demonstrations proved that suppressing linguistic aspirations caused greater alienation. By accommodating linguistic identities within federal state borders, the state reinforced unity through democratic inclusion.',
        ncertConcept: 'Federal Accommodation of Linguistic Pluralism'
      }
    ]
  },

  // --- CIVICS: SOCIAL AND POLITICAL LIFE - III ---
  {
    id: 'c8-soc-13',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 13,
    part: 'Civics',
    title: 'The Indian Constitution and Secularism',
    summary: 'Need for a constitution, key features of the Indian Constitution (Federalism, Parliamentary Form of Government, Separation of Powers, Fundamental Rights, Directive Principles), and the concept and practice of Indian Secularism.',
    keyConcepts: [
      'Why a Country Needs a Constitution: Lays down ideals defining the country\'s political system, prevents tyranny of the majority, and protects citizens from arbitrary exercise of power',
      'Federalism: Existence of more than one level of government (Union, State, Panchayati Raj) ensuring localized administration',
      'Parliamentary Form of Government: Executive is accountable to an elected legislature; universal adult franchise guarantees citizens direct role in electing representatives',
      'Separation of Powers: Three distinct organs—Legislature (elected lawmakers), Executive (implements laws), and Judiciary (system of courts resolving disputes)',
      'Fundamental Rights (Conscience of the Constitution): Right to Equality (Art. 14-18), Right to Freedom (Art. 19-22), Right against Exploitation (Art. 23-24), Right to Freedom of Religion (Art. 25-28), Cultural and Educational Rights (Art. 29-30), Right to Constitutional Remedies (Art. 32)',
      'Indian Secularism: The State does not uphold or promote any particular religion as the official state religion; maintains principled distance from all religions while intervening to eradicate regressive practices like untouchability'
    ],
    detailedNotes: `### NCERT Class 8 Civics Notes: The Indian Constitution and Secularism

1. **Key Architectural Features of the Constitution**:
   - **Federalism**: Power is divided between the Centre and States. While states derive autonomy from the Constitution, on national matters of defence and foreign policy, the Union has overriding authority.
   - **Separation of Powers**: Prevents misuse of authority by any single branch. The Legislature makes laws, the Executive implements them, and the Judiciary interprets and enforces them.
   - **Fundamental Rights**: Shield individual citizens against arbitrary and tyrannical state action and protect minorities from majoritarian dominance.

2. **Distinctive Character of Indian Secularism**:
   - Unlike the strict American model of secularism (where state and religion are rigidly separated and cannot touch each other), Indian secularism observes **principled distance**.
   - The Indian state does not have an official religion, but it can intervene in religious practices to uphold human dignity (e.g. outlawing untouchability or triple talaq, and granting religious minorities the right to establish their own educational institutions).`,
    ncertDefinitions: [
      {
        term: 'Secularism',
        definition: 'A political and constitutional principle whereby the state maintains complete neutrality in religious matters, having no official religion and treating all faiths with equal respect.',
        context: 'NCERT Civics Class 8 Chapter 1, Section 1.3'
      },
      {
        term: 'Separation of Powers',
        definition: 'The constitutional doctrine dividing state governance into three independent organs—Legislature, Executive, and Judiciary—to prevent arbitrary exercise of power.',
        context: 'NCERT Civics Class 8 Chapter 1, Section 1.2'
      }
    ],
    sampleQuestions: [
      'Why does a democratic nation require a written Constitution?',
      'Enumerate the six Fundamental Rights enshrined in the Indian Constitution.',
      'How does Indian secularism differ from the American concept of separation between church and state?'
    ],
    hotsQuestions: [
      {
        question: 'Why is Article 32 (Right to Constitutional Remedies) described by Dr. B.R. Ambedkar as the "Heart and Soul of the Indian Constitution"?',
        reasoning: 'Fundamental rights are meaningless declarations unless citizens possess an enforceable legal mechanism to protect them against violation. Article 32 empowers every citizen to directly petition the Supreme Court or High Courts if their fundamental rights are infringed by the state or individuals. The courts can issue constitutional writs (Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari) to enforce these rights, making Article 32 the guardian of all other freedoms.',
        ncertConcept: 'Judicial Enforcement of Constitutional Rights via Prerogative Writs'
      }
    ]
  },
  {
    id: 'c8-soc-14',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 14,
    part: 'Civics',
    title: 'Parliament and the Making of Laws',
    summary: 'Why citizens should decide, role of the Parliament of India (Lok Sabha and Rajya Sabha), how a bill becomes an act, controversial laws, and citizens\' participation in lawmaking.',
    keyConcepts: [
      'Role of Citizens in a Democracy: Voting, public debates, media, and protests ensure government remains accountable to the people',
      'Composition of Parliament (Sansad): The President of India, Rajya Sabha (Council of States, 245 members), and Lok Sabha (House of the People, 543 elected members)',
      'Functions of Parliament: (1) Select the National Executive (Prime Minister and Council of Ministers), (2) Control, Guide, and Inform the Government (Question Hour), (3) Lawmaking',
      'Question Hour: Every parliamentary sitting begins with Question Hour, where MPs question ministers on government policies, exposing corruption and administrative lapses',
      'Legislative Process: Introduction of a Bill (Ordinary/Money) → Three Readings in both Houses → Committee scrutiny → Presidential Assent → Published in the Gazette of India as an Act',
      'Unpopular and Controversial Laws: Laws passed constitutionally that violate fundamental human rights (e.g. Sedition Act of 1870, Rowlatt Act of 1919, Dowry Prohibition amendments, Protection of Women from Domestic Violence Act 2005)'
    ],
    detailedNotes: `### NCERT Class 8 Civics Notes: Parliament and the Making of Laws

1. **The Bicameral Structure of Parliament**:
   - **Lok Sabha (Lower House)**: Directly elected by citizens for a 5-year term. The political party holding a majority of seats ($272+$ out of 543) forms the Government under the Prime Minister.
   - **Rajya Sabha (Upper House)**: Represents the interests of the states. 233 members elected by State Legislative Assemblies, and 12 nominated by the President for their contributions to arts, literature, science, and social service. Permanent house with one-third members retiring every two years.

2. **Holding the Executive Accountable**:
   - **Question Hour**: A crucial accountability mechanism. Ministers are required to answer questions directly, keeping administration transparent.
   - **Zero Hour**: MPs raise urgent public interest issues without prior notice.
   - **Adjournment Motions & No-Confidence Motions**: Can defeat and dissolve the government if it loses the confidence of the Lok Sabha.`,
    ncertDefinitions: [
      {
        term: 'Coalition Government',
        definition: 'A government formed by an alliance of multiple political parties when no single party secures a clear absolute majority in the legislature.',
        context: 'NCERT Civics Class 8 Chapter 2, Section 2.1'
      },
      {
        term: 'Question Hour',
        definition: 'The first hour of every parliamentary working day during which Members of Parliament ask questions to ministers regarding government policies and administration.',
        context: 'NCERT Civics Class 8 Chapter 2, Section 2.2'
      }
    ],
    sampleQuestions: [
      'What are the primary functions of the Parliament of India?',
      'Differentiate between the Lok Sabha and the Rajya Sabha with respect to composition, tenure, and powers.',
      'How do citizens participate in the law-making process outside of election voting?'
    ],
    hotsQuestions: [
      {
        question: 'Why does the Lok Sabha hold far more practical political power than the Rajya Sabha regarding money matters and government survival, even though the Rajya Sabha is called the Upper House?',
        reasoning: 'In a constitutional democracy, sovereignty rests directly with the people. Members of the Lok Sabha are elected directly by universal adult suffrage, whereas the Rajya Sabha is elected indirectly by state legislators. Consequently, Money Bills can originate solely in the Lok Sabha, and the Council of Ministers is collectively responsible strictly to the Lok Sabha. If the Lok Sabha passes a No-Confidence Motion, the Prime Minister and government must resign immediately.',
        ncertConcept: 'Direct Democratic Mandate and Fiscal Primacy of the Lower House'
      }
    ]
  },
  {
    id: 'c8-soc-15',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 15,
    part: 'Civics',
    title: 'The Judiciary and Criminal Justice System',
    summary: 'Role of the judiciary (dispute resolution, judicial review, enforcing fundamental rights), hierarchy of courts (Supreme Court, High Courts, Subordinate Courts), independence of the judiciary, civil vs criminal law, FIR, and the four key players in criminal justice.',
    keyConcepts: [
      'Role of Judiciary: Dispute resolution (citizen vs citizen, citizen vs state, state vs state, center vs state), Judicial Review, and Upholding Fundamental Rights',
      'Independence of Judiciary: Separation from legislature and executive; secure tenure and salaries; appointment by collegium prevents political interference',
      'Integrated Judicial Structure: Pyramid hierarchy where decisions made by higher courts are binding on lower courts; Supreme Court of India at the apex in New Delhi, High Courts at state level, District and Sessions Courts at local level',
      'Appellate System: A person dissatisfied with a judgment of a lower court can appeal to a higher court',
      'Public Interest Litigation (PIL): Introduced by Supreme Court in early 1980s; allows any individual or organization to file a case on behalf of disadvantaged citizens whose rights are violated (e.g. Mid-Day Meal scheme originated from a PIL)',
      'Criminal Law (theft, murder, dowry harassment; starts with police FIR) vs Civil Law (property disputes, divorce, rent agreements; petition filed by affected party in civil court)',
      'Four Key Players in Criminal Justice: (1) Police (investigates crimes, files chargesheet; cannot extract confessions via torture – Art. 22), (2) Public Prosecutor (represents the state in court), (3) Defence Lawyer (represents accused), (4) Judge (impartial arbiter deciding guilt based on evidence)',
      'First Information Report (FIR): Compulsory written document prepared by police upon receiving information about a cognizable offence'
    ],
    detailedNotes: `### NCERT Class 8 Civics Notes: The Judiciary and Criminal Justice

1. **Independence of the Judicial Branch**:
   - The judiciary must be free from political interference so judges can deliver verdicts without fear or favour.
   - Judges of the High Courts and Supreme Court cannot be removed easily; removal requires an **impeachment motion** passed by a two-thirds majority in both Houses of Parliament on proven grounds of misbehaviour or incapacity.

2. **Public Interest Litigation (PIL)**:
   - Traditionally, only an aggrieved person whose rights were directly violated had locus standi to approach the courts.
   - In the 1980s, Justices P.N. Bhagwati and V.R. Krishna Iyer introduced **PIL**, allowing any public-spirited citizen or NGO to file a petition on behalf of those too poor or illiterate to approach courts themselves.

3. **Key Components of a Fair Trial**:
   - Held in an open court in the presence of the accused.
   - Accused is defended by a legal counsel (Article 39A guarantees free legal aid to impoverished citizens).
   - Prosecution must prove guilt beyond all reasonable doubt. The judge remains impartial and rules based strictly on sworn evidence and cross-examination.`,
    ncertDefinitions: [
      {
        term: 'Judicial Review',
        definition: 'The constitutional power of the High Courts and Supreme Court to strike down any law passed by Parliament if it violates the basic structure of the Constitution.',
        context: 'NCERT Civics Class 8 Chapter 3, Section 3.1'
      },
      {
        term: 'First Information Report (FIR)',
        definition: 'A written document prepared by the police when they receive information about the commission of a cognizable offence, initiating the formal investigation.',
        context: 'NCERT Civics Class 8 Chapter 3, Section 3.3'
      }
    ],
    sampleQuestions: [
      'What is meant by an "independent judiciary"? Why is it essential for a democracy?',
      'Differentiate between Criminal Law and Civil Law with two examples of each.',
      'Explain the significance of Public Interest Litigation (PIL) in facilitating access to justice for ordinary Indian citizens.'
    ],
    hotsQuestions: [
      {
        question: 'Why does Article 20(3) and Article 22 of the Constitution state that a confession made to a police officer during custody cannot be used as evidence against an accused person in court?',
        reasoning: 'In police custody, an accused is in a vulnerable position where coercive force, intimidation, or physical torture could be used to extract false confessions to close cases quickly. To protect individual liberty and ensure a fair trial, the Constitution dictates that confessions made to police officers are inadmissible in court; only voluntary confessions recorded before a judicial magistrate under Section 164 CrPC carry evidentiary weight.',
        ncertConcept: 'Constitutional Safeguards Against Self-Incrimination in Criminal Justice'
      }
    ]
  },
  {
    id: 'c8-soc-16',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 16,
    part: 'Civics',
    title: 'Public Facilities, Law and Social Justice',
    summary: 'Public facilities (water, health, electricity, sanitation, public transport), government’s responsibility, water distribution disparities in Chennai, enforcement of safety laws, Bhopal Gas Tragedy (1984), and environmental protection as a fundamental right.',
    keyConcepts: [
      'Public Facilities: Essential services provided collectively so benefits are shared by all (drinking water, healthcare, sanitation, schools, public buses)',
      'Role of Government: Private companies operate for profit; essential public facilities cannot be privatized without pricing out the poor; Article 21 (Right to Life) includes the Right to Safe Water and Health',
      'Water Inequities: Case study of Chennai (affluent Anna Nagar residents receive private water tankers and piped supply; slum dwellers of Saidapet wait for hours for municipal communal taps)',
      'Industrial Safety and Workers\' Rights: Minimum Wages Act ensures workers are not underpaid; safety laws protect workers from hazardous machinery and toxic fumes',
      'The Bhopal Gas Tragedy (December 2, 1984): Union Carbide pesticide factory leaked 40 tonnes of lethal Methyl Isocyanate (MIC) gas, killing over 8,000 people and maiming hundreds of thousands; highlighted the failure of industrial safety enforcement',
      'Environment as a Public Good: Earlier, industries were permitted to pollute air and rivers freely; landmark Supreme Court judgments (Subhash Kumar vs State of Bihar, 1991) established that Right to Pollution-Free Water and Air is an integral part of the Right to Life under Article 21'
    ],
    detailedNotes: `### NCERT Class 8 Civics Notes: Public Facilities, Law and Social Justice

1. **Public Facilities as Constitutional Entitlements**:
   - The primary characteristic of a public facility is that once provided, its benefits can be shared by many people (e.g. a village primary school educates hundreds of children).
   - In **Subhash Kumar v. State of Bihar (1991)**, the Supreme Court ruled that the Right to Life under Article 21 is a fundamental right that includes the right to the enjoyment of pollution-free water and air.

2. **Lessons from the Bhopal Gas Disaster**:
   - In 1984, the American multinational Union Carbide Corporation (UCC) cut back on safety systems to cut costs: refrigeration to cool MIC was shut down, safety valves were defective, and workers lacked gas masks.
   - The disaster underscored the need for stringent industrial safety standards, regular factory inspections, and strict corporate liability laws for environmental damage.

3. **Enforcement of Labour and Safety Laws**:
   - Merely enacting laws is insufficient; the government must enforce them. When safety laws are ignored and inspectors accept bribes, employers compromise human lives for higher profit margins.`,
    ncertDefinitions: [
      {
        term: 'Public Facility',
        definition: 'Essential goods and infrastructure services provided by the government whose utility is shared by the entire community, such as clean water, electricity, and schools.',
        context: 'NCERT Civics Class 8 Chapter 4, Section 4.1'
      },
      {
        term: 'Minimum Wages Act',
        definition: 'A statutory law enacted by the government ensuring that employers pay workers a wage that does not fall below a legally specified living standard.',
        context: 'NCERT Civics Class 8 Chapter 4, Section 4.3'
      }
    ],
    sampleQuestions: [
      'Why is water considered a public facility? How does the Constitution protect access to clean water?',
      'Discuss the major causes that led to the catastrophic Bhopal Gas Tragedy in 1984.',
      'Explain why the enforcement of safety and environmental laws is often weak in developing countries.'
    ],
    hotsQuestions: [
      {
        question: 'Why did foreign multinational companies like Union Carbide establish chemical and industrial plants with low safety standards in developing nations like India rather than in the United States?',
        reasoning: 'In developed nations like the USA, strict environmental regulations, frequent OSHA inspections, strong worker unions, and huge tort liability lawsuits make running hazardous chemical plants expensive. In developing countries in the 1980s, high unemployment allowed companies to pay lower wages, while environmental and factory safety laws were weakly enforced with minimal financial penalties in case of industrial accidents.',
        ncertConcept: 'Global Industrial Relocation and Environmental Dumping'
      }
    ]
  }
];
