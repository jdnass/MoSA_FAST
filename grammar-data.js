// Original MoSA FAST MSA grammar textbook. All contextual excerpts refer to existing course lines.
window.MOSA_GRAMMAR = {
  "parts": [
    {
      "title": "Foundations",
      "ar": "الْأُسُسُ",
      "subtitle": "Building simple sentences",
      "color": "blue",
      "icon": "١",
      "start": 1,
      "end": 6
    },
    {
      "title": "Nouns & Descriptions",
      "ar": "الْأَسْمَاءُ وَالصِّفَاتُ",
      "subtitle": "Building and expanding noun phrases",
      "color": "green",
      "icon": "٢",
      "start": 7,
      "end": 14
    },
    {
      "title": "Essential Verbs",
      "ar": "الْأَفْعَالُ",
      "subtitle": "Expressing actions across time",
      "color": "orange",
      "icon": "٣",
      "start": 15,
      "end": 24
    },
    {
      "title": "Numbers, Time & Modifiers",
      "ar": "الْأَعْدَادُ وَالظُّرُوفُ",
      "subtitle": "Adding precision to sentences",
      "color": "purple",
      "icon": "٤",
      "start": 25,
      "end": 30
    },
    {
      "title": "Arabic Word Formation",
      "ar": "الِاشْتِقَاقُ",
      "subtitle": "Understanding roots and word families",
      "color": "teal",
      "icon": "٥",
      "start": 31,
      "end": 36
    },
    {
      "title": "Complex Sentences",
      "ar": "الْجُمَلُ الْمُرَكَّبَةُ",
      "subtitle": "Connecting ideas and relationships",
      "color": "pink",
      "icon": "٦",
      "start": 37,
      "end": 44
    },
    {
      "title": "Intermediate & Advanced Structures",
      "ar": "تَرَاكِيبُ مُتَقَدِّمَةٌ",
      "subtitle": "Developing more sophisticated MSA",
      "color": "red",
      "icon": "٧",
      "start": 45,
      "end": 52
    },
    {
      "title": "Advanced Case Endings",
      "ar": "الإِعْرَابُ الْمُتَقَدِّمُ",
      "subtitle": "Refining grammatical accuracy",
      "color": "indigo",
      "icon": "٨",
      "start": 53,
      "end": 56
    }
  ],
  "chapters": [
    {
      "id": 1,
      "title": "Personal pronouns",
      "ar": "الضَّمَائِرُ الْمُنْفَصِلَةُ",
      "overview": "Independent pronouns identify who is speaking, being addressed, or being discussed. Arabic distinguishes person, gender and number.",
      "rules": [
        "Arabic has separate masculine and feminine forms of “you” and “they”; the dual refers to exactly two people.",
        "The first-person forms أنا and نحن do not distinguish gender.",
        "Verbs already identify their subjects, so an independent pronoun is often omitted unless it adds emphasis or clarity."
      ],
      "mistake": "Do not translate every English subject pronoun mechanically. أَسْكُنُ alone already means “I live.”",
      "examples": [
        [
          "أَنَا طَالِبٌ.",
          "anā ṭālibun",
          "I am a student (male).",
          "First person singular."
        ],
        [
          "أَنْتِ طَالِبَةٌ.",
          "anti ṭālibatun",
          "You are a student (female).",
          "Second person feminine."
        ],
        [
          "هُمَا طَبِيبَانِ.",
          "humā ṭabībāni",
          "They are two doctors (male or mixed pair).",
          "Third person dual."
        ],
        [
          "نَحْنُ طُلَّابٌ فِي الْجَامِعَةِ.",
          "naḥnu ṭullābun fī al-jāmiʿati",
          "We are students at the university.",
          "First-person plural has no gender distinction."
        ]
      ],
      "quiz": [
        [
          "Which pronoun addresses two people?",
          "أَنْتُمَا",
          "أَنْتُمْ",
          "هُمَا",
          "أنتما is the second-person dual for either gender."
        ],
        [
          "Choose “she”.",
          "هِيَ",
          "هُوَ",
          "أَنْتِ",
          "هي is third-person feminine singular."
        ]
      ],
      "context": {
        "lesson": "customs",
        "section": "Purpose of travel",
        "ar": "أَنَا هُنَا لِلسِّيَاحَةِ.",
        "en": "I am here for tourism.",
        "note": "أنا is independent first-person singular."
      },
      "reference": {
        "head": [
          "Person",
          "Pronoun",
          "Meaning"
        ],
        "rows": [
          [
            "1 singular",
            "أَنَا",
            "I"
          ],
          [
            "1 plural",
            "نَحْنُ",
            "we"
          ],
          [
            "2 masculine singular",
            "أَنْتَ",
            "you"
          ],
          [
            "2 feminine singular",
            "أَنْتِ",
            "you"
          ],
          [
            "2 dual",
            "أَنْتُمَا",
            "you two"
          ],
          [
            "2 masculine/mixed plural",
            "أَنْتُمْ",
            "you all"
          ],
          [
            "2 feminine plural",
            "أَنْتُنَّ",
            "you all"
          ],
          [
            "3 masculine singular",
            "هُوَ",
            "he"
          ],
          [
            "3 feminine singular",
            "هِيَ",
            "she"
          ],
          [
            "3 dual",
            "هُمَا",
            "those two"
          ],
          [
            "3 masculine/mixed plural",
            "هُمْ",
            "they"
          ],
          [
            "3 feminine plural",
            "هُنَّ",
            "they"
          ]
        ]
      }
    },
    {
      "id": 2,
      "title": "Gender of nouns and adjectives",
      "ar": "الْمُذَكَّرُ وَالْمُؤَنَّثُ",
      "overview": "Every Arabic noun has grammatical gender. An adjective normally adjusts its gender to agree with the noun it describes.",
      "rules": [
        "Many feminine nouns and adjectives end in ة (tāʾ marbūṭa), but not all do.",
        "Some feminine nouns have no ة, e.g. شَمْسٌ and يَدٌ; some masculine names end in ة.",
        "To make many regular masculine adjectives feminine, add ة."
      ],
      "mistake": "Never decide gender solely from an ending: مَدِينَةٌ is feminine, but so is شَمْسٌ.",
      "examples": [
        [
          "مُدَرِّسٌ / مُدَرِّسَةٌ",
          "mudarrisun / mudarrisatun",
          "Male teacher / female teacher.",
          "Regular gender pair."
        ],
        [
          "سَيَّارَةٌ جَدِيدَةٌ",
          "sayyāratun jadīdatun",
          "A new car.",
          "Both words are feminine."
        ],
        [
          "بَيْتٌ كَبِيرٌ",
          "baytun kabīrun",
          "A big house.",
          "Both words are masculine."
        ],
        [
          "عِنْدِي سَيَّارَةٌ جَدِيدَةٌ.",
          "ʿindī sayyāratun jadīdatun",
          "I have a new car.",
          "Feminine noun and adjective."
        ]
      ],
      "quiz": [
        [
          "Choose “a beautiful city”.",
          "مَدِينَةٌ جَمِيلَةٌ",
          "مَدِينَةٌ جَمِيلٌ",
          "مَدِينٌ جَمِيلَةٌ",
          "مدينة is feminine and requires a feminine adjective."
        ],
        [
          "Which noun is feminine despite having no ة?",
          "شَمْسٌ",
          "بَيْتٌ",
          "كِتَابٌ",
          "شمس is grammatically feminine."
        ]
      ],
      "context": {
        "lesson": "airport-flying",
        "section": "Checking in and baggage",
        "ar": "نَعَمْ، وَمَعِي حَقِيبَةٌ كَبِيرَةٌ وَحَقِيبَةُ يَدٍ.",
        "en": "Yes, and I have a large suitcase and a carry-on bag.",
        "note": "حقيبة كبيرة shows feminine noun and adjective agreement."
      }
    },
    {
      "id": 3,
      "title": "Definiteness and tanwīn",
      "ar": "التَّعْرِيفُ وَالتَّنْكِيرُ",
      "overview": "Arabic distinguishes a specific or identifiable noun from an unspecified one. English “a/an” has no separate equivalent.",
      "rules": [
        "الـ makes an ordinary noun definite; a regular singular indefinite noun usually has tanwīn in fully inflected MSA.",
        "Sun letters assimilate the l sound of الـ in pronunciation; moon letters do not. The article remains written.",
        "Possessive suffixes, proper nouns and definite iḍāfa phrases can also make nouns definite."
      ],
      "mistake": "Do not combine the definite article with tanwīn on an ordinary noun. Some proper names are definite yet take tanwīn.",
      "examples": [
        [
          "كِتَابٌ / الْكِتَابُ",
          "kitābun / al-kitābu",
          "A book / the book.",
          "Indefinite vs. definite."
        ],
        [
          "شَمْسٌ / الشَّمْسُ",
          "shamsun / ash-shamsu",
          "A sun / the sun.",
          "Sun-letter assimilation."
        ],
        [
          "فِي فُنْدُقٍ / فِي الْفُنْدُقِ",
          "fī funduqin / fī al-funduqi",
          "In a hotel / in the hotel.",
          "Genitive endings distinguish definiteness."
        ],
        [
          "قَرَأْتُ كِتَابًا فِي الْمَكْتَبَةِ.",
          "qaraʾtu kitāban fī al-maktabati",
          "I read a book in the library.",
          "Indefinite book and definite library."
        ]
      ],
      "quiz": [
        [
          "Choose “the book” in the nominative.",
          "الْكِتَابُ",
          "كِتَابٌ",
          "الْكِتَابٌ",
          "The ordinary definite noun has no tanwīn."
        ],
        [
          "Which article assimilates in speech?",
          "الشَّمْسُ",
          "الْقَمَرُ",
          "الْبَيْتُ",
          "ش is a sun letter."
        ]
      ],
      "context": {
        "lesson": "customs",
        "section": "Accommodation and transportation",
        "ar": "سَأَنْزِلُ فِي فُنْدُقٍ فِي وَسَطِ الْمَدِينَةِ.",
        "en": "I will stay in a hotel downtown.",
        "note": "فُنْدُقٍ is indefinite, while الْمَدِينَةِ is definite."
      }
    },
    {
      "id": 4,
      "title": "Nominal sentences",
      "ar": "الْجُمْلَةُ الِاسْمِيَّةُ",
      "overview": "A present-tense statement of identity, description or location often has no explicit “am/is/are”. The topic is called mubtadaʾ; the information is khabar.",
      "rules": [
        "A typical nominal sentence has a definite topic and a predicate that provides new information.",
        "A noun or adjective predicate is normally nominative; a location phrase can also be a predicate.",
        "An attributive adjective agrees in definiteness, unlike an ordinary indefinite adjectival predicate."
      ],
      "mistake": "الْبَيْتُ الْكَبِيرُ is a phrase (the big house), while الْبَيْتُ كَبِيرٌ is a sentence (the house is big).",
      "examples": [
        [
          "الْفُنْدُقُ قَرِيبٌ.",
          "al-funduqu qarībun",
          "The hotel is near.",
          "Definite topic, indefinite predicate."
        ],
        [
          "أَنَا مُهَنْدِسٌ.",
          "anā muhandisun",
          "I am an engineer.",
          "No present copula."
        ],
        [
          "الْكِتَابُ عَلَى الطَّاوِلَةِ.",
          "al-kitābu ʿalā aṭ-ṭāwilati",
          "The book is on the table.",
          "Prepositional predicate."
        ]
      ],
      "quiz": [
        [
          "Choose “The car is new.”",
          "السَّيَّارَةُ جَدِيدَةٌ.",
          "السَّيَّارَةُ الْجَدِيدَةُ.",
          "سَيَّارَةُ جَدِيدَةٍ.",
          "An indefinite predicate makes this a statement."
        ],
        [
          "How is present “I am a doctor” expressed?",
          "أَنَا طَبِيبٌ.",
          "أَنَا يَكُونُ طَبِيبًا.",
          "أَنَا كَانَ طَبِيبٌ.",
          "No overt present copula is needed."
        ]
      ],
      "context": {
        "lesson": "family-relationships",
        "section": "Parents and siblings",
        "ar": "هَلْ عَائِلَتُكَ كَبِيرَةٌ؟",
        "en": "Is your family large?",
        "note": "عائلتك كبيرة is a nominal predication; no present verb 'to be'."
      }
    },
    {
      "id": 5,
      "title": "Demonstratives",
      "ar": "أَسْمَاءُ الْإِشَارَةِ",
      "overview": "Demonstratives point to a person or thing near or farther away. They agree with the intended referent.",
      "rules": [
        "هذا/هذه are near masculine/feminine singular; ذلك/تلك are far singular.",
        "هؤلاء refers to near human plurals; أولئك is the far plural. Non-human plural nouns normally use feminine singular agreement.",
        "A noun following a demonstrative as part of the same phrase is normally definite. Dual forms distinguish nominative and oblique cases."
      ],
      "mistake": "هذا كتابٌ means “This is a book”; هذا الكتابُ means “this book”.",
      "examples": [
        [
          "هَذَا الْجَوَازُ",
          "hādhā al-jawāzu",
          "This passport.",
          "Near masculine."
        ],
        [
          "هَذِهِ الْحَقِيبَةُ",
          "hādhihi al-ḥaqībatu",
          "This bag.",
          "Near feminine."
        ],
        [
          "هَؤُلَاءِ الطُّلَّابُ",
          "hāʾulāʾi aṭ-ṭullābu",
          "These students.",
          "Human plural."
        ],
        [
          "هَذِهِ الْمَدِينَةُ جَمِيلَةٌ.",
          "hādhihi al-madīnatu jamīlatun",
          "This city is beautiful.",
          "Feminine demonstrative with definite noun."
        ]
      ],
      "quiz": [
        [
          "Choose “this car”.",
          "هَذِهِ السَّيَّارَةُ",
          "هَذَا السَّيَّارَةُ",
          "هَذِهِ سَيَّارَةٌ",
          "Use feminine هذه with the definite noun."
        ],
        [
          "Choose “those houses”.",
          "تِلْكَ الْبُيُوتُ",
          "أُولَئِكَ الْبُيُوتُ",
          "ذَلِكَ الْبُيُوتُ",
          "Non-human plurals ordinarily take feminine singular agreement."
        ]
      ],
      "context": {
        "lesson": "customs",
        "section": "Personal information",
        "ar": "صَبَاحُ الْخَيْرِ. هَذَا جَوَازُ سَفَرِي.",
        "en": "Good morning. Here is my passport.",
        "note": "هذا points to a masculine singular passport."
      },
      "reference": {
        "head": [
          "Referent",
          "Near",
          "Far"
        ],
        "rows": [
          [
            "Masculine singular",
            "هَذَا",
            "ذَلِكَ"
          ],
          [
            "Feminine singular / non-human plural",
            "هَذِهِ",
            "تِلْكَ"
          ],
          [
            "Masculine dual (nom. / obl.)",
            "هَذَانِ / هَذَيْنِ",
            "ذَانِكَ / ذَيْنِكَ"
          ],
          [
            "Feminine dual (nom. / obl.)",
            "هَاتَانِ / هَاتَيْنِ",
            "تَانِكَ / تَيْنِكَ"
          ],
          [
            "Human plural",
            "هَؤُلَاءِ",
            "أُولَئِكَ"
          ]
        ]
      }
    },
    {
      "id": 6,
      "title": "Question words",
      "ar": "أَدَوَاتُ الِاسْتِفْهَامِ",
      "overview": "Form yes/no questions with هل or interrogative أَ; form information questions with the relevant question word.",
      "rules": [
        "هل usually precedes the clause; أَـ attaches to the next word. أَ…أَمْ can present alternatives.",
        "مَنْ asks who, مَا/مَاذَا what, أَيْنَ where, مَتَى when, لِمَاذَا why, كَيْفَ how.",
        "كَمْ asks how many/how much; an explicitly counted noun after interrogative كم is normally singular accusative."
      ],
      "mistake": "Do not add هل to a clause already introduced by أين or another question word.",
      "examples": [
        [
          "هَلْ تَتَحَدَّثُ الْعَرَبِيَّةَ؟",
          "hal tataḥaddathu al-ʿarabiyyata?",
          "Do you speak Arabic?",
          "Yes/no question."
        ],
        [
          "أَيْنَ الْفُنْدُقُ؟",
          "ayna al-funduqu?",
          "Where is the hotel?",
          "Location question."
        ],
        [
          "كَمْ دُولَارًا تُرِيدُ؟",
          "kam dūlāran turīdu?",
          "How many dollars do you want?",
          "Singular accusative counted noun."
        ]
      ],
      "quiz": [
        [
          "Choose “Why are you here?”",
          "لِمَاذَا أَنْتَ هُنَا؟",
          "أَيْنَ أَنْتَ هُنَا؟",
          "هَلْ لِمَاذَا أَنْتَ هُنَا؟",
          "لماذا asks for a reason."
        ],
        [
          "Choose the correct question about number.",
          "كَمْ كِتَابًا؟",
          "كَمْ كُتُبٌ؟",
          "كَمْ كِتَابٌ؟",
          "Interrogative كم takes a singular accusative specification."
        ]
      ],
      "context": {
        "lesson": "arabic-language",
        "section": "Explaining languages spoken",
        "ar": "هَلْ تَتَحَدَّثُ الْعَرَبِيَّةَ؟",
        "en": "Do you speak Arabic?",
        "note": "هل introduces a yes/no question."
      },
      "reference": {
        "head": [
          "Meaning",
          "Word"
        ],
        "rows": [
          [
            "Who",
            "مَنْ"
          ],
          [
            "What",
            "مَا / مَاذَا"
          ],
          [
            "Where",
            "أَيْنَ"
          ],
          [
            "When",
            "مَتَى"
          ],
          [
            "Why",
            "لِمَاذَا"
          ],
          [
            "How",
            "كَيْفَ"
          ],
          [
            "How many / much",
            "كَمْ"
          ],
          [
            "Which",
            "أَيّ"
          ],
          [
            "Yes/no",
            "هَلْ / أَـ"
          ]
        ]
      }
    },
    {
      "id": 7,
      "title": "Singular, dual and plural nouns",
      "ar": "الْمُفْرَدُ وَالْمُثَنَّى وَالْجَمْعُ",
      "overview": "Arabic has a distinct grammatical form for two. Plural is normally used for three or more.",
      "rules": [
        "Add ـانِ in the nominative or ـيْنِ in the accusative/genitive to make most dual nouns.",
        "For nouns ending in ة, use ت before the dual ending.",
        "The dual ن drops when the noun is the first term of an iḍāfa. Plurals may be regular or broken."
      ],
      "mistake": "Two bags is حَقِيبَتَانِ when nominative, not حَقَائِبٌ.",
      "examples": [
        [
          "كِتَابٌ / كِتَابَانِ / كُتُبٌ",
          "kitābun / kitābāni / kutubun",
          "One book / two books / books.",
          "Number contrast."
        ],
        [
          "عِنْدِي حَقِيبَتَانِ.",
          "ʿindī ḥaqībatāni",
          "I have two bags.",
          "Nominative postponed subject."
        ],
        [
          "مَعَ حَقِيبَتَيْنِ",
          "maʿa ḥaqībatayni",
          "With two bags.",
          "Genitive dual."
        ],
        [
          "اشْتَرَيْتُ كِتَابَيْنِ مِنَ الْمَكْتَبَةِ.",
          "ishtaraytu kitābayni mina al-maktabati",
          "I bought two books from the library.",
          "Accusative dual."
        ]
      ],
      "quiz": [
        [
          "Choose the nominative “two cars”.",
          "سَيَّارَتَانِ",
          "سَيَّارَتَيْنِ",
          "سَيَّارَاتٌ",
          "Nominative dual takes ـانِ."
        ],
        [
          "Choose “I saw two students”.",
          "رَأَيْتُ طَالِبَيْنِ.",
          "رَأَيْتُ طَالِبَانِ.",
          "رَأَيْتُ طُلَّابٌ.",
          "Direct object requires accusative dual."
        ]
      ],
      "context": {
        "lesson": "customs",
        "section": "Luggage and customs",
        "ar": "مَعِي حَقِيبَتَانِ.",
        "en": "I have two bags with me.",
        "note": "حقيبتان uses the nominative dual."
      },
      "reference": {
        "head": [
          "Number",
          "Nominative",
          "Accusative / genitive"
        ],
        "rows": [
          [
            "Singular",
            "كِتَابٌ",
            "كِتَابًا / كِتَابٍ"
          ],
          [
            "Dual",
            "كِتَابَانِ",
            "كِتَابَيْنِ"
          ],
          [
            "Sound masculine plural",
            "مُهَنْدِسُونَ",
            "مُهَنْدِسِينَ"
          ],
          [
            "Sound feminine plural",
            "مُهَنْدِسَاتٌ",
            "مُهَنْدِسَاتٍ"
          ],
          [
            "Broken plural (regular declension)",
            "كُتُبٌ",
            "كُتُبًا / كُتُبٍ"
          ]
        ]
      }
    },
    {
      "id": 8,
      "title": "Sound and broken plurals",
      "ar": "الْجَمْعُ السَّالِمُ وَجَمْعُ التَّكْسِيرِ",
      "overview": "Sound plurals add endings to a stem; broken plurals change the internal pattern. Learn a noun together with its plural.",
      "rules": [
        "Sound masculine plural typically uses ـونَ in nominative and ـينَ in oblique cases, for eligible masculine human nouns/adjectives.",
        "Sound feminine plural uses ـاتٌ in nominative and ـاتٍ in accusative/genitive when indefinite.",
        "Broken plurals follow many patterns; common ones include أَفْعَال and فُعُول. Their case endings vary."
      ],
      "mistake": "Do not assume all plurals are formed by adding ـات: كِتَابٌ becomes كُتُبٌ.",
      "examples": [
        [
          "مُهَنْدِسٌ / مُهَنْدِسُونَ",
          "muhandisun / muhandisūna",
          "Engineer / engineers.",
          "Sound masculine."
        ],
        [
          "سَيَّارَةٌ / سَيَّارَاتٌ",
          "sayyāratun / sayyārātun",
          "Car / cars.",
          "Sound feminine."
        ],
        [
          "بَيْتٌ / بُيُوتٌ",
          "baytun / buyūtun",
          "House / houses.",
          "Broken plural."
        ],
        [
          "يَعْمَلُ الْمُهَنْدِسُونَ فِي الْمَكْتَبِ.",
          "yaʿmalu al-muhandisūna fī al-maktabi",
          "The engineers work in the office.",
          "Sound masculine plural subject."
        ]
      ],
      "quiz": [
        [
          "Choose the accusative sound masculine plural of مهندس.",
          "مُهَنْدِسِينَ",
          "مُهَنْدِسُونَ",
          "مُهَنْدِسَانِ",
          "Oblique sound masculine plural takes ـينَ."
        ],
        [
          "Choose the broken plural of كتاب.",
          "كُتُبٌ",
          "كِتَابُونَ",
          "كِتَابَاتٌ",
          "The irregular pattern is كُتُب."
        ]
      ],
      "context": {
        "lesson": "taxi-rideshare",
        "section": "Finding a taxi",
        "ar": "هَلْ هُنَاكَ سَيَّارَاتُ أُجْرَةٍ مُتَاحَةٌ الْآنَ؟",
        "en": "Are there any taxis available now?",
        "note": "سيارات is a sound feminine plural."
      },
      "reference": {
        "head": [
          "Class",
          "Singular → plural",
          "English"
        ],
        "rows": [
          [
            "Sound masculine",
            "مُدَرِّسٌ ← مُدَرِّسُونَ",
            "Teacher(s)"
          ],
          [
            "Sound feminine",
            "طَالِبَةٌ ← طَالِبَاتٌ",
            "Female student(s)"
          ],
          [
            "Broken فُعُول",
            "بَيْتٌ ← بُيُوتٌ",
            "House(s)"
          ],
          [
            "Broken أَفْعَال",
            "قَلَمٌ ← أَقْلَامٌ",
            "Pen(s)"
          ],
          [
            "Broken فِعَال",
            "جَبَلٌ ← جِبَالٌ",
            "Mountain(s)"
          ],
          [
            "Broken فُعُل",
            "كِتَابٌ ← كُتُبٌ",
            "Book(s)"
          ]
        ]
      }
    },
    {
      "id": 9,
      "title": "Adjective agreement",
      "ar": "النَّعْتُ وَالْمَنْعُوتُ",
      "overview": "An attributive adjective follows its noun and agrees in gender, number, definiteness and case, with an important non-human plural exception.",
      "rules": [
        "Human plural nouns generally take matching plural adjectives.",
        "Non-human plural nouns normally take feminine singular adjectives and demonstratives.",
        "An indefinite adjectival predicate is not an attributive adjective: it does not copy the subject's definiteness."
      ],
      "mistake": "Do not use كبيرون for ordinary non-human plural بيوت: say بُيُوتٌ كَبِيرَةٌ.",
      "examples": [
        [
          "فُنْدُقٌ جَدِيدٌ",
          "funduqun jadīdun",
          "A new hotel.",
          "Masculine indefinite agreement."
        ],
        [
          "فِي الْمَدِينَةِ الْكَبِيرَةِ",
          "fī al-madīnati al-kabīrati",
          "In the big city.",
          "Feminine definite genitive."
        ],
        [
          "السَّيَّارَاتُ الْجَدِيدَةُ",
          "as-sayyārātu al-jadīdatu",
          "The new cars.",
          "Non-human plural + feminine singular."
        ]
      ],
      "quiz": [
        [
          "Choose “new books”.",
          "كُتُبٌ جَدِيدَةٌ",
          "كُتُبٌ جَدِيدُونَ",
          "كُتُبٌ الْجَدِيدَةُ",
          "Non-human plurals use feminine singular adjectival agreement."
        ],
        [
          "Choose “in the new hotel”.",
          "فِي الْفُنْدُقِ الْجَدِيدِ",
          "فِي الْفُنْدُقُ الْجَدِيدُ",
          "فِي فُنْدُقٍ الْجَدِيدِ",
          "Both noun and adjective are definite and genitive."
        ]
      ],
      "context": {
        "lesson": "business-economics-investing",
        "section": "Companies and clients",
        "ar": "مِنْهُمْ شَرِكَاتٌ صَغِيرَةٌ وَأُخْرَى كَبِيرَةٌ.",
        "en": "They include small and large companies.",
        "note": "شركات is non-human plural and takes صغيرة / كبيرة."
      }
    },
    {
      "id": 10,
      "title": "The iḍāfa",
      "ar": "الإِضَافَةُ",
      "overview": "An iḍāfa joins nouns to specify ownership, type or another relationship, often English “of” or an apostrophe-s.",
      "rules": [
        "The first noun (muḍāf) has no الـ or tanwīn; dual/sound masculine plural ن drops.",
        "The following noun (muḍāf ilayh) is genitive; the first noun receives its case from the larger sentence.",
        "The entire chain is definite when its final term is definite. A modifying adjective normally follows the chain and agrees with the noun it describes."
      ],
      "mistake": "مِفْتَاحُ الْغُرْفَةِ is noun + noun. الْبَابُ الْكَبِيرُ is noun + adjective. My cellphone هَاتِفِي الْمَحْمُولُ is a possessed noun with a definite adjective.",
      "examples": [
        [
          "مِفْتَاحُ الْغُرْفَةِ",
          "miftāḥu al-ghurfati",
          "The room key.",
          "Definite iḍāfa."
        ],
        [
          "بَابُ فُنْدُقٍ",
          "bābu funduqin",
          "A hotel door.",
          "Indefinite iḍāfa."
        ],
        [
          "فِي مَكْتَبِ الْمُدِيرِ",
          "fī maktabi al-mudīri",
          "In the manager's office.",
          "First noun genitive because of في; second genitive by iḍāfa."
        ]
      ],
      "quiz": [
        [
          "Choose “the room key”.",
          "مِفْتَاحُ الْغُرْفَةِ",
          "الْمِفْتَاحُ الْغُرْفَةِ",
          "مِفْتَاحٌ الْغُرْفَةُ",
          "The first noun has no article or tanwīn; the second is genitive."
        ],
        [
          "Choose the noun-adjective phrase.",
          "الْبَابُ الْكَبِيرُ",
          "بَابُ الْفُنْدُقِ",
          "مِفْتَاحُ الْغُرْفَةِ",
          "كبير is an adjective agreeing with باب."
        ]
      ],
      "context": {
        "lesson": "customs",
        "section": "Accommodation and transportation",
        "ar": "هَلْ مَعَكَ عُنْوَانُ الْفُنْدُقِ؟",
        "en": "Do you have the hotel's address with you?",
        "note": "عنوان الفندق is an iḍāfa."
      }
    },
    {
      "id": 11,
      "title": "Attached possessive pronouns",
      "ar": "ضَمَائِرُ الْمِلْكِيَّةِ",
      "overview": "Possessive endings attach to nouns to express my, your, his, her, our and their. The resulting noun is definite.",
      "rules": [
        "Use ـي for my, ـكَ/ـكِ for your, ـهُ/ـهَا for his/her, ـنَا for our, and plural/dual suffixes for other persons.",
        "Tāʾ marbūṭa becomes written ت before a suffix. The suffix functions as the genitive second term of an iḍāfa.",
        "Adjectives describing a possessed noun are definite and agree with it. The first-person suffix usually obscures short noun case vowels."
      ],
      "mistake": "Never add الـ to كِتَابِي for “my book”; the suffix already makes the noun definite.",
      "examples": [
        [
          "كِتَابِي",
          "kitābī",
          "My book.",
          "First-person suffix."
        ],
        [
          "حَقِيبَتُهَا",
          "ḥaqībatuhā",
          "Her bag.",
          "ـة becomes ـت."
        ],
        [
          "هَاتِفِي الْمَحْمُولُ",
          "hātifī al-maḥmūlu",
          "My cellphone.",
          "Definite possessed noun and adjective."
        ],
        [
          "حَقِيبَتُهَا فِي الْغُرْفَةِ.",
          "ḥaqībatuhā fī al-ghurfati",
          "Her bag is in the room.",
          "Attached possessive with feminine noun."
        ]
      ],
      "quiz": [
        [
          "Choose “your bag” addressing a woman.",
          "حَقِيبَتُكِ",
          "حَقِيبَتُكَ",
          "حَقِيبَتُهَا",
          "ـكِ is feminine second person singular."
        ],
        [
          "Choose “our house”.",
          "بَيْتُنَا",
          "بَيْتُهُمْ",
          "الْبَيْتُنَا",
          "ـنا expresses our; the article is unnecessary and invalid here."
        ]
      ],
      "context": {
        "lesson": "grammar-in-context",
        "section": "Possession and object pronouns",
        "ar": "هَذَا كِتَابِي، وَهَذَا كِتَابُكِ. هَلْ تَرَيْنَ كِتَابَهَا وَكِتَابَهُ؟",
        "en": "This is my book, and this is your book. Do you see her book and his book?",
        "note": "كتابِي, كتابُكِ, كتابَها and كتابَه display possessive suffixes."
      },
      "reference": {
        "head": [
          "Person",
          "Possessive ending",
          "Example: book"
        ],
        "rows": [
          [
            "I",
            "ـي",
            "كِتَابِي"
          ],
          [
            "You m.",
            "ـكَ",
            "كِتَابُكَ"
          ],
          [
            "You f.",
            "ـكِ",
            "كِتَابُكِ"
          ],
          [
            "He",
            "ـهُ",
            "كِتَابُهُ"
          ],
          [
            "She",
            "ـهَا",
            "كِتَابُهَا"
          ],
          [
            "We",
            "ـنَا",
            "كِتَابُنَا"
          ],
          [
            "You two",
            "ـكُمَا",
            "كِتَابُكُمَا"
          ],
          [
            "They two",
            "ـهُمَا",
            "كِتَابُهُمَا"
          ],
          [
            "You pl. m.",
            "ـكُمْ",
            "كِتَابُكُمْ"
          ],
          [
            "You pl. f.",
            "ـكُنَّ",
            "كِتَابُكُنَّ"
          ],
          [
            "They m.",
            "ـهُمْ",
            "كِتَابُهُمْ"
          ],
          [
            "They f.",
            "ـهُنَّ",
            "كِتَابُهُنَّ"
          ]
        ]
      }
    },
    {
      "id": 12,
      "title": "Prepositions and attached pronouns",
      "ar": "حُرُوفُ الْجَرِّ",
      "overview": "Prepositions express relationships such as location, movement or accompaniment and govern the genitive.",
      "rules": [
        "Common prepositions include في, مِنْ, إِلَى, عَلَى, عَنْ, بِـ, لِـ and كَـ.",
        "Attached pronouns replace the noun after a preposition, e.g. مِنْهُ, لَهَا, عَلَيْكَ.",
        "Some forms change before suffixes: فيّ, إليّ, عليّ; لي is “for me”. مَعَ is a noun-like expression also governing genitive."
      ],
      "mistake": "Do not use a nominative noun after في. Say فِي الْمَطَارِ, not فِي الْمَطَارُ.",
      "examples": [
        [
          "إِلَى الْفُنْدُقِ",
          "ilā al-funduqi",
          "To the hotel.",
          "Genitive after إلى."
        ],
        [
          "فِيهَا",
          "fīhā",
          "In it/her.",
          "Attached pronoun."
        ],
        [
          "تَحَدَّثْتُ مَعَهُ.",
          "taḥaddathtu maʿahu",
          "I spoke with him.",
          "Suffix on مع."
        ],
        [
          "ذَهَبْتُ إِلَى الْمَطَارِ مَعَهُ.",
          "dhahabtu ilā al-maṭāri maʿahu",
          "I went to the airport with him.",
          "Genitive after إلى; pronoun attached to مع."
        ]
      ],
      "quiz": [
        [
          "Choose “from her”.",
          "مِنْهَا",
          "مِنْهُ",
          "مَعَهَا",
          "من expresses origin, and ها means her."
        ],
        [
          "Choose the correct fully inflected phrase.",
          "فِي الْمَدِينَةِ",
          "فِي الْمَدِينَةُ",
          "فِي الْمَدِينَةَ",
          "A preposition governs the genitive."
        ]
      ],
      "context": {
        "lesson": "directions",
        "section": "Getting lost",
        "ar": "كَيْفَ أَعُودُ إِلَى الْفُنْدُقِ؟",
        "en": "How do I get back to the hotel?",
        "note": "الفندقِ is genitive after إلى."
      },
      "reference": {
        "head": [
          "Expression",
          "With first person",
          "With third person"
        ],
        "rows": [
          [
            "فِي (in)",
            "فِيَّ",
            "فِيهِ"
          ],
          [
            "مِنْ (from)",
            "مِنِّي",
            "مِنْهُ"
          ],
          [
            "إِلَى (to)",
            "إِلَيَّ",
            "إِلَيْهِ"
          ],
          [
            "عَلَى (on)",
            "عَلَيَّ",
            "عَلَيْهِ"
          ],
          [
            "عَنْ (about)",
            "عَنِّي",
            "عَنْهُ"
          ],
          [
            "بِـ (by/with)",
            "بِي",
            "بِهِ"
          ],
          [
            "لِـ (for/to)",
            "لِي",
            "لَهُ"
          ],
          [
            "مَعَ (with)",
            "مَعِي",
            "مَعَهُ"
          ]
        ]
      }
    },
    {
      "id": 13,
      "title": "Possession and existence",
      "ar": "الْمِلْكِيَّةُ وَالْوُجُودُ",
      "overview": "MSA frequently expresses having with عند, لدى, لِـ or مع rather than a verb corresponding directly to English “have”.",
      "rules": [
        "عِنْدِي often means “I have”; لِي often suggests ownership/relationship; مَعِي means “with me/on me”.",
        "لَدَيَّ is a common formal alternative for possession or availability.",
        "هُنَاكَ introduces existence; the following noun is usually a nominative postponed subject."
      ],
      "mistake": "عندي means “I have” or “at my place”; it is not a conjugated verb.",
      "examples": [
        [
          "عِنْدِي حَقِيبَةٌ.",
          "ʿindī ḥaqībatun",
          "I have a bag.",
          "Existential possession."
        ],
        [
          "لِي أَخٌ وَأُخْتٌ.",
          "lī akhun wa-ukhtun",
          "I have a brother and sister.",
          "Relationship expressed with لِـ."
        ],
        [
          "هُنَاكَ فُنْدُقٌ قَرِيبٌ.",
          "hunāka funduqun qarībun",
          "There is a nearby hotel.",
          "Existence."
        ]
      ],
      "quiz": [
        [
          "Choose “I have my passport with me”.",
          "مَعِي جَوَازُ سَفَرِي.",
          "عِنْدَكَ جَوَازُ سَفَرِي.",
          "هُنَاكَ جَوَازُ سَفَرِي.",
          "معي specifically means with me."
        ],
        [
          "Choose “There are rooms”.",
          "هُنَاكَ غُرَفٌ.",
          "هُنَا غُرَفًا.",
          "هُنَاكَ غُرَفًا.",
          "Existential هناك introduces a nominative noun."
        ]
      ],
      "context": {
        "lesson": "family-relationships",
        "section": "Children and grandparents",
        "ar": "عِنْدِي ابْنٌ وَبِنْتٌ.",
        "en": "I have a son and a daughter.",
        "note": "عندي introduces possession."
      }
    },
    {
      "id": 14,
      "title": "Nominative, accusative and genitive",
      "ar": "الرَّفْعُ وَالنَّصْبُ وَالْجَرُّ",
      "overview": "Case describes a noun's grammatical role. In fully vocalized MSA, short vowels or longer endings make roles visible.",
      "rules": [
        "Typical regular singular endings: nominative ـُ/ـٌ, accusative ـَ/ـً, genitive ـِ/ـٍ.",
        "Subjects and nominal predicates are usually nominative; direct objects are accusative; nouns after prepositions and second iḍāfa terms are genitive.",
        "These rules have exceptions for duals, plurals, diptotes and other declension classes. Final short case vowels are often dropped at pauses."
      ],
      "mistake": "Case endings express role, not tense. The word الْفُنْدُق can have all three cases depending on its role.",
      "examples": [
        [
          "الْفُنْدُقُ قَرِيبٌ.",
          "al-funduqu qarībun",
          "The hotel is near.",
          "Nominative subject and predicate."
        ],
        [
          "زُرْتُ الْفُنْدُقَ.",
          "zurtu al-funduqa",
          "I visited the hotel.",
          "Accusative object."
        ],
        [
          "فِي الْفُنْدُقِ",
          "fī al-funduqi",
          "In the hotel.",
          "Genitive after a preposition."
        ],
        [
          "قَرَأَ الطَّالِبُ الْكِتَابَ فِي الْبَيْتِ.",
          "qaraʾa aṭ-ṭālibu al-kitāba fī al-bayti",
          "The student read the book at home.",
          "Subject nominative, object accusative and prepositional complement genitive."
        ]
      ],
      "quiz": [
        [
          "Choose the direct object ending.",
          "رَأَيْتُ الْبَيْتَ.",
          "رَأَيْتُ الْبَيْتُ.",
          "رَأَيْتُ الْبَيْتِ.",
          "The object of رأيت is accusative."
        ],
        [
          "Choose the correct subject ending.",
          "وَصَلَ الطَّالِبُ.",
          "وَصَلَ الطَّالِبَ.",
          "وَصَلَ الطَّالِبِ.",
          "The subject of وَصَلَ is nominative."
        ]
      ],
      "context": {
        "lesson": "hotel",
        "section": "Hotel facilities and services",
        "ar": "هَلْ فِي الْفُنْدُقِ مَسْبَحٌ وَصَالَةٌ رِيَاضِيَّةٌ؟",
        "en": "Does the hotel have a swimming pool and a gym?",
        "note": "فِي الْفُنْدُقِ shows genitive; مَسْبَحٌ is nominative."
      },
      "reference": {
        "head": [
          "Case",
          "Indefinite",
          "Definite"
        ],
        "rows": [
          [
            "Nominative",
            "كِتَابٌ",
            "الْكِتَابُ"
          ],
          [
            "Accusative",
            "كِتَابًا",
            "الْكِتَابَ"
          ],
          [
            "Genitive",
            "كِتَابٍ",
            "الْكِتَابِ"
          ]
        ]
      }
    },
    {
      "id": 15,
      "title": "Roots and verb structure",
      "ar": "الْجُذُورُ وَأَوْزَانُ الْأَفْعَالِ",
      "overview": "Most Arabic words are built from a consonantal root and a pattern. The root suggests a semantic family; the pattern helps determine grammatical function.",
      "rules": [
        "The model ف ع ل represents the root positions. ك ت ب gives كَتَبَ, كِتَاب, كَاتِب and مَكْتَب.",
        "Form I has several past and present vowel patterns; learn the actual present and maṣdar with each verb.",
        "Person and tense are expressed through prefixes/suffixes; not every word can be guessed from the root."
      ],
      "mistake": "Do not assume all words sharing a root are interchangeable: كِتَاب is a book, not the act of writing.",
      "examples": [
        [
          "كَتَبَ / يَكْتُبُ",
          "kataba / yaktubu",
          "He wrote / he writes.",
          "Root ك ت ب."
        ],
        [
          "دَرَسَ / دَرْسٌ",
          "darasa / darsun",
          "He studied / a lesson.",
          "Root د ر س."
        ],
        [
          "عَمِلَ / عَامِلٌ",
          "ʿamila / ʿāmilun",
          "He worked / a worker.",
          "Root ع م ل."
        ],
        [
          "كَتَبَ الْكَاتِبُ كِتَابًا.",
          "kataba al-kātibu kitāban",
          "The writer wrote a book.",
          "Three words from the same root."
        ]
      ],
      "quiz": [
        [
          "What is the root of مَكْتَبٌ?",
          "ك ت ب",
          "م ك ت",
          "ك ت ا",
          "م is part of the noun pattern."
        ],
        [
          "Which is the verb “he writes”?",
          "يَكْتُبُ",
          "كِتَابٌ",
          "كَاتِبٌ",
          "يكتب is an imperfect verb."
        ]
      ],
      "context": {
        "lesson": "history",
        "section": "Supplemental 1",
        "ar": "يَكْتُبُ الْمُؤَرِّخُ عَنِ الْمَاضِي.",
        "en": "The historian writes about the past.",
        "note": "يكتب from ك ت ب is an imperfect form of the writing family."
      }
    },
    {
      "id": 16,
      "title": "Present-tense conjugation",
      "ar": "الْفِعْلُ الْمُضَارِعُ",
      "overview": "The imperfect expresses ongoing, habitual or sometimes future actions. Learn its prefix and suffix for each subject.",
      "rules": [
        "The regular indicative uses أَـ for I, نَـ for we, تَـ for several second and feminine persons, and يَـ for third masculine forms.",
        "Second-person feminine singular takes ـِينَ; dual uses ـانِ; masculine plural uses ـونَ; feminine plural ـنَ.",
        "Use the lexical vowel pattern of the verb. Subject pronouns are usually optional when the verb identifies the speaker."
      ],
      "mistake": "أكتب means I write; تكتب can be you (male) or she depending on context.",
      "examples": [
        [
          "أَكْتُبُ رِسَالَةً.",
          "aktubu risālatan",
          "I write a letter.",
          "First singular."
        ],
        [
          "تَكْتُبِينَ رِسَالَةً.",
          "taktubīna risālatan",
          "You write a letter (female).",
          "Second feminine singular."
        ],
        [
          "نَكْتُبُ التَّقْرِيرَ.",
          "naktubu at-taqrīra",
          "We write the report.",
          "First plural."
        ],
        [
          "نَذْهَبُ إِلَى الْعَمَلِ كُلَّ يَوْمٍ.",
          "nadhhabu ilā al-ʿamali kulla yawmin",
          "We go to work every day.",
          "First-person plural imperfect."
        ]
      ],
      "quiz": [
        [
          "Choose “they (male) write”.",
          "يَكْتُبُونَ",
          "تَكْتُبُونَ",
          "يَكْتُبَانِ",
          "Third masculine plural has يـ and ـون."
        ],
        [
          "Choose “you two write”.",
          "تَكْتُبَانِ",
          "يَكْتُبَانِ",
          "تَكْتُبِينَ",
          "Second dual is تـ with ـان."
        ]
      ],
      "context": {
        "lesson": "customs",
        "section": "Supplemental 1",
        "ar": "تُرِيدِينَ السَّفَرَ إِلَى إِيرَانَ، فَهَلْ أَنْتِ تَتَحَدَّثِينَ الْفَارِسِيَّةَ؟",
        "en": "You (feminine) want to travel to Iran, so do you speak Farsi?",
        "note": "تريدين / تتحدثين use feminine second-person indicative suffixes."
      },
      "reference": {
        "head": [
          "Subject",
          "Write (present indicative)",
          "Meaning"
        ],
        "rows": [
          [
            "أَنَا",
            "أَكْتُبُ",
            "I write"
          ],
          [
            "نَحْنُ",
            "نَكْتُبُ",
            "We write"
          ],
          [
            "أَنْتَ",
            "تَكْتُبُ",
            "You m. write"
          ],
          [
            "أَنْتِ",
            "تَكْتُبِينَ",
            "You f. write"
          ],
          [
            "أَنْتُمَا",
            "تَكْتُبَانِ",
            "You two write"
          ],
          [
            "أَنْتُمْ",
            "تَكْتُبُونَ",
            "You m. pl. write"
          ],
          [
            "أَنْتُنَّ",
            "تَكْتُبْنَ",
            "You f. pl. write"
          ],
          [
            "هُوَ",
            "يَكْتُبُ",
            "He writes"
          ],
          [
            "هِيَ",
            "تَكْتُبُ",
            "She writes"
          ],
          [
            "هُمَا (m.)",
            "يَكْتُبَانِ",
            "They two m. write"
          ],
          [
            "هُمَا (f.)",
            "تَكْتُبَانِ",
            "They two f. write"
          ],
          [
            "هُمْ",
            "يَكْتُبُونَ",
            "They m. write"
          ],
          [
            "هُنَّ",
            "يَكْتُبْنَ",
            "They f. write"
          ]
        ]
      }
    },
    {
      "id": 17,
      "title": "Past-tense conjugation",
      "ar": "الْفِعْلُ الْمَاضِي",
      "overview": "The perfect commonly expresses completed events. Person, number and gender are marked mainly by suffixes.",
      "rules": [
        "The dictionary form is third-person masculine singular, e.g. كَتَبَ.",
        "Regular endings include ـتُ (I), ـتَ/ـتِ (you), ـتْ (she), ـنَا (we), ـوا (they masculine).",
        "Observe the stem vowel before the suffix; weak verbs sometimes change the stem."
      ],
      "mistake": "Do not use past prefixes like أَـ for I. كَتَبْتُ means I wrote.",
      "examples": [
        [
          "كَتَبْتُ رِسَالَةً.",
          "katabtu risālatan",
          "I wrote a letter.",
          "First singular."
        ],
        [
          "كَتَبَتْ رِسَالَةً.",
          "katabat risālatan",
          "She wrote a letter.",
          "Third feminine singular."
        ],
        [
          "كَتَبُوا التَّقْرِيرَ.",
          "katabū at-taqrīra",
          "They wrote the report.",
          "Third masculine plural."
        ],
        [
          "ذَهَبْتُ إِلَى الْمَطَارِ أَمْسِ.",
          "dhahabtu ilā al-maṭāri amsi",
          "I went to the airport yesterday.",
          "First-person past."
        ]
      ],
      "quiz": [
        [
          "Choose “we wrote”.",
          "كَتَبْنَا",
          "نَكْتُبُ",
          "كَتَبْتُمْ",
          "ـنا is first plural past."
        ],
        [
          "Choose “you wrote” addressing a man.",
          "كَتَبْتَ",
          "كَتَبْتِ",
          "كَتَبَتْ",
          "ـتَ is second masculine singular."
        ]
      ],
      "context": {
        "lesson": "time",
        "section": "Supplemental 3",
        "ar": "وَصَلْتُ الْبَارِحَةَ.",
        "en": "I arrived last night.",
        "note": "وصلتُ is the first-person past."
      },
      "reference": {
        "head": [
          "Subject",
          "Write (past)",
          "Meaning"
        ],
        "rows": [
          [
            "أَنَا",
            "كَتَبْتُ",
            "I wrote"
          ],
          [
            "نَحْنُ",
            "كَتَبْنَا",
            "We wrote"
          ],
          [
            "أَنْتَ",
            "كَتَبْتَ",
            "You m. wrote"
          ],
          [
            "أَنْتِ",
            "كَتَبْتِ",
            "You f. wrote"
          ],
          [
            "أَنْتُمَا",
            "كَتَبْتُمَا",
            "You two wrote"
          ],
          [
            "أَنْتُمْ",
            "كَتَبْتُمْ",
            "You m. pl. wrote"
          ],
          [
            "أَنْتُنَّ",
            "كَتَبْتُنَّ",
            "You f. pl. wrote"
          ],
          [
            "هُوَ",
            "كَتَبَ",
            "He wrote"
          ],
          [
            "هِيَ",
            "كَتَبَتْ",
            "She wrote"
          ],
          [
            "هُمَا (m.)",
            "كَتَبَا",
            "They two m. wrote"
          ],
          [
            "هُمَا (f.)",
            "كَتَبَتَا",
            "They two f. wrote"
          ],
          [
            "هُمْ",
            "كَتَبُوا",
            "They m. wrote"
          ],
          [
            "هُنَّ",
            "كَتَبْنَ",
            "They f. wrote"
          ]
        ]
      }
    },
    {
      "id": 18,
      "title": "Future tense",
      "ar": "الْمُسْتَقْبَلُ",
      "overview": "Add سَـ or سَوْفَ to an imperfect verb to mark future meaning.",
      "rules": [
        "سَـ attaches directly to the imperfect; سوف is written separately.",
        "Both can express the future; do not assume a rigid near/distant distinction.",
        "Use لَنْ + subjunctive for ordinary future negation. An imperfect with a time expression can also imply future."
      ],
      "mistake": "Do not add سـ to a past verb. سَأَذْهَبُ is “I will go.”",
      "examples": [
        [
          "سَأُسَافِرُ غَدًا.",
          "sa-usāfiru ghadan",
          "I will travel tomorrow.",
          "Attached future marker."
        ],
        [
          "سَوْفَ نَعُودُ.",
          "sawfa naʿūdu",
          "We will return.",
          "Separate future marker."
        ],
        [
          "لَنْ أَتَأَخَّرَ.",
          "lan ataʾakhkhara",
          "I will not be late.",
          "Negative future."
        ],
        [
          "سَنَذْهَبُ إِلَى الْمَطْعَمِ غَدًا.",
          "sanadhhabu ilā al-maṭʿami ghadan",
          "We will go to the restaurant tomorrow.",
          "Future first-person plural."
        ]
      ],
      "quiz": [
        [
          "Choose “I will write”.",
          "سَأَكْتُبُ",
          "سَكَتَبْتُ",
          "سَوْفَ كَتَبْتُ",
          "Future marker precedes the imperfect."
        ],
        [
          "Choose “We will not travel”.",
          "لَنْ نُسَافِرَ.",
          "لَمْ نُسَافِرْ.",
          "لَا سَافَرْنَا.",
          "لن negates the future and governs subjunctive."
        ]
      ],
      "context": {
        "lesson": "customs",
        "section": "Accommodation and transportation",
        "ar": "سَأَنْزِلُ فِي فُنْدُقٍ فِي وَسَطِ الْمَدِينَةِ.",
        "en": "I will stay in a hotel downtown.",
        "note": "سأنزل uses attached future سـ."
      }
    },
    {
      "id": 19,
      "title": "Verbal sentences and word order",
      "ar": "الْجُمْلَةُ الْفِعْلِيَّةُ",
      "overview": "Arabic commonly uses verb–subject–object order, but subject-first orders are normal and change the information structure.",
      "rules": [
        "A typical verbal clause begins with a conjugated verb and then a nominative subject and optional accusative object.",
        "With subject first, the verb generally agrees fully in number and gender. Verb-first agreement is discussed next.",
        "Object order can change for emphasis or pronoun attachment; word order does not replace grammatical case."
      ],
      "mistake": "Do not assume English SVO is the only correct order. وَصَلَ الطَّالِبُ is idiomatic.",
      "examples": [
        [
          "قَرَأَ الطَّالِبُ الْكِتَابَ.",
          "qaraʾa aṭ-ṭālibu al-kitāba",
          "The student read the book.",
          "Verb, subject, object."
        ],
        [
          "الطَّالِبُ قَرَأَ الْكِتَابَ.",
          "aṭ-ṭālibu qaraʾa al-kitāba",
          "The student read the book.",
          "Topic-first order."
        ],
        [
          "وَصَلَ الْقِطَارُ.",
          "waṣala al-qiṭāru",
          "The train arrived.",
          "Intransitive verb."
        ]
      ],
      "quiz": [
        [
          "Identify the subject in قَرَأَ الطَّالِبُ الْكِتَابَ.",
          "الطَّالِبُ",
          "الْكِتَابَ",
          "قَرَأَ",
          "The student carries out the action."
        ],
        [
          "Choose a verb-first sentence.",
          "وَصَلَ الْقِطَارُ.",
          "الْقِطَارُ وَصَلَ.",
          "الْقِطَارُ سَرِيعٌ.",
          "The verb وصل comes first."
        ]
      ],
      "context": {
        "lesson": "time",
        "section": "Supplemental 3",
        "ar": "وَصَلَتِ الْحَافِلَةُ أَخِيرًا.",
        "en": "The bus finally arrived.",
        "note": "وصلت precedes its noun subject الحافلة."
      }
    },
    {
      "id": 20,
      "title": "Subject–verb agreement",
      "ar": "مُطَابَقَةُ الْفِعْلِ وَالْفَاعِلِ",
      "overview": "Subject order affects agreement when the subject is an explicit dual or plural noun.",
      "rules": [
        "Before an explicit human plural or dual subject, the verb is normally singular and agrees in gender.",
        "When the subject is first, a human dual/plural verb usually agrees fully in person, number and gender.",
        "Non-human plurals ordinarily behave as feminine singular; feminine agreement can vary with certain post-verbal subjects."
      ],
      "mistake": "Do not write وَصَلُوا الطُّلَّابُ as the regular verb-first pattern; say وَصَلَ الطُّلَّابُ.",
      "examples": [
        [
          "وَصَلَ الطُّلَّابُ.",
          "waṣala aṭ-ṭullābu",
          "The students arrived.",
          "Verb first: singular masculine."
        ],
        [
          "الطُّلَّابُ وَصَلُوا.",
          "aṭ-ṭullābu waṣalū",
          "The students arrived.",
          "Subject first: plural."
        ],
        [
          "وَصَلَتِ السَّيَّارَاتُ.",
          "waṣalati as-sayyārātu",
          "The cars arrived.",
          "Non-human plural, feminine singular."
        ],
        [
          "الطُّلَّابُ يَدْرُسُونَ فِي الْجَامِعَةِ.",
          "aṭ-ṭullābu yadrusūna fī al-jāmiʿati",
          "The students study at the university.",
          "Subject-first full plural agreement."
        ]
      ],
      "quiz": [
        [
          "Choose regular verb-first agreement.",
          "ذَهَبَ الطَّالِبَانِ.",
          "ذَهَبَا الطَّالِبَانِ.",
          "ذَهَبُوا الطَّالِبَانِ.",
          "With explicit post-verbal dual subject, singular is the usual pattern."
        ],
        [
          "Choose subject-first agreement.",
          "الطَّالِبَاتُ ذَهَبْنَ.",
          "الطَّالِبَاتُ ذَهَبَ.",
          "الطَّالِبَاتُ ذَهَبَتْ.",
          "Human female plural takes feminine plural agreement."
        ]
      ],
      "context": {
        "lesson": "numbers-measurements",
        "section": "Counting tickets and large quantities",
        "ar": "الطُّلَّابُ يَدْفَعُونَ ثُلُثَ السِّعْرِ، وَيُمْكِنُكُمْ كُلُّكُمْ الدُّخُولُ مِنْ هٰذَا الْبَابِ.",
        "en": "Students pay one third of the price, and all of you can enter through this door.",
        "note": "الطلاب يدفعون shows plural agreement with a subject-first sentence."
      }
    },
    {
      "id": 21,
      "title": "Objects and object pronouns",
      "ar": "الْمَفْعُولُ بِهِ",
      "overview": "A transitive verb acts on a direct object. An object can be a noun or pronoun attached to the verb.",
      "rules": [
        "Ordinary direct objects are accusative; an attached object pronoun occupies the same grammatical role.",
        "For “me” on most verbs use ـنِي; for “us” ـنَا; “you” ـكَ/ـكِ; “him” ـهُ; “her” ـهَا.",
        "Learn which verbs require prepositions rather than direct objects: أَتَحَدَّثُ إِلَيْهِ (I speak to him)."
      ],
      "mistake": "First-person object suffix ـني differs from possessive ـي. كِتَابِي = my book; رَآنِي = he saw me.",
      "examples": [
        [
          "أَفْهَمُ السُّؤَالَ.",
          "afhamu as-suʾāla",
          "I understand the question.",
          "Accusative object."
        ],
        [
          "أَفْهَمُهُ.",
          "afhamuhu",
          "I understand it.",
          "Object pronoun."
        ],
        [
          "هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي؟",
          "hal yumkinuka an tusāʿidanī?",
          "Can you help me?",
          "Object suffix ـني."
        ]
      ],
      "quiz": [
        [
          "Choose “I saw her.”",
          "رَأَيْتُهَا.",
          "رَأَيْتُهُ.",
          "رَأَتْنِي.",
          "ـها is the feminine third-person object."
        ],
        [
          "Choose “He knows me.”",
          "يَعْرِفُنِي.",
          "يَعْرِفُهُ.",
          "أَعْرِفُهُ.",
          "ـني means me."
        ]
      ],
      "context": {
        "lesson": "arabic-language",
        "section": "Asking for help",
        "ar": "لَوْ سَمَحْتَ يَا سَيِّدِي، هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي؟",
        "en": "Excuse me, sir, can you please help me?",
        "note": "تساعدني takes first-person object -nī."
      },
      "reference": {
        "head": [
          "Person",
          "Object suffix",
          "Example with helped"
        ],
        "rows": [
          [
            "I",
            "ـنِي",
            "سَاعَدَنِي"
          ],
          [
            "You m.",
            "ـكَ",
            "سَاعَدَكَ"
          ],
          [
            "You f.",
            "ـكِ",
            "سَاعَدَكِ"
          ],
          [
            "He",
            "ـهُ",
            "سَاعَدَهُ"
          ],
          [
            "She",
            "ـهَا",
            "سَاعَدَهَا"
          ],
          [
            "We",
            "ـنَا",
            "سَاعَدَنَا"
          ],
          [
            "You two",
            "ـكُمَا",
            "سَاعَدَكُمَا"
          ],
          [
            "They two",
            "ـهُمَا",
            "سَاعَدَهُمَا"
          ],
          [
            "You m. pl.",
            "ـكُمْ",
            "سَاعَدَكُمْ"
          ],
          [
            "You f. pl.",
            "ـكُنَّ",
            "سَاعَدَكُنَّ"
          ],
          [
            "They m.",
            "ـهُمْ",
            "سَاعَدَهُمْ"
          ],
          [
            "They f.",
            "ـهُنَّ",
            "سَاعَدَهُنَّ"
          ]
        ]
      }
    },
    {
      "id": 22,
      "title": "Negation",
      "ar": "النَّفْيُ",
      "overview": "Arabic uses different negation particles depending on tense, construction and intended meaning.",
      "rules": [
        "لَا + indicative imperfect negates general present actions; مَا can negate the perfect; لَمْ + jussive expresses past negation.",
        "لَنْ + subjunctive negates future events; لَيْسَ negates a nominal predication, with nominative subject and accusative nominal predicate.",
        "لَا النَّاهِيَةُ + jussive is a prohibition, not ordinary present negation. لا النافية للجنس has its own noun construction, e.g. لا مشكلةَ."
      ],
      "mistake": "لَمْ أَذْهَبْ is past negative, not present. لَنْ أَذْهَبَ is future negative.",
      "examples": [
        [
          "لَا أَتَكَلَّمُ بِالسُّرْعَةِ نَفْسِهَا.",
          "lā atakallamu bis-surʿati nafsihā",
          "I do not speak at the same speed.",
          "Present negation."
        ],
        [
          "لَمْ أَذْهَبْ.",
          "lam adhhab",
          "I did not go.",
          "Jussive after لم."
        ],
        [
          "لَسْتُ مَرِيضًا.",
          "lastu marīḍan",
          "I am not ill (male).",
          "Accusative predicate of ليس."
        ]
      ],
      "quiz": [
        [
          "Choose “I will not leave”.",
          "لَنْ أُغَادِرَ.",
          "لَمْ أُغَادِرْ.",
          "لَيْسَ أُغَادِرُ.",
          "لن + subjunctive indicates future negation."
        ],
        [
          "Choose “She is not a teacher”.",
          "لَيْسَتْ مُدَرِّسَةً.",
          "لَيْسَتْ مُدَرِّسَةٌ.",
          "لَنْ مُدَرِّسَةً.",
          "ليس agrees with subject and governs accusative predicate."
        ]
      ],
      "context": {
        "lesson": "arabic-language",
        "section": "Explaining languages spoken",
        "ar": "آسِف، لَا أَتَحَدَّثُ أَيًّا مِنْ تِلْكَ اللُّغَاتِ.",
        "en": "Sorry, I do not speak any of those languages.",
        "note": "لا + imperfect negates the present."
      },
      "reference": {
        "head": [
          "Function",
          "Affirmative",
          "Negative"
        ],
        "rows": [
          [
            "Present",
            "أَكْتُبُ",
            "لَا أَكْتُبُ"
          ],
          [
            "Past",
            "كَتَبْتُ",
            "لَمْ أَكْتُبْ / مَا كَتَبْتُ"
          ],
          [
            "Future",
            "سَأَكْتُبُ",
            "لَنْ أَكْتُبَ"
          ],
          [
            "Nominal",
            "أَنَا طَالِبٌ",
            "لَسْتُ طَالِبًا"
          ],
          [
            "Command",
            "اُكْتُبْ",
            "لَا تَكْتُبْ"
          ]
        ]
      }
    },
    {
      "id": 23,
      "title": "Commands and prohibitions",
      "ar": "الْأَمْرُ وَالنَّهْيُ",
      "overview": "Use the imperative for direct instructions and prohibitive لا with the jussive to tell someone not to do something.",
      "rules": [
        "Form a regular Form I imperative from the second-person jussive by removing the تـ prefix; add initial helping hamza where needed.",
        "The imperative changes by gender/number: اُكْتُبْ, اُكْتُبِي, اُكْتُبَا, اُكْتُبُوا, اُكْتُبْنَ.",
        "For politeness, use مِنْ فَضْلِكَ or لَوْ سَمَحْتَ, or a question such as هل يمكنك أن…"
      ],
      "mistake": "The imperative is not always formed by simply deleting the prefix: weak and derived verbs have their own patterns.",
      "examples": [
        [
          "اُكْتُبِ اسْمَكَ.",
          "uktubi ismaka",
          "Write your name (to a man).",
          "Connecting vowel before a consonant cluster."
        ],
        [
          "اِفْتَحِي الْبَابَ.",
          "iftaḥī al-bāba",
          "Open the door (to a woman).",
          "Feminine command."
        ],
        [
          "لَا تَذْهَبْ.",
          "lā tadhhab",
          "Do not go (to a man).",
          "Prohibition takes jussive."
        ],
        [
          "اِنْتَظِرْ هُنَا مِنْ فَضْلِكَ.",
          "intaẓir hunā min faḍlika",
          "Wait here, please (to a man).",
          "Polite masculine imperative."
        ]
      ],
      "quiz": [
        [
          "Choose the masculine command “write”.",
          "اُكْتُبْ",
          "تَكْتُبُ",
          "كَتَبَ",
          "The imperative is اُكْتُبْ."
        ],
        [
          "Choose “Do not open the door” to a woman.",
          "لَا تَفْتَحِي الْبَابَ.",
          "لَا تَفْتَحِينَ الْبَابَ.",
          "اِفْتَحِي الْبَابَ.",
          "Prohibitive لا removes the indicative ن."
        ]
      ],
      "context": {
        "lesson": "exchange",
        "section": "Banknotes and counting money",
        "ar": "اِنْتَظِرْ لَحْظَةً، لَوْ سَمَحْتَ.",
        "en": "Wait a moment, please.",
        "note": "انتظر is a polite imperative."
      },
      "reference": {
        "head": [
          "Addressee",
          "Command",
          "Prohibition"
        ],
        "rows": [
          [
            "Masculine singular",
            "اُكْتُبْ",
            "لَا تَكْتُبْ"
          ],
          [
            "Feminine singular",
            "اُكْتُبِي",
            "لَا تَكْتُبِي"
          ],
          [
            "Dual",
            "اُكْتُبَا",
            "لَا تَكْتُبَا"
          ],
          [
            "Masculine plural",
            "اُكْتُبُوا",
            "لَا تَكْتُبُوا"
          ],
          [
            "Feminine plural",
            "اُكْتُبْنَ",
            "لَا تَكْتُبْنَ"
          ]
        ]
      }
    },
    {
      "id": 24,
      "title": "Weak, doubled and hamzated verbs",
      "ar": "الْأَفْعَالُ الْمُعْتَلَّةُ وَالْمُضَعَّفَةُ وَالْمَهْمُوزَةُ",
      "overview": "Verbs with و or ي in the root, identical root consonants, or hamza need special patterns. Learn key forms together.",
      "rules": [
        "Hollow verbs have a weak middle radical: قَالَ/يَقُولُ/قُلْتُ. Final-weak verbs change final vowel/letter in different moods.",
        "Initial-weak verbs may lose و in the imperfect: وَصَلَ/يَصِلُ. Doubled verbs split before some suffixes: مَدَّ/مَدَدْتُ.",
        "Hamzated verbs follow spelling rules and some irregular imperatives (أَخَذَ → خُذْ)."
      ],
      "mistake": "Do not attach a normal past suffix blindly: قَالَ → قُلْتُ, not قَالْتُ for “I said”.",
      "examples": [
        [
          "قَالَ / قُلْتُ / يَقُولُ",
          "qāla / qultu / yaqūlu",
          "He said / I said / he says.",
          "Hollow verb."
        ],
        [
          "دَعَا / دَعَوْتُ / يَدْعُو",
          "daʿā / daʿawtu / yadʿū",
          "He called / I called / he calls.",
          "Final weak."
        ],
        [
          "مَدَّ / مَدَدْتُ / يَمُدُّ",
          "madda / madadtu / yamuddu",
          "He extended / I extended / he extends.",
          "Doubled verb."
        ],
        [
          "قُلْتُ لَهُ الْحَقِيقَةَ.",
          "qultu lahu al-ḥaqīqata",
          "I told him the truth.",
          "Short hollow stem before suffix."
        ]
      ],
      "quiz": [
        [
          "Choose “I said”.",
          "قُلْتُ",
          "قَالْتُ",
          "أَقُولُ",
          "The hollow stem shortens with ـتُ."
        ],
        [
          "Choose the imperfect of وَصَلَ.",
          "يَصِلُ",
          "يَوْصَلُ",
          "وَصَلَ",
          "Initial و drops in this verb's imperfect."
        ]
      ],
      "context": {
        "lesson": "small-talk",
        "section": "Keeping the conversation going",
        "ar": "آسِفٌ، لَمْ أَفْهَمْ مَا قُلْتَهُ.",
        "en": "Sorry, I did not understand what you said.",
        "note": "قلتَه uses the shortened hollow stem of قال."
      },
      "reference": {
        "head": [
          "Type",
          "Perfect / imperfect",
          "First-person past"
        ],
        "rows": [
          [
            "Sound",
            "كَتَبَ / يَكْتُبُ",
            "كَتَبْتُ"
          ],
          [
            "Initial weak",
            "وَصَلَ / يَصِلُ",
            "وَصَلْتُ"
          ],
          [
            "Hollow",
            "قَالَ / يَقُولُ",
            "قُلْتُ"
          ],
          [
            "Final weak",
            "دَعَا / يَدْعُو",
            "دَعَوْتُ"
          ],
          [
            "Doubled",
            "مَدَّ / يَمُدُّ",
            "مَدَدْتُ"
          ],
          [
            "Hamzated",
            "أَخَذَ / يَأْخُذُ",
            "أَخَذْتُ"
          ]
        ]
      }
    },
    {
      "id": 25,
      "title": "Cardinal numbers",
      "ar": "الْأَعْدَادُ الْأَصْلِيَّةُ",
      "overview": "Arabic counting involves both gender and case. Learn number ranges separately rather than applying one rule to all numbers.",
      "rules": [
        "1 and 2 follow the noun and agree with it; 3–10 generally reverse gender and take a plural genitive counted noun.",
        "11–12 agree in gender (12 changes case); 13–19 have reversed unit gender and agreeing ten. 11–99 take a singular accusative counted noun.",
        "Tens 20–90 have no gender distinction and inflect like sound masculine plurals. Hundreds and thousands normally take a singular genitive counted noun."
      ],
      "mistake": "For three books, say ثَلَاثَةُ كُتُبٍ because the singular كتاب is masculine.",
      "examples": [
        [
          "ثَلَاثَةُ كُتُبٍ",
          "thalāthatu kutubin",
          "Three books.",
          "Opposite gender, plural genitive."
        ],
        [
          "ثَلَاثُ سَيَّارَاتٍ",
          "thalāthu sayyārātin",
          "Three cars.",
          "Opposite gender."
        ],
        [
          "عِشْرُونَ دُولَارًا",
          "ʿishrūna dūlāran",
          "Twenty dollars.",
          "Singular accusative after tens."
        ],
        [
          "عِنْدِي ثَلَاثَةُ كُتُبٍ جَدِيدَةٍ.",
          "ʿindī thalāthatu kutubin jadīdatin",
          "I have three new books.",
          "Gender reversal and genitive plural."
        ]
      ],
      "quiz": [
        [
          "Choose “five rooms”.",
          "خَمْسُ غُرَفٍ",
          "خَمْسَةُ غُرَفٍ",
          "خَمْسُ غُرْفَةً",
          "غرفة is feminine, so use خمس and a genitive plural."
        ],
        [
          "Choose “thirteen books”.",
          "ثَلَاثَةَ عَشَرَ كِتَابًا",
          "ثَلَاثَ عَشْرَةَ كُتُبٍ",
          "ثَلَاثَةَ عَشَرَ كِتَابٍ",
          "The unit reverses gender, ten agrees, noun singular accusative."
        ]
      ],
      "context": {
        "lesson": "exchange",
        "section": "Amount and exchange rate",
        "ar": "أُرِيدُ أَنْ أُبَدِّلَ عِشْرِينَ دُولَارًا.",
        "en": "I would like to exchange twenty dollars.",
        "note": "عشرين دولارًا shows the accusative singular after twenty."
      },
      "reference": {
        "head": [
          "Range",
          "Masculine counted noun",
          "Feminine counted noun"
        ],
        "rows": [
          [
            "1",
            "كِتَابٌ وَاحِدٌ",
            "سَيَّارَةٌ وَاحِدَةٌ"
          ],
          [
            "2",
            "كِتَابَانِ اثْنَانِ",
            "سَيَّارَتَانِ اثْنَتَانِ"
          ],
          [
            "3",
            "ثَلَاثَةُ كُتُبٍ",
            "ثَلَاثُ سَيَّارَاتٍ"
          ],
          [
            "10",
            "عَشَرَةُ كُتُبٍ",
            "عَشْرُ سَيَّارَاتٍ"
          ],
          [
            "11",
            "أَحَدَ عَشَرَ كِتَابًا",
            "إِحْدَى عَشْرَةَ سَيَّارَةً"
          ],
          [
            "12 (nom.)",
            "اثْنَا عَشَرَ كِتَابًا",
            "اثْنَتَا عَشْرَةَ سَيَّارَةً"
          ],
          [
            "13",
            "ثَلَاثَةَ عَشَرَ كِتَابًا",
            "ثَلَاثَ عَشْرَةَ سَيَّارَةً"
          ],
          [
            "20 (nom.)",
            "عِشْرُونَ كِتَابًا",
            "عِشْرُونَ سَيَّارَةً"
          ],
          [
            "100",
            "مِئَةُ كِتَابٍ",
            "مِئَةُ سَيَّارَةٍ"
          ]
        ]
      }
    },
    {
      "id": 26,
      "title": "Ordinal numbers",
      "ar": "الْأَعْدَادُ التَّرْتِيبِيَّةُ",
      "overview": "Ordinals describe the order of items: first, second, third, and so on. They behave much like adjectives.",
      "rules": [
        "أَوَّل/أُولَى are first masculine/feminine; ثَانٍ/ثَانِيَة, ثَالِث/ثَالِثَة and later forms follow common patterns.",
        "The ordinal normally follows the noun and agrees in definiteness, gender and case.",
        "Compound ordinals use patterns such as الْحَادِي عَشَرَ and الثَّانِيَةَ عَشْرَةَ; hours usually use feminine ordinals because ساعة is feminine."
      ],
      "mistake": "The third floor is الطَّابِقُ الثَّالِثُ, not الطَّابِقُ ثَلَاثَةٌ.",
      "examples": [
        [
          "الطَّابِقُ الثَّانِي",
          "aṭ-ṭābiqu ath-thānī",
          "The second floor.",
          "Masculine ordinal."
        ],
        [
          "السَّاعَةُ الثَّالِثَةُ",
          "as-sāʿatu ath-thālithatu",
          "Three o'clock.",
          "Feminine ordinal with hour."
        ],
        [
          "فِي الْيَوْمِ الْأَوَّلِ",
          "fī al-yawmi al-awwali",
          "On the first day.",
          "Genitive agreement."
        ]
      ],
      "quiz": [
        [
          "Choose “the fourth lesson”.",
          "الدَّرْسُ الرَّابِعُ",
          "الدَّرْسُ أَرْبَعَةٌ",
          "الدَّرْسُ الرَّابِعَةُ",
          "درس is masculine; ordinal follows and agrees."
        ],
        [
          "Choose “the first page”.",
          "الصَّفْحَةُ الْأُولَى",
          "الصَّفْحَةُ الْأَوَّلُ",
          "الصَّفْحَةُ وَاحِدٌ",
          "أولى is feminine first."
        ]
      ],
      "context": {
        "lesson": "renting-apartment",
        "section": "Viewing the apartment",
        "ar": "هَذِهِ الشَّقَّةُ فِي الطَّابِقِ الثَّالِثِ.",
        "en": "This apartment is on the third floor.",
        "note": "الطابق الثالث has agreeing ordinal."
      },
      "reference": {
        "head": [
          "Order",
          "Masculine",
          "Feminine"
        ],
        "rows": [
          [
            "1st",
            "أَوَّلُ",
            "أُولَى"
          ],
          [
            "2nd",
            "ثَانٍ",
            "ثَانِيَةٌ"
          ],
          [
            "3rd",
            "ثَالِثٌ",
            "ثَالِثَةٌ"
          ],
          [
            "4th",
            "رَابِعٌ",
            "رَابِعَةٌ"
          ],
          [
            "5th",
            "خَامِسٌ",
            "خَامِسَةٌ"
          ],
          [
            "6th",
            "سَادِسٌ",
            "سَادِسَةٌ"
          ],
          [
            "7th",
            "سَابِعٌ",
            "سَابِعَةٌ"
          ],
          [
            "8th",
            "ثَامِنٌ",
            "ثَامِنَةٌ"
          ],
          [
            "9th",
            "تَاسِعٌ",
            "تَاسِعَةٌ"
          ],
          [
            "10th",
            "عَاشِرٌ",
            "عَاشِرَةٌ"
          ],
          [
            "11th",
            "حَادِي عَشَرَ",
            "حَادِيَةَ عَشْرَةَ"
          ],
          [
            "12th",
            "ثَانِي عَشَرَ",
            "ثَانِيَةَ عَشْرَةَ"
          ]
        ]
      }
    },
    {
      "id": 27,
      "title": "Time, dates and duration",
      "ar": "الْوَقْتُ وَالتَّارِيخُ وَالْمُدَّةُ",
      "overview": "Time expressions use ordinals for clock hours, cardinals for many dates or durations, and prepositions for scheduling.",
      "rules": [
        "Use فِي السَّاعَةِ… for “at … o'clock”; وَالنِّصْفُ and وَالرُّبْعُ express half/quarter past in ordinary time expressions.",
        "يَوْمَ / صَبَاحَ / مَسَاءَ can introduce time expressions; مِنْ…إِلَى marks a range.",
        "لِمُدَّةِ… or a direct accusative duration can express how long; مُنْذُ relates to a starting time or elapsed period."
      ],
      "mistake": "Distinguish مَتَى (when) from كَمْ مِنَ الْوَقْتِ (how much time).",
      "examples": [
        [
          "فِي السَّاعَةِ الرَّابِعَةِ",
          "fī as-sāʿati ar-rābiʿati",
          "At four o'clock.",
          "Feminine ordinal."
        ],
        [
          "لِمُدَّةِ أُسْبُوعٍ",
          "limuddati usbūʿin",
          "For a week.",
          "Duration construction."
        ],
        [
          "مُنْذُ يَوْمَيْنِ",
          "mundhu yawmayni",
          "Since two days ago.",
          "Elapsed period."
        ]
      ],
      "quiz": [
        [
          "Choose “at seven o'clock”.",
          "فِي السَّاعَةِ السَّابِعَةِ",
          "فِي السَّاعَةِ سَبْعَةٍ",
          "فِي السَّاعَةُ السَّابِعُ",
          "Clock-hour ordinals agree with feminine ساعة."
        ],
        [
          "Choose “from Monday to Thursday”.",
          "مِنَ الِاثْنَيْنِ إِلَى الْخَمِيسِ",
          "إِلَى الِاثْنَيْنِ مِنَ الْخَمِيسِ",
          "مَعَ الِاثْنَيْنِ وَالْخَمِيسِ",
          "من…إلى expresses a range."
        ]
      ],
      "context": {
        "lesson": "barber",
        "section": "Making an appointment",
        "ar": "نَعَمْ، فِي السَّاعَةِ الثَّالِثَةِ.",
        "en": "Yes, at three o'clock.",
        "note": "الساعة الثالثة shows clock time using feminine ordinal."
      }
    },
    {
      "id": 28,
      "title": "Adverbs",
      "ar": "ظُرُوفُ الزَّمَانِ وَالْمَكَانِ وَالْحَالُ",
      "overview": "Adverbs specify when, where, how often or how an action happens. Arabic often uses an adverbial noun or a prepositional phrase.",
      "rules": [
        "Time: الْيَوْمَ, غَدًا, أَمْسِ; place: هُنَا, هُنَاكَ, أَمَامَ, خَلْفَ.",
        "Frequency: دَائِمًا, أَحْيَانًا, عَادَةً; manner: جَيِّدًا, بِسُرْعَةٍ, بِبُطْءٍ.",
        "Many free adverbial nouns are accusative, but fixed forms and prepositions follow their own rules."
      ],
      "mistake": "Not every English -ly adverb translates into one Arabic word; “slowly” can be بِبُطْءٍ.",
      "examples": [
        [
          "أَعْمَلُ هُنَا.",
          "aʿmalu hunā",
          "I work here.",
          "Place."
        ],
        [
          "أَدْرُسُ كُلَّ يَوْمٍ.",
          "adrusu kulla yawmin",
          "I study every day.",
          "Time expression."
        ],
        [
          "أَتَحَدَّثُ بِبُطْءٍ.",
          "ataḥaddathu bibuṭʾin",
          "I speak slowly.",
          "Manner phrase."
        ]
      ],
      "quiz": [
        [
          "Choose “I sometimes travel”.",
          "أُسَافِرُ أَحْيَانًا.",
          "أُسَافِرُ هُنَا.",
          "أُسَافِرُ بِسُرْعَةٍ.",
          "أحيانًا expresses frequency."
        ],
        [
          "Choose “behind the hotel”.",
          "خَلْفَ الْفُنْدُقِ",
          "أَمَامَ الْفُنْدُقِ",
          "غَدًا الْفُنْدُقِ",
          "خلف means behind."
        ]
      ],
      "context": {
        "lesson": "pharmacy",
        "section": "Supplemental 1",
        "ar": "أَمْرَضُ أَحْيَانًا فِي الشِّتَاءِ.",
        "en": "I sometimes get sick in winter.",
        "note": "أحيانًا is a frequency adverb."
      }
    },
    {
      "id": 29,
      "title": "Comparatives and superlatives",
      "ar": "اسْمُ التَّفْضِيلِ",
      "overview": "The elative compares one thing with another or identifies the most extreme member of a group.",
      "rules": [
        "The usual pattern for suitable adjectives is أَفْعَل: كَبِير → أَكْبَر; the comparison uses مِنْ.",
        "Use an elative in an iḍāfa for “the best/largest …”: أَكْبَرُ مَدِينَةٍ. Definite adjectival elatives have additional agreement rules.",
        "For qualities without a convenient elative, use أَكْثَرُ/أَشَدُّ plus an accusative verbal noun or specification."
      ],
      "mistake": "Do not translate “more big” word-for-word: أَكْبَرُ مِنْ is “bigger than”.",
      "examples": [
        [
          "هَذَا الْبَيْتُ أَكْبَرُ مِنْ ذَلِكَ الْبَيْتِ.",
          "hādhā al-baytu akbaru min dhālika al-bayti",
          "This house is bigger than that house.",
          "Comparison with من."
        ],
        [
          "هَذَا أَفْضَلُ فُنْدُقٍ.",
          "hādhā afḍalu funduqin",
          "This is the best hotel.",
          "Elative iḍāfa."
        ],
        [
          "هَذِهِ السَّيَّارَةُ أَكْثَرُ رَاحَةً.",
          "hādhihi as-sayyāratu aktharu rāḥatan",
          "This car is more comfortable.",
          "Indirect comparison."
        ]
      ],
      "quiz": [
        [
          "Choose “cheaper than”.",
          "أَرْخَصُ مِنْ",
          "رَخِيصٌ مِنْ",
          "أَرْخَصُ إِلَى",
          "The comparative takes من."
        ],
        [
          "Choose “the largest city”.",
          "أَكْبَرُ مَدِينَةٍ",
          "أَكْبَرُ مَدِينَةٌ",
          "كَبِيرُ مَدِينَةٍ",
          "The iḍāfa second term is genitive."
        ]
      ],
      "context": {
        "lesson": "describing-people",
        "section": "Supplemental 1",
        "ar": "صَدِيقِي أَكْبَرُ مِنِّي سِنًّا.",
        "en": "My friend is older than I am.",
        "note": "أكبر مني compares age."
      }
    },
    {
      "id": 30,
      "title": "Quantifiers",
      "ar": "أَلْفَاظُ الْكَمِّيَّةِ",
      "overview": "Quantifiers specify all, some, most, many or both. Many function as the first term of an iḍāfa.",
      "rules": [
        "كُلّ, بَعْض, مُعْظَم and كَثِير can combine with a genitive noun or appropriate من phrase.",
        "كُلُّ الطُّلَّابِ = all the students; كُلُّ طَالِبٍ = every student.",
        "كِلَا (masculine) and كِلْتَا (feminine) refer to both. With suffixes their oblique forms are كِلَيْهِمَا and كِلْتَيْهِمَا."
      ],
      "mistake": "Use كِلْتَا with two feminine nouns, not كِلَا. With a noun complement these forms retain their final ā.",
      "examples": [
        [
          "كُلُّ الْكُتُبِ",
          "kullu al-kutubi",
          "All the books.",
          "All + definite plural."
        ],
        [
          "بَعْضُ الْمَالِ",
          "baʿḍu al-māli",
          "Some of the money.",
          "Partitive iḍāfa."
        ],
        [
          "كِلْتَا السَّيَّارَتَيْنِ",
          "kiltā as-sayyāratayni",
          "Both cars.",
          "Feminine dual complement."
        ],
        [
          "قَرَأْتُ بَعْضَ الْكُتُبِ.",
          "qaraʾtu baʿḍa al-kutubi",
          "I read some of the books.",
          "Partitive iḍāfa."
        ]
      ],
      "quiz": [
        [
          "Choose “every student”.",
          "كُلُّ طَالِبٍ",
          "كُلُّ الطُّلَّابِ",
          "بَعْضُ طَالِبٍ",
          "كل + indefinite singular means every."
        ],
        [
          "Choose “both men”.",
          "كِلَا الرَّجُلَيْنِ",
          "كِلْتَا الرَّجُلَيْنِ",
          "كُلُّ رَجُلٍ",
          "كلا is masculine."
        ]
      ],
      "context": {
        "lesson": "exchange",
        "section": "Currency and purpose",
        "ar": "أُرِيدُ أَنْ أُبَدِّلَ بَعْضَ الْمَالِ.",
        "en": "I would like to exchange some money.",
        "note": "بعض المال expresses some of the money."
      }
    },
    {
      "id": 31,
      "title": "Derived verb forms I–X",
      "ar": "أَوْزَانُ الْفِعْلِ الثُّلَاثِيِّ",
      "overview": "Arabic has families of derived verbs. A pattern often suggests causation, reciprocity, reflexivity or seeking, but meanings must be learned individually.",
      "rules": [
        "I فَعَلَ is basic; II فَعَّلَ often intensive/causative; III فَاعَلَ often interaction; IV أَفْعَلَ often causative.",
        "V تَفَعَّلَ often reflexive of II; VI تَفَاعَلَ often reciprocal; VII اِنْفَعَلَ often middle/passive-like; VIII اِفْتَعَلَ often reflexive or derived.",
        "IX اِفْعَلَّ commonly describes colors/physical states and is relatively rare; X اِسْتَفْعَلَ often seeking/considering. Patterns are clues, not fixed translations."
      ],
      "mistake": "A single root can carry several meanings: عَلِمَ (know), عَلَّمَ (teach), تَعَلَّمَ (learn).",
      "examples": [
        [
          "عَلِمَ / عَلَّمَ / تَعَلَّمَ",
          "ʿalima / ʿallama / taʿallama",
          "He knew / taught / learned.",
          "Forms I, II and V."
        ],
        [
          "أَخْرَجَ / خَرَجَ",
          "akhraja / kharaja",
          "He brought out / went out.",
          "Forms IV and I."
        ],
        [
          "اِسْتَخْدَمَ / يَسْتَخْدِمُ",
          "istakhdama / yastakhdimu",
          "He used / uses.",
          "Form X."
        ],
        [
          "أَتَعَلَّمُ الْعَرَبِيَّةَ فِي الْبَيْتِ.",
          "ataʿallamu al-ʿarabiyyata fī al-bayti",
          "I learn Arabic at home.",
          "Form V imperfect."
        ]
      ],
      "quiz": [
        [
          "Identify the form of تَعَلَّمَ.",
          "V",
          "II",
          "X",
          "The prefix ت and doubled second radical mark V."
        ],
        [
          "Identify the form of أَرْسَلَ.",
          "IV",
          "III",
          "VII",
          "أَفْعَلَ is Form IV."
        ]
      ],
      "context": {
        "lesson": "arabic-language",
        "section": "Learning Arabic",
        "ar": "أَتَعَلَّمُ وَحْدِي.",
        "en": "I am learning on my own.",
        "note": "أتعلم is the first-person imperfect of Form V تَعَلَّمَ."
      },
      "reference": {
        "head": [
          "Form",
          "Perfect / imperfect",
          "Maṣdar",
          "Example meaning"
        ],
        "rows": [
          [
            "I",
            "كَتَبَ / يَكْتُبُ",
            "كِتَابَةٌ",
            "Write"
          ],
          [
            "II",
            "عَلَّمَ / يُعَلِّمُ",
            "تَعْلِيمٌ",
            "Teach"
          ],
          [
            "III",
            "سَافَرَ / يُسَافِرُ",
            "سَفَرٌ / مُسَافَرَةٌ",
            "Travel"
          ],
          [
            "IV",
            "أَرْسَلَ / يُرْسِلُ",
            "إِرْسَالٌ",
            "Send"
          ],
          [
            "V",
            "تَعَلَّمَ / يَتَعَلَّمُ",
            "تَعَلُّمٌ",
            "Learn"
          ],
          [
            "VI",
            "تَعَاوَنَ / يَتَعَاوَنُ",
            "تَعَاوُنٌ",
            "Cooperate"
          ],
          [
            "VII",
            "اِنْكَسَرَ / يَنْكَسِرُ",
            "اِنْكِسَارٌ",
            "Break (intransitive)"
          ],
          [
            "VIII",
            "اِجْتَمَعَ / يَجْتَمِعُ",
            "اِجْتِمَاعٌ",
            "Meet"
          ],
          [
            "IX",
            "اِحْمَرَّ / يَحْمَرُّ",
            "اِحْمِرَارٌ",
            "Become red"
          ],
          [
            "X",
            "اِسْتَخْدَمَ / يَسْتَخْدِمُ",
            "اِسْتِخْدَامٌ",
            "Use"
          ]
        ]
      }
    },
    {
      "id": 32,
      "title": "Verbal nouns (maṣdar)",
      "ar": "الْمَصْدَرُ",
      "overview": "A maṣdar is a noun referring to an action or process, such as studying, travel or arrival. It has no tense by itself.",
      "rules": [
        "Form I maṣdars have many patterns and must be learned with the verb; derived forms usually have predictable patterns.",
        "A maṣdar behaves as a noun and can take case, an article, a possessive suffix or an iḍāfa complement.",
        "After many expressions you can use a maṣdar or a clause with أنْ + imperfect, sometimes with a change in nuance."
      ],
      "mistake": "Do not treat every maṣdar as an English infinitive verb; السَّفَرُ can be the subject of a sentence.",
      "examples": [
        [
          "أُحِبُّ السَّفَرَ.",
          "uḥibbu as-safara",
          "I like traveling.",
          "Maṣdar as direct object."
        ],
        [
          "قِرَاءَةُ الْكِتَابِ",
          "qirāʾatu al-kitābi",
          "Reading the book.",
          "Maṣdar iḍāfa."
        ],
        [
          "أُرِيدُ أَنْ أُسَافِرَ.",
          "urīdu an usāfira",
          "I want to travel.",
          "Inflected clause alternative."
        ]
      ],
      "quiz": [
        [
          "Choose the maṣdar of عَلَّمَ (teach).",
          "تَعْلِيمٌ",
          "مُعَلِّمٌ",
          "يُعَلِّمُ",
          "The regular Form II maṣdar is تفعيل."
        ],
        [
          "Choose “reading the report”.",
          "قِرَاءَةُ التَّقْرِيرِ",
          "يَقْرَأُ التَّقْرِيرَ",
          "الْقَارِئُ التَّقْرِيرِ",
          "قراءة is the verbal noun."
        ]
      ],
      "context": {
        "lesson": "hobbies-fitness",
        "section": "Free-time interests",
        "ar": "أُحِبُّ الْقِرَاءَةَ وَتَعَلُّمَ اللُّغَاتِ. وَأَنْتِ؟",
        "en": "I like reading and learning languages. And you?",
        "note": "القراءة and تعلّم are verbal nouns."
      },
      "reference": {
        "head": [
          "Form",
          "Common maṣdar pattern",
          "Example"
        ],
        "rows": [
          [
            "I",
            "Variable",
            "دِرَاسَةٌ"
          ],
          [
            "II",
            "تَفْعِيلٌ",
            "تَعْلِيمٌ"
          ],
          [
            "III",
            "مُفَاعَلَةٌ / فِعَالٌ",
            "مُشَارَكَةٌ"
          ],
          [
            "IV",
            "إِفْعَالٌ",
            "إِرْسَالٌ"
          ],
          [
            "V",
            "تَفَعُّلٌ",
            "تَعَلُّمٌ"
          ],
          [
            "VI",
            "تَفَاعُلٌ",
            "تَعَاوُنٌ"
          ],
          [
            "VII",
            "اِنْفِعَالٌ",
            "اِنْكِسَارٌ"
          ],
          [
            "VIII",
            "اِفْتِعَالٌ",
            "اِجْتِمَاعٌ"
          ],
          [
            "IX",
            "اِفْعِلَالٌ",
            "اِحْمِرَارٌ"
          ],
          [
            "X",
            "اِسْتِفْعَالٌ",
            "اِسْتِخْدَامٌ"
          ]
        ]
      }
    },
    {
      "id": 33,
      "title": "Active participles",
      "ar": "اسْمُ الْفَاعِلِ",
      "overview": "An active participle describes an agent or someone in a state of doing something. It can function as a noun, adjective or predicate.",
      "rules": [
        "Form I commonly uses فَاعِل. For other forms start from the active imperfect, replace its prefix with مُـ and use kasra before the final radical.",
        "Participles inflect for gender, number, definiteness and case like other nouns/adjectives.",
        "A participle can describe a current state or profession; do not assume it always corresponds to an English -ing verb."
      ],
      "mistake": "كَاتِبٌ may mean a writer or someone writing. كِتَابٌ is a book.",
      "examples": [
        [
          "كَاتِبٌ / كَاتِبَةٌ",
          "kātibun / kātibatun",
          "Male/female writer.",
          "Form I."
        ],
        [
          "أَنَا مُسَافِرٌ.",
          "anā musāfirun",
          "I am traveling / a traveler (male).",
          "Form III predicate."
        ],
        [
          "الْمُعَلِّمُ فِي الْفَصْلِ.",
          "al-muʿallimu fī al-faṣli",
          "The teacher is in the classroom.",
          "Form II active participle."
        ]
      ],
      "quiz": [
        [
          "Choose the active participle of كَتَبَ.",
          "كَاتِبٌ",
          "مَكْتُوبٌ",
          "كِتَابٌ",
          "Form I active participle is فاعل."
        ],
        [
          "Choose the active participle of عَلَّمَ.",
          "مُعَلِّمٌ",
          "مُعَلَّمٌ",
          "تَعْلِيمٌ",
          "Kasra before the last radical marks the derived active participle."
        ]
      ],
      "context": {
        "lesson": "airport-flying",
        "section": "Supplemental 2 — International destinations",
        "ar": "الْمَطَارُ مُمْتَلِئٌ بِالْمُسَافِرِينَ، وَقَدْ كَثُرَ عَدَدُ الرِّحْلَاتِ هَذَا الشَّهْرَ.",
        "en": "The airport is full of travelers, and the number of flights has increased this month.",
        "note": "المسافرين is a plural active participle of سافر."
      },
      "reference": {
        "head": [
          "Verb",
          "Active participle",
          "Meaning"
        ],
        "rows": [
          [
            "كَتَبَ",
            "كَاتِبٌ",
            "Writer"
          ],
          [
            "عَلَّمَ",
            "مُعَلِّمٌ",
            "Teacher"
          ],
          [
            "سَافَرَ",
            "مُسَافِرٌ",
            "Traveler"
          ],
          [
            "أَرْسَلَ",
            "مُرْسِلٌ",
            "Sender"
          ],
          [
            "تَعَلَّمَ",
            "مُتَعَلِّمٌ",
            "Learner"
          ],
          [
            "اِجْتَمَعَ",
            "مُجْتَمِعٌ",
            "Gathering"
          ],
          [
            "اِسْتَخْدَمَ",
            "مُسْتَخْدِمٌ",
            "User"
          ]
        ]
      }
    },
    {
      "id": 34,
      "title": "Passive participles",
      "ar": "اسْمُ الْمَفْعُولِ",
      "overview": "A passive participle describes the recipient or result of an action, as in written, opened or completed.",
      "rules": [
        "Form I commonly uses مَفْعُول, e.g. مَكْتُوب. Weak roots have modified patterns.",
        "Derived passive participles normally use مُـ and fatḥa before the final radical, based on the passive imperfect.",
        "They agree like adjectives and can describe a resulting condition without stating the time or agent."
      ],
      "mistake": "Distinguish مُعَلِّمٌ “teacher” from مُعَلَّمٌ “taught” by the vowel before the final consonant.",
      "examples": [
        [
          "التَّقْرِيرُ مَكْتُوبٌ.",
          "at-taqrīru maktūbun",
          "The report is written.",
          "Form I result."
        ],
        [
          "الْبَابُ مَفْتُوحٌ.",
          "al-bābu maftūḥun",
          "The door is open.",
          "Passive participle."
        ],
        [
          "الرِّسَالَةُ مُرْسَلَةٌ.",
          "ar-risālatu mursalatun",
          "The letter is sent.",
          "Form IV feminine."
        ],
        [
          "الْمَكْتَبُ مُغْلَقٌ الْيَوْمَ.",
          "al-maktabu mughlaqun al-yawma",
          "The office is closed today.",
          "Form IV passive participle."
        ]
      ],
      "quiz": [
        [
          "Choose “written”.",
          "مَكْتُوبٌ",
          "كَاتِبٌ",
          "كِتَابٌ",
          "مفعول is the common Form I passive participle."
        ],
        [
          "Choose the passive participle of أَغْلَقَ.",
          "مُغْلَقٌ",
          "مُغْلِقٌ",
          "إِغْلَاقٌ",
          "The passive participle has fatḥa before the final radical."
        ]
      ],
      "context": {
        "lesson": "natural-disasters",
        "section": "Flooding and road closures",
        "ar": "هَلْ هَذَا الطَّرِيقُ مَفْتُوحٌ؟",
        "en": "Is this road open?",
        "note": "مفتوح is a passive participle of فتح."
      },
      "reference": {
        "head": [
          "Verb",
          "Active",
          "Passive"
        ],
        "rows": [
          [
            "كَتَبَ",
            "كَاتِبٌ",
            "مَكْتُوبٌ"
          ],
          [
            "فَتَحَ",
            "فَاتِحٌ",
            "مَفْتُوحٌ"
          ],
          [
            "عَلَّمَ",
            "مُعَلِّمٌ",
            "مُعَلَّمٌ"
          ],
          [
            "أَرْسَلَ",
            "مُرْسِلٌ",
            "مُرْسَلٌ"
          ],
          [
            "اِسْتَخْدَمَ",
            "مُسْتَخْدِمٌ",
            "مُسْتَخْدَمٌ"
          ]
        ]
      }
    },
    {
      "id": 35,
      "title": "Passive voice",
      "ar": "الْمَبْنِيُّ لِلْمَجْهُولِ",
      "overview": "The passive highlights what receives an action rather than who performs it. Internal vowels mark the passive.",
      "rules": [
        "The usual Form I perfect pattern is فُعِلَ; the imperfect is يُفْعَلُ. Other forms have related passive patterns.",
        "The former direct object becomes the nominative نائب الفاعل; the original agent is normally unexpressed.",
        "Distinguish a passive event from a passive participle describing a state. Weak verbs may change pattern."
      ],
      "mistake": "كُتِبَ التَّقْرِيرُ means “the report was written”; التَّقْرِيرُ مَكْتُوبٌ describes its state.",
      "examples": [
        [
          "كُتِبَ التَّقْرِيرُ.",
          "kutiba at-taqrīru",
          "The report was written.",
          "Perfect passive."
        ],
        [
          "يُفْتَحُ الْبَابُ.",
          "yuftaḥu al-bābu",
          "The door is opened.",
          "Imperfect passive."
        ],
        [
          "أُرْسِلَتِ الرِّسَالَةُ.",
          "ursilati ar-risālatu",
          "The letter was sent.",
          "Form IV passive; feminine subject."
        ],
        [
          "كُتِبَ التَّقْرِيرُ فِي الْمَكْتَبِ.",
          "kutiba at-taqrīru fī al-maktabi",
          "The report was written in the office.",
          "Past passive and nominative نائب الفاعل."
        ]
      ],
      "quiz": [
        [
          "Choose the passive “The book was read”.",
          "قُرِئَ الْكِتَابُ.",
          "قَرَأَ الْكِتَابَ.",
          "يَقْرَأُ الْكِتَابُ.",
          "Past passive uses internal u/i vowels and nominative subject."
        ],
        [
          "Choose “the door is opened” as a passive verb.",
          "يُفْتَحُ الْبَابُ.",
          "يَفْتَحُ الْبَابَ.",
          "الْبَابُ مَفْتُوحٌ.",
          "يُفْتَحُ is the passive imperfect."
        ]
      ],
      "context": {
        "lesson": "history",
        "section": "Supplemental 1",
        "ar": "بُنِيَ الْقَصْرُ مُنْذُ قُرُونٍ.",
        "en": "The palace was built centuries ago.",
        "note": "بُنِيَ is perfect passive and القصرُ is its nominative subject."
      },
      "reference": {
        "head": [
          "Form",
          "Active past / passive past",
          "Active imperfect / passive imperfect"
        ],
        "rows": [
          [
            "I",
            "كَتَبَ / كُتِبَ",
            "يَكْتُبُ / يُكْتَبُ"
          ],
          [
            "II",
            "عَلَّمَ / عُلِّمَ",
            "يُعَلِّمُ / يُعَلَّمُ"
          ],
          [
            "IV",
            "أَرْسَلَ / أُرْسِلَ",
            "يُرْسِلُ / يُرْسَلُ"
          ],
          [
            "X",
            "اِسْتَخْدَمَ / اُسْتُخْدِمَ",
            "يَسْتَخْدِمُ / يُسْتَخْدَمُ"
          ]
        ]
      }
    },
    {
      "id": 36,
      "title": "Nisba and word derivation",
      "ar": "النِّسْبَةُ وَالِاشْتِقَاقُ",
      "overview": "Nisba adjectives express association with a place, subject or category, often equivalent to English -ian, -ic or -al.",
      "rules": [
        "Attach ـيّ to an appropriate noun stem, and ـيَّة to the feminine adjective. Remove tāʾ marbūṭa when applicable.",
        "Country and place names may require special stem changes: مِصْر → مِصْرِيّ; أَمْرِيكَا → أَمْرِيكِيّ.",
        "Other familiar derivations include instrument/place nouns, e.g. مِفْتَاح and مَكْتَب. Learn established words, not just possible patterns."
      ],
      "mistake": "Do not confuse عَرَبِيّ (Arabic/Arab, adjective) with الْعَرَبِيَّة (the Arabic language as a noun).",
      "examples": [
        [
          "مِصْرِيٌّ / مِصْرِيَّةٌ",
          "miṣriyyun / miṣriyyatun",
          "Egyptian (male/female).",
          "Nisba."
        ],
        [
          "اللُّغَةُ الْعَرَبِيَّةُ",
          "al-lughatu al-ʿarabiyyatu",
          "The Arabic language.",
          "Feminine adjective."
        ],
        [
          "تَقْرِيرٌ مَالِيٌّ",
          "taqrīrun māliyyun",
          "A financial report.",
          "Adjective from مال."
        ],
        [
          "أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ.",
          "adrusu al-lughata al-ʿarabiyyata",
          "I study the Arabic language.",
          "Feminine nisba adjective agreeing in case."
        ]
      ],
      "quiz": [
        [
          "Choose “a geography lesson” adjectivally.",
          "دَرْسٌ جُغْرَافِيٌّ",
          "دَرْسٌ جُغْرَافِيَّةٌ",
          "دَرْسٌ جُغْرَافِيَا",
          "The adjective agreeing with درس is masculine."
        ],
        [
          "Choose “Egyptian woman”.",
          "امْرَأَةٌ مِصْرِيَّةٌ",
          "امْرَأَةٌ مِصْرِيٌّ",
          "امْرَأَةٌ مِصْرٌ",
          "The adjective is feminine."
        ]
      ],
      "context": {
        "lesson": "exchange",
        "section": "Currency and purpose",
        "ar": "هَلْ تُرِيدُ جُنَيْهَاتٍ مِصْرِيَّةً؟",
        "en": "Would you like Egyptian pounds?",
        "note": "مصرية is a feminine nisba adjective describing pounds."
      }
    },
    {
      "id": 37,
      "title": "Conjunctions and connectors",
      "ar": "حُرُوفُ الْعَطْفِ وَالرَّوَابِطُ",
      "overview": "Conjunctions coordinate equivalent elements and link clauses. Choose a connector by the intended relationship.",
      "rules": [
        "وَ links/adds; فَ often expresses sequence or consequence; ثُمَّ implies sequence with an interval.",
        "أَوْ gives alternatives; أَمْ often connects alternatives in a question.",
        "لَكِنْ contrasts; بَلْ corrects or replaces an idea. لَكِنَّ behaves like إنّ when governing a noun."
      ],
      "mistake": "Do not treat وَ, فَ and ثُمَّ as completely interchangeable; the latter two carry sequence/consequence meanings.",
      "examples": [
        [
          "شَرِبْتُ قَهْوَةً وَشَايًا.",
          "sharibtu qahwatan wa-shāyan",
          "I drank coffee and tea.",
          "Coordination."
        ],
        [
          "دَخَلْتُ ثُمَّ جَلَسْتُ.",
          "dakhaltu thumma jalastu",
          "I entered, then sat down.",
          "Sequence."
        ],
        [
          "هَلْ تُرِيدُ شَايًا أَمْ قَهْوَةً؟",
          "hal turīdu shāyan am qahwatan?",
          "Do you want tea or coffee?",
          "Alternative question."
        ]
      ],
      "quiz": [
        [
          "Choose the connector indicating successive events with a delay.",
          "ثُمَّ",
          "وَ",
          "أَوْ",
          "ثم marks sequence with an interval."
        ],
        [
          "Choose “but” in “I want to go, but I am tired.”",
          "لَكِنْ",
          "ثُمَّ",
          "أَمْ",
          "لكن introduces a contrast."
        ]
      ],
      "context": {
        "lesson": "barber",
        "section": "Supplemental 1",
        "ar": "أَغْسِلُ شَعْرِي ثُمَّ أُجَفِّفُهُ.",
        "en": "I wash my hair, then I dry it.",
        "note": "ثم links successive actions."
      }
    },
    {
      "id": 38,
      "title": "Relative clauses",
      "ar": "الْجُمَلُ الْمَوْصُولَةُ",
      "overview": "Relative clauses describe nouns and correspond to who, which, that or whom. Definite antecedents take relative pronouns.",
      "rules": [
        "الَّذِي is masculine singular, الَّتِي feminine singular, الَّذِينَ masculine human plural, اللَّاتِي/اللَّوَاتِي feminine plural. Dual relative forms change by case.",
        "Non-human plurals commonly use التي. An indefinite antecedent generally takes a descriptive clause without الذي/التي.",
        "If the antecedent is an object or governed by a preposition, an overt resumptive pronoun is often used inside the clause."
      ],
      "mistake": "الْكِتَابُ الَّذِي قَرَأْتُهُ means “the book that I read”; ـهُ refers back to the book.",
      "examples": [
        [
          "الرَّجُلُ الَّذِي يَعْمَلُ هُنَا",
          "ar-rajulu alladhī yaʿmalu hunā",
          "The man who works here.",
          "Masculine subject relative."
        ],
        [
          "اللُّغَةُ الَّتِي أَدْرُسُهَا",
          "al-lughatu allatī adrusuhā",
          "The language I study.",
          "Feminine object relative."
        ],
        [
          "كِتَابٌ قَرَأْتُهُ",
          "kitābun qaraʾtuhu",
          "A book I read.",
          "Indefinite antecedent, no relative pronoun."
        ]
      ],
      "quiz": [
        [
          "Choose “the cars that I saw”.",
          "السَّيَّارَاتُ الَّتِي رَأَيْتُهَا",
          "السَّيَّارَاتُ الَّذِينَ رَأَيْتُهُمْ",
          "السَّيَّارَاتُ الَّذِي رَأَيْتُهُ",
          "Non-human plural takes feminine singular agreement."
        ],
        [
          "Choose “the teacher (female) who works here”.",
          "الْمُعَلِّمَةُ الَّتِي تَعْمَلُ هُنَا",
          "الْمُعَلِّمَةُ الَّذِي يَعْمَلُ هُنَا",
          "مُعَلِّمَةٌ الَّتِي تَعْمَلُ هُنَا",
          "Definite feminine antecedent takes التي."
        ]
      ],
      "context": {
        "lesson": "arabic-language",
        "section": "Learning Arabic",
        "ar": "مَا الْمَصَادِرُ الَّتِي تَسْتَخْدِمُهَا؟",
        "en": "What resources are you using?",
        "note": "التي refers to non-human plural المصادر, with ها resuming it."
      },
      "reference": {
        "head": [
          "Antecedent",
          "Definite relative pronoun"
        ],
        "rows": [
          [
            "Masculine singular",
            "الَّذِي"
          ],
          [
            "Feminine singular / non-human plural",
            "الَّتِي"
          ],
          [
            "Masculine dual nominative / oblique",
            "اللَّذَانِ / اللَّذَيْنِ"
          ],
          [
            "Feminine dual nominative / oblique",
            "اللَّتَانِ / اللَّتَيْنِ"
          ],
          [
            "Masculine human plural",
            "الَّذِينَ"
          ],
          [
            "Feminine human plural",
            "اللَّاتِي / اللَّوَاتِي / اللَّائِي"
          ]
        ]
      }
    },
    {
      "id": 39,
      "title": "Indirect questions",
      "ar": "الِاسْتِفْهَامُ غَيْرُ الْمُبَاشِرِ",
      "overview": "Embed a question within another statement or question using words such as أين, ماذا and كيف.",
      "rules": [
        "After verbs such as أعرف, أسأل or أتساءل, the embedded question generally retains its question word.",
        "For alternatives or uncertainty, common patterns include لَا أَدْرِي هَلْ… or أَتَسَاءَلُ إِنْ كَانَ…",
        "Unlike English, Arabic need not make a special word-order change inside the embedded question."
      ],
      "mistake": "Do not use a relative pronoun where a question word is needed: “I know where” = أَعْرِفُ أَيْنَ…",
      "examples": [
        [
          "أَعْرِفُ أَيْنَ الْفُنْدُقُ.",
          "aʿrifu ayna al-funduqu",
          "I know where the hotel is.",
          "Embedded where-clause."
        ],
        [
          "هَلْ تَعْرِفُ مَتَى يَصِلُ الْقِطَارُ؟",
          "hal taʿrifu matā yaṣilu al-qiṭāru?",
          "Do you know when the train arrives?",
          "Whole sentence yes/no question."
        ],
        [
          "لَا أَدْرِي هَلْ سَيَأْتِي.",
          "lā adrī hal sayaʾtī",
          "I don't know whether he will come.",
          "Embedded yes/no question."
        ]
      ],
      "quiz": [
        [
          "Choose “I know how he works.”",
          "أَعْرِفُ كَيْفَ يَعْمَلُ.",
          "أَعْرِفُ الَّذِي يَعْمَلُ.",
          "أَعْرِفُ لِمَاذَا يَعْمَلُ.",
          "كيف embeds a how question."
        ],
        [
          "Choose “I don't know when the meeting is”.",
          "لَا أَعْرِفُ مَتَى الِاجْتِمَاعُ.",
          "لَا أَعْرِفُ أَيْنَ الِاجْتِمَاعُ.",
          "لَا أَعْرِفُ مَنْ الِاجْتِمَاعُ.",
          "متى asks time."
        ]
      ],
      "context": {
        "lesson": "technology",
        "section": "Files, email and printing",
        "ar": "لَا، وَلَا أَعْرِفُ كَيْفَ أَرْبِطُ الْجِهَازَيْنِ.",
        "en": "No, and I do not know how to connect the two devices.",
        "note": "كيف أربط is an embedded how-question."
      }
    },
    {
      "id": 40,
      "title": "Complement clauses with أنْ and أنَّ",
      "ar": "أَنْ وَأَنَّ",
      "overview": "Two similar particles introduce different kinds of complements. أَنْ commonly introduces an imperfect action; أَنَّ introduces a nominal clause expressing that something is the case.",
      "rules": [
        "أَنْ + imperfect subjunctive often follows want, ability, need or purpose: أُرِيدُ أَنْ أَذْهَبَ.",
        "أَنَّ governs an accusative subject (or attached pronoun) and a normally nominative predicate: أَعْرِفُ أَنَّ الْبَابَ مَفْتُوحٌ.",
        "The nominal predicate after أنَّ may itself be a verbal sentence. In actual speech/writing learn the complement preference of each governing verb."
      ],
      "mistake": "أُرِيدُ أَنْ أَذْهَبَ, not أُرِيدُ أَنَّ أَذْهَبُ.",
      "examples": [
        [
          "أُرِيدُ أَنْ أَسْأَلَ.",
          "urīdu an asʾala",
          "I want to ask.",
          "Verbal complement."
        ],
        [
          "أَعْرِفُ أَنَّ الْفُنْدُقَ قَرِيبٌ.",
          "aʿrifu anna al-funduqa qarībun",
          "I know that the hotel is nearby.",
          "Nominal complement."
        ],
        [
          "أَظُنُّ أَنَّهُ سَيَأْتِي.",
          "aẓunnu annahu sayaʾtī",
          "I think that he will come.",
          "Attached subject."
        ]
      ],
      "quiz": [
        [
          "Choose “I want to study”.",
          "أُرِيدُ أَنْ أَدْرُسَ.",
          "أُرِيدُ أَنَّ أَدْرُسُ.",
          "أُرِيدُ أَنْ أَدْرُسُ.",
          "أنْ governs subjunctive."
        ],
        [
          "Choose “I believe that the book is useful”.",
          "أَعْتَقِدُ أَنَّ الْكِتَابَ مُفِيدٌ.",
          "أَعْتَقِدُ أَنْ الْكِتَابُ مُفِيدٌ.",
          "أَعْتَقِدُ أَنَّ الْكِتَابُ مُفِيدًا.",
          "أنَّ takes accusative subject, nominative predicate."
        ]
      ],
      "context": {
        "lesson": "customs",
        "section": "Purpose of travel",
        "ar": "أُرِيدُ أَنْ أَزُورَ الْمُتَاحِفَ.",
        "en": "I want to visit the museums.",
        "note": "أريد أن أزورَ introduces a verbal complement."
      }
    },
    {
      "id": 41,
      "title": "The subjunctive mood",
      "ar": "الْمُضَارِعُ الْمَنْصُوبُ",
      "overview": "The subjunctive changes the ending of an imperfect verb after certain particles, often in complements, purpose or future negation.",
      "rules": [
        "Common triggers are أَنْ, لَنْ, كَيْ and the purpose لِـ (with an implied أن).",
        "For ordinary singular imperfect verbs, indicative final ـُ changes to ـَ. The five verbs drop ن: تَذْهَبِينَ → تَذْهَبِي.",
        "Final-weak verbs vary: يَدْعُو → لَنْ يَدْعُوَ, يَرْمِي → لَنْ يَرْمِيَ, يَسْعَى has implicit fatḥa. Feminine plural ـنَ stays."
      ],
      "mistake": "Do not leave indicative ن after أنْ: أَنْ تَكْتُبِي, not أَنْ تَكْتُبِينَ.",
      "examples": [
        [
          "أُرِيدُ أَنْ أَكْتُبَ.",
          "urīdu an aktuba",
          "I want to write.",
          "Final fatḥa."
        ],
        [
          "لَنْ يَذْهَبُوا.",
          "lan yadhhabū",
          "They will not go.",
          "Dropped ن."
        ],
        [
          "جِئْتُ لِأَتَعَلَّمَ.",
          "jiʾtu li-ataʿallama",
          "I came to learn.",
          "Purpose."
        ]
      ],
      "quiz": [
        [
          "Choose the subjunctive after لن.",
          "لَنْ يَكْتُبَ.",
          "لَنْ يَكْتُبُ.",
          "لَنْ يَكْتُبْ.",
          "Regular subjunctive takes fatḥa."
        ],
        [
          "Choose “You (female) want to travel”.",
          "تُرِيدِينَ أَنْ تُسَافِرِي.",
          "تُرِيدِينَ أَنْ تُسَافِرِينَ.",
          "تُرِيدِي أَنْ تُسَافِرِينَ.",
          "The second verb loses ن in the subjunctive."
        ]
      ],
      "context": {
        "lesson": "ambitions",
        "section": "Supplemental 1",
        "ar": "أَتَمَنَّى أَنْ أَكْتُبَ كِتَابًا فِي الْمُسْتَقْبَلِ.",
        "en": "I hope to write a book in the future.",
        "note": "أتمنى أن أكتبَ shows subjunctive after أنْ."
      },
      "reference": {
        "head": [
          "Subject",
          "Indicative",
          "After أنْ"
        ],
        "rows": [
          [
            "I",
            "أَكْتُبُ",
            "أَنْ أَكْتُبَ"
          ],
          [
            "You f.",
            "تَكْتُبِينَ",
            "أَنْ تَكْتُبِي"
          ],
          [
            "They two",
            "يَكْتُبَانِ",
            "أَنْ يَكْتُبَا"
          ],
          [
            "They m.",
            "يَكْتُبُونَ",
            "أَنْ يَكْتُبُوا"
          ],
          [
            "They f.",
            "يَكْتُبْنَ",
            "أَنْ يَكْتُبْنَ"
          ]
        ]
      }
    },
    {
      "id": 42,
      "title": "The jussive mood",
      "ar": "الْمُضَارِعُ الْمَجْزُومُ",
      "overview": "The jussive is an imperfect mood triggered by past negation, prohibition, certain commands and conditional particles.",
      "rules": [
        "لَمْ and لَمَّا negate a past action with the jussive; لا الناهية expresses prohibition and لام الأمر expresses a command/wish.",
        "Strong singular verbs generally take sukūn; the five verbs lose their final ن.",
        "Final-weak verbs normally drop the weak letter: يَرْمِي → لَمْ يَرْمِ; hollow verbs may shorten: يَقُولُ → لَمْ يَقُلْ."
      ],
      "mistake": "Do not use the perfect after لم. Say لَمْ أَذْهَبْ.",
      "examples": [
        [
          "لَمْ أَكْتُبْ.",
          "lam aktub",
          "I did not write.",
          "Final sukūn."
        ],
        [
          "لَا تَذْهَبُوا.",
          "lā tadhhabū",
          "Do not go (plural).",
          "Drop ن."
        ],
        [
          "لَمْ يَقُلْ شَيْئًا.",
          "lam yaqul shayʾan",
          "He did not say anything.",
          "Hollow stem shortens."
        ]
      ],
      "quiz": [
        [
          "Choose “he did not travel”.",
          "لَمْ يُسَافِرْ.",
          "لَمْ يُسَافِرُ.",
          "لَمْ سَافَرَ.",
          "لم requires imperfect jussive."
        ],
        [
          "Choose the jussive of يَرْمِي after لم.",
          "لَمْ يَرْمِ.",
          "لَمْ يَرْمِي.",
          "لَمْ يَرْمِيَ.",
          "Final weak ي is deleted."
        ]
      ],
      "context": {
        "lesson": "classroom-school",
        "section": "Understanding instructions",
        "ar": "لَمْ أَفْهَمْ مَعْنَى هَذِهِ الْكَلِمَةِ.",
        "en": "I did not understand the meaning of this word.",
        "note": "لم أفهمْ negates a previous action with jussive."
      },
      "reference": {
        "head": [
          "Subject",
          "Indicative",
          "After لم"
        ],
        "rows": [
          [
            "I",
            "أَكْتُبُ",
            "لَمْ أَكْتُبْ"
          ],
          [
            "You f.",
            "تَكْتُبِينَ",
            "لَمْ تَكْتُبِي"
          ],
          [
            "They two",
            "يَكْتُبَانِ",
            "لَمْ يَكْتُبَا"
          ],
          [
            "They m.",
            "يَكْتُبُونَ",
            "لَمْ يَكْتُبُوا"
          ],
          [
            "They f.",
            "يَكْتُبْنَ",
            "لَمْ يَكْتُبْنَ"
          ]
        ]
      }
    },
    {
      "id": 43,
      "title": "Purpose, cause and consequence",
      "ar": "السَّبَبُ وَالْغَايَةُ وَالنَّتِيجَةُ",
      "overview": "Complex sentences explain why something occurred, what its goal is, or its result.",
      "rules": [
        "لِأَنَّ introduces a cause and follows the rules of أنَّ; بِسَبَبِ + genitive noun conveys “because of”.",
        "لِـ + maṣdar or لِـ/كَيْ + subjunctive expresses purpose. لِكَيْ is another common purpose connector.",
        "لِذَلِكَ, لِهَذَا or فَـ can express a result. حَتَّى may express a goal or endpoint and often governs subjunctive in future-purpose contexts."
      ],
      "mistake": "Distinguish “because I studied” (لِأَنَّنِي دَرَسْتُ) from “in order to study” (لِأَدْرُسَ).",
      "examples": [
        [
          "لَمْ أَخْرُجْ لِأَنَّنِي مَرِيضٌ.",
          "lam akhruj li-annanī marīḍun",
          "I did not go out because I am ill.",
          "Cause."
        ],
        [
          "ذَهَبْتُ إِلَى الْمَكْتَبَةِ لِأَدْرُسَ.",
          "dhahabtu ilā al-maktabati li-adrusa",
          "I went to the library to study.",
          "Purpose, subjunctive."
        ],
        [
          "تَعِبْتُ، لِذَلِكَ جَلَسْتُ.",
          "taʿibtu lidhālika jalastu",
          "I got tired, so I sat down.",
          "Result."
        ]
      ],
      "quiz": [
        [
          "Choose “I came in order to work.”",
          "جِئْتُ لِأَعْمَلَ.",
          "جِئْتُ لِأَنَّنِي عَمِلْتُ.",
          "جِئْتُ لِذَلِكَ عَمِلْتُ.",
          "Purpose lām expresses the goal."
        ],
        [
          "Choose “because of the rain”.",
          "بِسَبَبِ الْمَطَرِ",
          "لِكَيْ الْمَطَرُ",
          "لِذَلِكَ الْمَطَرُ",
          "بسبب is a noun-based cause expression."
        ]
      ],
      "context": {
        "lesson": "feelings-opinions-decisions",
        "section": "Apology and understanding",
        "ar": "أَنَا آسِفٌ لِأَنَّنِي تَأَخَّرْتُ.",
        "en": "I'm sorry I was late.",
        "note": "لأنني introduces a reason."
      }
    },
    {
      "id": 44,
      "title": "Conditional sentences",
      "ar": "جُمَلُ الشَّرْطِ",
      "overview": "A conditional sentence relates a condition to a consequence. Its particle helps communicate whether the condition is open, expected or hypothetical.",
      "rules": [
        "إِذَا commonly introduces an expected or real future condition, often with a perfect verb having future meaning.",
        "إِنْ introduces a potential condition; imperfect verbs in the condition and direct result are normally jussive. فَـ introduces results that cannot directly serve as jussive clauses, e.g. a nominal clause or command.",
        "لَوْ often introduces a hypothetical/counterfactual condition; the result frequently begins with لَـ. Context determines tense and reality."
      ],
      "mistake": "Do not mechanically use سوف in every future-looking condition. إذا وصلتَ can mean “when/if you arrive.”",
      "examples": [
        [
          "إِذَا وَصَلْتَ، اتَّصِلْ بِي.",
          "idhā waṣalta, ittaṣil bī",
          "When you arrive, call me.",
          "Expected condition."
        ],
        [
          "إِنْ تَدْرُسْ تَنْجَحْ.",
          "in tadrus tanjaḥ",
          "If you study, you will succeed.",
          "Jussive in both clauses."
        ],
        [
          "لَوْ كَانَ عِنْدِي وَقْتٌ لَسَافَرْتُ.",
          "law kāna ʿindī waqtun lasāfartu",
          "If I had time, I would travel.",
          "Hypothetical."
        ]
      ],
      "quiz": [
        [
          "Choose the correct potential condition.",
          "إِنْ تَدْرُسْ تَنْجَحْ.",
          "إِنْ تَدْرُسُ تَنْجَحُ.",
          "إِنَّ تَدْرُسْ تَنْجَحْ.",
          "Conditional إنْ normally governs jussive."
        ],
        [
          "Choose the particle for “if I had known (but I did not)”.",
          "لَوْ",
          "إِذَا",
          "هَلْ",
          "لو commonly expresses counterfactual conditions."
        ]
      ],
      "context": {
        "lesson": "clothing-shopping",
        "section": "Supplemental 2 — Clothing and appearance",
        "ar": "لَوْ كَانَ لَدَيَّ مَالٌ أَكْثَرُ لَاشْتَرَيْتُ ثَوْبًا مِنَ الدِّيبَاجِ.",
        "en": "If I had more money, I would buy a garment made of brocade.",
        "note": "لو introduces a hypothetical condition and لَـ marks the result."
      }
    },
    {
      "id": 45,
      "title": "Kāna and its sisters",
      "ar": "كَانَ وَأَخَوَاتُهَا",
      "overview": "Kāna and related verbs add time, change or continuation to nominal sentences while governing case.",
      "rules": [
        "The subject (اسم كان) remains nominative; an ordinary noun/adjective predicate (خبر كان) becomes accusative.",
        "كَانَ expresses past being, صَارَ becoming, أَصْبَحَ becoming/being in the morning, ظَلَّ remaining, and مَا زَالَ continuing.",
        "A verbal or prepositional predicate keeps its own internal grammar; its syntactic position is accusative."
      ],
      "mistake": "الْفُنْدُقُ قَرِيبٌ → كَانَ الْفُنْدُقُ قَرِيبًا. Do not make the subject accusative.",
      "examples": [
        [
          "كَانَ الْفُنْدُقُ قَرِيبًا.",
          "kāna al-funduqu qarīban",
          "The hotel was nearby.",
          "Nominative subject, accusative predicate."
        ],
        [
          "أَصْبَحَ الطَّقْسُ بَارِدًا.",
          "aṣbaḥa aṭ-ṭaqsu bāridan",
          "The weather became cold.",
          "Change of state."
        ],
        [
          "مَا زِلْتُ أَعْمَلُ.",
          "mā ziltu aʿmalu",
          "I am still working.",
          "Continuing state."
        ]
      ],
      "quiz": [
        [
          "Choose “The house was big”.",
          "كَانَ الْبَيْتُ كَبِيرًا.",
          "كَانَ الْبَيْتَ كَبِيرٌ.",
          "كَانَ الْبَيْتُ كَبِيرٌ.",
          "كان leaves subject nominative and makes adjective predicate accusative."
        ],
        [
          "Choose “She became tired”.",
          "أَصْبَحَتْ مُتْعَبَةً.",
          "أَصْبَحَتْ مُتْعَبَةٌ.",
          "أَصْبَحَ مُتْعَبَةً.",
          "Feminine verb agreement and accusative predicate."
        ]
      ],
      "context": {
        "lesson": "pharmacy",
        "section": "Discussing treatment with the pharmacist",
        "ar": "كَانَتْ أُخْتِي مَرِيضَةً، وَلِهَذَا جِئْتُ إِلَى الصَّيْدَلِيَّةِ.",
        "en": "My sister was ill, and for this reason I came to the pharmacy.",
        "note": "كانت أختي مريضةً takes an accusative adjective predicate."
      },
      "reference": {
        "head": [
          "Verb",
          "Typical meaning"
        ],
        "rows": [
          [
            "كَانَ",
            "Was"
          ],
          [
            "أَصْبَحَ",
            "Became / was in the morning"
          ],
          [
            "أَمْسَى",
            "Became / was in the evening"
          ],
          [
            "صَارَ",
            "Became"
          ],
          [
            "ظَلَّ",
            "Remained"
          ],
          [
            "مَا زَالَ",
            "Still is"
          ],
          [
            "لَيْسَ",
            "Is not"
          ]
        ]
      }
    },
    {
      "id": 46,
      "title": "Inna and its sisters",
      "ar": "إِنَّ وَأَخَوَاتُهَا",
      "overview": "Inna-like particles alter the case of the subject of a nominal clause and add emphasis, possibility, wish or contrast.",
      "rules": [
        "إِنَّ and أَنَّ make the subject accusative while an ordinary noun/adjective predicate remains nominative.",
        "لَعَلَّ means perhaps/hopefully, لَيْتَ expresses a wish, كَأَنَّ as if, لَكِنَّ but. Attached pronouns can be their subjects.",
        "إنَّ commonly begins an independent statement; أنَّ commonly introduces a subordinate complement. A prepositional predicate retains its internal case."
      ],
      "mistake": "إِنَّ الطَّالِبَ مُجْتَهِدٌ, not إِنَّ الطَّالِبُ مُجْتَهِدًا: this is the reverse of كان.",
      "examples": [
        [
          "إِنَّ الْفُنْدُقَ قَرِيبٌ.",
          "inna al-funduqa qarībun",
          "Indeed, the hotel is near.",
          "Emphatic clause."
        ],
        [
          "لَعَلَّ الْقِطَارَ قَرِيبٌ.",
          "laʿalla al-qiṭāra qarībun",
          "Perhaps the train is near.",
          "Possibility."
        ],
        [
          "لَيْتَنِي مَعَكُمْ.",
          "laytanī maʿakum",
          "I wish I were with you.",
          "Wish; attached subject."
        ]
      ],
      "quiz": [
        [
          "Choose the correctly inflected sentence.",
          "إِنَّ الطَّالِبَ ذَكِيٌّ.",
          "إِنَّ الطَّالِبُ ذَكِيًّا.",
          "إِنَّ الطَّالِبَ ذَكِيًّا.",
          "Subject accusative, predicate nominative."
        ],
        [
          "Choose the particle meaning “perhaps”.",
          "لَعَلَّ",
          "لَيْتَ",
          "كَأَنَّ",
          "لعل expresses hope or possibility."
        ]
      ],
      "context": {
        "lesson": "family-relationships",
        "section": "Family photographs",
        "ar": "إِنَّهَا خَالَتِي، أُخْتُ أُمِّي.",
        "en": "She is my maternal aunt, my mother's sister.",
        "note": "إنها uses a pronoun as the particle's subject."
      },
      "reference": {
        "head": [
          "Particle",
          "Typical meaning"
        ],
        "rows": [
          [
            "إِنَّ",
            "Indeed / emphasis"
          ],
          [
            "أَنَّ",
            "That"
          ],
          [
            "لَكِنَّ",
            "But"
          ],
          [
            "كَأَنَّ",
            "As if"
          ],
          [
            "لَيْتَ",
            "If only / wish"
          ],
          [
            "لَعَلَّ",
            "Perhaps / hopefully"
          ]
        ]
      }
    },
    {
      "id": 47,
      "title": "Kāda and its sisters",
      "ar": "كَادَ وَأَخَوَاتُهَا",
      "overview": "These verbs express imminence, hope or the beginning of an action. Their predicates are typically imperfect verbal clauses.",
      "rules": [
        "كَادَ expresses almost; أَوْشَكَ indicates imminence; عَسَى conveys hope/likelihood.",
        "بَدَأَ, أَخَذَ and شَرَعَ can express beginning an action. The predicate after verbs of beginning normally lacks أنْ.",
        "كَادَ usually takes bare imperfect; أَوْشَكَ and عَسَى commonly take أنْ + subjunctive. Unlike ordinary kāna adjective predicates, these predicate clauses have their own verb morphology."
      ],
      "mistake": "لَا أَكَادُ أَفْهَمُ often means “I can hardly understand,” not “I almost understand.”",
      "examples": [
        [
          "كَادَ الْقِطَارُ يَصِلُ.",
          "kāda al-qiṭāru yaṣilu",
          "The train almost arrived.",
          "Near occurrence."
        ],
        [
          "أَوْشَكَ أَنْ يَرْحَلَ.",
          "awshaka an yarḥala",
          "He was about to leave.",
          "Imminence."
        ],
        [
          "بَدَأَ الطِّفْلُ يَبْكِي.",
          "badaʾa aṭ-ṭiflu yabkī",
          "The child began crying.",
          "Beginning."
        ]
      ],
      "quiz": [
        [
          "Which familiar expression means “I can hardly understand”?",
          "لَا أَكَادُ أَفْهَمُ.",
          "أَفْهَمُ جَيِّدًا.",
          "أُرِيدُ أَنْ أَفْهَمَ.",
          "لا أكاد أفهم is the natural expression for hardly understanding."
        ],
        [
          "Choose the common inceptive construction.",
          "بَدَأَ يَكْتُبُ.",
          "بَدَأَ أَنْ يَكْتُبَ.",
          "بَدَأَ يَكْتُبَ.",
          "The verbal predicate after بدأ in this construction is bare indicative."
        ]
      ],
      "context": {
        "lesson": "arabic-language",
        "section": "Explaining languages spoken",
        "ar": "آسِف، لَا أَكَادُ أَفْهَمُ. هَلْ يُمْكِنُكَ أَنْ تَتَحَدَّثَ بِشَكْلٍ أَبْطَأَ، لَوْ سَمَحْتَ؟",
        "en": "Sorry, I can barely understand. Can you please speak more slowly?",
        "note": "لا أكاد أفهم means I can barely understand."
      }
    },
    {
      "id": 48,
      "title": "Ongoing and habitual past actions",
      "ar": "الِاسْتِمْرَارُ وَالتَّكْرَارُ فِي الْمَاضِي",
      "overview": "The combination of a past auxiliary and an imperfect action distinguishes ongoing or repeated past situations from a simple completed event.",
      "rules": [
        "كَانَ + imperfect often means was doing or used to do; time expressions distinguish the interpretations.",
        "A simple perfect commonly narrates a completed event; قَدْ + perfect can stress completion.",
        "كَانَ قَدْ + perfect often conveys an event completed before another past reference point (had done)."
      ],
      "mistake": "كُنْتُ أَدْرُسُ can mean I was studying or I used to study; context supplies the nuance.",
      "examples": [
        [
          "كُنْتُ أَدْرُسُ الْعَرَبِيَّةَ كُلَّ يَوْمٍ.",
          "kuntu adrusu al-ʿarabiyyata kulla yawmin",
          "I used to study Arabic every day.",
          "Habitual past."
        ],
        [
          "كُنْتُ أَعْمَلُ عِنْدَمَا اتَّصَلْتَ.",
          "kuntu aʿmalu ʿindamā ittaṣalta",
          "I was working when you called.",
          "Ongoing background."
        ],
        [
          "كُنْتُ قَدْ وَصَلْتُ.",
          "kuntu qad waṣaltu",
          "I had arrived.",
          "Prior completion."
        ]
      ],
      "quiz": [
        [
          "Choose “I used to travel”.",
          "كُنْتُ أُسَافِرُ.",
          "سَأُسَافِرُ.",
          "لَنْ أُسَافِرَ.",
          "كان + imperfect expresses past habit."
        ],
        [
          "Choose “I had written the report”.",
          "كُنْتُ قَدْ كَتَبْتُ التَّقْرِيرَ.",
          "كُنْتُ أَكْتُبُ التَّقْرِيرَ.",
          "سَأَكْتُبُ التَّقْرِيرَ.",
          "كان قد + perfect marks anterior completion."
        ]
      ],
      "context": {
        "lesson": "describing-people",
        "section": "Senses and impressions",
        "ar": "هَلْ رَأَيْتَ الرَّجُلَ الَّذِي كَانَ يَتَحَدَّثُ مَعِي؟",
        "en": "Did you see the man who was talking with me?",
        "note": "كان يتحدث expresses an ongoing past action."
      }
    },
    {
      "id": 49,
      "title": "The circumstantial accusative",
      "ar": "الْحَالُ",
      "overview": "A ḥāl describes the temporary state or situation accompanying an action, answering “in what state?”",
      "rules": [
        "A simple ḥāl is typically an indefinite accusative adjective/participle agreeing with its referent.",
        "The referent (صاحب الحال) is usually definite and can be subject or object.",
        "A circumstantial clause may be introduced by وَ (wāw al-ḥāl), commonly with a pronoun linking it to the referent.",
        "A ḥāl differs from a permanent descriptive adjective attached to a noun."
      ],
      "mistake": "رَجَعَ الطَّالِبُ مُتْعَبًا describes the student's state on returning, not a definite adjective describing which student.",
      "examples": [
        [
          "رَجَعَ الطَّالِبُ مُتْعَبًا.",
          "rajaʿa aṭ-ṭālibu mutʿaban",
          "The student returned tired.",
          "Accusative participle."
        ],
        [
          "دَخَلَتْ ضَاحِكَةً.",
          "dakhalat ḍāḥikatan",
          "She entered laughing.",
          "Feminine ḥāl."
        ],
        [
          "خَرَجْتُ وَأَنَا سَعِيدٌ.",
          "kharajtu wa-anā saʿīdun",
          "I went out feeling happy.",
          "Circumstantial nominal clause."
        ]
      ],
      "quiz": [
        [
          "Choose “The man arrived smiling”.",
          "وَصَلَ الرَّجُلُ مُبْتَسِمًا.",
          "وَصَلَ الرَّجُلُ مُبْتَسِمٌ.",
          "وَصَلَ الرَّجُلَ مُبْتَسِمًا.",
          "The ḥāl is accusative and the subject nominative."
        ],
        [
          "Choose a feminine circumstantial phrase.",
          "رَجَعَتْ مُتْعَبَةً.",
          "رَجَعَتْ مُتْعَبًا.",
          "رَجَعَتْ مُتْعَبَةٌ.",
          "It agrees with the feminine referent and is accusative."
        ]
      ],
      "context": {
        "lesson": "police-lost-property",
        "section": "Lost passport",
        "ar": "لَا أَجِدُ جَوَازَ سَفَرِي، وَأَنَا مُتَوَتِّرٌ جِدًّا.",
        "en": "I can't find my passport, and I am very nervous.",
        "note": "وَأَنَا مُتَوَتِّرٌ describes the speaker's accompanying state."
      }
    },
    {
      "id": 50,
      "title": "The accusative of specification",
      "ar": "التَّمْيِيزُ",
      "overview": "Tamyīz clarifies an ambiguous quantity, comparison or relationship, specifying the respect in which a statement holds.",
      "rules": [
        "It is often an indefinite accusative singular noun after numbers 11–99, measurements or an elative.",
        "Other quantity constructions can use genitive iḍāfa or مِنْ rather than accusative, especially numbers 3–10 and hundreds.",
        "After a comparison it specifies the quality or measure, e.g. أَكْثَرُ خِبْرَةً (more experienced)."
      ],
      "mistake": "Distinguish خِبْرَةً in أَكْثَرُ خِبْرَةً from an adjective that agrees with a noun.",
      "examples": [
        [
          "عِشْرُونَ كِتَابًا",
          "ʿishrūna kitāban",
          "Twenty books.",
          "Numerical specification."
        ],
        [
          "هُوَ أَكْثَرُ خِبْرَةً مِنِّي.",
          "huwa aktharu khibratan minnī",
          "He is more experienced than I am.",
          "Comparative specification."
        ],
        [
          "امْتَلَأَ الْكُوبُ مَاءً.",
          "imtalaʾa al-kūbu māʾan",
          "The cup filled with water.",
          "Clarifies what filled it."
        ]
      ],
      "quiz": [
        [
          "Choose the normal specification for twenty dollars.",
          "عِشْرُونَ دُولَارًا",
          "عِشْرُونَ دُولَارٌ",
          "عِشْرُونَ دُولَارَاتٍ",
          "11–99 use singular accusative counted noun."
        ],
        [
          "Choose “more comfortable”.",
          "أَكْثَرُ رَاحَةً",
          "أَكْثَرُ رَاحَةٌ",
          "أَكْثَرُ رَاحَاتٍ",
          "The comparative tamyīz is accusative."
        ]
      ],
      "context": {
        "lesson": "exchange",
        "section": "Amount and exchange rate",
        "ar": "أُرِيدُ أَنْ أُبَدِّلَ عِشْرِينَ دُولَارًا.",
        "en": "I would like to exchange twenty dollars.",
        "note": "دولارًا is the tamyīz following عشرين."
      }
    },
    {
      "id": 51,
      "title": "The absolute object",
      "ar": "الْمَفْعُولُ الْمُطْلَقُ",
      "overview": "An absolute object is a verbal noun related to the governing verb. It reinforces an action or describes its type or number.",
      "rules": [
        "Use a related maṣdar in the accusative to emphasize the event: شَكَرْتُهُ شُكْرًا.",
        "Add an adjective to specify the manner/type; a dual or number can express repetitions.",
        "The absolute object is different from a direct object and is not necessarily translated literally into English."
      ],
      "mistake": "قَرَأْتُ الْكِتَابَ قِرَاءَةً مُتَأَنِّيَةً: الكتاب is the direct object, قراءة is the absolute object.",
      "examples": [
        [
          "شَكَرْتُهُ شُكْرًا جَزِيلًا.",
          "shakartuhu shukran jazīlan",
          "I thanked him very much.",
          "Emphasis and type."
        ],
        [
          "فَهِمْتُ الدَّرْسَ فَهْمًا جَيِّدًا.",
          "fahimtu ad-darsa fahman jayyidan",
          "I understood the lesson well.",
          "Manner/type."
        ],
        [
          "طَرَقْتُ الْبَابَ طَرْقَتَيْنِ.",
          "ṭaraqtu al-bāba ṭarqatayni",
          "I knocked on the door twice.",
          "Number of occurrences."
        ]
      ],
      "quiz": [
        [
          "Identify the absolute object in فَهِمْتُ الدَّرْسَ فَهْمًا جَيِّدًا.",
          "فَهْمًا",
          "الدَّرْسَ",
          "فَهِمْتُ",
          "فهمًا is a related accusative maṣdar."
        ],
        [
          "Choose the correct emphatic maṣdar ending.",
          "شَكَرْتُهُ شُكْرًا.",
          "شَكَرْتُهُ شُكْرٌ.",
          "شَكَرْتُهُ شُكْرٍ.",
          "The absolute object is accusative."
        ]
      ],
      "context": {
        "lesson": "taxi-rideshare",
        "section": "Finding a taxi",
        "ar": "شُكْرًا جَزِيلًا!",
        "en": "Thank you very much!",
        "note": "شكرًا is a shortened formula using an accusative maṣdar (understood verb أشكرك)."
      }
    },
    {
      "id": 52,
      "title": "Exception constructions",
      "ar": "الِاسْتِثْنَاءُ",
      "overview": "Exception phrases exclude an item from a group or restrict a statement to one item, commonly using إِلَّا, غَيْر or سِوَى.",
      "rules": [
        "In a complete affirmative exception with إلّا, the excluded noun is normally accusative.",
        "In a complete negative exception, accusative or agreement with the antecedent as a substitute can be possible. In an incomplete negative exception, the word after إلا takes its ordinary sentence role.",
        "غَيْر and سِوَى are noun-like and take a genitive complement; غير itself takes the appropriate case. سوى has implicit endings."
      ],
      "mistake": "Do not always force accusative after إلا: مَا حَضَرَ إِلَّا طَالِبٌ means only one student attended.",
      "examples": [
        [
          "حَضَرَ الطُّلَّابُ إِلَّا طَالِبًا.",
          "ḥaḍara aṭ-ṭullābu illā ṭāliban",
          "The students attended except one student.",
          "Complete affirmative."
        ],
        [
          "مَا حَضَرَ إِلَّا طَالِبٌ.",
          "mā ḥaḍara illā ṭālibun",
          "Only one student attended.",
          "Subject after incomplete negative exception."
        ],
        [
          "قَرَأْتُ كُلَّ الْكُتُبِ غَيْرَ كِتَابٍ.",
          "qaraʾtu kulla al-kutubi ghayra kitābin",
          "I read all the books except one.",
          "غير + genitive."
        ]
      ],
      "quiz": [
        [
          "Choose the correct affirmative exception.",
          "حَضَرَ الْجَمِيعُ إِلَّا طَالِبًا.",
          "حَضَرَ الْجَمِيعُ إِلَّا طَالِبٌ.",
          "حَضَرَ الْجَمِيعُ إِلَّا طَالِبٍ.",
          "Complete affirmative exception takes accusative."
        ],
        [
          "Choose “only the teacher arrived”.",
          "مَا وَصَلَ إِلَّا الْمُدَرِّسُ.",
          "مَا وَصَلَ إِلَّا الْمُدَرِّسَ.",
          "مَا وَصَلَ إِلَّا الْمُدَرِّسِ.",
          "The teacher is the nominative subject."
        ]
      ],
      "context": {
        "lesson": "taxi-rideshare",
        "section": "Arriving at the hotel",
        "ar": "لِلْأَسَفِ، لَا أَقْبَلُ إِلَّا النَّقْدَ.",
        "en": "Unfortunately, I only accept cash.",
        "note": "النقدَ is the direct object in a restricted negative exception."
      }
    },
    {
      "id": 53,
      "title": "Comprehensive iʿrāb",
      "ar": "الإِعْرَابُ",
      "overview": "Iʿrāb is the analysis of grammatical function and its visible or implied marking. Learn to identify the governing element before selecting an ending.",
      "rules": [
        "Nouns have nominative, accusative and genitive; imperfect verbs have indicative, subjunctive and jussive. Built forms (مبني) may have fixed endings but occupy syntactic positions.",
        "Identify the clause type, governing particle/verb, subject/object or complement, then identify the inflection class.",
        "Regular singular nouns use short vowels; duals, sound plurals, diptotes, and weak verbs have special markers. Some endings are implied instead of pronounced."
      ],
      "mistake": "A vowel alone does not identify a word's function. ـَ may mark an accusative noun, a subjunctive verb or a fixed perfect form.",
      "examples": [
        [
          "قَرَأَ الطَّالِبُ كِتَابَ الْمُدَرِّسِ.",
          "qaraʾa aṭ-ṭālibu kitāba al-mudarrisi",
          "The student read the teacher's book.",
          "Student nominative; book accusative; teacher genitive."
        ],
        [
          "إِنَّ الطَّالِبَ مُجْتَهِدٌ.",
          "inna aṭ-ṭāliba mujtahidun",
          "Indeed, the student is diligent.",
          "Subject of إنَّ accusative; predicate nominative."
        ],
        [
          "لَمْ يَكْتُبِ الطَّالِبُ.",
          "lam yaktubi aṭ-ṭālibu",
          "The student did not write.",
          "Jussive; connecting kasra before the article."
        ]
      ],
      "quiz": [
        [
          "What governs the genitive in كِتَابُ الطَّالِبِ?",
          "The iḍāfa",
          "An attached object pronoun",
          "The subjunctive",
          "The second noun of an iḍāfa is genitive."
        ],
        [
          "What is the noun position of الْمُدَرِّسَ in إِنَّ الْمُدَرِّسَ حَاضِرٌ?",
          "Accusative subject of إنَّ",
          "Nominative predicate",
          "Genitive noun",
          "إنَّ governs an accusative subject."
        ]
      ],
      "context": {
        "lesson": "customs",
        "section": "Accommodation and transportation",
        "ar": "سَأَنْزِلُ فِي فُنْدُقٍ فِي وَسَطِ الْمَدِينَةِ.",
        "en": "I will stay in a hotel downtown.",
        "note": "فندقٍ is genitive after في; وسطِ is genitive after في; المدينةِ is genitive by iḍāfa."
      },
      "reference": {
        "head": [
          "Category",
          "Nom. / indicative",
          "Acc. / subjunctive",
          "Gen. / jussive"
        ],
        "rows": [
          [
            "Regular noun",
            "كِتَابٌ",
            "كِتَابًا",
            "كِتَابٍ"
          ],
          [
            "Dual noun",
            "كِتَابَانِ",
            "كِتَابَيْنِ",
            "كِتَابَيْنِ"
          ],
          [
            "Sound masculine plural",
            "مُعَلِّمُونَ",
            "مُعَلِّمِينَ",
            "مُعَلِّمِينَ"
          ],
          [
            "Sound feminine plural",
            "مُعَلِّمَاتٌ",
            "مُعَلِّمَاتٍ",
            "مُعَلِّمَاتٍ"
          ],
          [
            "Diptote (indefinite)",
            "مَسَاجِدُ",
            "مَسَاجِدَ",
            "مَسَاجِدَ"
          ],
          [
            "Strong imperfect",
            "يَكْتُبُ",
            "يَكْتُبَ",
            "يَكْتُبْ"
          ],
          [
            "Five verbs (example)",
            "يَكْتُبُونَ",
            "يَكْتُبُوا",
            "يَكْتُبُوا"
          ]
        ]
      }
    },
    {
      "id": 54,
      "title": "Diptotes",
      "ar": "الْمَمْنُوعُ مِنَ الصَّرْفِ",
      "overview": "Diptotes are nouns/adjectives that normally do not take tanwīn and use fatḥa for genitive when they lack the definite article and are not in construct.",
      "rules": [
        "Common categories include certain proper names, patterns like مَفَاعِل and مَفَاعِيل, and some adjectives such as أَحْمَر and أَكْبَر.",
        "An unmodified diptote typically has ـُ nominative and ـَ accusative/genitive without tanwīn.",
        "With الـ or as the first noun in iḍāfa, ordinary genitive kasra returns. Proper names do not all follow the same declension."
      ],
      "mistake": "Do not use tanwīn or genitive kasra on an ordinary indefinite diptote: فِي مَسَاجِدَ, but فِي الْمَسَاجِدِ.",
      "examples": [
        [
          "مَسَاجِدُ كَبِيرَةٌ",
          "masājidu kabīratun",
          "Large mosques.",
          "No tanwīn on مسجد's broken plural."
        ],
        [
          "فِي مَسَاجِدَ كَثِيرَةٍ",
          "fī masājida kathīratin",
          "In many mosques.",
          "Diptote genitive fatḥa."
        ],
        [
          "فِي الْمَسَاجِدِ",
          "fī al-masājidi",
          "In the mosques.",
          "Definite article restores kasra."
        ]
      ],
      "quiz": [
        [
          "Choose the ordinary unmodified genitive of مساجد.",
          "فِي مَسَاجِدَ",
          "فِي مَسَاجِدٍ",
          "فِي مَسَاجِدُ",
          "This diptote has genitive fatḥa, no tanwīn."
        ],
        [
          "Choose the definite genitive.",
          "فِي الْمَسَاجِدِ",
          "فِي الْمَسَاجِدَ",
          "فِي الْمَسَاجِدُ",
          "With الـ, genitive kasra returns."
        ]
      ],
      "context": {
        "lesson": "airport-flying",
        "section": "Booking a flight",
        "ar": "أُرِيدُ حَجْزَ رِحْلَةٍ جَوِّيَّةٍ إِلَى عَمَّانَ.",
        "en": "I would like to book a flight to Amman.",
        "note": "عمّانَ is a diptote proper name after إلى."
      }
    },
    {
      "id": 55,
      "title": "The five nouns",
      "ar": "الْأَسْمَاءُ الْخَمْسَةُ",
      "overview": "Five special nouns normally take long-vowel case markers when singular and in construct with something other than the first-person ـي.",
      "rules": [
        "The traditional five are أَب, أَخ, حَم (in-law), فُو (mouth, without م), and ذُو (possessor of). Some grammarians add a sixth, هَن."
      ],
      "mistake": "When the conditions apply: و marks nominative, ا accusative, ي genitive. For example أَبُوكَ، أَبَاكَ، أَبِيكَ.~Outside those conditions, ordinary or other relevant declension applies: أَبٌ, أَبًا, أَبٍ; أَبِي has an implied case ending.",
      "examples": [
        [
          "أَبُوكَ فِي الْبَيْتِ.",
          "abūka fī al-bayti",
          "Your father is at home.",
          "Nominative و."
        ],
        [
          "رَأَيْتُ أَبَاكَ.",
          "raʾaytu abāka",
          "I saw your father.",
          "Accusative ا."
        ],
        [
          "تَحَدَّثْتُ إِلَى أَبِيكَ.",
          "taḥaddathtu ilā abīka",
          "I spoke to your father.",
          "Genitive ي."
        ]
      ],
      "quiz": [
        [
          "Choose “your brother arrived”.",
          "وَصَلَ أَخُوكَ.",
          "وَصَلَ أَخَاكَ.",
          "وَصَلَ أَخِيكَ.",
          "The subject is nominative with و."
        ],
        [
          "Choose “with your father” after مع.",
          "مَعَ أَبِيكَ",
          "مَعَ أَبَاكَ",
          "مَعَ أَبُوكَ",
          "The construct complement is genitive with ي."
        ]
      ],
      "context": {
        "lesson": "describing-people",
        "section": "Height and build",
        "ar": "كَيْفَ يَبْدُو أَخُوكَ؟",
        "en": "What does your brother look like?",
        "note": "أخوك is nominative with wāw in construct."
      },
      "reference": {
        "head": [
          "Noun + construct ending",
          "Nominative",
          "Accusative",
          "Genitive"
        ],
        "rows": [
          [
            "Father",
            "أَبُوكَ",
            "أَبَاكَ",
            "أَبِيكَ"
          ],
          [
            "Brother",
            "أَخُوكَ",
            "أَخَاكَ",
            "أَخِيكَ"
          ],
          [
            "In-law",
            "حَمُوكَ",
            "حَمَاكَ",
            "حَمِيكَ"
          ],
          [
            "Mouth",
            "فُوكَ",
            "فَاكَ",
            "فِيكَ"
          ],
          [
            "Possessor of",
            "ذُو مَالٍ",
            "ذَا مَالٍ",
            "ذِي مَالٍ"
          ]
        ]
      }
    },
    {
      "id": 56,
      "title": "The five verbs",
      "ar": "الْأَفْعَالُ الْخَمْسَةُ",
      "overview": "The five verbs are five indicative imperfect patterns ending in ن when attached to dual alif, plural wāw or feminine second-person yāʾ.",
      "rules": [
        "Patterns: يَفْعَلَانِ، تَفْعَلَانِ، يَفْعَلُونَ، تَفْعَلُونَ، تَفْعَلِينَ.",
        "Indicative retains ن; subjunctive and jussive delete ن. The remaining vowel/letter indicates person and number.",
        "After plural wāw, a silent separating alif is written when no suffix follows, e.g. لَنْ يَكْتُبُوا. Feminine plural ـنَ is a different inflection and stays."
      ],
      "mistake": "Never confuse يَكْتُبْنَ (feminine plural) with يَكْتُبُونَ; its ن is not the removable indicative marker.",
      "examples": [
        [
          "يَكْتُبُونَ التَّقْرِيرَ.",
          "yaktubūna at-taqrīra",
          "They write the report.",
          "Indicative retains ن."
        ],
        [
          "لَنْ يَكْتُبُوا التَّقْرِيرَ.",
          "lan yaktubū at-taqrīra",
          "They will not write the report.",
          "Subjunctive drops ن."
        ],
        [
          "لَمْ تَكْتُبِي الرِّسَالَةَ.",
          "lam taktubī ar-risālata",
          "You (female) did not write the letter.",
          "Jussive drops ن."
        ]
      ],
      "quiz": [
        [
          "Choose the subjunctive of يَكْتُبَانِ.",
          "لَنْ يَكْتُبَا.",
          "لَنْ يَكْتُبَانِ.",
          "لَنْ يَكْتُبُوا.",
          "Dual loses final ن."
        ],
        [
          "Choose the correctly inflected prohibition to a group of men.",
          "لَا تَكْتُبُوا.",
          "لَا تَكْتُبُونَ.",
          "لَا تَكْتُبَانِ.",
          "Prohibitive لا requires jussive and removes ن."
        ]
      ],
      "context": {
        "lesson": "holidays-celebrations",
        "section": "Holiday traditions",
        "ar": "مَاذَا تَفْعَلُونَ فِي الْعِيدِ؟",
        "en": "What do you do on Eid?",
        "note": "تفعلونَ is one of the five indicative verb patterns."
      },
      "reference": {
        "head": [
          "Pattern",
          "Indicative",
          "Subjunctive",
          "Jussive"
        ],
        "rows": [
          [
            "3rd m. dual",
            "يَكْتُبَانِ",
            "يَكْتُبَا",
            "يَكْتُبَا"
          ],
          [
            "2nd dual / 3rd f. dual",
            "تَكْتُبَانِ",
            "تَكْتُبَا",
            "تَكْتُبَا"
          ],
          [
            "3rd m. plural",
            "يَكْتُبُونَ",
            "يَكْتُبُوا",
            "يَكْتُبُوا"
          ],
          [
            "2nd m. plural",
            "تَكْتُبُونَ",
            "تَكْتُبُوا",
            "تَكْتُبُوا"
          ],
          [
            "2nd f. singular",
            "تَكْتُبِينَ",
            "تَكْتُبِي",
            "تَكْتُبِي"
          ]
        ]
      }
    }
  ]
};
