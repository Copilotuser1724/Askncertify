import { NCERTChapter } from '../../types';

// =========================================================================
// NCERT CLASS 8 SOCIAL SCIENCE - BRAND NEW NCF-SE / NEP TEXTBOOK:
// "EXPLORING SOCIETY: INDIA AND BEYOND" (PART 1 & PART 2)
// Aligned with the official NCERT NCF-SE (NEP 2020) curriculum
// =========================================================================

export const CLASS_8_EXPLORING_SOCIETY_CHAPTERS: NCERTChapter[] = [
  // --- PART 1 ---
  {
    id: 'c8-nep-soc-1',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 1,
    part: 'Part 1: Theme A',
    title: 'Natural Resources and Their Use',
    summary: 'The nature and value of natural resources, land, soil, water, minerals, biotic resources, sustainable utilization, resource conservation ethics, and ecological footprint.',
    keyConcepts: [
      'Resource Definition: Anything fulfilling human requirements endowed with utility, accessibility, and technological feasibility',
      'Classification of Resources: Renewable (solar, wind, biomass) vs Non-renewable (fossil fuels, metallic minerals with finite geological reserves)',
      'Soil Formation and Conservation: Weathering, humus, soil horizons (A, B, C, R); contour ploughing, terrace farming, shelterbelts, and mulching',
      'Water Resources and Watershed Management: Rainwater harvesting, drip irrigation, groundwater recharge, and addressing water scarcity in drought-prone regions',
      'Sustainable Resource Management: The 5 R\'s (Refuse, Reduce, Reuse, Repurpose, Recycle) and intergenerational equity'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 1 - Natural Resources and Their Use

1. **Resource Fundamentals**:
   - Natural resources are gifts of nature transformed by human skill and technology into goods that sustain life and industry.
   - The unequal spatial distribution of resources across the globe is determined by geological history, climate, and topography.

2. **Soil and Water Conservation**:
   - It takes hundreds of years to form just one centimetre of fertile topsoil.
   - **Soil Conservation Techniques**:
     - *Terrace Farming*: Broad flat steps cut into steep slopes prevent rapid runoff.
     - *Contour Ploughing*: Ploughing parallel to natural hill contours forms a natural barrier to water flow.
     - *Shelterbelts*: Rows of trees planted in coastal or arid zones to break wind speed and prevent wind erosion.`,
    ncertDefinitions: [
      {
        term: 'Natural Resource',
        definition: 'Materials or substances occurring in nature that can be exploited for economic gain and human well-being.',
        context: 'Exploring Society Class 8 Chapter 1'
      },
      {
        term: 'Intergenerational Equity',
        definition: 'The principle that the present generation holds Earth in trust for future generations and must manage resources sustainably.',
        context: 'Exploring Society Class 8 Chapter 1'
      }
    ],
    sampleQuestions: [
      'Why is the conservation of topsoil vital for national food security?',
      'Explain three modern techniques of soil conservation practiced in hilly and arid terrains.',
      'Differentiate between ubiquitous and localized natural resources with examples.'
    ],
    hotsQuestions: [
      {
        question: 'Why does technological development often increase a society\'s resource consumption rather than decreasing it?',
        reasoning: 'Technological advancement makes resource extraction cheaper, faster, and more efficient, which initially lowers prices. However, lower prices and new industrial capabilities create massive new demands and consumer applications (the Jevons Paradox). For instance, steam and electric technologies expanded global mining a thousand-fold. Technology changes what counts as a resource, often accelerating depletion unless coupled with strict conservation ethics.',
        ncertConcept: 'Technological Mediation and Resource Dynamics'
      }
    ]
  },
  {
    id: 'c8-nep-soc-2',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 2,
    part: 'Part 1: Theme B',
    title: 'Reshaping India\'s Political Map',
    summary: 'The decline of the Mughal Empire in the 18th century, the emergence of regional successor states (Awadh, Bengal, Hyderabad), Rajput kingdoms, and the rise of autonomous regional powers.',
    keyConcepts: [
      'Crisis of the Mughal Empire: Aurangzeb\'s prolonged Deccan wars, depletion of imperial treasury, weak later Mughals, and peasant revolts',
      'Foreign Invasions: Nadir Shah of Iran plundering Delhi (1739) and Ahmad Shah Abdali\'s invasions shattering imperial prestige',
      'Three Categories of 18th-century States: Old Mughal provinces (Awadh under Saadat Khan, Bengal under Murshid Quli Khan, Hyderabad under Nizam-ul-Mulk Asaf Jah); Watan Jagirs of Rajputs; and states under Marathas, Sikhs, and Jats',
      'Administrative Innovations: The Ijaradari system (revenue farming) and the rise of wealthy bankers (like the Jagat Seths in Bengal)',
      'Political Fragmentation: The decentralization of power that inadvertently created opportunities for European mercantile companies'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 2 - Reshaping India\'s Political Map

1. **The 18th Century Transition**:
   - Far from being a period of mere darkness or chaos, the 18th century witnessed vigorous regional state-building with vibrant cultural and commercial centers (Lucknow, Murshidabad, Hyderabad, Pune).
   - Provincial governors (subadars) seized control of both military administration (*faujdari*) and revenue offices (*diwani*), breaking imperial centralisation.`,
    ncertDefinitions: [
      {
        term: 'Subadar',
        definition: 'The provincial governor of a Subah during the Mughal administration, exercising both civil and military authority.',
        context: 'Exploring Society Class 8 Chapter 2'
      },
      {
        term: 'Ijaradari System',
        definition: 'A revenue-farming system where the right to collect land revenue was auctioned to the highest bidding revenue contractor.',
        context: 'Exploring Society Class 8 Chapter 2'
      }
    ],
    sampleQuestions: [
      'What structural factors precipitated the decline of the central Mughal imperial authority in the 18th century?',
      'How did regional governors like Murshid Quli Khan and Asaf Jah establish autonomous kingdoms while maintaining formal allegiance to the Mughal Emperor?',
      'What impact did the invasion of Nadir Shah in 1739 have on the political landscape of northern India?'
    ],
    hotsQuestions: [
      {
        question: 'Why did the rise of autonomous regional kingdoms in the 18th century fail to create a unified national resistance against British colonial expansion?',
        reasoning: 'Although states like Awadh, Bengal, and Hyderabad were economically prosperous, their political vision remained regional and dynastic. They viewed neighboring Indian kingdoms as primary rivals rather than brothers. Instead of forming a cohesive pan-Indian alliance, rival princes frequently invited British military assistance and subsidiary alliances to defeat regional competitors, allowing the East India Company to divide and conquer them sequentially.',
        ncertConcept: 'Regional Fragmentation and Colonial Vulnerability'
      }
    ]
  },
  {
    id: 'c8-nep-soc-3',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 3,
    part: 'Part 1: Theme B',
    title: 'The Rise of the Marathas',
    summary: 'Chhatrapati Shivaji Maharaj and the founding of the Maratha Empire, guerrilla warfare tactics (Ganimi Kava), Ashtapradhan council, Chauth and Sardeshmukhi, and the Peshwa era expansion.',
    keyConcepts: [
      'Chhatrapati Shivaji Maharaj (1630–1680): Vision of Hindavi Swarajya, military discipline, naval fleet creation, and equitable welfare governance',
      'Ganimi Kava (Guerrilla Warfare): Utilizing rugged Sahyadri topography, swift cavalry, hill forts, and surprise night ambush tactics against massive conventional armies',
      'Ashtapradhan: Shivaji\'s council of eight ministers including the Peshwa (Prime Minister), Amatya (Finance), and Senapati (Commander-in-Chief)',
      'Taxation and Fiscal Policy: Chauth (one-fourth of land revenue collected from non-Maratha territories in exchange for protection) and Sardeshmukhi (additional 10% levy)',
      'The Peshwas: Balaji Vishwanath, Baji Rao I (the undefeated master of rapid cavalry warfare), and Balaji Baji Rao transforming Maratha power into a pan-Indian confederacy',
      'Third Battle of Panipat (1761): Clash between the Marathas and Ahmad Shah Abdali, halting northern Maratha expansion'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 3 - The Rise of the Marathas

1. **Strategic Genius of Shivaji**:
   - Shivaji recognized that heavy artillery and ponderous cavalry were useless in the narrow mountain passes of Maharashtra. He mastered rapid light cavalry maneuvers and constructed a chain of impregnable hill and sea forts (Raigad, Pratapgad, Sindhudurg).
   - He instituted strict codes of conduct forbidding harm to women, farmers, mosques, and holy books during military campaigns.

2. **The Peshwa Confederacy**:
   - Under Peshwa Baji Rao I, Maratha armies crossed the Narmada, conquered Malwa, Gujarat, and parts of Bundelkhand, hoisting the Maratha flag across the subcontinent.`,
    ncertDefinitions: [
      {
        term: 'Swarajya',
        definition: 'Self-rule and sovereignty free from foreign or oppressive subjugation, as envisioned and institutionalized by Chhatrapati Shivaji Maharaj.',
        context: 'Exploring Society Class 8 Chapter 3'
      },
      {
        term: 'Chauth',
        definition: 'A tax amounting to one-fourth (25%) of the assessed land revenue, levied by the Marathas on territories outside their direct kingdom in return for military protection against plunder.',
        context: 'Exploring Society Class 8 Chapter 3'
      }
    ],
    sampleQuestions: [
      'What was the military significance of hill forts and Ganimi Kava in Shivaji Maharaj\'s campaigns?',
      'Describe the composition and administrative functions of Shivaji\'s Ashtapradhan council.',
      'Explain the significance of the Third Battle of Panipat (1761) in Indian history.'
    ],
    hotsQuestions: [
      {
        question: 'How did Shivaji\'s naval policy demonstrate strategic foresight uncommon among Indian rulers of his era?',
        reasoning: 'Most contemporary continental Indian rulers focused exclusively on land armies and ignored maritime power, leaving coastal waters to European naval dominance (Portuguese, British, Dutch). Shivaji recognized that India\'s long western coastline was vulnerable to sea-borne colonial incursions and established a formidable indigenous naval fleet based at coastal fortresses like Sindhudurg and Vijaydurg, earning him the title "Father of the Indian Navy".',
        ncertConcept: 'Maritime Strategy and Strategic Foresight in Medieval India'
      }
    ]
  },
  {
    id: 'c8-nep-soc-4',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 4,
    part: 'Part 1: Theme B',
    title: 'The Colonial Era in India',
    summary: 'The transformation of the English East India Company from a mercantile trading entity into a sovereign territorial power, Battles of Plassey (1757) and Buxar (1764), colonial economic drain, and agrarian land settlements.',
    keyConcepts: [
      'Mercantilism to Imperialism: The 1600 Royal Charter granted by Queen Elizabeth I giving the East India Company a trade monopoly',
      'Battle of Plassey (1757): Robert Clive defeating Nawab Siraj-ud-Daulah through Mir Jafar\'s betrayal, gaining the zamindari of 24 Parganas',
      'Battle of Buxar (1764) and Treaty of Allahabad (1765): Company securing Diwani rights (right to collect civil revenues) over Bengal, Bihar, and Orissa',
      'Instruments of Annexation: Subsidiary Alliance (Lord Wellesley) and Doctrine of Lapse (Lord Dalhousie annexing Satara, Jhansi, Nagpur, Sambalpur)',
      'Agrarian Settlements: Permanent Settlement in Bengal (1793, Lord Cornwallis), Ryotwari System in South India (Thomas Munro), and Mahalwari System in North-West Provinces (Holt Mackenzie)',
      'Commercialization of Agriculture: Forcing peasants to cultivate cash crops (indigo, opium, cotton, tea, jute) for British factories rather than food grains'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 4 - The Colonial Era in India

1. **The Mechanics of Colonial Drain**:
   - Prior to 1765, the Company purchased Indian textiles and spices by importing silver and gold bullion from Britain.
   - After acquiring the Diwani of Bengal, the Company used surplus land revenues collected from Indian peasants to purchase Indian goods for export, draining wealth with zero capital inflow.

2. **Destruction of Traditional Handicrafts**:
   - British machine-made cotton textiles flooded India with zero import duty, while astronomical tariffs were slapped on Indian handloom goods entering Britain.
   - Million of traditional Indian weavers and craftsmen were reduced to destitute landless labourers.`,
    ncertDefinitions: [
      {
        term: 'Diwani Rights',
        definition: 'The official right granted to collect civil land revenue and administer civil justice in the provinces of Bengal, Bihar, and Orissa.',
        context: 'Exploring Society Class 8 Chapter 4'
      },
      {
        term: 'Doctrine of Lapse',
        definition: 'A colonial annexation policy introduced by Lord Dalhousie stating that if an Indian ruler died without a natural biological male heir, his kingdom would automatically lapse to the British Empire.',
        context: 'Exploring Society Class 8 Chapter 4'
      }
    ],
    sampleQuestions: [
      'How did the acquisition of Diwani rights in 1765 fundamentally alter the East India Company\'s trade in India?',
      'Explain the key features and socio-economic consequences of the Permanent Settlement of 1793.',
      'What was the Doctrine of Lapse, and which prominent Indian princely states were annexed under it?'
    ],
    hotsQuestions: [
      {
        question: 'Why did the British policy of commercialising Indian agriculture directly contribute to catastrophic famines in the late 19th century?',
        reasoning: 'Colonial authorities compelled farmers to replace traditional food subsistence crops (millets, pulses, rice) with export-oriented commercial crops (indigo, cotton, opium, jute) to feed British textile mills and trade balances. When droughts or monsoonal delays occurred, peasants had no food grain reserves or purchasing power. Millions starved because agrarian land was tied up in non-edible cash crops destined for European markets.',
        ncertConcept: 'Colonial Agricultural Restructuring and Ecological Vulnerability'
      }
    ]
  },
  {
    id: 'c8-nep-soc-5',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 5,
    part: 'Part 1: Theme D',
    title: 'Universal Franchise and India\'s Electoral System',
    summary: 'The democratic revolution of Universal Adult Suffrage in independent India, the Election Commission, voting mechanics (EVMs, VVPAT), free and fair elections, and voter participation.',
    keyConcepts: [
      'Universal Adult Franchise: Every Indian citizen aged 18 years and above has the constitutional right to cast one vote of equal value, irrespective of caste, religion, wealth, or gender (Article 326)',
      'Historical Milestone: India\'s first General Elections (1951–52) organized by Chief Election Commissioner Sukumar Sen, the world\'s largest democratic experiment',
      'Election Commission of India (ECI): Autonomous constitutional body (Article 324) ensuring free, transparent, and fair elections',
      'The Model Code of Conduct (MCC): Rules governing political parties and candidates during election campaigns to prevent misuse of state machinery and communal incitement',
      'Technological Evolution: Transition from ballot papers to Electronic Voting Machines (EVMs) and Voter Verifiable Paper Audit Trail (VVPAT)',
      'Electoral Inclusivity: Special arrangements for differently-abled, transgender, remote tribal, and elderly voters'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 5 - Universal Franchise and Electoral System

1. **Constitutional Democracy**:
   - Western democracies took over a century to grant voting rights to women and the working class. Independent India granted Universal Adult Suffrage from day one, trusting its citizens unconditionally.
   - Dr. B.R. Ambedkar observed: "On the 26th of January 1950, we are going to enter into a life of contradictions. In politics we will have equality and in social and economic life we will have inequality."

2. **The Electoral Process**:
   - Delimitation of constituencies $\\rightarrow$ Preparation and revision of Electoral Rolls $\\rightarrow$ Notification of election dates $\\rightarrow$ Filing of nominations $\\rightarrow$ Scrutiny $\\rightarrow$ Campaign period with MCC $\\rightarrow$ Polling day $\\rightarrow$ Counting of votes and declaration of results.`,
    ncertDefinitions: [
      {
        term: 'Universal Adult Franchise',
        definition: 'The fundamental democratic principle that all adult citizens of a nation, without discrimination based on wealth, education, caste, religion, or gender, possess the right to vote.',
        context: 'Exploring Society Class 8 Chapter 5'
      },
      {
        term: 'Model Code of Conduct',
        definition: 'A set of guidelines issued by the Election Commission of India to regulate the conduct of political parties and candidates during elections to ensure fair competition.',
        context: 'Exploring Society Class 8 Chapter 5'
      }
    ],
    sampleQuestions: [
      'Why was India\'s first general election in 1951–52 described as a monumental act of faith in democracy?',
      'What are the constitutional powers and responsibilities of the Election Commission of India?',
      'How do EVMs and VVPAT machines enhance transparency and trust in the electoral process?'
    ],
    hotsQuestions: [
      {
        question: 'Why is the principle of "one person, one vote, one value" revolutionary in a historically hierarchical and stratified society like India?',
        reasoning: 'For centuries, traditional Indian society was fragmented along rigid lines of caste, gender, and feudal wealth, where the word of an elite landlord outweighed hundreds of marginalized peasants. Universal adult franchise demolished this hierarchy in the political sphere: on election day, the vote of a landless laborer carries the exact same mathematical weight as the vote of a billionaire or minister. It creates political equality and empowers disadvantaged communities to hold rulers accountable.',
        ncertConcept: 'Democratic Egalitarianism and Social Transformation'
      }
    ]
  },
  {
    id: 'c8-nep-soc-6',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 6,
    part: 'Part 1: Theme D',
    title: 'The Parliamentary System: Legislature and Executive',
    summary: 'Structure of the Union Parliament (Lok Sabha, Rajya Sabha, President), law-making process, executive accountability to Parliament (Question Hour, No-Confidence Motion), and separation of powers.',
    keyConcepts: [
      'Why a Parliamentary System: Ensuring the executive is perpetually accountable to the directly elected representatives of the people',
      'Bicameral Legislature: Lok Sabha (House of the People, 543 elected members, maximum 5-year tenure) and Rajya Sabha (Council of States, 245 members, permanent house with one-third retiring every two years)',
      'Functions of Parliament: Law making, financial control over the national budget, executive oversight, and deliberating national policies',
      'How a Bill Becomes an Act: First Reading $\\rightarrow$ Second Reading (detailed clause-by-clause scrutiny, Standing Committees) $\\rightarrow$ Third Reading $\\rightarrow$ Passage in both Houses $\\rightarrow$ Presidential Assent',
      'Instruments of Accountability: Question Hour (Starred and Unstarred questions), Zero Hour, Calling Attention motions, and the Motion of No-Confidence',
      'The Prime Minister and Council of Ministers: Head of Government steering national policy and administrative execution'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 6 - The Parliamentary System

1. **Structure of Parliament**:
   - Under Article 79, the Parliament consists of the **President of India** and two Houses: **Rajya Sabha** and **Lok Sabha**.
   - Lok Sabha wields greater financial authority: Money Bills can only originate in Lok Sabha, and Rajya Sabha can only delay a Money Bill for up to 14 days.

2. **Executive Accountability**:
   - The Council of Ministers is collectively responsible to the Lok Sabha (Article 75(3)). If the Lok Sabha passes a Vote of No-Confidence, the entire government must resign immediately.
   - Parliamentary committees act as non-partisan oversight watchdogs over departmental spending and draft legislation.`,
    ncertDefinitions: [
      {
        term: 'Collective Responsibility',
        definition: 'The constitutional convention whereby all cabinet ministers stand united behind government decisions and must resign collectively if the government loses a vote of confidence in the Lok Sabha.',
        context: 'Exploring Society Class 8 Chapter 6'
      },
      {
        term: 'Question Hour',
        definition: 'The first hour of every parliamentary sitting dedicated to members asking questions to government ministers regarding their departments\' administration and policies.',
        context: 'Exploring Society Class 8 Chapter 6'
      }
    ],
    sampleQuestions: [
      'Compare the Lok Sabha and the Rajya Sabha in terms of composition, tenure, and financial powers.',
      'Explain the step-by-step legislative process through which an ordinary bill becomes an enforceable law.',
      'How does Question Hour serve as an effective instrument of democratic accountability?'
    ],
    hotsQuestions: [
      {
        question: 'Why did the framers of the Indian Constitution opt for a Parliamentary system of government rather than a Presidential system like the United States?',
        reasoning: 'The framers, led by Dr. Ambedkar, had experienced the British parliamentary system and valued executive accountability over executive stability. In a diverse, multi-religious, and multi-linguistic nation, a single all-powerful President could easily drift into authoritarianism. A parliamentary system ensures continuous day-to-day scrutiny by diverse elected representatives, accommodates coalition interests, and guarantees that the head of government can be removed peacefully if they lose the trust of the legislature.',
        ncertConcept: 'Constitutional Choice of Parliamentary Accountability'
      }
    ]
  },
  {
    id: 'c8-nep-soc-7',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 7,
    part: 'Part 1: Theme E',
    title: 'Factors of Production',
    summary: 'The four fundamental economic factors of production (Land, Labour, Physical Capital, Human Capital/Enterprise), their rewards (Rent, Wages, Interest, Profit), and organizing economic activity.',
    keyConcepts: [
      'Production Purpose: Transforming natural resources into goods and services that satisfy human needs and wants',
      'The Four Factors: Land (natural resources), Labour (physical and mental human effort), Physical Capital (fixed capital like machinery and working capital like raw materials and cash), Enterprise (entrepreneurial innovation and risk-taking)',
      'Factor Rewards: Land earns Rent; Labour earns Wages; Capital earns Interest; Entrepreneurship earns Profit',
      'Fixed Capital vs Working Capital: Tools, buildings, and machinery that last for years vs consumable seeds, yarn, and running cash',
      'Human Capital: Investing in education, technical training, and healthcare to multiply the productivity of the workforce',
      'Organization of Economic Units: Farming households, artisan workshops, MSMEs, and modern corporate enterprises'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 7 - Factors of Production

1. **Economic Interdependence of Factors**:
   - No single factor can produce anything in isolation. Land without labour remains barren; labour without capital tools is unproductive.
   - The **Entrepreneur** is the catalyst who orchestrates land, labour, and capital, assumes the financial risk of failure, and drives innovative production methods.

2. **The Primacy of Human Capital**:
   - Countries like Japan possess scarce domestic mineral resources but achieved exceptional economic prosperity by investing intensively in human capital—education, engineering, and healthcare.`,
    ncertDefinitions: [
      {
        term: 'Factors of Production',
        definition: 'The inputs or resources used in the production process to produce finished goods and services: land, labour, capital, and enterprise.',
        context: 'Exploring Society Class 8 Chapter 7'
      },
      {
        term: 'Human Capital',
        definition: 'The collective knowledge, skills, competencies, health, and abilities possessed by the workforce that contribute to economic productivity.',
        context: 'Exploring Society Class 8 Chapter 7'
      }
    ],
    sampleQuestions: [
      'Explain the four fundamental factors of production with an example of an agricultural farm and a garment factory.',
      'Differentiate between fixed capital and working capital with two examples of each.',
      'Why is human capital considered superior to other physical factors of production?'
    ],
    hotsQuestions: [
      {
        question: 'Why does spending money on schools and healthcare represent an economic investment rather than mere consumption expenditure?',
        reasoning: 'While consumption expenditure satisfies immediate temporary desires without generating future returns, investments in education, technical vocational skills, and nutrition fundamentally enhance human capital. An educated, healthy worker works more efficiently, adopts advanced technology faster, invents new processes, and earns higher lifetime income. This boosts overall national productivity, tax revenues, and innovation, multiplying the initial outlay manifold.',
        ncertConcept: 'Human Capital Formation and Macroeconomic Growth'
      }
    ]
  },

  // --- PART 2 ---
  {
    id: 'c8-nep-soc-8',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 8,
    part: 'Part 2: Theme A',
    title: 'World Geography: Some Glimpses',
    summary: 'Global continents and ocean basins, major tectonic plates, global climatic zones, world biomes (tropical rainforests, deserts, tundras), and human adaptations to diverse global environments.',
    keyConcepts: [
      'Global Earth Structure: Seven continents (Asia, Africa, North America, South America, Antarctica, Europe, Australia) and five major oceans (Pacific, Atlantic, Indian, Southern, Arctic)',
      'Plate Tectonics & Mountain Building: Lithospheric plates, fold mountains (Himalayas, Andes, Alps), oceanic trenches, and Ring of Fire volcanic activity',
      'Global Climatic Belts: Torrid zone (equatorial), Temperate zone (moderate), Frigid zone (polar)',
      'Major World Biomes: Amazon and Congo equatorial rainforests, Sahara and Thar deserts, Eurasian Steppes, Arctic tundra',
      'Human Adaptation: Cultural lifestyles, housing architecture, and agrarian practices attuned to regional geography'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 8 - World Geography: Some Glimpses

1. **Global Geographic Systems**:
   - The interplay of latitude, ocean currents, planetary wind belts, and altitude creates distinct ecological biomes across Earth.
   - The oceans serve as Earth\'s immense heat sinks, regulating global climate and supplying the global hydrological cycle.`,
    ncertDefinitions: [
      {
        term: 'Biome',
        definition: 'A large naturally occurring community of flora and fauna occupying a major habitat characterized by distinct regional climatic conditions.',
        context: 'Exploring Society Class 8 Chapter 8'
      }
    ],
    sampleQuestions: [
      'Describe the main climatic zones of the Earth and how latitude influences temperature.',
      'Explain how plate tectonics cause earthquakes and mountain building around the Pacific Ring of Fire.',
      'How have indigenous human populations adapted their livelihoods to extreme desert or tundra biomes?'
    ],
    hotsQuestions: [
      {
        question: 'Why do western margins of continents in the tropical latitudes (around 20° to 30° North and South) predominantly contain hot arid deserts (like the Sahara, Atacama, and Thar)?',
        reasoning: 'These zones lie within the subtropical high-pressure belts where descending dry air masses prevent cloud formation. Additionally, the prevailing trade winds blow from east to west (offshore winds), losing all moisture over the continent before reaching western coasts. Furthermore, cold ocean currents (e.g. Benguela, Humboldt, Canaries) running along these western coasts chill the lower air, inhibiting convection and suppressing rainfall.',
        ncertConcept: 'Climatological Causes of Global Desert Distribution'
      }
    ]
  },
  {
    id: 'c8-nep-soc-9',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 9,
    part: 'Part 2: Theme B',
    title: 'India\'s Long Road to Independence',
    summary: 'The rise of Indian nationalism, foundation of the Indian National Congress (1885), Moderates and Radicals, Swadeshi Movement (1905), Mahatma Gandhi\'s Satyagraha, Non-Cooperation, Civil Disobedience, Quit India, and the attainment of freedom in 1947.',
    keyConcepts: [
      'Roots of National Awakening: Modern education, vernacular press, economic exploitation awareness (Dadabhai Naoroji\'s Drain Theory)',
      'Moderates (1885–1905): G.K. Gokhale, Pherozeshah Mehta using constitutional petitions, prayers, and public speeches',
      'Radicals (Assertive Nationalists): Bal Gangadhar Tilak ("Swaraj is my birthright and I shall have it"), Bipin Chandra Pal, Lala Lajpat Rai; Swadeshi and Boycott',
      'Partition of Bengal (1905): Lord Curzon\'s communal divide-and-rule policy sparking the nationwide Swadeshi Movement',
      'Gandhian Mass Era: Satyagraha, Champaran (1917), Kheda, and Ahmedabad mill strike',
      'Mass Nationwide Movements: Non-Cooperation Movement (1920–22), Dandi Salt March and Civil Disobedience (1930), and Quit India Movement (1942)',
      'Revolutionary Nationalists: Bhagat Singh, Chandrashekhar Azad, Subhash Chandra Bose and the Indian National Army (INA)'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 9 - India\'s Long Road to Independence

1. **The Evolution of the Struggle**:
   - The freedom movement evolved from elite petitions for administrative reforms into an unprecedented mass revolution embracing peasants, women, industrial workers, students, and tribal communities.
   - **Salt Satyagraha (1930)**: Gandhi transformed a basic everyday necessity—salt, taxed by the British monopoly—into a universal symbol of defiance against imperial injustice, walking 240 miles to Dandi.`,
    ncertDefinitions: [
      {
        term: 'Satyagraha',
        definition: 'A method of non-violent resistance and passive civil defiance founded on the power of truth and moral force, formulated by Mahatma Gandhi.',
        context: 'Exploring Society Class 8 Chapter 9'
      },
      {
        term: 'Swadeshi',
        definition: 'The socio-economic and political movement advocating the production and use of indigenous domestic goods while boycotting foreign British manufactured imports.',
        context: 'Exploring Society Class 8 Chapter 9'
      }
    ],
    sampleQuestions: [
      'How did Mahatma Gandhi turn salt into a universal symbol of nationalist protest during the Civil Disobedience Movement?',
      'Differentiate between the political methods of the Moderates and the Radicals in the Indian National Congress.',
      'What was the significance of Netaji Subhash Chandra Bose and the INA in the final phase of India\'s freedom struggle?'
    ],
    hotsQuestions: [
      {
        question: 'Why was non-violent Satyagraha uniquely effective against a heavily militarized colonial superpower like the British Empire?',
        reasoning: 'An armed insurrection would have given the British colonial state a moral and legal justification to deploy overwhelming military artillery and crush the rebellion ruthlessly. Non-violent mass resistance deprived the colonial state of its coercive moral legitimacy: when unarmed, peaceful citizens cheerfully accepted baton charges and imprisonment without retaliating, it stripped away Britain\'s claim of "civilizing" India and created immense moral pressure in global and British public opinion.',
        ncertConcept: 'Moral Dynamics and Strategic Efficacy of Non-Violence'
      }
    ]
  },
  {
    id: 'c8-nep-soc-10',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 10,
    part: 'Part 2: Theme C',
    title: 'A Journey Through Indian Architecture',
    summary: 'The evolution of Indian architectural marvels from the Indus Valley Civilization to rock-cut cave temples, Nagara and Dravida temple architectures, Indo-Islamic domes and minarets, and modern democratic edifices.',
    keyConcepts: [
      'Ancient Town Planning: Mohenjo-daro and Harappa grid layout, burnt brick masonry, Great Bath, and sophisticated subterranean drainage',
      'Buddhist Rock-Cut Architecture: Chaityas (prayer halls), Viharas (monasteries), and Stupas (Sanchi Stupa) with sculpted Toranas (gateways)',
      'Classical Temple Architecture: Nagara style of North India (curvilinear Shikhara, Amalaka, Kalasha) vs Dravida style of South India (pyramidal Vimana, Mandapas, towering Gopurams)',
      'Rock-Cut Masterpieces: Kailash Temple at Ellora (carved top-down from a single monolithic basalt rock)',
      'Indo-Islamic Architectural Fusion: Arches, domes, minarets, squinches, calligraphy, geometric jali work, and Charbagh Mughal gardens (Taj Mahal, Qutb Minar)',
      'Modern Architectural Icons: Rashtrapati Bhavan, Chandigarh (Le Corbusier), and the New Parliament House of India'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 10 - Indian Architecture

1. **The Synthesis of Styles**:
   - Indian architecture reflects continuous cross-cultural dialogue, absorbing regional techniques, materials, and religious motifs.
   - **Kailash Temple (Cave 16, Ellora)**: Built by Rashtrakuta King Krishna I, excavating over 200,000 tonnes of solid rock from the cliff face from the top downward—an engineering miracle.`,
    ncertDefinitions: [
      {
        term: 'Gopuram',
        definition: 'A monumental, richly decorated entrance gateway tower characteristic of Dravidian temple architecture in South India.',
        context: 'Exploring Society Class 8 Chapter 10'
      },
      {
        term: 'Monolithic Architecture',
        definition: 'Buildings or sculptures carved entirely out of a single enormous piece of natural rock or stone.',
        context: 'Exploring Society Class 8 Chapter 10'
      }
    ],
    sampleQuestions: [
      'Compare the architectural features of the Nagara style of North India with the Dravidian style of South India.',
      'Why is the Kailash Temple at Ellora considered an unparalleled feat of monolithic rock-cut engineering?',
      'Describe the distinctive features of Indo-Islamic architecture with reference to the Taj Mahal or Qutb complex.'
    ],
    hotsQuestions: [
      {
        question: 'How does the subterranean drainage and grid city plan of Harappan cities demonstrate a social commitment to public health that surpassed contemporary ancient civilisations?',
        reasoning: 'While ancient Egypt and Mesopotamia focused their architecture on monumental tombs (pyramids) and royal palaces for divinized monarchs, the Indus Valley civilization invested primary resources in public civic infrastructure. Every domestic house had an enclosed bathing area connected to covered street drains with inspection manholes and soak pits. This focus on civic hygiene, standardisation, and equal sanitation shows a society focused on public welfare.',
        ncertConcept: 'Civic Values in Ancient Urban Planning'
      }
    ]
  },
  {
    id: 'c8-nep-soc-11',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 11,
    part: 'Part 2: Theme D',
    title: 'The Role of the Judiciary in Our Society',
    summary: 'The independent judicial hierarchy in India (Supreme Court, High Courts, Subordinate Courts), constitutional custodian role, judicial review, Public Interest Litigation (PIL), and dispute resolution.',
    keyConcepts: [
      'Judicial Independence: Security of tenure, fixed salaries, and separation from executive and legislative interference (Article 50)',
      'Structure of the Judiciary: Single integrated pyramid hierarchy with Supreme Court of India at the apex, High Courts in States, and District/Subordinate Courts',
      'Types of Law: Civil Law (disputes over property, contracts, rent, divorce; remedy is compensation or restitution) vs Criminal Law (offenses against society: murder, theft, dowry harassment; begins with police FIR and results in jail or fine)',
      'Public Interest Litigation (PIL): Revolutionary legal mechanism introduced in the early 1980s by Justice P.N. Bhagwati, allowing any public-spirited citizen or NGO to approach the court on behalf of poor or exploited citizens whose rights are violated',
      'Judicial Review: The power of the Supreme Court and High Courts to strike down laws enacted by Parliament or State Assemblies if they violate the Fundamental Rights or the Basic Structure of the Constitution'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 11 - The Role of the Judiciary

1. **The Guardian of Fundamental Rights**:
   - Any citizen whose Fundamental Rights are infringed upon can directly petition the High Court (Article 226) or the Supreme Court (Article 32).
   - The judiciary upholds the Rule of Law: all persons, regardless of their social rank, wealth, or political power, are subject to the same ordinary courts.`,
    ncertDefinitions: [
      {
        term: 'Judicial Review',
        definition: 'The constitutional power of the higher judiciary to examine the validity of legislative acts and executive orders and declare them null and void if they violate constitutional provisions.',
        context: 'Exploring Society Class 8 Chapter 11'
      },
      {
        term: 'Public Interest Litigation (PIL)',
        definition: 'A legal action initiated in a court of law for the enforcement of public interest or general social welfare, filed by any citizen or organization on behalf of disadvantaged groups.',
        context: 'Exploring Society Class 8 Chapter 11'
      }
    ],
    sampleQuestions: [
      'Why is an independent judiciary essential for safeguarding democracy and Fundamental Rights?',
      'Differentiate between Criminal Law and Civil Law in terms of lodging procedures, burden of proof, and outcomes.',
      'How has Public Interest Litigation (PIL) democratized access to justice for marginalized citizens in India?'
    ],
    hotsQuestions: [
      {
        question: 'Why is the Right to Constitutional Remedies (Article 32) called the "Heart and Soul" of the Indian Constitution by Dr. B.R. Ambedkar?',
        reasoning: 'Fundamental rights guaranteeing liberty, equality, and free speech would remain hollow paper promises if there were no enforceable mechanism to protect citizens when the state infringes upon those rights. Article 32 gives citizens the direct right to move the Supreme Court, empowering the court to issue prerogative writs (Habeas Corpus, Mandamus, Quo Warranto, etc.) to enforce those rights against the most powerful state machinery, making all other rights living realities.',
        ncertConcept: 'Constitutional Enforcement and Judicial Primacy'
      }
    ]
  },
  {
    id: 'c8-nep-soc-12',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 12,
    part: 'Part 2: Theme D',
    title: 'Citizenship: Rights and Duties',
    summary: 'The constitutional concept of citizenship, Fundamental Rights (Part III), Fundamental Duties (Part IVA, Article 51A), Directive Principles of State Policy, civic responsibility, and active democratic participation.',
    keyConcepts: [
      'Meaning of Citizenship: Full and equal membership in a political community carrying a reciprocal bundle of constitutional rights and obligations',
      'The Six Fundamental Rights: Right to Equality, Right to Freedom, Right against Exploitation, Right to Freedom of Religion, Cultural and Educational Rights, Right to Constitutional Remedies',
      'Fundamental Duties (Article 51A): Added by the 42nd Amendment (1976), reminding citizens to respect the Constitution, National Flag and Anthem, promote communal harmony, protect the natural environment, develop scientific temper, and safeguard public property',
      'Rights and Duties are Inseparable: My right to free speech is contingent upon my duty to respect your right to speak and not incite violence',
      'Directive Principles of State Policy (DPSP): Constitutional guidelines directing the state to establish social and economic democracy, equal pay, free legal aid, and uniform civil welfare'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 12 - Citizenship: Rights and Duties

1. **The Moral Architecture of the Citizen**:
   - Rights without duties lead to anarchy and entitlement; duties without rights lead to authoritarian enslavement.
   - The Indian Constitution establishes a delicate equilibrium where state power is restrained by Fundamental Rights while civic life is enriched by ethical Fundamental Duties.`,
    ncertDefinitions: [
      {
        term: 'Citizenship',
        definition: 'The legal status and democratic relationship between an individual and a state, granting political rights, civil liberties, and imposing duties of allegiance and civic responsibility.',
        context: 'Exploring Society Class 8 Chapter 12'
      },
      {
        term: 'Scientific Temper',
        definition: 'An open, inquiring mindset that values rational inquiry, empirical evidence, humanism, and the spirit of reform over blind superstition.',
        context: 'Exploring Society Class 8 Chapter 12'
      }
    ],
    sampleQuestions: [
      'Explain how Fundamental Rights and Fundamental Duties are two sides of the same coin.',
      'List four key Fundamental Duties outlined in Article 51A of the Indian Constitution.',
      'Why is developing a "scientific temper" explicitly recognized as a constitutional duty in India?'
    ],
    hotsQuestions: [
      {
        question: 'Why did the makers of the Constitution make Fundamental Rights legally enforceable in court, while leaving Fundamental Duties and Directive Principles non-justiciable?',
        reasoning: 'Fundamental Rights protect immediate individual human dignity against state tyranny and require state restraint (e.g. not arresting someone without cause), which a court can enforce immediately. In contrast, Directive Principles (like providing free healthcare or employment for all) and Duties (like developing scientific temper) require massive public financial resources and socio-cultural evolution. Making them immediately enforceable in 1950 would have overwhelmed a newly-born, impoverished state in constant litigation.',
        ncertConcept: 'Justiciability vs Aspirational Constitutional Norms'
      }
    ]
  },
  {
    id: 'c8-nep-soc-13',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 13,
    part: 'Part 2: Theme A',
    title: 'Dynamics of Population',
    summary: 'Population distribution, density patterns, components of population change (birth rate, death rate, migration), age-sex population pyramids, demographic dividend, and human resource development.',
    keyConcepts: [
      'Population Distribution: Highly uneven; over 90% of world population lives on only 10% of Earth\'s land surface; fertile river basins (Ganga, Nile) are densely populated while polar zones and high deserts are sparsely populated',
      'Population Density: Number of persons living per unit area (sq km); India\'s average density exceeds 400 persons/sq km',
      'Components of Growth: Natural growth rate = $\\text{Birth Rate} - \\text{Death Rate}$; Net Migration = $\\text{Immigration} - \\text{Emigration}$',
      'The Demographic Transition Theory: High birth/death rates $\\rightarrow$ High birth/falling death rates (population explosion) $\\rightarrow$ Low birth/low death rates (stable/aging)',
      'Population Pyramids: Graphical representation of age and sex composition; broad base indicates high birth rates (developing nations); cylindrical/narrow base indicates aging population (developed nations)',
      'Demographic Dividend: Economic growth potential when the share of working-age population (15–64 years) is higher than the dependent population (children and elderly)'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 13 - Dynamics of Population

1. **Human Beings as Resources**:
   - A large population is not a liability if people are equipped with high-quality education, technical skills, and healthcare.
   - India currently possesses one of the youngest populations in the world with a median age under 29 years, offering a massive demographic dividend.`,
    ncertDefinitions: [
      {
        term: 'Population Density',
        definition: 'The average number of human individuals living per unit of land surface area, typically expressed as people per square kilometre.',
        context: 'Exploring Society Class 8 Chapter 13'
      },
      {
        term: 'Demographic Dividend',
        definition: 'The accelerated economic growth potential resulting from shifts in a country\'s population age structure, particularly when the working-age population exceeds the non-working dependent population.',
        context: 'Exploring Society Class 8 Chapter 13'
      }
    ],
    sampleQuestions: [
      'What physical and human factors influence the uneven spatial distribution of population across India?',
      'How does an age-sex population pyramid help demographers understand the future socio-economic needs of a country?',
      'What is meant by the "demographic dividend", and what conditions are necessary to reap its benefits?'
    ],
    hotsQuestions: [
      {
        question: 'Why can a broad-based population pyramid be both a great economic asset and a severe economic risk for a developing nation?',
        reasoning: 'A broad-based pyramid indicates that a large proportion of the population consists of young children and adolescents who will soon enter the workforce, creating a massive productive labor pool (demographic dividend). However, if the state fails to provide quality schools, modern vocational training, and sufficient industrial employment opportunities, millions of unemployed youth become economically stressed, potentially resulting in poverty, social unrest, and instability.',
        ncertConcept: 'Demographic Dividend vs Demographic Liability'
      }
    ]
  },
  {
    id: 'c8-nep-soc-14',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 14,
    part: 'Part 2: Theme E',
    title: 'India\'s Urban Landscape',
    summary: 'Rapid urbanisation, rural-to-urban migration, smart cities and infrastructure, urban local governance (Municipal Corporations), informal sector livelihoods, slums, and sustainable green cities.',
    keyConcepts: [
      'Urbanisation Dynamics: Shift of population from agrarian rural areas to urban manufacturing and service hubs; pull factors (jobs, healthcare, higher education) and push factors (agrarian distress, rural underemployment)',
      'Urban Local Bodies (ULBs): 74th Constitutional Amendment Act (1992) empowering Municipal Corporations (Nagar Nigams) in large metropolises and Municipal Councils (Nagar Palikas) in smaller towns',
      'Urban Infrastructure Challenges: Solid waste management, clean drinking water supply, sewage treatment, traffic congestion, and affordable housing',
      'The Informal Economy: Over 80% of urban workers (street vendors, auto drivers, domestic workers, construction labourers) operating without formal contracts or social security benefits; the Street Vendors Act (2014)',
      'Sustainable Urbanism: Mass rapid transit systems (Metro rail), pedestrian walkways, urban green belts, rainwater harvesting mandates, and renewable solar rooftop energy'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 14 - India\'s Urban Landscape

1. **Urban Governance and Public Facilities**:
   - The Municipal Corporation is headed by a political head called the **Mayor** and an executive administrative chief called the **Municipal Commissioner** (appointed by the state government).
   - Cities generate over 60% of India\'s GDP, but sustainable urban planning requires equitable delivery of water, sanitation, and clean air to all residents, including slum dwellers.`,
    ncertDefinitions: [
      {
        term: 'Urbanisation',
        definition: 'The socio-economic process whereby an increasing proportion of a country\'s population comes to live and work in urban settlements such as towns and cities.',
        context: 'Exploring Society Class 8 Chapter 14'
      },
      {
        term: 'Informal Economy',
        definition: 'Economic activities, enterprises, and jobs that are neither formally taxed nor monitored by any government authority, lacking statutory labour protections and contracts.',
        context: 'Exploring Society Class 8 Chapter 14'
      }
    ],
    sampleQuestions: [
      'Explain the key "push" and "pull" factors responsible for rapid rural-to-urban migration in modern India.',
      'What are the mandatory civic duties and funding sources of a Municipal Corporation?',
      'Why is informal street vending vital for the urban working class and consumers?'
    ],
    hotsQuestions: [
      {
        question: 'Why does urban planning that focuses exclusively on flyovers and private cars exacerbate rather than solve city transportation crises?',
        reasoning: 'Constructing flyovers and widening roads for private automobiles induces new traffic demand (the Braess Paradox): as roads expand, more citizens buy private cars, quickly congesting the new lanes again while consuming public funds and causing air pollution. Sustainable urban planning prioritizes mass public transit (bus rapid transit, metro railways), cycling tracks, and pedestrian infrastructure, moving maximum people rather than vehicles.',
        ncertConcept: 'Induced Traffic Demand and Sustainable Public Mobility'
      }
    ]
  },
  {
    id: 'c8-nep-soc-15',
    grade: 'Class 8',
    subject: 'Social Science',
    chapterNumber: 15,
    part: 'Part 2: Theme C',
    title: 'Cultural Currents: 13th to 17th Centuries',
    summary: 'The devotional Bhakti and Sufi movements, egalitarian poetry of Kabir, Mirabai, Guru Nanak, and Tukaram, Sufi silsilahs (Chishti order), vernacular literature, and syncretic music and architecture.',
    keyConcepts: [
      'The Essence of Bhakti & Sufism: Rejection of rigid ritualism, caste hierarchies, and priestly intermediaries in favour of direct, personal, loving devotion to the Supreme Reality',
      'Saguna vs Nirguna Bhakti: Devotion to a personal deity with specific form and attributes (Saguna: Tulsidas, Surdas, Mirabai) vs devotion to a formless, all-pervading transcendent Divine (Nirguna: Kabir, Guru Nanak)',
      'Kabir\'s Sakhis and Bijak: Scorching critique of religious hypocrisy, caste discrimination, and empty rituals among both orthodox Hindus and Muslims; emphasizing purity of heart',
      'Guru Nanak and the Foundation of Sikhism: Concept of *Ik Onkar* (One God), *Naam Japna* (remembrance of divine name), *Kirat Karo* (honest hard work), and *Vand Chhako* (sharing with the needy); institutionalization of the community kitchen (*Langar*) where all dine together regardless of caste',
      'The Sufi Tradition: Mystical dimensions of Islam emphasizing spiritual love (*Ishq*), selfless service to humanity (*Khidmat*), and gathering at Khwaja Moinuddin Chishti\'s Dargah in Ajmer',
      'Syncretic Cultural Synthesis: Evolution of Hindustani classical music, Qawwali (Amir Khusrau), and vibrant vernacular regional languages (Braj Bhasha, Awadhi, Marathi, Punjabi)'
    ],
    detailedNotes: `### NCERT Class 8 Social Science (Exploring Society): Chapter 15 - Cultural Currents

1. **A Social and Spiritual Revolution**:
   - The Bhakti and Sufi saints brought spiritual liberation to the doorstep of the common person by composing passionate devotional hymns not in elite Sanskrit or Persian, but in spoken regional dialects (*bhashas*).
   - They dismantled caste barriers by establishing communal dining and fellowship where untouchables, weavers, potters, and aristocrats sat as spiritual equals.

2. **Amir Khusrau and Syncretic Arts**:
   - Pioneer of the Khayal style of music, inventor of the sitar and tabla, and master of Hindi riddles (*Paheliyan*) bridging Persian and Indian aesthetic idioms.`,
    ncertDefinitions: [
      {
        term: 'Bhakti Movement',
        definition: 'A medieval Indian religious reform movement that emphasized passionate personal devotion and surrender to God, rejecting caste inequalities, priestly monopolies, and ritualism.',
        context: 'Exploring Society Class 8 Chapter 15'
      },
      {
        term: 'Langar',
        definition: 'A community kitchen established in Sikhism where free vegetarian meals are served to all visitors, symbolizing social equality and universal brotherhood regardless of caste, religion, or gender.',
        context: 'Exploring Society Class 8 Chapter 15'
      }
    ],
    sampleQuestions: [
      'How did the Bhakti and Sufi movements challenge rigid caste discrimination and religious dogmatism in medieval India?',
      'Explain the fundamental spiritual teachings of Guru Nanak and the significance of the Langar institution.',
      'How did the use of regional vernacular languages contribute to the widespread popularity of Bhakti saints like Kabir and Mirabai?'
    ],
    hotsQuestions: [
      {
        question: 'How did the institution of the Langar (community kitchen) serve as a radical weapon against untouchability and social stratification in medieval society?',
        reasoning: 'In medieval Indian society, rigid commensality taboos dictated that upper-caste individuals could never eat alongside, accept food from, or share cooking vessels with lower-caste or untouchable individuals without becoming ritually defiled. The institution of the Langar mandated that king and commoner, Brahmin and Dalit, must sit on the identical floor in a single queue (*Pangat*) and eat the exact same meal prepared collaboratively. It struck at the heart of caste pollution rules, establishing radical practical equality.',
        ncertConcept: 'Commensality Taboos and Radical Social Egalitarianism'
      }
    ]
  }
];
