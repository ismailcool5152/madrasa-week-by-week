/**
 * Grade 8 (الدرجة الثامنة) Jamea tus Saifiyah / Dawoodi Bohra Curriculum Database
 * Subject library and week-by-week planner items parsed from the syllabus guidelines.
 */

export interface LessonObjective {
  knowledge: string;      // علمًا
  understanding: string;  // تفقهاً
  application: string;    // تطبيقاً
}

export interface IslamicSyllabusItem {
  id: string;
  term: 1 | 2;
  type: 'fiqh' | 'akhbar' | 'adab' | 'tadrib';
  title: string;
  arabicVerse?: string;
  reference?: string;
  translation?: string;
  objectives?: LessonObjective;
  deeds?: string[]; // تلقين العمل وتذيب الأخلاق
}

export interface WeeklyPlan {
  week: number;
  term: 1 | 2;
  hq: { title: string; target: string; desc: string }; // Hifz al-Quran
  ha: { title: string; desc: string };                 // Hifz al-Adiyyah / Tadrib
  fq: { topic: string; lessonId: string; hasWb: boolean }; // Fiqh Lesson
  ak: { topic: string; lessonId: string; hasWb: boolean }; // Akhbar Lesson
  ad: { topic: string; desc: string; hasWb: boolean };     // Adab
}

