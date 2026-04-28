// data/quizData.ts - FIXED VERSION
import { Question } from '../types/quiz';

// ✅ SEPARATE QUIZ FOR EACH ERA (10 questions each)
export const ancientQuestions: Question[] = [
  {
    id: 'ancient_001',
    question: 'Who were the two famous rulers of the Haryanka-Shishunaga Magadha dynasty in Bihar?',
    options: ['Bimbisara and Ajatashatru', 'Chandragupta and Bindusara', 'Ashoka and Samprati', 'Prasenjit and Kosala'],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'Ancient Rulers',
    explanation: 'Bimbisara and his son Ajatashatru were foundational figures in the rise of the Magadha kingdom, ruling from 544-413 BCE.',
    points: 10,
    timeLimit: 30,
    hint: 'These rulers laid the foundation of what would become the first great empire of ancient India.'
  },
  {
    id: 'ancient_002',
    question: 'Which powerful confederacy did Ajatashatru conquer after a prolonged conflict?',
    options: ['Kosala confederacy', 'Vajji confederacy', 'Shakya confederacy', 'Malla confederacy'],
    correctAnswer: 1,
    difficulty: 'medium',
    category: 'Ancient Rulers',
    explanation: 'Ajatashatru conquered the powerful Vajji confederacy (Licchavis) and incorporated their territory into Magadha.',
    points: 20,
    timeLimit: 45,
    hint: 'This confederacy included the powerful Licchavis and was located in present-day Bihar.'
  },
  {
    id: 'ancient_003',
    question: 'What was the capital city of King Prasenjit of Kosala?',
    options: ['Pataliputra', 'Rajgriha', 'Sravasti', 'Vaishali'],
    correctAnswer: 2,
    difficulty: 'medium',
    category: 'Ancient Rulers',
    explanation: 'Prasenjit\'s capital, Sravasti (Sahet-Mahet), was one of the six great cities of ancient India and a major economic hub.',
    points: 20,
    timeLimit: 45,
    hint: 'This city was one of the six great cities (Mahanagaras) of ancient India.'
  },
  {
    id: 'ancient_004',
    question: 'Why is Samprati known as the "Jain Ashoka"?',
    options: ['He converted from Buddhism to Jainism', 'He actively promoted and patronized Jainism', 'He was Ashoka\'s Jain advisor', 'He built the first Jain temple'],
    correctAnswer: 1,
    difficulty: 'easy',
    category: 'Ancient Rulers',
    explanation: 'Samprati, grandson of Emperor Ashoka, is known as the "Jain Ashoka" due to his fervent patronage and active promotion of Jainism.',
    points: 10,
    timeLimit: 30,
    hint: 'Like his grandfather promoted Buddhism, he promoted a different religion with equal fervor.'
  },
  {
    id: 'ancient_005',
    question: 'How many Jain temples is Samprati traditionally credited with building or renovating?',
    options: ['50,000 temples', '100,000 temples', '125,000 temples', '150,000 temples'],
    correctAnswer: 2,
    difficulty: 'hard',
    category: 'Ancient Rulers',
    explanation: 'According to Jain tradition, Samprati built or renovated 125,000 Jain temples throughout India.',
    points: 30,
    timeLimit: 60,
    hint: 'The number is over one hundred thousand but less than 150,000.'
  },
  {
    id: 'ancient_006',
    question: 'Which kingdom did Bimbisara annex to expand Magadha\'s territory?',
    options: ['Anga', 'Kosala', 'Vajji', 'Kuru'],
    correctAnswer: 0,
    difficulty: 'medium',
    category: 'Ancient Rulers',
    explanation: 'Bimbisara annexed the kingdom of Anga, which significantly expanded Magadha\'s territory and economic resources.',
    points: 20,
    timeLimit: 45,
    hint: 'This kingdom was located to the east of Magadha and was an important trade center.'
  },
  {
    id: 'ancient_007',
    question: 'Which two great religious teachers were contemporaries of Bimbisara?',
    options: ['Buddha and Mahavira', 'Shankaracharya and Ramanuja', 'Kabir and Nanak', 'Tulsidas and Surdas'],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'Ancient Rulers',
    explanation: 'Bimbisara was a contemporary of both Gautama Buddha and Mahavira, and his court provided patronage to these religious traditions.',
    points: 10,
    timeLimit: 30,
    hint: 'These were the founders of Buddhism and Jainism respectively.'
  },
  {
    id: 'ancient_008',
    question: 'What method did Ajatashatru reportedly use to come to power?',
    options: ['Military coup', 'Patricide', 'Popular revolt', 'Religious mandate'],
    correctAnswer: 1,
    difficulty: 'hard',
    category: 'Ancient Rulers',
    explanation: 'Ajatashatru reportedly came to power through patricide, killing his father Bimbisara.',
    points: 30,
    timeLimit: 60,
    hint: 'This involved harming his own father to gain the throne.'
  },
  {
    id: 'ancient_009',
    question: 'Which strategic alliances did Bimbisara form to expand his kingdom?',
    options: ['Trade alliances', 'Matrimonial alliances', 'Military alliances', 'Religious alliances'],
    correctAnswer: 1,
    difficulty: 'medium',
    category: 'Ancient Rulers',
    explanation: 'Bimbisara employed strategic matrimonial alliances with Kosala, Vaishali, and Madra to expand Magadha\'s territory.',
    points: 20,
    timeLimit: 45,
    hint: 'These alliances were formed through marriages with other royal families.'
  },
  {
    id: 'ancient_010',
    question: 'Which empire did Samprati rule as part of?',
    options: ['Gupta Empire', 'Mauryan Empire', 'Kushan Empire', 'Satavahana Empire'],
    correctAnswer: 1,
    difficulty: 'easy',
    category: 'Ancient Rulers',
    explanation: 'Samprati was a ruler of the Mauryan Empire and the grandson of Emperor Ashoka.',
    points: 10,
    timeLimit: 30,
    hint: 'This empire was founded by Chandragupta and reached its peak under Ashoka.'
  }
];

