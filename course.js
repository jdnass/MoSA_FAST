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
},
{
  "id": "directions",
  "title": "Asking for Directions",
  "arabic": "السُّؤَالُ عَنِ الطَّرِيقِ",
  "other": "Man",
  "role": "Pedestrian",
  "partnerVoice": "male",
  "sections": [
    {
      "title": "Finding a destination",
      "arabic": "الْبَحْثُ عَنْ وَجْهَةٍ",
      "role": "Pedestrian",
      "lines": [
        {
          "speaker": "james",
          "ar": "لَوْ سَمَحْتَ، أَيْنَ أَقْرَبُ صَيْدَلِيَّةٍ؟",
          "en": "Excuse me, where is the nearest pharmacy?"
        },
        {
          "speaker": "other",
          "ar": "هُنَاكَ صَيْدَلِيَّةٌ فِي هَذَا الشَّارِعِ.",
          "en": "There is a pharmacy on this street."
        },
        {
          "speaker": "james",
          "ar": "هَلْ هِيَ قَرِيبَةٌ مِنَ الْبَنْكِ؟",
          "en": "Is it near the bank?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، وَهُنَاكَ مَطْعَمٌ بِجَانِبِهَا.",
          "en": "Yes, and there is a restaurant beside it."
        },
        {
          "speaker": "james",
          "ar": "هَلْ يُمْكِنُكَ أَنْ تُرِيَنِي الطَّرِيقَ؟",
          "en": "Could you show me the way?"
        },
        {
          "speaker": "other",
          "ar": "طَبْعًا، اتَّبِعْنِي.",
          "en": "Of course, follow me."
        }
      ]
    },
    {
      "title": "Walking directions",
      "arabic": "اتِّجَاهَاتُ الْمَشْيِ",
      "role": "Pedestrian",
      "lines": [
        {
          "speaker": "james",
          "ar": "كَيْفَ أَصِلُ إِلَى الْمَتْحَفِ؟",
          "en": "How do I get to the museum?"
        },
        {
          "speaker": "other",
          "ar": "اِمْشِ مُسْتَقِيمًا حَتَّى التَّقَاطُعِ.",
          "en": "Walk straight until the intersection."
        },
        {
          "speaker": "james",
          "ar": "هَلْ أَنْعَطِفُ يَمِينًا أَمْ يَسَارًا؟",
          "en": "Do I turn right or left?"
        },
        {
          "speaker": "other",
          "ar": "اِنْعَطِفْ يَسَارًا عِنْدَ إِشَارَةِ الْمُرُورِ.",
          "en": "Turn left at the traffic light."
        },
        {
          "speaker": "james",
          "ar": "هَلْ أَعْبُرُ الشَّارِعَ؟",
          "en": "Do I cross the street?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، ثُمَّ وَاصِلِ الْمَشْيَ حَتَّى تَصِلَ إِلَى الْمَتْحَفِ.",
          "en": "Yes, then keep walking until you reach the museum."
        }
      ]
    },
    {
      "title": "Describing locations",
      "arabic": "وَصْفُ الْمَوَاقِعِ",
      "role": "Pedestrian",
      "lines": [
        {
          "speaker": "james",
          "ar": "أَيْنَ مَكْتَبُ الْبَرِيدِ بِالضَّبْطِ؟",
          "en": "Where exactly is the post office?"
        },
        {
          "speaker": "other",
          "ar": "إِنَّهُ بَيْنَ الْبَنْكِ وَالْمَكْتَبَةِ.",
          "en": "It is between the bank and the library."
        },
        {
          "speaker": "james",
          "ar": "هَلْ هُوَ أَمَامَ الْمَسْجِدِ أَمْ خَلْفَهُ؟",
          "en": "Is it in front of the mosque or behind it?"
        },
        {
          "speaker": "other",
          "ar": "إِنَّهُ مُقَابِلَ الْمَسْجِدِ، عَلَى الْجَانِبِ الْآخَرِ مِنَ الشَّارِعِ.",
          "en": "It is opposite the mosque, on the other side of the street."
        },
        {
          "speaker": "james",
          "ar": "هَلْ تُوجَدُ لَافِتَةٌ فَوْقَ الْمَدْخَلِ؟",
          "en": "Is there a sign above the entrance?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، لَافِتَةٌ زَرْقَاءُ بِجَانِبِ الْبَابِ.",
          "en": "Yes, a blue sign next to the door."
        }
      ]
    },
    {
      "title": "Distance & walking time",
      "arabic": "الْمَسَافَةُ وَوَقْتُ الْمَشْيِ",
      "role": "Pedestrian",
      "lines": [
        {
          "speaker": "james",
          "ar": "كَمْ تَبْعُدُ مَحَطَّةُ الْقِطَارِ مِنْ هُنَا؟",
          "en": "How far is the train station from here?"
        },
        {
          "speaker": "other",
          "ar": "تَبْعُدُ حَوَالَيْ كِيلُومِتْرَيْنِ.",
          "en": "It's about two kilometers away."
        },
        {
          "speaker": "james",
          "ar": "هَلْ يُمْكِنُنِي أَنْ أَذْهَبَ إِلَيْهَا مَشْيًا؟",
          "en": "Can I go there on foot?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، يَسْتَغْرِقُ الْمَشْيُ حَوَالَيْ نِصْفِ سَاعَةٍ.",
          "en": "Yes, walking takes about half an hour."
        },
        {
          "speaker": "james",
          "ar": "هَلْ هُنَاكَ طَرِيقٌ أَقْصَرُ؟",
          "en": "Is there a shorter route?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، يُمْكِنُكَ الْمُرُورُ عَبْرَ الْحَدِيقَةِ.",
          "en": "Yes, you can pass through the park."
        }
      ]
    },
    {
      "title": "Navigating inside a building",
      "arabic": "التَّنَقُّلُ دَاخِلَ مَبْنًى",
      "role": "Information desk clerk",
      "lines": [
        {
          "speaker": "james",
          "ar": "فِي أَيِّ طَابِقٍ يَقَعُ مَكْتَبُ الْمَعْلُومَاتِ؟",
          "en": "Which floor is the information desk on?"
        },
        {
          "speaker": "other",
          "ar": "فِي الطَّابِقِ الثَّانِي، فِي نِهَايَةِ الْمَمَرِّ.",
          "en": "On the second floor, at the end of the corridor."
        },
        {
          "speaker": "james",
          "ar": "أَيْنَ الْمِصْعَدُ؟",
          "en": "Where is the elevator?"
        },
        {
          "speaker": "other",
          "ar": "ادْخُلْ مِنْ هَذَا الْبَابِ، ثُمَّ اِصْعَدْ بِالْمِصْعَدِ.",
          "en": "Enter through this door, then go up in the elevator."
        },
        {
          "speaker": "james",
          "ar": "وَأَيْنَ الدَّرَجُ لِلنُّزُولِ؟",
          "en": "And where are the stairs to go down?"
        },
        {
          "speaker": "other",
          "ar": "بِجَانِبِ الْمَخْرَجِ، عَلَى يَمِينِكَ.",
          "en": "Beside the exit, on your right."
        }
      ]
    },
    {
      "title": "Getting lost",
      "arabic": "الضَّيَاعُ وَالْعَوْدَةُ",
      "role": "Pedestrian",
      "lines": [
        {
          "speaker": "james",
          "ar": "آسِف، لَقَدْ ضَلَلْتُ الطَّرِيقَ. أَيْنَ نَحْنُ الْآنَ؟",
          "en": "Sorry, I've lost my way. Where are we now?"
        },
        {
          "speaker": "other",
          "ar": "نَحْنُ فِي وَسَطِ الْمَدِينَةِ.",
          "en": "We are in the city center."
        },
        {
          "speaker": "james",
          "ar": "هَلْ يُمْكِنُكَ أَنْ تُرِيَنِي مَوْقِعَنَا عَلَى الْخَرِيطَةِ؟",
          "en": "Could you show me our location on the map?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، نَحْنُ هُنَا بِالْقُرْبِ مِنَ السَّاحَةِ.",
          "en": "Yes, we're here near the square."
        },
        {
          "speaker": "james",
          "ar": "كَيْفَ أَعُودُ إِلَى الْفُنْدُقِ؟",
          "en": "How do I get back to the hotel?"
        },
        {
          "speaker": "other",
          "ar": "عُدْ مِنَ الطَّرِيقِ نَفْسِهِ حَتَّى تَرَى الْفُنْدُقَ عَلَى يَسَارِكَ.",
          "en": "Go back along the same street until you see the hotel on your left."
        }
      ]
    }
  ],
  "note": "Fictional routes and landmarks for language practice.",
  "core": [
    {
      "id": "ak2-c7-18",
      "ar": "طَرِيق",
      "en": "Path, road, way",
      "tr": "ṭarīq",
      "source": "Shared Words · Al-Kitaab Part 2 · Ch. 7"
    },
    {
      "id": "remaining-a1-place",
      "ar": "مَكَان",
      "en": "place",
      "tr": "makān",
      "source": "Remaining A1"
    },
    {
      "id": "mango-c4-15",
      "ar": "مَوْقِع",
      "en": "location / site",
      "tr": "mawqiʿ",
      "source": "Mango MSA · Ch. 4"
    },
    {
      "id": "madina-book1-40",
      "ar": "مَدِينَة",
      "en": "city",
      "tr": "madīna",
      "source": "Madina Book 1"
    },
    {
      "id": "mango-c14-4",
      "ar": "وَسَط الْمَدِينَة",
      "en": "downtown",
      "tr": "wasaṭ al-madīna",
      "source": "Mango MSA · Ch. 14"
    },
    {
      "id": "madina-book1-252",
      "ar": "شَارِع",
      "en": "street",
      "tr": "shāriʿ",
      "source": "Madina Book 1"
    },
    {
      "id": "mango-c10-22",
      "ar": "تَقاطُع",
      "en": "intersection",
      "tr": "taqāṭuʿ",
      "source": "Mango MSA · Ch. 10"
    },
    {
      "id": "mango-c10-16",
      "ar": "خَرِيطَة",
      "en": "map",
      "tr": "kharīṭa",
      "source": "Mango MSA · Ch. 10"
    },
    {
      "id": "madina-book1-99",
      "ar": "حَدِيقَة",
      "en": "garden",
      "tr": "ḥadīqa",
      "source": "Madina Book 1"
    },
    {
      "id": "remaining-a2-bridge",
      "ar": "جِسْر",
      "en": "bridge",
      "tr": "jisr",
      "source": "Remaining A2"
    },
    {
      "id": "madina-book2-242",
      "ar": "صَيْدَلِيَّة",
      "en": "pharmacy",
      "tr": "ṣaydaliyya",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-251",
      "ar": "مَكْتَبُ الْبَرِيدِ",
      "en": "post office",
      "tr": "maktabu l-barīdi",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book1-152",
      "ar": "مَكْتَبَة",
      "en": "library",
      "tr": "maktaba",
      "source": "Madina Book 1"
    },
    {
      "id": "madina-book2-206",
      "ar": "مَتْحَف",
      "en": "museum",
      "tr": "matḥaf",
      "source": "Madina Book 2 · p. 10"
    },
    {
      "id": "madina-book1-160",
      "ar": "مَسْجِد",
      "en": "masjid",
      "tr": "masjid",
      "source": "Madina Book 1"
    },
    {
      "id": "madina-book2-305",
      "ar": "مَحَطَّة",
      "en": "station",
      "tr": "maḥaṭṭa",
      "source": "Madina Book 2"
    },
    {
      "id": "remaining-a2-track",
      "ar": "مَسَار",
      "en": "track",
      "tr": "masār",
      "source": "Remaining A2"
    },
    {
      "id": "madina-book2-69",
      "ar": "مَسَافَة",
      "en": "distance",
      "tr": "masāfa",
      "source": "Madina Book 2"
    },
    {
      "id": "ak2-c2-15",
      "ar": "شَمَال",
      "en": "North",
      "tr": "shamāl",
      "source": "Al-Kitaab Part 2 · Ch. 2"
    },
    {
      "id": "ak2-c2-33",
      "ar": "جَنُوب",
      "en": "South",
      "tr": "janūb",
      "source": "Al-Kitaab Part 2 · Ch. 2"
    },
    {
      "id": "madina-book1-70",
      "ar": "شَرْق",
      "en": "east",
      "tr": "sharq",
      "source": "Madina Book 1"
    },
    {
      "id": "ak2-c2-40",
      "ar": "غَرْب",
      "en": "West",
      "tr": "gharb",
      "source": "Al-Kitaab Part 2 · Ch. 2"
    },
    {
      "id": "ak2-c3-32",
      "ar": "يَمِين",
      "en": "Right",
      "tr": "yamīn",
      "source": "Al-Kitaab Part 2 · Ch. 3"
    },
    {
      "id": "ak2-c3-31",
      "ar": "يَسَار",
      "en": "Left",
      "tr": "yasār",
      "source": "Al-Kitaab Part 2 · Ch. 3"
    },
    {
      "id": "ak-c13-2",
      "ar": "أَمامَ",
      "en": "in front of; before",
      "tr": "amāma",
      "source": "Al-Kitaab Part 1 · Ch. 13"
    },
    {
      "id": "mango-c10-28",
      "ar": "خَلْفَ",
      "en": "behind",
      "tr": "khalfa",
      "source": "Mango MSA · Ch. 10"
    },
    {
      "id": "alif-baa-46",
      "ar": "وراء",
      "en": "behind",
      "tr": "warāʾ",
      "source": "Alif Baa"
    },
    {
      "id": "ak2-c1-9",
      "ar": "بِجَانِب",
      "en": "Next to, beside",
      "tr": "bi-jānib",
      "source": "Shared Words · Al-Kitaab Part 2 · Ch. 1"
    },
    {
      "id": "remaining-a1-opposite",
      "ar": "مُقَابِل",
      "en": "opposite",
      "tr": "muqābil",
      "source": "Remaining A1"
    },
    {
      "id": "madina-book2-27",
      "ar": "بَيْنَ",
      "en": "between",
      "tr": "bayna",
      "source": "Madina Book 2"
    },
    {
      "id": "ak2-c1-25",
      "ar": "فَوْقَ",
      "en": "Above, upstairs",
      "tr": "fawqa",
      "source": "Shared Words · Al-Kitaab Part 2 · Ch. 1"
    },
    {
      "id": "madina-book1-277",
      "ar": "تَحْتَ",
      "en": "under, beneath",
      "tr": "taḥta",
      "source": "Madina Book 1"
    },
    {
      "id": "mango-c10-29",
      "ar": "حَوْلَ",
      "en": "around",
      "tr": "ḥawla",
      "source": "Mango MSA · Ch. 10"
    },
    {
      "id": "remaining-a1-across",
      "ar": "عَبْرَ",
      "en": "across",
      "tr": "ʿabra",
      "source": "Remaining A1"
    },
    {
      "id": "remaining-a2-inside",
      "ar": "دَاخِل / دَاخِلِيّ",
      "en": "inside",
      "tr": "dākhil / dākhilī",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a2-outside",
      "ar": "خَارِج / خَارِجِيّ",
      "en": "outside",
      "tr": "khārij / khārijī",
      "source": "Remaining A2"
    },
    {
      "id": "mango-c10-14",
      "ar": "قَرِيب مِنْ",
      "en": "close to",
      "tr": "qarīb min",
      "source": "Mango MSA · Ch. 10"
    },
    {
      "id": "ak2-c1-8",
      "ar": "جَانِب",
      "en": "Side",
      "tr": "jānib",
      "source": "Al-Kitaab Part 2 · Ch. 1"
    },
    {
      "id": "remaining-a2-exactly",
      "ar": "بِالضَّبْط",
      "en": "exactly",
      "tr": "bi-ḍ-ḍabṭ",
      "source": "Remaining A2"
    },
    {
      "id": "madina-book2-387",
      "ar": "أَذْهَبُ",
      "en": "I go",
      "tr": "adhhabu",
      "source": "Madina Book 2"
    },
    {
      "id": "mango-c10-13",
      "ar": "أَمْشِي",
      "en": "I walk",
      "tr": "amshī",
      "source": "Mango MSA · Ch. 10"
    },
    {
      "id": "madina-book2-452",
      "ar": "أَسِيرُ",
      "en": "I walk; I travel",
      "tr": "asīru",
      "source": "Shared Words · Madina Book 2"
    },
    {
      "id": "mango-c10-10",
      "ar": "أَنْعَطِفُ",
      "en": "I turn",
      "tr": "anʿaṭifu",
      "source": "Mango MSA · Ch. 10"
    },
    {
      "id": "remaining-a2-cross",
      "ar": "أَعْبُرُ",
      "en": "I cross",
      "tr": "aʿburu",
      "source": "Remaining A2"
    },
    {
      "id": "madina-book2-381",
      "ar": "أَتْبَعُ",
      "en": "I follow",
      "tr": "atbaʿu",
      "source": "Madina Book 2"
    },
    {
      "id": "ak2-c3-30",
      "ar": "أَصِلُ إِلَى",
      "en": "I arrive at",
      "tr": "aṣilu ilā",
      "source": "Al-Kitaab Part 2 · Ch. 3"
    },
    {
      "id": "madina-book2-369",
      "ar": "أَدْخُلُ",
      "en": "I enter",
      "tr": "adkhulu",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-119",
      "ar": "أَصْعَدُ",
      "en": "I ascend; I go up",
      "tr": "aṣʿadu",
      "source": "Madina Book 2"
    },
    {
      "id": "ak-c9-18",
      "ar": "أَنْزِلُ",
      "en": "I go down; stay",
      "tr": "anzilu",
      "source": "Al-Kitaab Part 1 · Ch. 9"
    },
    {
      "id": "ak-c9-16",
      "ar": "أَعودُ",
      "en": "I return",
      "tr": "aʿūdu",
      "source": "Al-Kitaab Part 1 · Ch. 9"
    },
    {
      "id": "madina-book2-402",
      "ar": "أَبْحَثُ عَنْ",
      "en": "I look for",
      "tr": "abḥathu ʿan",
      "source": "Shared Words · Madina Book 2"
    },
    {
      "id": "ak2-c1-21",
      "ar": "طَابِق",
      "en": "Floor, story",
      "tr": "ṭābiq",
      "source": "Al-Kitaab Part 2 · Ch. 1"
    },
    {
      "id": "remaining-a2-lift-noun",
      "ar": "مِصْعَد",
      "en": "lift (elevator)",
      "tr": "miṣʿad",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a1-end",
      "ar": "نِهَايَة",
      "en": "end (noun)",
      "tr": "nihāya",
      "source": "Remaining A1"
    },
    {
      "id": "mango-c8-33",
      "ar": "حَتَّى",
      "en": "until",
      "tr": "ḥattā",
      "source": "Mango MSA · Ch. 8"
    },
    {
      "id": "mango-c10-9",
      "ar": "ثُمَّ",
      "en": "then",
      "tr": "thumma",
      "source": "Mango MSA · Ch. 10"
    }
  ],
  "supplemental": [
    {
      "ar": "وَجْهَة",
      "tr": "wijha",
      "en": "Destination",
      "id": "supp-directions-1",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "شَارِع رَئِيسِيّ",
      "tr": "shāriʿ raʾīsiyy",
      "en": "Main street",
      "id": "supp-directions-7",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَفْتَرَق طُرُق",
      "tr": "maftaraq ṭuruq",
      "en": "Crossroads",
      "id": "supp-directions-9",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "رَصِيف",
      "tr": "raṣīf",
      "en": "Sidewalk",
      "id": "supp-directions-10",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-taxi-rideshare-8",
      "ar": "إِشَارَة الْمُرُور",
      "en": "Traffic light",
      "tr": "ishārat al-murūr",
      "source": "Supplementary · Introduced in Taxi & Rideshare"
    },
    {
      "ar": "مَعْبَر الْمُشَاة",
      "tr": "maʿbar al-mushāh",
      "en": "Pedestrian crossing",
      "id": "supp-directions-12",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "لَافِتَة",
      "tr": "lāfita",
      "en": "Sign",
      "id": "supp-directions-13",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "سَاحَة",
      "tr": "sāḥa",
      "en": "Square; open area",
      "id": "supp-directions-15",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَحَطَّة الْقِطَار",
      "tr": "maḥaṭṭat al-qiṭār",
      "en": "Train station",
      "id": "supp-directions-24",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "اِتِّجَاه",
      "tr": "ittijāh",
      "en": "Direction",
      "id": "supp-directions-27",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُسْتَقِيمًا",
      "tr": "mustaqīman",
      "en": "Straight ahead",
      "id": "supp-directions-34",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "بَعِيد عَنْ",
      "tr": "baʿīd ʿan",
      "en": "Far from",
      "id": "supp-directions-48",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَقْرَب",
      "tr": "aqrab",
      "en": "Nearest",
      "id": "supp-directions-49",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَقْصَر",
      "tr": "aqṣar",
      "en": "Shorter; shortest",
      "id": "supp-directions-50",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَتَّجِهُ إِلَى",
      "tr": "attajihu ilā",
      "en": "I head toward",
      "id": "supp-directions-56",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَمُرُّ بِـ",
      "tr": "amurru bi-",
      "en": "I pass by",
      "id": "supp-directions-60",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أُوَاصِلُ",
      "tr": "uwāṣilu",
      "en": "I continue",
      "id": "supp-directions-62",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَخْرُجُ",
      "tr": "akhruju",
      "en": "I go out",
      "id": "supp-directions-64",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أُرِي",
      "tr": "urī",
      "en": "I show",
      "id": "supp-directions-68",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَضِلُّ الطَّرِيقَ",
      "tr": "aḍillu aṭ-ṭarīq",
      "en": "I lose my way",
      "id": "supp-directions-69",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَبْنًى",
      "tr": "mabnan",
      "en": "Building",
      "id": "supp-directions-71",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "دَرَج",
      "tr": "daraj",
      "en": "Stairs",
      "id": "supp-directions-74",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَمَرّ",
      "tr": "mamarr",
      "en": "Corridor; passage",
      "id": "supp-directions-75",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-taxi-rideshare-1",
      "ar": "مَدْخَل",
      "en": "Entrance",
      "tr": "madkhal",
      "source": "Supplementary · Introduced in Taxi & Rideshare"
    },
    {
      "ar": "مَخْرَج",
      "tr": "makhraj",
      "en": "Exit",
      "id": "supp-directions-77",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "بِدَايَة",
      "tr": "bidāya",
      "en": "Beginning",
      "id": "supp-directions-78",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَكْتَب الْمَعْلُومَات",
      "tr": "maktab al-maʿlūmāt",
      "en": "Information desk",
      "id": "supp-directions-80",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَشْيًا",
      "tr": "mashyan",
      "en": "On foot",
      "id": "supp-directions-81",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "نَفْس",
      "tr": "nafs",
      "en": "Same",
      "id": "supp-directions-82",
      "source": "MoSA FAST supplementary"
    }
  ]
},
{
  "id": "numbers-measurements",
  "title": "Numbers, Measurements & Quantities",
  "arabic": "الْأَعْدَادُ وَالْمَقَايِيسُ وَالْكَمِّيَّاتُ",
  "other": "Man",
  "role": "Clerk",
  "partnerVoice": "male",
  "sections": [
    {
      "title": "Everyday numbers",
      "arabic": "الْأَعْدَادُ فِي الْحَيَاةِ الْيَوْمِيَّةِ",
      "role": "Shopkeeper",
      "lines": [
        {
          "speaker": "other",
          "ar": "كَمْ تُفَّاحَةً تُرِيدُ؟",
          "en": "How many apples would you like?"
        },
        {
          "speaker": "james",
          "ar": "سَبْعَ تُفَّاحَاتٍ وَثَلَاثَ بُرْتُقَالَاتٍ، مِنْ فَضْلِكَ.",
          "en": "Seven apples and three oranges, please."
        },
        {
          "speaker": "other",
          "ar": "عَشْرُ قِطَعٍ فِي الْمَجْمُوعِ.",
          "en": "Ten pieces in total."
        },
        {
          "speaker": "james",
          "ar": "كَمْ ثَمَنُهَا؟",
          "en": "How much are they?"
        },
        {
          "speaker": "other",
          "ar": "اثْنَا عَشَرَ دِينَارًا.",
          "en": "Twelve dinars."
        },
        {
          "speaker": "james",
          "ar": "تَفَضَّلْ، خَمْسَةَ عَشَرَ دِينَارًا.",
          "en": "Here you go, fifteen dinars."
        },
        {
          "speaker": "other",
          "ar": "وَهَذَا الْبَاقِي: ثَلَاثَةُ دَنَانِيرَ.",
          "en": "And here's your change: three dinars."
        },
        {
          "speaker": "james",
          "ar": "شُكْرًا. مَا رَقْمُ الْمَحَلِّ؟",
          "en": "Thanks. What is the shop number?"
        },
        {
          "speaker": "other",
          "ar": "الْمَحَلُّ رَقْمُ مِئَةٍ وَثَلَاثَةٍ وَعِشْرِينَ.",
          "en": "It's shop number one hundred and twenty-three."
        },
        {
          "speaker": "james",
          "ar": "هَلْ يُمْكِنُكَ أَنْ تَقُولَ رَقْمَ الْهَاتِفِ رَقْمًا رَقْمًا؟",
          "en": "Could you say the telephone number digit by digit?"
        },
        {
          "speaker": "other",
          "ar": "طَبْعًا، سَأَقْرَأُ لَكَ الْأَرْقَامَ بِبُطْءٍ.",
          "en": "Of course, I'll read the digits to you slowly."
        }
      ]
    },
    {
      "title": "Ordinal numbers",
      "arabic": "الْأَعْدَادُ التَّرْتِيبِيَّةُ",
      "role": "Station clerk",
      "lines": [
        {
          "speaker": "james",
          "ar": "هَلْ هَذِهِ الْبَوَّابَةُ الْأُولَى؟",
          "en": "Is this the first gate?"
        },
        {
          "speaker": "other",
          "ar": "لَا، هَذِهِ الْبَوَّابَةُ الثَّانِيَةُ.",
          "en": "No, this is the second gate."
        },
        {
          "speaker": "james",
          "ar": "أَيْنَ الْبَوَّابَةُ الثَّالِثَةُ؟",
          "en": "Where is the third gate?"
        },
        {
          "speaker": "other",
          "ar": "بَعْدَ الْبَوَّابَةِ الثَّانِيَةِ، قَبْلَ الرَّابِعَةِ.",
          "en": "After the second gate, before the fourth."
        },
        {
          "speaker": "james",
          "ar": "هَلِ الْبَوَّابَةُ الْخَامِسَةُ هِيَ الْأَخِيرَةُ؟",
          "en": "Is the fifth gate the last one?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، وَلَكِنَّ بَوَّابَتَكَ هِيَ الثَّالِثَةُ.",
          "en": "Yes, but your gate is the third."
        }
      ]
    },
    {
      "title": "Weight & volume",
      "arabic": "الْوَزْنُ وَالْحَجْمُ",
      "role": "Market vendor",
      "lines": [
        {
          "speaker": "james",
          "ar": "أُرِيدُ كِيلُوغْرَامًا مِنَ الْبَنَادُورَةِ.",
          "en": "I'd like one kilogram of tomatoes."
        },
        {
          "speaker": "other",
          "ar": "هَلْ تُرِيدُ أَيْضًا نِصْفَ كِيلُوغْرَامٍ مِنَ الْخِيَارِ؟",
          "en": "Would you also like half a kilogram of cucumbers?"
        },
        {
          "speaker": "james",
          "ar": "نَعَمْ، وَمِئَتَيْ غِرَامٍ مِنَ الْجُبْنِ.",
          "en": "Yes, and two hundred grams of cheese."
        },
        {
          "speaker": "other",
          "ar": "هَلْ تَحْتَاجُ إِلَى شَيْءٍ آخَرَ؟",
          "en": "Do you need anything else?"
        },
        {
          "speaker": "james",
          "ar": "لِتْرَيْنِ مِنَ الْمَاءِ وَخَمْسَمِئَةِ مِلِّيلِتْرٍ مِنَ الْعَصِيرِ.",
          "en": "Two liters of water and five hundred milliliters of juice."
        },
        {
          "speaker": "other",
          "ar": "حَاضِرٌ، سَأَزِنُ الْخُضَارَ لَكَ.",
          "en": "Certainly, I'll weigh the vegetables for you."
        }
      ]
    },
    {
      "title": "Distance & dimensions",
      "arabic": "الْمَسَافَةُ وَالْأَبْعَادُ",
      "role": "Furniture salesperson",
      "lines": [
        {
          "speaker": "james",
          "ar": "كَمْ طُولُ هَذِهِ الطَّاوِلَةِ؟",
          "en": "How long is this table?"
        },
        {
          "speaker": "other",
          "ar": "طُولُهَا مِتْرٌ وَنِصْفٌ، وَعَرْضُهَا ثَمَانُونَ سَنْتِيمِتْرًا.",
          "en": "It's one and a half meters long and eighty centimeters wide."
        },
        {
          "speaker": "james",
          "ar": "وَكَمِ ارْتِفَاعُهَا؟",
          "en": "And how high is it?"
        },
        {
          "speaker": "other",
          "ar": "ارْتِفَاعُهَا خَمْسَةٌ وَسَبْعُونَ سَنْتِيمِتْرًا.",
          "en": "Its height is seventy-five centimeters."
        },
        {
          "speaker": "james",
          "ar": "هَلْ عِنْدَكُمْ خِزَانَةٌ عُمْقُهَا سِتُّونَ سَنْتِيمِتْرًا؟",
          "en": "Do you have a cupboard sixty centimeters deep?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، يُمْكِنُكَ قِيَاسُهَا بِهَذَا الشَّرِيطِ.",
          "en": "Yes, you can measure it with this tape."
        }
      ]
    },
    {
      "title": "Fractions & percentages",
      "arabic": "الْكُسُورُ وَالنِّسَبُ الْمِئَوِيَّةُ",
      "role": "Shopkeeper",
      "lines": [
        {
          "speaker": "james",
          "ar": "هَلْ هُنَاكَ خَصْمٌ عَلَى هَذِهِ السَّاعَةِ؟",
          "en": "Is there a discount on this watch?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، عَشَرَةٌ فِي الْمِئَةِ.",
          "en": "Yes, ten percent."
        },
        {
          "speaker": "james",
          "ar": "كَانَ سِعْرُهَا مِئَةَ دِينَارٍ. كَمْ سِعْرُهَا الْآنَ؟",
          "en": "It was a hundred dinars. How much is it now?"
        },
        {
          "speaker": "other",
          "ar": "تِسْعُونَ دِينَارًا.",
          "en": "Ninety dinars."
        },
        {
          "speaker": "james",
          "ar": "وَهَذَا الْقَمِيصُ؟",
          "en": "And this shirt?"
        },
        {
          "speaker": "other",
          "ar": "سِعْرُهُ نِصْفُ السِّعْرِ الْأَصْلِيِّ.",
          "en": "Its price is half the original price."
        },
        {
          "speaker": "james",
          "ar": "هَلْ يُمْكِنُكَ أَنْ تُخَفِّضَ السِّعْرَ رُبْعَهُ؟",
          "en": "Could you reduce the price by a quarter?"
        },
        {
          "speaker": "other",
          "ar": "آسِف، هَذَا أَفْضَلُ سِعْرٍ عِنْدَنَا.",
          "en": "Sorry, this is our best price."
        }
      ]
    },
    {
      "title": "Shapes, sizes & comparisons",
      "arabic": "الْأَشْكَالُ وَالْمَقَاسَاتُ وَالْمُقَارَنَاتُ",
      "role": "Salesperson",
      "lines": [
        {
          "speaker": "james",
          "ar": "هَلْ عِنْدَكُمْ صُنْدُوقٌ أَكْبَرُ مِنْ هَذَا؟",
          "en": "Do you have a box bigger than this one?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، عِنْدَنَا صُنْدُوقٌ مُرَبَّعٌ وَآخَرُ مُسْتَطِيلٌ.",
          "en": "Yes, we have a square box and another that is rectangular."
        },
        {
          "speaker": "james",
          "ar": "أُفَضِّلُ الشَّكْلَ الْمُسْتَطِيلَ. مِمَّ صُنِعَ؟",
          "en": "I prefer the rectangular shape. What is it made of?"
        },
        {
          "speaker": "other",
          "ar": "مِنَ الْخَشَبِ. وَهَذَا الصُّنْدُوقُ الدَّائِرِيُّ مِنَ الْمَعْدِنِ.",
          "en": "Of wood. This round box is made of metal."
        },
        {
          "speaker": "james",
          "ar": "أَيُّهُمَا أَخَفُّ وَأَيُّهُمَا أَثْقَلُ؟",
          "en": "Which is lighter and which is heavier?"
        },
        {
          "speaker": "other",
          "ar": "الْخَشَبِيُّ أَخَفُّ، وَهُمَا بِالْمَقَاسِ نَفْسِهِ تَقْرِيبًا.",
          "en": "The wooden one is lighter, and they are roughly the same size."
        }
      ]
    }
  ],
  "note": "Fictional prices, quantities and measurements for language practice.",
  "core": [
    {
      "id": "alif-baa-31",
      "ar": "صفر",
      "en": "zero",
      "tr": "ṣifr",
      "source": "Alif Baa"
    },
    {
      "id": "madina-book1-194",
      "ar": "وَاحِد",
      "en": "one",
      "tr": "wāḥid",
      "source": "Madina Book 1"
    },
    {
      "id": "mango-c7-20",
      "ar": "اِثْنانِ",
      "en": "two (٢)",
      "tr": "ithnāni",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-21",
      "ar": "ثَلاثَة",
      "en": "three (٣)",
      "tr": "thalātha",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-22",
      "ar": "أَرْبَعَة",
      "en": "four (٤)",
      "tr": "arbaʿa",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-23",
      "ar": "خَمْسَة",
      "en": "five (٥)",
      "tr": "khamsa",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-24",
      "ar": "سِتَّة",
      "en": "six (٦)",
      "tr": "sitta",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-25",
      "ar": "سَبْعَة",
      "en": "seven (٧)",
      "tr": "sabʿa",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-26",
      "ar": "ثَمانِيَة",
      "en": "eight (٨)",
      "tr": "thamāniya",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-27",
      "ar": "تِسْعَة",
      "en": "nine (٩)",
      "tr": "tisʿa",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-28",
      "ar": "عَشَرَة",
      "en": "ten (١٠)",
      "tr": "ʿashara",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-29",
      "ar": "أَحَدَ عَشَرَ",
      "en": "eleven (١١)",
      "tr": "aḥada ʿashara",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-30",
      "ar": "اِثْنا عَشَرَ",
      "en": "twelve (١٢)",
      "tr": "ithnā ʿashara",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-31",
      "ar": "ثَلاثَةَ عَشَرَ",
      "en": "thirteen (١٣)",
      "tr": "thalāthata ʿashara",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-32",
      "ar": "أَرْبَعَةَ عَشَرَ",
      "en": "fourteen (١٤)",
      "tr": "arbaʿata ʿashara",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-33",
      "ar": "خَمْسَةَ عَشَرَ",
      "en": "fifteen (١٥)",
      "tr": "khamsata ʿashara",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-34",
      "ar": "سِتَّةَ عَشَرَ",
      "en": "sixteen (١٦)",
      "tr": "sittata ʿashara",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-35",
      "ar": "سَبْعَةَ عَشَرَ",
      "en": "seventeen (١٧)",
      "tr": "sabʿata ʿashara",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-36",
      "ar": "ثَمانِيَةَ عَشَرَ",
      "en": "eighteen (١٨)",
      "tr": "thamāniyata ʿashara",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-37",
      "ar": "تِسْعَةَ عَشَرَ",
      "en": "nineteen (١٩)",
      "tr": "tisʿata ʿashara",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-38",
      "ar": "عِشْرُونَ",
      "en": "twenty (٢٠)",
      "tr": "ʿishrūna",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-40",
      "ar": "ثَلاثُونَ",
      "en": "thirty (٣٠)",
      "tr": "thalāthūna",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-41",
      "ar": "أَرْبَعُونَ",
      "en": "forty (٤٠)",
      "tr": "arbaʿūna",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-42",
      "ar": "خَمْسُونَ",
      "en": "fifty (٥٠)",
      "tr": "khamsūna",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-43",
      "ar": "سِتُّونَ",
      "en": "sixty (٦٠)",
      "tr": "sittūna",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-44",
      "ar": "سَبْعُونَ",
      "en": "seventy (٧٠)",
      "tr": "sabʿūna",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-45",
      "ar": "ثَمانُونَ",
      "en": "eighty (٨٠)",
      "tr": "thamānūna",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-46",
      "ar": "تِسْعُونَ",
      "en": "ninety (٩٠)",
      "tr": "tisʿūna",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-47",
      "ar": "مِئَة",
      "en": "one hundred (١٠٠)",
      "tr": "miʾa",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-50",
      "ar": "أَلْف",
      "en": "one thousand (١٠٠٠)",
      "tr": "alf",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "mango-c7-53",
      "ar": "مِلْيُون",
      "en": "million (١٠٠٠٠٠٠)",
      "tr": "milyūn",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "madina-book2-218",
      "ar": "رَقْم",
      "en": "number",
      "tr": "raqm",
      "source": "Madina Book 2"
    },
    {
      "id": "mango-c14-7",
      "ar": "الْعَدَد",
      "en": "the number",
      "tr": "al-ʿadad",
      "source": "Mango MSA · Ch. 14"
    },
    {
      "id": "madina-book2-359",
      "ar": "أَعُدُّ",
      "en": "I count",
      "tr": "aʿuddu",
      "source": "Shared Words · Madina (Book 2)"
    },
    {
      "id": "c3-31",
      "ar": "كَمْ؟",
      "en": "how many?",
      "tr": "kam?",
      "source": "Al-Kitaab Part 1 · Ch. 3"
    },
    {
      "id": "c4-14",
      "ar": "أَوَّل",
      "en": "first",
      "tr": "awwal",
      "source": "Al-Kitaab Part 1 · Ch. 4"
    },
    {
      "id": "ak-c9-6",
      "ar": "سادِس",
      "en": "sixth",
      "tr": "sādis",
      "source": "Al-Kitaab Part 1 · Ch. 9"
    },
    {
      "id": "ak-c12-2",
      "ar": "آخِر",
      "en": "last; final",
      "tr": "ākhir",
      "source": "Al-Kitaab Part 1 · Ch. 12"
    },
    {
      "id": "ak2-c10-74",
      "ar": "كَمِّيَّة",
      "en": "quantity",
      "tr": "kammiyya",
      "source": "Al-Kitaab Part 2 · Ch. 10"
    },
    {
      "id": "remaining-a1-piece",
      "ar": "قِطْعَة",
      "en": "piece",
      "tr": "qiṭʿa",
      "source": "Remaining A1"
    },
    {
      "id": "madina-book1-209",
      "ar": "ثَمَن",
      "en": "price",
      "tr": "thaman",
      "source": "Madina Book 1"
    },
    {
      "id": "mango-c7-16",
      "ar": "خَصْم",
      "en": "discount",
      "tr": "khaṣm",
      "source": "Mango MSA · Ch. 7"
    },
    {
      "id": "madina-book1-107",
      "ar": "نِصْف",
      "en": "half",
      "tr": "niṣf",
      "source": "Madina Book 1"
    },
    {
      "id": "madina-book2-226",
      "ar": "ثُلُث",
      "en": "one third",
      "tr": "thuluth",
      "source": "Madina Book 2"
    },
    {
      "id": "remaining-a1-quarter",
      "ar": "رُبْع",
      "en": "quarter",
      "tr": "rubʿ",
      "source": "Remaining A1"
    },
    {
      "id": "ak2-c10-77",
      "ar": "نِسْبَة",
      "en": "percentage",
      "tr": "nisba",
      "source": "Al-Kitaab Part 2 · Ch. 10"
    },
    {
      "id": "remaining-a2-per-cent-noun",
      "ar": "فِي الْمِئَة",
      "en": "per cent; percent",
      "tr": "fī l-miʾa",
      "source": "Remaining A2"
    },
    {
      "id": "madina-book2-455",
      "ar": "أَزِنُ",
      "en": "I weigh",
      "tr": "azinu",
      "source": "Madina Book 2"
    },
    {
      "id": "remaining-a2-weight",
      "ar": "وَزْن",
      "en": "weight",
      "tr": "wazn",
      "source": "Remaining A2"
    },
    {
      "id": "madina-book2-162",
      "ar": "كِيلُوغْرَام",
      "en": "kilogram",
      "tr": "kīlūghrām",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-193",
      "ar": "مِتْر",
      "en": "meter",
      "tr": "mitr",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-42",
      "ar": "سَنْتِيمِتْر",
      "en": "centimeter",
      "tr": "santīmitr",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-163",
      "ar": "كِيلُومِتْر",
      "en": "kilometer",
      "tr": "kīlūmitr",
      "source": "Shared Words · Madina Book 2"
    },
    {
      "id": "madina-book2-173",
      "ar": "طُول",
      "en": "length",
      "tr": "ṭūl",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-487",
      "ar": "عَرْض",
      "en": "width",
      "tr": "ʿarḍ",
      "source": "Madina Book 2"
    },
    {
      "id": "remaining-a2-height",
      "ar": "اِرْتِفَاع / طُول",
      "en": "height",
      "tr": "irtifāʿ / ṭūl",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a2-size",
      "ar": "حَجْم / مَقَاس",
      "en": "size",
      "tr": "ḥajm / maqās",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a2-shape",
      "ar": "شَكْل",
      "en": "shape",
      "tr": "shakl",
      "source": "Remaining A2"
    },
    {
      "id": "mango-c9-square-shape",
      "ar": "مُرَبَّع",
      "en": "square (shape)",
      "tr": "murabbaʿ",
      "source": "Mango MSA · Ch. 9"
    },
    {
      "id": "madina-book1-20",
      "ar": "كَبِير",
      "en": "big",
      "tr": "kabīr",
      "source": "Madina Book 1"
    },
    {
      "id": "madina-book1-243",
      "ar": "صَغِير",
      "en": "small",
      "tr": "ṣaghīr",
      "source": "Madina Book 1"
    },
    {
      "id": "ak-c7-14",
      "ar": "أَكْبَر",
      "en": "biggest; oldest",
      "tr": "akbar",
      "source": "Al-Kitaab Part 1 · Ch. 7"
    },
    {
      "id": "madina-book1-262",
      "ar": "طَوِيل",
      "en": "tall",
      "tr": "ṭawīl",
      "source": "Madina Book 1"
    },
    {
      "id": "madina-book1-237",
      "ar": "قَصِير",
      "en": "short",
      "tr": "qaṣīr",
      "source": "Madina Book 1"
    },
    {
      "id": "madina-book1-153",
      "ar": "خَفِيف",
      "en": "light",
      "tr": "khafīf",
      "source": "Madina Book 1"
    },
    {
      "id": "madina-book1-114",
      "ar": "ثَقِيل",
      "en": "heavy",
      "tr": "thaqīl",
      "source": "Madina Book 1"
    },
    {
      "id": "remaining-a2-thick",
      "ar": "سَمِيك",
      "en": "thick",
      "tr": "samīk",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a2-double",
      "ar": "مُزْدَوَج / ضِعْف / أُضَاعِفُ",
      "en": "double (adjective / noun / I double)",
      "tr": "muzdawaj / ḍiʿf / uḍāʿifu",
      "source": "Remaining A2"
    },
    {
      "id": "ak-c9-5",
      "ar": "حَوالَيْ",
      "en": "around; about",
      "tr": "ḥawālay",
      "source": "Al-Kitaab Part 1 · Ch. 9"
    },
    {
      "id": "remaining-a2-wood",
      "ar": "خَشَب",
      "en": "wood",
      "tr": "khashab",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a2-metal",
      "ar": "مَعْدِن",
      "en": "metal",
      "tr": "maʿdin",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a2-plastic",
      "ar": "بِلَاسْتِيك",
      "en": "plastic",
      "tr": "bilāstīk",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a1-box",
      "ar": "صُنْدُوق",
      "en": "box",
      "tr": "ṣundūq",
      "source": "Remaining A1"
    },
    {
      "id": "remaining-a2-material",
      "ar": "مَادَّة",
      "en": "material",
      "tr": "mādda",
      "source": "Remaining A2"
    },
    {
      "id": "ak2-c9-21",
      "ar": "أَصْنَعُ",
      "en": "I make; I produce; I manufacture",
      "tr": "aṣnaʿu",
      "source": "Al-Kitaab Part 2 · Ch. 9"
    },
    {
      "id": "remaining-a1-tomato",
      "ar": "طَمَاطِم",
      "en": "tomato",
      "tr": "ṭamāṭim",
      "source": "Remaining A1"
    },
    {
      "id": "remaining-a2-reduce",
      "ar": "أُقَلِّلُ / أُخَفِّضُ",
      "en": "I reduce",
      "tr": "uqallilu / ukhaffiḍu",
      "source": "Remaining A2"
    }
  ],
  "supplemental": [
    {
      "ar": "ثَانٍ",
      "tr": "thānin",
      "en": "Second",
      "id": "supp-numbers-measurements-36",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "ثَالِث",
      "tr": "thālith",
      "en": "Third",
      "id": "supp-numbers-measurements-37",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "رَابِع",
      "tr": "rābiʿ",
      "en": "Fourth",
      "id": "supp-numbers-measurements-38",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "خَامِس",
      "tr": "khāmis",
      "en": "Fifth",
      "id": "supp-numbers-measurements-39",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "سَابِع",
      "tr": "sābiʿ",
      "en": "Seventh",
      "id": "supp-numbers-measurements-41",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "ثَامِن",
      "tr": "thāmin",
      "en": "Eighth",
      "id": "supp-numbers-measurements-42",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "تَاسِع",
      "tr": "tāsiʿ",
      "en": "Ninth",
      "id": "supp-numbers-measurements-43",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "عَاشِر",
      "tr": "ʿāshir",
      "en": "Tenth",
      "id": "supp-numbers-measurements-44",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-exchange-12",
      "ar": "الْمَجْمُوع",
      "en": "Total",
      "tr": "al-majmūʿ",
      "source": "Supplementary · Introduced in At the currency exchange"
    },
    {
      "id": "supp-taxi-rideshare-13",
      "ar": "الْبَاقِي",
      "en": "Change; the remainder",
      "tr": "al-bāqī",
      "source": "Supplementary · Introduced in Taxi & Rideshare"
    },
    {
      "ar": "كُسْر",
      "tr": "kasr",
      "en": "Fraction",
      "id": "supp-numbers-measurements-55",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مِيزَان",
      "tr": "mīzān",
      "en": "Scale; balance",
      "id": "supp-numbers-measurements-60",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "غِرَام",
      "tr": "ghirām",
      "en": "Gram",
      "id": "supp-numbers-measurements-62",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "لِتْر",
      "tr": "litr",
      "en": "Liter",
      "id": "supp-numbers-measurements-63",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مِلِّيلِتْر",
      "tr": "millilitr",
      "en": "Milliliter",
      "id": "supp-numbers-measurements-64",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "عُمْق",
      "tr": "ʿumq",
      "en": "Depth",
      "id": "supp-numbers-measurements-71",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَقِيسُ",
      "tr": "aqīsu",
      "en": "I measure",
      "id": "supp-numbers-measurements-72",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "قِيَاس",
      "tr": "qiyās",
      "en": "Measurement",
      "id": "supp-numbers-measurements-73",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "شَرِيط قِيَاس",
      "tr": "sharīṭ qiyās",
      "en": "Measuring tape",
      "id": "supp-numbers-measurements-74",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُسْتَطِيل",
      "tr": "mustaṭīl",
      "en": "Rectangular",
      "id": "supp-numbers-measurements-78",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "دَائِرِيّ",
      "tr": "dāʾiriyy",
      "en": "Circular; round",
      "id": "supp-numbers-measurements-79",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُثَلَّث",
      "tr": "muthallath",
      "en": "Triangle; triangular",
      "id": "supp-numbers-measurements-80",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَصْغَر",
      "tr": "aṣghar",
      "en": "Smaller; smallest",
      "id": "supp-numbers-measurements-84",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَخَفّ",
      "tr": "akhaff",
      "en": "Lighter",
      "id": "supp-numbers-measurements-89",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَثْقَل",
      "tr": "athqal",
      "en": "Heavier",
      "id": "supp-numbers-measurements-90",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "رَقِيق",
      "tr": "raqīq",
      "en": "Thin",
      "id": "supp-numbers-measurements-92",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "تَقْرِيبًا",
      "tr": "taqrīban",
      "en": "Approximately",
      "id": "supp-numbers-measurements-94",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "زُجَاج",
      "tr": "zujāj",
      "en": "Glass (material)",
      "id": "supp-numbers-measurements-98",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "بَنَادُورَة",
      "tr": "banādūra",
      "en": "Tomatoes (regional)",
      "id": "supp-numbers-measurements-103",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-restaurants-cafes-34",
      "ar": "خِيَار",
      "en": "Cucumber",
      "tr": "khiyār",
      "source": "Supplementary · Introduced in Restaurants & Cafes"
    },
    {
      "id": "supp-restaurants-cafes-17",
      "ar": "جُبْن",
      "en": "Cheese",
      "tr": "jubn",
      "source": "Supplementary · Introduced in Restaurants & Cafes"
    },
    {
      "ar": "سِعْر أَصْلِيّ",
      "tr": "siʿr aṣliyy",
      "en": "Original price",
      "id": "supp-numbers-measurements-107",
      "source": "MoSA FAST supplementary"
    }
  ]
},
{
  "id": "time",
  "title": "Time",
  "arabic": "الْوَقْتُ",
  "other": "Man",
  "role": "Clerk",
  "partnerVoice": "male",
  "sections": [
    {
      "title": "Telling the time",
      "arabic": "مَعْرِفَةُ السَّاعَةِ",
      "role": "Passerby",
      "lines": [
        {
          "speaker": "james",
          "ar": "لَوْ سَمَحْتَ، كَمِ السَّاعَةُ الْآنَ؟",
          "en": "Excuse me, what time is it now?"
        },
        {
          "speaker": "other",
          "ar": "السَّاعَةُ التَّاسِعَةُ وَالرُّبْعُ.",
          "en": "It's quarter past nine."
        },
        {
          "speaker": "james",
          "ar": "مَتَى يَبْدَأُ الدَّرْسُ؟",
          "en": "When does the lesson start?"
        },
        {
          "speaker": "other",
          "ar": "فِي السَّاعَةِ التَّاسِعَةِ وَالنِّصْفِ.",
          "en": "At half past nine."
        },
        {
          "speaker": "james",
          "ar": "وَمَتَى يَنْتَهِي؟",
          "en": "And when does it end?"
        },
        {
          "speaker": "other",
          "ar": "فِي السَّاعَةِ الْحَادِيَةَ عَشْرَةَ إِلَّا رُبْعًا.",
          "en": "At quarter to eleven."
        }
      ]
    },
    {
      "title": "Parts of the day",
      "arabic": "أَوْقَاتُ الْيَوْمِ",
      "role": "Hotel employee",
      "lines": [
        {
          "speaker": "james",
          "ar": "هَلْ يَفْتَحُ الْمَطْعَمُ فِي الصَّبَاحِ؟",
          "en": "Does the restaurant open in the morning?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، بَعْدَ شُرُوقِ الشَّمْسِ.",
          "en": "Yes, after sunrise."
        },
        {
          "speaker": "james",
          "ar": "هَلْ تُقَدِّمُونَ الْغَدَاءَ عِنْدَ الظُّهْرِ؟",
          "en": "Do you serve lunch at noon?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، وَالْعَشَاءَ فِي الْمَسَاءِ.",
          "en": "Yes, and dinner in the evening."
        },
        {
          "speaker": "james",
          "ar": "هَلِ الْمَقْهَى مَفْتُوحٌ بَعْدَ غُرُوبِ الشَّمْسِ؟",
          "en": "Is the café open after sunset?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، حَتَّى مُنْتَصَفِ اللَّيْلِ.",
          "en": "Yes, until midnight."
        }
      ]
    },
    {
      "title": "Days, months & dates",
      "arabic": "الْأَيَّامُ وَالشُّهُورُ وَالتَّوَارِيخُ",
      "role": "Friend",
      "lines": [
        {
          "speaker": "other",
          "ar": "مَا تَارِيخُ الْيَوْمِ؟",
          "en": "What's today's date?"
        },
        {
          "speaker": "james",
          "ar": "الْيَوْمُ الثَّلَاثَاءُ، السَّادِسُ عَشَرَ مِنْ يُونْيُو.",
          "en": "Today is Tuesday, the sixteenth of June."
        },
        {
          "speaker": "other",
          "ar": "هَلْ هَذَا تَارِيخُ عِيدِ مِيلَادِكَ؟",
          "en": "Is that your birthday?"
        },
        {
          "speaker": "james",
          "ar": "نَعَمْ، وُلِدْتُ فِي سَنَةِ أَلْفٍ وَتِسْعِمِئَةٍ وَثَمَانِيَةٍ وَتِسْعِينَ.",
          "en": "Yes, I was born in 1998."
        },
        {
          "speaker": "other",
          "ar": "مَتَى سَتَحْتَفِلُ بِعِيدِ مِيلَادِكَ؟",
          "en": "When will you celebrate your birthday?"
        },
        {
          "speaker": "james",
          "ar": "يَوْمَ السَّبْتِ الْقَادِمِ، مَعَ عَائِلَتِي.",
          "en": "Next Saturday, with my family."
        },
        {
          "speaker": "other",
          "ar": "نُسَمِّي شَهْرَ يُونْيُو حَزِيرَانَ هُنَا.",
          "en": "Here we call the month of June Ḥazīrān."
        },
        {
          "speaker": "james",
          "ar": "وَهَلْ تُسَمُّونَ شَهْرَ يُولْيُو تَمُّوزَ؟",
          "en": "And do you call the month of July Tammūz?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ. وَشَهْرُ أَغُسْطُسَ هُوَ آبُ.",
          "en": "Yes. And August is Āb."
        }
      ]
    },
    {
      "title": "Opening hours & schedules",
      "arabic": "مَوَاعِيدُ الْفَتْحِ وَالْإِغْلَاقِ",
      "role": "Museum employee",
      "lines": [
        {
          "speaker": "james",
          "ar": "مَتَى يَفْتَحُ الْمَتْحَفُ؟",
          "en": "When does the museum open?"
        },
        {
          "speaker": "other",
          "ar": "يَفْتَحُ مِنَ السَّاعَةِ التَّاسِعَةِ صَبَاحًا.",
          "en": "It opens at nine in the morning."
        },
        {
          "speaker": "james",
          "ar": "وَمَتَى يُغْلِقُ؟",
          "en": "And when does it close?"
        },
        {
          "speaker": "other",
          "ar": "فِي السَّاعَةِ الْخَامِسَةِ مَسَاءً.",
          "en": "At five in the evening."
        },
        {
          "speaker": "james",
          "ar": "هَلْ هُوَ مَفْتُوحٌ كُلَّ يَوْمٍ؟",
          "en": "Is it open every day?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، بِاسْتِثْنَاءِ يَوْمِ الْإِثْنَيْنِ.",
          "en": "Yes, except Monday."
        }
      ]
    },
    {
      "title": "Duration & waiting",
      "arabic": "الْمُدَّةُ وَالِانْتِظَارُ",
      "role": "Hotel receptionist",
      "lines": [
        {
          "speaker": "james",
          "ar": "مُنْذُ مَتَى تَعْمَلُ هُنَا؟",
          "en": "How long have you worked here?"
        },
        {
          "speaker": "other",
          "ar": "أَعْمَلُ هُنَا مُنْذُ ثَلَاثِ سَنَوَاتٍ.",
          "en": "I've worked here for three years."
        },
        {
          "speaker": "james",
          "ar": "كَمْ سَيَسْتَغْرِقُ وُصُولُ سَيَّارَةِ الْأُجْرَةِ؟",
          "en": "How long will it take for the taxi to arrive?"
        },
        {
          "speaker": "other",
          "ar": "سَتَصِلُ بَعْدَ عِشْرِينَ دَقِيقَةً.",
          "en": "It will arrive in twenty minutes."
        },
        {
          "speaker": "james",
          "ar": "عِنْدِي مَوْعِدٌ، وَلَا أُرِيدُ أَنْ أَتَأَخَّرَ.",
          "en": "I have an appointment and don't want to be late."
        },
        {
          "speaker": "other",
          "ar": "إِذًا، سَأَطْلُبُهَا الْآنَ. انْتَظِرْ هُنَا، مِنْ فَضْلِكَ.",
          "en": "Then I'll request it now. Please wait here."
        }
      ]
    },
    {
      "title": "Frequency & relative time",
      "arabic": "التَّكْرَارُ وَالتَّعْبِيرُ عَنِ الزَّمَنِ",
      "role": "Friend",
      "lines": [
        {
          "speaker": "other",
          "ar": "كَمْ مَرَّةً تُسَافِرُ فِي السَّنَةِ؟",
          "en": "How many times do you travel per year?"
        },
        {
          "speaker": "james",
          "ar": "عَادَةً مَرَّتَيْنِ أَوْ ثَلَاثَ مَرَّاتٍ.",
          "en": "Usually two or three times."
        },
        {
          "speaker": "other",
          "ar": "هَلْ سَافَرْتَ إِلَى هُنَا الْعَامَ الْمَاضِيَ؟",
          "en": "Did you travel here last year?"
        },
        {
          "speaker": "james",
          "ar": "لَا، وَصَلْتُ أَمْسِ، وَسَأُغَادِرُ الْأُسْبُوعَ الْقَادِمَ.",
          "en": "No, I arrived yesterday and will leave next week."
        },
        {
          "speaker": "other",
          "ar": "هَلْ تَزُورُ الْمَتَاحِفَ غَالِبًا؟",
          "en": "Do you often visit museums?"
        },
        {
          "speaker": "james",
          "ar": "نَعَمْ، وَأَحْيَانًا أَذْهَبُ إِلَى الْمَسْرَحِ أَيْضًا.",
          "en": "Yes, and sometimes I also go to the theater."
        }
      ]
    }
  ],
  "note": "Fictional schedules and dates for language practice.",
  "core": [
    {
      "id": "madina-book2-332",
      "ar": "وَقْت",
      "en": "time",
      "tr": "waqt",
      "source": "Madina Book 2"
    },
    {
      "id": "ak2-c5-20",
      "ar": "زَمَن",
      "en": "Time",
      "tr": "zaman",
      "source": "Shared Words · Al-Kitaab Part 2 · Ch. 5"
    },
    {
      "id": "mango-c9-10",
      "ar": "ساعَة",
      "en": "hour",
      "tr": "sāʿa",
      "source": "Mango MSA · Ch. 9"
    },
    {
      "id": "madina-book1-172",
      "ar": "دَقِيقَة",
      "en": "minute",
      "tr": "daqīqa",
      "source": "Madina Book 1"
    },
    {
      "id": "madina-book2-283",
      "ar": "ثَانِيَة",
      "en": "second (unit of time)",
      "tr": "thāniya",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book1-107",
      "ar": "نِصْف",
      "en": "half",
      "tr": "niṣf",
      "source": "Madina Book 1"
    },
    {
      "id": "remaining-a1-quarter",
      "ar": "رُبْع",
      "en": "quarter",
      "tr": "rubʿ",
      "source": "Remaining A1"
    },
    {
      "id": "madina-book2-79",
      "ar": "إِلَّا",
      "en": "except",
      "tr": "illā",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-203",
      "ar": "صَبَاح",
      "en": "morning",
      "tr": "ṣabāḥ",
      "source": "Shared Words · Madina Book 2"
    },
    {
      "id": "mango-c14-12",
      "ar": "صَبَاحًا",
      "en": "a.m.",
      "tr": "ṣabāḥan",
      "source": "Mango MSA · Ch. 14"
    },
    {
      "id": "ak-c9-22",
      "ar": "الظُّهْر",
      "en": "noon",
      "tr": "al-ẓuhr",
      "source": "Al-Kitaab Part 1 · Ch. 9"
    },
    {
      "id": "ak-c9-23",
      "ar": "بَعْدَ الظُّهْر",
      "en": "afternoon",
      "tr": "baʿda al-ẓuhr",
      "source": "Al-Kitaab Part 1 · Ch. 9"
    },
    {
      "id": "c2-19",
      "ar": "المَسَاء",
      "en": "evening",
      "tr": "al-masāʾ",
      "source": "Al-Kitaab Part 1 · Ch. 2"
    },
    {
      "id": "mango-c14-20",
      "ar": "مَسَاءً",
      "en": "p.m.",
      "tr": "masāʾan",
      "source": "Mango MSA · Ch. 14"
    },
    {
      "id": "madina-book2-213",
      "ar": "لَيْل",
      "en": "night",
      "tr": "layl",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-194",
      "ar": "مُنْتَصَفُ اللَّيْلِ",
      "en": "midnight",
      "tr": "muntaṣafu l-layli",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-63",
      "ar": "فَجْر",
      "en": "dawn",
      "tr": "fajr",
      "source": "Madina Book 2"
    },
    {
      "id": "c2-18",
      "ar": "النَّهَار",
      "en": "daytime",
      "tr": "al-nahār",
      "source": "Al-Kitaab Part 1 · Ch. 2"
    },
    {
      "id": "ak-c6-14",
      "ar": "يَوْم",
      "en": "day",
      "tr": "yawm",
      "source": "Al-Kitaab Part 1 · Ch. 6"
    },
    {
      "id": "ak-c6-12",
      "ar": "أُسْبوع",
      "en": "week",
      "tr": "usbūʿ",
      "source": "Al-Kitaab Part 1 · Ch. 6"
    },
    {
      "id": "madina-book1-174",
      "ar": "شَهْر",
      "en": "month",
      "tr": "shahr",
      "source": "Madina Book 1"
    },
    {
      "id": "madina-book1-300",
      "ar": "سَنَة",
      "en": "year",
      "tr": "sana",
      "source": "Madina Book 1"
    },
    {
      "id": "ak2-c2-16",
      "ar": "عَام",
      "en": "Year",
      "tr": "ʿām",
      "source": "Shared Words · Al-Kitaab Part 2 · Ch. 2"
    },
    {
      "id": "ak2-c6-31",
      "ar": "تَارِيخ",
      "en": "Date",
      "tr": "tārīkh",
      "source": "Al-Kitaab Part 2 · Ch. 6"
    },
    {
      "id": "mango-c12-28",
      "ar": "التَّقْوِيم",
      "en": "the calendar",
      "tr": "at-taqwīm",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c13-20",
      "ar": "الأَحَد",
      "en": "Sunday",
      "tr": "al-aḥad",
      "source": "Mango MSA · Ch. 13"
    },
    {
      "id": "mango-c13-21",
      "ar": "الاِثْنَيْن",
      "en": "Monday",
      "tr": "al-ithnayn",
      "source": "Mango MSA · Ch. 13"
    },
    {
      "id": "mango-c13-22",
      "ar": "الثُّلَاثَاء",
      "en": "Tuesday",
      "tr": "ath-thulāthāʾ",
      "source": "Mango MSA · Ch. 13"
    },
    {
      "id": "mango-c13-23",
      "ar": "الأَرْبِعَاء",
      "en": "Wednesday",
      "tr": "al-arbiʿāʾ",
      "source": "Mango MSA · Ch. 13"
    },
    {
      "id": "mango-c13-24",
      "ar": "الخَمِيس",
      "en": "Thursday",
      "tr": "al-khamīs",
      "source": "Mango MSA · Ch. 13"
    },
    {
      "id": "mango-c13-25",
      "ar": "الجُمُعَة",
      "en": "Friday",
      "tr": "al-jumʿa",
      "source": "Mango MSA · Ch. 13"
    },
    {
      "id": "mango-c13-26",
      "ar": "السَّبْت",
      "en": "Saturday",
      "tr": "as-sabt",
      "source": "Mango MSA · Ch. 13"
    },
    {
      "id": "mango-c12-month-1-egypt",
      "ar": "يَنَايِر",
      "en": "January (Egyptian name)",
      "tr": "yanāyir",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-2-egypt",
      "ar": "فِبْرَايِر",
      "en": "February (Egyptian name)",
      "tr": "fibrāyir",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-3-egypt",
      "ar": "مَارِس",
      "en": "March (Egyptian name)",
      "tr": "māris",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-4-egypt",
      "ar": "أَبْرِيل",
      "en": "April (Egyptian name)",
      "tr": "abrīl",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-5-egypt",
      "ar": "مَايُو",
      "en": "May (Egyptian name)",
      "tr": "māyū",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-6-egypt",
      "ar": "يُونْيُو",
      "en": "June (Egyptian name)",
      "tr": "yūnyū",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-7-egypt",
      "ar": "يُولْيُو",
      "en": "July (Egyptian name)",
      "tr": "yūlyū",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-8-egypt",
      "ar": "أَغُسْطُس",
      "en": "August (Egyptian name)",
      "tr": "aghusṭus",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-9-egypt",
      "ar": "سِبْتَمْبَر",
      "en": "September (Egyptian name)",
      "tr": "sibtambar",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-10-egypt",
      "ar": "أُكْتُوبَر",
      "en": "October (Egyptian name)",
      "tr": "uktūbar",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-11-egypt",
      "ar": "نُوفَمْبَر",
      "en": "November (Egyptian name)",
      "tr": "nūfambar",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-12-egypt",
      "ar": "دِيسَمْبَر",
      "en": "December (Egyptian name)",
      "tr": "dīsambar",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-1-levant",
      "ar": "كَانُون الثَّانِي",
      "en": "January (Levant / Iraq name)",
      "tr": "kānūn ath-thānī",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-2-levant",
      "ar": "شُبَاط",
      "en": "February (Levant / Iraq name)",
      "tr": "shubāṭ",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-3-levant",
      "ar": "آذَار",
      "en": "March (Levant / Iraq name)",
      "tr": "ādhār",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-4-levant",
      "ar": "نَيْسَان",
      "en": "April (Levant / Iraq name)",
      "tr": "naysān",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-5-levant",
      "ar": "أَيَّار",
      "en": "May (Levant / Iraq name)",
      "tr": "ayyār",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-6-levant",
      "ar": "حَزِيرَان",
      "en": "June (Levant / Iraq name)",
      "tr": "ḥazīrān",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-7-levant",
      "ar": "تَمُّوز",
      "en": "July (Levant / Iraq name)",
      "tr": "tammūz",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-8-levant",
      "ar": "آب",
      "en": "August (Levant / Iraq name)",
      "tr": "āb",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-9-levant",
      "ar": "أَيْلُول",
      "en": "September (Levant / Iraq name)",
      "tr": "aylūl",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-10-levant",
      "ar": "تِشْرِين الأَوَّل",
      "en": "October (Levant / Iraq name)",
      "tr": "tishrīn al-awwal",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-11-levant",
      "ar": "تِشْرِين الثَّانِي",
      "en": "November (Levant / Iraq name)",
      "tr": "tishrīn ath-thānī",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c12-month-12-levant",
      "ar": "كَانُون الأَوَّل",
      "en": "December (Levant / Iraq name)",
      "tr": "kānūn al-awwal",
      "source": "Mango MSA · Ch. 12"
    },
    {
      "id": "mango-c13-2",
      "ar": "عِيد مِيلَاد",
      "en": "birthday",
      "tr": "ʿīd mīlād",
      "source": "Mango MSA · Ch. 13"
    },
    {
      "id": "madina-book2-405",
      "ar": "أَفْتَحُ",
      "en": "I open",
      "tr": "aftaḥu",
      "source": "Shared Words · Madina (Book 2)"
    },
    {
      "id": "mango-c9-5",
      "ar": "مَفْتُوح",
      "en": "open",
      "tr": "maftūḥ",
      "source": "Mango MSA · Ch. 9"
    },
    {
      "id": "madina-book1-46",
      "ar": "مُغْلَق",
      "en": "closed, shut",
      "tr": "mughlaq",
      "source": "Madina Book 1"
    },
    {
      "id": "madina-book2-346",
      "ar": "أَبْدَأُ",
      "en": "I begin",
      "tr": "abdaʾu",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-368",
      "ar": "أَنْتَهِي",
      "en": "I finish; I come to an end",
      "tr": "antahī",
      "source": "Shared Words · Madina Book 2"
    },
    {
      "id": "ak-c10-28",
      "ar": "مَوْعِد",
      "en": "appointment",
      "tr": "mawʿid",
      "source": "Al-Kitaab Part 1 · Ch. 10"
    },
    {
      "id": "ak2-c7-31",
      "ar": "مُدَّة",
      "en": "Period (of time)",
      "tr": "mudda",
      "source": "Shared Words · Al-Kitaab Part 2 · Ch. 7"
    },
    {
      "id": "madina-book2-290",
      "ar": "مُنْذُ",
      "en": "since",
      "tr": "mundhu",
      "source": "Madina Book 2"
    },
    {
      "id": "mango-c8-34",
      "ar": "قَبْلَ",
      "en": "before",
      "tr": "qabla",
      "source": "Mango MSA · Ch. 8"
    },
    {
      "id": "ak-c6-1",
      "ar": "بَعْدَ",
      "en": "after",
      "tr": "baʿda",
      "source": "Al-Kitaab Part 1 · Ch. 6"
    },
    {
      "id": "remaining-a1-wait",
      "ar": "أَنْتَظِرُ",
      "en": "I wait",
      "tr": "antaẓiru",
      "source": "Remaining A1"
    },
    {
      "id": "mango-c11-5",
      "ar": "مُبَكِّرًا",
      "en": "early",
      "tr": "mubakkiran",
      "source": "Mango MSA · Ch. 11"
    },
    {
      "id": "c2-16",
      "ar": "اليَوْم",
      "en": "today",
      "tr": "al-yawm",
      "source": "Al-Kitaab Part 1 · Ch. 2"
    },
    {
      "id": "c4-23",
      "ar": "أَمْسِ",
      "en": "yesterday",
      "tr": "amsi",
      "source": "Al-Kitaab Part 1 · Ch. 4"
    },
    {
      "id": "c2-17",
      "ar": "غَدًا",
      "en": "tomorrow",
      "tr": "ghadan",
      "source": "Al-Kitaab Part 1 · Ch. 2"
    },
    {
      "id": "madina-book1-186",
      "ar": "الْآنَ",
      "en": "now, just now",
      "tr": "al-āna",
      "source": "Madina Book 1"
    },
    {
      "id": "mango-c11-22",
      "ar": "لَاحِقًا",
      "en": "later",
      "tr": "lāḥiqan",
      "source": "Mango MSA · Ch. 11"
    },
    {
      "id": "madina-book2-56",
      "ar": "قَادِم",
      "en": "coming",
      "tr": "qādim",
      "source": "Madina Book 2"
    },
    {
      "id": "ak-c11-24",
      "ar": "مَرَّة",
      "en": "once; one time",
      "tr": "marra",
      "source": "Al-Kitaab Part 1 · Ch. 11"
    },
    {
      "id": "remaining-a1-twice",
      "ar": "مَرَّتَيْن",
      "en": "twice",
      "tr": "marratayn",
      "source": "Remaining A1"
    },
    {
      "id": "madina-book2-13",
      "ar": "دَائِمًا",
      "en": "always",
      "tr": "dāʾiman",
      "source": "Madina Book 2"
    },
    {
      "id": "ak-c10-15",
      "ar": "عادَةً",
      "en": "usually",
      "tr": "ʿādatan",
      "source": "Al-Kitaab Part 1 · Ch. 10"
    },
    {
      "id": "madina-book2-298",
      "ar": "أَحْيَانًا",
      "en": "sometimes",
      "tr": "aḥyānan",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-210",
      "ar": "أَبَدًا",
      "en": "never (emphasize future negative)",
      "tr": "abadan",
      "source": "Madina Book 2"
    },
    {
      "id": "ak2-c5-24",
      "ar": "أُغَادِرُ",
      "en": "I leave, depart",
      "tr": "ughādiru",
      "source": "Al-Kitaab Part 2 · Ch. 5"
    }
  ],
  "supplemental": [
    {
      "ar": "كَمِ السَّاعَةُ؟",
      "tr": "kami s-sāʿa?",
      "en": "What time is it?",
      "id": "supp-time-5",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "شُرُوق الشَّمْس",
      "tr": "shurūq ash-shams",
      "en": "Sunrise",
      "id": "supp-time-18",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "غُرُوب الشَّمْس",
      "tr": "ghurūb ash-shams",
      "en": "Sunset",
      "id": "supp-time-19",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أُغْلِقُ",
      "tr": "ughliqu",
      "en": "I close",
      "id": "supp-time-61",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "جَدْوَل",
      "tr": "jadwal",
      "en": "Schedule; table",
      "id": "supp-time-66",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-taxi-rideshare-10",
      "ar": "يَسْتَغْرِقُ",
      "en": "It takes (time)",
      "tr": "yastaghriqu",
      "source": "Supplementary · Introduced in Taxi & Rideshare"
    },
    {
      "ar": "مُتَأَخِّرًا",
      "tr": "mutaʾakhkhiran",
      "en": "Late",
      "id": "supp-time-75",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَتَأَخَّرُ",
      "tr": "ataʾakhkharu",
      "en": "I am late",
      "id": "supp-time-76",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "حَالًا",
      "tr": "ḥālan",
      "en": "Immediately; right now",
      "id": "supp-time-81",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَاضٍ",
      "tr": "māḍin",
      "en": "Past; previous",
      "id": "supp-time-83",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "حَدِيثًا",
      "tr": "ḥadīthan",
      "en": "Recently",
      "id": "supp-time-85",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "غَالِبًا",
      "tr": "ghāliban",
      "en": "Often",
      "id": "supp-time-90",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "نَادِرًا",
      "tr": "nādiran",
      "en": "Rarely",
      "id": "supp-time-92",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "كُلَّ يَوْمٍ",
      "tr": "kulla yawmin",
      "en": "Every day",
      "id": "supp-time-94",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "بِاسْتِثْنَاءِ",
      "tr": "bistithnāʾi",
      "en": "Except for",
      "id": "supp-time-95",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَحْتَفِلُ بِـ",
      "tr": "aḥtafilu bi-",
      "en": "I celebrate",
      "id": "supp-time-97",
      "source": "MoSA FAST supplementary"
    }
  ]
},
{
  "id": "safety",
  "title": "Safety",
  "arabic": "السَّلَامَةُ",
  "other": "Man",
  "role": "Local resident",
  "partnerVoice": "male",
  "sections": [
    {
      "title": "Asking about personal safety",
      "arabic": "السُّؤَالُ عَنِ السَّلَامَةِ الشَّخْصِيَّةِ",
      "role": "Local resident",
      "lines": [
        {
          "speaker": "james",
          "ar": "هَلْ هَذِهِ الْمِنْطَقَةُ آمِنَةٌ؟",
          "en": "Is this area safe?"
        },
        {
          "speaker": "other",
          "ar": "هَذَا الشَّارِعُ مُزْدَحِمٌ فِي النَّهَارِ.",
          "en": "This street is busy during the day."
        },
        {
          "speaker": "james",
          "ar": "وَهَلْ يُوجَدُ نَاسٌ هُنَا فِي اللَّيْلِ؟",
          "en": "And are there people here at night?"
        },
        {
          "speaker": "other",
          "ar": "يُغْلِقُ كَثِيرٌ مِنَ الْمَحَلَّاتِ فِي الْمَسَاءِ.",
          "en": "Many shops close in the evening."
        },
        {
          "speaker": "james",
          "ar": "هَلْ يُمْكِنُكَ أَنْ تَدُلَّنِي عَلَى شَارِعٍ مُضَاءٍ؟",
          "en": "Could you direct me to a well-lit street?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، الشَّارِعُ الرَّئِيسِيُّ هُنَاكَ.",
          "en": "Yes, the main street is over there."
        }
      ]
    },
    {
      "title": "Warnings & precautions",
      "arabic": "التَّحْذِيرَاتُ وَالِاحْتِيَاطَاتُ",
      "role": "Security employee",
      "lines": [
        {
          "speaker": "james",
          "ar": "مَا مَعْنَى هَذِهِ اللَّافِتَةِ؟",
          "en": "What does this sign mean?"
        },
        {
          "speaker": "other",
          "ar": "مَكْتُوبٌ عَلَيْهَا «خَطَرٌ، مَمْنُوعُ الدُّخُولِ».",
          "en": "It says “Danger, no entry.”"
        },
        {
          "speaker": "james",
          "ar": "لِمَاذَا يُمْنَعُ الدُّخُولُ؟",
          "en": "Why is entry prohibited?"
        },
        {
          "speaker": "other",
          "ar": "هُنَاكَ أَعْمَالُ صِيَانَةٍ فِي الدَّاخِلِ.",
          "en": "There is maintenance work inside."
        },
        {
          "speaker": "james",
          "ar": "هَلْ هُنَاكَ مَدْخَلٌ آخَرُ مَسْمُوحٌ بِهِ؟",
          "en": "Is there another entrance that is permitted?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، اتَّبِعِ اللَّافِتَاتِ إِلَى الْمَدْخَلِ الرَّئِيسِيِّ.",
          "en": "Yes, follow the signs to the main entrance."
        }
      ]
    },
    {
      "title": "Requesting emergency assistance",
      "arabic": "طَلَبُ الْمُسَاعَدَةِ الطَّارِئَةِ",
      "role": "Emergency operator",
      "lines": [
        {
          "speaker": "james",
          "ar": "مِنْ فَضْلِكَ، أَحْتَاجُ إِلَى مُسَاعَدَةٍ عَاجِلَةٍ.",
          "en": "Please, I need urgent help."
        },
        {
          "speaker": "other",
          "ar": "مَا الَّذِي حَدَثَ؟",
          "en": "What happened?"
        },
        {
          "speaker": "james",
          "ar": "هُنَاكَ حَادِثٌ فِي الشَّارِعِ.",
          "en": "There is an accident in the street."
        },
        {
          "speaker": "other",
          "ar": "مَا مَوْقِعُكَ بِالضَّبْطِ؟",
          "en": "What is your exact location?"
        },
        {
          "speaker": "james",
          "ar": "أَنَا أَمَامَ الْمَتْحَفِ، بِجَانِبِ الْمَدْخَلِ.",
          "en": "I'm in front of the museum, beside the entrance."
        },
        {
          "speaker": "other",
          "ar": "فَهِمْتُ. هَلْ يُوجَدُ أَحَدٌ مُصَابٌ؟",
          "en": "I understand. Is anyone injured?"
        },
        {
          "speaker": "james",
          "ar": "لَا أَعْرِفُ. هَلْ يُمْكِنُكُمْ إِرْسَالُ الْمُسَاعَدَةِ؟",
          "en": "I don't know. Could you send help?"
        },
        {
          "speaker": "other",
          "ar": "سَنُرْسِلُ الْمُسَاعَدَةَ.",
          "en": "We will send help."
        }
      ]
    },
    {
      "title": "Helping another person",
      "arabic": "مُسَاعَدَةُ شَخْصٍ آخَرَ",
      "role": "Passerby",
      "lines": [
        {
          "speaker": "james",
          "ar": "هَلْ أَنْتَ بِخَيْرٍ؟ هَلْ تَحْتَاجُ إِلَى مُسَاعَدَةٍ؟",
          "en": "Are you all right? Do you need help?"
        },
        {
          "speaker": "other",
          "ar": "لَسْتُ بِخَيْرٍ. أَشْعُرُ بِالدُّوَارِ.",
          "en": "I'm not well. I feel dizzy."
        },
        {
          "speaker": "james",
          "ar": "هَلْ تُرِيدُ أَنْ أَتَّصِلَ بِشَخْصٍ مِنْ عَائِلَتِكَ؟",
          "en": "Would you like me to call someone in your family?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، مِنْ فَضْلِكَ.",
          "en": "Yes, please."
        },
        {
          "speaker": "james",
          "ar": "هَلْ تُرِيدُ أَنْ أَطْلُبَ مُسَاعَدَةً طِبِّيَّةً؟",
          "en": "Would you like me to request medical help?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، شُكْرًا لَكَ.",
          "en": "Yes, thank you."
        }
      ]
    },
    {
      "title": "Fire & evacuation",
      "arabic": "الْحَرِيقُ وَالْإِخْلَاءُ",
      "role": "Hotel employee",
      "lines": [
        {
          "speaker": "james",
          "ar": "مَا هَذَا الصَّوْتُ؟",
          "en": "What is that sound?"
        },
        {
          "speaker": "other",
          "ar": "إِنَّهُ صَوْتُ جِهَازِ الْإِنْذَارِ.",
          "en": "It's the alarm."
        },
        {
          "speaker": "james",
          "ar": "هَلْ هُنَاكَ حَرِيقٌ؟",
          "en": "Is there a fire?"
        },
        {
          "speaker": "other",
          "ar": "مِنْ فَضْلِكَ، اتَّبِعْ تَعْلِيمَاتِ الْإِخْلَاءِ.",
          "en": "Please follow the evacuation instructions."
        },
        {
          "speaker": "james",
          "ar": "أَيْنَ مَخْرَجُ الطَّوَارِئِ؟",
          "en": "Where is the emergency exit?"
        },
        {
          "speaker": "other",
          "ar": "هُنَاكَ لَافِتَةٌ خَضْرَاءُ تُشِيرُ إِلَى الْمَخْرَجِ.",
          "en": "There is a green sign pointing to the exit."
        }
      ]
    },
    {
      "title": "Unexpected situations",
      "arabic": "مَوَاقِفُ غَيْرُ مُتَوَقَّعَةٍ",
      "role": "Tourist information employee",
      "lines": [
        {
          "speaker": "james",
          "ar": "لَا أَسْتَطِيعُ أَنْ أَجِدَ صَدِيقِي.",
          "en": "I can't find my friend."
        },
        {
          "speaker": "other",
          "ar": "مَتَى رَأَيْتَهُ آخِرَ مَرَّةٍ؟",
          "en": "When did you last see him?"
        },
        {
          "speaker": "james",
          "ar": "مُنْذُ نِصْفِ سَاعَةٍ، عِنْدَ مَدْخَلِ السُّوقِ.",
          "en": "Half an hour ago, at the market entrance."
        },
        {
          "speaker": "other",
          "ar": "هَلْ حَاوَلْتَ الِاتِّصَالَ بِهِ؟",
          "en": "Have you tried calling him?"
        },
        {
          "speaker": "james",
          "ar": "نَعَمْ، لَكِنْ لَا تُوجَدُ إِشَارَةٌ فِي هَاتِفِي.",
          "en": "Yes, but there is no signal on my phone."
        },
        {
          "speaker": "other",
          "ar": "يُمْكِنُنَا الِاتِّصَالُ بِهِ مِنْ هَاتِفِ الْمَكْتَبِ.",
          "en": "We can call him using the office phone."
        }
      ]
    }
  ],
  "note": "Fictional safety-related dialogues for language practice; follow local authorities' instructions in a real emergency.",
  "core": [
    {
      "id": "mango-c1-13",
      "ar": "السَّلامَة",
      "en": "safety",
      "tr": "al-salāma",
      "source": "Mango MSA · Ch. 1"
    },
    {
      "id": "remaining-a2-safe",
      "ar": "آمِن",
      "en": "safe",
      "tr": "āmin",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a2-danger",
      "ar": "خَطَر",
      "en": "danger",
      "tr": "khaṭar",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a1-dangerous",
      "ar": "خَطِير",
      "en": "dangerous",
      "tr": "khaṭīr",
      "source": "Remaining A1"
    },
    {
      "id": "madina-book2-378",
      "ar": "أَخَافُ",
      "en": "I fear; I am afraid",
      "tr": "akhāfu",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-92",
      "ar": "مَمْنُوع",
      "en": "forbidden",
      "tr": "mamnūʿ",
      "source": "Shared Words · Madina Book 2"
    },
    {
      "id": "madina-book2-414",
      "ar": "أَمْنَعُ",
      "en": "I prevent",
      "tr": "amnaʿu",
      "source": "Madina Book 2"
    },
    {
      "id": "remaining-a2-crowded",
      "ar": "مُزْدَحِم",
      "en": "crowded",
      "tr": "muzdaḥim",
      "source": "Remaining A2"
    },
    {
      "id": "mango-c13-17",
      "ar": "هَادِئ",
      "en": "quiet",
      "tr": "hādiʾ",
      "source": "Mango MSA · Ch. 13"
    },
    {
      "id": "madina-book2-62",
      "ar": "مُظْلِم",
      "en": "dark",
      "tr": "muẓlim",
      "source": "Madina Book 2"
    },
    {
      "id": "c1-11",
      "ar": "مِنْطَقَة",
      "en": "area, region",
      "tr": "minṭaqa",
      "source": "Al-Kitaab Part 1 · Ch. 1"
    },
    {
      "id": "ak-c8-34",
      "ar": "مُسَاعَدَة",
      "en": "helping; assistance",
      "tr": "musāʿada",
      "source": "Al-Kitaab Part 1 · Ch. 8"
    },
    {
      "id": "ak-c8-14",
      "ar": "أُساعِدُ",
      "en": "I help",
      "tr": "usāʿidu",
      "source": "Al-Kitaab Part 1 · Ch. 8"
    },
    {
      "id": "mango-c20-24",
      "ar": "عَاجِل",
      "en": "urgent",
      "tr": "ʿājil",
      "source": "Mango MSA · Ch. 20"
    },
    {
      "id": "ak-c7-5",
      "ar": "حادِث",
      "en": "accident",
      "tr": "ḥādith",
      "source": "Al-Kitaab Part 1 · Ch. 7"
    },
    {
      "id": "remaining-a1-happen",
      "ar": "يَحْدُثُ",
      "en": "it happens",
      "tr": "yaḥduthu",
      "source": "Remaining A1"
    },
    {
      "id": "remaining-a2-hurt",
      "ar": "أُؤْلِمُ / مُصَاب",
      "en": "I hurt (cause pain) / hurt (injured)",
      "tr": "uʾlimu / muṣāb",
      "source": "Remaining A2"
    },
    {
      "id": "mango-c20-4-form-2",
      "ar": "إِصَابَة",
      "en": "injury",
      "tr": "iṣāba",
      "source": "Mango MSA · Ch. 20"
    },
    {
      "id": "mango-c20-15",
      "ar": "سَيَّارَة إِسْعَاف",
      "en": "ambulance",
      "tr": "sayyārat isʿāf",
      "source": "Mango MSA · Ch. 20"
    },
    {
      "id": "ak2-c9-20",
      "ar": "الشُّرْطَة",
      "en": "police",
      "tr": "ash-shurṭa",
      "source": "Al-Kitaab Part 2 · Ch. 9"
    },
    {
      "id": "mango-c1-5",
      "ar": "بِخَيْر",
      "en": "fine",
      "tr": "bi-khayr",
      "source": "Mango MSA · Ch. 1"
    },
    {
      "id": "ak-c5-25",
      "ar": "أَشْعُرُ بِـ",
      "en": "I feel; experience",
      "tr": "ashʿuru bi-",
      "source": "Al-Kitaab Part 1 · Ch. 5"
    },
    {
      "id": "ak2-c9-68",
      "ar": "أَتَّصِلُ بِـ",
      "en": "I contact someone",
      "tr": "attaṣilu bi-",
      "source": "Shared Words · Al-Kitaab Part 2 · Ch. 9"
    },
    {
      "id": "ak2-c3-34",
      "ar": "أُرْسِلُ",
      "en": "I send",
      "tr": "ursilu",
      "source": "Al-Kitaab Part 2 · Ch. 3"
    },
    {
      "id": "mango-c4-15",
      "ar": "مَوْقِع",
      "en": "location / site",
      "tr": "mawqiʿ",
      "source": "Mango MSA · Ch. 4"
    },
    {
      "id": "madina-book2-86",
      "ar": "نَار",
      "en": "fire",
      "tr": "nār",
      "source": "Madina Book 2"
    },
    {
      "id": "remaining-a2-smoke",
      "ar": "دُخَان",
      "en": "smoke (noun)",
      "tr": "dukhān",
      "source": "Remaining A2"
    },
    {
      "id": "remaining-a2-instruction",
      "ar": "تَعْلِيمَة / تَعْلِيمَات",
      "en": "instruction",
      "tr": "taʿlīma / taʿlīmāt",
      "source": "Remaining A2"
    },
    {
      "id": "ak2-c10-19",
      "ar": "أُشِيرُ إِلَى",
      "en": "I point to; I indicate",
      "tr": "ushīru ilā",
      "source": "Al-Kitaab Part 2 · Ch. 10"
    },
    {
      "id": "mango-c18-32",
      "ar": "صَوْت",
      "en": "sound",
      "tr": "ṣawt",
      "source": "Mango MSA · Ch. 18"
    },
    {
      "id": "madina-book1-95",
      "ar": "صَدِيق",
      "en": "friend",
      "tr": "ṣadīq",
      "source": "Madina Book 1"
    },
    {
      "id": "madina-book2-379",
      "ar": "أَجِدُ",
      "en": "I find",
      "tr": "ajidu",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-337",
      "ar": "أَحْضُرُ",
      "en": "I attend; I am present",
      "tr": "aḥḍuru",
      "source": "Shared Words · Madina Book 2"
    },
    {
      "id": "mango-c9-12",
      "ar": "أَفْقِدُ",
      "en": "I lose",
      "tr": "afqidu",
      "source": "Mango MSA · Ch. 9"
    },
    {
      "id": "ak2-c5-9",
      "ar": "أُحَاوِلُ",
      "en": "I attempt, try",
      "tr": "uḥāwilu",
      "source": "Shared Words · Al-Kitaab Part 2 · Ch. 5"
    }
  ],
  "supplemental": [
    {
      "ar": "أَمْن",
      "tr": "amn",
      "en": "Security",
      "id": "supp-safety-1",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "حَذَر",
      "tr": "ḥadhar",
      "en": "Caution",
      "id": "supp-safety-6",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "اِنْتَبِهْ",
      "tr": "intabih",
      "en": "Pay attention; be careful",
      "id": "supp-safety-7",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "تَحْذِير",
      "tr": "taḥdhīr",
      "en": "Warning",
      "id": "supp-safety-8",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "احْتِيَاط",
      "tr": "iḥtiyāṭ",
      "en": "Precaution",
      "id": "supp-safety-9",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَسْمُوح بِهِ",
      "tr": "masmūḥ bihi",
      "en": "Permitted",
      "id": "supp-safety-11",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَسْمَحُ بِـ",
      "tr": "asmaḥu bi-",
      "en": "I allow",
      "id": "supp-safety-13",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُضَاء",
      "tr": "muḍāʾ",
      "en": "Well-lit; illuminated",
      "id": "supp-safety-16",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "شَارِع رَئِيسِيّ",
      "tr": "shāriʿ raʾīsiyy",
      "en": "Main street",
      "id": "supp-directions-7",
      "source": "Supplementary · Introduced in Asking for Directions"
    },
    {
      "ar": "طَارِئ",
      "tr": "ṭāriʾ",
      "en": "Emergency; urgent",
      "id": "supp-safety-23",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "حَالَة طَوَارِئ",
      "tr": "ḥālat ṭawāriʾ",
      "en": "Emergency situation",
      "id": "supp-safety-24",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "خَدَمَات الطَّوَارِئ",
      "tr": "khadamāt aṭ-ṭawāriʾ",
      "en": "Emergency services",
      "id": "supp-safety-25",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "جُرْح",
      "tr": "jurḥ",
      "en": "Wound",
      "id": "supp-safety-30",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُسَاعَدَة طِبِّيَّة",
      "tr": "musāʿada ṭibbiyya",
      "en": "Medical assistance",
      "id": "supp-safety-31",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "دُوَار",
      "tr": "duwār",
      "en": "Dizziness",
      "id": "supp-safety-34",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "حَرِيق",
      "tr": "ḥarīq",
      "en": "Fire; blaze",
      "id": "supp-safety-40",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "جِهَاز إِنْذَار",
      "tr": "jihāz indhār",
      "en": "Alarm device",
      "id": "supp-safety-43",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "إِنْذَار",
      "tr": "indhār",
      "en": "Alarm; alert",
      "id": "supp-safety-44",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "إِخْلَاء",
      "tr": "ikhlāʾ",
      "en": "Evacuation",
      "id": "supp-safety-45",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَخْرَج الطَّوَارِئ",
      "tr": "makhraj aṭ-ṭawāriʾ",
      "en": "Emergency exit",
      "id": "supp-safety-47",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "لَافِتَة",
      "tr": "lāfita",
      "en": "Sign",
      "id": "supp-directions-13",
      "source": "Supplementary · Introduced in Asking for Directions"
    },
    {
      "id": "supp-taxi-rideshare-1",
      "ar": "مَدْخَل",
      "en": "Entrance",
      "tr": "madkhal",
      "source": "Supplementary · Introduced in Taxi & Rideshare"
    },
    {
      "id": "supp-hotel-26",
      "ar": "صِيَانَة",
      "en": "Maintenance",
      "tr": "ṣiyāna",
      "source": "Supplementary · Introduced in At the Hotel"
    },
    {
      "ar": "آخِر مَرَّة",
      "tr": "ākhir marra",
      "en": "Last time",
      "id": "supp-safety-54",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "إِشَارَة",
      "tr": "ishāra",
      "en": "Signal; sign",
      "id": "supp-safety-59",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "غَيْر مُتَوَقَّع",
      "tr": "ghayr mutawaqqaʿ",
      "en": "Unexpected",
      "id": "supp-safety-60",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَوْقِف",
      "tr": "mawqif",
      "en": "Situation",
      "id": "supp-safety-61",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَسْؤُول",
      "tr": "masʾūl",
      "en": "Official; responsible person",
      "id": "supp-safety-62",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "حَارِس",
      "tr": "ḥāris",
      "en": "Guard",
      "id": "supp-safety-63",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَطْلُبُ الْمُسَاعَدَةَ",
      "tr": "aṭlubu l-musāʿada",
      "en": "I request help",
      "id": "supp-safety-64",
      "source": "MoSA FAST supplementary"
    }
  ]
},
{
  "id": "pharmacy",
  "title": "Drugstore & Pharmacy",
  "arabic": "الصَّيْدَلِيَّةُ",
  "other": "Man",
  "role": "Pharmacist",
  "partnerVoice": "male",
  "sections": [
    {
      "title": "Purchasing medicine for a cold",
      "arabic": "شِرَاءُ دَوَاءٍ لِنَزْلَةِ بَرْدٍ",
      "role": "Pharmacist",
      "lines": [
        {
          "speaker": "james",
          "ar": "مَرْحَبًا، أُعَانِي مِنْ نَزْلَةِ بَرْدٍ.",
          "en": "Hello, I have a cold."
        },
        {
          "speaker": "other",
          "ar": "مَا الْأَعْرَاضُ الَّتِي تُعَانِي مِنْهَا؟",
          "en": "What symptoms are you experiencing?"
        },
        {
          "speaker": "james",
          "ar": "عِنْدِي سُعَالٌ وَأَلَمٌ فِي الْحَلْقِ وَسَيَلَانٌ فِي الْأَنْفِ.",
          "en": "I have a cough, sore throat and runny nose."
        },
        {
          "speaker": "other",
          "ar": "هَلْ تُعَانِي مِنَ الصُّدَاعِ أَوِ الْحُمَّى؟",
          "en": "Do you have a headache or fever?"
        },
        {
          "speaker": "james",
          "ar": "عِنْدِي صُدَاعٌ، وَلَا أَعْرِفُ إِنْ كَانَتْ عِنْدِي حُمَّى.",
          "en": "I have a headache, and I don't know if I have a fever."
        },
        {
          "speaker": "other",
          "ar": "مُنْذُ مَتَى وَأَنْتَ تَشْعُرُ بِهَذِهِ الْأَعْرَاضِ؟",
          "en": "How long have you had these symptoms?"
        },
        {
          "speaker": "james",
          "ar": "مُنْذُ يَوْمَيْنِ. هَلْ يُمْكِنُكَ أَنْ تُسَاعِدَنِي؟",
          "en": "For two days. Could you help me?"
        },
        {
          "speaker": "other",
          "ar": "سَأَسْأَلُكَ عَنْ حَالَتِكَ الصِّحِّيَّةِ أَوَّلًا.",
          "en": "I'll ask you about your health condition first."
        }
      ]
    },
    {
      "title": "Asking about medication",
      "arabic": "السُّؤَالُ عَنِ الْأَدْوِيَةِ",
      "role": "Pharmacist",
      "lines": [
        {
          "speaker": "james",
          "ar": "هَلْ هَذَا الدَّوَاءُ عَلَى شَكْلِ أَقْرَاصٍ أَمْ شَرَابٍ؟",
          "en": "Is this medicine in the form of tablets or syrup?"
        },
        {
          "speaker": "other",
          "ar": "هَذِهِ الْعُبْوَةُ تَحْتَوِي عَلَى أَقْرَاصٍ.",
          "en": "This package contains tablets."
        },
        {
          "speaker": "james",
          "ar": "وَهَلْ عِنْدَكُمْ كَبْسُولَاتٌ أَوْ قَطَرَاتٌ لِلْأَنْفِ؟",
          "en": "Do you have capsules or nasal drops?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، مَا اسْمُ الدَّوَاءِ الَّذِي تَبْحَثُ عَنْهُ؟",
          "en": "Yes, what is the name of the medicine you are looking for?"
        },
        {
          "speaker": "james",
          "ar": "لَا أَعْرِفُ اسْمَهُ. هَلْ يُمْكِنُكَ أَنْ تَشْرَحَ لِي الْفَرْقَ؟",
          "en": "I don't know its name. Could you explain the difference to me?"
        },
        {
          "speaker": "other",
          "ar": "طَبْعًا، سَنُرَاجِعُ الْأَسْمَاءَ وَالْمُكَوِّنَاتِ مَعًا.",
          "en": "Of course, we'll review the names and ingredients together."
        }
      ]
    },
    {
      "title": "Understanding medication instructions",
      "arabic": "فَهْمُ تَعْلِيمَاتِ الدَّوَاءِ",
      "role": "Pharmacist",
      "lines": [
        {
          "speaker": "james",
          "ar": "مَا الْجُرْعَةُ الْمَكْتُوبَةُ فِي هَذِهِ التَّعْلِيمَاتِ؟",
          "en": "What dose is written in these instructions?"
        },
        {
          "speaker": "other",
          "ar": "هَلْ مَعَكَ وَصْفَةُ الطَّبِيبِ؟",
          "en": "Do you have the doctor's prescription?"
        },
        {
          "speaker": "james",
          "ar": "نَعَمْ. كَمْ مَرَّةً فِي الْيَوْمِ يَجِبُ أَنْ أَتَنَاوَلَ الدَّوَاءَ؟",
          "en": "Yes. How many times a day should I take the medicine?"
        },
        {
          "speaker": "other",
          "ar": "سَأُرَاجِعُ الْوَصْفَةَ وَأَشْرَحُ لَكَ التَّعْلِيمَاتِ.",
          "en": "I'll review the prescription and explain the instructions to you."
        },
        {
          "speaker": "james",
          "ar": "هَلْ يُؤْخَذُ قَبْلَ الطَّعَامِ أَمْ بَعْدَهُ؟ وَهَلْ لَهُ آثَارٌ جَانِبِيَّةٌ؟",
          "en": "Is it taken before or after food? Does it have side effects?"
        },
        {
          "speaker": "other",
          "ar": "هَلْ تَتَنَاوَلُ أَدْوِيَةً أُخْرَى أَوْ لَدَيْكَ حَسَاسِيَّةٌ مِنْ دَوَاءٍ؟",
          "en": "Do you take other medicines or have an allergy to a medicine?"
        },
        {
          "speaker": "james",
          "ar": "هَذِهِ قَائِمَةُ الْأَدْوِيَةِ الَّتِي أَتَنَاوَلُهَا.",
          "en": "Here is a list of the medicines I take."
        },
        {
          "speaker": "other",
          "ar": "شُكْرًا، سَأَتَأَكَّدُ مِنَ التَّعْلِيمَاتِ.",
          "en": "Thanks, I'll check the instructions."
        }
      ]
    },
    {
      "title": "Prescriptions",
      "arabic": "الْوَصَفَاتُ الطِّبِّيَّةُ",
      "role": "Pharmacist",
      "lines": [
        {
          "speaker": "james",
          "ar": "هَذِهِ وَصْفَةٌ مِنَ الطَّبِيبِ. هَلْ هَذَا الدَّوَاءُ مُتَوَفِّرٌ؟",
          "en": "Here's a prescription from the doctor. Is this medicine available?"
        },
        {
          "speaker": "other",
          "ar": "لَحْظَةً، سَأَتَحَقَّقُ مِنَ الْمَخْزُونِ.",
          "en": "One moment, I'll check the stock."
        },
        {
          "speaker": "james",
          "ar": "هَلْ أَحْتَاجُ إِلَى وَصْفَةٍ لِلدَّوَاءِ الْآخَرِ أَيْضًا؟",
          "en": "Do I need a prescription for the other medicine too?"
        },
        {
          "speaker": "other",
          "ar": "سَأَتَحَقَّقُ مِمَّا إِذَا كَانَ يَحْتَاجُ إِلَى وَصْفَةٍ.",
          "en": "I'll check whether it requires one."
        },
        {
          "speaker": "james",
          "ar": "إِذَا لَمْ يَكُنْ مُتَوَفِّرًا، هَلْ يُمْكِنُكُمْ طَلَبُهُ؟",
          "en": "If it's unavailable, can you order it?"
        },
        {
          "speaker": "other",
          "ar": "يُمْكِنُنَا التَّحَقُّقُ مِنْ إِمْكَانِيَّةِ طَلَبِهِ.",
          "en": "We can check whether it can be ordered."
        }
      ]
    },
    {
      "title": "Getting a vaccination",
      "arabic": "الْحُصُولُ عَلَى تَطْعِيمٍ",
      "role": "Pharmacist",
      "lines": [
        {
          "speaker": "james",
          "ar": "هَلْ تُقَدِّمُونَ خِدْمَةَ التَّطْعِيمِ هُنَا؟",
          "en": "Do you offer vaccination services here?"
        },
        {
          "speaker": "other",
          "ar": "أَيُّ لِقَاحٍ تُرِيدُ أَنْ تَسْأَلَ عَنْهُ؟",
          "en": "Which vaccine would you like to ask about?"
        },
        {
          "speaker": "james",
          "ar": "لِقَاحُ الْإِنْفِلُوَنْزَا. هَلْ أَحْتَاجُ إِلَى مَوْعِدٍ؟",
          "en": "The influenza vaccine. Do I need an appointment?"
        },
        {
          "speaker": "other",
          "ar": "سَأَتَحَقَّقُ مِنَ الْمَوَاعِيدِ وَمَكَانِ تَقْدِيمِ الْخِدْمَةِ.",
          "en": "I'll check the appointment times and service location."
        },
        {
          "speaker": "james",
          "ar": "مَعِي سِجِلُّ التَّطْعِيمَاتِ السَّابِقَةِ.",
          "en": "I have my previous vaccination record."
        },
        {
          "speaker": "other",
          "ar": "هَلْ يُمْكِنُكَ أَنْ تُرِيَنِيهِ؟",
          "en": "Could you show it to me?"
        },
        {
          "speaker": "james",
          "ar": "طَبْعًا. وَهَلْ يُمْكِنُنِي الْحُصُولُ عَلَى شَهَادَةٍ بَعْدَ التَّطْعِيمِ؟",
          "en": "Of course. And can I get a certificate after vaccination?"
        },
        {
          "speaker": "other",
          "ar": "سَأَسْأَلُ عَنْ طَرِيقَةِ إِصْدَارِ الشَّهَادَةِ.",
          "en": "I'll ask how the certificate is issued."
        }
      ]
    },
    {
      "title": "Miscellaneous purchases",
      "arabic": "مُشْتَرَيَاتٌ مُتَنَوِّعَةٌ",
      "role": "Shop assistant",
      "lines": [
        {
          "speaker": "james",
          "ar": "أُرِيدُ أَنْ أَشْتَرِيَ مِقْيَاسَ حَرَارَةٍ وَضِمَادَاتٍ.",
          "en": "I'd like to buy a thermometer and bandages."
        },
        {
          "speaker": "other",
          "ar": "هُمَا فِي هَذَا الْقِسْمِ، عَلَى الرَّفِّ الثَّانِي.",
          "en": "They're in this section, on the second shelf."
        },
        {
          "speaker": "james",
          "ar": "هَلْ عِنْدَكُمْ كَرِيمٌ وَاقٍ مِنَ الشَّمْسِ؟",
          "en": "Do you have sunscreen?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، بِجَانِبِ الشَّامْبُو وَالصَّابُونِ.",
          "en": "Yes, next to the shampoo and soap."
        },
        {
          "speaker": "james",
          "ar": "أَحْتَاجُ أَيْضًا إِلَى مَعْجُونِ أَسْنَانٍ، وَمُزِيلِ عَرَقٍ، وَمَنَادِيلَ وَرَقِيَّةٍ.",
          "en": "I also need toothpaste, deodorant and tissues."
        },
        {
          "speaker": "other",
          "ar": "طَبْعًا، هَلْ تُرِيدُ فُرْشَاةَ أَسْنَانٍ أَيْضًا؟",
          "en": "Of course, would you like a toothbrush as well?"
        },
        {
          "speaker": "james",
          "ar": "نَعَمْ، مِنْ فَضْلِكَ.",
          "en": "Yes, please."
        }
      ]
    }
  ],
  "note": "Fictional pharmacy conversations for language practice. Medication and vaccine questions are directed to a pharmacist; no dosing or treatment recommendations are provided.",
  "core": [
    {
      "id": "madina-book2-242",
      "ar": "صَيْدَلِيَّة",
      "en": "pharmacy",
      "tr": "ṣaydaliyya",
      "source": "Madina Book 2"
    },
    {
      "id": "madina-book2-189",
      "ar": "دَوَاء",
      "en": "medicine",
      "tr": "dawāʾ",
      "source": "Madina Book 2"
    },
    {
      "id": "mango-c16-2-plural",
      "ar": "أَدْوِيَة",
      "en": "medicines",
      "tr": "adwiya",
      "source": "Mango MSA · Ch. 16"
    },
    {
      "id": "ak2-c10-21",
      "ar": "أُعَانِي مِنْ",
      "en": "I suffer from",
      "tr": "uʿānī min",
      "source": "Al-Kitaab Part 2 · Ch. 10"
    },
    {
      "id": "mango-c16-3",
      "ar": "أَعْرَاض",
      "en": "symptoms",
      "tr": "aʿrāḍ",
      "source": "Mango MSA · Ch. 16"
    },
    {
      "id": "mango-c16-4",
      "ar": "سُعَال",
      "en": "cough",
      "tr": "suʿāl",
      "source": "Mango MSA · Ch. 16"
    },
    {
      "id": "mango-c16-12",
      "ar": "أَلَم",
      "en": "pain",
      "tr": "alam",
      "source": "Mango MSA · Ch. 16"
    },
    {
      "id": "mango-c16-24",
      "ar": "حَلْق",
      "en": "throat",
      "tr": "ḥalq",
      "source": "Mango MSA · Ch. 16"
    },
    {
      "id": "madina-book1-184",
      "ar": "أَنْف",
      "en": "nose",
      "tr": "anf",
      "source": "Madina Book 1"
    },
    {
      "id": "madina-book2-125",
      "ar": "صُدَاع",
      "en": "headache",
      "tr": "ṣudāʿ",
      "source": "Madina Book 2"
    },
    {
      "id": "remaining-a2-illness",
      "ar": "مَرَض",
      "en": "illness",
      "tr": "maraḍ",
      "source": "Remaining A2"
    },
    {
      "id": "madina-book1-239",
      "ar": "مَرِيض",
      "en": "sick",
      "tr": "marīḍ",
      "source": "Madina Book 1"
    },
    {
      "id": "remaining-a1-health",
      "ar": "صِحَّة",
      "en": "health",
      "tr": "ṣiḥḥa",
      "source": "Remaining A1"
    },
    {
      "id": "mango-c9-16",
      "ar": "شَراب",
      "en": "drink / beverage",
      "tr": "sharāb",
      "source": "Mango MSA · Ch. 9"
    },
    {
      "id": "madina-book2-233",
      "ar": "عُلْبَة",
      "en": "packet, tin",
      "tr": "ʿulba",
      "source": "Madina Book 2"
    },
    {
      "id": "remaining-a2-instruction",
      "ar": "تَعْلِيمَة / تَعْلِيمَات",
      "en": "instruction",
      "tr": "taʿlīma / taʿlīmāt",
      "source": "Remaining A2"
    },
    {
      "id": "mango-c16-30",
      "ar": "وَصْفَة طِبِّيَّة",
      "en": "prescription",
      "tr": "waṣfa ṭibbiyya",
      "source": "Mango MSA · Ch. 16"
    },
    {
      "id": "madina-book1-64",
      "ar": "طَبِيب",
      "en": "doctor (m)",
      "tr": "ṭabīb",
      "source": "Madina Book 1"
    },
    {
      "id": "mango-c18-11",
      "ar": "حَسَاسِيَّة",
      "en": "allergy",
      "tr": "ḥasāsiyya",
      "source": "Mango MSA · Ch. 18"
    },
    {
      "id": "remaining-a1-check",
      "ar": "أَتَحَقَّقُ مِنْ",
      "en": "I check",
      "tr": "ataḥaqqaqu min",
      "source": "Remaining A1"
    },
    {
      "id": "remaining-a2-review-verb",
      "ar": "أُرَاجِعُ",
      "en": "I review",
      "tr": "urājiʿu",
      "source": "Remaining A2"
    },
    {
      "id": "madina-book2-372",
      "ar": "أَشْرَحُ",
      "en": "I explain",
      "tr": "ashraḥu",
      "source": "Shared Words · Madina Book 2"
    },
    {
      "id": "madina-book2-68",
      "ar": "فَرْق",
      "en": "difference",
      "tr": "farq",
      "source": "Shared Words · Madina Book 2"
    },
    {
      "id": "madina-book2-179",
      "ar": "قَائِمَة",
      "en": "list",
      "tr": "qāʾima",
      "source": "Madina Book 2"
    },
    {
      "id": "mango-c16-29",
      "ar": "لِقَاح",
      "en": "vaccine",
      "tr": "liqāḥ",
      "source": "Mango MSA · Ch. 16"
    },
    {
      "id": "mango-c16-13",
      "ar": "إِنْفِلُوَنْزَا",
      "en": "flu",
      "tr": "infilwanzā",
      "source": "Mango MSA · Ch. 16"
    },
    {
      "id": "ak-c10-28",
      "ar": "مَوْعِد",
      "en": "appointment",
      "tr": "mawʿid",
      "source": "Al-Kitaab Part 1 · Ch. 10"
    },
    {
      "id": "remaining-a2-record",
      "ar": "سِجِلّ",
      "en": "record (noun)",
      "tr": "sijill",
      "source": "Remaining A2"
    },
    {
      "id": "mango-c5-23",
      "ar": "شَهادَة",
      "en": "degree / certificate",
      "tr": "shahāda",
      "source": "Mango MSA · Ch. 5"
    },
    {
      "id": "ak2-c9-48-masdar",
      "ar": "إِصْدَار",
      "en": "publishing; issuing",
      "tr": "iṣdār",
      "source": "Al-Kitaab Part 2 · Ch. 9"
    },
    {
      "id": "remaining-a2-heat-noun",
      "ar": "حَرَارَة",
      "en": "heat",
      "tr": "ḥarāra",
      "source": "Remaining A2"
    },
    {
      "id": "madina-book2-296",
      "ar": "صَابُون",
      "en": "soap",
      "tr": "ṣābūn",
      "source": "Madina Book 2"
    },
    {
      "id": "ak2-c3-28",
      "ar": "قِسْم",
      "en": "Part, section, department",
      "tr": "qism",
      "source": "Al-Kitaab Part 2 · Ch. 3"
    },
    {
      "id": "mango-c9-2",
      "ar": "أَشْتَرِي",
      "en": "I buy",
      "tr": "ashtarī",
      "source": "Mango MSA · Ch. 9"
    }
  ],
  "supplemental": [
    {
      "ar": "صَيْدَلَانِيّ",
      "tr": "ṣaydalāniyy",
      "en": "Pharmacist",
      "id": "supp-pharmacy-1",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "نَزْلَة بَرْد",
      "tr": "nazlat bard",
      "en": "Cold (illness)",
      "id": "supp-pharmacy-5",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "زُكَام",
      "tr": "zukām",
      "en": "Common cold",
      "id": "supp-pharmacy-6",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "عَرَض",
      "tr": "ʿaraḍ",
      "en": "Symptom",
      "id": "supp-pharmacy-7",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَلَم فِي الْحَلْق",
      "tr": "alam fī l-ḥalq",
      "en": "Sore throat",
      "id": "supp-pharmacy-12",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "سَيَلَان الْأَنْف",
      "tr": "sayalān al-anf",
      "en": "Runny nose",
      "id": "supp-pharmacy-14",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "احْتِقَان الْأَنْف",
      "tr": "iḥtiqān al-anf",
      "en": "Nasal congestion",
      "id": "supp-pharmacy-15",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "حُمَّى",
      "tr": "ḥummā",
      "en": "Fever",
      "id": "supp-pharmacy-17",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "عُطَاس",
      "tr": "ʿuṭās",
      "en": "Sneezing",
      "id": "supp-pharmacy-18",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "حَالَة صِحِّيَّة",
      "tr": "ḥāla ṣiḥḥiyya",
      "en": "Health condition",
      "id": "supp-pharmacy-22",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "قُرْص",
      "tr": "qurṣ",
      "en": "Tablet",
      "id": "supp-pharmacy-23",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَقْرَاص",
      "tr": "aqrāṣ",
      "en": "Tablets",
      "id": "supp-pharmacy-24",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "حَبَّة",
      "tr": "ḥabba",
      "en": "Pill; grain",
      "id": "supp-pharmacy-25",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "كَبْسُولَة",
      "tr": "kabsūla",
      "en": "Capsule",
      "id": "supp-pharmacy-26",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "قَطْرَة",
      "tr": "qaṭra",
      "en": "Drop",
      "id": "supp-pharmacy-28",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "قَطَرَات لِلْأَنْف",
      "tr": "qaṭarāt lil-anf",
      "en": "Nasal drops",
      "id": "supp-pharmacy-29",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "بَخَّاخ",
      "tr": "bakhkhākh",
      "en": "Spray",
      "id": "supp-pharmacy-30",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "كَرِيم",
      "tr": "karīm",
      "en": "Cream",
      "id": "supp-pharmacy-31",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَرْهَم",
      "tr": "marham",
      "en": "Ointment",
      "id": "supp-pharmacy-32",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "عُبْوَة",
      "tr": "ʿubwa",
      "en": "Package; container",
      "id": "supp-pharmacy-33",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُكَوِّن",
      "tr": "mukawwin",
      "en": "Ingredient",
      "id": "supp-pharmacy-35",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-restaurants-cafes-60",
      "ar": "مُكَوِّنَات",
      "en": "Ingredients",
      "tr": "mukawwināt",
      "source": "Supplementary · Introduced in Restaurants & Cafes"
    },
    {
      "ar": "جُرْعَة",
      "tr": "jurʿa",
      "en": "Dose",
      "id": "supp-pharmacy-37",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "أَتَنَاوَلُ",
      "tr": "atanāwalu",
      "en": "I take; consume",
      "id": "supp-pharmacy-41",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "آثَار جَانِبِيَّة",
      "tr": "āthār jānibiyya",
      "en": "Side effects",
      "id": "supp-pharmacy-42",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "تَفَاعُل دَوَائِيّ",
      "tr": "tafāʿul dawāʾiyy",
      "en": "Drug interaction",
      "id": "supp-pharmacy-44",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُتَوَفِّر",
      "tr": "mutawaffir",
      "en": "Available",
      "id": "supp-pharmacy-45",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَخْزُون",
      "tr": "makhzūn",
      "en": "Stock; inventory",
      "id": "supp-pharmacy-46",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-restaurants-cafes-62",
      "ar": "أَتَأَكَّدُ مِنْ",
      "en": "I make sure of; check",
      "tr": "ataʾakkadu min",
      "source": "Supplementary · Introduced in Restaurants & Cafes"
    },
    {
      "ar": "تَطْعِيم",
      "tr": "taṭʿīm",
      "en": "Vaccination",
      "id": "supp-pharmacy-53",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "حُقْنَة",
      "tr": "ḥuqna",
      "en": "Injection",
      "id": "supp-pharmacy-56",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "سَابِق",
      "tr": "sābiq",
      "en": "Previous",
      "id": "supp-pharmacy-61",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مِقْيَاس حَرَارَة",
      "tr": "miqyās ḥarāra",
      "en": "Thermometer",
      "id": "supp-pharmacy-62",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "ضِمَادَة",
      "tr": "ḍimāda",
      "en": "Bandage",
      "id": "supp-pharmacy-64",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "شَاش",
      "tr": "shāsh",
      "en": "Gauze",
      "id": "supp-pharmacy-65",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُطَهِّر",
      "tr": "muṭahhir",
      "en": "Antiseptic",
      "id": "supp-pharmacy-66",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "قِفَّاز",
      "tr": "qiffāz",
      "en": "Glove",
      "id": "supp-pharmacy-67",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "كَمَّامَة",
      "tr": "kammāma",
      "en": "Face mask",
      "id": "supp-pharmacy-68",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "كَرِيم وَاقٍ مِنَ الشَّمْس",
      "tr": "karīm wāqin mina sh-shams",
      "en": "Sunscreen",
      "id": "supp-pharmacy-69",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "شَامْبُو",
      "tr": "shāmbū",
      "en": "Shampoo",
      "id": "supp-pharmacy-70",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَعْجُون أَسْنَان",
      "tr": "maʿjūn asnān",
      "en": "Toothpaste",
      "id": "supp-pharmacy-72",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "فُرْشَاة أَسْنَان",
      "tr": "furshāt asnān",
      "en": "Toothbrush",
      "id": "supp-pharmacy-73",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُزِيل عَرَق",
      "tr": "muzīl ʿaraq",
      "en": "Deodorant",
      "id": "supp-pharmacy-74",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مَنَادِيل وَرَقِيَّة",
      "tr": "manādīl waraqiyya",
      "en": "Tissues",
      "id": "supp-pharmacy-75",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "رَفّ",
      "tr": "raff",
      "en": "Shelf",
      "id": "supp-pharmacy-76",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُشْتَرَيَات",
      "tr": "mushtarayāt",
      "en": "Purchases",
      "id": "supp-pharmacy-78",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "مُتَنَوِّع",
      "tr": "mutanawwiʿ",
      "en": "Varied; miscellaneous",
      "id": "supp-pharmacy-79",
      "source": "MoSA FAST supplementary"
    },
    {
      "ar": "إِمْكَانِيَّة",
      "tr": "imkāniyya",
      "en": "Possibility",
      "id": "supp-pharmacy-81",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-pharmacy-82",
      "ar": "شَرَاب دَوَائِيّ",
      "tr": "sharāb dawāʾiyy",
      "en": "Medicinal syrup",
      "source": "MoSA FAST supplementary"
    },
    {
      "id": "supp-pharmacy-83",
      "ar": "دَرَجَة الْحَرَارَة",
      "tr": "darajat al-ḥarāra",
      "en": "Temperature",
      "source": "MoSA FAST supplementary"
    }
  ]
}
];
window.MOSA_LESSONS.forEach(lesson=>{
  lesson.core=lesson.core.map((x,j)=>({...x,id:x.id??`core-${lesson.id}-${j}`,source:x.id?x.source:"MoSA FAST · "+lesson.title,kind:"core"}));
  lesson.supplemental=lesson.supplemental.map((x,j)=>({...x,id:((lesson.id==="taxi-rideshare"||lesson.id==="hotel"||lesson.id==="restaurants-cafes"||lesson.id==="directions"||lesson.id==="numbers-measurements"||lesson.id==="time"||lesson.id==="safety"||lesson.id==="pharmacy")&&x.id)||(x.ar==="بِطَاقَة ائْتِمَان"?"supp-credit-card":`supp-${lesson.id}-${j}`),kind:"supplemental"}));
});