// ----------------------------------------------------
// Fiqh Lessons Library (1 to 15)
// ----------------------------------------------------
export const fiqhLessons: IslamicSyllabusItem[] = [
  {
    id: 'fq1',
    term: 1,
    type: 'fiqh',
    title: 'ذكر منازل الأئمة (Imam\'s Status & Devotion)',
    arabicVerse: 'إِنَّ الَّذِينَ اتَّقَوْا إِذَا مَسَّهُمْ طَائِفٌ مِنَ الشَّيْطَانِ تَذَكَّرُوا فَإِذَا هُمْ مُبْصِرُونَ',
    reference: 'سورة الأعراف، آية ٢٠١ (Surah Al-A\'raf, 201 | Page 176)',
    translation: 'Indeed, those who fear Allah, when an impulse from Satan touches them, they remember [Him] and at once they have insight.',
    objectives: {
      knowledge: 'Understand the high spiritual stations (Manazil) of the Holy Imams (A.S.) and how their guidance protects spiritual travelers.',
      understanding: 'Grasp how remembering the Wali of Allah (A.S.) acts as a absolute sanctuary against Satan\'s whispers and instills clarity.',
      application: 'Develop a firm regular habit of reciting Quranic verses and prayers with clean hearts and sincerity to ward off negative thoughts.'
    },
    deeds: [
      'Recite Ayat Al-Kursi before sleeping for spiritual protection.',
      'Reflect on the spiritual status of Imams and stay steadfast in true conviction (Ikhlas).',
      'Seek refuge from bad influences (Waswas) through instant remembrance of Awliya Kiram.'
    ]
  },
  {
    id: 'fq2',
    term: 1,
    type: 'fiqh',
    title: 'ذكر الاغتسال (The Fiqh of Ghusl / Spiritual Bath)',
    arabicVerse: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ ... وَإِنْ كُنْتُمْ جُنُبًا فَاطَّهَّرُوا ... إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُطَتَهِّرِينَ',
    reference: 'سورة المائدة، آية ٦ & البقرة، آية ٢٢٢ (Page 108 & 35)',
    translation: 'O you who have believed, when you rise to pray, wash your faces and your forearms... And if you are in a state of ceremonial impurity, purify yourselves... Indeed, Allah loves those who are constantly repentant and loves those who purify themselves.',
    objectives: {
      knowledge: 'Recognize the specific steps, obligations (Faraid), and preferences (Sunan) of Ghusl as ordained in the Shari\'ah.',
      understanding: 'Appreciate how external bodily purification triggers internal spiritual elevation and unlocks prayer acceptance.',
      application: 'Commit to maintaining absolute ceremonial purity at all times, making Ghusl on designated days (Fridays, Eids, Miqat) without delay.'
    },
    deeds: [
      'Master the perfect sequence of Ghusl (Tartib: head/neck, right side, left side).',
      'Adopt clean personal hygiene rules before attending congregation services.',
      'Never delay spiritual purification when Ghusl becomes wajib.'
    ]
  },
  {
    id: 'fq3',
    term: 1,
    type: 'fiqh',
    title: 'ذكر التنظف وطهارات الفطرة (Natural Grooming & Hygiene)',
    arabicVerse: 'فِطْرَتَ اللَّهِ الَّتِي فَطَرَ النَّاسَ عَلَيْهَا',
    reference: 'سورة الروم، آية ٣٠ (Surah Al-Rum, 30 | Page 407)',
    translation: 'Adhere to the Fitrah (nature) of Allah upon which He has created mankind.',
    objectives: {
      knowledge: 'Identify the actions of Fitrah: clipping nails, facial grooming, clean scalp hygiene, and trimming underarms.',
      understanding: 'Contrast plain basic styling (Tanzif) with holy purification (Tahara) of the natural form, recognizing body as an Amanah.',
      application: 'Establish Friday grooming routines (trimming nails, grooming hair, using pleasant perfume/Attar).'
    },
    deeds: [
      'Clip finger and toe nails every Friday morning following the Sunnah pattern.',
      'Maintain premium mouth hygiene using Miswak or natural brush before prayers.',
      'Keep your clothes, school workbook, and desks spotless following Tahara principles.'
    ]
  },
  {
    id: 'fq4',
    term: 1,
    type: 'fiqh',
    title: 'ذكر الكلام والأعمال في الصلاة (Speech & Core Actions in Salat)',
    arabicVerse: 'قَدْ أَفْلَحَ الْمُؤْمِنُونَ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ',
    reference: 'سورة المؤمنون، آية ١ - ٢ (Surah Al-Mu\'minun, 1-2 | Page 342)',
    translation: 'Successful indeed are the believers: those who are humble and focused in their prayers.',
    objectives: {
      knowledge: 'Detail permissible actions, specific invocations, and forbidden movements/statements during prayer.',
      understanding: 'Understand the concept of Khushu (heartfelt humility) and focus: keeping the gaze strictly at the place of Sajdah (موضع السجود).',
      application: 'Divide prayer actions into Obligatory (Faraid), Exemptions (Rukhsa), Disliked (Karahah), and Prohibited (Man\'ah).'
    },
    deeds: [
      'Look strictly at the Sajdah spot during standing (Qiyam) to eliminate visual distraction.',
      'Recite Arabic phrases in Salat slowly, clearly prioritizing correct pronunciation (Makhraj).',
      'Reflect Khushu from prayer into your active daily interactions with family, parents, and teachers.'
    ]
  },
  {
    id: 'fq5',
    term: 1,
    type: 'fiqh',
    title: 'ذكر السهو في الصلوة (Compensating Mistakes | Sajdah Sahw)',
    arabicVerse: 'وَالنَّاشِطَاتِ نَشْطًا',
    reference: 'سورة النازعات، آية ٢ (Surah Al-Nazi\'at, 2 | Page 583)',
    translation: 'And by those [angels] who extract [souls with ease] and perform active duties.',
    objectives: {
      knowledge: 'Learn the specific Fiqh rulings on forgetfulness (Sahw) or doubts (Shakk) in the number of Raka\'ats completed.',
      understanding: 'Grasp the wisdom of Sajdah Sahw as a merciful Shari\'ah mechanism to validate imperfect deeds with enthusiasm (Nashat).',
      application: 'Train the mind to stay fully energetic and awake in religious duties, eliminating lethargy (Kasal) and casual errors.'
    },
    deeds: [
      'Maintain an active posture in actions: stand straight, make ruku gently without racing.',
      'Perform regular physical exercise and balanced diet routines to combat prayer drowsiness.',
      'Know the exact remedy for adding extra sajdas by practicing Sajdah Sahw exercises.'
    ]
  },
  {
    id: 'fq6',
    term: 1,
    type: 'fiqh',
    title: 'ذكر قطع الصلوة (Interruption & Safeguarding Prayers)',
    arabicVerse: 'وَالَّذِينَ يَصِلُونَ مَا أَمَرَ اللَّهُ بِهِ أَنْ يُوصَلَ وَيَخْشَوْنَ رَبَّهُمْ وَيَخَافُونَ سُوءَ الْحِسَابِ',
    reference: 'سورة الرعد، آية ٢١ (Surah Al-Ra\'d, 21 | Page 252)',
    translation: 'And those who join that which Allah has commanded to be joined, fear their Lord, and dread the terrible reckoning.',
    objectives: {
      knowledge: 'List valid and invalid reasons for deliberately cutting off (Qat\'-e-Salat) an ongoing prayer (e.g. saving a life, danger, snake).',
      understanding: 'Comprehend how prayer acts as a protective shield where only serious moral obligations can warrant an interruption.',
      application: 'Avoid inserting extraneous movements (such as checking phone alerts or looking around) during prayers.'
    },
    deeds: [
      'Disconnect your sensory alerts (phones, tablets) fully before beginning holy Salat.',
      'Begin Salat with a solid intent (Niyyah) that you will complete it without straying.',
      'Understand the values of life safety, where saving a child or stopping a disaster suspends standard prayer bindings.'
    ]
  },
  {
    id: 'fq7',
    term: 1,
    type: 'fiqh',
    title: 'ذكر الوتر وركعتي الفجر والقنوت (Witr, Sunnat of Fajr & Qunoot)',
    arabicVerse: 'وَالشَّفْعِ وَالْوَتْرِ',
    reference: 'سورة الفجر، آية ٣ (Surah Al-Fajr, 3 | Page 593)',
    translation: 'And [by] the even and the odd.',
    objectives: {
      knowledge: 'Learn the immense spiritual values of Shaf\'a, Witr, Fajr Sunnah, and the text of Du\'a al-Qunoot.',
      understanding: 'Understand the significance of Allah swearing an oath by even (Shaf\'a) and odd (Witr) as indicators of cosmic order and unity.',
      application: 'Formulate an unyielding routine to recite Witr and the Qunoot supplication with absolute presence of mind.'
    },
    deeds: [
      'Recite Du\'a al-Qunoot with soft humbleness, maintaining custom Du\'a posture.',
      'Wake up slightly early to complete Fajr Sunnat and collect the supreme blessings of the dawn.',
      'Overcome bedtime fatigue through proper scheduling to ensure virtual Witr prayers are never missed.'
    ]
  },
  {
    id: 'fq8',
    term: 1,
    type: 'fiqh',
    title: 'ذكر صلاة السنة والنافلة (Sunnah & Voluntary Salat)',
    arabicVerse: 'وَأْمُرْ أَهْلَكَ بِالصَّلَاةِ وَاصْطَبِرْ عَلَيْهَا',
    reference: 'سورة طه، آية ١٣٢ (Surah Ta-Ha, 132 | Page 321)',
    translation: 'And enjoin prayer upon your family and be constant therein.',
    objectives: {
      knowledge: 'Chart the detailed numbers of Raka\'ats for Sunnah and voluntary (Nafl) prayers associated with each Fard prayer.',
      understanding: 'Differentiate between recommended Sunnah, optional Nafl, and newly invented deviations (Bid\'ah) in congregation schedules.',
      application: 'Show ultimate endurance (Sabr) in performing extra voluntary worship, urging siblings and classmates to join.'
    },
    deeds: [
      'Make an extra voluntary "Extra Effort" in classes, homework, and praying habits.',
      'Offer voluntary and Sunnah prayers at home to bring divine blessing (Barakah) to the household.',
      'Memorize and apply the Prophet\'s teachings on Sunnah to safeguard faith structures.'
    ]
  },
  {
    id: 'fq9',
    term: 1,
    type: 'fiqh',
    title: 'ذكر الفطر للعلل العارضة (Fasting Exemptions & Compensation)',
    arabicVerse: 'فَمَنْ كَانَ مِنْكُمْ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِنْ أَيَّامٍ أُخَرَ ۗ يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ',
    reference: 'سورة البقرة، آية ١٨٥ (Surah Al-Baqarah, 185 | Page 28)',
    translation: 'So whoever among you is ill or on a journey, then an equal number of other days [must be fasted]. Allah intends for you ease and does not intend for you hardship.',
    objectives: {
      knowledge: 'Analyze valid dispensations for missing fasts during Ramadan (travel, illness, severe weakness) and compensation rules (Qada, Kaffarah).',
      understanding: 'Appreciate Shari\'ah\'s high-compassion (Yusr) in accommodating physical limitations, keeping devotion safe from over-exhaustion.',
      application: 'Never neglect an obligatory fast without a heavy valid reason, respecting the sanctity of the fasting month.'
    },
    deeds: [
      'Observe fasts with active focus, keeping all limb actions (tongue, eyes, ears) clean and in check.',
      'Appreciate your health state and maintain an Amanah (trustworthiness) mindset in daily promises.',
      'Study the rulings of traveling distance limits where fasting exemptions formally initiate.'
    ]
  },
  {
    id: 'fq10',
    term: 2,
    type: 'fiqh',
    title: 'ذكر وجوب الحج والتغليظ في التخلف عنه (Obligations of Hajj)',
    arabicVerse: 'وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا',
    reference: 'سورة آل عمران، آية ٩٧ (Surah Ali \'Imran, 97 | Page 62)',
    translation: 'And [due] to Allah from the people is a pilgrimage to the House - for whoever is able to find thereto a way.',
    objectives: {
      knowledge: 'Define Hajj as a foundational pillar, understanding the parameters of "Istita\'at al-Sabeel" (financial, health, security, travel path).',
      understanding: 'Grasp the severity of deliberately neglecting Hajj obligations when matching physical and financial values are satisfied.',
      application: 'Form a pure burning desire and long-term planning/saving structure to perform Hajj or Umrah early in life.'
    },
    deeds: [
      'Learn key boundary rules (Meeqat, Ihram, Tawaf, Sa\'ee) using dynamic charts.',
      'Respect equality (Musawat) and simple living through practicing moderation in clothing and expenses.',
      'Urge classmates to appreciate global unity themes represented during standard Hajj gatherings.'
    ]
  }
];

