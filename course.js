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
}
];
window.MOSA_LESSONS.forEach(lesson=>{
  lesson.core=lesson.core.map((x,j)=>({...x,id:x.id??`core-${lesson.id}-${j}`,source:x.id?x.source:"MoSA FAST · "+lesson.title,kind:"core"}));
  lesson.supplemental=lesson.supplemental.map((x,j)=>({...x,id:((lesson.id==="taxi-rideshare"||lesson.id==="hotel")&&x.id)||(x.ar==="بِطَاقَة ائْتِمَان"?"supp-credit-card":`supp-${lesson.id}-${j}`),kind:"supplemental"}));
});