export const classicalQuestions: Question[] = [
  {
    id: 'classical_001',
    question: 'Which strategic marriage alliance helped Chandragupta I establish the Gupta Empire?',
    options: ['Marriage to a Mauryan princess', 'Marriage to the Licchavi princess Kumaradevi', 'Marriage to a Kushana princess', 'Marriage to a Satavahana princess'],
    correctAnswer: 1,
    difficulty: 'medium',
    category: 'Classical Period',
    explanation: 'Chandragupta I\'s marriage to the Licchavi princess Kumaradevi provided him with immense prestige and political legitimacy.',
    points: 20,
    timeLimit: 45,
    hint: 'This clan controlled parts of Bihar and Nepal and was ancient and powerful.'
  },
  {
    id: 'classical_002',
    question: 'Why is Samudragupta called the "Napoleon of India"?',
    options: ['He was short in stature', 'He conquered France', 'He had extensive and successful military campaigns', 'He was defeated at Waterloo'],
    correctAnswer: 2,
    difficulty: 'easy',
    category: 'Classical Period',
    explanation: 'Samudragupta earned this title for his extensive and successful military campaigns that vastly expanded the Gupta Empire.',
    points: 10,
    timeLimit: 30,
    hint: 'Like the famous French emperor, he was known for his military brilliance and conquests.'
  },
  {
    id: 'classical_003',
    question: 'What title did Samudragupta earn for his literary accomplishments?',
    options: ['Kaviguru (Master Poet)', 'Kaviraja (King of Poets)', 'Kavishreshtha (Supreme Poet)', 'Kavindra (Lord of Poets)'],
    correctAnswer: 1,
    difficulty: 'medium',
    category: 'Classical Period',
    explanation: 'Samudragupta was an accomplished poet and musician, earning the title Kaviraja (King of Poets).',
    points: 20,
    timeLimit: 45,
    hint: 'This title means he was considered the king or ruler among all poets.'
  },
  {
    id: 'classical_004',
    question: 'What is significant about Rudradaman I\'s Junagadh rock inscription?',
    options: ['First inscription in Hindi', 'One of the earliest extensive inscriptions in chaste Sanskrit', 'First Jain inscription', 'Longest inscription in India'],
    correctAnswer: 1,
    difficulty: 'hard',
    category: 'Classical Period',
    explanation: 'Rudradaman I\'s Junagadh rock inscription is one of the earliest extensive inscriptions written in chaste Sanskrit prose, marking a shift from Prakrit.',
    points: 30,
    timeLimit: 60,
    hint: 'This inscription marked a linguistic shift in Indian epigraphy from Prakrit to a more refined language.'
  },
  {
    id: 'classical_005',
    question: 'What infrastructure project did Rudradaman I personally fund?',
    options: ['Building a new capital', 'Constructing roads', 'Repairing the Sudarshana Lake', 'Building temples'],
    correctAnswer: 2,
    difficulty: 'hard',
    category: 'Classical Period',
    explanation: 'Rudradaman I undertook extensive repairs of the Sudarshana Lake, an important irrigation reservoir, using his personal funds.',
    points: 30,
    timeLimit: 60,
    hint: 'This was an irrigation infrastructure project that he funded from his own treasury.'
  },
  {
    id: 'classical_006',
    question: 'Which dynasty did Rudradaman I belong to?',
    options: ['Gupta Dynasty', 'Western Kshatrapas', 'Satavahana Dynasty', 'Kushan Dynasty'],
    correctAnswer: 1,
    difficulty: 'medium',
    category: 'Classical Period',
    explanation: 'Rudradaman I was a ruler of the Western Kshatrapas dynasty that controlled parts of western India.',
    points: 20,
    timeLimit: 45,
    hint: 'This dynasty ruled over Gujarat and parts of Rajasthan and Madhya Pradesh.'
  },
  {
    id: 'classical_007',
    question: 'What type of coins did the Western Kshatrapas issue?',
    options: ['Gold coins only', 'Silver coins only', 'Both silver and copper coins', 'Bronze coins only'],
    correctAnswer: 2,
    difficulty: 'medium',
    category: 'Classical Period',
    explanation: 'The Western Kshatrapas issued both silver and copper coins with Greek and Brahmi inscriptions.',
    points: 20,
    timeLimit: 45,
    hint: 'They used multiple metals for their currency system.'
  },
  {
    id: 'classical_008',
    question: 'Which language did Samudragupta primarily use for his inscriptions?',
    options: ['Prakrit', 'Sanskrit', 'Tamil', 'Greek'],
    correctAnswer: 1,
    difficulty: 'easy',
    category: 'Classical Period',
    explanation: 'Samudragupta primarily used Sanskrit for his inscriptions, continuing the classical tradition.',
    points: 10,
    timeLimit: 30,
    hint: 'This was the classical language of Hindu texts and scholarly works.'
  },
  {
    id: 'classical_009',
    question: 'What was the relationship between Chandragupta I and Samudragupta?',
    options: ['Brothers', 'Father and son', 'Cousins', 'Unrelated'],
    correctAnswer: 1,
    difficulty: 'easy',
    category: 'Classical Period',
    explanation: 'Samudragupta was the son of Chandragupta I and continued the expansion of the Gupta Empire.',
    points: 10,
    timeLimit: 30,
    hint: 'This was a direct succession from one generation to the next.'
  },
  {
    id: 'classical_010',
    question: 'Which region was the power base of the Licchavis who allied with Chandragupta I?',
    options: ['Gujarat', 'Bihar and Nepal', 'South India', 'Punjab'],
    correctAnswer: 1,
    difficulty: 'medium',
    category: 'Classical Period',
    explanation: 'The Licchavis controlled parts of Bihar and Nepal and were a powerful ancient clan.',
    points: 20,
    timeLimit: 45,
    hint: 'This region is in the northeastern part of India, bordering the Himalayas.'
  }
];