// ----------------------------------------------------
// Akhbar Lessons Library (1 to 17)
// ----------------------------------------------------
export const akhbarLessons: IslamicSyllabusItem[] = [
  {
    id: 'ak1',
    term: 1,
    type: 'akhbar',
    title: 'رسول الله صلع في هجرة (The Prophet\'s Historical Migration)',
    arabicVerse: 'وَمِنَ النَّاسِ مَنْ يَشْرِي نَفْسَهُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ ۗ وَاللَّه- رَؤُوفٌ بِالْعِبَادِ',
    reference: 'سورة البقرة، آية ٢٠٧ (Surah Al-Baqarah, 207 | Page 32)',
    translation: 'And of the people is he who sells himself, seeking the pleasure of Allah. And Allah is kind to [His] servants.',
    objectives: {
      knowledge: 'Grasp the detailed timeline of Hijrah, emphasizing Amir al-Mu\'minin Ali\'s (A.S.) heroic sacrifice (Fida) sleeping on the Prophet\'s bed.',
      understanding: 'Analyze how absolute devotion, courage, and shielding the Wali/Prophet ensures ultimate salvation and honor.',
      application: 'Sacrifice personal comfort, prioritizing the welfare of friends, parents, and community over individual whims.'
    },
    deeds: [
      'Offer timely support to friends and show high loyalty to classmates.',
      'Study historical geographical route maps connecting Makkah and Madinah.',
      'Be active in Da\'wah and Jamea program services (Milad, Ashara, local gatherings).'
    ]
  },
  {
    id: 'ak2',
    term: 1,
    type: 'akhbar',
    title: 'غزوة أحد (The Battle of Uhid & obedience)',
    arabicVerse: 'وَإِذْ غَدَوْتَ مِنْ أَهْلِكَ تُبَوِّئُ الْمُؤْمِنِينَ مَقَاعِدَ لِلْقِتَالِ ۗ وَاللَّهُ سَمِيعٌ عَلِيمٌ',
    reference: 'سورة آل عمران، آية ١٢١ (Surah Ali \'Imran, 121 | Page 65)',
    translation: 'And [remember] when you arose in the morning from your family to post the believers at their stations for the battle. And Allah is Hearing and Knowing.',
    objectives: {
      knowledge: 'Understand the sequence of Ghazwat Uhud, the strategic instructions given to the archers, and the martyrdom of Hazrat Hamzah.',
      understanding: 'Connect the setback at Uhud to the archers violating direct orders, drawing lessons on how non-obedience hurts the entire group.',
      application: 'Commit to executing tasks assigned by leaders, teachers, and parents with meticulous detail, avoiding half-hearted shortcuts.'
    },
    deeds: [
      'Actively follow classroom protocols and fulfill group roles without straying.',
      'Express profound gratitude for the major sacrifices made by historic protectors of Islam.',
      'Understand "Tawba-e-Nawhe" and the exemplary defense of Amir al-Mu\'minin (A.S.).'
    ]
  },
  {
    id: 'ak3',
    term: 1,
    type: 'akhbar',
    title: 'بيت الله يس أصنام سن كراي (Clearing Kaabah\'s Idols)',
    arabicVerse: 'وَعَهِدْنَا إِلَىٰ إِبْرَاهِيمَ وَإِسْمَاعِيلَ أَنْ طَهِّرَا بَيْتِيَ لِلطَّائِفِينَ وَالْعَاكِفِينَ وَالرُّكَّعِ السُّجُودِ',
    reference: 'سورة البقرة، آية ١٢٥ (Surah Al-Baqarah, 125 | Page 19)',
    translation: 'And We charged Abraham and Ishmael, [saying], "Purify My House for those who perform Tawaf and those who are staying [there] for worship and those who bow and prostrate."',
    objectives: {
      knowledge: 'Recall the historical cleansing of Kaabah by Prophet Muhammad (S.A.W.) and Maulana Ali (A.S.) stepping on the Prophet\'s shoulders.',
      understanding: 'Identify idols as both physical objects and internal vices (greed, arrogance, jealousy) that must be cast out from the heart.',
      application: 'Practice premium physical hygiene in mosques and active learning spaces, combined with character cleansing.'
    },
    deeds: [
      'Participate actively in cleanup and organization projects at local mosques, homes, or school.',
      'Cleanse your thoughts from arrogance (Kibr) and replace them with humility (Tawadhu).',
      'Study historic texts depicting Kaabah construction stages across major eras.'
    ]
  },
  {
    id: 'ak4',
    term: 1,
    type: 'akhbar',
    title: 'غزوة جمل (The Battle of Jamal | Upholding Treaties)',
    arabicVerse: 'يَا أَيُّهَا النَّبِيُّ جَاهِدِ الْكُفَّارَ وَالْمُنَافِقِينَ وَاغْلُظْ عَلَيْهِمْ ۚ وَمَأْوَاهُمْ جَهَنَّمُ ۖ وَبِئْسَ الْمَصِيرُ ... وَإِنْ نَكَثُوا أَيْمَانَهُمْ ... فَقَاتِلُوا أَئِمَّةَ الْكُفْرِ ۙ إِنَّهُمْ لَا أَيْمَانَ لَهُمْ لَعَلَّهُمْ يَنْتَهُونَ',
    reference: 'سورة التوبة/البقرة (Pages 19 & 64)',
    translation: 'O Prophet, strive against the disbelievers and the hypocrites and be harsh upon them... And if they break their oaths... fight the leaders of disbelief, for indeed, there are no oaths [sacred] to them.',
    objectives: {
      knowledge: 'Detail the triggers of Battle of Jamal and Maulana Ali\'s standard approach of avoiding conflict until standard diplomacy failed.',
      understanding: 'Connect "Nakth" (breach of oaths) as a destructive moral failure that breaks communities, and value keeping Mithaq covenants.',
      application: 'Keep small daily promises to classmates and relatives, learning that a promise is a solemn lifetime trust.'
    },
    deeds: [
      'Never criticize behind-the-scenes systems; discuss concerns with honest directly and respectfully.',
      'Exercise high self-discipline during arguments, maintaining total calm (Hilm).',
      'Value loyal friendships and fulfill family responsibilities without fail.'
    ]
  },
  {
    id: 'ak5',
    term: 1,
    type: 'akhbar',
    title: 'موالتنا فاطمة ط ع نا پرده ني ذكر (Modesty and Grace of Fatima)',
    arabicVerse: 'يَا أَيُّهَا النَّبِيُّ قُلْ لِأَزْوَاجِكَ وَبَنَاتِكَ وَنِسَاءِ الْمُؤْمِنِينَ يُدْنِينَ عَلَيْهِنَّ مِنْ جَلَابِيبِهِنَّ ۚ ذَٰلِكَ أَدْنَىٰ أَنْ يُعْرَفْنَ فَلَا يُؤْذَيْنَ ۗ وَكَانَ اللَّهُ غَفُورًا رَحِيمًا',
    reference: 'سورة الأحزاب، آية ٥٩ (Surah Al-Ahzab, 59 | Page 426)',
    translation: 'O Prophet, tell your wives and your daughters and the women of the believers to draw their outer garments close over themselves. That is more suitable that they will be known and not be abused. And ever is Allah Forgiving and Merciful.',
    objectives: {
      knowledge: 'Detail the legendary modesty of Maulatena Fatima (A.S.) and the high spiritual purpose of Hijab/Purdah in Dawoodi Bohra culture (Rida).',
      understanding: 'Value self-respect and dignity over flash digital praise, identifying Rida as a crown of elegance and cultural distinctiveness.',
      application: 'Develop high wisdom when navigating modern digital avenues (Social Media, temporary fashion trends), choosing safe environments.'
    },
    deeds: [
      'Wear the elegant cultural dress (Rida/Saya-Kurta) with extreme pride during religious events and classes.',
      'Interact on social media with premium boundaries: value privacy, keep personal photos protected.',
      'Display majestic dignity in public interactions, modeling soft behavior (Haya).'
    ]
  }
];