// Supplemental sentence exercises: audit additions reuse existing MoSA source IDs.
const MOSA_SENTENCE_SUPPLEMENTS = {
  "directions": {
    "sections": [
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 1",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَمْشِي عَلَى طُولِ الشَّارِعِ حَتَّى أَبْلُغَ الْمَيْدَانَ.",
            "en": "I walk along the street until I reach the public square."
          },
          {
            "speaker": "narrator",
            "ar": "أَتَّجِهُ نَحْوَ مَرْكَزِ الْمَدِينَةِ.",
            "en": "I head toward the city center."
          },
          {
            "speaker": "narrator",
            "ar": "أَذْهَبُ مُبَاشَرَةً إِلَى الْفُنْدُقِ.",
            "en": "I go directly to the hotel."
          },
          {
            "speaker": "narrator",
            "ar": "أَمْشِي تِجَاهَ مَحَطَّةِ الْقِطَارِ.",
            "en": "I walk toward the train station."
          },
          {
            "speaker": "narrator",
            "ar": "هُنَاكَ عَلَامَةٌ عِنْدَ الزَّاوِيَةِ.",
            "en": "There is a sign at the corner."
          },
          {
            "speaker": "narrator",
            "ar": "أَسْتَدِيرُ عِنْدَ الزَّاوِيَةِ وَأَعُودُ إِلَى الْفُنْدُقِ.",
            "en": "I turn around at the corner and return to the hotel."
          }
        ]
      },
      {
        "title": "Supplemental 2",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 2",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَدْخُلُ الْمَبْنَى مِنْ خِلَالِ هَذَا الْبَابِ.",
            "en": "I enter the building through this door."
          },
          {
            "speaker": "narrator",
            "ar": "السُّلَّمُ فِي وَسَطِ الْمَبْنَى.",
            "en": "The staircase is in the middle of the building."
          },
          {
            "speaker": "narrator",
            "ar": "الْمَكْتَبُ فِي الطَّابِقِ السُّفْلِيِّ.",
            "en": "The office is downstairs."
          },
          {
            "speaker": "narrator",
            "ar": "أَنْتَقِلُ مِنَ الطَّابِقِ السُّفْلِيِّ إِلَى الطَّابِقِ الْعُلْوِيِّ.",
            "en": "I move from the lower floor to the upper floor."
          },
          {
            "speaker": "narrator",
            "ar": "أَمْشِي عَشْرَ خُطُوَاتٍ، ثُمَّ أَنْعَطِفُ يَمِينًا.",
            "en": "I walk ten steps, then turn right."
          },
          {
            "speaker": "narrator",
            "ar": "الْمَكْتَبَةُ فِي الْمَبْنَى الْأَوْسَطِ.",
            "en": "The library is in the middle building."
          }
        ]
      },
      {
        "title": "Supplemental 3",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 3",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "هَلْ يَمُرُّ خَطُّ الْحَافِلَةِ بِمَرْكَزِ الْمَدِينَةِ؟",
            "en": "Does the bus route pass through the city center?"
          },
          {
            "speaker": "narrator",
            "ar": "أَتَنَقَّلُ فِي الْمَدِينَةِ بِالْمِتْرُو.",
            "en": "I get around the city by metro."
          },
          {
            "speaker": "narrator",
            "ar": "الصَّيْدَلِيَّةُ فِي الْمُرَبَّعِ السَّكَنِيِّ التَّالِي.",
            "en": "The pharmacy is on the next residential block."
          },
          {
            "speaker": "narrator",
            "ar": "هَلْ يُمْكِنُنِي أَنْ أُوقِفَ سَيَّارَتِي فِي أَيِّ مَكَانٍ هُنَا؟",
            "en": "Can I park my car anywhere here?"
          },
          {
            "speaker": "narrator",
            "ar": "أَظُنُّ أَنَّ الْبَنْكَ فِي مَكَانٍ مَا خَلْفَ الْمَتْحَفِ.",
            "en": "I think the bank is somewhere behind the museum."
          },
          {
            "speaker": "narrator",
            "ar": "لَقَدْ بَحَثْتُ عَنْهُ فِي كُلِّ مَكَانٍ.",
            "en": "I looked for it everywhere."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "ak2-c7-2",
        "ar": "أَبْلُغُ",
        "tr": "ablughu",
        "en": "I reach, attain",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a2-along",
        "ar": "عَلَى طُول",
        "tr": "ʿalā ṭūl",
        "en": "along",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-anywhere",
        "ar": "فِي أَيِّ مَكَان",
        "tr": "fī ayyi makān",
        "en": "anywhere",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "c2-14",
        "ar": "مَرْكَز",
        "tr": "markaz",
        "en": "center",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "madina-book2-11-direction",
        "ar": "نَحْو",
        "tr": "naḥw",
        "en": "direction / side / region",
        "source": "Madina Book 2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-downstairs",
        "ar": "فِي الطَّابِق السُّفْلِيّ",
        "tr": "fī ṭ-ṭābiq as-suflī",
        "en": "downstairs",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-everywhere",
        "ar": "فِي كُلّ مَكَان",
        "tr": "fī kull makān",
        "en": "everywhere",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-9-line",
        "ar": "خَطّ",
        "tr": "khaṭṭ",
        "en": "line / route",
        "source": "Madina Book 2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-middle",
        "ar": "وَسَط / أَوْسَط",
        "tr": "wasaṭ / awsaṭ",
        "en": "middle",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-sign-noun",
        "ar": "عَلَامَة",
        "tr": "ʿalāma",
        "en": "sign",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-somewhere",
        "ar": "فِي مَكَان مَا",
        "tr": "fī makān mā",
        "en": "somewhere",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c10-33",
        "ar": "مَيْدان",
        "tr": "maydān",
        "en": "square (public square)",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-303",
        "ar": "سُلَّم",
        "tr": "sullam",
        "en": "staircase",
        "source": "Madina Book 2 · p. 15",
        "kind": "core"
      },
      {
        "id": "remaining-a2-step",
        "ar": "خُطْوَة",
        "tr": "khuṭwa",
        "en": "step",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c10-7",
        "ar": "مُباشَرَةً",
        "tr": "mubāsharatan",
        "en": "straight / directly",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a1-through",
        "ar": "مِنْ خِلَال",
        "tr": "min khilāl",
        "en": "through",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c18-12",
        "ar": "تِجَاهَ",
        "tr": "tijāha",
        "en": "toward",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "remaining-a1-upstairs",
        "ar": "فِي الطَّابِق الْعُلْوِيّ",
        "tr": "fī ṭ-ṭābiq al-ʿulwī",
        "en": "upstairs",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c1-29",
        "ar": "أَنْتَقِلُ إِلَى",
        "tr": "antaqilu ilā",
        "en": "I move to",
        "source": "Al-Kitaab Part 2 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c10-turn-around",
        "ar": "أَسْتَدِيرُ",
        "tr": "astadīru",
        "en": "I turn / turn around",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c7-65",
        "ar": "أَتَنَقَّلُ",
        "tr": "atanaqqalu",
        "en": "I move around",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "mango-c9-4",
        "ar": "الْمُرَبَّع السَّكَنِيّ",
        "tr": "al-murabbaʿ as-sakanī",
        "en": "the block (street block)",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c10-12",
        "ar": "الزّاوِيَة",
        "tr": "az-zāwiya",
        "en": "the corner",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      }
    ]
  },
  "numbers-measurements": {
    "sections": [
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 1",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أُرِيدُ زَوْجًا مِنَ الْأَحْذِيَةِ وَعِدَّةَ قُمْصَانٍ.",
            "en": "I want a pair of shoes and several shirts."
          },
          {
            "speaker": "narrator",
            "ar": "عِنْدِي كَثِيرٌ مِنَ الْمَاءِ، وَلَكِنْ قَلِيلٌ مِنَ الْعَصِيرِ.",
            "en": "I have plenty of water, but little juice."
          },
          {
            "speaker": "narrator",
            "ar": "هَذَا قَدْرٌ كَافٍ مِنَ الْخُبْزِ.",
            "en": "This is a sufficient quantity of bread."
          },
          {
            "speaker": "narrator",
            "ar": "هَلْ يُمْكِنُنِي أَنْ أَحْصُلَ عَلَى مَزِيدٍ مِنَ الْمَاءِ؟",
            "en": "Can I get some more water?"
          },
          {
            "speaker": "narrator",
            "ar": "أُرِيدُ أَكْثَرَ مِنْ كِيلُوغْرَامٍ مِنَ الْأَرُزِّ.",
            "en": "I want more than a kilogram of rice."
          },
          {
            "speaker": "narrator",
            "ar": "أَدْفَعُ أَقَلَّ مِنْ عَشَرَةِ دَنَانِيرَ.",
            "en": "I pay less than ten dinars."
          }
        ]
      },
      {
        "title": "Supplemental 2",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 2",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "قَرَأْتُ جُزْءًا مِنَ الْكِتَابِ.",
            "en": "I read part of the book."
          },
          {
            "speaker": "narrator",
            "ar": "الْمِتْرُ وَحْدَةُ قِيَاسِ الطُّولِ.",
            "en": "The meter is a unit of length."
          },
          {
            "speaker": "narrator",
            "ar": "أَرْسُمُ دَائِرَةً عَلَى الْوَرَقَةِ.",
            "en": "I draw a circle on the sheet of paper."
          },
          {
            "speaker": "narrator",
            "ar": "هَذَا الْمَمَرُّ ضَيِّقٌ جِدًّا.",
            "en": "This corridor is very narrow."
          },
          {
            "speaker": "narrator",
            "ar": "يَبْلُغُ عَدَدُ سُكَّانِ الْبَلَدِ نَحْوَ مِلْيَارِ شَخْصٍ.",
            "en": "The population of the country is about one billion people."
          }
        ]
      },
      {
        "title": "Supplemental 3",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 3",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "مَا مُتَوَسِّطُ سِعْرِ هَذِهِ الْغُرَفِ؟",
            "en": "What is the average price of these rooms?"
          },
          {
            "speaker": "narrator",
            "ar": "مُعَدَّلُ السُّرْعَةِ خَمْسُونَ كِيلُومِتْرًا فِي السَّاعَةِ.",
            "en": "The average speed is fifty kilometers per hour."
          },
          {
            "speaker": "narrator",
            "ar": "تَزْدَادُ الْأَسْعَارُ فِي الصَّيْفِ.",
            "en": "Prices increase in the summer."
          },
          {
            "speaker": "narrator",
            "ar": "يَنْخَفِضُ السِّعْرُ فِي نِهَايَةِ الشَّهْرِ.",
            "en": "The price decreases at the end of the month."
          },
          {
            "speaker": "narrator",
            "ar": "عِنْدَنَا قَدْرٌ كَبِيرٌ مِنَ الْخَضْرَاوَاتِ.",
            "en": "We have a large quantity of vegetables."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "ak-c10-19",
        "ar": "أَكْثَر",
        "tr": "akthar",
        "en": "more",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c5-6",
        "ar": "جُزْء مِنْ",
        "tr": "juzʾ min",
        "en": "Part (of)",
        "source": "Al-Kitaab Part 2 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a1-enough",
        "ar": "كَافٍ",
        "tr": "kāfin",
        "en": "enough",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-less",
        "ar": "أَقَلّ",
        "tr": "aqall",
        "en": "less",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-many",
        "ar": "كَثِير مِنْ",
        "tr": "kathīr min",
        "en": "many",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-unit",
        "ar": "وَحْدَة",
        "tr": "waḥda",
        "en": "unit",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c9-56",
        "ar": "قَدْر مِنْ / قَدْر كَبِير مِنْ",
        "tr": "qadr min / qadr kabīr min",
        "en": "an amount of; a large amount of; a great deal of",
        "source": "Al-Kitaab Part 2 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a1-few",
        "ar": "قَلِيل مِنْ",
        "tr": "qalīl min",
        "en": "few",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-202",
        "ar": "مَزِيد",
        "tr": "mazīd",
        "en": "more",
        "source": "Madina Book 2 · p. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a1-pair",
        "ar": "زَوْج",
        "tr": "zawj",
        "en": "pair",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-rate",
        "ar": "مُعَدَّل",
        "tr": "muʿaddal",
        "en": "rate",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c11-15",
        "ar": "عِدَّة",
        "tr": "ʿidda",
        "en": "several",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "madina-book2-208",
        "ar": "ضَيِّق",
        "tr": "ḍayyiq",
        "en": "narrow",
        "source": "Madina Book 2 · p. 11",
        "kind": "core"
      },
      {
        "id": "ak2-c10-14",
        "ar": "أَنْخَفِضُ",
        "tr": "ankhafiḍu",
        "en": "I become lower; I decrease",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-circle-noun",
        "ar": "دَائِرَة",
        "tr": "dāʾira",
        "en": "circle",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-average",
        "ar": "مُتَوَسِّط",
        "tr": "mutawassiṭ",
        "en": "average",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-billion",
        "ar": "مِلْيَار",
        "tr": "milyār",
        "en": "billion",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c2-11",
        "ar": "أَزْدَادُ",
        "tr": "azdādu",
        "en": "I increase",
        "source": "Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      }
    ]
  },
  "time": {
    "sections": [
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 1",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "سَأَعُودُ بَعْدَ قَلِيلٍ.",
            "en": "I will be back in a little while."
          },
          {
            "speaker": "narrator",
            "ar": "أَنْتَظِرُ هُنَيْهَةً قَبْلَ أَنْ أَدْخُلَ.",
            "en": "I wait a little while before I go in."
          },
          {
            "speaker": "narrator",
            "ar": "يَدُومُ الدَّرْسُ سَاعَةً وَنِصْفًا.",
            "en": "The lesson lasts an hour and a half."
          },
          {
            "speaker": "narrator",
            "ar": "تَصِلُ الْحَافِلَةُ فِي فَتْرَةٍ وَجِيزَةٍ.",
            "en": "The bus arrives in a short time."
          },
          {
            "speaker": "narrator",
            "ar": "يَفْتَحُ الْمَتْحَفُ قَرِيبًا.",
            "en": "The museum opens soon."
          },
          {
            "speaker": "narrator",
            "ar": "سَيَبْدَأُ الْفِلْمُ بَعْدَ مُدَّةٍ وَجِيزَةٍ.",
            "en": "The movie will start in a little while."
          },
          {
            "speaker": "narrator",
            "ar": "لَمَّا يَصِلِ الْقِطَارُ.",
            "en": "The train has not arrived yet."
          }
        ]
      },
      {
        "title": "Supplemental 2",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 2",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَقْرَأُ الْكِتَابَ أَثْنَاءَ الرِّحْلَةِ.",
            "en": "I read the book during the journey."
          },
          {
            "speaker": "narrator",
            "ar": "أَعْمَلُ فِي أَثْنَاءِ النَّهَارِ.",
            "en": "I work during the daytime."
          },
          {
            "speaker": "narrator",
            "ar": "زُرْتُ مَتْحَفَيْنِ خِلَالَ الْأُسْبُوعِ الْمَاضِي.",
            "en": "I visited two museums during the past week."
          },
          {
            "speaker": "narrator",
            "ar": "أَتَعَلَّمُ الْعَرَبِيَّةَ بِانْتِظَامٍ.",
            "en": "I study Arabic regularly."
          },
          {
            "speaker": "narrator",
            "ar": "عِنْدِي دَرْسٌ يَوْمِيٌّ.",
            "en": "I have a daily lesson."
          },
          {
            "speaker": "narrator",
            "ar": "يَعْمَلُ الْمُكَيِّفُ بِاسْتِمْرَارٍ.",
            "en": "The air conditioner runs continuously."
          },
          {
            "speaker": "narrator",
            "ar": "كُلَّمَا زُرْتُ الْمَدِينَةَ، ذَهَبْتُ إِلَى الْمَتْحَفِ.",
            "en": "Whenever I visit the city, I go to the museum."
          }
        ]
      },
      {
        "title": "Supplemental 3",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 3",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "مَا زِلْتُ فِي الْفُنْدُقِ.",
            "en": "I am still at the hotel."
          },
          {
            "speaker": "narrator",
            "ar": "لَا يَزَالُ صَدِيقِي يَنْتَظِرُ.",
            "en": "My friend is still waiting."
          },
          {
            "speaker": "narrator",
            "ar": "قَرَأْتُ هَذَا الْكِتَابَ بِالْفِعْلِ.",
            "en": "I have already read this book."
          },
          {
            "speaker": "narrator",
            "ar": "لَمْ أَزُرْ هَذَا الْمَكَانَ قَطُّ.",
            "en": "I have never visited this place."
          },
          {
            "speaker": "narrator",
            "ar": "وَصَلْتُ الْبَارِحَةَ.",
            "en": "I arrived last night."
          },
          {
            "speaker": "narrator",
            "ar": "زُرْتُ مِصْرَ مُؤَخَّرًا.",
            "en": "I visited Egypt recently."
          },
          {
            "speaker": "narrator",
            "ar": "وَصَلَتِ الْحَافِلَةُ أَخِيرًا.",
            "en": "The bus finally arrived."
          },
          {
            "speaker": "narrator",
            "ar": "هَلْ يُمْكِنُكَ أَنْ تَقُولَ ذَلِكَ مَرَّةً أُخْرَى؟",
            "en": "Can you say that once again?"
          }
        ]
      },
      {
        "title": "Supplemental 4",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 4",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "سَأُسَافِرُ هَذَا الْأُسْبُوعَ.",
            "en": "I will travel this week."
          },
          {
            "speaker": "narrator",
            "ar": "سَأَزُورُ عَائِلَتِي فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ.",
            "en": "I will visit my family over the weekend."
          },
          {
            "speaker": "narrator",
            "ar": "يَوْمُ الْإِثْنَيْنِ يَوْمُ عَمَلٍ.",
            "en": "Monday is a working day."
          },
          {
            "speaker": "narrator",
            "ar": "سَأُسَافِرُ إِلَى لُبْنَانَ فِي الْعَامِ الْمُقْبِلِ.",
            "en": "I will travel to Lebanon next year."
          },
          {
            "speaker": "narrator",
            "ar": "فِي أَيِّ فَصْلٍ مِنَ السَّنَةِ تُفَضِّلُ السَّفَرَ؟",
            "en": "In which season of the year do you prefer to travel?"
          },
          {
            "speaker": "narrator",
            "ar": "أُحِبُّ الرَّبِيعَ وَالصَّيْفَ.",
            "en": "I like spring and summer."
          },
          {
            "speaker": "narrator",
            "ar": "الْجَوُّ لَطِيفٌ فِي الْخَرِيفِ وَبَارِدٌ فِي الشِّتَاءِ.",
            "en": "The weather is pleasant in autumn and cold in winter."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "mango-c11-34",
        "ar": "بَعْدَ قَلِيلٍ",
        "tr": "baʿda qalīl",
        "en": "in a little while",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c8-36",
        "ar": "أَثْناءَ",
        "tr": "athnāʾa",
        "en": "during",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "madina-book2-73",
        "ar": "فِي أَثْنَاءِ",
        "tr": "fī athnāʾi",
        "en": "during",
        "source": "Madina Book 2 · p. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a2-last1-taking-time",
        "ar": "أَدُومُ",
        "tr": "adūmu",
        "en": "I last",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c11-35",
        "ar": "فِي فَتْرَةٍ وَجِيزَةٍ",
        "tr": "fī fatratin wajīza",
        "en": "in a short time",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "remaining-a2-daily",
        "ar": "يَوْمِيّ",
        "tr": "yawmī",
        "en": "daily",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-123",
        "ar": "لَا يَزَالُ",
        "tr": "lā yazālu",
        "en": "he still is",
        "source": "Madina Book 2 · p. 7",
        "kind": "core"
      },
      {
        "id": "ak-c13-8",
        "ar": "ما زِلْتُ",
        "tr": "mā ziltu",
        "en": "I am still",
        "source": "Al-Kitaab Part 1 · Ch. 13",
        "kind": "core"
      },
      {
        "id": "madina-book2-166",
        "ar": "الْبَارِحَةَ",
        "tr": "al-bāriḥata",
        "en": "last night",
        "source": "Madina Book 2 · p. 9",
        "kind": "core"
      },
      {
        "id": "madina-book2-211",
        "ar": "قَطُّ",
        "tr": "qaṭṭu",
        "en": "never (emphasize past negative)",
        "source": "Madina Book 2 · p. 11",
        "kind": "core"
      },
      {
        "id": "mango-c14-6",
        "ar": "كُلَّمَا",
        "tr": "kullamā",
        "en": "every time / whenever",
        "source": "Mango MSA · Ch. 14",
        "kind": "core"
      },
      {
        "id": "mango-c13-1",
        "ar": "عُطْلَة نِهَايَة الأُسْبُوع",
        "tr": "ʿuṭlat nihāyat al-usbūʿ",
        "en": "weekend",
        "source": "Mango MSA · Ch. 13",
        "kind": "core"
      },
      {
        "id": "mango-c13-18",
        "ar": "يَوْم عَمَل",
        "tr": "yawm ʿamal",
        "en": "weekday / working day",
        "source": "Mango MSA · Ch. 13",
        "kind": "core"
      },
      {
        "id": "madina-book2-212",
        "ar": "الْعَامُ الْمُقْبِلُ",
        "tr": "al-ʿāmu l-muqbilu",
        "en": "next year",
        "source": "Madina Book 2 · p. 11",
        "kind": "core"
      },
      {
        "id": "madina-book2-3",
        "ar": "هُنَيْهَة",
        "tr": "hunayha",
        "en": "a while",
        "source": "Madina Book 2 · p. 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-266",
        "ar": "بِانْتِظَامٍ",
        "tr": "bintiẓāmin",
        "en": "regularly",
        "source": "Madina Book 2 · p. 13",
        "kind": "core"
      },
      {
        "id": "mango-c19-7",
        "ar": "مُؤَخَّرًا",
        "tr": "muʾakhkharan",
        "en": "recently / lately",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "madina-book2-167",
        "ar": "الْأُسْبُوعُ الْمَاضِي",
        "tr": "al-usbūʿu l-māḍī",
        "en": "last week",
        "source": "Madina Book 2 · p. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a2-already",
        "ar": "بِالْفِعْل",
        "tr": "bi-l-fiʿl",
        "en": "already",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c5-15",
        "ar": "الخَريف",
        "tr": "al-kharīf",
        "en": "autumn",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak2-c2-24",
        "ar": "بِاسْتِمْرَار",
        "tr": "bi-stimrār",
        "en": "Continuously",
        "source": "Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "mango-c12-7",
        "ar": "خِلَالَ",
        "tr": "khilāla",
        "en": "during",
        "source": "Mango MSA · Ch. 12",
        "kind": "core"
      },
      {
        "id": "mango-c11-27",
        "ar": "بَعْدَ مُدَّةٍ وَجِيزَةٍ",
        "tr": "baʿda muddatin wajīzatin",
        "en": "in a little while",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "madina-book2-224",
        "ar": "مَرَّةً أُخْرَى",
        "tr": "marratan ukhrā",
        "en": "once again",
        "source": "Madina Book 2 · p. 11",
        "kind": "core"
      },
      {
        "id": "ak-c5-12",
        "ar": "فَصْل",
        "tr": "faṣl",
        "en": "season",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c11-25",
        "ar": "قَرِيبًا",
        "tr": "qarīban",
        "en": "soon",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "ak-c5-13",
        "ar": "الرَّبيع",
        "tr": "al-rabīʿ",
        "en": "spring",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-14",
        "ar": "الصَّيْف",
        "tr": "al-ṣayf",
        "en": "summer",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c11-23",
        "ar": "هٰذَا الأُسْبُوعَ",
        "tr": "hādhā al-usbūʿa",
        "en": "this week",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "ak-c5-16",
        "ar": "الشِّتاء",
        "tr": "al-shitāʾ",
        "en": "winter",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c13-1",
        "ar": "أَخيرًا",
        "tr": "akhīran",
        "en": "finally; at last",
        "source": "Al-Kitaab Part 1 · Ch. 13",
        "kind": "core"
      },
      {
        "id": "madina-book2-217",
        "ar": "لَمَّا",
        "tr": "lammā",
        "en": "not yet (with a verb)",
        "source": "Madina Book 2 · p. 11",
        "kind": "core"
      }
    ]
  },
  "safety": {
    "sections": [
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 1",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَمْشِي بِحَذَرٍ فِي الشَّارِعِ الْمُزْدَحِمِ.",
            "en": "I walk carefully in the crowded street."
          },
          {
            "speaker": "narrator",
            "ar": "أَتَجَنَّبُ الْأَمَاكِنَ الْخَطِيرَةَ.",
            "en": "I avoid dangerous places."
          },
          {
            "speaker": "narrator",
            "ar": "أَحْمِي نَفْسِي وَأَتَّبِعُ تَعْلِيمَاتِ السَّلَامَةِ.",
            "en": "I protect myself and follow the safety instructions."
          },
          {
            "speaker": "narrator",
            "ar": "أَنَا خَائِفٌ مِنَ الْحَرِيقِ.",
            "en": "I am afraid of the fire."
          },
          {
            "speaker": "narrator",
            "ar": "شَعَرْتُ بِالْخَوْفِ عِنْدَمَا سَمِعْتُ صَوْتَ الْإِنْذَارِ.",
            "en": "I felt fear when I heard the sound of the alarm."
          },
          {
            "speaker": "narrator",
            "ar": "لَا أُرِيدُ أَنْ أَتَعَرَّضَ لِلْخَطَرِ.",
            "en": "I do not want to be exposed to danger."
          }
        ]
      },
      {
        "title": "Supplemental 2",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 2",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "سَمِعْتُ صَوْتًا عَالِيًا فَجْأَةً.",
            "en": "I suddenly heard a loud sound."
          },
          {
            "speaker": "narrator",
            "ar": "أَقَعُ أَحْيَانًا عِنْدَمَا أَجْرِي بِسُرْعَةٍ.",
            "en": "I sometimes fall when I run fast."
          },
          {
            "speaker": "narrator",
            "ar": "أُخْبِرُ الْمَسْؤُولَ بِالْوَاقِعَةِ فَوْرًا.",
            "en": "I immediately tell the official about the incident."
          },
          {
            "speaker": "narrator",
            "ar": "أَصِيحُ لِطَلَبِ الْمُسَاعَدَةِ.",
            "en": "I shout to ask for help."
          },
          {
            "speaker": "narrator",
            "ar": "أُصِبْتُ فِي حَادِثٍ.",
            "en": "I was injured in an accident."
          },
          {
            "speaker": "narrator",
            "ar": "لَا أُرِيدُ أَنْ أُسَبِّبَ مُشْكِلَةً.",
            "en": "I do not want to cause a problem."
          }
        ]
      },
      {
        "title": "Supplemental 3",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 3",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَتَّصِلُ بِإِدَارَةِ الْإِطْفَاءِ.",
            "en": "I call the fire department."
          },
          {
            "speaker": "narrator",
            "ar": "وَصَلَ رَجُلُ إِطْفَاءٍ إِلَى الْمَبْنَى.",
            "en": "A firefighter arrived at the building."
          },
          {
            "speaker": "narrator",
            "ar": "أُرِيدُ أَنْ أُنْقِذَ صَدِيقِي.",
            "en": "I want to rescue my friend."
          },
          {
            "speaker": "narrator",
            "ar": "أَحْتَاجُ إِلَى إِسْعَافٍ عَاجِلٍ.",
            "en": "I need urgent emergency medical assistance."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "remaining-a2-carefully",
        "ar": "بِحَذَر",
        "tr": "biḥadhar",
        "en": "carefully",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-fear",
        "ar": "خَوْف",
        "tr": "khawf",
        "en": "fear",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c20-23",
        "ar": "رَجُل إِطْفَاء",
        "tr": "rajul iṭfāʾ",
        "en": "fireman / firefighter",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-14",
        "ar": "إِسْعَاف",
        "tr": "isʿāf",
        "en": "first aid / emergency medical assistance",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-2",
        "ar": "أَتَعَرَّضُ لِـ",
        "tr": "ataʿarraḍu li-",
        "en": "I am exposed to / undergo",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-4",
        "ar": "أُصَابُ",
        "tr": "uṣābu",
        "en": "I am injured / get injured",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "remaining-a2-avoid",
        "ar": "أَتَجَنَّبُ",
        "tr": "atajannabu",
        "en": "I avoid",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-cause",
        "ar": "أُسَبِّبُ",
        "tr": "usabbibu",
        "en": "I cause",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-374",
        "ar": "أَقَعُ",
        "tr": "aqaʿu",
        "en": "I fall",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "remaining-a2-protect",
        "ar": "أَحْمِي",
        "tr": "aḥmī",
        "en": "I protect",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c19-24",
        "ar": "أُنْقِذُ",
        "tr": "unqidhu",
        "en": "I save / rescue",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-shout-verb",
        "ar": "أَصِيحُ",
        "tr": "aṣīḥu",
        "en": "I shout",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-immediately",
        "ar": "فَوْرًا",
        "tr": "fawran",
        "en": "immediately",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c19-13",
        "ar": "وَاقِعَة",
        "tr": "wāqiʿa",
        "en": "incident",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-suddenly",
        "ar": "فَجْأَةً",
        "tr": "fajʾatan",
        "en": "suddenly",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c20-22",
        "ar": "إِدَارَة الإِطْفَاء",
        "tr": "idārat al-iṭfāʾ",
        "en": "the fire department",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "ak2-c5-15",
        "ar": "خَائِف",
        "tr": "khāʾif",
        "en": "Afraid",
        "source": "Al-Kitaab Part 2 · Ch. 5",
        "kind": "core"
      }
    ]
  },
  "pharmacy": {
    "sections": [
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 1",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "عِنْدِي رَشْحٌ وَأُحِسُّ بِالضَّعْفِ.",
            "en": "I have a cold and feel weak."
          },
          {
            "speaker": "narrator",
            "ar": "أَنَا مُتْعَبٌ وَحَلْقِي يُؤْلِمُنِي.",
            "en": "I am tired and my throat hurts."
          },
          {
            "speaker": "narrator",
            "ar": "أُعَانِي مِنِ انْسِدَادِ الْأَنْفِ.",
            "en": "I suffer from nasal congestion."
          },
          {
            "speaker": "narrator",
            "ar": "أَمْرَضُ أَحْيَانًا فِي الشِّتَاءِ.",
            "en": "I sometimes get sick in winter."
          },
          {
            "speaker": "narrator",
            "ar": "هَلْ هَذَا الْمَرَضُ بِسَبَبِ فَيْرُوسٍ؟",
            "en": "Is this illness caused by a virus?"
          }
        ]
      },
      {
        "title": "Supplemental 2",
        "arabic": "تَدْرِيبَات إِضَافِيَّة 2",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَحْتَاجُ إِلَى عِلَاجٍ لِهَذَا الْمَرَضِ.",
            "en": "I need treatment for this illness."
          },
          {
            "speaker": "narrator",
            "ar": "هَلْ يَجِبُ أَنْ أَبْلَعَ الْقُرْصَ كَامِلًا؟",
            "en": "Do I need to swallow the tablet whole?"
          },
          {
            "speaker": "narrator",
            "ar": "أَحْتَاجُ إِلَى وَصْفَةٍ طِبِّيَّةٍ.",
            "en": "I need a medical prescription."
          },
          {
            "speaker": "narrator",
            "ar": "هَلْ دَرَجَةُ حَرَارَتِي طَبِيعِيَّةٌ؟",
            "en": "Is my temperature normal?"
          },
          {
            "speaker": "narrator",
            "ar": "أُحَاوِلُ أَنْ أَتَنَاوَلَ طَعَامًا صِحِّيًّا.",
            "en": "I try to eat healthy food."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "mango-c16-10",
        "ar": "رَشْح",
        "tr": "rashḥ",
        "en": "a cold",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "madina-book2-375",
        "ar": "أَمْرَضُ",
        "tr": "amraḍu",
        "en": "I fall sick",
        "source": "Madina Book 2 · p. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-medical",
        "ar": "طِبِّيّ",
        "tr": "ṭibbī",
        "en": "medical",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c11-18",
        "ar": "مُتْعَب",
        "tr": "mutʿab",
        "en": "tired",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "ak2-c7-16",
        "ar": "ضَعْف",
        "tr": "ḍaʿf",
        "en": "Weakness",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a1-healthy",
        "ar": "صِحِّيّ",
        "tr": "ṣiḥḥī",
        "en": "healthy",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-normal",
        "ar": "طَبِيعِيّ",
        "tr": "ṭabīʿī",
        "en": "normal",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-464",
        "ar": "عِلَاج",
        "tr": "ʿilāj",
        "en": "treatment",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "remaining-a2-virus",
        "ar": "فَيْرُوس",
        "tr": "fayrūs",
        "en": "virus",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c6-36",
        "ar": "أُحِسُّ",
        "tr": "uḥissu",
        "en": "I feel",
        "source": "Al-Kitaab Part 2 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "madina-book2-439",
        "ar": "أَبْلَعُ",
        "tr": "ablaʿu",
        "en": "I swallow",
        "source": "Madina Book 2 · p. 22",
        "kind": "core"
      },
      {
        "id": "mango-c16-8",
        "ar": "يُؤْلِمُ",
        "tr": "yuʾlimu",
        "en": "it hurts",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c16-6",
        "ar": "اِنْسِدَاد الأَنْف",
        "tr": "insidād al-anf",
        "en": "stuffy nose / nasal congestion",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      }
    ]
  }
};
window.MOSA_LESSONS.forEach(lesson=>{
  const extra=MOSA_SENTENCE_SUPPLEMENTS[lesson.id];
  if(!extra)return;
  lesson.sections.push(...extra.sections);
  lesson.core.push(...extra.core.filter(word=>![...lesson.core,...lesson.supplemental].some(existing=>existing.id===word.id)));
});