export const medievalQuestions: Question[] = [
  {
    id: 'medieval_001',
    question: 'Against whom did Prithviraj Chauhan III lead the famous battles of Tarain?',
    options: ['Mahmud of Ghazni', 'Muhammad Ghori', 'Alauddin Khilji', 'Babur'],
    correctAnswer: 1,
    difficulty: 'easy',
    category: 'Medieval Period',
    explanation: 'Prithviraj Chauhan III led the resistance against Muhammad Ghori in the famous battles of Tarain.',
    points: 10,
    timeLimit: 30,
    hint: 'This invader came from Afghanistan and established Muslim rule in northern India.'
  },
  {
    id: 'medieval_002',
    question: 'In which year did the Second Battle of Tarain take place?',
    options: ['1191 CE', '1192 CE', '1193 CE', '1194 CE'],
    correctAnswer: 1,
    difficulty: 'medium',
    category: 'Medieval Period',
    explanation: 'The Second Battle of Tarain took place in 1192 CE, where Prithviraj Chauhan was defeated by Muhammad Ghori.',
    points: 20,
    timeLimit: 45,
    hint: 'This battle took place one year after the first battle.'
  },
  {
    id: 'medieval_003',
    question: 'What was the capital of Prithviraj Chauhan III?',
    options: ['Ajmer', 'Delhi', 'Indraprastha', 'Thanesar'],
    correctAnswer: 1,
    difficulty: 'easy',
    category: 'Medieval Period',
    explanation: 'Delhi (then called Indraprastha) was the capital of Prithviraj Chauhan III\'s kingdom.',
    points: 10,
    timeLimit: 30,
    hint: 'This city is the current capital of India.'
  },
  {
    id: 'medieval_004',
    question: 'Which dynasty did Prithviraj Chauhan III belong to?',
    options: ['Chauhan Dynasty', 'Tomara Dynasty', 'Paramara Dynasty', 'Chandela Dynasty'],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'Medieval Period',
    explanation: 'Prithviraj Chauhan III belonged to the Chauhan Dynasty, which ruled parts of present-day Rajasthan and Haryana.',
    points: 10,
    timeLimit: 30,
    hint: 'The dynasty name is part of his own name.'
  },
  {
    id: 'medieval_005',
    question: 'What was the outcome of the First Battle of Tarain?',
    options: ['Muhammad Ghori won', 'Prithviraj Chauhan won', 'It was a draw', 'Both sides retreated'],
    correctAnswer: 1,
    difficulty: 'medium',
    category: 'Medieval Period',
    explanation: 'Prithviraj Chauhan won the First Battle of Tarain in 1191 CE, forcing Muhammad Ghori to retreat.',
    points: 20,
    timeLimit: 45,
    hint: 'The Hindu king was victorious in the first encounter.'
  },
  {
    id: 'medieval_006',
    question: 'Which famous poet was associated with Prithviraj Chauhan\'s court?',
    options: ['Kalidas', 'Chand Bardai', 'Bhartrhari', 'Magha'],
    correctAnswer: 1,
    difficulty: 'medium',
    category: 'Medieval Period',
    explanation: 'Chand Bardai was the court poet of Prithviraj Chauhan and wrote the famous epic "Prithviraj Raso".',
    points: 20,
    timeLimit: 45,
    hint: 'This poet wrote an epic about Prithviraj\'s life and exploits.'
  },
  {
    id: 'medieval_007',
    question: 'What type of warfare was Prithviraj Chauhan famous for?',
    options: ['Naval warfare', 'Cavalry warfare', 'Siege warfare', 'Archery warfare'],
    correctAnswer: 3,
    difficulty: 'medium',
    category: 'Medieval Period',
    explanation: 'Prithviraj Chauhan was famous for his exceptional archery skills and archery-based warfare tactics.',
    points: 20,
    timeLimit: 45,
    hint: 'He was skilled with bow and arrows, even capable of shooting based on sound.'
  },
  {
    id: 'medieval_008',
    question: 'Which confederation did Prithviraj Chauhan lead against Muslim invasions?',
    options: ['Rajput Confederation', 'Hindu Confederation', 'Chauhan Confederation', 'Delhi Confederation'],
    correctAnswer: 0,
    difficulty: 'medium',
    category: 'Medieval Period',
    explanation: 'Prithviraj Chauhan led a Rajput confederation of various Hindu kingdoms against the Muslim invasions.',
    points: 20,
    timeLimit: 45,
    hint: 'This was an alliance of warrior clans from northwestern India.'
  },
  {
    id: 'medieval_009',
    question: 'What happened to Prithviraj Chauhan after the Second Battle of Tarain?',
    options: ['He escaped to South India', 'He was captured and executed', 'He became a vassal', 'He fled to Tibet'],
    correctAnswer: 1,
    difficulty: 'hard',
    category: 'Medieval Period',
    explanation: 'Prithviraj Chauhan was captured after the Second Battle of Tarain and was later executed by Muhammad Ghori.',
    points: 30,
    timeLimit: 60,
    hint: 'His fate was sealed after his defeat in the second battle.'
  },
  {
    id: 'medieval_010',
    question: 'Which region formed the core of Prithviraj Chauhan\'s kingdom?',
    options: ['Punjab', 'Haryana and parts of Rajasthan', 'Gujarat', 'Madhya Pradesh'],
    correctAnswer: 1,
    difficulty: 'easy',
    category: 'Medieval Period',
    explanation: 'Prithviraj Chauhan\'s kingdom was centered in present-day Haryana and parts of Rajasthan.',
    points: 10,
    timeLimit: 30,
    hint: 'These regions surround the modern capital of India.'
  }
];