// ----------------------------------------------------
// Adab Lessons Library (Prose and Qasaid)
// ----------------------------------------------------
export const adabLessons: IslamicSyllabusItem[] = [
  {
    id: 'ad_amanah',
    term: 1,
    type: 'adab',
    title: 'الأمانة والدِيانة (Trustworthiness, Honesty & Anti-Ingratitude) - Prose Lesson 1',
    arabicVerse: 'إِنَّ اللَّهَ يَأْمُرُكُمْ أَنْ تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا',
    reference: 'سورة النساء، آية ٥٨ (Surah Al-Nisa, Verse 58 | Page 5)',
    translation: 'Indeed, Allah commands you to render trusts (Amanat) to whom they are due.',
    objectives: {
      knowledge: 'Memorize the core Holy Verse, Prophet Hadith "الْخِيَانَةُ تَجُرُّ الْفَقْرَ", and Word of Wisdom "فَسَدَتْ نِعْمَةٌ مَنْ كَفَرَهَا" along with semantic word roots.',
      understanding: 'Understand the multi-fold nature of trusts (Amanat) and how failure/cheating harms community security, spiritual bounds, and draws poverty.',
      application: 'Form a rigorous habit of returning borrowed properties immediately, delivering found lost items to administrators, and acknowledging community blessings.'
    },
    deeds: [
      'Always return borrowed books, pens, or items of colleagues/friends immediately after use.',
      'If you find a lost item within the Madrasah borders, immediately deliver it to the lost-and-found school desk.',
      'Acknowledge the great blessing of "Faiz al-Mawaid al-Burhaniyah" (FMB) meals by finishing food completely without waste.'
    ]
  },
  {
    id: 'ad_sakhawat',
    term: 1,
    type: 'adab',
    title: 'السخاوة والشُّح (Generosity vs. Stinginess) - Prose Lesson 2',
    arabicVerse: 'وَمَنْ يَبْخَل_ فَإِنَّمَا يَبْخَلُ عَنْ نَفْسِهِ',
    reference: 'سورة محمد، آية ٣٨ (Surah Muhammad, Verse 38 | Page 10)',
    translation: 'And whoever is stingy is only stingy, in reality, toward his own soul.',
    objectives: {
      knowledge: 'Detail the Quranic verse, Hadith "اتَّقُوا الشُّحَّ فَإِنَّ الشُّحَّ أَهْلَكَ مَنْ كَانَ قَبْلَكُمْ" and Word of Wisdom "دِينَارُ الشَّحِيحِ حَجَرٌ".',
      understanding: 'Contrast plain stinginess (Shuh) and generosity (Sakhawat). Appreciate why a miser’s wealth is compared to a useless stone.',
      application: 'Develop a helpful nature (service-mindedness) by utilizing your money, knowledge, and tools to relieve people during hardships.'
    },
    deeds: [
      'Deduct a portion of your weekly pockets to directly finance any noble charity or cause.',
      'Offer your study files and notebooks to help absent friends catch up before the examination.',
      'Offer maximum seating comfort to elderly/fellow believers at crowded religious sermons (Majalis).'
    ]
  },
  {
    id: 'ad_rahmah',
    term: 1,
    type: 'adab',
    title: 'صلة الرحم والتحية (Kindred Bonds, Salaam & Love) - Prose Lesson 3',
    arabicVerse: 'وَأُولُو الْأَرْحَامِ بَعْضُهُمْ أَوْلَىٰ بِبَعْضٍ فِي كِتَابِ اللَّهِ',
    reference: 'سورة الأنفال، آية ٧٥ (Surah Al-Anfal, Verse 75 | Page 14)',
    translation: 'And those of blood relationship (Kindred) are closer to one another in the decree of Allah.',
    objectives: {
      knowledge: 'Study the obligations of family ties, Hadith "صِلُوا أَرْحَامَكُمْ وَلَوْ بِالسَّلَامِ", and Kalam "قُلُوبُ الرِّجَالِ وَحْشِيَّةٌ فَمَنْ تَأَلَّفَهَا أَقْبَلَتْ إِلَيْهِ".',
      understanding: 'Value the role of greetings (Salaam) and sweet speech in taming wild feelings and cementing relationships.',
      application: 'Adopt a constant daily ritual of offering loving handshakes and greetings to family members, and forgive friends\' mistakes.'
    },
    deeds: [
      'Kiss the hands of your parents every morning and night, wishing them "Assalamu Alaikum" with deep affection.',
      'Greet teachers, mentors, and friends immediately with a bright smile prior to speaking.',
      'Construct a customized warm greeting letter to distant relatives during Shehrullah to restore connections.'
    ]
  },
  {
    id: 'ad_rizq',
    term: 1,
    type: 'adab',
    title: 'طلب الرزق والصدقة (Sustenance, Business-Mindfulness & Sadawah) - Prose Lesson 4',
    arabicVerse: 'اللَّهُ لَطِيفٌ بِعِبَادِهِ يَرْزُقُ مَنْ يَشَاءُ ۖ وَهُوَ الْقَوِيُّ الْعَزِيزُ',
    reference: 'سورة الشورى، آية ١٩ (Surah Al-Shura, Verse 19 | Page 19)',
    translation: 'Allah is subtle/gracious to His servants; He provisions whom He wills, and He is the Powerful, the Exalted in Might.',
    objectives: {
      knowledge: 'Memorize the core holy verse, Hadith "الرِّزْقُ أَشَدُّ طَلَبًا لِلْعَبْدِ مِنْ أَجَلِهِ", and Word "إِذَا أَمْلَقْتُمْ فَتَاجِرُوا اللَّهَ بِالصَّدَقَةِ".',
      understanding: 'Appreciate how charity acts as a mystical trade with Allah that boosts sustenance during times of monetary inflation.',
      application: 'Form a business development mindset combined with selfless service-mindedness, and happily calculate religious dues (Wajibut).'
    },
    deeds: [
      'Recite the verse of "Allah Lateefun bi-Ibaadihi" 110 times daily as prescribed to summon barakah in life.',
      'Develop business-mindedness by choosing topics and skills that boost self-reliance and local community trade.',
      'Contribute regularly to local developmental interest-free loan funds (Qardan Hasana) to assist new start-ups.'
    ]
  },
  {
    id: 'ad_mithaq',
    term: 2,
    type: 'adab',
    title: 'الوفاء بالميثاق وأحكام الشريعة (Fulfilling Mithaq, Loyalty & Shari\'ah Pride) - Prose Lesson 5',
    arabicVerse: 'الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا',
    reference: 'سورة المائدة، آية ٣ (Surah Al-Ma\'idah, Verse 3 | Page 25)',
    translation: 'This day I have perfected for you your religion, completed My favor upon you, and approved for you Islam as your religion.',
    objectives: {
      knowledge: 'Memorize the Completion Verse, Prophet Hadith "مَنْ غَشَّنَا فَلَيْسَ مِنَّا" (He who deceives is not of us), and Kalam "خَابَتْ صَفْقَةُ مَنْ بَاعَ الدِّينَ بِالدُّنْيَا".',
      understanding: 'Recognize the critical status of Ghadir Khum as the completion mark of faith, and understand how cheating/Riba nullifies faith deeds.',
      application: 'Hold ultimate loyalty to Mithaq covenants, maintain cultural dress pride (Rida, Saya-Kurta, Topi), and avoid commercial deceit.'
    },
    deeds: [
      'Maintain Dawoodi Bohra identity (wearing elegant Rida or Topi/Saya-Kurta) securely at home, gatherings, and while traveling.',
      'Practice complete honesty, avoiding any deceptive shortcuts like attendance proxies (ITS scan deceit) or exam cheating.',
      'Attend the sermons of Ghadir Khum and Ashara Mubaraka regularly with pure hearts, submitting covenant pacts.'
    ]
  },
  {
    id: 'ad_speech',
    term: 2,
    type: 'adab',
    title: 'حفظ اللسان والسكوت (Pristine Speech, Truth & Silence Dignity) - Prose Lesson 6',
    arabicVerse: 'يَحْلِفُونَ بِاللَّهِ مَا قَالُوا وَلَقَدْ قَالُوا كَلِمَةَ الْكُفْرِ وَكَفَرُوا بَعْدَ إِسْلَامِهِمْ',
    reference: 'سورة التوبة، آية ٧٤ (Surah Al-Tawbah, Verse 74 | Page 30)',
    translation: 'They swear by Allah that they did not say [anything bad] while they had indeed said the word of disbelief...',
    objectives: {
      knowledge: 'Analyze the warning against hypocritical speech, Prophet Hadith "مَنْ كَثُرَ كَلَامُهُ كَثُرَ سَقَطُهُ", and Word "عَيْبُ الْكَلَامِ تَطْوِيلُهُ".',
      understanding: 'Appreciate how excessive speech triggers errors (reaches many slip-ups), and why silence behaves like gold compared to silver speech.',
      application: 'Measure every statement carefully, practicing concise and true conversation while keeping far from backbiting (Gheebat).'
    },
    deeds: [
      'Commit to absolute truthfulness and accuracy in jokes, descriptions, and written messages.',
      'Adopt the "3-second pause" before answering to keep speech brief, targeted, and highly respectful.',
      'Politely excuse yourself from circles or channels engaged in gossiping, mocking, or critical backbiting.'
    ]
  },
  {
    id: 'q_adabt_nafsi',
    term: 1,
    type: 'adab',
    title: 'أَدَّبْتُ نَفْسِي (Self-Discipline & Taqwa) - Qasida Course 1',
    arabicVerse: 'أَدَّبْتُ نَفْسِي فَمَا وَجَدْتُ لَهَا * بِغَيْرِ تَقْوَى الْإِلَهِ مِنْ أَدَبِ',
    reference: 'ديوان أمير المؤمنين علي بن أبي طالب عليه السلام (Page 30)',
    translation: 'I disciplined my soul, but I did not find any better ornament for it than the fear/consciousness of Allah (Taqwa).',
    objectives: {
      knowledge: 'Recite and write the 4 couplets of the Qasida including: "مَا كُلُّ حَالَاتِهَا وَإِنْ قَصُرَتْ * أَفْضَلَ مِنْ صَمْتِهَا عَنِ الْكَذِبِ".',
      understanding: 'Grasp how inner discipline and avoiding backbiting (Gheebat) of people represents the highest moral obligation in all scriptures.',
      application: 'Nurture standard silence over false assertions, honoring the continuous fear and consciousness of Allah'
    },
    deeds: [
      'Practice standard silence when an argument arises, resisting the temptation to win through shouting or untrue words.',
      'Reflect on the poetry’s guidance on preserving others\' reputations, keeping secrets safe.'
    ]
  },
  {
    id: 'q_salamun_ala',
    term: 1,
    type: 'adab',
    title: 'سَلَامٌ عَلَى الْعِتْرَةِ (Greetings to Ahl al-Bayt) - Qasida Course 2',
    arabicVerse: 'سَلَامٌ عَلَى الْعِتْرَةِ الطَّاهِرَةِ * وَأَهْلًا بِأَنْوَارِهَا الزَّاهِرَةِ',
    reference: 'ديوان الداعي الأجل سيدنا المؤيد الشيرازي رضوان الله عليه (Page 34)',
    translation: 'Peace be upon the pure family of the Prophet, and welcome to their brilliant, glowing lights.',
    objectives: {
      knowledge: 'Memorize 14 selected couplets praising the Household of the Prophet and their unparalleled pre-eternal light and guidance.',
      understanding: 'Understand the central status of Al-Itrah al-Tahirah (the pure household) as the ultimate salvation vessel in worldly darkness.',
      application: 'Regularly offer praises of Ahl al-Bayt, seeking deep spiritual connection to their continuous successors.'
    },
    deeds: [
      'Recite the selected beautiful couplets of "Salamun ala al-Itrah" in assembly or local gatherings with sweet melody.',
      'Research the status and struggles of Al-Mo\'ayyad al-Shirazi in conveying truth.'
    ]
  },
  {
    id: 'q_biali_nabi',
    term: 1,
    type: 'adab',
    title: 'بِآلِ النَّبِيِّ الْمُصْطَفَى (Elevated Honor via Awliya) - Qasida Course 3',
    arabicVerse: 'بِآلِ النَّبِيِّ الْمُصْطَفَى عَزَّ جَانِبِي * وَلَوْلَاهُمُ انْسَدَّتْ عَلَيَّ مَذَاهِبِي',
    reference: 'ديوان الداعي الأجل سيدنا عبدعلي سيف الدين رضوان الله عليه (Page 44)',
    translation: 'Through the family of the chosen Prophet, my honor is elevated; and without them, all paths of knowledge would have been closed.',
    objectives: {
      knowledge: 'Study and commit to memory 6 rich verses highlighting and celebrating our continuous lineage of spiritual directors.',
      understanding: 'Grasp the absolute value of the "Mazaheb" (paths of truths) kept safe by the Du\'at Mutlaqeen, preserving faith across eras.',
      application: 'Formulate an unyielding loyalty to Jamea tus Saifiyah traditions and high Da\'wah standards of knowledge.'
    },
    deeds: [
      'Show ultimate respect to teachers and helpers of knowledge, viewing them as instruments of Ahl al-Bayt.',
      'Model great patience and decorum in classrooms, carrying booklets with physical hygiene.'
    ]
  },
  {
    id: 'q_asammi_zi',
    term: 2,
    type: 'adab',
    title: 'أَسَمِّي ذِي الْعَرْشِ (Praising the High Light of Ali) - Qasida Course 4',
    arabicVerse: 'أَسَمِّي ذِي الْعَرْشِ الْعَظِيمِ عِلِيَّا * مَا كُنْتُ إِلَّا نُورَهُ الْأَزَلِيَّا',
    reference: 'ديوان الداعي الأجل سيدنا طاهر سيف الدين رضوان الله عليه (Page 50)',
    translation: 'I address the High Owner of the Throne, Ali; you were nothing but His primordial light.',
    objectives: {
      knowledge: 'Memorize and analyze 8 elegant verses depicting Maulana Ali’s pre-eternal status, divine light, and unique support of Islam.',
      understanding: 'Explain how the name "Ali" connects directly with the divine attributes and serves as the continuous source of courage.',
      application: 'Apply courage and resilience in faced academic chores, declaring "Ya Ali" to override any feelings of hesitation.'
    },
    deeds: [
      'Begin any challenging task, homework, or math sheet by seeking divine help (Al-Madad).',
      'Actively study the life and heroic sacrifices of Maulana Ali (A.S.) to implement true courage in life.'
    ]
  },
  {
    id: 'q_fi_madhikum',
    term: 2,
    type: 'adab',
    title: 'فِي مَدْحِكُمُ نَزَلَ الْقُرْآنُ (Quran as Praises of Awliya) - Qasida Course 5',
    arabicVerse: 'فِي مَدْحِكُمْ نَزَلَ الْقُرْآنُ تَنْزِيلَا * وَفُصِّلَتْ بِكُمُ الْآيَاتُ تَفْصِيلَا',
    reference: 'ديوان الداعي الأجل سيدنا طاهر سيف الدين رضوان الله عليه (Page 58)',
    translation: 'In your praise was the Quran revealed, and through you were the verses explained in detail.',
    objectives: {
      knowledge: 'Memorize 5 distinct verses linking Quranic verses and praises to the sacred progeny of Prophet Muhammad (S.A.W.).',
      understanding: 'Grasp how the Ahl al-Bayt and their successors are the "Speaking Quran" (القرآن الناطق) who translate ink letters into living realities.',
      application: 'Approach the Holy Quran with high spiritual focus, recognizing its dynamic connection to our guides.'
    },
    deeds: [
      'Maintain an immaculate recitation routine, with correct pronunciation (Tajweed), of daily Surahs.',
      'Urge teammates and siblings to read and reflect deeply on the values of the Holy Descendants.'
    ]
  },
  {
    id: 'q_saiful_huda',
    term: 2,
    type: 'adab',
    title: 'سَيْفُ الْهُدَى سَيْفُ الْإِمَامِ (Praising Historical Spiritual Guides) - Qasida Course 6',
    arabicVerse: 'سَيْفُ الْهُدَى سَيْفُ الْإِمَامِ الشَّهِيرِ * عَبْدُ عَلِيٍّ ذُو الْمَقَامِ الْخَطِيرِ',
    reference: 'ديوان الداعي الأجل سيدنا طاهر سيف الدين رضوان الله عليه (Page 62)',
    translation: 'The Sword of Guidance, the famous sword of the Imam - Syedna Abdeali Saifuddin of majestic status.',
    objectives: {
      knowledge: 'Learn 6 verses dedicated to the historic Da\'i Syedna Abdeali Saifuddin, detailing his unparalleled contribution to Bohra academy.',
      understanding: 'Compare the modern academic structure of Jamea tus Saifiyah with its foundation laid by previous noble guides.',
      application: 'Dedicate effort to studies as an investment in the spiritual community, valuing Jamea\'s preservation of classical arts.'
    },
    deeds: [
      'Commit to absolute academic excellence, writing notes beautifully and cleanly.',
      'Show deep appreciation for the classical studies curricula (Darse Saifee) and the legacy of academic preservation.'
    ]
  },
  {
    id: 'q_rida_ali',
    term: 2,
    type: 'adab',
    title: 'رِضَاءُ آلِ الرَّسُولِ مَطْلُوبِي (Al-Rida and ultimate target) - Qasida Course 7',
    arabicVerse: 'رِضَاءُ آلِ الرَّسُولِ مَطْلُوبِي * عَطَاءُ بَيْتِ الْبَتُولِ مَطْلُوبِي',
    reference: 'ديوان الداعي الأجل سيدنا محمد برهان الدين رضوان الله عليه (Page 66)',
    translation: 'The pleasure of the Prophet\'s family is my ultimate goal; the blessing of Fatima\'s household is my absolute desire.',
    objectives: {
      knowledge: 'Memorize 4 couplets that symbolize a lifetime devotion slogan, aligning desires with the pleasure of Aqa Moula (T.U.S.).',
      understanding: 'Understand that true success comes from matching individual choices with the divine pleasure mapped by the Prophet\'s lineage.',
      application: 'Formulate an standard code of ethics, filtering digital posts and personal projects to ensure zero conflict with holy guidelines.'
    },
    deeds: [
      'Write the motto "Rida al-Rasool" on your notebook margins to keep your purpose constantly visible.',
      'Verify that all your recreational activities, digital memberships, and sports matches display positive, respectful character.'
    ]
  },
  {
    id: 'q_alamma_bideen',
    term: 2,
    type: 'adab',
    title: 'أَلَمَّ بِدَيْنِ اللَّهِ (The Touching Elegy) - Qasida Course 8',
    arabicVerse: 'أَلَمَّ بِدَيْنِ اللَّهِ أَدْهَى الشَّدَائِدِ * بِعَيْبَةِ دَاعٍ كَانَ زَيْنَ الْمَسَاجِدِ',
    reference: 'ديوان الداعي الأجل سيدنا مفضل سيف الدين طالع عمره الشريف (Page 70)',
    translation: 'The most severe calamity has descended upon the religion of Allah, in the loss of the Da\'i who was the ornament of the mosques.',
    objectives: {
      knowledge: 'Memorize 6 select elegiac verses (Rasa) composed by Syedna Mufaddal Saifuddin in profound memory of Syedna Mohammed Burhanuddin.',
      understanding: 'Appreciate the deep spiritual connection and supreme loyalty represented by the successor (Mansoos) towards his spiritual predecessor.',
      application: 'Express gratitude for the historical guidance of our previous guides through continuous prayers and deeds.'
    },
    deeds: [
      'Read and reflect on the glorious history and community-building works of Syedna Mohammed Burhanuddin (R.A.).',
      'Actively participate in community prayers and social development schemes (FMB, Qardan Hasana).'
    ]
  }
];

