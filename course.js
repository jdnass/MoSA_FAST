const line=(speaker,ar,en)=>({speaker,ar,en});
const sub=(title,arabic,lines)=>({title,arabic,lines});
const S=(ar,tr,en)=>({ar,tr,en,source:"MoSA FAST supplementary"});
const V=(id,ar,en,tr,source)=>({id,ar,en,tr,source});
const M=(ar,en)=>line("other",ar,en), J=(ar,en)=>line("james",ar,en);
window.MOSA_LESSONS=[
{
 id:"arabic-language",title:"Arabic Language",arabic:"اللُّغَةُ الْعَرَبِيَّةُ",other:"Man",role:"Man",partnerVoice:"male",
 sections:[
 sub("Explaining languages spoken","اللُّغَاتُ الَّتِي أَتَحَدَّثُهَا",[
 M("هَلْ تَتَحَدَّثُ الْعَرَبِيَّةَ؟","Do you speak Arabic?"),
 J("آسِف، أَعْرِفُ الْقَلِيلَ مِنَ الْعَرَبِيَّةِ الْفُصْحَى فَقَطْ. لَا أَتَحَدَّثُ أَيَّ لَهْجَةٍ عَامِّيَّةٍ عَلَى الْإِطْلَاقِ.","Sorry, I only know a little formal Arabic. I don’t speak a colloquial dialect at all."),
 M("هَلْ تَفْهَمُ مَا أَقُولُ؟","Do you understand what I am saying?"),
 J("آسِف، لَا أَكَادُ أَفْهَمُ. هَلْ يُمْكِنُكَ أَنْ تَتَحَدَّثَ بِشَكْلٍ أَبْطَأَ، لَوْ سَمَحْتَ؟","Sorry, I can barely understand. Can you please speak more slowly?"),
 M("هَلْ يَفْهَمُنِي؟","Does he understand me?"),
 J("أَخِي يَعْرِفُ بَعْضًا مِنَ اللَّهْجَةِ الْمِصْرِيَّةِ، لَكِنَّهُ لَا يَعْرِفُ اللَّهْجَةَ الشَّامِيَّةَ.","My brother knows some of the Egyptian dialect, but not the Levantine dialect."),
 M("مَا اللُّغَاتُ الْأُخْرَى الَّتِي تَتَحَدَّثُهَا؟","What other languages do you speak?"),
 J("أَتَحَدَّثُ الْإِنْجِلِيزِيَّةَ، وَأَفْهَمُ الْقَلِيلَ مِنَ الْإِسْبَانِيَّةِ.","I speak English, and I understand some Spanish."),
 M("آسِف، لَا أَتَحَدَّثُ أَيًّا مِنْ تِلْكَ اللُّغَاتِ.","Sorry, I do not speak any of those languages."),
 J("لَا مُشْكِلَةَ! سَأَسْتَخْدِمُ تَطْبِيقَ التَّرْجَمَةِ عَلَى هَاتِفِي الْمَحْمُولِ. لَحْظَةً، لَوْ سَمَحْتَ.","No problem! I will use the translator on my cellphone. One moment, please.")
 ]),
 sub("Asking for help","طَلَبُ الْمُسَاعَدَةِ",[
 J("لَوْ سَمَحْتَ يَا سَيِّدِي، هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي؟","Excuse me, sir, can you please help me?"),
 M("طَبْعًا. كَيْفَ يُمْكِنُنِي أَنْ أُسَاعِدَكَ؟","Of course. How can I help you?"),
 J("لَا أَسْتَطِيعُ أَنْ أَقْرَأَ أَوْ أَكْتُبَ بِالْعَرَبِيَّةِ جَيِّدًا. هَلْ يُمْكِنُكَ أَنْ تَقُولَ لِي مَا مَعْنَى هَذِهِ الْكَلِمَةِ؟","I cannot read or write Arabic well. Can you please tell me what this word means?"),
 M("مَعْنَى الْكَلِمَةِ هُوَ «خَطَر».","The meaning of the word is “danger.”"),
 J("شُكْرًا! «خَطَر»… هَلْ أَنْطِقُهَا جَيِّدًا؟","Thanks! “Danger” — is my pronunciation okay?"),
 M("لَا بَأْسَ.","It is not so bad."),
 J("هَلْ يُمْكِنُكَ أَنْ تَنْطِقَهَا لِي، لَوْ سَمَحْتَ؟","Can you please pronounce it for me?"),
 M("طَبْعًا، سَأُكَرِّرُهَا. خَطَر.","Sure, I will repeat it. Danger.")
 ]),
 sub("Learning Arabic","تَعَلُّمُ الْعَرَبِيَّةِ",[
 M("كَيْفَ تَتَعَلَّمُ الْعَرَبِيَّةَ؟","How are you learning Arabic?"),
 J("أَتَعَلَّمُ وَحْدِي.","I am learning on my own."),
 M("مَا الْمَصَادِرُ الَّتِي تَسْتَخْدِمُهَا؟","What resources are you using?"),
 J("أَقْرَأُ كُتُبًا جَامِعِيَّةً فِي الْغَالِبِ، لَكِنَّنِي أُمَارِسُ اللُّغَةَ مَعَ مُدَرِّسٍ أَحْيَانًا.","I am mostly reading college books, although I practice with a teacher sometimes."),
 M("مِنْ أَيْنَ مُدَرِّسُكَ؟","Where is your teacher from?"),
 J("مُدَرِّسِي لُبْنَانِيٌّ. هُوَ مُتَرْجِمٌ يَعْمَلُ مَعَ الْأُمَمِ الْمُتَّحِدَةِ.","My teacher is Lebanese. He is a translator who works with the United Nations."),
 M("كَيْفَ تُمَارِسُ الْعَرَبِيَّةَ؟","How do you practice Arabic?"),
 J("أُذَاكِرُ دُرُوسِي كُلَّ يَوْمٍ تَقْرِيبًا. أَحْفَظُ الْمُفْرَدَاتِ، وَأُشَاهِدُ مُسَلْسَلَاتٍ بِالْعَرَبِيَّةِ.","I review lessons almost every day. I memorize vocabulary words. I watch TV series in Arabic."),
 M("هَلْ تَسْتَطِيعُ أَنْ تَقْرَأَ بِالْعَرَبِيَّةِ؟","Can you read in Arabic?"),
 J("نَعَمْ، أَسْتَطِيعُ أَنْ أَقْرَأَ بِبُطْءٍ، مِثْلَ طِفْلٍ. أَعْرِفُ كُلَّ الْحُرُوفِ.","Yes, I can read slowly, like a child. I know all the letters."),
 M("هَلْ تَسْتَطِيعُ أَنْ تَكْتُبَ بِالْعَرَبِيَّةِ؟","Can you write in Arabic?"),
 J("أَسْتَطِيعُ أَنْ أَكْتُبَ كَثِيرًا مِنَ الْكَلِمَاتِ الَّتِي أَعْرِفُهَا. أَتَهَجَّاهَا بِشَكْلٍ خَاطِئٍ أَحْيَانًا.","I can write many of the words that I know. I spell them incorrectly sometimes.")
 ]),
 sub("Family origin","أَصْلُ الْعَائِلَةِ",[
 M("لِمَاذَا تَهْتَمُّ بِالْعَرَبِيَّةِ؟","Why are you interested in Arabic?"),
 J("أَنَا أَمْرِيكِيٌّ، لَكِنَّنِي مِنْ أَصْلٍ فِلَسْطِينِيٍّ. كَانَ جَدِّي مُهَاجِرًا فِلَسْطِينِيًّا.","I am American, but I am of Palestinian descent. My grandfather was a Palestinian immigrant."),
 M("مِنْ أَيْنَ فِي فِلَسْطِينَ؟","Where was he from in Palestine?"),
 J("سَكَنَ جَدِّي قَرِيبًا مِنْ مَدِينَةِ عَكَّا. وَفِيمَا بَعْدُ، دَرَسَ فِي الْجَامِعَةِ الْأَمْرِيكِيَّةِ فِي بَيْرُوتَ.","My grandfather lived near the city of Akka. Later, he studied at the American University of Beirut."),
 M("مَتَى هَاجَرَ إِلَى الْوِلَايَاتِ الْمُتَّحِدَةِ؟ إِلَى أَيِّ وِلَايَةٍ؟","When did he immigrate to the United States? Which state?"),
 J("فِي الْحَقِيقَةِ، لَا أَدْرِي.","I don’t know, actually.")
 ])
 ],
 core:[
 V("mango-c4-9","الْعَرَبِيَّة","Arabic","al-ʿarabiyya","Mango MSA · Ch. 4"),
 V("c1-2","الفُصْحَى","formal, written Arabic","al-fuṣḥā","Al-Kitaab Part 1 · Ch. 1"),
 V("mango-c4-10","أَتَحَدَّثُ","I speak","ataḥaddathu","Mango MSA · Ch. 4"),
 V("ak-c10-16","أَفْهَمُ","I understand","afhamu","Al-Kitaab Part 1 · Ch. 10"),
 V("madina-book2-12-barely","لَا أَكَادُ أَفْهَمُ","I can barely understand","lā akādu afhamu","Madina Book 2"),
 V("mango-c6-24","بِشَكْل أَبْطَأ","more slowly","bi-shakl abṭaʾ","Mango MSA · Ch. 6"),
 V("c4-20","أَقْرَأُ","I read","aqraʾu","Al-Kitaab Part 1 · Ch. 4"),
 V("c4-22","أَكْتُبُ","I write","aktubu","Al-Kitaab Part 1 · Ch. 4"),
 V("mango-c6-22","أَنْطِقُ","I pronounce","anṭiqu","Mango MSA · Ch. 6"),
 V("mango-c6-14","أُكَرِّرُ","I repeat","ukarriru","Mango MSA · Ch. 6"),
 V("remaining-a2-danger","خَطَر","danger","khaṭar","Remaining A2"),
 V("mango-c6-1","أَتَعَلَّمُ","I learn","ataʿallamu","Mango MSA · Ch. 6"),
 V("mango-c5-38","مُدَرِّس","teacher","mudarris","Mango MSA · Ch. 5"),
 V("remaining-a1-practise","أُمَارِسُ","I practise","umārisu","Remaining A1"),
 V("mango-c6-31","أَتَهَجَّى","I spell","atahajjā","Mango MSA · Ch. 6"),
 V("ak2-c2-29","مُهَاجِر","Immigrant","muhājir","Al-Kitaab Part 2 · Ch. 2"),
 V("mango-c4-5","وِلاية","state","wilāya","Mango MSA · Ch. 4"),
 S("لَهْجَة","lahja","Dialect"),
 S("عَامِّيَّة","ʿāmmiyya","Colloquial (feminine)"),
 S("شَامِيَّة","shāmiyya","Levantine (feminine)"),
 S("الْإِسْبَانِيَّة","al-isbāniyya","Spanish"),
 S("جَامِعِيّ","jāmiʿiyy","University-level"),
 S("لُبْنَانِيّ","lubnāniyy","Lebanese"),
 S("مُفْرَدَات","mufradāt","Vocabulary words"),
 S("أَمْرِيكِيّ","amrīkiyy","American"),
 S("فِلَسْطِينِيّ","filasṭīniyy","Palestinian"),
 S("فِلَسْطِين","filasṭīn","Palestine"),
 S("عَكَّا","ʿakkā","Akka (Acre)")
 ],
 supplemental:[
 V("c1-14","مِصْرِيّ","Egyptian","miṣrī","Al-Kitaab Part 1 · Ch. 1"),
 V("mango-c4-18","الْإِنْجِلِيزِيَّة","English","al-injilīziyya","Mango MSA · Ch. 4"),
 V("remaining-a2-any","عَلَى الْإِطْلَاق","any (at all, in questions or negatives)","ʿalā l-iṭlāq","Remaining A2"),
 V("mango-c5-49","هاتِف مَحْمُول","cell phone","hātif maḥmūl","Mango MSA · Ch. 5"),
 V("remaining-a2-app","تَطْبِيق","app","taṭbīq","Remaining A2"),
 V("madina-book2-199","لَحْظَة","moment","laḥẓa","Madina Book 2 · p. 10"),
 V("remaining-a2-sense","مَعْنًى","meaning; sense","maʿnan","Remaining A2"),
 V("remaining-a2-alone","وَحْدِي","alone (by myself)","waḥdī","Remaining A2"),
 V("remaining-a2-source","مَصْدَر","source","maṣdar","Remaining A2"),
 V("remaining-a2-mostly","فِي الْغَالِب","mostly","fī l-ghālib","Remaining A2"),
 V("c2-6","مُتَرْجِم","translator","mutarjim","Al-Kitaab Part 1 · Ch. 2"),
 V("c1-18","الأُمَم المُتَّحِدَة","United Nations","al-umam al-muttaḥida","Al-Kitaab Part 1 · Ch. 1"),
 V("ak-c8-8","أُذاكِرُ","I review lessons","udhākiru","Al-Kitaab Part 1 · Ch. 8"),
 V("c4-15","أَحْفَظُ","I memorize","aḥfaẓu","Al-Kitaab Part 1 · Ch. 4"),
 V("ak2-c4-9","مُسَلْسَل","TV series or serial","musalsal","Al-Kitaab Part 2 · Ch. 4"),
 V("mango-c6-32","حَرْف","letter (of the alphabet)","ḥarf","Mango MSA · Ch. 6"),
 V("ak2-c2-28","أُهَاجِرُ","I emigrate","uhājiru","Al-Kitaab Part 2 · Ch. 2"),
 V("mango-c5-12","بَيْرُوت","Beirut","Bayrūt","Mango MSA · Ch. 5")
 ]
},
{
 id:"customs",title:"At customs",arabic:"عِنْدَ الْجَمَارِكِ",other:"Man",role:"Customs officer",partnerVoice:"male",
 core:window.MOSA_CORE[0],
 sections:[
 sub("Personal information","الْمَعْلُومَاتُ الشَّخْصِيَّةُ",[
 M("صَبَاحُ الْخَيْرِ. هَلْ يُمْكِنُنِي أَنْ أَرَى جَوَازَ سَفَرِكَ؟","Good morning. May I see your passport?"),
 J("صَبَاحُ الْخَيْرِ. هَذَا جَوَازُ سَفَرِي.","Good morning. Here is my passport."),
 M("مَا جِنْسِيَّتُكَ؟","What is your nationality?"),
 J("أَنَا مِنَ الْوِلَايَاتِ الْمُتَّحِدَةِ الْأَمْرِيكِيَّةِ.","I am from the United States of America."),
 M("أَيْنَ تَسْكُنُ؟","Where do you live?"),
 J("أَسْكُنُ فِي أَمْرِيكَا.","I live in America."),
 M("هَلْ تُسَافِرُ وَحْدَكَ؟","Are you traveling alone?"),
 J("نَعَمْ، أُسَافِرُ وَحْدِي.","Yes, I am traveling alone.")
 ]),
 sub("Purpose of travel","الْهَدَفُ مِنَ السَّفَرِ",[
 M("لِمَاذَا أَنْتَ هُنَا؟","Why are you here?"),J("أَنَا هُنَا لِلسِّيَاحَةِ.","I am here for tourism."),
 M("هَلْ سَبَقَ أَنْ زُرْتَ الْأُرْدُنَّ؟","Have you ever visited Jordan before?"),J("لَا، هَذِهِ أَوَّلُ مَرَّةٍ.","No, this is my first time."),
 M("كَمْ أُسْبُوعًا سَتَقْضِي هُنَا؟","How many weeks will you spend here?"),J("سَأَقْضِي هُنَا أُسْبُوعَيْنِ.","I will spend two weeks here."),
 M("مَاذَا تُرِيدُ أَنْ تَزُورَ؟","What do you want to visit?"),J("أُرِيدُ أَنْ أَزُورَ الْمُتَاحِفَ.","I want to visit the museums.")
 ]),
 sub("Accommodation and transportation","الْإِقَامَةُ وَالْمُوَاصَلَاتُ",[
 M("أَيْنَ سَتَنْزِلُ؟","Where will you stay?"),J("سَأَنْزِلُ فِي فُنْدُقٍ فِي وَسَطِ الْمَدِينَةِ.","I will stay in a hotel downtown."),
 M("هَلْ مَعَكَ عُنْوَانُ الْفُنْدُقِ؟","Do you have the hotel's address with you?"),J("نَعَمْ، الْعُنْوَانُ هُنَا.","Yes, the address is here."),
 M("هَلْ عِنْدَكَ تَذْكِرَةُ ذَهَابٍ وَإِيَابٍ؟","Do you have a round-trip ticket?"),J("نَعَمْ، سَأَعُودُ إِلَى أَمْرِيكَا بَعْدَ أُسْبُوعَيْنِ.","Yes, I will return to America in two weeks.")
 ]),
 sub("Finances and employment","الْمَالُ وَالْعَمَلُ",[
 M("مَا عَمَلُكَ؟","What do you do for work?"),J("أَعْمَلُ فِي شَرِكَةٍ.","I work at a company."),
 M("مَاذَا تَفْعَلُ الشَّرِكَةُ؟","What does the company do?"),J("نَشْتَرِي الْبُنُوكَ.","We buy banks."),
 M("هَلْ تَنْوِي أَنْ تَعْمَلَ هُنَا؟","Do you intend to work here?"),J("لَا، أَنَا هُنَا لِلسِّيَاحَةِ فَقَطْ.","No, I am here only for tourism."),
 M("كَمْ مَعَكَ مِنَ الْمَالِ؟","How much money do you have with you?"),J("مَعِي خَمْسُمِئَةِ دُولَارٍ نَقْدًا.","I have 500 dollars in cash.")
 ]),
 sub("Luggage and customs","الْحَقَائِبُ وَالْجَمَارِكُ",[
 M("كَمْ حَقِيبَةً مَعَكَ؟","How many bags do you have with you?"),J("مَعِي حَقِيبَتَانِ.","I have two bags with me."),
 M("هَلْ هَذِهِ الْحَقَائِبُ لَكَ؟","Do these bags belong to you?"),J("نَعَمْ، كُلُّهَا لِي.","Yes, they are all mine."),
 M("مَاذَا فِي حَقَائِبِكَ؟","What is in your bags?"),J("مَلَابِسُ وَكُتُبٌ وَأَشْيَاءُ شَخْصِيَّةٌ.","Clothes, books, and personal belongings."),
 M("هَلْ مَعَكَ طَعَامٌ أَوْ هَدَايَا؟","Are you carrying food or gifts?"),J("لَا، لَيْسَ مَعِي طَعَامٌ أَوْ هَدَايَا.","No, I do not have any food or gifts with me."),
 M("هَلْ يُمْكِنُنِي أَنْ أَفْتَحَ حَقَائِبَكَ؟","May I open your bags?"),J("نَعَمْ، طَبْعًا.","Yes, of course.")
 ]),
 sub("Conclusion","الْخِتَامُ",[
 M("كُلُّ شَيْءٍ جَيِّدٌ. أَهْلًا وَسَهْلًا بِكَ فِي الْأُرْدُنِّ.","Everything is fine. Welcome to Jordan."),
 J("شُكْرًا!","Thank you!"),
 M("أَتَمَنَّى لَكَ رِحْلَةً سَعِيدَةً.","I wish you a pleasant trip."),
 J("مَعَ السَّلَامَةِ.","Goodbye.")
 ])
 ],
 supplemental:[
 S("صَبَاح النُّور","ṣabāḥ an-nūr","Good morning (reply)"),
 S("تَفَضَّلْ","tafaḍḍal","Here you go; please go ahead (M)"),
 S("شُكْرًا جَزِيلًا","shukran jazīlan","Thank you very much"),
 S("بِالطَّبْع","biṭ-ṭabʿ","Of course"),
 S("عَلَى مَا يُرَام","ʿalā mā yurām","In order; all right"),
 S("زِيَارَة","ziyāra","Visit"),
 S("أَبْقَى","abqā","I stay; I remain"),
 S("أُقِيمُ","uqīmu","I reside; I stay"),
 S("حَجْز","ḥajz","Reservation"),
 S("أَحْجِزُ","aḥjizu","I reserve; I book"),
 S("تَذْكِرَة عَوْدَة","tadhkirat ʿawda","Return ticket"),
 S("تَأْشِيرَة","taʾshīra","Visa"),
 S("مُسَافِر","musāfir","Traveler"),
 S("مُسْتَثْمِر","mustathmir","Investor"),
 S("اِسْتِثْمَار","istithmār","Investment"),
 S("بِطَاقَة ائْتِمَان","biṭāqat iʾtimān","Credit card"),
 S("لَدَيَّ","ladayya","I have"),
 S("لَدَيْكَ","ladayka","You have (M)"),
 S("جَمَارِك","jamārik","Customs"),
 S("مُوَظَّف الْجَمَارِك","muwaẓẓaf al-jamārik","Customs officer"),
 S("أَمْتِعَة","amtiʿa","Luggage"),
 S("تَصْرِيح","taṣrīḥ","Declaration"),
 S("أُصَرِّحُ","uṣarriḥu","I declare"),
 S("تَفْتِيش","taftīsh","Inspection; search"),
 S("أُفَتِّشُ","ufattishu","I inspect; I search"),
 S("رُؤْيَة","ruʾya","Seeing; sight"),
 S("يُوجَدُ","yūjadu","There is; exists")
 ]
},
{
 id:"exchange",title:"At the currency exchange",arabic:"عِنْدَ مَكْتَبِ الصِّرَافَةِ",other:"Woman",role:"Currency exchange clerk",partnerVoice:"female",
 core:window.MOSA_CORE[1],
 note:"The exchange rate and fees in this dialogue are fictional practice examples.",
 sections:[
 sub("Currency and purpose","الْمَالُ وَالْهَدَفُ",[
 M("مَرْحَبًا. كَيْفَ يُمْكِنُنِي أَنْ أُسَاعِدَكَ؟","Hello. How can I help you?"),
 J("أُرِيدُ أَنْ أُبَدِّلَ بَعْضَ الْمَالِ.","I would like to exchange some money."),
 M("هَلْ مَعَكَ دُولَارَاتٌ؟","Do you have dollars with you?"),
 J("نَعَمْ، مَعِي دُولَارَاتٌ.","Yes, I have dollars with me."),
 M("هَلْ تُرِيدُ جُنَيْهَاتٍ مِصْرِيَّةً؟","Would you like Egyptian pounds?"),
 J("نَعَمْ، مِنْ فَضْلِكِ.","Yes, please.")
 ]),
 sub("Amount and exchange rate","الْمَبْلَغُ وَالسِّعْرُ",[
 M("كَمْ دُولَارًا تُرِيدُ أَنْ تُبَدِّلَ؟","How many dollars would you like to exchange?"),
 J("أُرِيدُ أَنْ أُبَدِّلَ عِشْرِينَ دُولَارًا.","I would like to exchange twenty dollars."),
 M("حَسَنًا.","All right."),
 J("مَا سِعْرُ الدُّولَارِ الْيَوْمَ؟","What is the price of the dollar today?"),
 M("الدُّولَارُ بِخَمْسِينَ جُنَيْهًا.","One dollar is fifty pounds."),
 J("مُمْتَازٌ.","Excellent."),
 M("هَلْ تُوَافِقُ عَلَى هَذَا السِّعْرِ؟","Do you agree to this rate?"),
 J("نَعَمْ، أُوَافِقُ.","Yes, I agree.")
 ]),
 sub("Personal information and documents","الْمَعْلُومَاتُ الشَّخْصِيَّةُ وَالْوَثَائِقُ",[
 M("هَلْ يُمْكِنُنِي أَنْ أَرَى جَوَازَ سَفَرِكَ؟","May I see your passport?"),
 J("نَعَمْ، هَذَا جَوَازُ سَفَرِي.","Yes, here is my passport."),
 M("مَا جِنْسِيَّتُكَ؟","What is your nationality?"),
 J("أَنَا مِنْ أَمْرِيكَا.","I am from America."),
 M("هَلْ يُمْكِنُكَ أَنْ تُوَقِّعَ هُنَا؟","Could you sign here?"),
 J("نَعَمْ، طَبْعًا.","Yes, of course.")
 ]),
 sub("Payment and fees","الدَّفْعُ وَالتَّكْلِفَةُ",[
 M("هَلْ مَعَكَ نَقْدٌ أَمْ بِطَاقَةُ ائْتِمَانٍ؟","Do you have cash or a credit card?"),
 J("مَعِي نَقْدٌ.","I have cash."),
 M("التَّكْلِفَةُ خَمْسُونَ جُنَيْهًا.","The fee is fifty pounds."),
 J("كَمْ سَتُعْطِينَنِي؟","How much will you give me?"),
 M("سَأُعْطِيكَ تِسْعَمِئَةٍ وَخَمْسِينَ جُنَيْهًا.","I will give you 950 pounds."),
 J("حَسَنًا، لَا مُشْكِلَةَ.","Okay, no problem.")
 ]),
 sub("Banknotes and counting money","الْأَوْرَاقُ النَّقْدِيَّةُ وَعَدُّ الْمَالِ",[
 M("هَلْ تُرِيدُ أَوْرَاقًا قِيمَةُ كُلِّ وَرَقَةٍ خَمْسُونَ جُنَيْهًا؟","Would you like notes worth fifty pounds each?"),
 J("نَعَمْ، رَجَاءً.","Yes, please."),
 M("اِنْتَظِرْ لَحْظَةً، لَوْ سَمَحْتَ.","Wait a moment, please."),
 J("حَسَنًا.","Okay."),
 M("هَذَا مَالُكَ. هَلْ يُمْكِنُكَ أَنْ تَعُدَّ الْمَالَ؟","Here is your money. Could you count the money?"),
 J("نَعَمْ، الْمَبْلَغُ صَحِيحٌ.","Yes, the amount is correct.")
 ]),
 sub("Receipt and conclusion","الْإِيصَالُ وَالْخِتَامُ",[
 M("هَلْ تُرِيدُ إِيصَالًا؟","Would you like a receipt?"),
 J("نَعَمْ، رَجَاءً.","Yes, please."),
 M("هَذَا إِيصَالُكَ. هَلْ عِنْدَكَ أَيُّ سُؤَالٍ آخَرَ؟","Here is your receipt. Do you have any other questions?"),
 J("لَا، شُكْرًا.","No, thank you."),
 M("نَهَارُكَ سَعِيدٌ.","Have a nice day."),
 J("مَعَ السَّلَامَةِ.","Goodbye.")
 ])
 ],
 supplemental:[
 S("مَكْتَب صِرَافَة","maktab ṣirāfa","Currency exchange office"),
 S("صَرَّاف","ṣarrāf","Money changer"),
 S("عُمْلَة","ʿumla","Currency"),
 S("عُمْلَات","ʿumlāt","Currencies"),
 S("صَرْف الْعُمْلَات","ṣarf al-ʿumlāt","Currency exchange"),
 S("سِعْر الصَّرْف","siʿr aṣ-ṣarf","Exchange rate"),
 S("دِينَار","dīnār","Dinar"),
 S("يُورُو","yūrū","Euro"),
 S("عُمُولَة","ʿumūla","Commission"),
 S("رَسْم","rasm","Fee"),
 S("رُسُوم","rusūm","Fees"),
 S("مُعَامَلَة","muʿāmala","Transaction"),
 S("الْمَجْمُوع","al-majmūʿ","Total"),
 S("أَدْفَعُ الْمَال","adfaʿu al-māl","I pay money"),
 S("أَصْرِفُ الْعُمْلَة","aṣrifu al-ʿumla","I exchange currency"),
 S("وَرَقَة نَقْدِيَّة","waraqa naqdiyya","Banknote"),
 S("عُمْلَة مَعْدِنِيَّة","ʿumla maʿdiniyya","Coin"),
 S("فِئَة","fiʾa","Denomination"),
 S("إِيصَال","īṣāl","Receipt"),
 {...S("بِطَاقَة ائْتِمَان","biṭāqat iʾtimān","Credit card"),source:"Supplementary · Introduced in Customs"}
 ]
},
{
 id:"taxi-rideshare",title:"Taxi & Rideshare",arabic:"سَيَّارَاتُ الْأُجْرَةِ وَتَطْبِيقَاتُ النَّقْلِ",other:"Man",role:"Driver",partnerVoice:"male",
 note:"Fares, distances, and journey times in these dialogues are fictional practice examples.",
 sections:[
 {...sub("Finding a taxi","الْبَحْثُ عَنْ سَيَّارَةِ أُجْرَةٍ",[
  J("لَوْ سَمَحْتَ، أَيْنَ مَوْقِفُ سَيَّارَاتِ الْأُجْرَةِ؟","Excuse me, where is the taxi stand?"),
  M("خَارِجَ الْمَطَارِ، بِالْقُرْبِ مِنَ الْمَدْخَلِ الرَّئِيسِيِّ.","Outside the airport, near the main entrance."),
  J("هَلْ هُنَاكَ سَيَّارَاتُ أُجْرَةٍ مُتَاحَةٌ الْآنَ؟","Are there any taxis available now?"),
  M("نَعَمْ، هُنَاكَ عِدَّةُ سَيَّارَاتٍ تَنْتَظِرُ فِي الْخَارِجِ.","Yes, several cars are waiting outside."),
  J("شُكْرًا جَزِيلًا!","Thank you very much!")
 ]),role:"Airport employee"},
 {...sub("Negotiating the fare","التَّفَاوُضُ عَلَى الْأُجْرَةِ",[
  J("كَمْ تُكَلِّفُ الرِّحْلَةُ إِلَى هَذَا الْفُنْدُقِ؟","How much does the ride to this hotel cost?"),
  M("خَمْسَةَ عَشَرَ دِينَارًا.","Fifteen dinars."),
  J("هَلْ يَعْمَلُ الْعَدَّادُ؟","Is the meter working?"),
  M("نَعَمْ، لَكِنَّ الْأُجْرَةَ مِنَ الْمَطَارِ ثَابِتَةٌ.","Yes, but the fare from the airport is fixed."),
  J("هَلْ يُمْكِنُكَ أَنْ تُخَفِّضَ السِّعْرَ قَلِيلًا؟","Can you lower the price a little?"),
  M("لِلْأَسَفِ، لَا.","Unfortunately, no."),
  J("هَلْ هُنَاكَ رُسُومٌ إِضَافِيَّةٌ؟","Are there any additional fees?"),
  M("لَا، السِّعْرُ يَشْمَلُ كُلَّ شَيْءٍ.","No, the price includes everything."),
  J("حَسَنًا، هَيَّا بِنَا.","Alright, let's go.")
 ]),role:"Driver"},
 {...sub("Using Uber","اِسْتِخْدَامُ تَطْبِيقِ أُوبَر",[
  M("مَرْحَبًا، هَلْ أَنْتَ جِيمْس؟","Hello, are you James?"),
  J("نَعَمْ، حَجَزْتُ رِحْلَةً عَبْرَ التَّطْبِيقِ.","Yes, I booked a ride through the app."),
  M("أَيْنَ تَنْتَظِرُ الْآنَ؟","Where are you waiting now?"),
  J("أَنَا عِنْدَ نُقْطَةِ الاِلْتِقَاءِ، بِالْقُرْبِ مِنَ الْبَوَّابَةِ الثَّالِثَةِ.","I'm at the meeting point, near gate three."),
  M("حَسَنًا، سَأَصِلُ بَعْدَ دَقِيقَتَيْنِ.","Alright, I'll arrive in two minutes."),
  J("مَا رَقْمُ لَوْحَةِ سَيَّارَتِكَ؟","What is your license plate number?"),
  M("يُمْكِنُكَ التَّحَقُّقُ مِنَ الرَّقْمِ فِي التَّطْبِيقِ.","You can check the number in the app."),
  J("حَسَنًا. هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي فِي حَمْلِ حَقَائِبِي؟","Alright. Can you help me carry my luggage?"),
  M("طَبْعًا.","Of course.")
 ]),role:"Driver"},
 {...sub("Giving directions","إِعْطَاءُ التَّوْجِيهَاتِ",[
  M("أَيْنَ الْفُنْدُقُ بِالضَّبْطِ؟","Where exactly is the hotel?"),
  J("اِسْتَمِرَّ إِلَى الْأَمَامِ، ثُمَّ اِنْعَطِفْ يَمِينًا عِنْدَ التَّقَاطُعِ الْقَادِمِ.","Continue straight, then turn right at the next intersection."),
  M("بَعْدَ إِشَارَةِ الْمُرُورِ؟","After the traffic light?"),
  J("نَعَمْ، الْفُنْدُقُ عَلَى الْيَسَارِ، مُقَابِلَ الْبَنْكِ.","Yes, the hotel is on the left, opposite the bank."),
  M("هَلْ أُوقِفُ السَّيَّارَةَ هُنَا؟","Should I stop the car here?"),
  J("أَبْعَدَ قَلِيلًا، لَوْ سَمَحْتَ، أَمَامَ الْمَدْخَلِ الرَّئِيسِيِّ.","A little further, please, in front of the main entrance.")
 ]),role:"Driver"},
 {...sub("During the journey","أَثْنَاءَ الرِّحْلَةِ",[
  J("كَمْ يَبْعُدُ الْفُنْدُقُ عَنِ الْمَطَارِ؟","How far is the hotel from the airport?"),
  M("حَوَالَيْ عِشْرِينَ كِيلُومِتْرًا.","About twenty kilometers."),
  J("كَمْ تَسْتَغْرِقُ الرِّحْلَةُ؟","How long does the journey take?"),
  M("حَوَالَيْ ثَلَاثِينَ دَقِيقَةً، لَكِنْ هُنَاكَ ازْدِحَامٌ مُرُورِيٌّ شَدِيدٌ الْيَوْمَ.","About thirty minutes, but there is heavy traffic today."),
  J("هَلْ هُنَاكَ طَرِيقٌ بَدِيلٌ؟","Is there an alternative route?"),
  M("نَعَمْ، يُمْكِنُنَا أَنْ نَسْلُكَ الطَّرِيقَ السَّرِيعَ.","Yes, we can take the highway."),
  J("هَلْ سَيَكُونُ ذَلِكَ أَسْرَعَ؟","Will that be faster?"),
  M("نَعَمْ، أَظُنُّ ذَلِكَ.","Yes, I think so.")
 ]),role:"Driver"},
 {...sub("Arriving at the hotel","الْوُصُولُ إِلَى الْفُنْدُقِ",[
  M("لَقَدْ وَصَلْنَا.","We have arrived."),
  J("هَلْ يُمْكِنُنِي أَنْ أَدْفَعَ بِبِطَاقَةِ ائْتِمَانٍ؟","Can I pay by credit card?"),
  M("لِلْأَسَفِ، لَا أَقْبَلُ إِلَّا النَّقْدَ.","Unfortunately, I only accept cash."),
  J("مَعِي عِشْرُونَ دِينَارًا. هَلْ عِنْدَكَ الْبَاقِي؟","I have twenty dinars. Do you have the change?"),
  M("نَعَمْ، طَبْعًا.","Yes, of course."),
  J("هَلْ يُمْكِنُكَ أَنْ تُعْطِيَنِي إِيصَالًا، لَوْ سَمَحْتَ؟","Could you give me a receipt, please?"),
  M("بِالتَّأْكِيدِ. سَأُخْرِجُ حَقَائِبَكَ مِنْ صُنْدُوقِ السَّيَّارَةِ.","Certainly. I'll take your luggage out of the trunk."),
  J("شُكْرًا جَزِيلًا!","Thank you very much!")
 ]),role:"Driver"}
 ],
 core:[
 V("remaining-a1-taxi","سَيَّارَة أُجْرَة","taxi","sayyārat ujra","Remaining A1"),
 V("remaining-a1-driver","سَائِق","driver","sāʾiq","Remaining A1"),
 V("remaining-a2-available","مُتَاح","available","mutāḥ","Remaining A2"),
 V("remaining-a1-main","رَئِيسِيّ","main","raʾīsiyy","Remaining A1"),
 V("mango-c7-4","يُكَلِّفُ","costs","yukallifu","Mango MSA · Ch. 7"),
 V("remaining-a2-reduce","أُقَلِّلُ / أُخَفِّضُ","I reduce","uqallilu / ukhaffiḍu","Remaining A2"),
 V("ak2-c7-13","أَشْمَلُ","I include, encompass","ashmalu","Al-Kitaab Part 2 · Ch. 7"),
 V("remaining-a2-app","تَطْبِيق","app","taṭbīq","Remaining A2"),
 V("remaining-a1-wait","أَنْتَظِرُ","I wait","antaẓiru","Remaining A1"),
 V("remaining-a1-check","أَتَحَقَّقُ مِنْ","I check","ataḥaqqaqu min","Remaining A1"),
 V("remaining-a1-carry","أَحْمِلُ","I carry","aḥmilu","Remaining A1"),
 V("remaining-a2-continue","أَسْتَمِرُّ","I continue","astamirru","Remaining A2"),
 V("mango-c10-10","أَنْعَطِفُ","I turn","anʿaṭifu","Mango MSA · Ch. 10"),
 V("mango-c10-22","تَقاطُع","intersection","taqāṭuʿ","Mango MSA · Ch. 10"),
 V("remaining-a1-opposite","مُقَابِل","opposite","muqābil","Remaining A1"),
 V("ak2-c6-28","أُوقِفُ","I stop something or someone","ūqifu","Al-Kitaab Part 2 · Ch. 6"),
 V("mango-c10-23","كَمْ يَبْعُدُ؟","how far","kam yabʿudu?","Mango MSA · Ch. 10"),
 V("remaining-a2-alternative","بَدِيل","alternative","badīl","Remaining A2"),
 V("mango-c20-9","الطَّرِيق السَّرِيع","the highway","aṭ-ṭarīq as-sarīʿ","Mango MSA · Ch. 20"),
 V("ak2-c3-39","أَقْبَلُ","I accept","aqbalu","Al-Kitaab Part 2 · Ch. 3"),
 V("madina-book2-200","نَقْد","money, cash","naqd","Madina Book 2"),
 V("madina-book1-5","مَطَار","airport","maṭār","Madina Book 1"),
 V("ak-c11-22","فُنْدُق","hotel","funduq","Al-Kitaab Part 1 · Ch. 11"),
 V("madina-book1-14","حَقِيبَة","bag, case","ḥaqība","Madina Book 1"),
 V("mango-c13-19","رِحْلَة","trip","riḥla","Mango MSA · Ch. 13"),
 V("remaining-a2-gate","بَوَّابَة","gate","bawwāba","Remaining A2"),
 V("remaining-a2-forward","إِلَى الْأَمَام","forward","ilā l-amām","Remaining A2"),
 V("mango-c3-3","أَظُنُّ","I think","aẓunnu","Mango MSA · Ch. 3"),
 V("remaining-a1-box","صُنْدُوق","box","ṣundūq","Remaining A1")
 ],
 supplemental:[
 S("مَوْقِف سَيَّارَات الْأُجْرَة","mawqif sayyārāt al-ujra","Taxi stand"),
 S("مَدْخَل","madkhal","Entrance"),
 S("أُجْرَة","ujra","Fare"),
 S("عَدَّاد","ʿaddād","Meter (device)"),
 S("ثَابِت","thābit","Fixed; stable"),
 S("أُفَاوِضُ","ufāwiḍu","I negotiate"),
 S("نُقْطَة الاِلْتِقَاء","nuqṭat al-iltiqāʾ","Meeting point"),
 S("لَوْحَة السَّيَّارَة","lawḥat as-sayyāra","License plate"),
 S("إِشَارَة الْمُرُور","ishārat al-murūr","Traffic light"),
 S("اِزْدِحَام مُرُورِيّ","izdiḥām murūriyy","Traffic congestion"),
 S("يَسْتَغْرِقُ","yastaghriqu","It takes (time)"),
 S("أَسْلُكُ","asluku","I take; follow (a route)"),
 S("أَدْفَعُ","adfaʿu","I pay"),
 S("الْبَاقِي","al-bāqī","Change; the remainder"),
 S("أُخْرِجُ","ukhriju","I take something out"),
 S("صُنْدُوق السَّيَّارَة","ṣundūq as-sayyāra","Car trunk"),
 {"ar":"أَحْجِزُ","tr":"aḥjizu","en":"I reserve; I book","source":"Supplementary · Introduced in Customs","id":"supp-customs-9","kind":"supplemental"},
 {"ar":"بِطَاقَة ائْتِمَان","tr":"biṭāqat iʾtimān","en":"Credit card","source":"Supplementary · Introduced in Customs","id":"supp-credit-card","kind":"supplemental"},
 {"ar":"أَمْتِعَة","tr":"amtiʿa","en":"Luggage","source":"Supplementary · Introduced in Customs","id":"supp-customs-20","kind":"supplemental"},
 {"ar":"دِينَار","tr":"dīnār","en":"Dinar","source":"Supplementary · Introduced in Currency Exchange","id":"supp-exchange-6","kind":"supplemental"},
 {"ar":"رَسْم","tr":"rasm","en":"Fee","source":"Supplementary · Introduced in Currency Exchange","id":"supp-exchange-9","kind":"supplemental"},
 {"ar":"رُسُوم","tr":"rusūm","en":"Fees","source":"Supplementary · Introduced in Currency Exchange","id":"supp-exchange-10","kind":"supplemental"},
 {"ar":"إِيصَال","tr":"īṣāl","en":"Receipt","source":"Supplementary · Introduced in Currency Exchange","id":"supp-exchange-18","kind":"supplemental"}
 ]
},
{
 id:"hotel",title:"At the Hotel",arabic:"فِي الْفُنْدُقِ",other:"Man",role:"Receptionist",partnerVoice:"male",
 note:"Room details, deposit, and service times are fictional practice examples.",
 sections:[
 {...sub("Checking in","تَسْجِيلُ الدُّخُولِ",[
  M("مَسَاءُ الْخَيْرِ. هَلْ لَدَيْكَ حَجْزٌ؟","Good evening. Do you have a reservation?"),
  J("نَعَمْ، حَجَزْتُ عَبْرَ الْإِنْتَرْنِتِ.","Yes, I made a reservation online."),
  M("بِاسْمِ مَنْ؟","Under what name?"),
  J("جِيمْس نَسَّاب.","James Nassab."),
  M("هَلْ يُمْكِنُنِي أَنْ أَرَى جَوَازَ سَفَرِكَ؟","May I see your passport?"),
  J("طَبْعًا. حَجَزْتُ غُرْفَةً مُزْدَوَجَةً لِمُدَّةِ خَمْسِ لَيَالٍ.","Of course. I reserved a double room for five nights."),
  M("هَذَا صَحِيحٌ. وَجْبَةُ الْفُطُورِ مَشْمُولَةٌ فِي الْحَجْزِ.","That's correct. Breakfast is included in your reservation.")
 ]),role:"Receptionist"},
 {...sub("Payment and deposit","الدَّفْعُ وَمَبْلَغُ التَّأْمِينِ",[
  J("هَلْ دَفَعْتُ تَكْلِفَةَ الْغُرْفَةِ بِالْفِعْلِ؟","Have I already paid for the room?"),
  M("نَعَمْ، لَكِنْ يَجِبُ أَنْ تَدْفَعَ مَبْلَغَ تَأْمِينٍ قَابِلًا لِلِاسْتِرْدَادِ.","Yes, but you must pay a refundable deposit."),
  J("كَمْ مَبْلَغُ التَّأْمِينِ؟","How much is the deposit?"),
  M("خَمْسُونَ دِينَارًا.","Fifty dinars."),
  J("هَلْ يُمْكِنُنِي أَنْ أَدْفَعَ بِبِطَاقَةِ ائْتِمَانٍ؟","Can I pay by credit card?"),
  M("بِالتَّأْكِيدِ. سَنُعِيدُ إِلَيْكَ الْمَبْلَغَ عِنْدَ تَسْجِيلِ مُغَادَرَتِكَ.","Certainly. We will return the deposit to you when you check out.")
 ]),role:"Receptionist"},
 {...sub("Bellhop and finding your room","حَمَّالُ الْأَمْتِعَةِ وَالْوُصُولُ إِلَى الْغُرْفَةِ",[
  M("هَلْ يُمْكِنُنِي أَنْ أُسَاعِدَكَ فِي حَمْلِ أَمْتِعَتِكَ؟","May I help you with your luggage?"),
  J("نَعَمْ، مِنْ فَضْلِكَ. مَعِي حَقِيبَتَانِ.","Yes, please. I have two suitcases."),
  M("مَا رَقْمُ غُرْفَتِكَ؟","What is your room number?"),
  J("الْغُرْفَةُ رَقْمُ ٣٠٥. فِي أَيِّ طَابِقٍ تَقَعُ؟","Room 305. Which floor is it on?"),
  M("فِي الطَّابِقِ الثَّالِثِ. الْمِصْعَدُ عَلَى يَمِينِكَ.","On the third floor. The elevator is on your right."),
  J("هَلْ يُمْكِنُكَ أَنْ تُحْضِرَ الْحَقَائِبَ إِلَى غُرْفَتِي؟","Could you bring the luggage to my room?"),
  M("طَبْعًا يَا سَيِّدِي.","Of course, sir.")
 ]),role:"Bellhop"},
 {...sub("Hotel facilities and services","مَرَافِقُ الْفُنْدُقِ وَخَدَمَاتُهُ",[
  J("مَتَى يُقَدَّمُ الْفُطُورُ؟","What time is breakfast served?"),
  M("مِنَ السَّاعَةِ السَّابِعَةِ إِلَى الْعَاشِرَةِ صَبَاحًا.","From seven until ten in the morning."),
  J("أَيْنَ الْمَطْعَمُ؟","Where is the restaurant?"),
  M("فِي الطَّابِقِ الْأَرْضِيِّ، بِجَانِبِ مَكْتَبِ الاِسْتِقْبَالِ.","On the ground floor, next to the reception desk."),
  J("هَلْ فِي الْفُنْدُقِ مَسْبَحٌ وَصَالَةٌ رِيَاضِيَّةٌ؟","Does the hotel have a swimming pool and a gym?"),
  M("نَعَمْ، كِلَاهُمَا فِي الطَّابِقِ الثَّانِي.","Yes, both are on the second floor."),
  J("وَمَا كَلِمَةُ مُرُورِ شَبَكَةِ الْوَاي فَاي؟","And what is the Wi-Fi password?")
 ]),role:"Receptionist"},
 {...sub("Housekeeping and room requests","تَنْظِيفُ الْغُرَفِ وَالطَّلَبَاتُ",[
  J("لَوْ سَمَحْتَ، هَلْ يُمْكِنُكَ أَنْ تُنَظِّفَ غُرْفَتِي بَعْدَ الظُّهْرِ الْيَوْمَ؟","Excuse me, could you clean my room this afternoon?"),
  M("بِالتَّأْكِيدِ. هَلْ تَحْتَاجُ إِلَى شَيْءٍ آخَرَ؟","Certainly. Do you need anything else?"),
  J("هَلْ يُمْكِنُكَ أَنْ تُحْضِرَ لِي مِنْشَفَتَيْنِ نَظِيفَتَيْنِ وَوِسَادَةً إِضَافِيَّةً؟","Could you bring me two clean towels and an extra pillow?"),
  M("طَبْعًا.","Of course."),
  J("هَلْ لَدَيْكُمْ خِدْمَةُ غَسْلِ الْمَلَابِسِ؟","Is there a laundry service at the hotel?"),
  M("نَعَمْ، هُنَاكَ كِيسٌ لِلْغَسِيلِ فِي خِزَانَتِكَ.","Yes, there is a laundry bag in your closet.")
 ]),role:"Housekeeping employee"},
 {...sub("Reporting a problem","الْإِبْلَاغُ عَنْ مُشْكِلَةٍ",[
  J("مَرْحَبًا، أَتَّصِلُ مِنَ الْغُرْفَةِ رَقْمِ ٣٠٥. عِنْدِي مُشْكِلَةٌ.","Hello, I'm calling from room 305. I have a problem."),
  M("كَيْفَ يُمْكِنُنِي أَنْ أُسَاعِدَكَ؟","How can I help you?"),
  J("مُكَيِّفُ الْهَوَاءِ لَا يَعْمَلُ، وَلَا يُوجَدُ مَاءٌ سَاخِنٌ.","The air conditioning isn't working, and there is no hot water."),
  M("أَنَا آسِفٌ عَلَى ذَلِكَ. سَأُرْسِلُ فَنِّيًّا إِلَى غُرْفَتِكَ.","I'm sorry about that. I'll send a technician to your room."),
  J("كَمْ سَيَسْتَغْرِقُ ذَلِكَ مِنَ الْوَقْتِ؟","How long will that take?"),
  M("حَوَالَيْ خَمْسَ عَشْرَةَ دَقِيقَةً.","About fifteen minutes."),
  J("إِذَا لَمْ تَسْتَطِيعُوا إِصْلَاحَ ذَلِكَ، هَلْ يُمْكِنُنِي أَنْ أُغَيِّرَ غُرْفَتِي؟","If you cannot fix the problem, could I change rooms?")
 ]),role:"Receptionist"},
 {...sub("Ordering room service","الطَّلَبُ مِنْ خِدْمَةِ الْغُرَفِ",[
  M("مَسَاءُ الْخَيْرِ. مَاذَا تُرِيدُ أَنْ تَطْلُبَ؟","Good evening. What would you like to order?"),
  J("هَلْ يُمْكِنُكَ أَنْ تُرْسِلَ لِي قَائِمَةَ الطَّعَامِ؟","Could you send me the menu?"),
  M("بِالتَّأْكِيدِ. يُمْكِنُكَ أَيْضًا أَنْ تَجِدَهَا عَلَى الْإِنْتَرْنِتِ.","Certainly. You can also find it online."),
  J("أُرِيدُ شَطِيرَةً بِالْخُضَارِ وَزُجَاجَةَ مَاءٍ، مِنْ فَضْلِكَ.","I'd like a vegetable sandwich and a bottle of water, please."),
  M("هَلْ تُرِيدُ شَيْئًا آخَرَ؟","Anything else?"),
  J("لَا، شُكْرًا. هَلْ يُمْكِنُكَ أَنْ تُضِيفَ التَّكْلِفَةَ إِلَى حِسَابِ غُرْفَتِي؟","No, thank you. Could you add the cost to my room bill?"),
  M("طَبْعًا.","Of course.")
 ]),role:"Room service employee"},
 {...sub("Checking out","تَسْجِيلُ الْمُغَادَرَةِ",[
  J("أُرِيدُ أَنْ أُسَجِّلَ مُغَادَرَتِي، مِنْ فَضْلِكَ.","I'd like to check out, please."),
  M("هَلِ اسْتَمْتَعْتَ بِإِقَامَتِكَ؟","Did you enjoy your stay?"),
  J("نَعَمْ، جِدًّا. هَلْ هُنَاكَ أَيُّ رُسُومٍ إِضَافِيَّةٍ؟","Yes, very much. Are there any additional charges?"),
  M("فَقَطْ رُسُومُ خِدْمَةِ الْغُرَفِ وَغَسْلِ الْمَلَابِسِ.","Just the room service and laundry."),
  J("هَلْ يُمْكِنُكَ أَنْ تَطْبَعَ لِي فَاتُورَةً مُفَصَّلَةً؟","Could you print the detailed bill for me?"),
  M("بِالتَّأْكِيدِ.","Certainly."),
  J("هَلْ يُمْكِنُكُمْ أَنْ تَحْتَفِظُوا بِحَقَائِبِي هُنَا حَتَّى بَعْدَ الظُّهْرِ؟","Could you keep my luggage here until this afternoon?"),
  M("طَبْعًا.","Of course.")
 ]),role:"Receptionist"}
 ],
 core:[
 V("madina-book1-221","غُرْفَة","room","ghurfa","Madina Book 1"),
 V("ak-c10-21","لَيْلَة","night","layla","Al-Kitaab Part 1 · Ch. 10"),
 V("madina-book2-265","اِسْتِقْبَال","reception","istiqbāl","Madina Book 2"),
 V("remaining-a2-lift-noun","مِصْعَد","lift (elevator)","miṣʿad","Remaining A2"),
 V("ak2-c1-21","طَابِق","Floor, story","ṭābiq","Al-Kitaab Part 2 · Ch. 1"),
 V("remaining-a2-included","مَشْمُول","included","mashmūl","Remaining A2"),
 V("mango-c17-20","فُطُور","breakfast","fuṭūr","Mango MSA · Ch. 17"),
 V("c4-8","مَطْعَم","restaurant","maṭʿam","Al-Kitaab Part 1 · Ch. 4"),
 V("mango-c11-19","صَالَة رِيَاضِيَّة","gym","ṣāla riyāḍiyya","Mango MSA · Ch. 11"),
 V("remaining-a2-network","شَبَكَة","network","shabaka","Remaining A2"),
 V("ak2-c3-27","مِنْشَفَة","Towel","minshafa","Al-Kitaab Part 2 · Ch. 3"),
 V("mango-c8-31","خِزانَة","closet","khizāna","Mango MSA · Ch. 8"),
 V("madina-book1-44","نَظِيف","clean","naẓīf","Madina Book 1"),
 V("remaining-a1-extra","إِضَافِيّ","extra","iḍāfiyy","Remaining A1"),
 V("mango-c18-23","سَاخِن","hot — temperature","sākhin","Mango MSA · Ch. 18"),
 V("mango-c19-17","أَتَّصِلُ","I call","attaṣilu","Mango MSA · Ch. 19"),
 V("ak2-c3-34","أُرْسِلُ","I send","ursilu","Al-Kitaab Part 2 · Ch. 3"),
 V("ak2-c3-20","أُصَلِّحُ","I repair","uṣalliḥu","Al-Kitaab Part 2 · Ch. 3"),
 V("ak2-c3-38","أُغَيِّرُ","I change","ughayyiru","Al-Kitaab Part 2 · Ch. 3"),
 V("mango-c14-18","أُحْضِرُ","I bring","uḥḍiru","Mango MSA · Ch. 14"),
 V("mango-c17-12","قَائِمَة الطَّعَام","menu","qāʾimat aṭ-ṭaʿām","Mango MSA · Ch. 17"),
 V("ak2-c10-60","أُضِيفُ","I add","uḍīfu","Al-Kitaab Part 2 · Ch. 10"),
 V("ak2-c3-4","حِسَاب","Account, bill (in a bank, shop, or restaurant)","ḥisāb","Al-Kitaab Part 2 · Ch. 3"),
 V("ak2-c7-49","أَطْبَعُ","I print, type","aṭbaʿu","Al-Kitaab Part 2 · Ch. 7"),
 V("remaining-a1-keep","أَحْتَفِظُ بِ","I keep","aḥtafiẓu bi","Remaining A1"),
 V("ak-c10-23","أَسْتَمْتِعُ بِ","I enjoy","astamtiʿu bi","Al-Kitaab Part 1 · Ch. 10"),
 V("remaining-a2-stay","إِقَامَة","stay","iqāma","Remaining A2"),
 V("madina-book2-245","مِخَدَّة","pillow","mikhadda","Madina Book 2"),
 V("mango-c17-23","سَانْدَوِيتْش","sandwich","sāndawītsh","Mango MSA · Ch. 17"),
 V("mango-c12-30","حَمَّام سِبَاحَة","pool / swimming pool","ḥammām sibāḥa","Mango MSA · Ch. 12"),
 V("ak2-c3-15","شَرْشَف","Bed sheet","sharshaf","Al-Kitaab Part 2 · Ch. 3"),
 V("ak2-c7-11","أُسَجِّلُ","I record, register","usajjilu","Al-Kitaab Part 2 · Ch. 7"),
 V("mango-c8-29","أَغْسِلُ الْمَلابِس","I wash clothes","aghsilu al-malābis","Mango MSA · Ch. 8"),
 V("remaining-a1-online","عَبْرَ الْإِنْتَرْنِت","online","ʿabra l-internet","Remaining A1"),
 V("remaining-a1-both","كِلَا / كِلْتَا","both","kilā / kiltā","Remaining A1"),
 V("mango-c17-1","أَطْلُبُ","I order / request","aṭlubu","Mango MSA · Ch. 17"),
 V("ak2-c4-36","وَجْبَة","Meal","wajba","Al-Kitaab Part 2 · Ch. 4"),
 V("remaining-a1-bottle","زُجَاجَة","bottle","zujāja","Remaining A1"),
 V("c4-1","خُضار","vegetables","khuḍār","Al-Kitaab Part 1 · Ch. 4"),
 V("remaining-a2-double","مُزْدَوَج / ضِعْف / أُضَاعِفُ","double (adjective / noun / I double)","muzdawaj / ḍiʿf / uḍāʿifu","Remaining A2"),
 V("mango-c16-1","أَحْتَاجُ إِلَى","I am in need of","aḥtāju ilā","Mango MSA · Ch. 16")
 ],
 supplemental:[
 S("تَسْجِيل الدُّخُول","tasjīl ad-dukhūl","Check-in"),
 S("تَسْجِيل الْمُغَادَرَة","tasjīl al-mughādara","Check-out"),
 S("غُرْفَة مُزْدَوَجَة","ghurfa muzdawaja","Double room"),
 S("مَبْلَغ تَأْمِين","mablagh taʾmīn","Security deposit"),
 S("قَابِل لِلِاسْتِرْدَاد","qābil lil-istirdād","Refundable"),
 S("أَسْتَرِدُّ","astariddu","I recover; get back"),
 S("حَمَّال الْأَمْتِعَة","ḥammāl al-amtiʿa","Bellhop"),
 S("الطَّابِق الْأَرْضِيّ","aṭ-ṭābiq al-arḍiyy","Ground floor"),
 S("مَرَافِق","marāfiq","Facilities"),
 S("مَكْتَب الاِسْتِقْبَال","maktab al-istiqbāl","Reception desk"),
 S("مَسْبَح","masbaḥ","Swimming pool"),
 S("خِدْمَة","khidma","Service"),
 S("خِدْمَة الْغُرَف","khidmat al-ghuraf","Room service"),
 S("كَلِمَة الْمُرُور","kalimat al-murūr","Password"),
 S("أُنَظِّفُ","unaẓẓifu","I clean"),
 S("وِسَادَة","wisāda","Pillow"),
 S("غَسِيل","ghasīl","Laundry"),
 S("كِيس","kīs","Bag; sack"),
 S("مُكَيِّف الْهَوَاء","mukayyif al-hawāʾ","Air conditioner"),
 S("فَنِّيّ","fanniyy","Technician"),
 S("إِصْلَاح","iṣlāḥ","Repair"),
 S("شَطِيرَة","shaṭīra","Sandwich"),
 S("فَاتُورَة","fātūra","Invoice; bill"),
 S("مُفَصَّل","mufaṣṣal","Detailed"),
 S("بَطَّانِيَّة","baṭṭāniyya","Blanket"),
 S("عُطْل","ʿuṭl","Malfunction"),
 S("صِيَانَة","ṣiyāna","Maintenance"),
 S("خِدْمَة غَسْل الْمَلَابِس","khidmat ghasl al-malābis","Laundry service"),
 {"ar":"حَجْز","tr":"ḥajz","en":"Reservation","source":"Supplementary · Introduced in At customs","id":"supp-customs-8","kind":"supplemental"},
 {"ar":"أَحْجِزُ","tr":"aḥjizu","en":"I reserve; I book","source":"Supplementary · Introduced in At customs","id":"supp-customs-9","kind":"supplemental"},
 {"ar":"بِطَاقَة ائْتِمَان","tr":"biṭāqat iʾtimān","en":"Credit card","source":"Supplementary · Introduced in At customs","id":"supp-credit-card","kind":"supplemental"},
 {"ar":"أَمْتِعَة","tr":"amtiʿa","en":"Luggage","source":"Supplementary · Introduced in At customs","id":"supp-customs-20","kind":"supplemental"},
 {"ar":"دِينَار","tr":"dīnār","en":"Dinar","source":"Supplementary · Introduced in At the currency exchange","id":"supp-exchange-6","kind":"supplemental"},
 {"ar":"رُسُوم","tr":"rusūm","en":"Fees","source":"Supplementary · Introduced in At the currency exchange","id":"supp-exchange-10","kind":"supplemental"},
 {"ar":"أَدْفَعُ","tr":"adfaʿu","en":"I pay","source":"Supplementary · Introduced in Taxi & Rideshare","id":"supp-taxi-rideshare-12","kind":"supplemental"},
 {"ar":"يَسْتَغْرِقُ","tr":"yastaghriqu","en":"It takes (time)","source":"Supplementary · Introduced in Taxi & Rideshare","id":"supp-taxi-rideshare-10","kind":"supplemental"}
 ]
},
{
  "id": "restaurants-cafes",
  "title": "Restaurants & Cafes",
  "arabic": "الْمَطَاعِمُ وَالْمَقَاهِي",
  "other": "Man",
  "role": "Waiter",
  "partnerVoice": "male",
  "note": "Fictional restaurant conversations and prices for practice. The allergy example is illustrative.",
  "sections": [
    {
      "title": "At the Café",
      "arabic": "فِي الْمَقْهَى",
      "role": "Barista",
      "lines": [
        {
          "speaker": "other",
          "ar": "مَرْحَبًا! مَاذَا تُرِيدُ أَنْ تَشْرَبَ؟",
          "en": "Hello! What would you like to drink?"
        },
        {
          "speaker": "james",
          "ar": "هَلْ عِنْدَكُمْ قَهْوَةٌ عَرَبِيَّةٌ؟",
          "en": "Do you have Arabic coffee?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، وَعِنْدَنَا أَيْضًا قَهْوَةٌ تُرْكِيَّةٌ وَشَايٌ بِالنَّعْنَاعِ.",
          "en": "Yes, we also have Turkish coffee and mint tea."
        },
        {
          "speaker": "james",
          "ar": "هَلْ عِنْدَكُمْ كَابُوتْشِينُو أَوْ إِسْبْرِيسُو؟",
          "en": "Do you have cappuccino or espresso?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ. هَلْ تُرِيدُ مَشْرُوبًا سَاخِنًا أَمْ بَارِدًا؟",
          "en": "Yes. Would you like a hot or cold drink?"
        },
        {
          "speaker": "james",
          "ar": "أُرِيدُ فِنْجَانًا مِنَ الْقَهْوَةِ السَّاخِنَةِ مَعَ قَلِيلٍ مِنَ الْحَلِيبِ، مِنْ فَضْلِكَ.",
          "en": "I'd like a cup of hot coffee with a little milk, please."
        },
        {
          "speaker": "other",
          "ar": "مَعَ السُّكَّرِ أَمْ بِدُونِ سُكَّرٍ؟",
          "en": "With or without sugar?"
        },
        {
          "speaker": "james",
          "ar": "بِدُونِ سُكَّرٍ، مِنْ فَضْلِكَ. وَأُرِيدُ أَيْضًا كُوبًا مِنْ عَصِيرِ الْبُرْتُقَالِ.",
          "en": "Without sugar, please. I'd also like a glass of orange juice."
        },
        {
          "speaker": "other",
          "ar": "هَلْ تُرِيدُ الثَّلْجَ فِي الْعَصِيرِ؟",
          "en": "Would you like ice in the juice?"
        },
        {
          "speaker": "james",
          "ar": "نَعَمْ، مِنْ فَضْلِكَ.",
          "en": "Yes, please."
        },
        {
          "speaker": "other",
          "ar": "هَلْ سَتَشْرَبُ هُنَا أَمْ تُرِيدُ طَلَبَكَ لِلْخَارِجِ؟",
          "en": "Will you drink here or would you like your order to go?"
        },
        {
          "speaker": "james",
          "ar": "لِلْخَارِجِ، شُكْرًا.",
          "en": "To go, thank you."
        }
      ]
    },
    {
      "title": "Breakfast",
      "arabic": "وَجْبَةُ الْفُطُورِ",
      "role": "Waiter",
      "lines": [
        {
          "speaker": "other",
          "ar": "صَبَاحُ الْخَيْرِ. هَلْ أَنْتَ جَاهِزٌ لِلطَّلَبِ؟",
          "en": "Good morning. Are you ready to order?"
        },
        {
          "speaker": "james",
          "ar": "صَبَاحُ النُّورِ. مَاذَا تُقَدِّمُونَ لِلْفُطُورِ؟",
          "en": "Good morning. What do you serve for breakfast?"
        },
        {
          "speaker": "other",
          "ar": "عِنْدَنَا بَيْضٌ وَفُولٌ مُدَمَّسٌ وَلَبْنَةٌ وَجُبْنٌ.",
          "en": "We have eggs, foul medames, labneh and cheese."
        },
        {
          "speaker": "james",
          "ar": "هَلْ عِنْدَكُمْ فُطُورٌ غَرْبِيٌّ أَيْضًا؟",
          "en": "Do you also have a Western breakfast?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، عِنْدَنَا بَانْ كِيك وَخُبْزٌ مُحَمَّصٌ وَكُرُوَاسَان.",
          "en": "Yes, we have pancakes, toast and croissants."
        },
        {
          "speaker": "james",
          "ar": "أُرِيدُ بَيْضًا وَخُبْزًا عَرَبِيًّا وَزَيْتُونًا، مِنْ فَضْلِكَ.",
          "en": "I'd like eggs, Arabic bread and olives, please."
        },
        {
          "speaker": "other",
          "ar": "كَيْفَ تُرِيدُ الْبَيْضَ؟ مَسْلُوقًا أَمْ مَقْلِيًّا؟",
          "en": "How would you like the eggs? Boiled or fried?"
        },
        {
          "speaker": "james",
          "ar": "مَقْلِيًّا، مِنْ فَضْلِكَ. وَهَلْ يُمْكِنُنِي أَنْ أَطْلُبَ مَنَاقِيشَ بِالزَّعْتَرِ؟",
          "en": "Fried, please. And can I order manakish with za'atar?"
        },
        {
          "speaker": "other",
          "ar": "طَبْعًا. هَلْ تُرِيدُ الزُّبْدَةَ وَالْمُرَبَّى أَيْضًا؟",
          "en": "Of course. Would you like butter and jam as well?"
        },
        {
          "speaker": "james",
          "ar": "لَا، شُكْرًا. وَلَكِنْ أُرِيدُ كُوبًا مِنَ الشَّايِ.",
          "en": "No, thank you. But I'd like a cup of tea."
        }
      ]
    },
    {
      "title": "Lunch",
      "arabic": "وَجْبَةُ الْغَدَاءِ",
      "role": "Waiter",
      "lines": [
        {
          "speaker": "james",
          "ar": "مَرْحَبًا، أُرِيدُ طَاوِلَةً لِشَخْصَيْنِ، مِنْ فَضْلِكَ.",
          "en": "Hello, a table for two, please."
        },
        {
          "speaker": "other",
          "ar": "أَهْلًا وَسَهْلًا! هَلْ تُفَضِّلُ طَاوِلَةً فِي الدَّاخِلِ أَمْ فِي الْخَارِجِ؟",
          "en": "Welcome! Would you prefer a table inside or outside?"
        },
        {
          "speaker": "james",
          "ar": "فِي الْخَارِجِ، مِنْ فَضْلِكَ. هَلْ يُمْكِنُنَا أَنْ نَرَى قَائِمَةَ الطَّعَامِ؟",
          "en": "Outside, please. May we see the menu?"
        },
        {
          "speaker": "other",
          "ar": "طَبْعًا، تَفَضَّلْ.",
          "en": "Of course, here you go."
        },
        {
          "speaker": "james",
          "ar": "بِمَاذَا تَنْصَحُنَا؟",
          "en": "What do you recommend?"
        },
        {
          "speaker": "other",
          "ar": "أَنْصَحُكُمْ بِالشَّاوَرْمَا أَوِ الْفَلَافِلِ. عِنْدَنَا أَيْضًا هَامْبُرْغَر وَشَطَائِرُ دَجَاجٍ.",
          "en": "I recommend the shawarma or falafel. We also have hamburgers and chicken sandwiches."
        },
        {
          "speaker": "james",
          "ar": "أُرِيدُ شَطِيرَةَ فَلَافِلَ وَطَبَقًا مِنَ الْحُمُّصِ. وَمَا أَنْوَاعُ السَّلَطَةِ عِنْدَكُمْ؟",
          "en": "I'd like a falafel sandwich and a plate of hummus. And what kinds of salad do you have?"
        },
        {
          "speaker": "other",
          "ar": "عِنْدَنَا سَلَطَةُ سِيزَر وَفَتُّوشٌ وَتَبُّولَةٌ.",
          "en": "We have Caesar salad, fattoush and tabbouleh."
        },
        {
          "speaker": "james",
          "ar": "سَآخُذُ التَّبُّولَةَ. وَهَلْ تَشْمَلُ الشَّطِيرَةُ الْبَطَاطَا الْمَقْلِيَّةَ؟",
          "en": "I'll have the tabbouleh. Does the sandwich include French fries?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ. هَلْ تُرِيدُ شَيْئًا آخَرَ؟",
          "en": "Yes. Would you like anything else?"
        },
        {
          "speaker": "james",
          "ar": "زُجَاجَةَ مَاءٍ غَازِيٍّ، مِنْ فَضْلِكَ.",
          "en": "A bottle of sparkling water, please."
        },
        {
          "speaker": "other",
          "ar": "حَاضِرٌ.",
          "en": "Certainly."
        }
      ]
    },
    {
      "title": "Dinner",
      "arabic": "وَجْبَةُ الْعَشَاءِ",
      "role": "Waiter",
      "lines": [
        {
          "speaker": "james",
          "ar": "مَسَاءُ الْخَيْرِ. لَدَيْنَا حَجْزٌ لِشَخْصَيْنِ فِي السَّاعَةِ الثَّامِنَةِ.",
          "en": "Good evening. We have a reservation for two at eight o'clock."
        },
        {
          "speaker": "other",
          "ar": "أَهْلًا بِكُمْ. مَاذَا تُرِيدُونَ مِنَ الْمُقَبِّلَاتِ؟",
          "en": "Welcome. What would you like for appetizers?"
        },
        {
          "speaker": "james",
          "ar": "حُمُّصًا وَوَرَقَ عِنَبٍ مَحْشُوًّا، مِنْ فَضْلِكَ.",
          "en": "Hummus and stuffed grape leaves, please."
        },
        {
          "speaker": "other",
          "ar": "وَمَاذَا تُرِيدُونَ كَطَبَقٍ رَئِيسِيٍّ؟ عِنْدَنَا مَنْسَفٌ وَمَقْلُوبَةٌ وَكَبَابٌ.",
          "en": "And what would you like for a main course? We have mansaf, maqluba and kebab."
        },
        {
          "speaker": "james",
          "ar": "هَلْ عِنْدَكُمْ أَطْبَاقٌ تَخْلُو مِنَ اللَّحْمِ، مِثْلُ الْمُجَدَّرَةِ أَوِ الْمَعْكَرُونَةِ بِالْخُضَارِ؟",
          "en": "Do you have dishes without meat, such as mujaddara or pasta with vegetables?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ. عِنْدَنَا أَيْضًا سَمَكٌ مَشْوِيٌّ وَبِيتْزَا بِالْخُضَارِ.",
          "en": "Yes. We also have grilled fish and vegetable pizza."
        },
        {
          "speaker": "james",
          "ar": "أُرِيدُ السَّمَكَ الْمَشْوِيَّ مَعَ الْأَرُزِّ وَالْخُضَارِ. وَمَا الصَّلْصَةُ الَّتِي تُقَدَّمُ مَعَهُ؟",
          "en": "I'd like grilled fish with rice and vegetables. What sauce is served with it?"
        },
        {
          "speaker": "other",
          "ar": "صَلْصَةُ اللَّيْمُونِ. هَلْ تُرِيدُ طَبَقًا جَانِبِيًّا مِنَ الْبَطَاطَا الْمَهْرُوسَةِ؟",
          "en": "Lemon sauce. Would you like a side dish of mashed potatoes?"
        },
        {
          "speaker": "james",
          "ar": "نَعَمْ، شُكْرًا. وَمَاذَا عِنْدَكُمْ لِلتَّحْلِيَةِ؟",
          "en": "Yes, thank you. And what do you have for dessert?"
        },
        {
          "speaker": "other",
          "ar": "عِنْدَنَا كُنَافَةٌ وَبَقْلَاوَةٌ وَمُثَلَّجَاتٌ وَكَعْكٌ.",
          "en": "We have kunafa, baklava, ice cream and cake."
        },
        {
          "speaker": "james",
          "ar": "سَآخُذُ قِطْعَةً مِنَ الْكُنَافَةِ وَفِنْجَانًا مِنَ الْقَهْوَةِ الْعَرَبِيَّةِ.",
          "en": "I'll have a piece of kunafa and a cup of Arabic coffee."
        },
        {
          "speaker": "other",
          "ar": "بِالْهَنَاءِ وَالشِّفَاءِ!",
          "en": "Enjoy your meal!"
        }
      ]
    },
    {
      "title": "Dietary Preferences & Special Requests",
      "arabic": "التَّفْضِيلَاتُ الْغِذَائِيَّةُ وَالطَّلَبَاتُ الْخَاصَّةُ",
      "role": "Waiter",
      "lines": [
        {
          "speaker": "james",
          "ar": "لَوْ سَمَحْتَ، لَا آكُلُ اللَّحْمَ. هَلْ عِنْدَكُمْ أَطْبَاقٌ نَبَاتِيَّةٌ؟",
          "en": "Excuse me, I don't eat meat. Do you have vegetarian dishes?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، لَدَيْنَا أَطْبَاقٌ كَثِيرَةٌ مِنَ الْخُضَارِ وَالْعَدَسِ.",
          "en": "Yes, we have many dishes made with vegetables and lentils."
        },
        {
          "speaker": "james",
          "ar": "هَلْ يَحْتَوِي هَذَا الطَّبَقُ عَلَى مَرَقِ الدَّجَاجِ؟",
          "en": "Does this dish contain chicken broth?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، لَكِنْ يُمْكِنُنَا تَحْضِيرُهُ بِمَرَقِ الْخُضَارِ.",
          "en": "Yes, but we can prepare it with vegetable broth."
        },
        {
          "speaker": "james",
          "ar": "مُمْتَازٌ. هَلْ هَذَا الطَّبَقُ حَارٌّ جِدًّا؟",
          "en": "Excellent. Is this dish very spicy?"
        },
        {
          "speaker": "other",
          "ar": "قَلِيلًا. هَلْ تُرِيدُهُ بِدُونِ فِلْفِلٍ حَارٍّ؟",
          "en": "A little. Would you like it without hot pepper?"
        },
        {
          "speaker": "james",
          "ar": "نَعَمْ. وَهَلْ يُمْكِنُكَ أَنْ تَطْلُبَ مِنَ الطَّبَّاخِ أَنْ يُحَضِّرَهُ بِدُونِ بَصَلٍ؟",
          "en": "Yes. Could you ask the cook to prepare it without onions?"
        },
        {
          "speaker": "other",
          "ar": "بِالتَّأْكِيدِ. هَلْ لَدَيْكَ حَسَاسِيَّةٌ مِنْ أَيِّ طَعَامٍ؟",
          "en": "Certainly. Do you have any food allergies?"
        },
        {
          "speaker": "james",
          "ar": "نَعَمْ، لَدَيَّ حَسَاسِيَّةٌ مِنَ الْمُكَسَّرَاتِ. هَلْ يُمْكِنُكَ أَنْ تَتَأَكَّدَ مِنَ الْمُكَوِّنَاتِ؟",
          "en": "Yes, I am allergic to nuts. Could you check the ingredients?"
        },
        {
          "speaker": "other",
          "ar": "طَبْعًا، سَأَسْأَلُ الطَّبَّاخَ إِنْ كَانَ مِنَ الْمُمْكِنِ تَحْضِيرُهُ بِأَمَانٍ.",
          "en": "Of course, I'll ask the cook whether it can be prepared safely."
        }
      ]
    },
    {
      "title": "Paying & Leaving",
      "arabic": "الدَّفْعُ وَالْمُغَادَرَةُ",
      "role": "Waiter",
      "lines": [
        {
          "speaker": "other",
          "ar": "كَيْفَ كَانَ الطَّعَامُ؟",
          "en": "How was the food?"
        },
        {
          "speaker": "james",
          "ar": "كَانَ كُلُّ شَيْءٍ لَذِيذًا، شُكْرًا. هَلْ يُمْكِنُكَ أَنْ تُحْضِرَ لِي الْحِسَابَ؟",
          "en": "Everything was delicious, thanks. Could you bring me the bill?"
        },
        {
          "speaker": "other",
          "ar": "بِكُلِّ سُرُورٍ. تَفَضَّلْ.",
          "en": "With pleasure. Here you go."
        },
        {
          "speaker": "james",
          "ar": "هَلِ الْخِدْمَةُ وَالضَّرِيبَةُ مَشْمُولَتَانِ فِي السِّعْرِ؟",
          "en": "Are service and tax included in the price?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، الْمَبْلَغُ الْإِجْمَالِيُّ خَمْسَةٌ وَثَلَاثُونَ دِينَارًا.",
          "en": "Yes, the total is thirty-five dinars."
        },
        {
          "speaker": "james",
          "ar": "هَلْ يُمْكِنُنَا أَنْ نَقْسِمَ الْحِسَابَ؟",
          "en": "Can we split the bill?"
        },
        {
          "speaker": "other",
          "ar": "طَبْعًا. هَلْ سَتَدْفَعُونَ نَقْدًا أَمْ بِالْبِطَاقَةِ؟",
          "en": "Of course. Will you pay in cash or by card?"
        },
        {
          "speaker": "james",
          "ar": "بِالْبِطَاقَةِ، مِنْ فَضْلِكَ. هَلْ يُمْكِنُنِي أَنْ أُضِيفَ إِكْرَامِيَّةً؟",
          "en": "By card, please. May I add a tip?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، شُكْرًا جَزِيلًا. هَلْ تُرِيدُ إِيصَالًا؟",
          "en": "Yes, thank you very much. Would you like a receipt?"
        },
        {
          "speaker": "james",
          "ar": "نَعَمْ، مِنْ فَضْلِكَ. شُكْرًا عَلَى الْخِدْمَةِ. أَتَمَنَّى لَكَ مَسَاءً سَعِيدًا!",
          "en": "Yes, please. Thanks for the service. Have a nice evening!"
        },
        {
          "speaker": "other",
          "ar": "شُكْرًا، مَعَ السَّلَامَةِ!",
          "en": "Thank you, goodbye!"
        }
      ]
    }
  ],
  "core": [
    {
      "id": "c4-8",
      "ar": "مَطْعَم",
      "tr": "maṭʿam",
      "en": "restaurant",
      "source": "Al-Kitaab Part 1 · Ch. 4"
    },
    {
      "id": "mango-c3-31",
      "ar": "مَقْهَى",
      "tr": "maqhā",
      "en": "café",
      "source": "Mango MSA · Ch. 3"
    },
    {
      "id": "remaining-a1-waiter",
      "ar": "نَادِل",
      "tr": "nādil",
      "en": "waiter",
      "source": "Remaining A1"
    },
    {
      "id": "mango-c17-4",
      "ar": "مَشْرُوب",
      "tr": "mashrūb",
      "en": "a drink",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "madina-book2-367",
      "ar": "أَشْرَبُ",
      "tr": "ashrabu",
      "en": "I drink",
      "source": "Shared Words · Madina Book 2"
    },
    {
      "id": "mango-c8-3",
      "ar": "أُرِيدُ",
      "tr": "urīdu",
      "en": "I want",
      "source": "Mango MSA · Ch. 8"
    },
    {
      "id": "mango-c17-1",
      "ar": "أَطْلُبُ",
      "tr": "aṭlubu",
      "en": "I order / request",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "madina-book1-47",
      "ar": "قَهْوَة",
      "tr": "qahwa",
      "en": "coffee",
      "source": "Madina Book 1"
    },
    {
      "id": "alif-baa-2",
      "ar": "قهْوة عربيّة -- تركيّة",
      "tr": "qahwa ʿarabiyya — turkiyya",
      "en": "Arabic coffee (Turkish)",
      "source": "Alif Baa"
    },
    {
      "id": "mango-c3-30",
      "ar": "شَاي",
      "tr": "shāy",
      "en": "tea",
      "source": "Mango MSA · Ch. 3"
    },
    {
      "id": "mango-c17-22",
      "ar": "حَلِيب",
      "tr": "ḥalīb",
      "en": "milk",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "madina-book1-257",
      "ar": "سُكَّر",
      "tr": "sukkar",
      "en": "sugar",
      "source": "Madina Book 1"
    },
    {
      "id": "mango-c17-21",
      "ar": "عَصِير",
      "tr": "ʿaṣīr",
      "en": "juice",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "alif-baa-91",
      "ar": "ليمونادة",
      "tr": "laymūnāda",
      "en": "lemonade",
      "source": "Alif Baa"
    },
    {
      "id": "mango-c17-8",
      "ar": "مَاء",
      "tr": "māʾ",
      "en": "water",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "alif-baa-93",
      "ar": "مياه معدنية",
      "tr": "miyāh maʿdaniyya",
      "en": "mineral water",
      "source": "Alif Baa"
    },
    {
      "id": "mango-c17-10",
      "ar": "ثَلْج",
      "tr": "thalj",
      "en": "ice",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "madina-book1-266",
      "ar": "فِنْجَان",
      "tr": "finjān",
      "en": "tea-cup",
      "source": "Madina Book 1"
    },
    {
      "id": "mango-c17-7",
      "ar": "كُوب",
      "tr": "kūb",
      "en": "glass / cup",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "remaining-a1-bottle",
      "ar": "زُجَاجَة",
      "tr": "zujāja",
      "en": "bottle",
      "source": "Remaining A1"
    },
    {
      "id": "mango-c18-23",
      "ar": "سَاخِن",
      "tr": "sākhin",
      "en": "hot — temperature",
      "source": "Mango MSA · Ch. 18"
    },
    {
      "id": "madina-book1-48",
      "ar": "بَارِد",
      "tr": "bārid",
      "en": "cold",
      "source": "Madina Book 1"
    },
    {
      "id": "mango-c17-9",
      "ar": "بِدُونِ",
      "tr": "bidūni",
      "en": "without",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "ak2-c6-43-masdar",
      "ar": "طَلَب",
      "tr": "ṭalab",
      "en": "request",
      "source": "Al-Kitaab Part 2 · Ch. 6"
    },
    {
      "id": "ak2-c4-36",
      "ar": "وَجْبَة",
      "tr": "wajba",
      "en": "Meal",
      "source": "Al-Kitaab Part 2 · Ch. 4"
    },
    {
      "id": "mango-c17-20",
      "ar": "فُطُور",
      "tr": "fuṭūr",
      "en": "breakfast",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "ak2-c6-46",
      "ar": "أُقَدِّمُ",
      "tr": "uqaddimu",
      "en": "I present, offer",
      "source": "Al-Kitaab Part 2 · Ch. 6"
    },
    {
      "id": "ak2-c4-29",
      "ar": "شَرْقِيّ",
      "tr": "sharqiyy",
      "en": "eastern, Middle Eastern",
      "source": "Al-Kitaab Part 2 · Ch. 4"
    },
    {
      "id": "madina-book2-75",
      "ar": "بَيْضَة — بَيْض",
      "tr": "bayḍa — bayḍ",
      "en": "Egg; eggs",
      "source": "Madina Book 2"
    },
    {
      "id": "mango-c17-11",
      "ar": "خُبْز",
      "tr": "khubz",
      "en": "bread",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "alif-baa-8",
      "ar": "خُبْز عربيّ",
      "tr": "khubz ʿarabī",
      "en": "Arabic bread",
      "source": "Alif Baa"
    },
    {
      "id": "remaining-a1-butter",
      "ar": "زُبْدَة",
      "tr": "zubda",
      "en": "butter",
      "source": "Remaining A1"
    },
    {
      "id": "remaining-a2-jam",
      "ar": "مُرَبًّى",
      "tr": "murabban",
      "en": "jam",
      "source": "Remaining A2"
    },
    {
      "id": "madina-book2-44",
      "ar": "جُبْنَة",
      "tr": "jubna",
      "en": "cheese",
      "source": "Madina Book 2"
    },
    {
      "id": "ak-c9-24",
      "ar": "الغَداء",
      "tr": "al-ghadāʾ",
      "en": "lunch",
      "source": "Al-Kitaab Part 1 · Ch. 9"
    },
    {
      "id": "mango-c17-18",
      "ar": "طَاوِلَة",
      "tr": "ṭāwila",
      "en": "table",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "ak2-c2-13",
      "ar": "شَخْص",
      "tr": "shakhṣ",
      "en": "Person",
      "source": "Shared Words · Al-Kitaab Part 2 · Ch. 2"
    },
    {
      "id": "mango-c17-12",
      "ar": "قَائِمَة الطَّعَام",
      "tr": "qāʾimat aṭ-ṭaʿām",
      "en": "menu",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "remaining-a1-prefer",
      "ar": "أُفَضِّلُ",
      "tr": "ufaḍḍilu",
      "en": "I prefer",
      "source": "Remaining A1"
    },
    {
      "id": "remaining-a2-inside",
      "ar": "دَاخِل / دَاخِلِيّ",
      "tr": "dākhil / dākhilī",
      "en": "inside",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a2-outside",
      "ar": "خَارِج / خَارِجِيّ",
      "tr": "khārij / khārijī",
      "en": "outside",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a1-type",
      "ar": "نَوْع",
      "tr": "nawʿ",
      "en": "type; kind",
      "source": "Remaining A1"
    },
    {
      "id": "mango-c17-13",
      "ar": "طَبَق",
      "tr": "ṭabaq",
      "en": "dish / plate",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "alif-baa-95",
      "ar": "بطاطة مقلية",
      "tr": "baṭāṭa maqliyya",
      "en": "French fries; fried potatoes",
      "source": "Alif Baa"
    },
    {
      "id": "mango-c18-26",
      "ar": "دَجَاج",
      "tr": "dajāj",
      "en": "chicken",
      "source": "Mango MSA · Ch. 18"
    },
    {
      "id": "c4-6",
      "ar": "سَلَطة",
      "tr": "salaṭa",
      "en": "salad",
      "source": "Al-Kitaab Part 1 · Ch. 4"
    },
    {
      "id": "c4-7",
      "ar": "شورْبة",
      "tr": "shūrba",
      "en": "soup",
      "source": "Al-Kitaab Part 1 · Ch. 4"
    },
    {
      "id": "remaining-a1-tomato",
      "ar": "طَمَاطِم",
      "tr": "ṭamāṭim",
      "en": "tomato",
      "source": "Remaining A1"
    },
    {
      "id": "c4-1",
      "ar": "خُضار",
      "tr": "khuḍār",
      "en": "vegetables",
      "source": "Al-Kitaab Part 1 · Ch. 4"
    },
    {
      "id": "ak2-c7-13",
      "ar": "أَشْمَلُ",
      "tr": "ashmalu",
      "en": "I include, encompass",
      "source": "Al-Kitaab Part 2 · Ch. 7"
    },
    {
      "id": "ak-c9-25",
      "ar": "العَشاء",
      "tr": "al-ʿashāʾ",
      "en": "dinner",
      "source": "Al-Kitaab Part 1 · Ch. 9"
    },
    {
      "id": "mango-c17-2",
      "ar": "كَبَاب",
      "tr": "kabāb",
      "en": "kebab",
      "source": "Mango MSA · Ch. 17"
    },
    {
      "id": "remaining-a1-pizza",
      "ar": "بِيتْزَا",
      "tr": "bītzā",
      "en": "pizza",
      "source": "Remaining A1"
    },
    {
      "id": "c4-4",
      "ar": "سَمَك",
      "tr": "samak",
      "en": "fish",
      "source": "Al-Kitaab Part 1 · Ch. 4"
    },
    {
      "id": "c4-5",
      "ar": "لَحْم",
      "tr": "laḥm",
      "en": "meat",
      "source": "Al-Kitaab Part 1 · Ch. 4"
    },
    {
      "id": "remaining-a2-beef",
      "ar": "لَحْم بَقَر",
      "tr": "laḥm baqar",
      "en": "beef",
      "source": "Remaining A2"
    },
    {
      "id": "madina-book2-272",
      "ar": "أَرُزّ",
      "tr": "aruzz",
      "en": "rice",
      "source": "Madina Book 2"
    },
    {
      "id": "remaining-a2-sauce",
      "ar": "صَلْصَة",
      "tr": "ṣalṣa",
      "en": "sauce",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a2-lemon",
      "ar": "لَيْمُون",
      "tr": "laymūn",
      "en": "lemon",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a2-dessert",
      "ar": "حَلْوَى",
      "tr": "ḥalwā",
      "en": "dessert",
      "source": "Remaining A2"
    },
    {
      "id": "alif-baa-96",
      "ar": "بقلاوة",
      "tr": "baqlāwa",
      "en": "baklava",
      "source": "Alif Baa"
    },
    {
      "id": "remaining-a1-ice-cream",
      "ar": "مُثَلَّجَات",
      "tr": "muthallajāt",
      "en": "ice cream",
      "source": "Remaining A1"
    },
    {
      "id": "madina-book1-98",
      "ar": "فَاكِهَة",
      "tr": "fākiha",
      "en": "fruit",
      "source": "Madina Book 1"
    },
    {
      "id": "remaining-a1-piece",
      "ar": "قِطْعَة",
      "tr": "qiṭʿa",
      "en": "piece",
      "source": "Remaining A1"
    },
    {
      "id": "mango-c18-6",
      "ar": "نَبَاتِيّ",
      "tr": "nabātiyy",
      "en": "vegetarian",
      "source": "Mango MSA · Ch. 18"
    },
    {
      "id": "madina-book2-120",
      "ar": "آكُلُ",
      "tr": "ākulu",
      "en": "I eat",
      "source": "Madina Book 2"
    },
    {
      "id": "remaining-a2-contain",
      "ar": "أَحْتَوِي عَلَى",
      "tr": "aḥtawī ʿalā",
      "en": "I contain",
      "source": "Remaining A2"
    },
    {
      "id": "madina-book2-174",
      "ar": "عَدَس",
      "tr": "ʿadas",
      "en": "lentil",
      "source": "Madina Book 2"
    },
    {
      "id": "ak2-c4-31",
      "ar": "طَبَّاخ",
      "tr": "ṭabbākh",
      "en": "Cook, chef",
      "source": "Al-Kitaab Part 2 · Ch. 4"
    },
    {
      "id": "mango-c18-22",
      "ar": "حَارّ",
      "tr": "ḥārr",
      "en": "spicy",
      "source": "Mango MSA · Ch. 18"
    },
    {
      "id": "mango-c18-11",
      "ar": "حَسَاسِيَّة",
      "tr": "ḥasāsiyya",
      "en": "allergy",
      "source": "Mango MSA · Ch. 18"
    },
    {
      "id": "mango-c18-20",
      "ar": "مِلْح",
      "tr": "milḥ",
      "en": "salt",
      "source": "Mango MSA · Ch. 18"
    },
    {
      "id": "ak2-c3-4",
      "ar": "حِسَاب",
      "tr": "ḥisāb",
      "en": "Account, bill (in a bank, shop, or restaurant)",
      "source": "Al-Kitaab Part 2 · Ch. 3"
    },
    {
      "id": "ak2-c10-59",
      "ar": "ضَرِيبَة",
      "tr": "ḍarība",
      "en": "tax",
      "source": "Al-Kitaab Part 2 · Ch. 10"
    },
    {
      "id": "remaining-a2-included",
      "ar": "مَشْمُول",
      "tr": "mashmūl",
      "en": "included",
      "source": "Remaining A2"
    },
    {
      "id": "ak2-c3-14",
      "ar": "سِعْر",
      "tr": "siʿr",
      "en": "Price",
      "source": "Al-Kitaab Part 2 · Ch. 3"
    },
    {
      "id": "remaining-a2-tip",
      "ar": "نَصِيحَة / إِكْرَامِيَّة",
      "tr": "naṣīḥa / ikrāmiyya",
      "en": "tip (advice / gratuity)",
      "source": "Remaining A2"
    },
    {
      "id": "ak2-c10-60",
      "ar": "أُضِيفُ",
      "tr": "uḍīfu",
      "en": "I add",
      "source": "Al-Kitaab Part 2 · Ch. 10"
    },
    {
      "id": "remaining-a1-ready",
      "ar": "مُسْتَعِدّ",
      "tr": "mustaʿidd",
      "en": "ready",
      "source": "Remaining A1"
    },
    {
      "id": "remaining-a2-recommend",
      "ar": "أُوصِي بِـ",
      "tr": "ūṣī bi-",
      "en": "I recommend",
      "source": "Remaining A2"
    },
    {
      "id": "ak2-c1-23",
      "ar": "أُعِدُّ",
      "tr": "uʿiddu",
      "en": "I prepare, get something ready",
      "source": "Al-Kitaab Part 2 · Ch. 1"
    },
    {
      "id": "madina-book2-200",
      "ar": "نَقْد",
      "tr": "naqd",
      "en": "money, cash",
      "source": "Madina Book 2"
    },
    {
      "id": "remaining-a1-onion",
      "ar": "بَصَلَة",
      "tr": "baṣala",
      "en": "onion",
      "source": "Remaining A1"
    },
    {
      "id": "mango-c18-4",
      "ar": "شَهِيّ",
      "tr": "shahiyy",
      "en": "delicious",
      "source": "Mango MSA · Ch. 18"
    },
    {
      "id": "mango-c17-23",
      "ar": "سَانْدَوِيتْش",
      "tr": "sāndawītsh",
      "en": "sandwich",
      "source": "Mango MSA · Ch. 17"
    }
  ],
  "supplemental": [
    {
      "ar": "قَهْوَة تُرْكِيَّة",
      "tr": "qahwa turkiyya",
      "en": "Turkish coffee",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "إِسْبْرِيسُو",
      "tr": "isbrīsū",
      "en": "Espresso",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "كَابُوتْشِينُو",
      "tr": "kābūtshīnū",
      "en": "Cappuccino",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "شَاي أَخْضَر",
      "tr": "shāy akhḍar",
      "en": "Green tea",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "نَعْنَاع",
      "tr": "naʿnāʿ",
      "en": "Mint",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "عَصِير الْبُرْتُقَال",
      "tr": "ʿaṣīr al-burtuqāl",
      "en": "Orange juice",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَاء غَازِيّ",
      "tr": "māʾ ghāziyy",
      "en": "Sparkling water",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "لِلْخَارِج",
      "tr": "lil-khārij",
      "en": "To go; takeaway",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "جَاهِز",
      "tr": "jāhiz",
      "en": "Ready",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "غَرْبِيّ",
      "tr": "gharbiyy",
      "en": "Western",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "بَيْض مَخْفُوق",
      "tr": "bayḍ makhfūq",
      "en": "Scrambled eggs",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَقْلِيّ",
      "tr": "maqliyy",
      "en": "Fried",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَسْلُوق",
      "tr": "maslūq",
      "en": "Boiled",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "خُبْز مُحَمَّص",
      "tr": "khubz muḥammaṣ",
      "en": "Toast",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "بَانْ كِيك",
      "tr": "bān kīk",
      "en": "Pancakes",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "كُرُوَاسَان",
      "tr": "kuruwāsān",
      "en": "Croissant",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "عَسَل",
      "tr": "ʿasal",
      "en": "Honey",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "جُبْن",
      "tr": "jubn",
      "en": "Cheese",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "لَبْنَة",
      "tr": "labna",
      "en": "Labneh",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "فُول مُدَمَّس",
      "tr": "fūl mudammas",
      "en": "Foul medames",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَنَاقِيش",
      "tr": "manāqīsh",
      "en": "Manakish (Levantine flatbreads)",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "زَعْتَر",
      "tr": "zaʿtar",
      "en": "Za'atar; thyme",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "شَكْشُوكَة",
      "tr": "shakshūka",
      "en": "Shakshuka",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "زَيْتُون",
      "tr": "zaytūn",
      "en": "Olives",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "زَيْت زَيْتُون",
      "tr": "zayt zaytūn",
      "en": "Olive oil",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَنْصَحُ بِـ",
      "tr": "anṣaḥu bi-",
      "en": "I recommend; advise",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-hotel-21",
      "ar": "شَطِيرَة",
      "en": "Sandwich",
      "tr": "shaṭīra",
      "source": "Supplementary · Introduced in At the Hotel"
    },
    {
      "ar": "شَاوَرْمَا",
      "tr": "shāwarmā",
      "en": "Shawarma",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "فَلَافِل",
      "tr": "falāfil",
      "en": "Falafel",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "حُمُّص",
      "tr": "ḥummuṣ",
      "en": "Hummus; chickpeas",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "هَامْبُرْغَر",
      "tr": "hāmburghar",
      "en": "Hamburger",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "سَلَطَة سِيزَر",
      "tr": "salaṭat sīzar",
      "en": "Caesar salad",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "فَتُّوش",
      "tr": "fattūsh",
      "en": "Fattoush",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "تَبُّولَة",
      "tr": "tabbūla",
      "en": "Tabbouleh",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "خِيَار",
      "tr": "khiyār",
      "en": "Cucumber",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-customs-8",
      "ar": "حَجْز",
      "en": "Reservation",
      "tr": "ḥajz",
      "source": "Supplementary · Introduced in At customs"
    },
    {
      "id": "supp-customs-9",
      "ar": "أَحْجِزُ",
      "en": "I reserve; I book",
      "tr": "aḥjizu",
      "source": "Supplementary · Introduced in At customs"
    },
    {
      "ar": "مُقَبِّلَات",
      "tr": "muqabbilāt",
      "en": "Appetizers",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "طَبَق رَئِيسِيّ",
      "tr": "ṭabaq raʾīsiyy",
      "en": "Main course",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "طَبَق جَانِبِيّ",
      "tr": "ṭabaq jānibiyy",
      "en": "Side dish",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "وَرَق عِنَب مَحْشُوّ",
      "tr": "waraq ʿinab maḥshuww",
      "en": "Stuffed grape leaves",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَنْسَف",
      "tr": "mansaf",
      "en": "Mansaf",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَقْلُوبَة",
      "tr": "maqlūba",
      "en": "Maqluba",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "شِيش طَاوُوق",
      "tr": "shīsh ṭāwūq",
      "en": "Shish tawook (grilled chicken skewers)",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُجَدَّرَة",
      "tr": "mujaddara",
      "en": "Mujaddara (lentils and rice)",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَعْكَرُونَة",
      "tr": "maʿkarūna",
      "en": "Pasta",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "شَرِيحَة لَحْم",
      "tr": "sharīḥat laḥm",
      "en": "Steak; slice of meat",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "سَلْمُون",
      "tr": "salmūn",
      "en": "Salmon",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "لَحْم ضَأْن",
      "tr": "laḥm ḍaʾn",
      "en": "Lamb; mutton",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَشْوِيّ",
      "tr": "mashwiyy",
      "en": "Grilled",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "بَطَاطَا مَهْرُوسَة",
      "tr": "baṭāṭā mahrūsa",
      "en": "Mashed potatoes",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "تَحْلِيَة",
      "tr": "taḥliya",
      "en": "Dessert",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "كُنَافَة",
      "tr": "kunāfa",
      "en": "Kunafa",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "كَعْك",
      "tr": "kaʿk",
      "en": "Cake; baked sweets",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "بِالْهَنَاءِ وَالشِّفَاءِ",
      "tr": "bil-hanāʾ wash-shifāʾ",
      "en": "Enjoy your meal",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَرَق",
      "tr": "maraq",
      "en": "Broth",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أُحَضِّرُ",
      "tr": "uḥaḍḍiru",
      "en": "I prepare",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "فِلْفِل حَارّ",
      "tr": "filfil ḥārr",
      "en": "Hot pepper",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "بَصَل",
      "tr": "baṣal",
      "en": "Onions",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "ثُوم",
      "tr": "thūm",
      "en": "Garlic",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُكَوِّنَات",
      "tr": "mukawwināt",
      "en": "Ingredients",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُكَسَّرَات",
      "tr": "mukassarāt",
      "en": "Nuts",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَتَأَكَّدُ مِنْ",
      "tr": "ataʾakkadu min",
      "en": "I make sure of; check",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "لَذِيذ",
      "tr": "ladhīdh",
      "en": "Delicious",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-hotel-11",
      "ar": "خِدْمَة",
      "en": "Service",
      "tr": "khidma",
      "source": "Supplementary · Introduced in At the Hotel"
    },
    {
      "ar": "مَبْلَغ إِجْمَالِيّ",
      "tr": "mablagh ijmāliyy",
      "en": "Total amount",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَقْسِمُ",
      "tr": "aqsimu",
      "en": "I divide; split",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "نَقْدًا",
      "tr": "naqdan",
      "en": "In cash",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-credit-card",
      "ar": "بِطَاقَة ائْتِمَان",
      "en": "Credit card",
      "tr": "biṭāqat iʾtimān",
      "source": "Supplementary · Introduced in At customs"
    },
    {
      "id": "supp-exchange-18",
      "ar": "إِيصَال",
      "en": "Receipt",
      "tr": "īṣāl",
      "source": "Supplementary · Introduced in At the currency exchange"
    },
    {
      "id": "supp-hotel-22",
      "ar": "فَاتُورَة",
      "en": "Invoice; bill",
      "tr": "fātūra",
      "source": "Supplementary · Introduced in At the Hotel"
    },
    {
      "id": "supp-exchange-6",
      "ar": "دِينَار",
      "en": "Dinar",
      "tr": "dīnār",
      "source": "Supplementary · Introduced in At the currency exchange"
    },
    {
      "ar": "بِكُلِّ سُرُور",
      "tr": "bi-kulli surūr",
      "en": "With pleasure",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَدْفَعُ",
      "tr": "adfaʿu",
      "en": "I pay",
      "source": "Supplementary · Introduced in Taxi & Rideshare",
      "id": "supp-taxi-rideshare-12",
      "kind": "supplemental"
    }
  ]
}
];
window.MOSA_LESSONS.forEach(lesson=>{
  lesson.core=lesson.core.map((x,j)=>({...x,id:x.id??`core-${lesson.id}-${j}`,source:x.id?x.source:"MoSA FAST · "+lesson.title,kind:"core"}));
  lesson.supplemental=lesson.supplemental.map((x,j)=>({...x,id:((lesson.id==="taxi-rideshare"||lesson.id==="hotel"||lesson.id==="restaurants-cafes")&&x.id)||(x.ar==="بِطَاقَة ائْتِمَان"?"supp-credit-card":`supp-${lesson.id}-${j}`),kind:"supplemental"}));
});