// SULTANATE ERA QUESTIONS - Indigenous Indian Rulers (1206-1526 CE)
export const sultanateQuestions: Question[] = [
  {
    id: 'sultanate_001',
    question: 'Which Rajput ruler of Mewar successfully resisted the early Delhi Sultanate and maintained independence?',
    options: ['Rawal Ratan Singh', 'Maharana Kumbha', 'Rawal Jaitsi', 'Maharana Sanga'],
    correctAnswer: 2,
    difficulty: 'medium',
    category: 'Sultanate Resistance',
    explanation: 'Rawal Jaitsi of Mewar successfully defended against multiple Delhi Sultanate invasions and maintained Mewar\'s independence during the early sultanate period.',
    points: 20,
    timeLimit: 45,
    hint: 'This ruler\'s name sounds similar to "victory" and he was from the Guhilot dynasty.'
  },
  {
    id: 'sultanate_002',
    question: 'Who was the brave queen of Chittor who led the defense against Alauddin Khilji\'s siege?',
    options: ['Rani Padmini', 'Rani Karnavati', 'Rani Durgavati', 'Rani Tarabai'],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'Sultanate Resistance',
    explanation: 'Rani Padmini, wife of Rawal Ratan Singh, is celebrated for her valor and sacrifice during the siege of Chittor by Alauddin Khilji.',
    points: 10,
    timeLimit: 30,
    hint: 'This queen is associated with the lotus flower and her story inspired the epic poem Padmavat.'
  },
  {
    id: 'sultanate_003',
    question: 'Which Kakatiya queen successfully defended Warangal against multiple Delhi Sultanate invasions?',
    options: ['Rani Rudramma Devi', 'Rani Chennamma', 'Rani Abbakka', 'Rani Mangammal'],
    correctAnswer: 0,
    difficulty: 'medium',
    category: 'Sultanate Resistance',
    explanation: 'Rani Rudramma Devi of the Kakatiya dynasty was one of the few woman rulers who successfully defended Warangal against early Delhi Sultanate invasions.',
    points: 20,
    timeLimit: 45,
    hint: 'Her name includes "Rudra" and she belonged to the dynasty that built the famous Thousand Pillar Temple.'
  },
  {
    id: 'sultanate_004',
    question: 'Which Hoysala king continued to resist the Delhi Sultanate and Madurai Sultanate in South India?',
    options: ['Veera Ballala II', 'Veera Ballala III', 'Vishnuvardhana', 'Narasimha I'],
    correctAnswer: 1,
    difficulty: 'hard',
    category: 'Sultanate Resistance',
    explanation: 'Veera Ballala III was the last great Hoysala king who valiantly fought against both the Delhi Sultanate and the Madurai Sultanate until 1343 CE.',
    points: 30,
    timeLimit: 60,
    hint: 'He was the third king with this name and the last great ruler of his dynasty.'
  },
  {
    id: 'sultanate_005',
    question: 'Which Rajput ruler of Ranthambore successfully resisted Alauddin Khilji for several years?',
    options: ['Hammir Singh', 'Hamir Dev', 'Rao Jodha', 'Rana Kumbha'],
    correctAnswer: 1,
    difficulty: 'medium',
    category: 'Sultanate Resistance',
    explanation: 'Hamir Dev Chauhan of Ranthambore fought valiantly against Alauddin Khilji\'s forces and chose death over surrender in 1301 CE.',
    points: 20,
    timeLimit: 45,
    hint: 'His name is similar to "hammer" and he belonged to the Chauhan dynasty of Ranthambore.'
  },
  {
    id: 'sultanate_006',
    question: 'Who was the founder of the Vijayanagara Empire that rose to challenge the Delhi Sultanate?',
    options: ['Harihara I', 'Bukka Raya I', 'Krishnadevaraya', 'Devaraya II'],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'Sultanate Resistance',
    explanation: 'Harihara I, along with his brother Bukka, founded the Vijayanagara Empire in 1336 CE as a Hindu bulwark against Islamic invasions.',
    points: 10,
    timeLimit: 30,
    hint: 'His name means "Hari-Hara" combining Vishnu and Shiva, and he was the elder brother of the co-founder.'
  },
  {
    id: 'sultanate_007',
    question: 'Which Gajapati ruler of Kalinga (Odisha) maintained independence throughout the Sultanate period?',
    options: ['Anantavarman Chodaganga', 'Kapilendra Deva', 'Narasimha Deva I', 'Purushottama Deva'],
    correctAnswer: 1,
    difficulty: 'hard',
    category: 'Sultanate Resistance',
    explanation: 'Kapilendra Deva founded the Gajapati dynasty and successfully maintained Kalinga\'s independence, even expanding into South India.',
    points: 30,
    timeLimit: 60,
    hint: 'His name includes "Kapila" and he was the founder of the elephant-lord dynasty.'
  },
  {
    id: 'sultanate_008',
    question: 'Which Ahom king successfully defended Assam against multiple Sultanate invasions?',
    options: ['Sukapha', 'Suklamphaa', 'Suhungmung', 'Supimphaa'],
    correctAnswer: 2,
    difficulty: 'hard',
    category: 'Sultanate Resistance',
    explanation: 'Suhungmung (Swarganarayana) was a powerful Ahom king who successfully repelled Delhi Sultanate invasions of Assam.',
    points: 30,
    timeLimit: 60,
    hint: 'His name starts with "Suhu" and he was known as Swarganarayana.'
  },
  {
    id: 'sultanate_009',
    question: 'Who was the Pandyan king who continued resistance against the Madurai Sultanate in Tamil Nadu?',
    options: ['Jatavarman Sundara I', 'Maravarman Kulasekara I', 'Jatavarman Vira Pandya', 'Maravarman Sundara II'],
    correctAnswer: 2,
    difficulty: 'hard',
    category: 'Sultanate Resistance',
    explanation: 'Jatavarman Vira Pandya was one of the last Pandyan rulers who fought against the establishment of the Madurai Sultanate.',
    points: 30,
    timeLimit: 60,
    hint: 'His name includes "Vira" meaning brave, and he was one of the last of his dynasty.'
  },
  {
    id: 'sultanate_010',
    question: 'Which Reddy kingdom rulers maintained autonomy in Andhra Pradesh during the Sultanate period?',
    options: ['Prolaya Vema Reddy', 'Anavota Reddy', 'Kumaragiri Reddy', 'All of the above'],
    correctAnswer: 3,
    difficulty: 'medium',
    category: 'Sultanate Resistance',
    explanation: 'The Reddy kingdoms of Kondavidu and Rajahmundry, founded by these rulers, maintained Hindu rule and culture in Andhra Pradesh during the Sultanate period.',
    points: 20,
    timeLimit: 45,
    hint: 'All these rulers belonged to the warrior Reddy community that established independent kingdoms.'
  }
];