// ----------------------------------------------------
// Term 1 & 2 Week-By-Week Planner (1 to 20 per Term)
// ----------------------------------------------------
export const weeklyPlanner: WeeklyPlan[] = [
  // TERM 1
  {
    week: 1,
    term: 1,
    hq: { title: 'Surah Al-Muzzammil', target: 'Verses 1 to 5', desc: 'Focus on clear pronunciation (Makhraj), correct vowels, and baseline memorization.' },
    ha: { title: 'Wudhu Supplications (إعادة)', desc: 'Revision of cleansing prayers with steps focus.' },
    fq: { topic: 'Imam\'s Status (سبق ١)', lessonId: 'fq1', hasWb: false },
    ak: { topic: 'Prophet\'s Migration (سبق ١)', lessonId: 'ak1', hasWb: false },
    ad: { topic: 'Adab: Du\'a of Sulaiman', desc: 'In-depth recitation of "Rabbi inni limaa anzalta..."', hasWb: false }
  },
  {
    week: 2,
    term: 1,
    hq: { title: 'Surah Al-Muzzammil', target: 'Verses 6 to 9', desc: 'Memorization of night-vigil values, learning elongation (Mad) and Sukoon stops.' },
    ha: { title: 'Supplications After Prayers (إعادة)', desc: 'Practicing Tasbeeh of Fatima and prayers after Salat.' },
    fq: { topic: 'Imam\'s Status (سبق ١ + WB)', lessonId: 'fq1', hasWb: true },
    ak: { topic: 'Prophet\'s Migration (سبق ١ + WB)', lessonId: 'ak1', hasWb: true },
    ad: { topic: 'Adab: Sulaiman\'s Supplication + WB', desc: 'Workbook exercises on trust in Allah\'s mercy.', hasWb: true }
  },
  {
    week: 3,
    term: 1,
    hq: { title: 'Surah Al-Muzzammil', target: 'Verses 10 to 12', desc: 'Recitation practice of patience under mocking, understanding the warnings.' },
    ha: { title: 'Salat Invocations (إعادة)', desc: 'Core Salat statements and their translations.' },
    fq: { topic: 'Fiqh of Ghusl (سبق ٢)', lessonId: 'fq2', hasWb: false },
    ak: { topic: 'The Battle of Uhud (سبق ٢)', lessonId: 'ak2', hasWb: false },
    ad: { topic: 'Adab: Forgiveness Prayer', desc: 'Supplication logic: "Rabbana la tu\'akhidhna..."', hasWb: false }
  },
  {
    week: 4,
    term: 1,
    hq: { title: 'Surah Al-Muzzammil', target: 'Verses 13 to 15', desc: 'Revision of correct transitions, practicing difficult vocal markers.' },
    ha: { title: 'Dua Al-Ta\'qeeb (إعادة)', desc: 'Revision of standard supplication post-Salat.' },
    fq: { topic: 'Fiqh of Ghusl (سبق ٢ + WB)', lessonId: 'fq2', hasWb: true },
    ak: { topic: 'The Battle of Uhud (سبق ٢ + WB)', lessonId: 'ak2', hasWb: true },
    ad: { topic: 'Adab: Forgiveness Prayer + WB', desc: 'Completing workbook charts matching excuses and regrets.', hasWb: true }
  },
  {
    week: 5,
    term: 1,
    hq: { title: 'Surah Al-Muzzammil', target: 'Verses 16 to 20', desc: 'Transition elements, learning rules of Nun Sakinah (Ghunnah, Izhaar).' },
    ha: { title: 'Dua Al-Qurb (إعادة)', desc: 'Prayer for seeking spiritual closeness.' },
    fq: { topic: 'Fiqh of Hygiene (سبق ٣)', lessonId: 'fq3', hasWb: false },
    ak: { topic: 'KAABAH Cleansing (سبق ٣)', lessonId: 'ak3', hasWb: false },
    ad: { topic: 'Adab: Light Completeness', desc: 'Supplication logic: "Rabbana atmim lana noorana..."', hasWb: false }
  },
  {
    week: 6,
    term: 1,
    hq: { title: 'Surah Al-Muzzammil', target: 'Verse 20 (Part 2)', desc: 'Focus on prayers, charity, and seeking forgiveness from Allah.' },
    ha: { title: 'Dua Al-Qurb (إعادة) + WB', desc: 'Completing exercises on closeness and heart-cleansing.' },
    fq: { topic: 'Fiqh of Hygiene (سبق ٣ + WB)', lessonId: 'fq3', hasWb: true },
    ak: { topic: 'KAABAH Cleansing (سبق ٣ + WB)', lessonId: 'ak3', hasWb: true },
    ad: { topic: 'Adab: Light Completeness + WB', desc: 'Evaluating behaviors that diminish spiritual light.', hasWb: true }
  },
  {
    week: 7,
    term: 1,
    hq: { title: 'Surah Al-Jinn', target: 'Verses 1 to 4', desc: 'Starting new Surah. Pronunciation of Jinn reactions to hearing Quran.' },
    ha: { title: 'Dua of Dai of the Era (إعادة)', desc: 'Supplication for the long life of the Al-Dai al-Mutlaq.' },
    fq: { topic: 'Salat Actions (سبق ٤)', lessonId: 'fq4', hasWb: false },
    ak: { topic: 'Battle of Jamal (سبق ٤)', lessonId: 'ak4', hasWb: false },
    ad: { topic: 'Adab: Keeping Trusts', desc: 'Quranic core text: "Innal Laha ya\'murukum..."', hasWb: false }
  },
  {
    week: 8,
    term: 1,
    hq: { title: 'Surah Al-Jinn', target: 'Verses 5 to 8', desc: 'Analyzing the warnings on Jinn entering celestial boundaries.' },
    ha: { title: 'Fawt-e-Namaz Supplications', desc: 'Recitation of "Allahumma anta thiqatee..." with makhraj.' },
    fq: { topic: 'Salat Actions (سبق ٤ + WB)', lessonId: 'fq4', hasWb: true },
    ak: { topic: 'Battle of Jamal (سبق ٤ + WB)', lessonId: 'ak4', hasWb: true },
    ad: { topic: 'Adab: Keeping Trusts + WB', desc: 'Completing Amanah (Trustworthiness) charts.', hasWb: true }
  },
  {
    week: 9,
    term: 1,
    hq: { title: 'Unit Test 1 Revision', target: 'All verses of Al-Muzzammil & partial Jinn', desc: 'Absolute revision session of Hifz and pronunciation with teachers.' },
    ha: { title: 'General Supplication Revision', desc: 'Oral test on Salat and Wudhu parts.' },
    fq: { topic: 'Fiqh Revision', lessonId: 'fq1', hasWb: true },
    ak: { topic: 'Akhbar Revision', lessonId: 'ak1', hasWb: true },
    ad: { topic: 'Revision & Oral Assessments', desc: 'Evaluating the previous weeks\' workbook lessons.', hasWb: true }
  },
  {
    week: 10,
    term: 1,
    hq: { title: 'Surah Al-Jinn', target: 'Verses 9 to 12', desc: 'Focus on seeking straight path and understanding worldly blessings.' },
    ha: { title: 'Supplication of Kaabah (بالتمام)', desc: 'Memorization and full reciting of holy Kaabah prayers.' },
    fq: { topic: 'Mistakes in Salat (سبق ٥)', lessonId: 'fq5', hasWb: false },
    ak: { topic: 'Modesty of Fatima (سبق ٥)', lessonId: 'ak5', hasWb: false },
    ad: { topic: 'Adab: Worldly Deception', desc: 'Core and translation focus: "Wa mal hayatud dunya..."', hasWb: false }
  },

  // TERM 2
  {
    week: 1,
    term: 2,
    hq: { title: 'Surah Nooh', target: 'Verses 1 to 5', desc: 'Starting Term 2 Quran curriculum with Tanween (double-vowels).' },
    ha: { title: 'Dua al-Wudhu (إعادة ٢)', desc: 'Practice Ghusl and Wudhu supplications.' },
    fq: { topic: 'Hajj Obligation (سبق ١٠)', lessonId: 'fq10', hasWb: false },
    ak: { topic: 'The Shield of Imam (سبق ١٠)', lessonId: 'ak1', hasWb: false },
    ad: { topic: 'Qasida: Adabt Nafsi', desc: 'Introductory couplets of Adabt Nafsi on self-discpline.', hasWb: false }
  },
  {
    week: 2,
    term: 2,
    hq: { title: 'Surah Nooh', target: 'Verses 6 to 10', desc: 'Focus on Shaddah and Quranic nasal sounds.' },
    ha: { title: 'Namaz Dua (إعادة ٢)', desc: 'Revision of complete Salat prayers.' },
    fq: { topic: 'Hajj Obligation (سبق ١٠ + WB)', lessonId: 'fq10', hasWb: true },
    ak: { topic: 'The Shield of Imam (سبق ١٠ + WB)', lessonId: 'ak1', hasWb: true },
    ad: { topic: 'Qasida: Adabt Nafsi + WB', desc: 'Analytical exercises on character enrichment.', hasWb: true }
  }
];

// Helper to filter syllabus items
export function getSubjectItems(type: 'fiqh' | 'akhbar' | 'adab' | 'tadrib') {
  if (type === 'fiqh') return fiqhLessons;
  if (type === 'akhbar') return akhbarLessons;
  if (type === 'adab') return adabLessons;
  return [];
}
