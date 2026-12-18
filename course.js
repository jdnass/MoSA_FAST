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
}
];
window.MOSA_LESSONS.forEach(lesson=>{
  lesson.core=lesson.core.map((x,j)=>({...x,id:x.id??`core-${lesson.id}-${j}`,source:x.id?x.source:"MoSA FAST · "+lesson.title,kind:"core"}));
  lesson.supplemental=lesson.supplemental.map((x,j)=>({...x,id:x.ar==="بِطَاقَة ائْتِمَان"?"supp-credit-card":`supp-${lesson.id}-${j}`,kind:"supplemental"}));
});