// EARLY MODERN ERA QUESTIONS - Indigenous Indian Rulers & Maratha Rise (1526-1707 CE)
export const earlyModernQuestions: Question[] = [
  {
    id: 'earlymodern_001',
    question: 'Who founded the Maratha Empire and is considered the father of the Maratha nation?',
    options: ['Shivaji Maharaj', 'Shahaji Bhosle', 'Sambhaji Maharaj', 'Rajaram Maharaj'],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'Maratha Empire',
    explanation: 'Shivaji Maharaj founded the Maratha Empire in 1674 CE and established Swarajya (self-rule), becoming the father of the Maratha nation.',
    points: 10,
    timeLimit: 30,
    hint: 'He is called Chhatrapati and his name means "Lord Shiva".'
  },
  {
    id: 'earlymodern_002',
    question: 'Which Rajput ruler of Mewar fought the longest resistance against Mughal expansion?',
    options: ['Maharana Pratap', 'Maharana Udai Singh II', 'Maharana Amar Singh I', 'Maharana Raj Singh I'],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'Rajput Resistance',
    explanation: 'Maharana Pratap Singh of Mewar fought a long guerrilla war against Akbar and never submitted to Mughal rule, maintaining Mewar\'s independence.',
    points: 10,
    timeLimit: 30,
    hint: 'He fought the famous Battle of Haldighati and his horse Chetak is legendary.'
  },
  {
    id: 'earlymodern_003',
    question: 'Who was Shivaji\'s mother who greatly influenced his character and love for Swarajya?',
    options: ['Jijabai', 'Tarabai', 'Saibai', 'Putalabai'],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'Maratha Empire',
    explanation: 'Jijabai, mother of Shivaji, was instrumental in shaping his character and instilling the values of Swarajya and Hindu dharma.',
    points: 10,
    timeLimit: 30,
    hint: 'Her name starts with "Ji" and she was deeply religious and patriotic.'
  },
  {
    id: 'earlymodern_004',
    question: 'Which Ahom king expelled the Mughals from Assam and re-established Ahom sovereignty?',
    options: ['Chakradhwaj Singha', 'Udayaditya Singha', 'Lachit Borphukan', 'Gadadhar Singha'],
    correctAnswer: 3,
    difficulty: 'hard',
    category: 'Ahom Resistance',
    explanation: 'Gadadhar Singha successfully expelled the Mughals from Assam and re-established complete Ahom sovereignty over their territory.',
    points: 30,
    timeLimit: 60,
    hint: 'His name includes "Gadadhar" which is another name for Lord Vishnu.'
  },
  {
    id: 'earlymodern_005',
    question: 'Who was the legendary Ahom commander who defeated the Mughals at the Battle of Saraighat?',
    options: ['Lachit Borphukan', 'Momai Tamuli Borbarua', 'Kolia Bhomora Barphukan', 'Ton Kham Borgohain'],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'Ahom Resistance',
    explanation: 'Lachit Borphukan was the legendary Ahom general who decisively defeated the Mughal forces at the naval Battle of Saraighat in 1671 CE.',
    points: 10,
    timeLimit: 30,
    hint: 'His first name means "younger" and he is considered one of India\'s greatest military strategists.'
  },
  {
    id: 'earlymodern_006',
    question: 'Which Sikh Guru organized the Sikhs into a military force to resist Mughal persecution?',
    options: ['Guru Hargobind', 'Guru Tegh Bahadur', 'Guru Gobind Singh', 'Guru Arjan'],
    correctAnswer: 0,
    difficulty: 'medium',
    category: 'Sikh Resistance',
    explanation: 'Guru Hargobind, the sixth Sikh Guru, militarized the Sikh community and wore two swords representing Miri (temporal) and Piri (spiritual) authority.',
    points: 20,
    timeLimit: 45,
    hint: 'He was the sixth Guru and introduced the concept of saint-soldier to Sikhism.'
  },
  {
    id: 'earlymodern_007',
    question: 'Who was the Bundela chief who successfully resisted Mughal forces and inspired later resistances?',
    options: ['Chhatrasal', 'Bir Singh Deo', 'Jhujhar Singh', 'Champat Rai'],
    correctAnswer: 3,
    difficulty: 'hard',
    category: 'Bundela Resistance',
    explanation: 'Champat Rai was a Bundela chief who led early resistance against the Mughals and inspired his son Chhatrasal to continue the fight.',
    points: 30,
    timeLimit: 60,
    hint: 'His name includes "Champat" and he was the father of the more famous Chhatrasal.'
  },
  {
    id: 'earlymodern_008',
    question: 'Which Jat leader organized peasant resistance against Mughal oppression in North India?',
    options: ['Gokula', 'Churaman', 'Badan Singh', 'Suraj Mal'],
    correctAnswer: 0,
    difficulty: 'medium',
    category: 'Jat Resistance',
    explanation: 'Gokula was an early Jat leader who organized peasant uprisings against Mughal taxation and religious persecution in the Mathura region.',
    points: 20,
    timeLimit: 45,
    hint: 'His name is associated with Lord Krishna\'s childhood and he was from the Mathura region.'
  },
  {
    id: 'earlymodern_009',
    question: 'Who was the Nayaka ruler of Keladi who gave shelter to Shivaji\'s family and resisted Mysore expansion?',
    options: ['Rani Chennammaji', 'Shivappa Nayaka', 'Keladi Chennamma', 'Venkatappa Nayaka'],
    correctAnswer: 2,
    difficulty: 'medium',
    category: 'South Indian Resistance',
    explanation: 'Keladi Chennamma was a brave queen who provided refuge to Rajaram (Shivaji\'s son) and successfully defended her kingdom against multiple invasions.',
    points: 20,
    timeLimit: 45,
    hint: 'Her name includes "Chennamma" and she was from the Keladi dynasty of Karnataka.'
  },
  {
    id: 'earlymodern_010',
    question: 'Which Satnami leader led a peasant rebellion against Mughal religious persecution?',
    options: ['Birbhan', 'Ratan Singh', 'Balram', 'All of the above'],
    correctAnswer: 3,
    difficulty: 'hard',
    category: 'Peasant Resistance',
    explanation: 'The Satnami rebellion was led by multiple leaders including Birbhan, Ratan Singh, and Balram, who fought against Mughal religious oppression.',
    points: 30,
    timeLimit: 60,
    hint: 'This was a collective rebellion by the Satnami community against religious persecution.'
  }
];

