import { PeriodKey } from '../types';

export interface StorylineSection {
  text: string;
  image?: string;
}

export interface StorylineEpisode {
  id: string;
  title: string;
  description: string;
  period: PeriodKey;
  mediaType: 'video' | 'image';
  mediaUrl: string;
  thumbnail?: string;
  narration: string;
  duration: number;
  keyPoints: string[];
  sections?: StorylineSection[];
  veoPrompt?: string; // AI video generation prompt
}

export const storylineEpisodes: StorylineEpisode[] = [
  {
    id: 'ep1',
    title: 'Chandragupta Maurya: The Rise of an Empire',
    description: 'Young Chandragupta meets Chanakya and begins his legendary journey to overthrow the tyrannical Nanda dynasty and establish the Mauryan Empire.',
    period: 'Ancient',
    mediaType: 'video',
    mediaUrl: '/videos/chandragupta-rise.mp4',
    thumbnail: '/assets/chandragupta-thumb.jpg',
    narration: `In 321 BCE, a young warrior named Chandragupta Maurya stood before the brilliant strategist Chanakya in the forests of Magadha. Chanakya, humiliated by the arrogant Nanda king, had vowed to destroy the dynasty. He saw potential in the fearless youth before him. "Will you help me build an empire that will unite all of Bharata?" Chanakya asked. Chandragupta's eyes burned with ambition. "I will not just help you, Acharya. I will become that empire." Thus began one of history's greatest partnerships. Through cunning strategy and brilliant warfare, they toppled the mighty Nandas. Chandragupta's army, trained by Chanakya's military genius, conquered kingdom after kingdom. When Alexander's general Seleucus invaded, Chandragupta defeated him decisively, forcing him to cede vast territories. The young warrior who had nothing became Samrat Chandragupta Maurya, ruler of the largest empire India had ever seen.`,
    duration: 240,
    keyPoints: [
      'Chanakya discovers young Chandragupta',
      'Strategic overthrow of the Nanda dynasty',
      'Defeat of Seleucus Nicator',
      'Establishment of the Mauryan Empire',
      'United most of Indian subcontinent'
    ],
    veoPrompt: 'Cinematic ancient Indian scene: A wise elderly teacher in traditional Indian robes meets a young muscular warrior in a dense forest clearing at sunset. The teacher has a long white beard and sharp eyes, the warrior stands tall with determination. Golden sunlight filters through trees. They shake hands forming an alliance. Epic orchestral background music. Camera slowly orbits around them. Photorealistic, dramatic lighting, 4K quality.'
  },
  {
    id: 'ep2',
    title: 'Ashoka and the Kalinga War: From Conquest to Compassion',
    description: 'Emperor Ashoka\'s transformation after witnessing the horrors of the bloody Kalinga War, leading him to embrace Buddhism and dhamma.',
    period: 'Ancient',
    mediaType: 'video',
    mediaUrl: '/videos/ashoka-kalinga.mp4',
    thumbnail: '/assets/ashoka-thumb.jpg',
    narration: `The year was 261 BCE. Emperor Ashoka, grandson of Chandragupta, stood on the blood-soaked battlefield of Kalinga. His army had won a crushing victory. Over 100,000 lay dead, the Daya River ran red with blood. But as Ashoka walked through the carnage, seeing mothers weeping over sons, children crying for fathers, something inside him shattered. "What have I done?" he whispered, tears streaming down his royal face. "Is this victory? This is not glory - this is horror!" That night, Ashoka could not sleep. The screams of the dying echoed in his mind. He renounced violence forever. Embracing the Buddha's teachings, he transformed from Ashoka the Cruel to Ashoka the Great. He erected pillars across his empire, not proclaiming victories, but spreading messages of dhamma - righteousness, tolerance, and non-violence. His edicts spoke of welfare for all beings. The conqueror became a protector. The warrior became a sage. And his legacy of peace would inspire the world for millennia.`,
    duration: 260,
    keyPoints: [
      'Bloody Kalinga War with 100,000+ casualties',
      'Ashoka\'s profound remorse and transformation',
      'Embrace of Buddhist principles of non-violence',
      'Erection of pillars spreading dhamma across empire',
      'From conqueror to compassionate ruler'
    ],
    veoPrompt: 'Dramatic historical scene: Ancient Indian battlefield aftermath at dusk. A majestic emperor in ornate golden armor and crown walks slowly through a devastated battlefield. Bodies and weapons scattered. The emperor stops, removes his crown, kneels down in sorrow. Camera close-up on his face showing tears and anguish. Red sunset sky, smoke rising. Then transition to the same man in simple white robes, standing peacefully beside a tall stone pillar with inscriptions. Serene expression. Epic cinematic style, emotional, photorealistic.'
  },
  {
    id: 'ep3',
    title: 'Rani Rudrama Devi: The Warrior Queen of Kakatiya',
    description: 'The legendary story of how Rudrama Devi, raised as a boy, became one of India\'s greatest warrior queens and defended her kingdom against all odds.',
    period: 'Medieval',
    mediaType: 'video',
    mediaUrl: '/videos/rudrama-devi.mp4',
    thumbnail: '/assets/rudrama-thumb.jpg',
    narration: `In 1261 CE, the Kakatiya court was in shock. King Ganapati Deva had no sons, only a brilliant daughter - Rudrama. In a bold move that shook medieval India, he declared, "She shall rule as both my daughter and my son!" Rudrama was raised as Rudradeva, trained in warfare, archery, and statecraft. When she ascended the throne, enemies saw weakness. "A woman on the throne? We shall conquer Warangal easily!" boasted neighboring kings. They were wrong. Rani Rudrama Devi proved to be a military genius. Clad in full armor, she personally led armies into battle. Her sword flashed like lightning as she charged at the head of her cavalry. Enemy after enemy fell before her might. She crushed rebellions, defeated invasions, and expanded her kingdom. For nearly 40 glorious years, she ruled with an iron fist and a compassionate heart. When nobles questioned her authority, she would remove her helmet, let her hair fall, and declare, "I am Rudrama Devi - daughter, warrior, and your queen. Who dares challenge me?" None did.`,
    duration: 245,
    keyPoints: [
      'Raised as Rudradeva to prepare for kingship',
      'First woman to rule independently in medieval India',
      'Led armies personally into battle',
      'Defended Warangal against multiple invasions',
      'Ruled successfully for nearly 40 years'
    ],
    veoPrompt: 'Epic medieval Indian battle scene: A fierce warrior queen in full battle armor and royal crown, long hair flowing, rides a black war horse leading an army charge. She wields a curved sword raised high. Behind her, hundreds of soldiers with spears and flags. Dust clouds, dramatic lighting. Close-up of her determined face showing strength and power. Then cut to her in a royal court, removing her helmet, standing proud before kneeling nobles. Cinematic, Game of Thrones style, photorealistic, heroic music.'
  },
  {
    id: 'ep4',
    title: 'Chhatrapati Shivaji: The Mountain Rat\'s Escape from Agra',
    description: 'Shivaji Maharaj\'s legendary daring escape from Aurangzeb\'s captivity in Agra, using his wit to outsmart the Mughal empire.',
    period: 'LateModern',
    mediaType: 'video',
    mediaUrl: '/videos/shivaji-escape.mp4',
    thumbnail: '/assets/shivaji-thumb.jpg',
    narration: `August 1666. Shivaji Maharaj was trapped in Agra, held captive by the Mughal emperor. Guards watched his every move. Escape seemed impossible. But the mountain rat, as Shivaji was known, had never been caged. "Amatya, we must act," he whispered to his minister. "But how, Maharaj? Guards surround us day and night!" Shivaji smiled. "We shall use their own beliefs against them." He began sending out large baskets of sweets to brahmins daily, claiming he was seeking religious merit. The guards inspected the baskets initially, but after weeks of the same routine, they grew complacent. On the chosen night, Shivaji hid himself in one of the large baskets while his minister covered him with sweets. The guards, used to the routine, waved it through. Once outside the fort, Shivaji emerged, disguised as a sadhu. He and his son traveled through hostile territory, dodging Mughal patrols. After a harrowing journey, they reached Raigarh. The mountain rat had escaped the tiger's den. The legend of Shivaji Maharaj's courage and cunning grew even greater.`,
    duration: 235,
    keyPoints: [
      'Trapped in Agra by Mughal emperor',
      'Clever plan using daily sweet baskets',
      'Escaped hidden in a basket',
      'Dangerous journey back to Maharashtra disguised',
      'Demonstrated wit over brute force'
    ],
    veoPrompt: 'Suspenseful historical thriller scene: Mughal-era fort interior at night. A bearded Indian king in simple clothes hides inside a large woven basket filled with sweets. His trusted minister covers him with cloth. Mughal guards in traditional uniforms stand nearby with torches. The basket is carried past guards who wave it through. Then show the king emerging from the basket outside the fort at night, looking around cautiously. Moonlit scene. Then show him disguised as a wandering holy man with matted hair walking on a forest path. Cinematic tension, realistic lighting, thriller style.'
  }
];


