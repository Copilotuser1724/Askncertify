import { NCERTChapter } from '../../types';

// =========================================================================
// NCERT CLASS 8 ENGLISH - OFFICIAL TEXTBOOKS (HONEYDEW & IT SO HAPPENED)
// Aligned with the official NCERT English curriculum
// =========================================================================

export const CLASS_8_ENGLISH_CHAPTERS: NCERTChapter[] = [
  // --- HONEYDEW (MAIN TEXTBOOK) ---
  {
    id: 'c8-eng-1',
    grade: 'Class 8',
    subject: 'English',
    chapterNumber: 1,
    part: 'Part 1',
    title: 'The Best Christmas Present in the World & The Ant and the Cricket',
    summary: 'Michael Morpurgo\'s poignant World War I story of the Christmas truce in 1914 between British and German soldiers, paired with Aesop\'s fable poem on diligence vs procrastination.',
    keyConcepts: [
      'Story Theme: Humanity and peace transcending the hatred and senseless violence of wartime',
      'The 1914 Christmas Truce: German (Fritz) and British (Tommy) soldiers meeting in No Man\'s Land, sharing schnapps, sausages, and football',
      'Connie Macpherson: 101-year-old widow who mistook the narrator for her late husband Jim Macpherson',
      'Poem Theme: "The Ant and the Cricket" – Aesop\'s fable contrasting the industrious ant who stores food for winter with the singing cricket who wastes summer',
      'Moral: "If you live without work you must live without food"; future security requires present prudence',
      'Grammar: Past perfect tense, reported speech, and phrasal verbs'
    ],
    detailedNotes: `### NCERT Class 8 English Notes: Honeydew - Chapter 1

1. **The Best Christmas Present in the World (by Michael Morpurgo)**:
   - The narrator buys a battered roll-top desk in Bridport and finds a secret tin box containing a letter dated January 25, 1915, from Jim Macpherson to his wife Connie.
   - Jim recounts the extraordinary Christmas Day 1914 in the trenches, where German and British soldiers sang carols (*Stille Nacht* / *Silent Night*) and played football together.
   - The narrator traces Connie to a nursing home; her eyes illuminate as she takes the letter, calling it "the best Christmas present in the world."

2. **Poem: The Ant and the Cricket (Adapted from Aesop\'s Fables)**:
   - The silly cricket sang all through warm summer and spring, storing nothing.
   - When winter brought snow, he begged the frugal ant for shelter and food.
   - The ant firmly replied that ants "never borrow, never lend", asking the cricket to "dance the winter away".`,
    ncertDefinitions: [
      {
        term: 'No Man\'s Land',
        definition: 'The dangerous, disputed ground between the front-line trenches of two opposing armies in war.',
        context: 'Honeydew Chapter 1'
      },
      {
        term: 'Fable',
        definition: 'A traditional short story, typically with animals as characters, conveying a moral lesson.',
        context: 'Honeydew Chapter 1 (Poem)'
      }
    ],
    sampleQuestions: [
      'What did the narrator find in a secret drawer of the roll-top desk?',
      'How did the British and German soldiers celebrate Christmas in the middle of World War I?',
      'What moral lesson does the fable of the ant and the cricket impart to human beings?'
    ],
    hotsQuestions: [
      {
        question: 'Why did Connie Macpherson believe that the narrator was her husband Jim, and why did the narrator choose not to shatter her illusion?',
        reasoning: 'Connie was 101 years old, frail, and living solely on the memory and promise in Jim\'s letter that he would return by Christmas. When the narrator returned the letter in person on Christmas Day, her failing faculties interpreted this as Jim fulfilling his sacred promise. Recognizing that the gentle illusion brought her profound peace and joy in her twilight hours, the narrator chose compassion over literal truth.',
        ncertConcept: 'Empathy and Compassionate Human Relations'
      }
    ]
  },
  {
    id: 'c8-eng-2',
    grade: 'Class 8',
    subject: 'English',
    chapterNumber: 2,
    part: 'Part 1',
    title: 'The Tsunami & Geography Lesson',
    summary: 'True harrowing survival accounts from the devastating Indian Ocean tsunami of 26 December 2004, paired with Zulfikar Ghose\'s reflective poem on viewing Earth from high altitudes.',
    keyConcepts: [
      '2004 Indian Ocean Tsunami: Triggered by a 9.1 magnitude earthquake off northern Sumatra, Indonesia',
      'Stories of Courage and Tragedy: Ignesious, Meghna floating for two days on a wooden door, Almas Javed losing her family',
      'Tilly Smith\'s Scientific Awareness: 10-year-old British schoolgirl recognized warning signs learned in geography class, saving dozens on Maikhao Beach in Phuket',
      'Animal Instincts: Few animals perished at Yala National Park in Sri Lanka; animals sensed earth tremors and fled to higher ground',
      'Poem Theme: "Geography Lesson" by Zulfikar Ghose – Earth observed from jet aircraft at 10,000 feet and 6 miles high',
      'Poetic Insight: From the sky, cities naturally follow rivers and water valleys; human logic is clear until one realizes humans foolishly build walls and hate one another'
    ],
    detailedNotes: `### NCERT Class 8 English Notes: Honeydew - Chapter 2

1. **The Tsunami**:
   - Giant sea waves generated by undersea earthquakes struck coastal India, Sri Lanka, Thailand, and Indonesia on December 26, 2004.
   - Highlights how presence of mind, scientific education, and acute environmental awareness can preserve human life during natural catastrophes.

2. **Poem: Geography Lesson (by Zulfikar Ghose)**:
   - At 10,000 feet, the logic of geography is apparent: human civilizations clustered around river basins because water sustains life.
   - At six miles high, the earth is unmistakably round with more sea than land.
   - But the poet finds one question unanswered by geography: why humans on such a beautiful, unified planet invent hatred, erect defensive walls, and slaughter one another.`,
    ncertDefinitions: [
      {
        term: 'Tsunami',
        definition: 'A series of massive, destructive ocean waves caused by an undersea earthquake, volcanic eruption, or submarine landslide.',
        context: 'Honeydew Chapter 2'
      }
    ],
    sampleQuestions: [
      'How did Tilly Smith\'s geography lesson help save multiple lives on the beach in Thailand?',
      'What differences were observed in animal behavior prior to the 2004 tsunami?',
      'What logic of geography did the poet realize when the jet flew at ten thousand feet?'
    ],
    hotsQuestions: [
      {
        question: 'Why does the poet in "Geography Lesson" feel that human hatred and territorial walls are irrational in contrast to the geographical harmony of nature?',
        reasoning: 'From a cosmic altitude, Earth is an indivisible, harmonious sphere where water and fertile valleys sustain all forms of life without artificial boundaries. Nature knows no national frontiers. Hence, the human impulse to draw rigid borders, build barbed-wire walls, and wage war over territory appears completely irrational and tragic when viewed against the natural unity of the planet.',
        ncertConcept: 'Universal Brotherhood and Ecological Perspective'
      }
    ]
  },
  {
    id: 'c8-eng-3',
    grade: 'Class 8',
    subject: 'English',
    chapterNumber: 3,
    part: 'Part 1',
    title: 'Glimpses of the Past',
    summary: 'Pictorial graphic narrative of Indian history from 1757 to 1857: the East India Company\'s conquests, social evils, British economic exploitation, Raja Rammohan Roy\'s reform, and the outbreak of the 1857 War of Independence.',
    keyConcepts: [
      'Graphic Narrative: History depicted using speech bubbles, authentic illustrations, and historical captions',
      'The Martyrs: Lata Mangeshkar\'s immortal patriotic song "Aye Mere Watan Ke Logo" honoring Indian freedom fighters',
      'Company\'s Conquests (1757–1849): Rival Indian princes fought among themselves; British exploited disunity using superior weapons',
      'Tipu Sultan of Mysore: The brave king who fought the British until he fell in battle in 1799',
      'Religious Superstitions and Social Evils: Untouchability, child marriage, and bans on sea travel promoted by orthodox priests',
      'Raja Rammohan Roy (1772–1833): Learned Bengali scholar who advocated scientific reasoning, freedom of press, and social reform',
      'British Oppression: Regulation III (1818) allowed imprisonment of Indians without trial; ruined handloom weavers by flooding markets with British manufactured goods',
      'The 1857 Spark: Discontent erupted among sepoys over greased cartridges; Mangal Pandey executed; sepoys marched to Delhi to crown Bahadur Shah'
    ],
    detailedNotes: `### NCERT Class 8 English Notes: Honeydew - Chapter 3

1. **The Colonial Exploitation (1757–1857)**:
   - Britain imposed massive customs duties on Indian goods exported to Britain, but zero tariffs on British goods imported into India.
   - Traditional Indian cottage weavers and artisans starved as British mills flooded the subcontinent.
   - Lord Macaulay introduced English education in 1835 to create a class of English-speaking clerks to assist colonial administration.

2. **The Outbreak of 1857**:
   - The spark was lit when sepoys discovered that cartridges for the new Enfield rifle were greased with cow and pig fat.
   - Begum Hazrat Mahal, Kunwar Singh, Maulvi Ahmadullah, and Tatya Tope led courageous uprisings across northern India.`,
    ncertDefinitions: [
      {
        term: 'Regulation III of 1818',
        definition: 'A repressive colonial British regulation under which an Indian could be jailed indefinitely without any trial in a court of law.',
        context: 'Honeydew Chapter 3'
      }
    ],
    sampleQuestions: [
      'Why were Indian cottage industries and artisans ruined under the East India Company\'s trade policies?',
      'What were the progressive ideas preached by social reformer Raja Rammohan Roy?',
      'What was the immediate cause of the uprising among the Indian sepoys in 1857?'
    ],
    hotsQuestions: [
      {
        question: 'How did Lord Macaulay\'s introduction of English education produce an unintended consequence that ultimately undermined British colonial rule in India?',
        reasoning: 'Macaulay intended English education to create an obedient class of clerks—"Indian in blood and colour, but English in taste and intellect"—to manage administration cheaply. However, learning English exposed Indian intellectuals to Western democratic ideals of liberty, equality, parliamentary democracy, and constitutional rights. Educated Indians used this shared medium to communicate across diverse linguistic states and organize a unified national independence movement.',
        ncertConcept: 'Unintended Historical Consequences in Colonial Policy'
      }
    ]
  },
  {
    id: 'c8-eng-4',
    grade: 'Class 8',
    subject: 'English',
    chapterNumber: 4,
    part: 'Part 1',
    title: 'Bepin Choudhury\'s Lapse of Memory & The Last Bargain',
    summary: 'Satyajit Ray\'s psychological mystery of Bepin Babu who is tricked into believing he visited Ranchi in 1958, paired with Rabindranath Tagore\'s poem on finding true freedom in innocence rather than power or wealth.',
    keyConcepts: [
      'Story Theme: Psychological suspense and the ingenious revenge orchestrated by an impoverished friend',
      'Bepin Choudhury: Conservative bachelor, voracious reader, prides himself on an unblemished memory',
      'Parimal Ghose: Stranger at Kalicharan\'s bookshop who claims to know Bepin from a 1958 trip to Ranchi',
      'The Mystery Deepens: Dinesh Mukherjee confirms the Ranchi trip; Bepin visits Dr. Paresh Chanda in distress',
      'The Climax & Epiphany: Letter from Chunilal reveals the whole episode was a clever practical joke to punish Bepin for refusing to help Chunilal during financial hardship',
      'Poem: "The Last Bargain" by Rabindranath Tagore: King offers power; Old man offers gold; Fair maiden offers smiles and tears; Child offers nothing but play',
      'Poetic Theme: Power, wealth, and beauty are fleeting and enslave the human soul; only a bargain struck with innocent freedom leaves one a free agent'
    ],
    detailedNotes: `### NCERT Class 8 English Notes: Honeydew - Chapter 4

1. **Bepin Choudhury\'s Lapse of Memory (by Satyajit Ray)**:
   - Explores human ego, intellectual pride, and psychological vulnerability.
   - Chunilal used theatrical imagination to teach Bepin Babu that friendship and human empathy are far more important than pride in intellectual memory.

2. **Poem: The Last Bargain (by Rabindranath Tagore)**:
   - In the morning, a king in his chariot offered to hire the speaker with **power**, but his power counted for naught.
   - At midday, an old man offered to hire him with **gold**, but the speaker turned away.
   - In the evening, a maiden offered him a **smile**, which melted into tears.
   - Finally, a child playing with sea shells said, "I hire you with **nothing**." The speaker accepted, because playing with the child made him a truly free man.`,
    ncertDefinitions: [
      {
        term: 'Amnesia',
        definition: 'A partial or total loss of memory caused by brain injury, shock, illness, or psychological trauma.',
        context: 'Honeydew Chapter 4'
      }
    ],
    sampleQuestions: [
      'Why did Bepin Choudhury feel so anxious and perplexed after meeting Parimal Ghose at the bookshop?',
      'Who was Chunilal and why did he play an elaborate prank on Bepin Babu?',
      'Why did the speaker in Tagore\'s poem accept the child\'s offer to hire him with "nothing"?'
    ],
    hotsQuestions: [
      {
        question: 'In "The Last Bargain", why does the poet reject power, wealth, and beauty, but accept "nothing" from a child on the seashore?',
        reasoning: 'Power can dominate physically, but it creates servitude. Wealth can buy labour, but it binds the worker in mercenary chains. Beauty and romantic charm fade and turn into sorrow. All three transactions reduce the human soul to a commodity. In contrast, the child playing with shells offers no material reward, demands no submission, and desires only joyful companionship. Striking a bargain with "nothing" preserves unconditional spiritual freedom and childlike wonder.',
        ncertConcept: 'Spiritual Autonomy vs Material Entanglement in Poetry'
      }
    ]
  },
  {
    id: 'c8-eng-5',
    grade: 'Class 8',
    subject: 'English',
    chapterNumber: 5,
    part: 'Part 1',
    title: 'The Summit Within & The School Boy',
    summary: 'Major H.P.S. Ahluwalia\'s reflective account of scaling Mount Everest in 1965 and conquering the internal summits of the mind, paired with William Blake\'s poem on the crushing of youthful joy in rigid classrooms.',
    keyConcepts: [
      'Everest 1965 Expedition: Major H.P.S. Ahluwalia was a member of the first successful Indian expedition to Mount Everest',
      'The Physical Summit: Standing atop Everest evokes humility, exhaustion, and an overwhelming sense of joy and smallness in God\'s vast creation',
      'The Summit Within: Conquering Everest is only half the journey; the more arduous, rewarding climb is conquering the inner Everest of the human mind (fear, ego, endurance, willpower)',
      'Three Qualities of a Climber: Endurance, Persistence, and Willpower (vital for overcoming obstacles in life)',
      'Teamwork and Trust: Climbing is an act of communal faith; climbers share ropes and rely on one another for survival',
      'Poem: "The School Boy" by William Blake – Contrasts the spontaneous joy of a boy waking to birds and morning sun with the dreary captivity of sitting under a cruel teacher\'s eye',
      'Metaphor: A caged bird cannot sing; a bruised blossom cannot bear fruit in autumn'
    ],
    detailedNotes: `### NCERT Class 8 English Notes: Honeydew - Chapter 5

1. **The Summit Within (by Major H.P.S. Ahluwalia)**:
   - "Mountains are nature at its best. Their beauty and majesty pose a great challenge, and like many, I believe that mountains are a means of communion with God."
   - The physical ascent transforms a person profoundly, teaching that inner obstacles require just as much courage to summit as icy cliffs.

2. **Poem: The School Boy (by William Blake)**:
   - Blake decries the rigid, mechanical schooling of his era that stifled natural curiosity, creative spirit, and spontaneous joy.
   - If blossoms are nipped in the spring, how can the summer produce rich fruit?`,
    ncertDefinitions: [
      {
        term: 'Communion',
        definition: 'A state of deep, intimate spiritual sharing or relationship with nature or God.',
        context: 'Honeydew Chapter 5'
      }
    ],
    sampleQuestions: [
      'What were the major emotions experienced by Major Ahluwalia as he stood on the summit of Everest?',
      'What does the author mean by "the summit within"? Why is it harder to climb?',
      'How does William Blake compare a constrained schoolboy to a caged bird in his poem?'
    ],
    hotsQuestions: [
      {
        question: 'Why does Major Ahluwalia say that the ascent of Everest is not merely a physical achievement, but an experience that transforms a person internally forever?',
        reasoning: 'Scaling the highest peak on Earth pushes human stamina to the ultimate threshold of survival against freezing blizzards and sheer abysses. Reaching the top reveals one\'s utter insignificance against the grand scale of the cosmos, instilling profound humility. It proves that human triumph is achieved through mutual trust, teamwork, and conquering internal fear, altering how the climber views all future obstacles in life.',
        ncertConcept: 'Existential Humility and Psychological Transcendence'
      }
    ]
  },
  {
    id: 'c8-eng-6',
    grade: 'Class 8',
    subject: 'English',
    chapterNumber: 6,
    part: 'Part 1',
    title: 'This is Jody\'s Fawn',
    summary: 'Marjorie Kinnan Rawlings\' poignant story of young Jody Baxter who takes moral responsibility to rescue and nurture the orphaned fawn whose mother deer was killed to save his father\'s life.',
    keyConcepts: [
      'Moral Responsibility: Jody\'s father Penny Baxter is bitten by a venomous rattlesnake; he kills a doe and uses its liver to draw out the poison',
      'Jody\'s Empathy: Jody cannot stop thinking about the helpless fawn left alone in the scrub forest without motherly milk or protection',
      'Penny\'s Wisdom: "We took its mother, and it wasn\'t to blame. It would be ungrateful to leave it to starve."',
      'The Search: Jody ventures into the Florida scrublands with Mill-wheel, tracks the cloven hoofprints, and gently carries the frightened fawn home',
      'Nurturing the Fawn: Jody feeds the fawn his own bowl of milk by dipping his fingers and letting it suckle patiently'
    ],
    detailedNotes: `### NCERT Class 8 English Notes: Honeydew - Chapter 6

1. **Plot and Character Dynamics**:
   - The story highlights children\'s innate compassion and moral courage.
   - Jody does not merely feel passive pity; he acts proactively, sacrificing his own food and facing danger in the forest to right an unintentional wrong.

2. **Themes**:
   - Man\'s relationship with nature and wildlife.
   - Gratitude, moral accountability, and familial love between Penny and Jody.`,
    ncertDefinitions: [
      {
        term: 'Scrub',
        definition: 'An area of dry, low vegetation consisting mainly of stunted trees and bushes.',
        context: 'Honeydew Chapter 6'
      }
    ],
    sampleQuestions: [
      'Why did Penny Baxter kill the doe in the forest?',
      'Why was Jody so determined to find the fawn and bring it home?',
      'How did Jody feed the orphan fawn when he brought it home?'
    ],
    hotsQuestions: [
      {
        question: 'How does Jody\'s decision to rescue the fawn reflect a mature understanding of ecological ethics and familial gratitude?',
        reasoning: 'Jody recognizes that his father\'s survival came at the direct expense of an innocent animal\'s life. While taking the doe was an unavoidable emergency, abandoning her defenceless fawn to starve would be an act of callous ingratitude. By voluntarily giving up his own share of milk and taking custody of the fawn, Jody restores moral balance and honours the sacrifice that saved his father.',
        ncertConcept: 'Ethical Accountability and Environmental Empathy'
      }
    ]
  },
  {
    id: 'c8-eng-7',
    grade: 'Class 8',
    subject: 'English',
    chapterNumber: 7,
    part: 'Part 1',
    title: 'A Visit to Cambridge & When I Set Out for Lyonnesse',
    summary: 'Firdaus Kanga\'s moving interview with the brilliant theoretical physicist Stephen Hawking, paired with Thomas Hardy\'s lyric poem on returning transformed from an architectural trip to Lyonnesse.',
    keyConcepts: [
      'The Meeting of Minds: Firdaus Kanga (journalist with brittle bones who uses a wheelchair) meets Professor Stephen Hawking (ALS patient and author of A Brief History of Time)',
      'Transcending Physical Disabilities: Hawking communicates using a computer voice synthesiser; remarks that disabled people should concentrate on what they are good at',
      'The Body as an "Accessory": Kanga realizes that the body is just an external cloak; the true human being is the incandescent mind and spirit within',
      'Critique of Patronizing Sympathy: Hawking expresses gentle impatience with the expectation that disabled people must constantly appear cheerful or heroic',
      'Poem: "When I Set Out for Lyonnesse" by Thomas Hardy: The poet visited a remote parish as a young architect; returned with a mysterious radiance in his eyes and magic in his heart'
    ],
    detailedNotes: `### NCERT Class 8 English Notes: Honeydew - Chapter 7

1. **A Visit to Cambridge (by Firdaus Kanga)**:
   - A poignant exploration of living with severe physical disabilities.
   - Seeing Stephen Hawking gave Kanga immense hope: one of the greatest scientific minds alive resided within a motionless body.
   - "Every time I spoke to him, I felt an exhaustion of admiration."

2. **Poem: When I Set Out for Lyonnesse (by Thomas Hardy)**:
   - Lyonnesse is the mythical drowned land off the coast of Cornwall.
   - Hardy visited St. Juliot parish to supervise church restoration; returned spiritually renewed with "magic in his eyes".`,
    ncertDefinitions: [
      {
        term: 'Incandescent',
        definition: 'Emitting brilliant light as a result of being heated, or full of intense emotion and radiant brilliance.',
        context: 'Honeydew Chapter 7'
      }
    ],
    sampleQuestions: [
      'What advice did Stephen Hawking give to other differently-abled people?',
      'Why did Firdaus Kanga feel a deep bond of affinity with Professor Hawking?',
      'What transformation came over Thomas Hardy after his return from Lyonnesse?'
    ],
    hotsQuestions: [
      {
        question: 'Why does Firdaus Kanga remark that Stephen Hawking was the living embodiment of his "bravest self"?',
        reasoning: 'Kanga himself lived in a wheelchair with brittle bones disease and had often wondered what his life could become if he pushed past his physical limitations. Meeting Hawking—who had pushed cosmological science to new frontiers despite being completely paralysed and speaking through a computer—showed Kanga the summit of human intellectual courage, reflecting the highest ideal of who Kanga himself aspired to be.',
        ncertConcept: 'Overcoming Physical Boundaries through Intellectual Radiance'
      }
    ]
  },
  {
    id: 'c8-eng-8',
    grade: 'Class 8',
    subject: 'English',
    chapterNumber: 8,
    part: 'Part 1',
    title: 'A Short Monsoon Diary & On the Grasshopper and Cricket',
    summary: 'Ruskin Bond\'s evocative diary entries recording the silent mist, vibrant flora, and seasonal rhythms of the monsoon in Mussoorie, paired with John Keats\' sonnet on the unending poetry of earth.',
    keyConcepts: [
      'Monsoon Rhythms in the Hills: The silent white blanket of mist concealing the hills, birds falling silent, ferns blooming',
      'Flora and Fauna: Scarlet minivets flashing through leaves, tree-creepers climbing trunks, leeches, leopard stalking dogs',
      'The Grandeur of Seasonal Transition: June mist → July torrential rain → October autumn gold → August monsoon peak',
      'Diary as a Literary Form: Intimate, sensory reflections on nature\'s beauty and melancholy',
      'Poem: "On the Grasshopper and Cricket" by John Keats: The poetry of earth is never dead',
      'Nature\'s Continuity: In scorching summer when birds faint, the Grasshopper sings from hedge to hedge; in harsh winter frost when all is silent, the Cricket sings from stove warmth'
    ],
    detailedNotes: `### NCERT Class 8 English Notes: Honeydew - Chapter 8

1. **A Short Monsoon Diary (by Ruskin Bond)**:
   - Mussoorie during the monsoon: The first day of monsoon mist blankets the hills in eerie silence.
   - Nature comes alive with leeches, leopards, and lush ferns (*lady\'s slipper*, wild dahlias, and cobra lilies).

2. **Poem: On the Grasshopper and Cricket (by John Keats)**:
   - A Petrarachan sonnet celebrating the perpetual music of nature.
   - Neither the stifling heat of summer nor the biting cold of winter can extinguish the song of the Earth.`,
    ncertDefinitions: [
      {
        term: 'Sonnet',
        definition: 'A 14-line poem written in iambic pentameter with a structured rhyme scheme, expressing a single complete thought.',
        context: 'Honeydew Chapter 8 (Poem)'
      }
    ],
    sampleQuestions: [
      'How does the arrival of the monsoon mist alter the sound and appearance of the hills in Mussoorie?',
      'According to John Keats, why is the poetry of earth never dead?',
      'Who sustains the song of the earth during extreme summer and extreme winter in Keats\' sonnet?'
    ],
    hotsQuestions: [
      {
        question: 'How do Ruskin Bond\'s diary and John Keats\' sonnet complement each other in their portrayal of nature\'s eternal vitality?',
        reasoning: 'Bond observes nature\'s vitality through prose details—the blooming of cobra lilies, the persistent drizzle, and the song of birds breaking through the fog. Keats elevates this observation to philosophical verse, asserting that nature\'s voice is immortal. When birds faint in summer, the Grasshopper takes up the chorus; when frost silences the hills in winter, the Cricket warms the hearth. Both celebrate nature as an unending source of solace and music.',
        ncertConcept: 'Perpetual Cycles of Nature in Prose and Poetry'
      }
    ]
  }
];