// LATE MODERN ERA QUESTIONS - Regional Powers & Independence Movements (1707-1857 CE)
export const lateModernQuestions: Question[] = [
  {
    id: 'latemodern_001',
    question: 'Who established the independent state of Mysore and is known as the "Tiger of Mysore"?',
    options: ['Hyder Ali', 'Tipu Sultan', 'Chikka Devaraja Wodeyar', 'Krishnaraja Wodeyar III'],
    correctAnswer: 1,
    difficulty: 'easy',
    category: 'Mysore Kingdom',
    explanation: 'Tipu Sultan, son of Hyder Ali, was known as the "Tiger of Mysore" and fought multiple wars against the British East India Company to maintain independence.',
    points: 10,
    timeLimit: 30,
    hint: 'His name means "tiger" and he used tiger imagery extensively in his kingdom.'
  },
  {
    id: 'latemodern_002',
    question: 'Who was the great Maratha Peshwa known as the "Maker of Modern Maharashtra"?',
    options: ['Bajirao I', 'Balaji Vishwanath', 'Madhavrao I', 'Nanasaheb Peshwa'],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'Maratha Empire',
    explanation: 'Bajirao I was the greatest Peshwa who expanded Maratha power across India and never lost a battle in his military career.',
    points: 10,
    timeLimit: 30,
    hint: 'He was known for his lightning-fast cavalry attacks and married Mastani.'
  },
  {
    id: 'latemodern_003',
    question: 'Which Jat ruler created a powerful kingdom in North India with Bharatpur as capital?',
    options: ['Churaman', 'Badan Singh', 'Suraj Mal', 'Jawahir Singh'],
    correctAnswer: 2,
    difficulty: 'medium',
    category: 'Jat Kingdom',
    explanation: 'Suraj Mal was the greatest Jat ruler who established a powerful kingdom centered at Bharatpur and was known as the "Jat Ulysses" for his wisdom.',
    points: 20,
    timeLimit: 45,
    hint: 'His name means "sun jewel" and he built the impregnable Bharatpur fort.'
  },
  {
    id: 'latemodern_004',
    question: 'Who was the Maratha queen who valiantly fought against the British and Afghan invasions?',
    options: ['Tarabai', 'Ahilyabai Holkar', 'Rani Lakshmibai', 'Yesubai'],
    correctAnswer: 1,
    difficulty: 'easy',
    category: 'Maratha Empire',
    explanation: 'Ahilyabai Holkar was the great Maratha queen of Indore who was an excellent administrator and patron of temples and learning.',
    points: 10,
    timeLimit: 30,
    hint: 'Her name includes "Ahilya" and she ruled from Indore, building many temples.'
  },
  {
    id: 'latemodern_005',
    question: 'Which Sikh leader established the Sikh Empire in Punjab after defeating Afghan invaders?',
    options: ['Banda Singh Bahadur', 'Maharaja Ranjit Singh', 'Jassa Singh Ahluwalia', 'Kapur Singh'],
    correctAnswer: 1,
    difficulty: 'easy',
    category: 'Sikh Empire',
    explanation: 'Maharaja Ranjit Singh, the "Lion of Punjab," established the powerful Sikh Empire and successfully kept both Afghans and British at bay.',
    points: 10,
    timeLimit: 30,
    hint: 'He was called the "Lion of Punjab" and had only one functional eye.'
  },
  {
    id: 'latemodern_006',
    question: 'Who was the legendary queen of Jhansi who fought in the 1857 revolt?',
    options: ['Rani Lakshmibai', 'Rani Avantibai', 'Rani Chennamma', 'Begum Hazrat Mahal'],
    correctAnswer: 0,
    difficulty: 'easy',
    category: '1857 Revolt',
    explanation: 'Rani Lakshmibai of Jhansi was one of the most prominent leaders of the 1857 revolt and died fighting the British at Gwalior.',
    points: 10,
    timeLimit: 30,
    hint: 'Her name means "Lakshmi mother" and she fought with her infant son tied to her back.'
  },
  {
    id: 'latemodern_007',
    question: 'Which Rohilla leader established an independent Afghan-Pathan state in North India?',
    options: ['Ali Mohammed Khan', 'Hafez Rahmat Khan', 'Dunde Khan', 'Najib-ud-Daula'],
    correctAnswer: 3,
    difficulty: 'hard',
    category: 'Regional Powers',
    explanation: 'Najib-ud-Daula was a prominent Rohilla leader who established significant power in North India, though he was of Afghan origin.',
    points: 30,
    timeLimit: 60,
    hint: 'His name means "deputy of the state" and he controlled the Mughal court for a period.'
  },
  {
    id: 'latemodern_008',
    question: 'Who was the brave queen of Kittur who fought against British annexation policies?',
    options: ['Rani Chennamma', 'Rani Rudramma', 'Rani Abbakka', 'Onake Obavva'],
    correctAnswer: 0,
    difficulty: 'medium',
    category: 'Anti-British Resistance',
    explanation: 'Rani Chennamma of Kittur was one of the earliest rulers to fight against the British Doctrine of Lapse and resist annexation.',
    points: 20,
    timeLimit: 45,
    hint: 'Her name includes "Chenna" meaning beautiful, and she was from Karnataka.'
  },
  {
    id: 'latemodern_009',
    question: 'Which Maratha confederacy leader fought at the Third Battle of Panipat against Ahmad Shah Abdali?',
    options: ['Sadashivrao Bhau', 'Ibrahim Khan Gardi', 'Vishwasrao', 'All of the above'],
    correctAnswer: 3,
    difficulty: 'medium',
    category: 'Maratha Empire',
    explanation: 'All these brave Maratha leaders fought at the Third Battle of Panipat in 1761 CE against Ahmad Shah Abdali to protect North India.',
    points: 20,
    timeLimit: 45,
    hint: 'This was a collective Maratha effort where many heroes fought and died for the motherland.'
  },
  {
    id: 'latemodern_010',
    question: 'Who was the Bundela chief who established an independent kingdom in Central India?',
    options: ['Chhatrasal', 'Hriday Shah', 'Pahar Singh', 'Bhartichand'],
    correctAnswer: 0,
    difficulty: 'medium',
    category: 'Bundela Kingdom',
    explanation: 'Chhatrasal established an independent Bundela kingdom in Central India and received support from Shivaji Maharaj and later Peshwa Bajirao I.',
    points: 20,
    timeLimit: 45,
    hint: 'His name means "protector with umbrella" and he received help from both Shivaji and Bajirao.'
  }
];