// import { PeriodKey } from '../types';

// export interface StorylineSection {
//   text: string;
//   image?: string;
// }

// export interface StorylineEpisode {
//   id: string;
//   title: string;
//   description: string;
//   period: PeriodKey;
//   mediaType: 'video' | 'image';
//   mediaUrl: string;
//   thumbnail?: string;
//   narration: string;
//   duration: number;
//   keyPoints: string[];
//   sections?: StorylineSection[];
// }

// export const storylineEpisodes: StorylineEpisode[] = [
//   {
//     id: 'ep1',
//     title: 'The Birth of Civilization: Indus Valley',
//     description: 'Explore the sophisticated urban planning and advanced culture of the Harappan civilization, one of the world\'s earliest urban societies.',
//     period: 'Ancient',
//     mediaType: 'image',
//     mediaUrl: '/assets/indus-valley.jpg',
//     thumbnail: '/assets/indus-valley-thumb.jpg',
//     narration: `Around 2600 BCE, in the fertile plains of the Indus River, one of humanity's greatest civilizations flourished. The Harappan people built sophisticated cities with remarkable urban planning. Mohenjo-daro and Harappa featured advanced drainage systems, public baths, and standardized brick construction. Their script remains undeciphered, holding secrets of their governance and daily life. They traded with Mesopotamia, crafted beautiful seals, and developed one of the earliest systems of weights and measures. The Great Bath of Mohenjo-daro stands testament to their engineering prowess and possibly their ritualistic practices.`,
//     duration: 180,
//     keyPoints: [
//       'Advanced urban planning with grid-pattern cities',
//       'Sophisticated drainage and sanitation systems',
//       'Extensive trade networks reaching Mesopotamia',
//       'Undeciphered Harappan script',
//       'Standardized weights and measures system'
//     ]
//   },
//   {
//     id: 'ep2',
//     title: 'The Mauryan Empire: Chandragupta and Ashoka',
//     description: 'Witness the rise of India\'s first great empire under Chandragupta Maurya and its transformation under Emperor Ashoka.',
//     period: 'Ancient',
//     mediaType: 'image',
//     mediaUrl: '/assets/mauryan-empire.jpg',
//     thumbnail: '/assets/mauryan-thumb.jpg',
//     narration: `In 321 BCE, Chandragupta Maurya, with the guidance of the brilliant strategist Chanakya, overthrew the Nanda dynasty and established the Mauryan Empire. This marked the beginning of India's first great imperial age. The empire reached its zenith under Ashoka the Great, who initially expanded through conquest but transformed after the bloody Kalinga War. Witnessing the suffering caused by war, Ashoka embraced Buddhism and promoted dhamma - a policy of righteousness and moral governance. He erected pillars across his vast empire, spreading messages of peace, tolerance, and social welfare. His Lion Capital at Sarnath became India's national emblem.`,
//     duration: 240,
//     keyPoints: [
//       'Chandragupta unified most of the Indian subcontinent',
//       'Chanakya\'s Arthashastra guided statecraft',
//       'Ashoka\'s transformation from conquest to dhamma',
//       'Spread of Buddhism across Asia',
//       'Advanced administrative system'
//     ]
//   },
//   {
//     id: 'ep3',
//     title: 'The Golden Age: Gupta Dynasty',
//     description: 'Discover the cultural renaissance and scientific achievements during the Gupta period, often called India\'s Golden Age.',
//     period: 'Classical',
//     mediaType: 'image',
//     mediaUrl: '/assets/gupta-age.jpg',
//     thumbnail: '/assets/gupta-thumb.jpg',
//     narration: `The Gupta Empire, from 320 to 550 CE, ushered in a golden age of Indian civilization. Under rulers like Chandragupta I, Samudragupta, and Chandragupta II Vikramaditya, art, architecture, science, and literature flourished. Aryabhata revolutionized mathematics and astronomy, calculating pi and explaining eclipses. Kalidasa composed timeless Sanskrit literature. The concept of zero as a number was formalized. Universities like Nalanda attracted scholars from across Asia. The Ajanta and Ellora caves showcase the artistic brilliance of this era. Iron pillars that resist rust even today demonstrate their metallurgical expertise. This was truly India's classical age.`,
//     duration: 210,
//     keyPoints: [
//       'Aryabhata\'s mathematical and astronomical discoveries',
//       'Kalidasa\'s literary masterpieces',
//       'Development of the decimal system and zero',
//       'Nalanda University as a center of learning',
//       'Magnificent cave temples at Ajanta and Ellora'
//     ]
//   },
//   {
//     id: 'ep4',
//     title: 'The Chola Maritime Empire',
//     description: 'Journey through the powerful Chola dynasty that dominated maritime trade and built architectural marvels.',
//     period: 'Medieval',
//     mediaType: 'image',
//     mediaUrl: '/assets/chola-empire.jpg',
//     thumbnail: '/assets/chola-thumb.jpg',
//     narration: `From the 9th to 13th centuries, the Chola dynasty of South India created one of the longest-ruling dynasties in world history. Under Raja Raja Chola I and his son Rajendra Chola I, the empire expanded across South India and beyond, establishing a powerful navy that controlled the Bay of Bengal. The Cholas built magnificent temples, with the Brihadeeswarar Temple at Thanjavur standing as a UNESCO World Heritage site and a testament to Dravidian architecture. They developed an efficient administrative system with local self-governance. Their bronze sculptures, particularly the Nataraja, remain unmatched in grace and craftsmanship. The Chola maritime power extended to Southeast Asia, spreading Indian culture and establishing trade networks.`,
//     duration: 195,
//     keyPoints: [
//       'Powerful naval force controlling Indian Ocean trade',
//       'Brihadeeswarar Temple - architectural marvel',
//       'Advanced bronze casting techniques',
//       'Efficient local self-governance system',
//       'Cultural influence extending to Southeast Asia'
//     ]
//   },
//   {
//     id: 'ep5',
//     title: 'Vijayanagara: The City of Victory',
//     description: 'Discover the magnificent Vijayanagara Empire and its golden era under Krishnadevaraya.',
//     period: 'Medieval',
//     mediaType: 'image',
//     mediaUrl: '/assets/vijayanagara.jpg',
//     thumbnail: '/assets/vijayanagara-thumb.jpg',
//     narration: `Founded in 1336 CE by Harihara I and Bukka Raya I, the Vijayanagara Empire stood as a magnificent Hindu kingdom in South India for over two centuries. Under the legendary ruler Krishnadevaraya, it reached its zenith, becoming one of the wealthiest and most powerful states in the world. The capital city of Vijayanagara, now Hampi, was a marvel of urban planning with sophisticated water management systems, magnificent temples, and bustling bazaars. Foreign travelers described it as larger and more prosperous than Rome. The empire patronized arts, literature, and architecture, creating the distinct Vijayanagara style. Temple complexes like Vitthala Temple showcase incredible stone craftsmanship, including the famous musical pillars. The empire successfully maintained Hindu sovereignty while trading extensively with the Portuguese and Arabs.`,
//     duration: 205,
//     keyPoints: [
//       'Krishnadevaraya\'s golden reign and military prowess',
//       'Hampi - a UNESCO World Heritage city',
//       'Advanced hydraulic engineering and water systems',
//       'Vitthala Temple\'s musical stone pillars',
//       'Extensive international trade bringing prosperity'
//     ]
//   },
//   {
//     id: 'ep6',
//     title: 'Chalukyas: Architects of Badami',
//     description: 'Explore the Chalukya dynasty and their magnificent cave temples and rock-cut architecture.',
//     period: 'Classical',
//     mediaType: 'image',
//     mediaUrl: '/assets/chalukya.jpg',
//     thumbnail: '/assets/chalukya-thumb.jpg',
//     narration: `The Chalukya dynasty ruled large parts of southern and central India between the 6th and 12th centuries. They were great patrons of art and architecture, creating some of India's most spectacular rock-cut temples. The Badami cave temples, carved directly into red sandstone cliffs, display remarkable craftsmanship and religious devotion. Pulakeshin II, one of their greatest rulers, successfully defeated Harsha's attempt to conquer the Deccan, maintaining southern independence. The Chalukyas also built the magnificent temples at Aihole and Pattadakal, which became UNESCO World Heritage sites. Their architectural innovations influenced temple building across India. The dynasty promoted Sanskrit and Kannada literature, contributing significantly to Indian cultural heritage.`,
//     duration: 190,
//     keyPoints: [
//       'Magnificent rock-cut cave temples at Badami',
//       'Pulakeshin II\'s military victories',
//       'UNESCO sites at Aihole and Pattadakal',
//       'Architectural innovations in temple design',
//       'Patronage of Sanskrit and Kannada literature'
//     ]
//   },
//   {
//     id: 'ep7',
//     title: 'Pallava Dynasty: Shore Temples of Mahabalipuram',
//     description: 'Witness the architectural genius of the Pallava rulers who carved temples from living rock.',
//     period: 'Classical',
//     mediaType: 'image',
//     mediaUrl: '/assets/pallava.jpg',
//     thumbnail: '/assets/pallava-thumb.jpg',
//     narration: `The Pallava dynasty, ruling from the 3rd to 9th centuries CE, left an indelible mark on South Indian architecture and culture. Their capital Kanchipuram became known as the city of a thousand temples. King Narasimhavarman I commissioned the magnificent rock-cut monuments at Mahabalipuram, now a UNESCO World Heritage site. The Shore Temple, standing majestically by the sea for over 1300 years, showcases their architectural brilliance. The Pancha Rathas, five monolithic temples carved from single rocks, demonstrate extraordinary craftsmanship. The massive bas-relief of Arjuna's Penance, carved on giant boulders, depicts hundreds of figures from Hindu mythology. The Pallavas also established the Dravidian style of temple architecture that influenced all of South India.`,
//     duration: 185,
//     keyPoints: [
//       'Shore Temple surviving 1300 years by the sea',
//       'Pancha Rathas - five monolithic rock temples',
//       'Arjuna\'s Penance - world\'s largest bas-relief',
//       'Kanchipuram - city of thousand temples',
//       'Established Dravidian architectural style'
//     ]
//   },
//   {
//     id: 'ep8',
//     title: 'Rashtrakutas: Kailasa Temple Marvel',
//     description: 'Discover the Rashtrakuta dynasty that created the world\'s largest monolithic structure.',
//     period: 'Medieval',
//     mediaType: 'image',
//     mediaUrl: '/assets/rashtrakuta.jpg',
//     thumbnail: '/assets/rashtrakuta-thumb.jpg',
//     narration: `The Rashtrakuta dynasty rose to power in the 8th century and ruled the Deccan plateau for over 200 years. Their greatest achievement was the magnificent Kailasa temple at Ellora, carved from a single massive rock. King Krishna I commissioned this architectural wonder, where artisans carved downward, removing 200,000 tons of rock to create the temple. The structure is twice the size of the Parthenon in Athens and took over 100 years to complete. It stands as the world's largest monolithic structure, adorned with intricate sculptures depicting Hindu epics. The Rashtrakutas were also great patrons of literature, with works in Sanskrit, Prakrit, and Kannada flourishing under their rule. Amoghavarsha I, their greatest king, was himself a accomplished writer and promoted Jainism alongside Hinduism.`,
//     duration: 200,
//     keyPoints: [
//       'Kailasa temple - world\'s largest monolithic structure',
//       '200,000 tons of rock carved vertically',
//       'Intricate sculptures of Hindu mythology',
//       'Literary patronage in multiple languages',
//       'Religious tolerance promoting Hinduism and Jainism'
//     ]
//   },
//   {
//     id: 'ep9',
//     title: 'Maratha Warriors: Shivaji\'s Swarajya',
//     description: 'Follow the rise of Maratha power under the legendary warrior king Chhatrapati Shivaji.',
//     period: 'LateModern',
//     mediaType: 'image',
//     mediaUrl: '/assets/shivaji.jpg',
//     thumbnail: '/assets/shivaji-thumb.jpg',
//     narration: `Chhatrapati Shivaji Maharaj, born in 1630, created the Maratha Empire and established Hindavi Swarajya - indigenous self-rule. At age 16, he captured his first fort, beginning a legendary military career. Shivaji's guerrilla warfare tactics, known as 'Ganimi Kava', were revolutionary. He established a powerful navy to protect the Konkan coast, with over 400 ships. His administration was progressive - he promoted religious tolerance, supported Marathi language, and established a council of eight ministers called the Ashtapradhan. He built and renovated over 300 hill forts across Maharashtra. His coronation in 1674 as Chhatrapati marked the establishment of independent Maratha sovereignty. Shivaji's vision of good governance, military innovation, and cultural pride inspired generations and laid the foundation for Maratha power that would eventually control much of India.`,
//     duration: 220,
//     keyPoints: [
//       'Established Hindavi Swarajya (self-rule)',
//       'Guerrilla warfare tactics - Ganimi Kava',
//       'Built powerful naval force with 400+ ships',
//       'Progressive Ashtapradhan administrative system',
//       'Network of 300+ strategic hill forts'
//     ]
//   },
//   {
//     id: 'ep10',
//     title: 'Pandyas: Ancient Tamil Power',
//     description: 'Explore the ancient Pandya dynasty, masters of trade and Tamil culture.',
//     period: 'Ancient',
//     mediaType: 'image',
//     mediaUrl: '/assets/pandya.jpg',
//     thumbnail: '/assets/pandya-thumb.jpg',
//     narration: `The Pandya dynasty was one of the three ancient Tamil kingdoms, with a history spanning over 2000 years. Mentioned in Megasthenes' writings and Ashoka's edicts, they were among India's oldest dynasties. The Pandyas controlled the pearl fisheries of southern India, making them immensely wealthy. Their capital Madurai became a center of Tamil culture and learning, home to the famous Sangam literary academies. The magnificent Meenakshi Temple complex in Madurai, though rebuilt later, stands on foundations laid by the Pandyas. They were great naval powers, trading with Rome, Greece, Egypt, and Southeast Asia. Pandya kings patronized Tamil literature, and the Sangam period under their rule produced classical Tamil poetry that is celebrated even today. Their contribution to Tamil culture and identity remains profound.`,
//     duration: 195,
//     keyPoints: [
//       'One of India\'s oldest dynasties - 2000+ years',
//       'Controlled lucrative pearl fisheries',
//       'Madurai - center of Tamil learning and Sangam academies',
//       'Extensive maritime trade with Rome and Egypt',
//       'Patronage of classical Tamil literature'
//     ]
//   },
//   {
//     id: 'ep11',
//     title: 'Hoysala Architecture: Stone Poetry',
//     description: 'Marvel at the intricate temple architecture of the Hoysala dynasty.',
//     period: 'Medieval',
//     mediaType: 'image',
//     mediaUrl: '/assets/hoysala.jpg',
//     thumbnail: '/assets/hoysala-thumb.jpg',
//     narration: `The Hoysala Empire flourished in southern India from the 10th to 14th centuries, leaving behind some of the most intricately carved temples in the world. Their capital was at Belur and later Halebidu. The Chennakesava Temple at Belur and Hoysaleswara Temple at Halebidu showcase their architectural genius. Every inch of these temples is covered with detailed carvings - depicting gods, goddesses, animals, dancers, and scenes from epics. The stone was carved like wood, with such delicate detail that it appears like lacework. The temples feature unique star-shaped platforms and ornate pillars. Hoysala sculptors achieved a level of intricacy never seen before or since. King Vishnuvardhana, their greatest ruler, was a successful military commander and generous patron of arts. These temples are now being considered for UNESCO World Heritage status.`,
//     duration: 185,
//     keyPoints: [
//       'Most intricate temple carvings in India',
//       'Star-shaped temple platforms',
//       'Stone carved with wood-like delicacy',
//       'Chennakesava and Hoysaleswara temples',
//       'UNESCO World Heritage nomination'
//     ]
//   },
//   {
//     id: 'ep12',
//     title: 'Ahom Kingdom: 600 Years Undefeated',
//     description: 'Learn about the Ahom dynasty that ruled Assam for six centuries and never lost to invaders.',
//     period: 'Medieval',
//     mediaType: 'image',
//     mediaUrl: '/assets/ahom.jpg',
//     thumbnail: '/assets/ahom-thumb.jpg',
//     narration: `The Ahom Kingdom ruled Assam for an unprecedented 600 years, from 1228 to 1826 CE. Founded by Sukaphaa, they created one of India's most stable and prosperous kingdoms. What makes the Ahoms remarkable is that they successfully defended against 17 invasion attempts over centuries, maintaining their sovereignty. They built an advanced administrative system with detailed written records. The Ahoms constructed numerous temples, tanks, and roads. They developed sophisticated wet rice cultivation techniques that made Assam prosperous. The Battle of Saraighat in 1671, where Lachit Borphukan defeated a much larger force, is considered one of the greatest military victories in Indian history. The Ahoms assimilated with local culture, adopting Hinduism while maintaining their identity. Their legacy of resistance and good governance continues to inspire Assamese pride.`,
//     duration: 210,
//     keyPoints: [
//       'Ruled continuously for 600 years',
//       'Never conquered - defeated 17 invasions',
//       'Advanced administrative record-keeping',
//       'Battle of Saraighat - legendary military victory',
//       'Sophisticated wet rice cultivation system'
//     ]
//   },
//   {
//     id: 'ep13',
//     title: 'Satavahana Empire: Deccan Power',
//     description: 'Discover the Satavahana dynasty that ruled the Deccan for over 400 years.',
//     period: 'Classical',
//     mediaType: 'image',
//     mediaUrl: '/assets/satavahana.jpg',
//     thumbnail: '/assets/satavahana-thumb.jpg',
//     narration: `The Satavahana Empire rose to power in the Deccan around 230 BCE and ruled for over 400 years, becoming a major power in ancient India. Gautamiputra Satakarni, their greatest king, defeated the Shakas and expanded the empire across the Deccan plateau. The Satavahanas promoted both Buddhism and Hinduism, building stupas and temples. They controlled important trade routes between north and south India and maritime trade with Rome. The famous Amaravati Stupa and Nagarjunakonda Buddhist monuments were built under their patronage. They issued beautiful coins and inscriptions in Prakrit language. The Satavahanas also developed the early Dravidian architectural style. Queen Nayanika, who ruled as regent, showed that women held significant power in their society. Their long rule brought stability and prosperity to the Deccan region.`,
//     duration: 195,
//     keyPoints: [
//       'Ruled Deccan for over 400 years',
//       'Gautamiputra Satakarni\'s military victories',
//       'Amaravati Stupa and Buddhist monuments',
//       'Controlled major trade routes to Rome',
//       'Early development of Dravidian architecture'
//     ]
//   },
//   {
//     id: 'ep14',
//     title: 'Kakatiya Dynasty: Warangal Fort',
//     description: 'Explore the Kakatiya dynasty famous for their engineering marvels and warrior queen Rudrama Devi.',
//     period: 'Medieval',
//     mediaType: 'image',
//     mediaUrl: '/assets/kakatiya.jpg',
//     thumbnail: '/assets/kakatiya-thumb.jpg',
//     narration: `The Kakatiya dynasty ruled Andhra Pradesh from the 12th to 14th centuries, with their capital at Warangal. They were master engineers and builders, constructing numerous tanks, temples, and forts. The famous Ramappa Temple, with its floating bricks and intricate carvings, stands as their architectural masterpiece and is now a UNESCO World Heritage site. Queen Rudrama Devi, one of the few women rulers in Indian history, ruled the kingdom successfully for nearly 40 years, leading armies into battle. The massive Warangal Fort, with its distinctive stone gateways called Kakatiya Kala Thoranam, showcases their architectural brilliance. The Kakatiyas built thousands of irrigation tanks that still serve farmers today. Under King Ganapati Deva and Queen Rudrama Devi, the kingdom prospered through trade and agriculture, becoming one of the wealthiest in medieval India.`,
//     duration: 200,
//     keyPoints: [
//       'Ramappa Temple - UNESCO World Heritage site',
//       'Queen Rudrama Devi - warrior queen ruler',
//       'Warangal Fort with distinctive stone gateways',
//       'Thousands of irrigation tanks built',
//       'Advanced engineering with floating bricks'
//     ]
//   },
//   {
//     id: 'ep15',
//     title: 'Sikh Empire: Maharaja Ranjit Singh',
//     description: 'Witness the rise of the powerful Sikh Empire under the legendary Maharaja Ranjit Singh.',
//     period: 'LateModern',
//     mediaType: 'image',
//     mediaUrl: '/assets/sikh-empire.jpg',
//     thumbnail: '/assets/sikh-empire-thumb.jpg',
//     narration: `Maharaja Ranjit Singh, the Lion of Punjab, established the powerful Sikh Empire in 1799, uniting the Punjab region. Despite losing an eye to smallpox as a child, he became one of India's greatest military leaders. His empire stretched from the Khyber Pass to western Tibet. Ranjit Singh built a modern army trained in European warfare techniques with advanced artillery. He recovered the famous Koh-i-Noor diamond and patronized the Golden Temple. His court was secular, with Hindus, Muslims, and Europeans serving as ministers and generals. He modernized Punjab with new infrastructure, promoted trade, and maintained the Khalsa martial tradition. The Sikh Empire remained independent and powerful, never conquered during his lifetime. His secular governance and military innovations made the Sikh Empire one of the most formidable powers of the 19th century.`,
//     duration: 215,
//     keyPoints: [
//       'United Punjab into powerful Sikh Empire',
//       'Modern army with European training and artillery',
//       'Secular governance with diverse ministers',
//       'Recovered the Koh-i-Noor diamond',
//       'Never conquered during his 40-year reign'
//     ]
//   }
// ];