// ✅ ERA UNLOCK SYSTEM
export type EraType = 'Ancient' | 'Classical' | 'Medieval' | 'Sultanate' | 'EarlyModern' | 'LateModern';

export const ERAS: Record<EraType, { 
  name: string; 
  period: string; 
  description: string; 
  questions: Question[];
  unlockRequirement?: EraType;
  icon: string;
}> = {
  Ancient: {
    name: 'Ancient Era',
    period: '600 BCE - 300 CE',
    description: 'Age of Mahajanapadas, Mauryas and early regional kingdoms',
    questions: ancientQuestions,
    icon: '🏛️'
  },
  Classical: {
    name: 'Classical Era', 
    period: '300 - 750 CE',
    description: 'Rise of Guptas and regional powers',
    questions: classicalQuestions,
    unlockRequirement: 'Ancient',
    icon: '👑'
  },
  Medieval: {
    name: 'Medieval Era',
    period: '750 - 1206 CE', 
    description: 'Regional kingdoms',
    questions: medievalQuestions,
    unlockRequirement: 'Classical',
    icon: '⚔️'
  },
  Sultanate: {
    name: 'Sultanate Era',
    period: '1206 - 1526 CE',
    description: 'Indegenous rulers resisting Delhi Sultanate',
    questions: sultanateQuestions,
    unlockRequirement: 'Medieval',
    icon: '🕌'
  },
  EarlyModern: {
    name: 'Early Modern Era',
    period: '1526 - 1707 CE',
    description: 'The Maratha rise and regional resistance',
    questions: earlyModernQuestions,
    unlockRequirement: 'Sultanate',
    icon: '🌅'
  },
  LateModern: {
    name: 'Late Modern Era',
    period: '1707 - 1857 CE',
    description: 'Regional powers and independence struggles',
    questions: lateModernQuestions,
    unlockRequirement: 'EarlyModern',
    icon: '🏰'
  }
};

// ✅ ERA UNLOCK MANAGEMENT - FIXED ATTEMPTS BUG
const ERA_PROGRESS_KEY = 'aryavarta_era_progress';

export interface EraProgress {
  [key: string]: {
    completed: boolean;
    score: number;
    attempts: number;
    bestScore: number;
  };
}

export const getEraProgress = (): EraProgress => {
  if (typeof window === 'undefined') return {};
  const progress = localStorage.getItem(ERA_PROGRESS_KEY);
  return progress ? JSON.parse(progress) : {};
};

// export const updateEraProgress = (era: EraType, correctAnswers: number, totalQuestions: number): void => {
//   if (typeof window === 'undefined') return;
  
//   const progress = getEraProgress();
//   const percentage = (correctAnswers / totalQuestions) * 100;
//   const passed = percentage >= 40; // ✅ FIXED: Changed from 70% to 40%
  
//   if (!progress[era]) {
//     progress[era] = { completed: false, score: 0, attempts: 0, bestScore: 0 };
//   }
//   console.log('📊 Before increment - attempts:', progress[era].attempts);
//   // ✅ FIXED: Only increment attempts by 1 per quiz completion
//   progress[era].attempts = (progress[era].attempts || 0) + 1;
//   console.log('📊 After increment - attempts:', progress[era].attempts);

//   progress[era].score = correctAnswers;
//   progress[era].bestScore = Math.max(progress[era].bestScore || 0, correctAnswers);
  
//   if (passed) {
//     progress[era].completed = true;
//   }
  
//   localStorage.setItem(ERA_PROGRESS_KEY, JSON.stringify(progress));
// };

export const updateEraProgress = (era: EraType, correctAnswers: number, totalQuestions: number): void => {
  console.log('🚨 updateEraProgress called for:', era);
  console.trace('📍 Call stack:'); // ✅ This will show EXACTLY where this was called from
  
  if (typeof window === 'undefined') return;
  
  const progress = getEraProgress();
  const percentage = (correctAnswers / totalQuestions) * 100;
  const passed = percentage >= 40;
  
  if (!progress[era]) {
    progress[era] = { completed: false, score: 0, attempts: 0, bestScore: 0 };
  }
  
  console.log('📊 Before increment - attempts:', progress[era].attempts);
  
  // ✅ TEMPORARY: Don't increment if already has attempts
  if (progress[era].attempts > 0) {
    console.log('⚠️ WARNING: Era already has attempts, not incrementing!');
    console.log('🔍 Current localStorage:', localStorage.getItem('aryavarta_era_progress'));
    return; // Don't increment if already has attempts
  }
  
  progress[era].attempts = (progress[era].attempts || 0) + 1;
  console.log('📊 After increment - attempts:', progress[era].attempts);
  
  progress[era].score = correctAnswers;
  progress[era].bestScore = Math.max(progress[era].bestScore || 0, correctAnswers);
  
  if (passed) {
    progress[era].completed = true;
  }
  
  localStorage.setItem(ERA_PROGRESS_KEY, JSON.stringify(progress));
};

export const isEraUnlocked = (era: EraType): boolean => {
  const eraConfig = ERAS[era];
  if (!eraConfig.unlockRequirement) return true; // First era is always unlocked
  
  const progress = getEraProgress();
  return progress[eraConfig.unlockRequirement]?.completed || false;
};

export const resetAllProgress = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(ERA_PROGRESS_KEY);
};