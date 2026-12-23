const line=(speaker,ar,en)=>({speaker,ar,en});
const sub=(title,arabic,lines)=>({title,arabic,lines});
const S=(ar,tr,en)=>({ar,tr,en,source:"MoSA FAST supplementary"});
const V=(id,ar,en,tr,source)=>({id,ar,en,tr,source});
const M=(ar,en)=>line("other",ar,en), J=(ar,en)=>line("learner",ar,en);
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
 J("مُدَرِّسِي لُبْنَانِيٌّ، وَهُوَ يَعْمَلُ مُتَرْجِمًا أَيْضًا.","My teacher is Lebanese, and he also works as a translator."),
 M("كَيْفَ تُمَارِسُ الْعَرَبِيَّةَ؟","How do you practice Arabic?"),
 J("أُذَاكِرُ دُرُوسِي كُلَّ يَوْمٍ تَقْرِيبًا. أَحْفَظُ الْمُفْرَدَاتِ، وَأُشَاهِدُ مُسَلْسَلَاتٍ بِالْعَرَبِيَّةِ.","I review lessons almost every day. I memorize vocabulary words. I watch TV series in Arabic."),
 M("هَلْ تَسْتَطِيعُ أَنْ تَقْرَأَ بِالْعَرَبِيَّةِ؟","Can you read in Arabic?"),
 J("نَعَمْ، أَسْتَطِيعُ أَنْ أَقْرَأَ بِبُطْءٍ، مِثْلَ طِفْلٍ. أَعْرِفُ كُلَّ الْحُرُوفِ.","Yes, I can read slowly, like a child. I know all the letters."),
 M("هَلْ تَسْتَطِيعُ أَنْ تَكْتُبَ بِالْعَرَبِيَّةِ؟","Can you write in Arabic?"),
 J("أَسْتَطِيعُ أَنْ أَكْتُبَ كَثِيرًا مِنَ الْكَلِمَاتِ الَّتِي أَعْرِفُهَا. أَتَهَجَّاهَا بِشَكْلٍ خَاطِئٍ أَحْيَانًا.","I can write many of the words that I know. I spell them incorrectly sometimes.")
 ]),
 sub("Family origin","أَصْلُ الْعَائِلَةِ",[
 M("لِمَاذَا تَهْتَمُّ بِالْعَرَبِيَّةِ؟","Why are you interested in Arabic?"),
 J("أَنَا أَمْرِيكِيٌّ، وَأَهْتَمُّ بِتَعَلُّمِ اللُّغَاتِ وَتَارِيخِ الْبُلْدَانِ.","I am American, and I am interested in learning languages and the history of countries."),
 M("هَلْ وُلِدَ جَدُّكَ فِي الْوِلَايَاتِ الْمُتَّحِدَةِ؟","Was your grandfather born in the United States?"),
 J("لَا، وُلِدَ فِي قَرْيَةٍ صَغِيرَةٍ، ثُمَّ هَاجَرَ إِلَى أَمْرِيكَا.","No, he was born in a small village, then immigrated to America."),
 M("مَتَى هَاجَرَ إِلَى أَمْرِيكَا؟","When did he immigrate to America?"),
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
 M("مَاذَا تَفْعَلُ الشَّرِكَةُ؟","What does the company do?"),J("نُقَدِّمُ خَدَمَاتٍ لِلشَّرِكَاتِ.","We provide services to companies."),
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
  M("مَرْحَبًا، هَلْ أَنْتَ الرَّاكِبُ؟","Hello, are you the passenger?"),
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
  J("أَحْمَد عَلِيّ.","Ahmad Ali."),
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
          "speaker": "learner",
          "ar": "هَلْ عِنْدَكُمْ قَهْوَةٌ عَرَبِيَّةٌ؟",
          "en": "Do you have Arabic coffee?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، وَعِنْدَنَا أَيْضًا قَهْوَةٌ تُرْكِيَّةٌ وَشَايٌ بِالنَّعْنَاعِ.",
          "en": "Yes, we also have Turkish coffee and mint tea."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ عِنْدَكُمْ كَابُوتْشِينُو أَوْ إِسْبْرِيسُو؟",
          "en": "Do you have cappuccino or espresso?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ. هَلْ تُرِيدُ مَشْرُوبًا سَاخِنًا أَمْ بَارِدًا؟",
          "en": "Yes. Would you like a hot or cold drink?"
        },
        {
          "speaker": "learner",
          "ar": "أُرِيدُ فِنْجَانًا مِنَ الْقَهْوَةِ السَّاخِنَةِ مَعَ قَلِيلٍ مِنَ الْحَلِيبِ، مِنْ فَضْلِكَ.",
          "en": "I'd like a cup of hot coffee with a little milk, please."
        },
        {
          "speaker": "other",
          "ar": "مَعَ السُّكَّرِ أَمْ بِدُونِ سُكَّرٍ؟",
          "en": "With or without sugar?"
        },
        {
          "speaker": "learner",
          "ar": "بِدُونِ سُكَّرٍ، مِنْ فَضْلِكَ. وَأُرِيدُ أَيْضًا كُوبًا مِنْ عَصِيرِ الْبُرْتُقَالِ.",
          "en": "Without sugar, please. I'd also like a glass of orange juice."
        },
        {
          "speaker": "other",
          "ar": "هَلْ تُرِيدُ الثَّلْجَ فِي الْعَصِيرِ؟",
          "en": "Would you like ice in the juice?"
        },
        {
          "speaker": "learner",
          "ar": "نَعَمْ، مِنْ فَضْلِكَ.",
          "en": "Yes, please."
        },
        {
          "speaker": "other",
          "ar": "هَلْ سَتَشْرَبُ هُنَا أَمْ تُرِيدُ طَلَبَكَ لِلْخَارِجِ؟",
          "en": "Will you drink here or would you like your order to go?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "صَبَاحُ النُّورِ. مَاذَا تُقَدِّمُونَ لِلْفُطُورِ؟",
          "en": "Good morning. What do you serve for breakfast?"
        },
        {
          "speaker": "other",
          "ar": "عِنْدَنَا بَيْضٌ وَفُولٌ مُدَمَّسٌ وَلَبْنَةٌ وَجُبْنٌ.",
          "en": "We have eggs, foul medames, labneh and cheese."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ عِنْدَكُمْ فُطُورٌ غَرْبِيٌّ أَيْضًا؟",
          "en": "Do you also have a Western breakfast?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، عِنْدَنَا بَانْ كِيك وَخُبْزٌ مُحَمَّصٌ وَكُرُوَاسَان.",
          "en": "Yes, we have pancakes, toast and croissants."
        },
        {
          "speaker": "learner",
          "ar": "أُرِيدُ بَيْضًا وَخُبْزًا عَرَبِيًّا وَزَيْتُونًا، مِنْ فَضْلِكَ.",
          "en": "I'd like eggs, Arabic bread and olives, please."
        },
        {
          "speaker": "other",
          "ar": "كَيْفَ تُرِيدُ الْبَيْضَ؟ مَسْلُوقًا أَمْ مَقْلِيًّا؟",
          "en": "How would you like the eggs? Boiled or fried?"
        },
        {
          "speaker": "learner",
          "ar": "مَقْلِيًّا، مِنْ فَضْلِكَ. وَهَلْ يُمْكِنُنِي أَنْ أَطْلُبَ مَنَاقِيشَ بِالزَّعْتَرِ؟",
          "en": "Fried, please. And can I order manakish with za'atar?"
        },
        {
          "speaker": "other",
          "ar": "طَبْعًا. هَلْ تُرِيدُ الزُّبْدَةَ وَالْمُرَبَّى أَيْضًا؟",
          "en": "Of course. Would you like butter and jam as well?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "مَرْحَبًا، أُرِيدُ طَاوِلَةً لِشَخْصَيْنِ، مِنْ فَضْلِكَ.",
          "en": "Hello, a table for two, please."
        },
        {
          "speaker": "other",
          "ar": "أَهْلًا وَسَهْلًا! هَلْ تُفَضِّلُ طَاوِلَةً فِي الدَّاخِلِ أَمْ فِي الْخَارِجِ؟",
          "en": "Welcome! Would you prefer a table inside or outside?"
        },
        {
          "speaker": "learner",
          "ar": "فِي الْخَارِجِ، مِنْ فَضْلِكَ. هَلْ يُمْكِنُنَا أَنْ نَرَى قَائِمَةَ الطَّعَامِ؟",
          "en": "Outside, please. May we see the menu?"
        },
        {
          "speaker": "other",
          "ar": "طَبْعًا، تَفَضَّلْ.",
          "en": "Of course, here you go."
        },
        {
          "speaker": "learner",
          "ar": "بِمَاذَا تَنْصَحُنَا؟",
          "en": "What do you recommend?"
        },
        {
          "speaker": "other",
          "ar": "أَنْصَحُكُمْ بِالشَّاوَرْمَا أَوِ الْفَلَافِلِ. عِنْدَنَا أَيْضًا هَامْبُرْغَر وَشَطَائِرُ دَجَاجٍ.",
          "en": "I recommend the shawarma or falafel. We also have hamburgers and chicken sandwiches."
        },
        {
          "speaker": "learner",
          "ar": "أُرِيدُ شَطِيرَةَ فَلَافِلَ وَطَبَقًا مِنَ الْحُمُّصِ. وَمَا أَنْوَاعُ السَّلَطَةِ عِنْدَكُمْ؟",
          "en": "I'd like a falafel sandwich and a plate of hummus. And what kinds of salad do you have?"
        },
        {
          "speaker": "other",
          "ar": "عِنْدَنَا سَلَطَةُ سِيزَر وَفَتُّوشٌ وَتَبُّولَةٌ.",
          "en": "We have Caesar salad, fattoush and tabbouleh."
        },
        {
          "speaker": "learner",
          "ar": "سَآخُذُ التَّبُّولَةَ. وَهَلْ تَشْمَلُ الشَّطِيرَةُ الْبَطَاطَا الْمَقْلِيَّةَ؟",
          "en": "I'll have the tabbouleh. Does the sandwich include French fries?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ. هَلْ تُرِيدُ شَيْئًا آخَرَ؟",
          "en": "Yes. Would you like anything else?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "مَسَاءُ الْخَيْرِ. لَدَيْنَا حَجْزٌ لِشَخْصَيْنِ فِي السَّاعَةِ الثَّامِنَةِ.",
          "en": "Good evening. We have a reservation for two at eight o'clock."
        },
        {
          "speaker": "other",
          "ar": "أَهْلًا بِكُمْ. مَاذَا تُرِيدُونَ مِنَ الْمُقَبِّلَاتِ؟",
          "en": "Welcome. What would you like for appetizers?"
        },
        {
          "speaker": "learner",
          "ar": "حُمُّصًا وَوَرَقَ عِنَبٍ مَحْشُوًّا، مِنْ فَضْلِكَ.",
          "en": "Hummus and stuffed grape leaves, please."
        },
        {
          "speaker": "other",
          "ar": "وَمَاذَا تُرِيدُونَ كَطَبَقٍ رَئِيسِيٍّ؟ عِنْدَنَا مَنْسَفٌ وَمَقْلُوبَةٌ وَكَبَابٌ.",
          "en": "And what would you like for a main course? We have mansaf, maqluba and kebab."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ عِنْدَكُمْ أَطْبَاقٌ تَخْلُو مِنَ اللَّحْمِ، مِثْلُ الْمُجَدَّرَةِ أَوِ الْمَعْكَرُونَةِ بِالْخُضَارِ؟",
          "en": "Do you have dishes without meat, such as mujaddara or pasta with vegetables?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ. عِنْدَنَا أَيْضًا سَمَكٌ مَشْوِيٌّ وَبِيتْزَا بِالْخُضَارِ.",
          "en": "Yes. We also have grilled fish and vegetable pizza."
        },
        {
          "speaker": "learner",
          "ar": "أُرِيدُ السَّمَكَ الْمَشْوِيَّ مَعَ الْأَرُزِّ وَالْخُضَارِ. وَمَا الصَّلْصَةُ الَّتِي تُقَدَّمُ مَعَهُ؟",
          "en": "I'd like grilled fish with rice and vegetables. What sauce is served with it?"
        },
        {
          "speaker": "other",
          "ar": "صَلْصَةُ اللَّيْمُونِ. هَلْ تُرِيدُ طَبَقًا جَانِبِيًّا مِنَ الْبَطَاطَا الْمَهْرُوسَةِ؟",
          "en": "Lemon sauce. Would you like a side dish of mashed potatoes?"
        },
        {
          "speaker": "learner",
          "ar": "نَعَمْ، شُكْرًا. وَمَاذَا عِنْدَكُمْ لِلتَّحْلِيَةِ؟",
          "en": "Yes, thank you. And what do you have for dessert?"
        },
        {
          "speaker": "other",
          "ar": "عِنْدَنَا كُنَافَةٌ وَبَقْلَاوَةٌ وَمُثَلَّجَاتٌ وَكَعْكٌ.",
          "en": "We have kunafa, baklava, ice cream and cake."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "لَوْ سَمَحْتَ، لَا آكُلُ اللَّحْمَ. هَلْ عِنْدَكُمْ أَطْبَاقٌ نَبَاتِيَّةٌ؟",
          "en": "Excuse me, I don't eat meat. Do you have vegetarian dishes?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، لَدَيْنَا أَطْبَاقٌ كَثِيرَةٌ مِنَ الْخُضَارِ وَالْعَدَسِ.",
          "en": "Yes, we have many dishes made with vegetables and lentils."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ يَحْتَوِي هَذَا الطَّبَقُ عَلَى مَرَقِ الدَّجَاجِ؟",
          "en": "Does this dish contain chicken broth?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، لَكِنْ يُمْكِنُنَا تَحْضِيرُهُ بِمَرَقِ الْخُضَارِ.",
          "en": "Yes, but we can prepare it with vegetable broth."
        },
        {
          "speaker": "learner",
          "ar": "مُمْتَازٌ. هَلْ هَذَا الطَّبَقُ حَارٌّ جِدًّا؟",
          "en": "Excellent. Is this dish very spicy?"
        },
        {
          "speaker": "other",
          "ar": "قَلِيلًا. هَلْ تُرِيدُهُ بِدُونِ فِلْفِلٍ حَارٍّ؟",
          "en": "A little. Would you like it without hot pepper?"
        },
        {
          "speaker": "learner",
          "ar": "نَعَمْ. وَهَلْ يُمْكِنُكَ أَنْ تَطْلُبَ مِنَ الطَّبَّاخِ أَنْ يُحَضِّرَهُ بِدُونِ بَصَلٍ؟",
          "en": "Yes. Could you ask the cook to prepare it without onions?"
        },
        {
          "speaker": "other",
          "ar": "بِالتَّأْكِيدِ. هَلْ لَدَيْكَ حَسَاسِيَّةٌ مِنْ أَيِّ طَعَامٍ؟",
          "en": "Certainly. Do you have any food allergies?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "كَانَ كُلُّ شَيْءٍ لَذِيذًا، شُكْرًا. هَلْ يُمْكِنُكَ أَنْ تُحْضِرَ لِي الْحِسَابَ؟",
          "en": "Everything was delicious, thanks. Could you bring me the bill?"
        },
        {
          "speaker": "other",
          "ar": "بِكُلِّ سُرُورٍ. تَفَضَّلْ.",
          "en": "With pleasure. Here you go."
        },
        {
          "speaker": "learner",
          "ar": "هَلِ الْخِدْمَةُ وَالضَّرِيبَةُ مَشْمُولَتَانِ فِي السِّعْرِ؟",
          "en": "Are service and tax included in the price?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، الْمَبْلَغُ الْإِجْمَالِيُّ خَمْسَةٌ وَثَلَاثُونَ دِينَارًا.",
          "en": "Yes, the total is thirty-five dinars."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ يُمْكِنُنَا أَنْ نَقْسِمَ الْحِسَابَ؟",
          "en": "Can we split the bill?"
        },
        {
          "speaker": "other",
          "ar": "طَبْعًا. هَلْ سَتَدْفَعُونَ نَقْدًا أَمْ بِالْبِطَاقَةِ؟",
          "en": "Of course. Will you pay in cash or by card?"
        },
        {
          "speaker": "learner",
          "ar": "بِالْبِطَاقَةِ، مِنْ فَضْلِكَ. هَلْ يُمْكِنُنِي أَنْ أُضِيفَ إِكْرَامِيَّةً؟",
          "en": "By card, please. May I add a tip?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، شُكْرًا جَزِيلًا. هَلْ تُرِيدُ إِيصَالًا؟",
          "en": "Yes, thank you very much. Would you like a receipt?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "لَوْ سَمَحْتَ، أَيْنَ أَقْرَبُ صَيْدَلِيَّةٍ؟",
          "en": "Excuse me, where is the nearest pharmacy?"
        },
        {
          "speaker": "other",
          "ar": "هُنَاكَ صَيْدَلِيَّةٌ فِي هَذَا الشَّارِعِ.",
          "en": "There is a pharmacy on this street."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ هِيَ قَرِيبَةٌ مِنَ الْبَنْكِ؟",
          "en": "Is it near the bank?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، وَهُنَاكَ مَطْعَمٌ بِجَانِبِهَا.",
          "en": "Yes, and there is a restaurant beside it."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "كَيْفَ أَصِلُ إِلَى الْمَتْحَفِ؟",
          "en": "How do I get to the museum?"
        },
        {
          "speaker": "other",
          "ar": "اِمْشِ مُسْتَقِيمًا حَتَّى التَّقَاطُعِ.",
          "en": "Walk straight until the intersection."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ أَنْعَطِفُ يَمِينًا أَمْ يَسَارًا؟",
          "en": "Do I turn right or left?"
        },
        {
          "speaker": "other",
          "ar": "اِنْعَطِفْ يَسَارًا عِنْدَ إِشَارَةِ الْمُرُورِ.",
          "en": "Turn left at the traffic light."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "أَيْنَ مَكْتَبُ الْبَرِيدِ بِالضَّبْطِ؟",
          "en": "Where exactly is the post office?"
        },
        {
          "speaker": "other",
          "ar": "إِنَّهُ بَيْنَ الْبَنْكِ وَالْمَكْتَبَةِ.",
          "en": "It is between the bank and the library."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ هُوَ أَمَامَ الْمَسْجِدِ أَمْ خَلْفَهُ؟",
          "en": "Is it in front of the mosque or behind it?"
        },
        {
          "speaker": "other",
          "ar": "إِنَّهُ مُقَابِلَ الْمَسْجِدِ، عَلَى الْجَانِبِ الْآخَرِ مِنَ الشَّارِعِ.",
          "en": "It is opposite the mosque, on the other side of the street."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "كَمْ تَبْعُدُ مَحَطَّةُ الْقِطَارِ مِنْ هُنَا؟",
          "en": "How far is the train station from here?"
        },
        {
          "speaker": "other",
          "ar": "تَبْعُدُ حَوَالَيْ كِيلُومِتْرَيْنِ.",
          "en": "It's about two kilometers away."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ يُمْكِنُنِي أَنْ أَذْهَبَ إِلَيْهَا مَشْيًا؟",
          "en": "Can I go there on foot?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، يَسْتَغْرِقُ الْمَشْيُ حَوَالَيْ نِصْفِ سَاعَةٍ.",
          "en": "Yes, walking takes about half an hour."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "فِي أَيِّ طَابِقٍ يَقَعُ مَكْتَبُ الْمَعْلُومَاتِ؟",
          "en": "Which floor is the information desk on?"
        },
        {
          "speaker": "other",
          "ar": "فِي الطَّابِقِ الثَّانِي، فِي نِهَايَةِ الْمَمَرِّ.",
          "en": "On the second floor, at the end of the corridor."
        },
        {
          "speaker": "learner",
          "ar": "أَيْنَ الْمِصْعَدُ؟",
          "en": "Where is the elevator?"
        },
        {
          "speaker": "other",
          "ar": "ادْخُلْ مِنْ هَذَا الْبَابِ، ثُمَّ اِصْعَدْ بِالْمِصْعَدِ.",
          "en": "Enter through this door, then go up in the elevator."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "آسِف، لَقَدْ ضَلَلْتُ الطَّرِيقَ. أَيْنَ نَحْنُ الْآنَ؟",
          "en": "Sorry, I've lost my way. Where are we now?"
        },
        {
          "speaker": "other",
          "ar": "نَحْنُ فِي وَسَطِ الْمَدِينَةِ.",
          "en": "We are in the city center."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ يُمْكِنُكَ أَنْ تُرِيَنِي مَوْقِعَنَا عَلَى الْخَرِيطَةِ؟",
          "en": "Could you show me our location on the map?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، نَحْنُ هُنَا بِالْقُرْبِ مِنَ السَّاحَةِ.",
          "en": "Yes, we're here near the square."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "سَبْعَ تُفَّاحَاتٍ وَثَلَاثَ بُرْتُقَالَاتٍ، مِنْ فَضْلِكَ.",
          "en": "Seven apples and three oranges, please."
        },
        {
          "speaker": "other",
          "ar": "عَشْرُ قِطَعٍ فِي الْمَجْمُوعِ.",
          "en": "Ten pieces in total."
        },
        {
          "speaker": "learner",
          "ar": "كَمْ ثَمَنُهَا؟",
          "en": "How much are they?"
        },
        {
          "speaker": "other",
          "ar": "اثْنَا عَشَرَ دِينَارًا.",
          "en": "Twelve dinars."
        },
        {
          "speaker": "learner",
          "ar": "تَفَضَّلْ، خَمْسَةَ عَشَرَ دِينَارًا.",
          "en": "Here you go, fifteen dinars."
        },
        {
          "speaker": "other",
          "ar": "وَهَذَا الْبَاقِي: ثَلَاثَةُ دَنَانِيرَ.",
          "en": "And here's your change: three dinars."
        },
        {
          "speaker": "learner",
          "ar": "شُكْرًا. مَا رَقْمُ الْمَحَلِّ؟",
          "en": "Thanks. What is the shop number?"
        },
        {
          "speaker": "other",
          "ar": "الْمَحَلُّ رَقْمُ مِئَةٍ وَثَلَاثَةٍ وَعِشْرِينَ.",
          "en": "It's shop number one hundred and twenty-three."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "هَلْ هَذِهِ الْبَوَّابَةُ الْأُولَى؟",
          "en": "Is this the first gate?"
        },
        {
          "speaker": "other",
          "ar": "لَا، هَذِهِ الْبَوَّابَةُ الثَّانِيَةُ.",
          "en": "No, this is the second gate."
        },
        {
          "speaker": "learner",
          "ar": "أَيْنَ الْبَوَّابَةُ الثَّالِثَةُ؟",
          "en": "Where is the third gate?"
        },
        {
          "speaker": "other",
          "ar": "بَعْدَ الْبَوَّابَةِ الثَّانِيَةِ، قَبْلَ الرَّابِعَةِ.",
          "en": "After the second gate, before the fourth."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "أُرِيدُ كِيلُوغْرَامًا مِنَ الْبَنَادُورَةِ.",
          "en": "I'd like one kilogram of tomatoes."
        },
        {
          "speaker": "other",
          "ar": "هَلْ تُرِيدُ أَيْضًا نِصْفَ كِيلُوغْرَامٍ مِنَ الْخِيَارِ؟",
          "en": "Would you also like half a kilogram of cucumbers?"
        },
        {
          "speaker": "learner",
          "ar": "نَعَمْ، وَمِئَتَيْ غِرَامٍ مِنَ الْجُبْنِ.",
          "en": "Yes, and two hundred grams of cheese."
        },
        {
          "speaker": "other",
          "ar": "هَلْ تَحْتَاجُ إِلَى شَيْءٍ آخَرَ؟",
          "en": "Do you need anything else?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "كَمْ طُولُ هَذِهِ الطَّاوِلَةِ؟",
          "en": "How long is this table?"
        },
        {
          "speaker": "other",
          "ar": "طُولُهَا مِتْرٌ وَنِصْفٌ، وَعَرْضُهَا ثَمَانُونَ سَنْتِيمِتْرًا.",
          "en": "It's one and a half meters long and eighty centimeters wide."
        },
        {
          "speaker": "learner",
          "ar": "وَكَمِ ارْتِفَاعُهَا؟",
          "en": "And how high is it?"
        },
        {
          "speaker": "other",
          "ar": "ارْتِفَاعُهَا خَمْسَةٌ وَسَبْعُونَ سَنْتِيمِتْرًا.",
          "en": "Its height is seventy-five centimeters."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "هَلْ هُنَاكَ خَصْمٌ عَلَى هَذِهِ السَّاعَةِ؟",
          "en": "Is there a discount on this watch?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، عَشَرَةٌ فِي الْمِئَةِ.",
          "en": "Yes, ten percent."
        },
        {
          "speaker": "learner",
          "ar": "كَانَ سِعْرُهَا مِئَةَ دِينَارٍ. كَمْ سِعْرُهَا الْآنَ؟",
          "en": "It was a hundred dinars. How much is it now?"
        },
        {
          "speaker": "other",
          "ar": "تِسْعُونَ دِينَارًا.",
          "en": "Ninety dinars."
        },
        {
          "speaker": "learner",
          "ar": "وَهَذَا الْقَمِيصُ؟",
          "en": "And this shirt?"
        },
        {
          "speaker": "other",
          "ar": "سِعْرُهُ نِصْفُ السِّعْرِ الْأَصْلِيِّ.",
          "en": "Its price is half the original price."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "هَلْ عِنْدَكُمْ صُنْدُوقٌ أَكْبَرُ مِنْ هَذَا؟",
          "en": "Do you have a box bigger than this one?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، عِنْدَنَا صُنْدُوقٌ مُرَبَّعٌ وَآخَرُ مُسْتَطِيلٌ.",
          "en": "Yes, we have a square box and another that is rectangular."
        },
        {
          "speaker": "learner",
          "ar": "أُفَضِّلُ الشَّكْلَ الْمُسْتَطِيلَ. مِمَّ صُنِعَ؟",
          "en": "I prefer the rectangular shape. What is it made of?"
        },
        {
          "speaker": "other",
          "ar": "مِنَ الْخَشَبِ. وَهَذَا الصُّنْدُوقُ الدَّائِرِيُّ مِنَ الْمَعْدِنِ.",
          "en": "Of wood. This round box is made of metal."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "لَوْ سَمَحْتَ، كَمِ السَّاعَةُ الْآنَ؟",
          "en": "Excuse me, what time is it now?"
        },
        {
          "speaker": "other",
          "ar": "السَّاعَةُ التَّاسِعَةُ وَالرُّبْعُ.",
          "en": "It's quarter past nine."
        },
        {
          "speaker": "learner",
          "ar": "مَتَى يَبْدَأُ الدَّرْسُ؟",
          "en": "When does the lesson start?"
        },
        {
          "speaker": "other",
          "ar": "فِي السَّاعَةِ التَّاسِعَةِ وَالنِّصْفِ.",
          "en": "At half past nine."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "هَلْ يَفْتَحُ الْمَطْعَمُ فِي الصَّبَاحِ؟",
          "en": "Does the restaurant open in the morning?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، بَعْدَ شُرُوقِ الشَّمْسِ.",
          "en": "Yes, after sunrise."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ تُقَدِّمُونَ الْغَدَاءَ عِنْدَ الظُّهْرِ؟",
          "en": "Do you serve lunch at noon?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، وَالْعَشَاءَ فِي الْمَسَاءِ.",
          "en": "Yes, and dinner in the evening."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "الْيَوْمَ الثُّلَاثَاءُ، الْخَامِسَ عَشَرَ مِنْ يُونْيُو.",
          "en": "Today is Tuesday, the fifteenth of June."
        },
        {
          "speaker": "other",
          "ar": "هَلْ هَذَا تَارِيخُ عِيدِ مِيلَادِكَ؟",
          "en": "Is that your birthday?"
        },
        {
          "speaker": "learner",
          "ar": "نَعَمْ، وُلِدْتُ عَامَ أَلْفَيْنِ.",
          "en": "Yes, I was born in 2000."
        },
        {
          "speaker": "other",
          "ar": "مَتَى سَتَحْتَفِلُ بِعِيدِ مِيلَادِكَ؟",
          "en": "When will you celebrate your birthday?"
        },
        {
          "speaker": "learner",
          "ar": "يَوْمَ السَّبْتِ الْقَادِمِ، مَعَ عَائِلَتِي.",
          "en": "Next Saturday, with my family."
        },
        {
          "speaker": "other",
          "ar": "نُسَمِّي شَهْرَ يُونْيُو حَزِيرَانَ هُنَا.",
          "en": "Here we call the month of June Ḥazīrān."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "مَتَى يَفْتَحُ الْمَتْحَفُ؟",
          "en": "When does the museum open?"
        },
        {
          "speaker": "other",
          "ar": "يَفْتَحُ مِنَ السَّاعَةِ التَّاسِعَةِ صَبَاحًا.",
          "en": "It opens at nine in the morning."
        },
        {
          "speaker": "learner",
          "ar": "وَمَتَى يُغْلِقُ؟",
          "en": "And when does it close?"
        },
        {
          "speaker": "other",
          "ar": "فِي السَّاعَةِ الْخَامِسَةِ مَسَاءً.",
          "en": "At five in the evening."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "مُنْذُ مَتَى تَعْمَلُ هُنَا؟",
          "en": "How long have you worked here?"
        },
        {
          "speaker": "other",
          "ar": "أَعْمَلُ هُنَا مُنْذُ ثَلَاثِ سَنَوَاتٍ.",
          "en": "I've worked here for three years."
        },
        {
          "speaker": "learner",
          "ar": "كَمْ سَيَسْتَغْرِقُ وُصُولُ سَيَّارَةِ الْأُجْرَةِ؟",
          "en": "How long will it take for the taxi to arrive?"
        },
        {
          "speaker": "other",
          "ar": "سَتَصِلُ بَعْدَ عِشْرِينَ دَقِيقَةً.",
          "en": "It will arrive in twenty minutes."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "عَادَةً مَرَّتَيْنِ أَوْ ثَلَاثَ مَرَّاتٍ.",
          "en": "Usually two or three times."
        },
        {
          "speaker": "other",
          "ar": "هَلْ سَافَرْتَ إِلَى هُنَا الْعَامَ الْمَاضِيَ؟",
          "en": "Did you travel here last year?"
        },
        {
          "speaker": "learner",
          "ar": "لَا، وَصَلْتُ أَمْسِ، وَسَأُغَادِرُ الْأُسْبُوعَ الْقَادِمَ.",
          "en": "No, I arrived yesterday and will leave next week."
        },
        {
          "speaker": "other",
          "ar": "هَلْ تَزُورُ الْمَتَاحِفَ غَالِبًا؟",
          "en": "Do you often visit museums?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "هَلْ هَذِهِ الْمِنْطَقَةُ آمِنَةٌ؟",
          "en": "Is this area safe?"
        },
        {
          "speaker": "other",
          "ar": "هَذَا الشَّارِعُ مُزْدَحِمٌ فِي النَّهَارِ.",
          "en": "This street is busy during the day."
        },
        {
          "speaker": "learner",
          "ar": "وَهَلْ يُوجَدُ نَاسٌ هُنَا فِي اللَّيْلِ؟",
          "en": "And are there people here at night?"
        },
        {
          "speaker": "other",
          "ar": "يُغْلِقُ كَثِيرٌ مِنَ الْمَحَلَّاتِ فِي الْمَسَاءِ.",
          "en": "Many shops close in the evening."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "مَا مَعْنَى هَذِهِ اللَّافِتَةِ؟",
          "en": "What does this sign mean?"
        },
        {
          "speaker": "other",
          "ar": "مَكْتُوبٌ عَلَيْهَا «خَطَرٌ، مَمْنُوعُ الدُّخُولِ».",
          "en": "It says “Danger, no entry.”"
        },
        {
          "speaker": "learner",
          "ar": "لِمَاذَا يُمْنَعُ الدُّخُولُ؟",
          "en": "Why is entry prohibited?"
        },
        {
          "speaker": "other",
          "ar": "هُنَاكَ أَعْمَالُ صِيَانَةٍ فِي الدَّاخِلِ.",
          "en": "There is maintenance work inside."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "مِنْ فَضْلِكَ، أَحْتَاجُ إِلَى مُسَاعَدَةٍ عَاجِلَةٍ.",
          "en": "Please, I need urgent help."
        },
        {
          "speaker": "other",
          "ar": "مَا الَّذِي حَدَثَ؟",
          "en": "What happened?"
        },
        {
          "speaker": "learner",
          "ar": "هُنَاكَ حَادِثٌ فِي الشَّارِعِ.",
          "en": "There is an accident in the street."
        },
        {
          "speaker": "other",
          "ar": "مَا مَوْقِعُكَ بِالضَّبْطِ؟",
          "en": "What is your exact location?"
        },
        {
          "speaker": "learner",
          "ar": "أَنَا أَمَامَ الْمَتْحَفِ، بِجَانِبِ الْمَدْخَلِ.",
          "en": "I'm in front of the museum, beside the entrance."
        },
        {
          "speaker": "other",
          "ar": "فَهِمْتُ. هَلْ يُوجَدُ أَحَدٌ مُصَابٌ؟",
          "en": "I understand. Is anyone injured?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "هَلْ أَنْتَ بِخَيْرٍ؟ هَلْ تَحْتَاجُ إِلَى مُسَاعَدَةٍ؟",
          "en": "Are you all right? Do you need help?"
        },
        {
          "speaker": "other",
          "ar": "لَسْتُ بِخَيْرٍ. أَشْعُرُ بِالدُّوَارِ.",
          "en": "I'm not well. I feel dizzy."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ تُرِيدُ أَنْ أَتَّصِلَ بِشَخْصٍ مِنْ عَائِلَتِكَ؟",
          "en": "Would you like me to call someone in your family?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، مِنْ فَضْلِكَ.",
          "en": "Yes, please."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "مَا هَذَا الصَّوْتُ؟",
          "en": "What is that sound?"
        },
        {
          "speaker": "other",
          "ar": "إِنَّهُ صَوْتُ جِهَازِ الْإِنْذَارِ.",
          "en": "It's the alarm."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ هُنَاكَ حَرِيقٌ؟",
          "en": "Is there a fire?"
        },
        {
          "speaker": "other",
          "ar": "مِنْ فَضْلِكَ، اتَّبِعْ تَعْلِيمَاتِ الْإِخْلَاءِ.",
          "en": "Please follow the evacuation instructions."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "لَا أَسْتَطِيعُ أَنْ أَجِدَ صَدِيقِي.",
          "en": "I can't find my friend."
        },
        {
          "speaker": "other",
          "ar": "مَتَى رَأَيْتَهُ آخِرَ مَرَّةٍ؟",
          "en": "When did you last see him?"
        },
        {
          "speaker": "learner",
          "ar": "مُنْذُ نِصْفِ سَاعَةٍ، عِنْدَ مَدْخَلِ السُّوقِ.",
          "en": "Half an hour ago, at the market entrance."
        },
        {
          "speaker": "other",
          "ar": "هَلْ حَاوَلْتَ الِاتِّصَالَ بِهِ؟",
          "en": "Have you tried calling him?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "مَرْحَبًا، أُعَانِي مِنْ نَزْلَةِ بَرْدٍ.",
          "en": "Hello, I have a cold."
        },
        {
          "speaker": "other",
          "ar": "مَا الْأَعْرَاضُ الَّتِي تُعَانِي مِنْهَا؟",
          "en": "What symptoms are you experiencing?"
        },
        {
          "speaker": "learner",
          "ar": "عِنْدِي سُعَالٌ وَأَلَمٌ فِي الْحَلْقِ وَسَيَلَانٌ فِي الْأَنْفِ.",
          "en": "I have a cough, sore throat and runny nose."
        },
        {
          "speaker": "other",
          "ar": "هَلْ تُعَانِي مِنَ الصُّدَاعِ أَوِ الْحُمَّى؟",
          "en": "Do you have a headache or fever?"
        },
        {
          "speaker": "learner",
          "ar": "عِنْدِي صُدَاعٌ، وَلَا أَعْرِفُ إِنْ كَانَتْ عِنْدِي حُمَّى.",
          "en": "I have a headache, and I don't know if I have a fever."
        },
        {
          "speaker": "other",
          "ar": "مُنْذُ مَتَى وَأَنْتَ تَشْعُرُ بِهَذِهِ الْأَعْرَاضِ؟",
          "en": "How long have you had these symptoms?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "هَلْ هَذَا الدَّوَاءُ عَلَى شَكْلِ أَقْرَاصٍ أَمْ شَرَابٍ؟",
          "en": "Is this medicine in the form of tablets or syrup?"
        },
        {
          "speaker": "other",
          "ar": "هَذِهِ الْعُبْوَةُ تَحْتَوِي عَلَى أَقْرَاصٍ.",
          "en": "This package contains tablets."
        },
        {
          "speaker": "learner",
          "ar": "وَهَلْ عِنْدَكُمْ كَبْسُولَاتٌ أَوْ قَطَرَاتٌ لِلْأَنْفِ؟",
          "en": "Do you have capsules or nasal drops?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، مَا اسْمُ الدَّوَاءِ الَّذِي تَبْحَثُ عَنْهُ؟",
          "en": "Yes, what is the name of the medicine you are looking for?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "مَا الْجُرْعَةُ الْمَكْتُوبَةُ فِي هَذِهِ التَّعْلِيمَاتِ؟",
          "en": "What dose is written in these instructions?"
        },
        {
          "speaker": "other",
          "ar": "هَلْ مَعَكَ وَصْفَةُ الطَّبِيبِ؟",
          "en": "Do you have the doctor's prescription?"
        },
        {
          "speaker": "learner",
          "ar": "نَعَمْ. كَمْ مَرَّةً فِي الْيَوْمِ يَجِبُ أَنْ أَتَنَاوَلَ الدَّوَاءَ؟",
          "en": "Yes. How many times a day should I take the medicine?"
        },
        {
          "speaker": "other",
          "ar": "سَأُرَاجِعُ الْوَصْفَةَ وَأَشْرَحُ لَكَ التَّعْلِيمَاتِ.",
          "en": "I'll review the prescription and explain the instructions to you."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ يُؤْخَذُ قَبْلَ الطَّعَامِ أَمْ بَعْدَهُ؟ وَهَلْ لَهُ آثَارٌ جَانِبِيَّةٌ؟",
          "en": "Is it taken before or after food? Does it have side effects?"
        },
        {
          "speaker": "other",
          "ar": "هَلْ تَتَنَاوَلُ أَدْوِيَةً أُخْرَى أَوْ لَدَيْكَ حَسَاسِيَّةٌ مِنْ دَوَاءٍ؟",
          "en": "Do you take other medicines or have an allergy to a medicine?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "هَذِهِ وَصْفَةٌ مِنَ الطَّبِيبِ. هَلْ هَذَا الدَّوَاءُ مُتَوَفِّرٌ؟",
          "en": "Here's a prescription from the doctor. Is this medicine available?"
        },
        {
          "speaker": "other",
          "ar": "لَحْظَةً، سَأَتَحَقَّقُ مِنَ الْمَخْزُونِ.",
          "en": "One moment, I'll check the stock."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ أَحْتَاجُ إِلَى وَصْفَةٍ لِلدَّوَاءِ الْآخَرِ أَيْضًا؟",
          "en": "Do I need a prescription for the other medicine too?"
        },
        {
          "speaker": "other",
          "ar": "سَأَتَحَقَّقُ مِمَّا إِذَا كَانَ يَحْتَاجُ إِلَى وَصْفَةٍ.",
          "en": "I'll check whether it requires one."
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "هَلْ تُقَدِّمُونَ خِدْمَةَ التَّطْعِيمِ هُنَا؟",
          "en": "Do you offer vaccination services here?"
        },
        {
          "speaker": "other",
          "ar": "أَيُّ لِقَاحٍ تُرِيدُ أَنْ تَسْأَلَ عَنْهُ؟",
          "en": "Which vaccine would you like to ask about?"
        },
        {
          "speaker": "learner",
          "ar": "لِقَاحُ الْإِنْفِلُوَنْزَا. هَلْ أَحْتَاجُ إِلَى مَوْعِدٍ؟",
          "en": "The influenza vaccine. Do I need an appointment?"
        },
        {
          "speaker": "other",
          "ar": "سَأَتَحَقَّقُ مِنَ الْمَوَاعِيدِ وَمَكَانِ تَقْدِيمِ الْخِدْمَةِ.",
          "en": "I'll check the appointment times and service location."
        },
        {
          "speaker": "learner",
          "ar": "مَعِي سِجِلُّ التَّطْعِيمَاتِ السَّابِقَةِ.",
          "en": "I have my previous vaccination record."
        },
        {
          "speaker": "other",
          "ar": "هَلْ يُمْكِنُكَ أَنْ تُرِيَنِيهِ؟",
          "en": "Could you show it to me?"
        },
        {
          "speaker": "learner",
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
          "speaker": "learner",
          "ar": "أُرِيدُ أَنْ أَشْتَرِيَ مِقْيَاسَ حَرَارَةٍ وَضِمَادَاتٍ.",
          "en": "I'd like to buy a thermometer and bandages."
        },
        {
          "speaker": "other",
          "ar": "هُمَا فِي هَذَا الْقِسْمِ، عَلَى الرَّفِّ الثَّانِي.",
          "en": "They're in this section, on the second shelf."
        },
        {
          "speaker": "learner",
          "ar": "هَلْ عِنْدَكُمْ كَرِيمٌ وَاقٍ مِنَ الشَّمْسِ؟",
          "en": "Do you have sunscreen?"
        },
        {
          "speaker": "other",
          "ar": "نَعَمْ، بِجَانِبِ الشَّامْبُو وَالصَّابُونِ.",
          "en": "Yes, next to the shampoo and soap."
        },
        {
          "speaker": "learner",
          "ar": "أَحْتَاجُ أَيْضًا إِلَى مَعْجُونِ أَسْنَانٍ، وَمُزِيلِ عَرَقٍ، وَمَنَادِيلَ وَرَقِيَّةٍ.",
          "en": "I also need toothpaste, deodorant and tissues."
        },
        {
          "speaker": "other",
          "ar": "طَبْعًا، هَلْ تُرِيدُ فُرْشَاةَ أَسْنَانٍ أَيْضًا؟",
          "en": "Of course, would you like a toothbrush as well?"
        },
        {
          "speaker": "learner",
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

// Chapters 12–21: travel, essential services, and daily life.
window.MOSA_LESSONS.push(...[
  {
    "id": "hospital",
    "title": "Hospital",
    "arabic": "الْمُسْتَشْفَى",
    "other": "Doctor",
    "role": "Doctor",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Checking in",
        "arabic": "التَّسْجِيلُ فِي الْمُسْتَشْفَى",
        "role": "Receptionist",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَرْحَبًا، أَحْتَاجُ إِلَى رُؤْيَةِ طَبِيبٍ.",
            "en": "Hello, I need to see a doctor."
          },
          {
            "speaker": "other",
            "ar": "هَلْ لَدَيْكَ مَوْعِدٌ؟",
            "en": "Do you have an appointment?"
          },
          {
            "speaker": "learner",
            "ar": "لَا، أَنَا مَرِيضٌ مُنْذُ الْبَارِحَةِ.",
            "en": "No, I have been sick since last night."
          },
          {
            "speaker": "other",
            "ar": "مَا اسْمُكَ؟ وَهَلْ لَدَيْكَ تَأْمِينٌ صِحِّيٌّ؟",
            "en": "What is your name, and do you have health insurance?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، هَذِهِ بِطَاقَةُ التَّأْمِينِ.",
            "en": "Yes, here is my insurance card."
          },
          {
            "speaker": "other",
            "ar": "اِمْلَأْ هَذِهِ الِاسْتِمَارَةَ وَانْتَظِرْ فِي الْقِسْمِ التَّالِي.",
            "en": "Fill out this form and wait in the next department."
          }
        ]
      },
      {
        "title": "Describing illness",
        "arabic": "وَصْفُ الْمَرَضِ",
        "role": "Doctor",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُعَانِي مِنْ حُمَّى وَصُدَاعٍ وَأَلَمٍ فِي الْبَطْنِ.",
            "en": "I have a fever, a headache, and abdominal pain."
          },
          {
            "speaker": "other",
            "ar": "مُنْذُ مَتَى وَأَنْتَ تَشْعُرُ بِهَذِهِ الْأَعْرَاضِ؟",
            "en": "How long have you been feeling these symptoms?"
          },
          {
            "speaker": "learner",
            "ar": "مُنْذُ يَوْمَيْنِ، وَأَشْعُرُ بِضَعْفٍ شَدِيدٍ.",
            "en": "For two days, and I feel very weak."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تَشْعُرُ بِالْغَثَيَانِ أَيْضًا؟",
            "en": "Do you also feel nauseated?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَمَعِدَتِي تُؤْلِمُنِي.",
            "en": "Yes, and my stomach hurts."
          },
          {
            "speaker": "other",
            "ar": "سَأَفْحَصُكَ وَأَسْأَلُكَ عَنْ حَالَتِكَ الصِّحِّيَّةِ.",
            "en": "I will examine you and ask you about your health condition."
          }
        ]
      },
      {
        "title": "Fractures and sprains",
        "arabic": "الْكُسُورُ وَالِالْتِوَاءَاتُ",
        "role": "Doctor",
        "lines": [
          {
            "speaker": "learner",
            "ar": "سَقَطْتُ وَأُصِبْتُ فِي كَاحِلِي.",
            "en": "I fell and injured my ankle."
          },
          {
            "speaker": "other",
            "ar": "هَلْ يُؤْلِمُكَ كَاحِلُكَ أَمْ رُكْبَتُكَ؟",
            "en": "Does your ankle hurt, or your knee?"
          },
          {
            "speaker": "learner",
            "ar": "كَاحِلِي، وَلَا أَسْتَطِيعُ الْوُقُوفَ عَلَى قَدَمِي.",
            "en": "My ankle, and I can't stand on my foot."
          },
          {
            "speaker": "other",
            "ar": "سَنَفْحَصُ عَظْمَ السَّاقِ وَنَطْلُبُ صُورَةَ أَشِعَّةٍ.",
            "en": "We will examine the leg bone and request an X-ray."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هُوَ كَسْرٌ أَمِ الْتِوَاءٌ؟",
            "en": "Is it a fracture or a sprain?"
          },
          {
            "speaker": "other",
            "ar": "سَنَعْرِفُ ذَلِكَ بَعْدَ الْفَحْصِ.",
            "en": "We will know after the examination."
          }
        ]
      },
      {
        "title": "Body parts and examination",
        "arabic": "أَجْزَاءُ الْجِسْمِ وَالْفَحْصُ",
        "role": "Doctor",
        "lines": [
          {
            "speaker": "learner",
            "ar": "عِنْدِي أَلَمٌ فِي ذِرَاعِي وَكَتِفِي.",
            "en": "I have pain in my arm and shoulder."
          },
          {
            "speaker": "other",
            "ar": "هَلْ يَصِلُ الْأَلَمُ إِلَى الْمِرْفَقِ أَوِ الْيَدِ؟",
            "en": "Does the pain reach the elbow or hand?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَأَشْعُرُ بِأَلَمٍ فِي رَقَبَتِي أَيْضًا.",
            "en": "Yes, and I also feel pain in my neck."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تَسْتَطِيعُ تَحْرِيكَ أَصَابِعِكَ؟",
            "en": "Can you move your fingers?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَلَكِنَّ ظَهْرِي يُؤْلِمُنِي عِنْدَمَا أَتَحَرَّكُ.",
            "en": "Yes, but my back hurts when I move."
          },
          {
            "speaker": "other",
            "ar": "سَأَفْحَصُ الذِّرَاعَ وَالظَّهْرَ.",
            "en": "I will examine your arm and back."
          }
        ]
      },
      {
        "title": "Seeing a nurse",
        "arabic": "مُقَابَلَةُ الْمُمَرِّضِ",
        "role": "Nurse",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ أَنْتَ الْمُمَرِّضُ الْمَسْؤُولُ عَنْ هَذَا الْقِسْمِ؟",
            "en": "Are you the nurse responsible for this department?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، سَأَقِيسُ دَرَجَةَ حَرَارَتِكَ وَضَغْطَ دَمِكَ.",
            "en": "Yes, I will measure your temperature and blood pressure."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَحْتَاجُ الطَّبِيبُ إِلَى تَحْلِيلِ دَمٍ؟",
            "en": "Does the doctor need a blood test?"
          },
          {
            "speaker": "other",
            "ar": "سَنُرَاجِعُ طَلَبَ الطَّبِيبِ فِي سِجِلِّكَ الطِّبِّيِّ.",
            "en": "We will review the doctor's request in your medical record."
          },
          {
            "speaker": "learner",
            "ar": "مَتَى سَأَحْصُلُ عَلَى نَتِيجَةِ التَّحْلِيلِ؟",
            "en": "When will I get the test result?"
          },
          {
            "speaker": "other",
            "ar": "سَنُخْبِرُكَ عِنْدَمَا تَكُونُ النَّتِيجَةُ جَاهِزَةً.",
            "en": "We will tell you when the result is ready."
          }
        ]
      },
      {
        "title": "Dental and sensory problems",
        "arabic": "طَبِيبُ الْأَسْنَانِ وَالْحَوَاسُّ",
        "role": "Doctor",
        "lines": [
          {
            "speaker": "learner",
            "ar": "عِنْدِي أَلَمٌ فِي فَمِي، وَإِحْدَى أَسْنَانِي تُؤْلِمُنِي.",
            "en": "I have pain in my mouth, and one of my teeth hurts."
          },
          {
            "speaker": "other",
            "ar": "هَلْ حَجَزْتَ مَوْعِدًا مَعَ طَبِيبِ الْأَسْنَانِ؟",
            "en": "Have you booked an appointment with the dentist?"
          },
          {
            "speaker": "learner",
            "ar": "لَا، وَقَبْلَ ذَلِكَ كُنْتُ أُعَانِي مِنْ أَلَمٍ فِي أُذُنِي.",
            "en": "No, and before that I had pain in my ear."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تَسْمَعُ جَيِّدًا الْآنَ؟",
            "en": "Can you hear well now?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَلَا تُوجَدُ مُشْكِلَةٌ فِي عَيْنَيَّ.",
            "en": "Yes, and there is no problem with my eyes."
          },
          {
            "speaker": "other",
            "ar": "سَأُسَجِّلُ هَذِهِ الْمَعْلُومَاتِ وَأُحِيلُكَ إِلَى الطَّبِيبِ الْمُخْتَصِّ.",
            "en": "I will record this information and refer you to the specialist."
          }
        ]
      },
      {
        "title": "Treatment and follow-up",
        "arabic": "الْعِلَاجُ وَالْمُتَابَعَةُ",
        "role": "Doctor",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ أَحْتَاجُ إِلَى الْبَقَاءِ فِي الْمُسْتَشْفَى؟",
            "en": "Do I need to stay in the hospital?"
          },
          {
            "speaker": "other",
            "ar": "سَنُرَاجِعُ نَتَائِجَ الْفُحُوصِ أَوَّلًا.",
            "en": "We will review the examination results first."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي الْحُصُولُ عَلَى تَقْرِيرٍ طِبِّيٍّ؟",
            "en": "May I have a medical report?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَسَتَحْصُلُ عَلَى تَعْلِيمَاتٍ مَكْتُوبَةٍ.",
            "en": "Yes, and you will receive written instructions."
          },
          {
            "speaker": "learner",
            "ar": "كَيْفَ أَحْجِزُ مَوْعِدًا آخَرَ لِلْمُتَابَعَةِ؟",
            "en": "How do I book another appointment for follow-up?"
          },
          {
            "speaker": "other",
            "ar": "اِتَّصِلْ بِالْعِيَادَةِ لِتَحْدِيدِ الْمَوْعِدِ.",
            "en": "Call the clinic to arrange the appointment."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "الْقَلْبُ وَالرِّئَتَانِ فِي الصَّدْرِ.",
            "en": "The heart and lungs are in the chest."
          },
          {
            "speaker": "narrator",
            "ar": "الدِّمَاغُ دَاخِلَ الرَّأْسِ.",
            "en": "The brain is inside the head."
          },
          {
            "speaker": "narrator",
            "ar": "أَمَسُّ الْجِلْدَ بِكَفِّ يَدِي.",
            "en": "I touch the skin with the palm of my hand."
          },
          {
            "speaker": "narrator",
            "ar": "أَشَمُّ الرَّائِحَةَ بِأَنْفِي وَأَسْمَعُ الصَّوْتَ بِأُذُنِي.",
            "en": "I smell the scent with my nose and hear the sound with my ear."
          },
          {
            "speaker": "narrator",
            "ar": "أُلَاحِظُ جُرْحًا صَغِيرًا فِي وَجْهِي.",
            "en": "I notice a small wound on my face."
          },
          {
            "speaker": "narrator",
            "ar": "أَذْهَبُ إِلَى الْمُسْتَوْصَفِ لِرُؤْيَةِ الطَّبِيبِ.",
            "en": "I go to the small clinic to see the doctor."
          }
        ]
      },
      {
        "title": "Supplemental 2",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ٢",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أُحِسُّ بِأَلَمٍ فِي حَلْقِي عِنْدَمَا أَبْلَعُ.",
            "en": "I feel pain in my throat when I swallow."
          },
          {
            "speaker": "narrator",
            "ar": "أَشْعُرُ بِأَلَمٍ عِنْدَمَا أَبُولُ.",
            "en": "I feel pain when I urinate."
          },
          {
            "speaker": "narrator",
            "ar": "أَبْصُقُ فِي كُوبٍ صَغِيرٍ لِلْفَحْصِ.",
            "en": "I spit into a small cup for the examination."
          },
          {
            "speaker": "narrator",
            "ar": "أُلَاحِظُ تَغَيُّرًا فِي لَوْنِ الْجِلْدِ.",
            "en": "I notice a change in the color of the skin."
          },
          {
            "speaker": "narrator",
            "ar": "عِنْدِي أَلَمٌ فِي رِجْلِي الْيُمْنَى.",
            "en": "I have pain in my right leg."
          },
          {
            "speaker": "narrator",
            "ar": "الْمُمَرِّضَةُ تَعْمَلُ فِي قِسْمِ الطَّوَارِئِ.",
            "en": "The nurse works in the emergency department."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "ak-c5-25",
        "ar": "أَشْعُرُ بِـ",
        "en": "I feel; experience",
        "tr": "ashʿuru bi-",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a1-wait",
        "ar": "أَنْتَظِرُ",
        "en": "I wait",
        "tr": "antaẓiru",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c16-27",
        "ar": "كَسْر",
        "en": "break / fracture",
        "tr": "kasr",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c16-4",
        "ar": "سُعَال",
        "en": "cough",
        "tr": "suʿāl",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c20-21",
        "ar": "طَبِيب",
        "en": "doctor",
        "tr": "ṭabīb",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c16-13",
        "ar": "إِنْفِلُوَنْزَا",
        "en": "flu",
        "tr": "infilwanzā",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "ak-c7-10",
        "ar": "مُسْتَشْفى",
        "en": "hospital",
        "tr": "mustashfā",
        "source": "Al-Kitaab Part 1 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "madina-book2-375",
        "ar": "أَمْرَضُ",
        "en": "I fall sick",
        "tr": "amraḍu",
        "source": "Madina Book 2 · p. 19",
        "kind": "core"
      },
      {
        "id": "ak2-c10-21",
        "ar": "أُعَانِي مِنْ",
        "en": "I suffer from",
        "tr": "uʿānī min",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-medical",
        "ar": "طِبِّيّ",
        "en": "medical",
        "tr": "ṭibbī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c16-2",
        "ar": "دَوَاء",
        "en": "medicine",
        "tr": "dawāʾ",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "ak-c11-14",
        "ar": "صَيْدَلِيَّة",
        "en": "pharmacy",
        "tr": "ṣaydaliyya",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c16-30",
        "ar": "وَصْفَة طِبِّيَّة",
        "en": "prescription",
        "tr": "waṣfa ṭibbiyya",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "madina-book1-239",
        "ar": "مَرِيض",
        "en": "sick",
        "tr": "marīḍ",
        "source": "Madina Book 1 · p. 11",
        "kind": "core"
      },
      {
        "id": "mango-c16-28",
        "ar": "اِلْتِوَاء",
        "en": "sprain",
        "tr": "iltiwāʾ",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c16-3",
        "ar": "أَعْرَاض",
        "en": "symptoms",
        "tr": "aʿrāḍ",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c11-18",
        "ar": "مُتْعَب",
        "en": "tired",
        "tr": "mutʿab",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c16-29",
        "ar": "لِقَاح",
        "en": "vaccine",
        "tr": "liqāḥ",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "ak2-c7-16",
        "ar": "ضَعْف",
        "en": "Weakness",
        "tr": "ḍaʿf",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a2-alive",
        "ar": "حَيّ",
        "en": "alive",
        "tr": "ḥayy",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c10-28",
        "ar": "مَوْعِد",
        "en": "appointment",
        "tr": "mawʿid",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-care-noun",
        "ar": "عِنَايَة",
        "en": "care",
        "tr": "ʿināya",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-45",
        "ar": "مُسْتَوْصَف",
        "en": "clinic, small hospital",
        "tr": "mustawṣaf",
        "source": "Madina Book 1 · p. 2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-dentist",
        "ar": "طَبِيب أَسْنَان",
        "en": "dentist",
        "tr": "ṭabīb asnān",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-disease",
        "ar": "مَرَض",
        "en": "disease",
        "tr": "maraḍ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c16-5",
        "ar": "صُدَاع",
        "en": "headache",
        "tr": "ṣudāʿ",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "remaining-a1-health",
        "ar": "صِحَّة",
        "en": "health",
        "tr": "ṣiḥḥa",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-healthy",
        "ar": "صِحِّيّ",
        "en": "healthy",
        "tr": "ṣiḥḥī",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-illness",
        "ar": "مَرَض",
        "en": "illness",
        "tr": "maraḍ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c16-23",
        "ar": "رُكْبَة",
        "en": "knee",
        "tr": "rukba",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "madina-book2-166",
        "ar": "الْبَارِحَةَ",
        "en": "last night",
        "tr": "al-bāriḥata",
        "source": "Madina Book 2 · p. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a2-nervous",
        "ar": "مُتَوَتِّر",
        "en": "nervous",
        "tr": "mutawattir",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-normal",
        "ar": "طَبِيعِيّ",
        "en": "normal",
        "tr": "ṭabīʿī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-nurse",
        "ar": "مُمَرِّض",
        "en": "nurse",
        "tr": "mumarriḍ",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c16-12",
        "ar": "أَلَم",
        "en": "pain",
        "tr": "alam",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "remaining-a2-patient",
        "ar": "مَرِيض",
        "en": "patient (person receiving medical care)",
        "tr": "marīḍ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-physical",
        "ar": "جَسَدِيّ",
        "en": "physical",
        "tr": "jasadī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-stress-noun",
        "ar": "تَوَتُّر",
        "en": "stress",
        "tr": "tawattur",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-464",
        "ar": "عِلَاج",
        "en": "treatment",
        "tr": "ʿilāj",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "remaining-a2-virus",
        "ar": "فَيْرُوس",
        "en": "virus",
        "tr": "fayrūs",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c18-14",
        "ar": "رَائِحَة",
        "en": "a smell",
        "tr": "rāʾiḥa",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "remaining-a2-ankle",
        "ar": "كَاحِل",
        "en": "ankle",
        "tr": "kāḥil",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c16-18",
        "ar": "ذِرَاع",
        "en": "arm",
        "tr": "dhirāʿ",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c16-11",
        "ar": "ظَهْر",
        "en": "back",
        "tr": "ẓahr",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "ak2-c5-4",
        "ar": "بَطْن",
        "en": "Belly, stomach",
        "tr": "baṭn",
        "source": "Al-Kitaab Part 2 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak2-c5-16",
        "ar": "دَم",
        "en": "Blood",
        "tr": "dam",
        "source": "Al-Kitaab Part 2 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak2-c5-8-bp",
        "ar": "أَجْسَام",
        "en": "bodies",
        "tr": "ajsām",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak2-c5-8",
        "ar": "جِسْم",
        "en": "Body",
        "tr": "jism",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a2-bone",
        "ar": "عَظْم",
        "en": "bone",
        "tr": "ʿaẓm",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-brain",
        "ar": "دِمَاغ",
        "en": "brain",
        "tr": "dimāgh",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c16-7",
        "ar": "صَدْر",
        "en": "chest",
        "tr": "ṣadr",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c16-25",
        "ar": "أُذُن",
        "en": "ear",
        "tr": "udhun",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c16-22",
        "ar": "مِرْفَق",
        "en": "elbow",
        "tr": "mirfaq",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "ak-c9-27",
        "ar": "عَيْن",
        "en": "eye",
        "tr": "ʿayn",
        "source": "Al-Kitaab Part 1 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "madina-book1-77",
        "ar": "وَجْه",
        "en": "face",
        "tr": "wajh",
        "source": "Madina Book 1 · p. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a2-finger",
        "ar": "إِصْبَع",
        "en": "finger",
        "tr": "iṣbaʿ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c16-17",
        "ar": "قَدَم",
        "en": "foot",
        "tr": "qadam",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "ak2-c5-21",
        "ar": "شَعْر",
        "en": "Hair",
        "tr": "shaʿr",
        "source": "Al-Kitaab Part 2 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c16-20",
        "ar": "يَد",
        "en": "hand",
        "tr": "yad",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "ak2-c5-35-bp",
        "ar": "أَيَادٍ / أَيْدٍ",
        "en": "hands",
        "tr": "ayādin / aydin",
        "source": "Al-Kitaab Part 2 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c16-14",
        "ar": "رَأْس",
        "en": "head",
        "tr": "raʾs",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c16-15",
        "ar": "قَلْب",
        "en": "heart",
        "tr": "qalb",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "ak2-c6-36",
        "ar": "أُحِسُّ",
        "en": "I feel",
        "tr": "uḥissu",
        "source": "Al-Kitaab Part 2 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c5-8",
        "ar": "أَسْمَعُ",
        "en": "I hear",
        "tr": "asmaʿu",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "madina-book2-401",
        "ar": "أَنْظُرُ إِلَى",
        "en": "I look at",
        "tr": "anẓuru ilā",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "ak2-c7-29",
        "ar": "أُلَاحِظُ",
        "en": "I notice, observe",
        "tr": "ulāḥiẓu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak2-c10-53",
        "ar": "أَرَى",
        "en": "I see",
        "tr": "arā",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-434",
        "ar": "أَشَمُّ",
        "en": "I smell",
        "tr": "ashammu",
        "source": "Madina Book 2 · p. 21",
        "kind": "core"
      },
      {
        "id": "madina-book2-435",
        "ar": "أَبْصُقُ",
        "en": "I spit",
        "tr": "abṣuqu",
        "source": "Madina Book 2 · p. 22",
        "kind": "core"
      },
      {
        "id": "madina-book2-439",
        "ar": "أَبْلَعُ",
        "en": "I swallow",
        "tr": "ablaʿu",
        "source": "Madina Book 2 · p. 22",
        "kind": "core"
      },
      {
        "id": "madina-book2-447",
        "ar": "أَمَسُّ",
        "en": "I touch",
        "tr": "amassu",
        "source": "Madina Book 2 · p. 22",
        "kind": "core"
      },
      {
        "id": "madina-book2-450",
        "ar": "أَبُولُ",
        "en": "I urinate",
        "tr": "abūlu",
        "source": "Madina Book 2 · p. 22",
        "kind": "core"
      },
      {
        "id": "mango-c16-8",
        "ar": "يُؤْلِمُ",
        "en": "it hurts",
        "tr": "yuʾlimu",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c16-19",
        "ar": "سَاق",
        "en": "leg",
        "tr": "sāq",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "madina-book1-177",
        "ar": "فَم",
        "en": "mouth",
        "tr": "fam",
        "source": "Madina Book 1 · p. 8",
        "kind": "core"
      },
      {
        "id": "mango-c16-21",
        "ar": "رَقَبَة",
        "en": "neck",
        "tr": "raqaba",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "madina-book1-184",
        "ar": "أَنْف",
        "en": "nose",
        "tr": "anf",
        "source": "Madina Book 1 · p. 9",
        "kind": "core"
      },
      {
        "id": "madina-book2-235",
        "ar": "كَفّ",
        "en": "palm",
        "tr": "kaff",
        "source": "Madina Book 2 · p. 12",
        "kind": "core"
      },
      {
        "id": "ak2-c5-6-bp",
        "ar": "أَجْزَاء",
        "en": "parts",
        "tr": "ajzāʾ",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a2-sense",
        "ar": "حَاسَّة / مَعْنًى",
        "en": "sense",
        "tr": "ḥāssa / maʿnan",
        "source": "Remaining A2Shared Words: مَعْنًى — meaning (maʿnan)",
        "kind": "core"
      },
      {
        "id": "remaining-a2-shoulder",
        "ar": "كَتِف",
        "en": "shoulder",
        "tr": "katif",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-skin",
        "ar": "جِلْد",
        "en": "skin",
        "tr": "jild",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c18-32",
        "ar": "صَوْت",
        "en": "sound",
        "tr": "ṣawt",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "mango-c16-16",
        "ar": "مَعِدَة",
        "en": "stomach",
        "tr": "maʿida",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c16-6",
        "ar": "اِنْسِدَاد الأَنْف",
        "en": "stuffy nose / nasal congestion",
        "tr": "insidād al-anf",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c16-24",
        "ar": "حَلْق",
        "en": "throat",
        "tr": "ḥalq",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c16-26",
        "ar": "سِنّ",
        "en": "tooth",
        "tr": "sinn",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c18-33",
        "ar": "لَمْس",
        "en": "touch",
        "tr": "lams",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "mango-c20-15",
        "ar": "سَيَّارَة إِسْعَاف",
        "en": "ambulance",
        "tr": "sayyārat isʿāf",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-16",
        "ar": "مَكْسُور",
        "en": "broken",
        "tr": "maksūr",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-1",
        "ar": "حَالَة طَارِئَة",
        "en": "emergency",
        "tr": "ḥāla ṭāriʾa",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-14",
        "ar": "إِسْعَاف",
        "en": "first aid / emergency medical assistance",
        "tr": "isʿāf",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-4",
        "ar": "أُصَابُ",
        "en": "I am injured / get injured",
        "tr": "uṣābu",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "madina-book2-374",
        "ar": "أَقَعُ",
        "en": "I fall",
        "tr": "aqaʿu",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "remaining-a2-hurt",
        "ar": "أُؤْلِمُ / مُصَاب",
        "en": "I hurt (cause pain) / hurt (injured)",
        "tr": "uʾlimu / muṣāb",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-147",
        "ar": "رِجْل",
        "en": "leg",
        "tr": "rijl",
        "source": "Madina Book 1 · p. 7",
        "kind": "core"
      },
      {
        "id": "mango-c20-24",
        "ar": "عَاجِل",
        "en": "urgent",
        "tr": "ʿājil",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "remaining-a2-review-verb",
        "ar": "أُرَاجِعُ",
        "en": "I review",
        "tr": "urājiʿu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c5-10",
        "ar": "دَرَجة الحَرارة",
        "en": "temperature",
        "tr": "darajat al-ḥarāra",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "madina-book2-372",
        "ar": "أَشْرَحُ",
        "en": "I explain",
        "tr": "ashraḥu",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "remaining-a1-check",
        "ar": "أَتَحَقَّقُ مِنْ",
        "en": "I check",
        "tr": "ataḥaqqaqu min",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-record",
        "ar": "سِجِلّ",
        "en": "record (noun)",
        "tr": "sijill",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-form-noun",
        "ar": "اِسْتِمَارَة",
        "en": "form (document)",
        "tr": "istimāra",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c2-45",
        "ar": "هُوِيَّة",
        "en": "Identity",
        "tr": "huwiyya",
        "source": "Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "ak2-c10-23",
        "ar": "أُفَسِّرُ",
        "en": "I explain",
        "tr": "ufassiru",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c7-11",
        "ar": "أُسَجِّلُ",
        "en": "I record, register",
        "tr": "usajjilu",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a1-fill",
        "ar": "أَمْلَأُ",
        "en": "I fill",
        "tr": "amlaʾu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c3-28",
        "ar": "قِسْم",
        "en": "Part, section, department",
        "tr": "qism",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "madina-book2-437",
        "ar": "أَقِفُ",
        "en": "I stop; I stand",
        "tr": "aqifu",
        "source": "Madina Book 2 · p. 22",
        "kind": "core"
      },
      {
        "id": "ak2-c10-28",
        "ar": "نَتِيجَة",
        "en": "result",
        "tr": "natīja",
        "source": "Shared Words",
        "kind": "core"
      },
      {
        "id": "mango-c20-4-form-2",
        "ar": "إِصَابَة",
        "en": "injury",
        "tr": "iṣāba",
        "source": "Mango Languages (MSA)",
        "kind": "core"
      },
      {
        "id": "madina-book1-50",
        "ar": "لَوْن",
        "en": "colour",
        "tr": "lawn",
        "source": "Madina Book 1 · p. 3",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-next10-hospital-1",
        "ar": "تَأْمِين صِحِّيّ",
        "tr": "taʾmīn ṣiḥḥiyy",
        "en": "health insurance",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-2",
        "ar": "بِطَاقَة التَّأْمِين",
        "tr": "biṭāqat at-taʾmīn",
        "en": "insurance card",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "حُمَّى",
        "tr": "ḥummā",
        "en": "Fever",
        "id": "supp-pharmacy-17",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-6",
        "ar": "غَثَيَان",
        "tr": "ghathayān",
        "en": "nausea",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "حَالَة صِحِّيَّة",
        "tr": "ḥāla ṣiḥḥiyya",
        "en": "Health condition",
        "id": "supp-pharmacy-22",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-8",
        "ar": "أَفْحَصُ",
        "tr": "afḥaṣu",
        "en": "I examine",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-9",
        "ar": "فَحْص",
        "tr": "faḥṣ",
        "en": "examination",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-10",
        "ar": "صُورَة أَشِعَّة",
        "tr": "ṣūrat ashiʿʿa",
        "en": "X-ray image",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-12",
        "ar": "أُحَرِّكُ",
        "tr": "uḥarriku",
        "en": "I move (something)",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-13",
        "ar": "أَتَحَرَّكُ",
        "tr": "ataḥarraku",
        "en": "I move (myself)",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-14",
        "ar": "ضَغْط الدَّم",
        "tr": "ḍaghṭ ad-dam",
        "en": "blood pressure",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-15",
        "ar": "تَحْلِيل دَم",
        "tr": "taḥlīl dam",
        "en": "blood test",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-17",
        "ar": "فُحُوص",
        "tr": "fuḥūṣ",
        "en": "examinations",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-18",
        "ar": "سِجِلّ طِبِّيّ",
        "tr": "sijill ṭibbiyy",
        "en": "medical record",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-19",
        "ar": "مُمَرِّضَة",
        "tr": "mumarriḍa",
        "en": "female nurse",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-20",
        "ar": "طَبِيبَة",
        "tr": "ṭabība",
        "en": "female doctor",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-21",
        "ar": "طَبِيب مُخْتَصّ",
        "tr": "ṭabīb mukhtaṣṣ",
        "en": "specialist doctor",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-22",
        "ar": "أُحِيلُ إِلَى",
        "tr": "uḥīlu ilā",
        "en": "I refer to",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-23",
        "ar": "تَقْرِير طِبِّيّ",
        "tr": "taqrīr ṭibbiyy",
        "en": "medical report",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-24",
        "ar": "عِيَادَة",
        "tr": "ʿiyāda",
        "en": "clinic",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-25",
        "ar": "مُتَابَعَة",
        "tr": "mutābaʿa",
        "en": "follow-up",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-26",
        "ar": "رِئَة",
        "tr": "riʾa",
        "en": "lung",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "جُرْح",
        "tr": "jurḥ",
        "en": "Wound",
        "id": "supp-safety-30",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-29",
        "ar": "قِسْم الطَّوَارِئ",
        "tr": "qism aṭ-ṭawāriʾ",
        "en": "emergency department",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "أَقِيسُ",
        "tr": "aqīsu",
        "en": "I measure",
        "id": "supp-numbers-measurements-72",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "جَاهِز",
        "tr": "jāhiz",
        "en": "Ready",
        "source": "MoSA FAST supplementary",
        "id": "supp-restaurants-cafes-8",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-hospital-33",
        "ar": "تَغَيُّر",
        "tr": "taghayyur",
        "en": "change",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "police-lost-property",
    "title": "Police & Lost Property",
    "arabic": "الشُّرْطَةُ وَالْمَفْقُودَاتُ",
    "other": "Police officer",
    "role": "Police officer",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Reporting a lost wallet",
        "arabic": "الْإِبْلَاغُ عَنْ مِحْفَظَةٍ مَفْقُودَةٍ",
        "role": "Officer",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مِنْ فَضْلِكَ، فَقَدْتُ مِحْفَظَتِي.",
            "en": "Excuse me, I lost my wallet."
          },
          {
            "speaker": "other",
            "ar": "مَتَى رَأَيْتَهَا آخِرَ مَرَّةٍ؟",
            "en": "When did you last see it?"
          },
          {
            "speaker": "learner",
            "ar": "رَأَيْتُهَا فِي الْمَطْعَمِ قَبْلَ سَاعَةٍ.",
            "en": "I saw it at the restaurant an hour ago."
          },
          {
            "speaker": "other",
            "ar": "مَاذَا كَانَ فِيهَا؟",
            "en": "What was in it?"
          },
          {
            "speaker": "learner",
            "ar": "بِطَاقَةُ هُوِيَّتِي وَقَلِيلٌ مِنَ الْمَالِ.",
            "en": "My ID card and a little money."
          },
          {
            "speaker": "other",
            "ar": "سَنُسَجِّلُ بَلَاغًا عَنِ الْمَفْقُودَاتِ.",
            "en": "We will record a lost-property report."
          }
        ]
      },
      {
        "title": "Reporting theft",
        "arabic": "الْإِبْلَاغُ عَنِ السَّرِقَةِ",
        "role": "Officer",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَظُنُّ أَنَّ شَخْصًا مَا سَرَقَ حَقِيبَتِي.",
            "en": "I think someone stole my bag."
          },
          {
            "speaker": "other",
            "ar": "هَلْ رَأَيْتَ مَنْ أَخَذَهَا؟",
            "en": "Did you see who took it?"
          },
          {
            "speaker": "learner",
            "ar": "لَا، كُنْتُ فِي سُوقٍ مُزْدَحِمٍ.",
            "en": "No, I was in a crowded market."
          },
          {
            "speaker": "other",
            "ar": "هَلْ عِنْدَكَ أَيُّ دَلِيلٍ؟",
            "en": "Do you have any evidence?"
          },
          {
            "speaker": "learner",
            "ar": "لَا، وَلَكِنَّ الْهَاتِفَ كَانَ فِي الْحَقِيبَةِ.",
            "en": "No, but my phone was in the bag."
          },
          {
            "speaker": "other",
            "ar": "سَنَكْتُبُ تَفَاصِيلَ الْوَاقِعَةِ فِي الْبَلَاغِ.",
            "en": "We will write the details of the incident in the report."
          }
        ]
      },
      {
        "title": "Lost passport",
        "arabic": "جَوَازُ السَّفَرِ الْمَفْقُودُ",
        "role": "Officer",
        "lines": [
          {
            "speaker": "learner",
            "ar": "لَا أَجِدُ جَوَازَ سَفَرِي، وَأَنَا مُتَوَتِّرٌ جِدًّا.",
            "en": "I can't find my passport, and I am very nervous."
          },
          {
            "speaker": "other",
            "ar": "هَلْ لَدَيْكَ نُسْخَةٌ مِنَ الْجَوَازِ؟",
            "en": "Do you have a copy of the passport?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، عِنْدِي نُسْخَةٌ إِلِكْتْرُونِيَّةٌ فِي بَرِيدِي.",
            "en": "Yes, I have an electronic copy in my email."
          },
          {
            "speaker": "other",
            "ar": "مَا جِنْسِيَّتُكَ؟",
            "en": "What is your nationality?"
          },
          {
            "speaker": "learner",
            "ar": "أَنَا أَمْرِيكِيٌّ. أَحْتَاجُ إِلَى الِاتِّصَالِ بِالسَّفَارَةِ.",
            "en": "I am American. I need to contact the embassy."
          },
          {
            "speaker": "other",
            "ar": "يُمْكِنُكَ طَلَبُ نُسْخَةٍ مِنَ الْبَلَاغِ لِتَأْخُذَهَا مَعَكَ.",
            "en": "You can request a copy of the report to take with you."
          }
        ]
      },
      {
        "title": "Describing a missing item",
        "arabic": "وَصْفُ شَيْءٍ مَفْقُودٍ",
        "role": "Officer",
        "lines": [
          {
            "speaker": "learner",
            "ar": "حَقِيبَتِي سَوْدَاءُ وَصَغِيرَةٌ.",
            "en": "My bag is black and small."
          },
          {
            "speaker": "other",
            "ar": "هَلْ هِيَ مِنَ الْجِلْدِ؟",
            "en": "Is it made of leather?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَفِيهَا دَفْتَرٌ أَزْرَقُ وَمِفْتَاحٌ.",
            "en": "Yes, and it contains a blue notebook and a key."
          },
          {
            "speaker": "other",
            "ar": "هَلْ عَلَيْهَا اسْمٌ أَوْ عَلَامَةٌ؟",
            "en": "Is there a name or identifying mark on it?"
          },
          {
            "speaker": "learner",
            "ar": "عَلَيْهَا اسْمِي وَرَقْمُ هَاتِفِي.",
            "en": "It has my name and phone number on it."
          },
          {
            "speaker": "other",
            "ar": "هَذَا الْوَصْفُ سَيُسَاعِدُنَا فِي الْبَحْثِ.",
            "en": "This description will help us with the search."
          }
        ]
      },
      {
        "title": "Making a statement",
        "arabic": "كِتَابَةُ إِفَادَةٍ",
        "role": "Officer",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أُقَدِّمَ بَلَاغًا عَنِ الْحَادِثِ.",
            "en": "I would like to file a report about the incident."
          },
          {
            "speaker": "other",
            "ar": "مَا الَّذِي حَدَثَ بِالضَّبْطِ؟",
            "en": "What exactly happened?"
          },
          {
            "speaker": "learner",
            "ar": "لَا أَتَذَكَّرُ كُلَّ التَّفَاصِيلِ، لَكِنَّنِي سَأُحَاوِلُ.",
            "en": "I don't remember all the details, but I will try."
          },
          {
            "speaker": "other",
            "ar": "اُكْتُبْ مَا تَتَذَكَّرُهُ فِي هَذِهِ الِاسْتِمَارَةِ.",
            "en": "Write what you remember on this form."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ أُوَقِّعُ هُنَا؟",
            "en": "Do I sign here?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، ثُمَّ سَنُعْطِيكَ رَقْمَ الْبَلَاغِ.",
            "en": "Yes, then we will give you the report number."
          }
        ]
      },
      {
        "title": "Collecting lost property",
        "arabic": "اسْتِلَامُ الْمَفْقُودَاتِ",
        "role": "Officer",
        "lines": [
          {
            "speaker": "learner",
            "ar": "اتَّصَلْتُمْ بِي وَقُلْتُمْ إِنَّكُمْ وَجَدْتُمْ حَقِيبَتِي.",
            "en": "You called me and said you found my bag."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تَقْدِرُ عَلَى التَّعَرُّفِ عَلَيْهَا؟",
            "en": "Can you identify it?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، هَذِهِ حَقِيبَتِي. لِحُسْنِ الْحَظِّ، الْمُحْتَوَيَاتُ كُلُّهَا هُنَا.",
            "en": "Yes, this is my bag. Fortunately, all the contents are here."
          },
          {
            "speaker": "other",
            "ar": "أَرِنِي بِطَاقَةَ هُوِيَّتِكَ، مِنْ فَضْلِكَ.",
            "en": "Please show me your ID card."
          },
          {
            "speaker": "learner",
            "ar": "تَفَضَّلْ. شُكْرًا عَلَى مُسَاعَدَتِكُمْ.",
            "en": "Here you are. Thank you for your help."
          },
          {
            "speaker": "other",
            "ar": "لَا شُكْرَ عَلَى وَاجِبٍ.",
            "en": "You're welcome."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "تُحَقِّقُ الشُّرْطَةُ فِي الْجَرِيمَةِ.",
            "en": "The police investigate the crime."
          },
          {
            "speaker": "narrator",
            "ar": "لَا يَجُوزُ اتِّهَامُ شَخْصٍ مِنْ دُونِ دَلِيلٍ.",
            "en": "One must not accuse somebody without evidence."
          },
          {
            "speaker": "narrator",
            "ar": "لِسُوءِ الْحَظِّ، تَرَكْتُ مِحْفَظَتِي فِي سَيَّارَةِ الْأُجْرَةِ.",
            "en": "Unfortunately, I left my wallet in the taxi."
          },
          {
            "speaker": "narrator",
            "ar": "أَتَعَرَّفُ عَلَى مَفَاتِيحِي مِنَ اللَّوْنِ وَالشَّكْلِ.",
            "en": "I recognize my keys by the color and shape."
          },
          {
            "speaker": "narrator",
            "ar": "أَتَمَنَّى أَنْ نَحُلَّ هَذِهِ الْمُشْكِلَةَ قَرِيبًا.",
            "en": "I hope we solve this problem soon."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "madina-book1-179",
        "ar": "اِسْم",
        "en": "name",
        "tr": "ism",
        "source": "Madina Book 1 · p. 8",
        "kind": "core"
      },
      {
        "id": "mango-c20-12",
        "ar": "جَوَاز سَفَر",
        "en": "passport",
        "tr": "jawāz safar",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "c1-12",
        "ar": "عُنْوَان",
        "en": "address",
        "tr": "ʿunwān",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-139",
        "ar": "مِفْتَاح",
        "en": "key",
        "tr": "miftāḥ",
        "source": "Madina Book 1 · p. 7",
        "kind": "core"
      },
      {
        "id": "ak-c13-24",
        "ar": "أَجِدُ",
        "en": "I find",
        "tr": "ajidu",
        "source": "Al-Kitaab Part 1 · Ch. 13",
        "kind": "core"
      },
      {
        "id": "ak2-c9-68",
        "ar": "أَتَّصِلُ بِـ",
        "en": "I contact someone",
        "tr": "attaṣilu bi-",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c4-15",
        "ar": "مَوْقِع",
        "en": "location / site",
        "tr": "mawqiʿ",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "mango-c5-48",
        "ar": "رَقْم الْهاتِف",
        "en": "phone number",
        "tr": "raqm al-hātif",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "madina-book1-22",
        "ar": "أَسْوَد",
        "en": "black",
        "tr": "aswad",
        "source": "Madina Book 1 · p. 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-23",
        "ar": "أَزْرَق",
        "en": "blue",
        "tr": "azraq",
        "source": "Madina Book 1 · p. 2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-shape",
        "ar": "شَكْل",
        "en": "shape",
        "tr": "shakl",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c7-29",
        "ar": "أُلَاحِظُ",
        "en": "I notice, observe",
        "tr": "ulāḥiẓu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak-c7-5",
        "ar": "حادِث",
        "en": "accident",
        "tr": "ḥādith",
        "source": "Al-Kitaab Part 1 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a2-attack-noun",
        "ar": "هُجُوم",
        "en": "attack",
        "tr": "hujūm",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-fear",
        "ar": "خَوْف",
        "en": "fear",
        "tr": "khawf",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c20-4",
        "ar": "أُصَابُ",
        "en": "I am injured / get injured",
        "tr": "uṣābu",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c19-13",
        "ar": "وَاقِعَة",
        "en": "incident",
        "tr": "wāqiʿa",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "mango-c19-14",
        "ar": "الشُّرْطَة",
        "en": "police",
        "tr": "ash-shurṭa",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "ak-c11-1",
        "ar": "أَحَد",
        "en": "someone",
        "tr": "aḥad",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "ak2-c5-15",
        "ar": "خَائِف",
        "en": "Afraid",
        "tr": "khāʾif",
        "source": "Al-Kitaab Part 2 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak2-c2-18",
        "ar": "غَاضِب",
        "en": "Angry",
        "tr": "ghāḍib",
        "source": "Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "madina-book1-14",
        "ar": "حَقِيبَة",
        "en": "bag, case",
        "tr": "ḥaqība",
        "source": "Madina Book 1 · p. 1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-crime",
        "ar": "جَرِيمَة",
        "en": "crime",
        "tr": "jarīma",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-criminal",
        "ar": "مُجْرِم",
        "en": "criminal",
        "tr": "mujrim",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c19-15",
        "ar": "سَفَارَة",
        "en": "embassy",
        "tr": "safāra",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-evidence",
        "ar": "دَلِيل",
        "en": "evidence",
        "tr": "dalīl",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-fortunately",
        "ar": "لِحُسْن الْحَظّ",
        "en": "fortunately",
        "tr": "liḥusn al-ḥaẓẓ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-378",
        "ar": "أَخَافُ",
        "en": "I fear; I am afraid",
        "tr": "akhāfu",
        "source": "Madina Book 2 · p. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-hide",
        "ar": "أُخْفِي / أَخْتَبِئ",
        "en": "I hide",
        "tr": "ukhfī / akhtabiʾ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-399",
        "ar": "أَتْرُكُ",
        "en": "I leave",
        "tr": "atruku",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "madina-book2-402",
        "ar": "أَبْحَثُ عَنْ",
        "en": "I look for",
        "tr": "abḥathu ʿan",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "mango-c9-12",
        "ar": "أَفْقِدُ",
        "en": "I lose",
        "tr": "afqidu",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a2-recognize",
        "ar": "أَتَعَرَّفُ عَلَى",
        "en": "I recognize",
        "tr": "ataʿarrafu ʿalā",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "c4-16",
        "ar": "أَتَذَكَّرُ",
        "en": "I remember",
        "tr": "atadhakkaru",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a2-solve",
        "ar": "أَحُلُّ",
        "en": "I solve",
        "tr": "aḥullu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c19-5",
        "ar": "أَسْرِقُ",
        "en": "I steal",
        "tr": "asriqu",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "madina-book2-250",
        "ar": "شُرْطِيّ",
        "en": "policeman",
        "tr": "shurṭī",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "remaining-a1-somebody",
        "ar": "شَخْص مَا",
        "en": "somebody; someone",
        "tr": "shakhṣ mā",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-trouble",
        "ar": "مَتَاعِب",
        "en": "trouble",
        "tr": "matāʿib",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-unfortunately",
        "ar": "لِسُوء الْحَظّ",
        "en": "unfortunately",
        "tr": "lisūʾ al-ḥaẓẓ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c19-4",
        "ar": "مِحْفَظَة",
        "en": "wallet",
        "tr": "miḥfaẓa",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-whose",
        "ar": "لِمَنْ",
        "en": "whose",
        "tr": "liman",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c8-14",
        "ar": "أُساعِدُ",
        "en": "I help",
        "tr": "usāʿidu",
        "source": "Al-Kitaab Part 1 · Ch. 8",
        "kind": "core"
      },
      {
        "id": "ak2-c5-9",
        "ar": "أُحَاوِلُ",
        "en": "I attempt, try",
        "tr": "uḥāwilu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 5",
        "kind": "core"
      },
      {
        "id": "c1-13",
        "ar": "جِنْسِيَّة",
        "en": "nationality",
        "tr": "jinsiyya",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-60",
        "ar": "نُسْخَة",
        "en": "copy",
        "tr": "nuskha",
        "source": "Madina Book 2 · p. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a1-detail",
        "ar": "تَفْصِيل",
        "en": "detail",
        "tr": "tafṣīl",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-document",
        "ar": "وَثِيقَة",
        "en": "document",
        "tr": "wathīqa",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-85",
        "ar": "مِلَفّ",
        "en": "file",
        "tr": "milaff",
        "source": "Madina Book 2 · p. 5",
        "kind": "core"
      },
      {
        "id": "ak2-c6-43",
        "ar": "أَطْلُبُ مِنْ",
        "en": "I ask someone for",
        "tr": "aṭlubu min",
        "source": "Al-Kitaab Part 2 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "remaining-a1-check",
        "ar": "أَتَحَقَّقُ مِنْ",
        "en": "I check",
        "tr": "ataḥaqqaqu min",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c10-79",
        "ar": "أَنْقُلُ",
        "en": "I copy",
        "tr": "anqulu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c19-10",
        "ar": "أُقَدِّمُ",
        "en": "I file / submit",
        "tr": "uqaddimu",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "ak2-c3-34",
        "ar": "أُرْسِلُ",
        "en": "I send",
        "tr": "ursilu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a2-record",
        "ar": "سِجِلّ",
        "en": "record (noun)",
        "tr": "sijill",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c1-12",
        "ar": "حَلّ",
        "en": "Solution",
        "tr": "ḥall",
        "source": "Al-Kitaab Part 2 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-form-noun",
        "ar": "اِسْتِمَارَة",
        "en": "form (document)",
        "tr": "istimāra",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-sign-verb",
        "ar": "أُوَقِّعُ",
        "en": "I sign",
        "tr": "uwaqqiʿu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c2-45",
        "ar": "هُوِيَّة",
        "en": "Identity",
        "tr": "huwiyya",
        "source": "Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "c3-23",
        "ar": "ضَابِط",
        "en": "officer",
        "tr": "ḍābiṭ",
        "source": "Al-Kitaab Part 1 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "madina-book1-195",
        "ar": "وَرَق",
        "en": "paper",
        "tr": "waraq",
        "source": "Madina Book 1 · p. 9",
        "kind": "core"
      },
      {
        "id": "mango-c19-11",
        "ar": "بَلَاغ",
        "en": "a report",
        "tr": "balāgh",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "mango-c19-18",
        "ar": "مَفْقُود",
        "en": "missing",
        "tr": "mafqūd",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-report",
        "ar": "أُبَلِّغُ عَنْ",
        "en": "I report",
        "tr": "uballighu ʿan",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c19-5-form-2",
        "ar": "سَرِقَة",
        "en": "robbery / theft",
        "tr": "sariqa",
        "source": "Mango Languages (MSA)",
        "kind": "core"
      },
      {
        "id": "remaining-a2-skin",
        "ar": "جِلْد",
        "en": "skin",
        "tr": "jild",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-185",
        "ar": "دَفْتَر",
        "en": "notebook",
        "tr": "daftar",
        "source": "Madina Book 1 · p. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a2-mark-noun",
        "ar": "عَلَامَة",
        "en": "mark",
        "tr": "ʿalāma",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c7-68-masdar",
        "ar": "وَصْف",
        "en": "description",
        "tr": "waṣf",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 7",
        "kind": "core"
      },
      {
        "id": "madina-book1-140",
        "ar": "مَفَاتِيح",
        "en": "keys",
        "tr": "mafātīḥ",
        "source": "Madina Book 1 · p. 7",
        "kind": "core"
      },
      {
        "id": "mango-c15-10",
        "ar": "أَتَمَنَّى",
        "en": "I hope / wish",
        "tr": "atamannā",
        "source": "Mango MSA · Ch. 15",
        "kind": "core"
      },
      {
        "id": "ak-c8-34",
        "ar": "مُسَاعَدَة",
        "en": "helping; assistance",
        "tr": "musāʿada",
        "source": "Al-Kitaab (Part 1)",
        "kind": "core"
      },
      {
        "id": "remaining-a2-nervous",
        "ar": "مُتَوَتِّر",
        "en": "nervous",
        "tr": "mutawattir",
        "source": "Remaining A2",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-next10-police-lost-property-1",
        "ar": "مَرْكَز الشُّرْطَة",
        "tr": "markaz ash-shurṭa",
        "en": "police station",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-3",
        "ar": "مَفْقُودَات",
        "tr": "mafqūdāt",
        "en": "lost property",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-5",
        "ar": "بَلَاغ عَنِ الْمَفْقُودَات",
        "tr": "balāgh ʿani l-mafqūdāt",
        "en": "lost-property report",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-7",
        "ar": "مَسْرُوق",
        "tr": "masrūq",
        "en": "stolen",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-8",
        "ar": "بِطَاقَة هُوِيَّة",
        "tr": "biṭāqat huwiyya",
        "en": "identity card",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-9",
        "ar": "نُسْخَة إِلِكْتْرُونِيَّة",
        "tr": "nuskha iliktirūniyya",
        "en": "electronic copy",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-10",
        "ar": "بَرِيد إِلِكْتْرُونِيّ",
        "tr": "barīd iliktirūniyy",
        "en": "email",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-15",
        "ar": "إِفَادَة",
        "tr": "ifāda",
        "en": "statement",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-16",
        "ar": "تَفَاصِيل",
        "tr": "tafāṣīl",
        "en": "details",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-17",
        "ar": "رَقْم الْبَلَاغ",
        "tr": "raqm al-balāgh",
        "en": "report number",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-18",
        "ar": "أَسْتَلِمُ",
        "tr": "astalimu",
        "en": "I receive; collect",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-19",
        "ar": "مُحْتَوَيَات",
        "tr": "muḥtawayāt",
        "en": "contents",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-21",
        "ar": "أُحَقِّقُ فِي",
        "tr": "uḥaqqiqu fī",
        "en": "I investigate",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-22",
        "ar": "أَتَّهِمُ",
        "tr": "attahimu",
        "en": "I accuse",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-23",
        "ar": "يَجُوزُ",
        "tr": "yajūzu",
        "en": "it is permissible",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-27",
        "ar": "لَا شُكْرَ عَلَى وَاجِبٍ",
        "tr": "lā shukra ʿalā wājib",
        "en": "you're welcome",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "airport-flying",
    "title": "Airport & Flying",
    "arabic": "الْمَطَارُ وَالطَّيَرَانُ",
    "other": "Airport employee",
    "role": "Airport employee",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Booking a flight",
        "arabic": "حَجْزُ رِحْلَةٍ جَوِّيَّةٍ",
        "role": "Airline agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ حَجْزَ رِحْلَةٍ جَوِّيَّةٍ إِلَى عَمَّانَ.",
            "en": "I would like to book a flight to Amman."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ تَذْكِرَةَ ذَهَابٍ فَقَطْ، أَمْ ذَهَابًا وَإِيَابًا؟",
            "en": "Do you want a one-way or round-trip ticket?"
          },
          {
            "speaker": "learner",
            "ar": "ذَهَابًا وَإِيَابًا. هَلْ تُوجَدُ رِحْلَةٌ مُبَاشِرَةٌ؟",
            "en": "Round trip. Is there a direct flight?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، تُوجَدُ رِحْلَةٌ فِي الصَّبَاحِ.",
            "en": "Yes, there is a flight in the morning."
          },
          {
            "speaker": "learner",
            "ar": "كَمْ تَسْتَغْرِقُ الرِّحْلَةُ؟",
            "en": "How long does the flight take?"
          },
          {
            "speaker": "other",
            "ar": "سَاعَتَيْنِ تَقْرِيبًا.",
            "en": "About two hours."
          }
        ]
      },
      {
        "title": "Checking in and baggage",
        "arabic": "التَّسْجِيلُ وَالْأَمْتِعَةُ",
        "role": "Check-in agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَيْنَ مَكْتَبُ تَسْجِيلِ الرُّكَّابِ لِهَذِهِ الرِّحْلَةِ؟",
            "en": "Where is the check-in desk for this flight?"
          },
          {
            "speaker": "other",
            "ar": "هُنَا. هَلْ مَعَكَ جَوَازُ السَّفَرِ وَالتَّذْكِرَةُ؟",
            "en": "Here. Do you have your passport and ticket?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَمَعِي حَقِيبَةٌ كَبِيرَةٌ وَحَقِيبَةُ يَدٍ.",
            "en": "Yes, and I have a large suitcase and a carry-on bag."
          },
          {
            "speaker": "other",
            "ar": "مَا وَزْنُ الْحَقِيبَةِ الْكَبِيرَةِ؟",
            "en": "How much does the large suitcase weigh?"
          },
          {
            "speaker": "learner",
            "ar": "عِشْرُونَ كِيلُوغْرَامًا. هَلْ هُنَاكَ رُسُومٌ إِضَافِيَّةٌ؟",
            "en": "Twenty kilograms. Are there extra fees?"
          },
          {
            "speaker": "other",
            "ar": "سَأَتَحَقَّقُ مِنَ الْوَزْنِ الْمَسْمُوحِ بِهِ فِي حَجْزِكَ.",
            "en": "I will check the permitted weight for your booking."
          }
        ]
      },
      {
        "title": "Boarding pass and seat",
        "arabic": "بِطَاقَةُ الصُّعُودِ وَالْمَقْعَدُ",
        "role": "Airline agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي الْجُلُوسُ بِجَانِبِ النَّافِذَةِ؟",
            "en": "May I sit by the window?"
          },
          {
            "speaker": "other",
            "ar": "لَحْظَةً، سَأَبْحَثُ عَنْ مَقْعَدٍ شَاغِرٍ.",
            "en": "One moment, I will look for an available seat."
          },
          {
            "speaker": "learner",
            "ar": "إِنْ لَمْ يُوجَدْ مَقْعَدٌ عِنْدَ النَّافِذَةِ، أُفَضِّلُ الْمَمَرَّ.",
            "en": "If there is no window seat, I prefer the aisle."
          },
          {
            "speaker": "other",
            "ar": "هَذِهِ بِطَاقَةُ الصُّعُودِ إِلَى الطَّائِرَةِ.",
            "en": "Here is your boarding pass."
          },
          {
            "speaker": "learner",
            "ar": "مَا رَقْمُ الْبَوَّابَةِ وَالْمَقْعَدِ؟",
            "en": "What is the gate and seat number?"
          },
          {
            "speaker": "other",
            "ar": "الْبَوَّابَةُ الْخَامِسَةُ وَالْمَقْعَدُ رَقْمُ عِشْرِينَ.",
            "en": "Gate five and seat number twenty."
          }
        ]
      },
      {
        "title": "Airport security",
        "arabic": "التَّفْتِيشُ الْأَمْنِيُّ",
        "role": "Security officer",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَيْنَ مِنْطَقَةُ التَّفْتِيشِ الْأَمْنِيِّ؟",
            "en": "Where is the security screening area?"
          },
          {
            "speaker": "other",
            "ar": "اتَّبِعِ اللَّافِتَاتِ إِلَى مِنْطَقَةِ التَّفْتِيشِ.",
            "en": "Follow the signs to the screening area."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي حَمْلُ هَذَا الْجِهَازِ فِي حَقِيبَةِ الْيَدِ؟",
            "en": "May I carry this device in my carry-on?"
          },
          {
            "speaker": "other",
            "ar": "مَا نَوْعُ الْجِهَازِ؟",
            "en": "What type of device is it?"
          },
          {
            "speaker": "learner",
            "ar": "حَاسُوبٌ مَحْمُولٌ.",
            "en": "A laptop."
          },
          {
            "speaker": "other",
            "ar": "سَنَتَحَقَّقُ مِنَ التَّعْلِيمَاتِ الْمُعَلَّقَةِ هُنَا.",
            "en": "We will check the posted instructions here."
          }
        ]
      },
      {
        "title": "Delays and connecting flights",
        "arabic": "التَّأْخِيرُ وَالرِّحْلَاتُ الْمُتَّصِلَةُ",
        "role": "Airline agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "ظَهَرَ عَلَى الشَّاشَةِ أَنَّ رِحْلَتِي مُتَأَخِّرَةٌ.",
            "en": "The screen shows that my flight is delayed."
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، لَمْ تَصِلِ الطَّائِرَةُ بَعْدُ.",
            "en": "Yes, the airplane has not arrived yet."
          },
          {
            "speaker": "learner",
            "ar": "عِنْدِي رِحْلَةٌ مُتَّصِلَةٌ. هَلْ سَتَفُوتُنِي؟",
            "en": "I have a connecting flight. Will I miss it?"
          },
          {
            "speaker": "other",
            "ar": "سَنُرَاجِعُ وَقْتَ الْوُصُولِ وَمَوْعِدَ الرِّحْلَةِ التَّالِيَةِ.",
            "en": "We will check the arrival time and the next flight's departure time."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي تَغْيِيرُ الْحَجْزِ إِذَا لَزِمَ الْأَمْرُ؟",
            "en": "Can I change the booking if necessary?"
          },
          {
            "speaker": "other",
            "ar": "سَيُسَاعِدُكَ مَكْتَبُ خِدْمَةِ الرُّكَّابِ.",
            "en": "The passenger service desk will help you."
          }
        ]
      },
      {
        "title": "On the plane and baggage claim",
        "arabic": "فِي الطَّائِرَةِ وَاسْتِلَامُ الْأَمْتِعَةِ",
        "role": "Airline employee",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَتَى تَهْبِطُ الطَّائِرَةُ؟",
            "en": "When does the plane land?"
          },
          {
            "speaker": "other",
            "ar": "بَعْدَ نِصْفِ سَاعَةٍ تَقْرِيبًا.",
            "en": "In about half an hour."
          },
          {
            "speaker": "learner",
            "ar": "وَأَيْنَ أَسْتَلِمُ أَمْتِعَتِي بَعْدَ الْوُصُولِ؟",
            "en": "And where do I collect my baggage after arrival?"
          },
          {
            "speaker": "other",
            "ar": "فِي صَالَةِ اسْتِلَامِ الْأَمْتِعَةِ.",
            "en": "In the baggage claim hall."
          },
          {
            "speaker": "learner",
            "ar": "مَاذَا أَفْعَلُ إِذَا لَمْ أَجِدْ حَقِيبَتِي؟",
            "en": "What do I do if I can't find my suitcase?"
          },
          {
            "speaker": "other",
            "ar": "تَوَجَّهْ إِلَى مَكْتَبِ الْأَمْتِعَةِ وَأَبْرِزْ بِطَاقَةَ الْحَقِيبَةِ.",
            "en": "Go to the baggage desk and show your baggage tag."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَحْزِمُ أَمْتِعَتِي قَبْلَ السَّفَرِ.",
            "en": "I pack my luggage before traveling."
          },
          {
            "speaker": "narrator",
            "ar": "يَقُودُ الطَّيَّارُ الطَّائِرَةَ وَيَهْتَمُّ الْمُضِيفُ بِالرُّكَّابِ.",
            "en": "The pilot flies the airplane and the flight attendant takes care of the passengers."
          },
          {
            "speaker": "narrator",
            "ar": "تُنْظِّمُ شَرِكَةُ الْخُطُوطِ الْجَوِّيَّةِ عِدَّةَ رِحْلَاتٍ.",
            "en": "The airline organizes several flights."
          },
          {
            "speaker": "narrator",
            "ar": "أَرَى بَلَدِي مِنْ نَافِذَةِ الطَّائِرَةِ عِنْدَمَا أُحَلِّقُ فَوْقَهُ.",
            "en": "I see my country from the plane window as I fly above it."
          },
          {
            "speaker": "narrator",
            "ar": "أَتَحَقَّقُ مِنْ رَقْمِ الرِّحْلَةِ وَوَقْتِ الْإِقْلَاعِ.",
            "en": "I check the flight number and takeoff time."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "madina-book2-9",
        "ar": "مَكْتَبُ خُطُوط جَوِّيَّة",
        "en": "airlines office",
        "tr": "maktabu khuṭūṭ jawwiyya",
        "source": "Madina Book 2 · p. 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-4",
        "ar": "طَائِرَة",
        "en": "airplane",
        "tr": "ṭāʾira",
        "source": "Madina Book 1 · p. 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-5",
        "ar": "مَطَار",
        "en": "airport",
        "tr": "maṭār",
        "source": "Madina Book 1 · p. 1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-flight",
        "ar": "رِحْلَة جَوِّيَّة",
        "en": "flight",
        "tr": "riḥla jawwiyya",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-flying",
        "ar": "طَيَرَان / طَائِر",
        "en": "flying (noun / adjective)",
        "tr": "ṭayarān / ṭāʾir",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-gate",
        "ar": "بَوَّابَة",
        "en": "gate",
        "tr": "bawwāba",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-335",
        "ar": "أَصِلُ",
        "en": "I arrive",
        "tr": "aṣilu",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "remaining-a1-carry",
        "ar": "أَحْمِلُ",
        "en": "I carry",
        "tr": "aḥmilu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-fly",
        "ar": "أَطِيرُ",
        "en": "I fly",
        "tr": "aṭīru",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-land",
        "ar": "أَهْبِطُ",
        "en": "I land",
        "tr": "ahbiṭu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-pack",
        "ar": "أَحْزِمُ",
        "en": "I pack (luggage)",
        "tr": "aḥzimu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c12-1",
        "ar": "آخُذُ",
        "en": "I take",
        "tr": "ākhudhu",
        "source": "Al-Kitaab Part 1 · Ch. 12",
        "kind": "core"
      },
      {
        "id": "madina-book1-197",
        "ar": "رُكَّاب",
        "en": "passengers",
        "tr": "rukkāb",
        "source": "Madina Book 1 · p. 9",
        "kind": "core"
      },
      {
        "id": "mango-c20-12",
        "ar": "جَوَاز سَفَر",
        "en": "passport",
        "tr": "jawāz safar",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "remaining-a2-pilot",
        "ar": "طَيَّار",
        "en": "pilot",
        "tr": "ṭayyār",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-271",
        "ar": "تَذْكِرَةُ الطَّائِرَةِ ذَهَابًا وَإِيَابًا",
        "en": "round-trip airline ticket",
        "tr": "tadhkiratu ṭ-ṭāʾirati dhahāban wa-iyāban",
        "source": "Madina Book 2 · p. 14",
        "kind": "core"
      },
      {
        "id": "madina-book2-331",
        "ar": "تَذْكِرَة",
        "en": "ticket",
        "tr": "tadhkira",
        "source": "Madina Book 2 · p. 16",
        "kind": "core"
      },
      {
        "id": "ak-c5-27",
        "ar": "الاِزْدِحام",
        "en": "crowding",
        "tr": "al-izdiḥām",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a2-direct",
        "ar": "مُبَاشِر",
        "en": "direct",
        "tr": "mubāshir",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c3-30",
        "ar": "أَصِلُ إِلَى",
        "en": "I arrive at",
        "tr": "aṣilu ilā",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "mango-c13-19",
        "ar": "رِحْلَة",
        "en": "trip",
        "tr": "riḥla",
        "source": "Mango MSA · Ch. 13",
        "kind": "core"
      },
      {
        "id": "madina-book2-282",
        "ar": "مَقْعَد",
        "en": "seat",
        "tr": "maqʿad",
        "source": "Madina Book 2 · p. 14",
        "kind": "core"
      },
      {
        "id": "alif-baa-73",
        "ar": "شبّاك",
        "en": "window",
        "tr": "shubbāk",
        "source": "Alif Baa",
        "kind": "core"
      },
      {
        "id": "madina-book1-294",
        "ar": "نَافِذَة",
        "en": "window",
        "tr": "nāfidha",
        "source": "Madina Book 1 · p. 13",
        "kind": "core"
      },
      {
        "id": "remaining-a2-device",
        "ar": "جِهَاز",
        "en": "device",
        "tr": "jihāz",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-screen",
        "ar": "شَاشَة",
        "en": "screen",
        "tr": "shāsha",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c7-1",
        "ar": "أَسْتَقِلُّ",
        "en": "I board / take transportation",
        "tr": "astaqillu",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "madina-book1-196",
        "ar": "رَاكِب",
        "en": "passenger (bus or plane)",
        "tr": "rākib",
        "source": "Madina Book 1 · p. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a1-extra",
        "ar": "إِضَافِيّ",
        "en": "extra",
        "tr": "iḍāfī",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-162",
        "ar": "كِيلُوغْرَام",
        "en": "kilogram",
        "tr": "kīlūghrām",
        "source": "Madina Book 2 · p. 8",
        "kind": "core"
      },
      {
        "id": "remaining-a1-wait",
        "ar": "أَنْتَظِرُ",
        "en": "I wait",
        "tr": "antaẓiru",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak-c10-1",
        "ar": "مُتَأَخِّر",
        "en": "late",
        "tr": "mutaʾakhkhir",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c3-38",
        "ar": "أُغَيِّرُ",
        "en": "I change",
        "tr": "ughayyiru",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a2-weight",
        "ar": "وَزْن",
        "en": "weight",
        "tr": "wazn",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-14",
        "ar": "حَقِيبَة",
        "en": "bag, case",
        "tr": "ḥaqība",
        "source": "Madina Book 1 · p. 1",
        "kind": "core"
      },
      {
        "id": "mango-c9-12",
        "ar": "أَفْقِدُ",
        "en": "I lose",
        "tr": "afqidu",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "madina-book2-92",
        "ar": "مَمْنُوع",
        "en": "forbidden",
        "tr": "mamnūʿ",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "c4-18",
        "ar": "أُسافِرُ",
        "en": "I travel",
        "tr": "usāfiru",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "ak2-c7-44",
        "ar": "أَرْحَلُ",
        "en": "I travel, depart",
        "tr": "arḥalu",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a2-instruction",
        "ar": "تَعْلِيمَة / تَعْلِيمَات",
        "en": "instruction",
        "tr": "taʿlīma / taʿlīmāt",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c12-14",
        "ar": "قادِم",
        "en": "coming; next",
        "tr": "qādim",
        "source": "Al-Kitaab Part 1 · Ch. 12",
        "kind": "core"
      },
      {
        "id": "mango-c8-6",
        "ar": "أُبَدِّلُ",
        "en": "I change",
        "tr": "ubaddilu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "remaining-a1-check",
        "ar": "أَتَحَقَّقُ مِنْ",
        "en": "I check",
        "tr": "ataḥaqqaqu min",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-laptop",
        "ar": "حَاسُوب مَحْمُول",
        "en": "laptop",
        "tr": "ḥāsūb maḥmūl",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c8-7",
        "ar": "دُوَلِيّ",
        "en": "international",
        "tr": "duwalī",
        "source": "Al-Kitaab Part 1 · Ch. 8",
        "kind": "core"
      },
      {
        "id": "ak-c6-35",
        "ar": "ذَهَاب",
        "en": "going",
        "tr": "dhahāb",
        "source": "Al-Kitaab (Part 1)",
        "kind": "core"
      },
      {
        "id": "madina-book2-8",
        "ar": "خُطُوطٌ جَوِّيَّةٌ",
        "en": "airlines",
        "tr": "khuṭūṭun jawwiyyatun",
        "source": "Madina Book 2 · p. 1",
        "kind": "core"
      },
      {
        "id": "mango-c15-9",
        "ar": "أُغَادِرُ",
        "en": "I leave",
        "tr": "ughādiru",
        "source": "Mango MSA · Ch. 15",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "ar": "أَحْجِزُ",
        "tr": "aḥjizu",
        "en": "I reserve; I book",
        "source": "MoSA FAST supplementary",
        "id": "supp-customs-9",
        "kind": "supplemental"
      },
      {
        "ar": "حَجْز",
        "tr": "ḥajz",
        "en": "Reservation",
        "source": "MoSA FAST supplementary",
        "id": "supp-customs-8",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-4",
        "ar": "إِيَاب",
        "tr": "iyāb",
        "en": "return",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-5",
        "ar": "تَذْكِرَة ذَهَاب فَقَطْ",
        "tr": "tadhkirat dhahāb faqaṭ",
        "en": "one-way ticket",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-6",
        "ar": "تَذْكِرَة ذَهَاب وَإِيَاب",
        "tr": "tadhkirat dhahāb wa-iyāb",
        "en": "round-trip ticket",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-7",
        "ar": "تَسْجِيل الرُّكَّاب",
        "tr": "tasjīl ar-rukkāb",
        "en": "passenger check-in",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "أَمْتِعَة",
        "tr": "amtiʿa",
        "en": "Luggage",
        "source": "MoSA FAST supplementary",
        "id": "supp-customs-20",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-9",
        "ar": "حَقِيبَة يَد",
        "tr": "ḥaqībat yad",
        "en": "carry-on bag",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "رُسُوم",
        "tr": "rusūm",
        "en": "Fees",
        "source": "MoSA FAST supplementary",
        "id": "supp-exchange-10",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-11",
        "ar": "وَزْن مَسْمُوح بِهِ",
        "tr": "wazn masmūḥ bihi",
        "en": "permitted weight",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-12",
        "ar": "بِطَاقَة الصُّعُود",
        "tr": "biṭāqat aṣ-ṣuʿūd",
        "en": "boarding pass",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-13",
        "ar": "شَاغِر",
        "tr": "shāghir",
        "en": "vacant; available",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "مَمَرّ",
        "tr": "mamarr",
        "en": "Corridor; passage",
        "id": "supp-directions-75",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-15",
        "ar": "تَفْتِيش أَمْنِيّ",
        "tr": "taftīsh amniyy",
        "en": "security screening",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-16",
        "ar": "مِنْطَقَة التَّفْتِيش",
        "tr": "minṭaqat at-taftīsh",
        "en": "screening area",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-18",
        "ar": "تَأْخِير",
        "tr": "taʾkhīr",
        "en": "delay",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-19",
        "ar": "رِحْلَة مُتَّصِلَة",
        "tr": "riḥla muttaṣila",
        "en": "connecting flight",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-20",
        "ar": "تَفُوتُنِي",
        "tr": "tafūtunī",
        "en": "I miss it (feminine noun)",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-21",
        "ar": "وَقْت الْوُصُول",
        "tr": "waqt al-wuṣūl",
        "en": "arrival time",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-22",
        "ar": "خِدْمَة الرُّكَّاب",
        "tr": "khidmat ar-rukkāb",
        "en": "passenger service",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-23",
        "ar": "أَسْتَلِمُ",
        "tr": "astalimu",
        "en": "I collect; receive",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-24",
        "ar": "صَالَة اسْتِلَام الْأَمْتِعَة",
        "tr": "ṣālat istilām al-amtiʿa",
        "en": "baggage claim hall",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-25",
        "ar": "بِطَاقَة الْحَقِيبَة",
        "tr": "biṭāqat al-ḥaqība",
        "en": "baggage tag",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-26",
        "ar": "مُضِيف جَوِّيّ",
        "tr": "muḍīf jawwiyy",
        "en": "flight attendant",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-27",
        "ar": "إِقْلَاع",
        "tr": "iqlāʿ",
        "en": "takeoff",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-28",
        "ar": "هُبُوط",
        "tr": "hubūṭ",
        "en": "landing",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-29",
        "ar": "أُحَلِّقُ",
        "tr": "uḥalliqu",
        "en": "I fly; soar",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "train-station",
    "title": "Train Station",
    "arabic": "مَحَطَّةُ الْقِطَارِ",
    "other": "Station employee",
    "role": "Station employee",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Buying a ticket",
        "arabic": "شِرَاءُ تَذْكِرَةٍ",
        "role": "Ticket agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ تَذْكِرَةَ قِطَارٍ إِلَى الْمَدِينَةِ التَّالِيَةِ.",
            "en": "I would like a train ticket to the next city."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ تَذْكِرَةَ ذَهَابٍ وَإِيَابٍ؟",
            "en": "Do you want a round-trip ticket?"
          },
          {
            "speaker": "learner",
            "ar": "لَا، تَذْكِرَةَ ذَهَابٍ فَقَطْ.",
            "en": "No, a one-way ticket only."
          },
          {
            "speaker": "other",
            "ar": "الدَّرَجَةُ الْأُولَى أَمِ الدَّرَجَةُ الثَّانِيَةُ؟",
            "en": "First class or second class?"
          },
          {
            "speaker": "learner",
            "ar": "الدَّرَجَةُ الثَّانِيَةُ. كَمِ السِّعْرُ؟",
            "en": "Second class. What is the price?"
          },
          {
            "speaker": "other",
            "ar": "عَشَرَةُ دَنَانِيرَ.",
            "en": "Ten dinars."
          }
        ]
      },
      {
        "title": "Train schedule",
        "arabic": "جَدْوَلُ الْقِطَارَاتِ",
        "role": "Station employee",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَتَى يُغَادِرُ الْقِطَارُ الْقَادِمُ؟",
            "en": "When does the next train depart?"
          },
          {
            "speaker": "other",
            "ar": "فِي السَّاعَةِ الْعَاشِرَةِ وَالنِّصْفِ.",
            "en": "At ten thirty."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هُوَ قِطَارٌ سَرِيعٌ أَمْ عَادِيٌّ؟",
            "en": "Is it a high-speed train or a regular one?"
          },
          {
            "speaker": "other",
            "ar": "هُوَ قِطَارٌ سَرِيعٌ لَا يَتَوَقَّفُ فِي كُلِّ الْمَحَطَّاتِ.",
            "en": "It is a fast train that does not stop at every station."
          },
          {
            "speaker": "learner",
            "ar": "مَا وَقْتُ الْوُصُولِ الْمُتَوَقَّعُ؟",
            "en": "What is the expected arrival time?"
          },
          {
            "speaker": "other",
            "ar": "فِي السَّاعَةِ الثَّانِيَةَ عَشْرَةَ.",
            "en": "At twelve o'clock."
          }
        ]
      },
      {
        "title": "Finding the platform",
        "arabic": "الْعُثُورُ عَلَى الرَّصِيفِ",
        "role": "Station employee",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مِنْ أَيِّ رَصِيفٍ يُغَادِرُ هَذَا الْقِطَارُ؟",
            "en": "Which platform does this train depart from?"
          },
          {
            "speaker": "other",
            "ar": "مِنَ الرَّصِيفِ الثَّالِثِ، بِجَانِبِ الْمَمَرِّ.",
            "en": "From platform three, next to the passageway."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَجِبُ أَنْ أَعْبُرَ السِّكَّةَ الْحَدِيدِيَّةَ؟",
            "en": "Do I have to cross the railway tracks?"
          },
          {
            "speaker": "other",
            "ar": "لَا، اُسْتَخْدِمِ الْمَمَرَّ الْمُخَصَّصَ لِلرُّكَّابِ.",
            "en": "No, use the designated passenger passage."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ الْمِصْعَدُ قَرِيبٌ مِنْ هُنَا؟",
            "en": "Is the elevator nearby?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، عَلَى يَسَارِ الْمَدْخَلِ.",
            "en": "Yes, to the left of the entrance."
          }
        ]
      },
      {
        "title": "Transfers and stops",
        "arabic": "تَبْدِيلُ الْقِطَارَاتِ وَالْمَحَطَّاتُ",
        "role": "Station employee",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ يَذْهَبُ هَذَا الْقِطَارُ إِلَى الْمَطَارِ مُبَاشَرَةً؟",
            "en": "Does this train go directly to the airport?"
          },
          {
            "speaker": "other",
            "ar": "لَا، تُبَدِّلُ الْقِطَارَ فِي الْمَحَطَّةِ الْمَرْكَزِيَّةِ.",
            "en": "No, you change trains at the central station."
          },
          {
            "speaker": "learner",
            "ar": "كَمْ مَحَطَّةً بَيْنَ هُنَا وَالْمَحَطَّةِ الْمَرْكَزِيَّةِ؟",
            "en": "How many stops are there between here and Central Station?"
          },
          {
            "speaker": "other",
            "ar": "ثَلَاثُ مَحَطَّاتٍ.",
            "en": "Three stops."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تَكْفِي هَذِهِ التَّذْكِرَةُ لِلرِّحْلَتَيْنِ؟",
            "en": "Is this ticket sufficient for both trips?"
          },
          {
            "speaker": "other",
            "ar": "سَأَتَحَقَّقُ مِنْ نَوْعِ التَّذْكِرَةِ.",
            "en": "I will check the type of ticket."
          }
        ]
      },
      {
        "title": "On the train",
        "arabic": "فِي الْقِطَارِ",
        "role": "Conductor",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ هَذَا الْمَقْعَدُ رَقْمُ سَبْعَةٍ؟",
            "en": "Is this seat number seven?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هَذِهِ الْعَرَبَةُ الثَّانِيَةُ.",
            "en": "Yes, this is the second carriage."
          },
          {
            "speaker": "learner",
            "ar": "أَيْنَ أَضَعُ حَقِيبَتِي؟",
            "en": "Where do I put my bag?"
          },
          {
            "speaker": "other",
            "ar": "هُنَاكَ مَكَانٌ لِلْأَمْتِعَةِ فَوْقَ الْمَقَاعِدِ.",
            "en": "There is space for luggage above the seats."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تَسْتَطِيعُ أَنْ تُخْبِرَنِي قَبْلَ مَحَطَّتِي؟",
            "en": "Can you let me know before my stop?"
          },
          {
            "speaker": "other",
            "ar": "بِالطَّبْعِ، مَا اسْمُ الْمَحَطَّةِ؟",
            "en": "Of course, what is the name of the station?"
          }
        ]
      },
      {
        "title": "Missed or cancelled trains",
        "arabic": "الْقِطَارَاتُ الْفَائِتَةُ وَالْمُلْغَاةُ",
        "role": "Ticket agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "لَقَدْ فَاتَنِي الْقِطَارُ. هَلْ تُوجَدُ رِحْلَةٌ أُخْرَى؟",
            "en": "I missed the train. Is there another service?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، الرِّحْلَةُ الْقَادِمَةُ بَعْدَ سَاعَةٍ.",
            "en": "Yes, the next service is in an hour."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي تَبْدِيلُ التَّذْكِرَةِ؟",
            "en": "Can I exchange the ticket?"
          },
          {
            "speaker": "other",
            "ar": "سَأُرَاجِعُ شُرُوطَ الْحَجْزِ.",
            "en": "I will review your booking conditions."
          },
          {
            "speaker": "learner",
            "ar": "وَإِذَا أُلْغِيَتِ الرِّحْلَةُ، هَلْ يُمْكِنُنِي طَلَبُ اسْتِرْدَادِ الْمَالِ؟",
            "en": "And if the service is cancelled, can I request a refund?"
          },
          {
            "speaker": "other",
            "ar": "اِسْأَلْ فِي مَكْتَبِ التَّذَاكِرِ عَنْ خِيَارَاتِكَ.",
            "en": "Ask about your options at the ticket office."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَسْتَقِلُّ الْقِطَارَ لِلذَّهَابِ إِلَى الْعَمَلِ.",
            "en": "I take the train to go to work."
          },
          {
            "speaker": "narrator",
            "ar": "يَسِيرُ الْقِطَارُ عَلَى مَسَارٍ حَدِيدِيٍّ.",
            "en": "The train runs on a railway track."
          },
          {
            "speaker": "narrator",
            "ar": "يَنْتَظِرُ الرُّكَّابُ عَلَى الرَّصِيفِ.",
            "en": "The passengers wait on the platform."
          },
          {
            "speaker": "narrator",
            "ar": "أُفَضِّلُ الْمُوَاصَلَاتِ الْعَامَّةَ عَلَى السَّيَّارَةِ.",
            "en": "I prefer public transportation to driving."
          },
          {
            "speaker": "narrator",
            "ar": "أَنْزِلُ مِنَ الْقِطَارِ عِنْدَ الْمَحَطَّةِ التَّالِيَةِ.",
            "en": "I get off the train at the next station."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "madina-book1-197",
        "ar": "رُكَّاب",
        "en": "passengers",
        "tr": "rukkāb",
        "source": "Madina Book 1 · p. 9",
        "kind": "core"
      },
      {
        "id": "madina-book2-331",
        "ar": "تَذْكِرَة",
        "en": "ticket",
        "tr": "tadhkira",
        "source": "Madina Book 2 · p. 16",
        "kind": "core"
      },
      {
        "id": "remaining-a2-direct",
        "ar": "مُبَاشِر",
        "en": "direct",
        "tr": "mubāshir",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c3-30",
        "ar": "أَصِلُ إِلَى",
        "en": "I arrive at",
        "tr": "aṣilu ilā",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a1-slow",
        "ar": "بَطِيء",
        "en": "slow",
        "tr": "baṭīʾ",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c13-19",
        "ar": "رِحْلَة",
        "en": "trip",
        "tr": "riḥla",
        "source": "Mango MSA · Ch. 13",
        "kind": "core"
      },
      {
        "id": "remaining-a2-cross",
        "ar": "أَعْبُرُ",
        "en": "I cross",
        "tr": "aʿburu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-lift-noun",
        "ar": "مِصْعَد",
        "en": "lift (elevator)",
        "tr": "miṣʿad",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c7-18",
        "ar": "طَرِيق",
        "en": "Path, road, way",
        "tr": "ṭarīq",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak-c9-18",
        "ar": "أَنْزِلُ",
        "en": "I go down; stay",
        "tr": "anzilu",
        "source": "Al-Kitaab Part 1 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "madina-book2-282",
        "ar": "مَقْعَد",
        "en": "seat",
        "tr": "maqʿad",
        "source": "Madina Book 2 · p. 14",
        "kind": "core"
      },
      {
        "id": "madina-book1-87",
        "ar": "سَرِيع",
        "en": "fast",
        "tr": "sarīʿ",
        "source": "Madina Book 1 · p. 4",
        "kind": "core"
      },
      {
        "id": "mango-c19-19",
        "ar": "حَافِلَة",
        "en": "bus",
        "tr": "ḥāfila",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-crowd",
        "ar": "حَشْد",
        "en": "crowd",
        "tr": "ḥashd",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-crowded",
        "ar": "مُزْدَحِم",
        "en": "crowded",
        "tr": "muzdaḥim",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c10-34",
        "ar": "مَسافَة",
        "en": "distance",
        "tr": "masāfa",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-119",
        "ar": "أَصْعَدُ",
        "en": "I ascend; I go up",
        "tr": "aṣʿadu",
        "source": "Madina Book 2 · p. 6",
        "kind": "core"
      },
      {
        "id": "mango-c7-1",
        "ar": "أَسْتَقِلُّ",
        "en": "I board / take transportation",
        "tr": "astaqillu",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak-c8-5",
        "ar": "أَدْخُلُ",
        "en": "I enter",
        "tr": "adkhulu",
        "source": "Al-Kitaab Part 1 · Ch. 8",
        "kind": "core"
      },
      {
        "id": "ak2-c10-7",
        "ar": "أَتَّبِعُ",
        "en": "I follow",
        "tr": "attabiʿu",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c1-29",
        "ar": "أَنْتَقِلُ إِلَى",
        "en": "I move to",
        "tr": "antaqilu ilā",
        "source": "Al-Kitaab Part 2 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-407",
        "ar": "أَمُرُّ",
        "en": "I pass",
        "tr": "amurru",
        "source": "Madina Book 2 · p. 20",
        "kind": "core"
      },
      {
        "id": "ak-c13-6",
        "ar": "أَرْجِعُ",
        "en": "I return",
        "tr": "arjiʿu",
        "source": "Al-Kitaab Part 1 · Ch. 13",
        "kind": "core"
      },
      {
        "id": "madina-book1-196",
        "ar": "رَاكِب",
        "en": "passenger (bus or plane)",
        "tr": "rākib",
        "source": "Madina Book 1 · p. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a2-platform",
        "ar": "رَصِيف الْقِطَار",
        "en": "platform",
        "tr": "raṣīf al-qiṭār",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-railway",
        "ar": "سِكَّة حَدِيد",
        "en": "railway",
        "tr": "sikka ḥadīd",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-stop",
        "ar": "مَحَطَّة / تَوَقُّف",
        "en": "stop (station / act of stopping)",
        "tr": "maḥaṭṭa / tawaqquf",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c19-9",
        "ar": "الْمَحَطَّة",
        "en": "the station",
        "tr": "al-maḥaṭṭa",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "mango-c7-2",
        "ar": "الْقِطار",
        "en": "the train",
        "tr": "al-qiṭār",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a2-track",
        "ar": "مَسَار",
        "en": "track",
        "tr": "masār",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-transport",
        "ar": "نَقْل / مُوَاصَلَات",
        "en": "transport",
        "tr": "naql / muwāṣalāt",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-209",
        "ar": "ثَمَن",
        "en": "price",
        "tr": "thaman",
        "source": "Madina Book 1 · p. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-412",
        "ar": "أَضَعُ",
        "en": "I put; I place",
        "tr": "aḍaʿu",
        "source": "Madina Book 2 · p. 20",
        "kind": "core"
      },
      {
        "id": "remaining-a1-wait",
        "ar": "أَنْتَظِرُ",
        "en": "I wait",
        "tr": "antaẓiru",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c3-38",
        "ar": "أُغَيِّرُ",
        "en": "I change",
        "tr": "ughayyiru",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c6-28",
        "ar": "أُوقِفُ",
        "en": "I stop something or someone",
        "tr": "ūqifu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 6",
        "kind": "core"
      },
      {
        "id": "madina-book1-14",
        "ar": "حَقِيبَة",
        "en": "bag, case",
        "tr": "ḥaqība",
        "source": "Madina Book 1 · p. 1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-review-verb",
        "ar": "أُرَاجِعُ",
        "en": "I review",
        "tr": "urājiʿu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c5-20",
        "ar": "زَمَن",
        "en": "Time",
        "tr": "zaman",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c9-16",
        "ar": "أَعودُ",
        "en": "I return",
        "tr": "aʿūdu",
        "source": "Al-Kitaab Part 1 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a2-schedule",
        "ar": "جَدْوَل زَمَنِيّ",
        "en": "schedule",
        "tr": "jadwal zamanī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c10-29",
        "ar": "وَقْت",
        "en": "time",
        "tr": "waqt",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak-c12-14",
        "ar": "قادِم",
        "en": "coming; next",
        "tr": "qādim",
        "source": "Al-Kitaab Part 1 · Ch. 12",
        "kind": "core"
      },
      {
        "id": "mango-c8-6",
        "ar": "أُبَدِّلُ",
        "en": "I change",
        "tr": "ubaddilu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "remaining-a1-check",
        "ar": "أَتَحَقَّقُ مِنْ",
        "en": "I check",
        "tr": "ataḥaqqaqu min",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c7-65",
        "ar": "أَتَنَقَّلُ",
        "en": "I move around",
        "tr": "atanaqqalu",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak2-c10-18",
        "ar": "شَرْط",
        "en": "condition",
        "tr": "sharṭ",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-ordinary",
        "ar": "عَادِيّ",
        "en": "ordinary",
        "tr": "ʿādī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c15-9",
        "ar": "أُغَادِرُ",
        "en": "I leave",
        "tr": "ughādiru",
        "source": "Mango MSA · Ch. 15",
        "kind": "core"
      },
      {
        "id": "mango-c8-6-form-2",
        "ar": "تَبْدِيل",
        "en": "changing",
        "tr": "tabdīl",
        "source": "Mango Languages (MSA)",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-next10-airport-flying-5",
        "ar": "تَذْكِرَة ذَهَاب فَقَطْ",
        "tr": "tadhkirat dhahāb faqaṭ",
        "en": "one-way ticket",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-6",
        "ar": "تَذْكِرَة ذَهَاب وَإِيَاب",
        "tr": "tadhkirat dhahāb wa-iyāb",
        "en": "round-trip ticket",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-3",
        "ar": "مَحَطَّة قِطَار",
        "tr": "maḥaṭṭat qiṭār",
        "en": "train station",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-4",
        "ar": "دَرَجَة أُولَى",
        "tr": "daraja ūlā",
        "en": "first class",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-5",
        "ar": "دَرَجَة ثَانِيَة",
        "tr": "daraja thāniya",
        "en": "second class",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-6",
        "ar": "جَدْوَل الْقِطَارَات",
        "tr": "jadwal al-qiṭārāt",
        "en": "train timetable",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-7",
        "ar": "قِطَار سَرِيع",
        "tr": "qiṭār sarīʿ",
        "en": "fast train",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-10",
        "ar": "أَتَوَقَّفُ",
        "tr": "atawaqqafu",
        "en": "I stop",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-21",
        "ar": "وَقْت الْوُصُول",
        "tr": "waqt al-wuṣūl",
        "en": "arrival time",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-12",
        "ar": "مُتَوَقَّع",
        "tr": "mutawaqqaʿ",
        "en": "expected",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "رَصِيف",
        "tr": "raṣīf",
        "en": "Sidewalk",
        "id": "supp-directions-10",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-14",
        "ar": "سِكَّة حَدِيدِيَّة",
        "tr": "sikka ḥadīdiyya",
        "en": "railway track",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "مَمَرّ",
        "tr": "mamarr",
        "en": "Corridor; passage",
        "id": "supp-directions-75",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-16",
        "ar": "مُخَصَّص",
        "tr": "mukhaṣṣaṣ",
        "en": "designated",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-17",
        "ar": "مَحَطَّة مَرْكَزِيَّة",
        "tr": "maḥaṭṭa markaziyya",
        "en": "central station",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-19",
        "ar": "عَرَبَة",
        "tr": "ʿaraba",
        "en": "carriage",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "أَمْتِعَة",
        "tr": "amtiʿa",
        "en": "Luggage",
        "source": "MoSA FAST supplementary",
        "id": "supp-customs-20",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-21",
        "ar": "فَاتَنِي",
        "tr": "fātanī",
        "en": "I missed it",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-22",
        "ar": "أُلْغِيَ",
        "tr": "ulghiya",
        "en": "it was cancelled",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-23",
        "ar": "اسْتِرْدَاد الْمَال",
        "tr": "istirdād al-māl",
        "en": "refund",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-24",
        "ar": "مَكْتَب التَّذَاكِر",
        "tr": "maktab at-tadhākir",
        "en": "ticket office",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-25",
        "ar": "حَجْز",
        "tr": "ḥajz",
        "en": "booking",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-26",
        "ar": "شُرُوط الْحَجْز",
        "tr": "shurūṭ al-ḥajz",
        "en": "booking conditions",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-27",
        "ar": "مُوَاصَلَات عَامَّة",
        "tr": "muwāṣalāt ʿāmma",
        "en": "public transportation",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "أَدْفَعُ",
        "tr": "adfaʿu",
        "en": "I pay",
        "source": "MoSA FAST supplementary",
        "id": "supp-taxi-rideshare-12",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "bus-station",
    "title": "Bus Station",
    "arabic": "مَحَطَّةُ الْحَافِلَاتِ",
    "other": "Bus driver",
    "role": "Bus driver",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Finding your bus",
        "arabic": "الْعُثُورُ عَلَى الْحَافِلَةِ",
        "role": "Station employee",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ تُوجَدُ حَافِلَةٌ إِلَى وَسَطِ الْمَدِينَةِ؟",
            "en": "Is there a bus to the city center?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، خُذِ الْحَافِلَةَ رَقْمَ خَمْسَةٍ.",
            "en": "Yes, take bus number five."
          },
          {
            "speaker": "learner",
            "ar": "أَيْنَ مَوْقِفُ الْحَافِلَةِ؟",
            "en": "Where is the bus stop?"
          },
          {
            "speaker": "other",
            "ar": "أَمَامَ الْمَكْتَبِ، بِجَانِبِ الْمَدْخَلِ.",
            "en": "In front of the office, next to the entrance."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تَسِيرُ هَذِهِ الْحَافِلَةُ كُلَّ يَوْمٍ؟",
            "en": "Does this bus run every day?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، يُوجَدُ جَدْوَلٌ عَلَى اللَّافِتَةِ.",
            "en": "Yes, there is a timetable on the sign."
          }
        ]
      },
      {
        "title": "Bus fares and passes",
        "arabic": "أُجْرَةُ الْحَافِلَةِ وَالْبِطَاقَاتُ",
        "role": "Ticket agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "كَمْ أُجْرَةُ الْحَافِلَةِ إِلَى الْجَامِعَةِ؟",
            "en": "How much is the bus fare to the university?"
          },
          {
            "speaker": "other",
            "ar": "دِينَارٌ وَاحِدٌ لِلرِّحْلَةِ.",
            "en": "One dinar per trip."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ أَسْتَطِيعُ الدَّفْعَ نَقْدًا؟",
            "en": "Can I pay in cash?"
          },
          {
            "speaker": "other",
            "ar": "هَلْ مَعَكَ الْمَبْلَغُ بِالضَّبْطِ؟",
            "en": "Do you have the exact amount?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ. هَلْ تُوجَدُ بِطَاقَةٌ لِعِدَّةِ رِحْلَاتٍ؟",
            "en": "Yes. Is there a pass for multiple trips?"
          },
          {
            "speaker": "other",
            "ar": "اِسْأَلْ عَنْ بَاقَاتِ الرِّحْلَاتِ فِي مَكْتَبِ التَّذَاكِرِ.",
            "en": "Ask about the trip packages at the ticket office."
          }
        ]
      },
      {
        "title": "Routes and frequency",
        "arabic": "الْخُطُوطُ وَمَوَاعِيدُ الْحَافِلَاتِ",
        "role": "Driver",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ تَمُرُّ هَذِهِ الْحَافِلَةُ بِالْمُسْتَشْفَى؟",
            "en": "Does this bus pass by the hospital?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَهُوَ عَلَى هَذَا الْخَطِّ.",
            "en": "Yes, it is on this route."
          },
          {
            "speaker": "learner",
            "ar": "كَمْ مَرَّةً تَأْتِي الْحَافِلَةُ؟",
            "en": "How often does the bus come?"
          },
          {
            "speaker": "other",
            "ar": "تَقْرِيبًا كُلَّ عِشْرِينَ دَقِيقَةً.",
            "en": "Approximately every twenty minutes."
          },
          {
            "speaker": "learner",
            "ar": "مَتَى تَغَادِرُ آخِرُ حَافِلَةٍ؟",
            "en": "When does the last bus depart?"
          },
          {
            "speaker": "other",
            "ar": "اُنْظُرْ إِلَى جَدْوَلِ الْمَوَاعِيدِ الْمَسَائِيِّ.",
            "en": "Look at the evening timetable."
          }
        ]
      },
      {
        "title": "Asking where to get off",
        "arabic": "السُّؤَالُ عَنْ مَكَانِ النُّزُولِ",
        "role": "Driver",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ النُّزُولَ عِنْدَ السُّوقِ الْكَبِيرِ.",
            "en": "I want to get off at the large market."
          },
          {
            "speaker": "other",
            "ar": "هُوَ بَعْدَ ثَلَاثِ مَحَطَّاتٍ.",
            "en": "It is after three stops."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَجِبُ أَنْ أَضْغَطَ عَلَى زِرِّ التَّوَقُّفِ؟",
            "en": "Should I press the stop button?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، قَبْلَ الْوُصُولِ إِلَى مَحَطَّتِكَ.",
            "en": "Yes, before reaching your stop."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هَذِهِ هِيَ الْمَحَطَّةُ؟",
            "en": "Is this the stop?"
          },
          {
            "speaker": "other",
            "ar": "لَا، الْمَحَطَّةُ الْقَادِمَةُ.",
            "en": "No, the next stop."
          }
        ]
      },
      {
        "title": "Changing buses and accessibility",
        "arabic": "تَبْدِيلُ الْحَافِلَاتِ وَسُهُولَةُ الْوُصُولِ",
        "role": "Driver",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ يَجِبُ أَنْ أُبَدِّلَ الْحَافِلَةَ لِلذَّهَابِ إِلَى الْمَطَارِ؟",
            "en": "Do I need to change buses to go to the airport?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، فِي الْمَحَطَّةِ الْمَرْكَزِيَّةِ.",
            "en": "Yes, at the central station."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هُنَاكَ مَكَانٌ لِكُرْسِيٍّ مُتَحَرِّكٍ؟",
            "en": "Is there space for a wheelchair?"
          },
          {
            "speaker": "other",
            "ar": "سَأُشِيرُ إِلَى الْمَكَانِ الْمُخَصَّصِ لَهُ.",
            "en": "I will point out the space designated for it."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي أَنْ أَضَعَ حَقِيبَتِي هُنَا؟",
            "en": "Can I put my bag here?"
          },
          {
            "speaker": "other",
            "ar": "اِسْتَخْدِمِ الْمَكَانَ الْمُخَصَّصَ لِلْأَمْتِعَةِ.",
            "en": "Use the designated luggage space."
          }
        ]
      },
      {
        "title": "Intercity coach travel",
        "arabic": "السَّفَرُ بِالْحَافِلَةِ بَيْنَ الْمُدُنِ",
        "role": "Ticket agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ تُوجَدُ حَافِلَةٌ إِلَى مَدِينَةٍ أُخْرَى هَذَا الْمَسَاءَ؟",
            "en": "Is there a bus to another city this evening?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، تُغَادِرُ فِي السَّاعَةِ السَّادِسَةِ.",
            "en": "Yes, it departs at six o'clock."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تَتَوَقَّفُ الْحَافِلَةُ لِلِاسْتِرَاحَةِ؟",
            "en": "Does the bus stop for a rest break?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، تُوجَدُ اسْتِرَاحَةٌ فِي مُنْتَصَفِ الرِّحْلَةِ.",
            "en": "Yes, there is a rest stop halfway through the trip."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ أَحْتَاجُ إِلَى حَجْزِ مَقْعَدٍ مُسْبَقًا؟",
            "en": "Do I need to book a seat in advance?"
          },
          {
            "speaker": "other",
            "ar": "يُمْكِنُنِي الْبَحْثُ عَنْ مَقْعَدٍ شَاغِرٍ لَكَ.",
            "en": "I can look for an available seat for you."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَسْتَقِلُّ الْحَافِلَةَ عِنْدَمَا يَكُونُ الطَّرِيقُ مُزْدَحِمًا.",
            "en": "I take the bus when the road is crowded."
          },
          {
            "speaker": "narrator",
            "ar": "أَصْعَدُ إِلَى الْحَافِلَةِ وَأَنْزِلُ مِنْهَا عِنْدَ مَحَطَّتِي.",
            "en": "I get on the bus and get off it at my stop."
          },
          {
            "speaker": "narrator",
            "ar": "مَسَارُ الْحَافِلَةِ أَطْوَلُ مِنْ مَسَارِ الْمِتْرُو.",
            "en": "The bus route is longer than the metro route."
          },
          {
            "speaker": "narrator",
            "ar": "رَاكِبٌ وَاحِدٌ يَنْتَظِرُ عِنْدَ الْمَوْقِفِ.",
            "en": "One passenger is waiting at the stop."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "madina-book2-331",
        "ar": "تَذْكِرَة",
        "en": "ticket",
        "tr": "tadhkira",
        "source": "Madina Book 2 · p. 16",
        "kind": "core"
      },
      {
        "id": "remaining-a2-direct",
        "ar": "مُبَاشِر",
        "en": "direct",
        "tr": "mubāshir",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c3-30",
        "ar": "أَصِلُ إِلَى",
        "en": "I arrive at",
        "tr": "aṣilu ilā",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "mango-c13-19",
        "ar": "رِحْلَة",
        "en": "trip",
        "tr": "riḥla",
        "source": "Mango MSA · Ch. 13",
        "kind": "core"
      },
      {
        "id": "madina-book2-9-line",
        "ar": "خَطّ",
        "en": "line / route",
        "tr": "khaṭṭ",
        "source": "Madina Book 2",
        "kind": "core"
      },
      {
        "id": "ak-c9-18",
        "ar": "أَنْزِلُ",
        "en": "I go down; stay",
        "tr": "anzilu",
        "source": "Al-Kitaab Part 1 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "madina-book2-282",
        "ar": "مَقْعَد",
        "en": "seat",
        "tr": "maqʿad",
        "source": "Madina Book 2 · p. 14",
        "kind": "core"
      },
      {
        "id": "mango-c19-19",
        "ar": "حَافِلَة",
        "en": "bus",
        "tr": "ḥāfila",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-crowd",
        "ar": "حَشْد",
        "en": "crowd",
        "tr": "ḥashd",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-crowded",
        "ar": "مُزْدَحِم",
        "en": "crowded",
        "tr": "muzdaḥim",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c10-34",
        "ar": "مَسافَة",
        "en": "distance",
        "tr": "masāfa",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c9-10",
        "ar": "ساعَة",
        "en": "hour",
        "tr": "sāʿa",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "madina-book2-119",
        "ar": "أَصْعَدُ",
        "en": "I ascend; I go up",
        "tr": "aṣʿadu",
        "source": "Madina Book 2 · p. 6",
        "kind": "core"
      },
      {
        "id": "mango-c7-1",
        "ar": "أَسْتَقِلُّ",
        "en": "I board / take transportation",
        "tr": "astaqillu",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak-c8-5",
        "ar": "أَدْخُلُ",
        "en": "I enter",
        "tr": "adkhulu",
        "source": "Al-Kitaab Part 1 · Ch. 8",
        "kind": "core"
      },
      {
        "id": "ak2-c10-7",
        "ar": "أَتَّبِعُ",
        "en": "I follow",
        "tr": "attabiʿu",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c1-29",
        "ar": "أَنْتَقِلُ إِلَى",
        "en": "I move to",
        "tr": "antaqilu ilā",
        "source": "Al-Kitaab Part 2 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-407",
        "ar": "أَمُرُّ",
        "en": "I pass",
        "tr": "amurru",
        "source": "Madina Book 2 · p. 20",
        "kind": "core"
      },
      {
        "id": "ak-c13-6",
        "ar": "أَرْجِعُ",
        "en": "I return",
        "tr": "arjiʿu",
        "source": "Al-Kitaab Part 1 · Ch. 13",
        "kind": "core"
      },
      {
        "id": "madina-book1-196",
        "ar": "رَاكِب",
        "en": "passenger (bus or plane)",
        "tr": "rākib",
        "source": "Madina Book 1 · p. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a1-stop",
        "ar": "مَحَطَّة / تَوَقُّف",
        "en": "stop (station / act of stopping)",
        "tr": "maḥaṭṭa / tawaqquf",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c19-9",
        "ar": "الْمَحَطَّة",
        "en": "the station",
        "tr": "al-maḥaṭṭa",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-transport",
        "ar": "نَقْل / مُوَاصَلَات",
        "en": "transport",
        "tr": "naql / muwāṣalāt",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-underground",
        "ar": "تَحْت الْأَرْض",
        "en": "underground",
        "tr": "taḥt al-arḍ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c10-40",
        "ar": "مَبْلَغ",
        "en": "amount",
        "tr": "mablagh",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-38",
        "ar": "زِرّ",
        "en": "button",
        "tr": "zirr",
        "source": "Madina Book 2 · p. 2",
        "kind": "core"
      },
      {
        "id": "ak-c11-15",
        "ar": "عِدَّة",
        "en": "several",
        "tr": "ʿidda",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "ak-c10-7",
        "ar": "اِسْتِراحَة",
        "en": "break; rest period",
        "tr": "istirāḥa",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-412",
        "ar": "أَضَعُ",
        "en": "I put; I place",
        "tr": "aḍaʿu",
        "source": "Madina Book 2 · p. 20",
        "kind": "core"
      },
      {
        "id": "remaining-a1-wait",
        "ar": "أَنْتَظِرُ",
        "en": "I wait",
        "tr": "antaẓiru",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book1-172",
        "ar": "دَقِيقَة",
        "en": "minute",
        "tr": "daqīqa",
        "source": "Madina Book 1 · p. 8",
        "kind": "core"
      },
      {
        "id": "ak2-c6-28",
        "ar": "أُوقِفُ",
        "en": "I stop something or someone",
        "tr": "ūqifu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c19-8",
        "ar": "مِتْرُو الأَنْفَاق",
        "en": "subway",
        "tr": "mitrū al-anfāq",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "madina-book1-14",
        "ar": "حَقِيبَة",
        "en": "bag, case",
        "tr": "ḥaqība",
        "source": "Madina Book 1 · p. 1",
        "kind": "core"
      },
      {
        "id": "ak-c6-14",
        "ar": "يَوْم",
        "en": "day",
        "tr": "yawm",
        "source": "Al-Kitaab Part 1 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "remaining-a2-exactly",
        "ar": "بِالضَّبْط",
        "en": "exactly",
        "tr": "bi-ḍ-ḍabṭ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c12-2",
        "ar": "آخِر",
        "en": "last; final",
        "tr": "ākhir",
        "source": "Al-Kitaab Part 1 · Ch. 12",
        "kind": "core"
      },
      {
        "id": "remaining-a2-schedule",
        "ar": "جَدْوَل زَمَنِيّ",
        "en": "schedule",
        "tr": "jadwal zamanī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-card",
        "ar": "بِطَاقَة",
        "en": "card",
        "tr": "biṭāqa",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak-c12-14",
        "ar": "قادِم",
        "en": "coming; next",
        "tr": "qādim",
        "source": "Al-Kitaab Part 1 · Ch. 12",
        "kind": "core"
      },
      {
        "id": "ak2-c7-65",
        "ar": "أَتَنَقَّلُ",
        "en": "I move around",
        "tr": "atanaqqalu",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "madina-book2-9-lines",
        "ar": "خُطُوط",
        "en": "lines / routes",
        "tr": "khuṭūṭ",
        "source": "Madina Book 2",
        "kind": "core"
      },
      {
        "id": "ak-c9-45",
        "ar": "نُزُول",
        "en": "going down; staying",
        "tr": "nuzūl",
        "source": "Al-Kitaab (Part 1)",
        "kind": "core"
      },
      {
        "id": "mango-c15-9",
        "ar": "أُغَادِرُ",
        "en": "I leave",
        "tr": "ughādiru",
        "source": "Mango MSA · Ch. 15",
        "kind": "core"
      },
      {
        "id": "ak2-c10-19",
        "ar": "أُشِيرُ إِلَى",
        "en": "I point to; I indicate",
        "tr": "ushīru ilā",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-next10-bus-station-1",
        "ar": "مَحَطَّة الْحَافِلَات",
        "tr": "maḥaṭṭat al-ḥāfilāt",
        "en": "bus station",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-bus-station-2",
        "ar": "مَوْقِف حَافِلَة",
        "tr": "mawqif ḥāfila",
        "en": "bus stop",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-bus-station-3",
        "ar": "رَقْم الْحَافِلَة",
        "tr": "raqm al-ḥāfila",
        "en": "bus number",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "أُجْرَة",
        "tr": "ujra",
        "en": "Fare",
        "source": "MoSA FAST supplementary",
        "id": "supp-taxi-rideshare-2",
        "kind": "supplemental"
      },
      {
        "ar": "نَقْدًا",
        "tr": "naqdan",
        "en": "In cash",
        "source": "MoSA FAST supplementary",
        "id": "supp-restaurants-cafes-67",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-bus-station-7",
        "ar": "بَاقَة رِحْلَات",
        "tr": "bāqat riḥlāt",
        "en": "trip package; multi-trip pass",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-bus-station-8",
        "ar": "جَدْوَل الْمَوَاعِيد",
        "tr": "jadwal al-mawāʿīd",
        "en": "timetable",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-bus-station-9",
        "ar": "زِرّ التَّوَقُّف",
        "tr": "zirr at-tawaqquf",
        "en": "stop button",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-bus-station-10",
        "ar": "أَضْغَطُ عَلَى",
        "tr": "aḍghaṭu ʿalā",
        "en": "I press",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-17",
        "ar": "مَحَطَّة مَرْكَزِيَّة",
        "tr": "maḥaṭṭa markaziyya",
        "en": "central station",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-bus-station-13",
        "ar": "كُرْسِيّ مُتَحَرِّك",
        "tr": "kursiyy mutaḥarrik",
        "en": "wheelchair",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-16",
        "ar": "مُخَصَّص",
        "tr": "mukhaṣṣaṣ",
        "en": "designated",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "أَمْتِعَة",
        "tr": "amtiʿa",
        "en": "Luggage",
        "source": "MoSA FAST supplementary",
        "id": "supp-customs-20",
        "kind": "supplemental"
      },
      {
        "ar": "أَحْجِزُ",
        "tr": "aḥjizu",
        "en": "I reserve; I book",
        "source": "MoSA FAST supplementary",
        "id": "supp-customs-9",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-airport-flying-13",
        "ar": "شَاغِر",
        "tr": "shāghir",
        "en": "vacant; available",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-bus-station-18",
        "ar": "مُسْبَقًا",
        "tr": "musbaqan",
        "en": "in advance",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-24",
        "ar": "مَكْتَب التَّذَاكِر",
        "tr": "maktab at-tadhākir",
        "en": "ticket office",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-bus-station-21",
        "ar": "مُنْتَصَف الرِّحْلَة",
        "tr": "muntaṣaf ar-riḥla",
        "en": "midpoint of the trip",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "أَدْفَعُ",
        "tr": "adfaʿu",
        "en": "I pay",
        "source": "MoSA FAST supplementary",
        "id": "supp-taxi-rideshare-12",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "traffic-road-signs",
    "title": "Traffic / Road Signs",
    "arabic": "الْمُرُورُ وَإِشَارَاتُ الطُّرُقِ",
    "other": "Local driver",
    "role": "Driver",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Understanding road signs",
        "arabic": "فَهْمُ إِشَارَاتِ الطُّرُقِ",
        "role": "Local driver",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَا مَعْنَى هَذِهِ اللَّافِتَةِ الْحَمْرَاءِ؟",
            "en": "What does this red sign mean?"
          },
          {
            "speaker": "other",
            "ar": "مَكْتُوبٌ عَلَيْهَا «قِفْ».",
            "en": "It says “Stop.”"
          },
          {
            "speaker": "learner",
            "ar": "وَمَا مَعْنَى لَافِتَةِ «مَمْنُوعُ الدُّخُولِ»؟",
            "en": "And what does the “No entry” sign mean?"
          },
          {
            "speaker": "other",
            "ar": "تَعْنِي أَنَّ الدُّخُولَ مِنْ هَذَا الِاتِّجَاهِ مَمْنُوعٌ.",
            "en": "It means entry from this direction is forbidden."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هُنَاكَ لَافِتَةٌ تُشِيرُ إِلَى الطَّرِيقِ السَّرِيعِ؟",
            "en": "Is there a sign pointing to the highway?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هَذِهِ اللَّافِتَةُ تُشِيرُ إِلَى الطَّرِيقِ السَّرِيعِ.",
            "en": "Yes, this sign points to the highway."
          }
        ]
      },
      {
        "title": "Traffic and speed",
        "arabic": "الْمُرُورُ وَالسُّرْعَةُ",
        "role": "Local driver",
        "lines": [
          {
            "speaker": "learner",
            "ar": "الطَّرِيقُ مُزْدَحِمٌ جِدًّا الْيَوْمَ.",
            "en": "The road is very congested today."
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هُنَاكَ ازْدِحَامٌ عِنْدَ التَّقَاطُعِ.",
            "en": "Yes, there is congestion at the intersection."
          },
          {
            "speaker": "learner",
            "ar": "مَا حَدُّ السُّرْعَةِ فِي هَذَا الشَّارِعِ؟",
            "en": "What is the speed limit on this street?"
          },
          {
            "speaker": "other",
            "ar": "تَحَقَّقْ مِنَ اللَّافِتَةِ الَّتِي أَمَامَكَ.",
            "en": "Check the sign in front of you."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُوجَدُ طَرِيقٌ آخَرُ أَقَلُّ ازْدِحَامًا؟",
            "en": "Is there another, less congested road?"
          },
          {
            "speaker": "other",
            "ar": "يُمْكِنُنَا النَّظَرُ فِي الْخَرِيطَةِ.",
            "en": "We can look at the map."
          }
        ]
      },
      {
        "title": "Renting a car",
        "arabic": "اسْتِئْجَارُ سَيَّارَةٍ",
        "role": "Rental agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ اسْتِئْجَارَ سَيَّارَةٍ لِثَلَاثَةِ أَيَّامٍ.",
            "en": "I would like to rent a car for three days."
          },
          {
            "speaker": "other",
            "ar": "هَلْ مَعَكَ رُخْصَةُ الْقِيَادَةِ؟",
            "en": "Do you have your driver's license?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ. هَلْ تُوجَدُ سَيَّارَةٌ صَغِيرَةٌ؟",
            "en": "Yes. Is there a small car available?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هَذِهِ السَّيَّارَةُ مُتَوَفِّرَةٌ.",
            "en": "Yes, this car is available."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَشْمَلُ السِّعْرُ التَّأْمِينَ؟",
            "en": "Does the price include insurance?"
          },
          {
            "speaker": "other",
            "ar": "سَأُوَضِّحُ لَكَ شُرُوطَ الْعَقْدِ قَبْلَ التَّوْقِيعِ.",
            "en": "I will explain the terms of the contract before signing."
          }
        ]
      },
      {
        "title": "Parking",
        "arabic": "رُكْنُ السَّيَّارَاتِ",
        "role": "Local driver",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ يُسْمَحُ بِرُكْنِ السَّيَّارَةِ هُنَا؟",
            "en": "Is parking allowed here?"
          },
          {
            "speaker": "other",
            "ar": "لَا، هُنَاكَ لَافِتَةُ «مَمْنُوعُ الْوُقُوفِ».",
            "en": "No, there is a “No parking” sign."
          },
          {
            "speaker": "learner",
            "ar": "أَيْنَ أَقْرَبُ مَوْقِفٍ لِلسَّيَّارَاتِ؟",
            "en": "Where is the nearest parking lot?"
          },
          {
            "speaker": "other",
            "ar": "خَلْفَ الْمَرْكَزِ التِّجَارِيِّ.",
            "en": "Behind the shopping center."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَجِبُ الدَّفْعُ قَبْلَ الْخُرُوجِ؟",
            "en": "Do I have to pay before leaving?"
          },
          {
            "speaker": "other",
            "ar": "اُنْظُرْ إِلَى التَّعْلِيمَاتِ عِنْدَ آلَةِ الدَّفْعِ.",
            "en": "Look at the instructions by the payment machine."
          }
        ]
      },
      {
        "title": "Gas station and a flat tire",
        "arabic": "مَحَطَّةُ الْبَنْزِينِ وَالْإِطَارُ الْمَثْقُوبُ",
        "role": "Mechanic",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَيْنَ أَجِدُ مَحَطَّةَ بَنْزِينٍ؟",
            "en": "Where can I find a gas station?"
          },
          {
            "speaker": "other",
            "ar": "تُوجَدُ مَحَطَّةٌ بَعْدَ الْجِسْرِ.",
            "en": "There is a station after the bridge."
          },
          {
            "speaker": "learner",
            "ar": "أَظُنُّ أَنَّ عِنْدِي إِطَارًا مَثْقُوبًا أَيْضًا.",
            "en": "I think I also have a flat tire."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تَحْتَاجُ إِلَى مُسَاعَدَةٍ فِي فَحْصِ الْعَجَلَةِ؟",
            "en": "Do you need help checking the wheel?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، أَيْنَ أَقْرَبُ وَرْشَةِ تَصْلِيحٍ؟",
            "en": "Yes, where is the nearest repair shop?"
          },
          {
            "speaker": "other",
            "ar": "هُنَاكَ وَرْشَةٌ بِجَانِبِ مَحَطَّةِ الْبَنْزِينِ.",
            "en": "There is a workshop next to the gas station."
          }
        ]
      },
      {
        "title": "Reporting a road accident",
        "arabic": "الْإِبْلَاغُ عَنْ حَادِثِ مُرُورٍ",
        "role": "Officer",
        "lines": [
          {
            "speaker": "learner",
            "ar": "وَقَعَ حَادِثُ سَيَّارَةٍ فِي هَذَا الشَّارِعِ.",
            "en": "A car accident happened in this street."
          },
          {
            "speaker": "other",
            "ar": "هَلْ يُوجَدُ أَحَدٌ مُصَابٌ؟",
            "en": "Is anyone injured?"
          },
          {
            "speaker": "learner",
            "ar": "لَا أَعْرِفُ. هُنَاكَ سَيَّارَةٌ وَشَاحِنَةٌ فِي الطَّرِيقِ.",
            "en": "I don't know. There is a car and a truck in the road."
          },
          {
            "speaker": "other",
            "ar": "سَنَتَّصِلُ بِخَدَمَاتِ الطَّوَارِئِ.",
            "en": "We will contact the emergency services."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ أَحْتَاجُ إِلَى تَقْرِيرٍ عَنِ الْحَادِثِ؟",
            "en": "Do I need a report about the accident?"
          },
          {
            "speaker": "other",
            "ar": "يُمْكِنُكَ طَلَبُ تَقْرِيرٍ مِنَ الشُّرْطَةِ.",
            "en": "You can request a report from the police."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَقُودُ سَيَّارَتِي بِبُطْءٍ عِنْدَ التَّقَاطُعِ.",
            "en": "I drive my car slowly at the intersection."
          },
          {
            "speaker": "narrator",
            "ar": "يَرْكَبُ صَدِيقِي دَرَّاجَةً نَارِيَّةً.",
            "en": "My friend rides a motorcycle."
          },
          {
            "speaker": "narrator",
            "ar": "تُعِيقُ الشَّاحِنَةُ حَرَكَةَ الْمُرُورِ.",
            "en": "The truck obstructs traffic."
          },
          {
            "speaker": "narrator",
            "ar": "تَوَقَّفَتِ الْمَرْكَبَةُ عِنْدَ إِشَارَةِ الْمُرُورِ.",
            "en": "The vehicle stopped at the traffic light."
          },
          {
            "speaker": "narrator",
            "ar": "الْوُقُوفُ فِي هَذَا الْمَكَانِ يُعِيقُ الْمُشَاةَ.",
            "en": "Parking in this place obstructs pedestrians."
          },
          {
            "speaker": "narrator",
            "ar": "الْمَعْبَرُ الْمُخَصَّصُ لِلْمُشَاةِ بِجَانِبِ الرَّصِيفِ.",
            "en": "The pedestrian crossing is next to the sidewalk."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "remaining-a2-bridge",
        "ar": "جِسْر",
        "en": "bridge",
        "tr": "jisr",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c5-27",
        "ar": "الاِزْدِحام",
        "en": "crowding",
        "tr": "al-izdiḥām",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a2-drive",
        "ar": "جَوْلَة بِالسَّيَّارَة",
        "en": "drive (a trip by car)",
        "tr": "jawla bi-s-sayyāra",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-driver",
        "ar": "سَائِق",
        "en": "driver",
        "tr": "sāʾiq",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-park",
        "ar": "أَرْكُنُ سَيَّارَتِي",
        "en": "I park (my car)",
        "tr": "arkunu sayyāratī",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-motorcycle",
        "ar": "دَرَّاجَة نَارِيَّة",
        "en": "motorcycle",
        "tr": "darrāja nāriyya",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-parking",
        "ar": "رَكْن السَّيَّارَات",
        "en": "parking",
        "tr": "rakn as-sayyārāt",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-petrol",
        "ar": "بَنْزِين",
        "en": "petrol",
        "tr": "banzīn",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c10-8",
        "ar": "بِسُرْعَة",
        "en": "quickly",
        "tr": "bi-surʿa",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a1-slow",
        "ar": "بَطِيء",
        "en": "slow",
        "tr": "baṭīʾ",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-slowly",
        "ar": "بِبُطْء",
        "en": "slowly",
        "tr": "bibuṭʾ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-speed",
        "ar": "سُرْعَة",
        "en": "speed",
        "tr": "surʿa",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c20-9",
        "ar": "الطَّرِيق السَّرِيع",
        "en": "the highway",
        "tr": "aṭ-ṭarīq as-sarīʿ",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-7",
        "ar": "الْمُرُور",
        "en": "the traffic",
        "tr": "al-murūr",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "remaining-a2-van",
        "ar": "شَاحِنَة صَغِيرَة",
        "en": "van",
        "tr": "shāḥina ṣaghīra",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-cross",
        "ar": "أَعْبُرُ",
        "en": "I cross",
        "tr": "aʿburu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c10-10",
        "ar": "أَنْعَطِفُ",
        "en": "I turn",
        "tr": "anʿaṭifu",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c10-22",
        "ar": "تَقاطُع",
        "en": "intersection",
        "tr": "taqāṭuʿ",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c1-9",
        "ar": "بِجَانِب",
        "en": "Next to, beside",
        "tr": "bi-jānib",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 1",
        "kind": "core"
      },
      {
        "id": "ak2-c7-18",
        "ar": "طَرِيق",
        "en": "Path, road, way",
        "tr": "ṭarīq",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a2-sign-noun",
        "ar": "عَلَامَة",
        "en": "sign",
        "tr": "ʿalāma",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-straight",
        "ar": "مُسْتَقِيم",
        "en": "straight (adjective)",
        "tr": "mustaqīm",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c10-7",
        "ar": "مُباشَرَةً",
        "en": "straight / directly",
        "tr": "mubāsharatan",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c10-8",
        "ar": "شارِع",
        "en": "street",
        "tr": "shāriʿ",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a1-turn",
        "ar": "دَوْر / اِنْعِطَاف",
        "en": "turn (in a sequence / a change of direction)",
        "tr": "dawr / inʿiṭāf",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-473",
        "ar": "الطُّرُق",
        "en": "ways; roads",
        "tr": "aṭ-ṭuruq",
        "source": "Madina Book 2 · p. 23",
        "kind": "core"
      },
      {
        "id": "ak2-c3-20",
        "ar": "أُصَلِّحُ",
        "en": "I repair",
        "tr": "uṣalliḥu",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c9-68",
        "ar": "أَتَّصِلُ بِـ",
        "en": "I contact someone",
        "tr": "attaṣilu bi-",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c4-15",
        "ar": "مَوْقِع",
        "en": "location / site",
        "tr": "mawqiʿ",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "madina-book1-19",
        "ar": "دَرَّاجَة",
        "en": "bicycle",
        "tr": "darrāja",
        "source": "Madina Book 1 · p. 1",
        "kind": "core"
      },
      {
        "id": "mango-c10-34",
        "ar": "مَسافَة",
        "en": "distance",
        "tr": "masāfa",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c20-20",
        "ar": "إِطَار مَثْقُوب",
        "en": "flat tire",
        "tr": "iṭār mathqūb",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c10-turn-around",
        "ar": "أَسْتَدِيرُ",
        "en": "I turn / turn around",
        "tr": "astadīru",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c20-11",
        "ar": "رُخْصَة",
        "en": "license",
        "tr": "rukhṣa",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "ak2-c1-2",
        "ar": "الإِيجَار",
        "en": "Rent",
        "tr": "al-ījār",
        "source": "Al-Kitaab Part 2 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "ak-c7-5",
        "ar": "حادِث",
        "en": "accident",
        "tr": "ḥādith",
        "source": "Al-Kitaab Part 1 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "mango-c20-15",
        "ar": "سَيَّارَة إِسْعَاف",
        "en": "ambulance",
        "tr": "sayyārat isʿāf",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-16",
        "ar": "مَكْسُور",
        "en": "broken",
        "tr": "maksūr",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-3",
        "ar": "سَيَّارَة",
        "en": "car",
        "tr": "sayyāra",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-25",
        "ar": "حَادِث سَيَّارَة",
        "en": "car accident",
        "tr": "ḥādith sayyāra",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "remaining-a2-careful",
        "ar": "حَذِر",
        "en": "careful",
        "tr": "ḥadhir",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-carefully",
        "ar": "بِحَذَر",
        "en": "carefully",
        "tr": "biḥadhar",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-danger",
        "ar": "خَطَر",
        "en": "danger",
        "tr": "khaṭar",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-dangerous",
        "ar": "خَطِير",
        "en": "dangerous",
        "tr": "khaṭīr",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c20-1",
        "ar": "حَالَة طَارِئَة",
        "en": "emergency",
        "tr": "ḥāla ṭāriʾa",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-14",
        "ar": "إِسْعَاف",
        "en": "first aid / emergency medical assistance",
        "tr": "isʿāf",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c10-30",
        "ar": "مَحَطَّة بَنْزِين",
        "en": "gas station",
        "tr": "maḥaṭṭat banzīn",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c20-4",
        "ar": "أُصَابُ",
        "en": "I am injured / get injured",
        "tr": "uṣābu",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "remaining-a2-avoid",
        "ar": "أَتَجَنَّبُ",
        "en": "I avoid",
        "tr": "atajannabu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c20-6",
        "ar": "أُعِيقُ",
        "en": "I block / obstruct",
        "tr": "uʿīqu",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "remaining-a2-hurt",
        "ar": "أُؤْلِمُ / مُصَاب",
        "en": "I hurt (cause pain) / hurt (injured)",
        "tr": "uʾlimu / muṣāb",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c10-25",
        "ar": "أَقُودُ",
        "en": "I lead; I drive",
        "tr": "aqūdu",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c6-28",
        "ar": "أُوقِفُ",
        "en": "I stop something or someone",
        "tr": "ūqifu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c19-13",
        "ar": "وَاقِعَة",
        "en": "incident",
        "tr": "wāqiʿa",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-lorry",
        "ar": "شَاحِنَة",
        "en": "lorry; truck",
        "tr": "shāḥina",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c20-17",
        "ar": "مَوْقِف سَيَّارَات",
        "en": "parking lot",
        "tr": "mawqif sayyārāt",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c19-14",
        "ar": "الشُّرْطَة",
        "en": "police",
        "tr": "ash-shurṭa",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "mango-c20-18",
        "ar": "مَثْقُوب",
        "en": "punctured",
        "tr": "mathqūb",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "remaining-a2-safe",
        "ar": "آمِن",
        "en": "safe",
        "tr": "āmin",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c1-13",
        "ar": "السَّلامَة",
        "en": "safety",
        "tr": "al-salāma",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "ak2-c6-28-masdar",
        "ar": "إِيقَاف",
        "en": "stopping, halting",
        "tr": "īqāf",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c20-19",
        "ar": "إِطَار",
        "en": "tire",
        "tr": "iṭār",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "remaining-a2-vehicle",
        "ar": "مَرْكَبَة",
        "en": "vehicle",
        "tr": "markaba",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-289",
        "ar": "عَجَلَة",
        "en": "wheel",
        "tr": "ʿajala",
        "source": "Madina Book 1 · p. 13",
        "kind": "core"
      },
      {
        "id": "madina-book2-92",
        "ar": "مَمْنُوع",
        "en": "forbidden",
        "tr": "mamnūʿ",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "madina-book2-414",
        "ar": "أَمْنَعُ",
        "en": "I prevent",
        "tr": "amnaʿu",
        "source": "Madina Book 2 · p. 20",
        "kind": "core"
      },
      {
        "id": "ak2-c10-3",
        "ar": "آلَة",
        "en": "machine",
        "tr": "āla",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c3-21",
        "ar": "تَصْلِيحَات",
        "en": "Repairs",
        "tr": "taṣlīḥāt",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a2-sign-verb",
        "ar": "أُوَقِّعُ",
        "en": "I sign",
        "tr": "uwaqqiʿu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c19-11",
        "ar": "بَلَاغ",
        "en": "a report",
        "tr": "balāgh",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "ak2-c10-26-bp",
        "ar": "تَكَالِيف",
        "en": "expenses; costs",
        "tr": "takālīf",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-reduce",
        "ar": "أُقَلِّلُ / أُخَفِّضُ",
        "en": "I reduce",
        "tr": "uqallilu / ukhaffiḍu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c1-1-masdar",
        "ar": "اِسْتِئْجَار",
        "en": "renting",
        "tr": "istiʾjār",
        "source": "Al-Kitaab (Part 2)",
        "kind": "core"
      },
      {
        "id": "ak2-c1-1",
        "ar": "أَسْتَأْجِرُ",
        "en": "I rent",
        "tr": "astaʾjiru",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 1",
        "kind": "core"
      },
      {
        "id": "ak2-c10-25-masdar",
        "ar": "قِيَادَة",
        "en": "leading; driving",
        "tr": "qiyāda",
        "source": "Al-Kitaab (Part 2)",
        "kind": "core"
      },
      {
        "id": "mango-c18-17",
        "ar": "مُمْتَلِئ",
        "en": "full",
        "tr": "mumtaliʾ",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "ar": "إِشَارَة الْمُرُور",
        "tr": "ishārat al-murūr",
        "en": "Traffic light",
        "source": "MoSA FAST supplementary",
        "id": "supp-taxi-rideshare-8",
        "kind": "supplemental"
      },
      {
        "ar": "لَافِتَة",
        "tr": "lāfita",
        "en": "Sign",
        "id": "supp-directions-13",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-3",
        "ar": "قِفْ",
        "tr": "qif",
        "en": "stop (imperative)",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-4",
        "ar": "مَمْنُوع الدُّخُول",
        "tr": "mamnūʿ ad-dukhūl",
        "en": "no entry",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-5",
        "ar": "حَدّ السُّرْعَة",
        "tr": "ḥadd as-surʿa",
        "en": "speed limit",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-8",
        "ar": "رُخْصَة الْقِيَادَة",
        "tr": "rukhṣat al-qiyāda",
        "en": "driver's license",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-10",
        "ar": "تَأْمِين",
        "tr": "taʾmīn",
        "en": "insurance",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-11",
        "ar": "عَقْد",
        "tr": "ʿaqd",
        "en": "contract",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-12",
        "ar": "تَوْقِيع",
        "tr": "tawqīʿ",
        "en": "signature; signing",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-13",
        "ar": "مَمْنُوع الْوُقُوف",
        "tr": "mamnūʿ al-wuqūf",
        "en": "no parking",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-14",
        "ar": "مَرْكَز تِجَارِيّ",
        "tr": "markaz tijāriyy",
        "en": "shopping center",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-15",
        "ar": "آلَة الدَّفْع",
        "tr": "ālat ad-dafʿ",
        "en": "payment machine",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-16",
        "ar": "وَرْشَة تَصْلِيح",
        "tr": "warshat taṣlīḥ",
        "en": "repair workshop",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-17",
        "ar": "حَادِث مُرُور",
        "tr": "ḥādith murūr",
        "en": "traffic accident",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-19",
        "ar": "حَرَكَة الْمُرُور",
        "tr": "ḥarakat al-murūr",
        "en": "traffic flow",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "مَعْبَر الْمُشَاة",
        "tr": "maʿbar al-mushāh",
        "en": "Pedestrian crossing",
        "id": "supp-directions-12",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-21",
        "ar": "مُشَاة",
        "tr": "mushāt",
        "en": "pedestrians",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "رَصِيف",
        "tr": "raṣīf",
        "en": "Sidewalk",
        "id": "supp-directions-10",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "تَحْذِير",
        "tr": "taḥdhīr",
        "en": "Warning",
        "id": "supp-safety-8",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-train-station-10",
        "ar": "أَتَوَقَّفُ",
        "tr": "atawaqqafu",
        "en": "I stop",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-traffic-road-signs-18",
        "ar": "تَقْرِير",
        "tr": "taqrīr",
        "en": "report",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "technology",
    "title": "Technology",
    "arabic": "التِّكْنُولُوجِيَا",
    "other": "Technical support",
    "role": "Support agent",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Phone and internet access",
        "arabic": "الْهَاتِفُ وَالِاتِّصَالُ بِالْإِنْتَرْنِتِ",
        "role": "Shop assistant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ اسْتِخْدَامَ الْإِنْتَرْنِتِ عَلَى هَاتِفِي الْمَحْمُولِ.",
            "en": "I want to use the internet on my mobile phone."
          },
          {
            "speaker": "other",
            "ar": "هَلْ عِنْدَكَ شَرِيحَةُ اتِّصَالٍ مَحَلِّيَّةٌ؟",
            "en": "Do you have a local SIM card?"
          },
          {
            "speaker": "learner",
            "ar": "لَا. هَلْ يُمْكِنُنِي شِرَاءُ شَرِيحَةٍ جَدِيدَةٍ؟",
            "en": "No. Can I buy a new SIM card?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هُنَاكَ عِدَّةُ بَاقَاتٍ لِلْبَيَانَاتِ.",
            "en": "Yes, there are several data plans."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تَعْمَلُ عَلَى هَذَا الْهَاتِفِ الذَّكِيِّ؟",
            "en": "Will it work on this smartphone?"
          },
          {
            "speaker": "other",
            "ar": "سَنَتَحَقَّقُ مِنْ تَوَافُقِ الْجِهَازِ مَعَ الشَّبَكَةِ.",
            "en": "We will check whether the device is compatible with the network."
          }
        ]
      },
      {
        "title": "Connecting to Wi-Fi",
        "arabic": "الِاتِّصَالُ بِشَبَكَةِ الْوَاي فَاي",
        "role": "Support agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "لَا أَسْتَطِيعُ الِاتِّصَالَ بِشَبَكَةِ الْإِنْتَرْنِتِ.",
            "en": "I can't connect to the internet network."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تَرَى اسْمَ الشَّبَكَةِ عَلَى الشَّاشَةِ؟",
            "en": "Do you see the network name on the screen?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَلَكِنَّنِي نَسِيتُ كَلِمَةَ الْمُرُورِ.",
            "en": "Yes, but I forgot the password."
          },
          {
            "speaker": "other",
            "ar": "هَلْ هَذِهِ الشَّبَكَةُ الْخَاصَّةُ بِالْفُنْدُقِ؟",
            "en": "Is this the hotel's network?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَتَنْقَطِعُ الْخِدْمَةُ أَحْيَانًا.",
            "en": "Yes, and the service sometimes disconnects."
          },
          {
            "speaker": "other",
            "ar": "سَنَفْحَصُ الِاتِّصَالَ وَنُخْبِرُكَ.",
            "en": "We will check the connection and let you know."
          }
        ]
      },
      {
        "title": "Applications and accounts",
        "arabic": "التَّطْبِيقَاتُ وَالْحِسَابَاتُ",
        "role": "Support agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "كَيْفَ أُنَزِّلُ هَذَا التَّطْبِيقَ؟",
            "en": "How do I download this app?"
          },
          {
            "speaker": "other",
            "ar": "اِفْتَحْ مَتْجَرَ التَّطْبِيقَاتِ وَابْحَثْ عَنْ اسْمِهِ.",
            "en": "Open the app store and search for its name."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ أَحْتَاجُ إِلَى إِنْشَاءِ حِسَابٍ جَدِيدٍ؟",
            "en": "Do I need to create a new account?"
          },
          {
            "speaker": "other",
            "ar": "سَتَظْهَرُ لَكَ خِيَارَاتُ التَّسْجِيلِ عِنْدَ فَتْحِ التَّطْبِيقِ.",
            "en": "The registration options will appear when you open the app."
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ تَغْيِيرَ لُغَةِ التَّطْبِيقِ إِلَى الْعَرَبِيَّةِ.",
            "en": "I want to change the app language to Arabic."
          },
          {
            "speaker": "other",
            "ar": "ابْحَثْ عَنْ خِيَارِ اللُّغَةِ فِي الْإِعْدَادَاتِ.",
            "en": "Look for the language option in Settings."
          }
        ]
      },
      {
        "title": "Files, email and printing",
        "arabic": "الْمِلَفَّاتُ وَالْبَرِيدُ وَالطِّبَاعَةُ",
        "role": "Support agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ إِرْسَالَ مِلَفٍّ مِنْ حَاسُوبِي إِلَى هَاتِفِي.",
            "en": "I want to send a file from my computer to my phone."
          },
          {
            "speaker": "other",
            "ar": "هَلْ هُوَ صُورَةٌ أَمْ وَثِيقَةٌ؟",
            "en": "Is it a picture or a document?"
          },
          {
            "speaker": "learner",
            "ar": "وَثِيقَةٌ. أُرِيدُ نُسْخَةً رَقْمِيَّةً وَنُسْخَةً مَطْبُوعَةً.",
            "en": "A document. I want a digital copy and a printed copy."
          },
          {
            "speaker": "other",
            "ar": "هَلِ الطَّابِعَةُ مُتَّصِلَةٌ بِالْحَاسُوبِ الْمَحْمُولِ؟",
            "en": "Is the printer connected to the laptop?"
          },
          {
            "speaker": "learner",
            "ar": "لَا، وَلَا أَعْرِفُ كَيْفَ أَرْبِطُ الْجِهَازَيْنِ.",
            "en": "No, and I do not know how to connect the two devices."
          },
          {
            "speaker": "other",
            "ar": "سَأُرِيكَ خِيَارَ الطِّبَاعَةِ فِي الْبَرْنَامَجِ.",
            "en": "I will show you the print option in the program."
          }
        ]
      },
      {
        "title": "Charging and repairs",
        "arabic": "الشَّحْنُ وَالتَّصْلِيحُ",
        "role": "Repair technician",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَاتِفِي لَا يَعْمَلُ مُنْذُ صَبَاحِ الْيَوْمِ.",
            "en": "My phone has not worked since this morning."
          },
          {
            "speaker": "other",
            "ar": "هَلِ الْمُشْكِلَةُ فِي الشَّاشَةِ أَمِ الْبَطَّارِيَّةِ؟",
            "en": "Is the problem with the screen or the battery?"
          },
          {
            "speaker": "learner",
            "ar": "لَا أَعْرِفُ. الشَّاشَةُ سَوْدَاءُ.",
            "en": "I don't know. The screen is black."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تَعْمَلُ وَصْلَةُ الشَّحْنِ؟",
            "en": "Does the charging cable work?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَلَكِنَّ الْجِهَازَ لَا يَسْتَجِيبُ.",
            "en": "Yes, but the device does not respond."
          },
          {
            "speaker": "other",
            "ar": "سَأَفْحَصُ الْجِهَازَ وَأُخْبِرُكَ بِتَكْلِفَةِ التَّصْلِيحِ.",
            "en": "I will examine the device and tell you the repair cost."
          }
        ]
      },
      {
        "title": "Privacy and settings",
        "arabic": "الْخُصُوصِيَّةُ وَالْإِعْدَادَاتُ",
        "role": "Support agent",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أَحْمِيَ مَعْلُومَاتِي الشَّخْصِيَّةَ.",
            "en": "I want to protect my personal information."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ مُرَاجَعَةَ إِعْدَادَاتِ الْخُصُوصِيَّةِ؟",
            "en": "Do you want to review the privacy settings?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، خَاصَّةً إِذْنَ اسْتِخْدَامِ الْمَوْقِعِ وَالْكَامِيرَا.",
            "en": "Yes, especially permission to use location and the camera."
          },
          {
            "speaker": "other",
            "ar": "يُمْكِنُنَا النَّظَرُ فِي الْأُذُونَاتِ الْمُتَاحَةِ.",
            "en": "We can look at the available permissions."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي تَغْيِيرُ كَلِمَةِ الْمُرُورِ؟",
            "en": "Can I change my password?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، ابْحَثْ عَنْ قِسْمِ أَمْنِ الْحِسَابِ.",
            "en": "Yes, look for the account security section."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَسْتَخْدِمُ جِهَازًا لَوْحِيًّا لِقِرَاءَةِ الْكُتُبِ.",
            "en": "I use a tablet to read books."
          },
          {
            "speaker": "narrator",
            "ar": "أُحَدِّثُ مِلَفِّي الشَّخْصِيَّ عَلَى الْمَوْقِعِ الْإِلِكْتْرُونِيِّ.",
            "en": "I update my profile on the website."
          },
          {
            "speaker": "narrator",
            "ar": "أَنْقُلُ الْمِلَفَّاتِ مِنْ جِهَازٍ إِلَى آخَرَ.",
            "en": "I copy the files from one device to another."
          },
          {
            "speaker": "narrator",
            "ar": "تَتَطَوَّرُ وَسَائِلُ الِاتِّصَالِ بِسُرْعَةٍ.",
            "en": "Communication methods are developing rapidly."
          },
          {
            "speaker": "narrator",
            "ar": "يُطَوِّرُ الْمُبَرْمِجُ بَرْنَامَجًا لِلْمُسْتَخْدِمِينَ.",
            "en": "The programmer develops a program for the users."
          },
          {
            "speaker": "narrator",
            "ar": "أُضِيفُ صُورَةً إِلَى الْمُدَوَّنَةِ.",
            "en": "I add a picture to the blog."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "ak-c13-24",
        "ar": "أَجِدُ",
        "en": "I find",
        "tr": "ajidu",
        "source": "Al-Kitaab Part 1 · Ch. 13",
        "kind": "core"
      },
      {
        "id": "ak2-c3-20",
        "ar": "أُصَلِّحُ",
        "en": "I repair",
        "tr": "uṣalliḥu",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a2-app",
        "ar": "تَطْبِيق",
        "en": "app",
        "tr": "taṭbīq",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-audio",
        "ar": "صَوْت / صَوْتِيّ",
        "en": "audio",
        "tr": "ṣawt / ṣawtī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c9-14",
        "ar": "مُدَوَّنَة",
        "en": "blog",
        "tr": "mudawwana",
        "source": "Al-Kitaab Part 2 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c5-49",
        "ar": "هاتِف مَحْمُول",
        "en": "cell phone",
        "tr": "hātif maḥmūl",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a2-device",
        "ar": "جِهَاز",
        "en": "device",
        "tr": "jihāz",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c5-43",
        "ar": "الْبَرِيد الإِلِكْتْرُونِيّ",
        "en": "email",
        "tr": "al-barīd al-iliktrūnī",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c11-23",
        "ar": "أَنْقَطِعُ",
        "en": "I am cut off; disconnected",
        "tr": "anqaṭiʿu",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "remaining-a2-communicate",
        "ar": "أَتَوَاصَلُ",
        "en": "I communicate",
        "tr": "atawāṣalu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-connect",
        "ar": "أَرْبِطُ",
        "en": "I connect (join two things)",
        "tr": "arbiṭu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-422",
        "ar": "أَرُدُّ",
        "en": "I reply",
        "tr": "aruddu",
        "source": "Madina Book 2 · p. 21",
        "kind": "core"
      },
      {
        "id": "mango-c4-15",
        "ar": "مَوْقِع",
        "en": "location / site",
        "tr": "mawqiʿ",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a1-message",
        "ar": "رِسَالَة",
        "en": "message (written)",
        "tr": "risāla",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-mobile",
        "ar": "مَحْمُول / هَاتِف مَحْمُول",
        "en": "mobile / mobile phone",
        "tr": "maḥmūl / hātif maḥmūl",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-online",
        "ar": "عَبْرَ الْإِنْتَرْنِت",
        "en": "online",
        "tr": "ʿabra l-intarnit",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c5-46",
        "ar": "هاتِف",
        "en": "phone",
        "tr": "hātif",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c5-48",
        "ar": "رَقْم الْهاتِف",
        "en": "phone number",
        "tr": "raqm al-hātif",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a2-screen",
        "ar": "شَاشَة",
        "en": "screen",
        "tr": "shāsha",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-smartphone",
        "ar": "هَاتِف ذَكِيّ",
        "en": "smartphone",
        "tr": "hātif dhakī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-voice",
        "ar": "صَوْت",
        "en": "voice",
        "tr": "ṣawt",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c4-14",
        "ar": "مَوْقِع إِلِكْتْرُونِيّ",
        "en": "website",
        "tr": "mawqiʿ iliktrūnī",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "ak2-c3-37",
        "ar": "أَسْتَعْمِلُ",
        "en": "I use",
        "tr": "astaʿmilu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c3-38",
        "ar": "أُغَيِّرُ",
        "en": "I change",
        "tr": "ughayyiru",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c10-53",
        "ar": "أَرَى",
        "en": "I see",
        "tr": "arā",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-protect",
        "ar": "أَحْمِي",
        "en": "I protect",
        "tr": "aḥmī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-402",
        "ar": "أَبْحَثُ عَنْ",
        "en": "I look for",
        "tr": "abḥathu ʿan",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "c4-16",
        "ar": "أَتَذَكَّرُ",
        "en": "I remember",
        "tr": "atadhakkaru",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "madina-book2-68",
        "ar": "فَرْق",
        "en": "difference",
        "tr": "farq",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "madina-book2-430",
        "ar": "أَدُلُّ",
        "en": "I show; I direct",
        "tr": "adullu",
        "source": "Madina Book 2 · p. 21",
        "kind": "core"
      },
      {
        "id": "ak2-c7-56",
        "ar": "مَعْلُومَات",
        "en": "Information",
        "tr": "maʿlūmāt",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "c2-4",
        "ar": "لُغَة",
        "en": "language",
        "tr": "lugha",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-personal",
        "ar": "شَخْصِيّ",
        "en": "personal",
        "tr": "shakhṣī",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-card",
        "ar": "بِطَاقَة",
        "en": "card",
        "tr": "biṭāqa",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-code",
        "ar": "رَمْز",
        "en": "code",
        "tr": "ramz",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-computer",
        "ar": "حَاسُوب",
        "en": "computer",
        "tr": "ḥāsūb",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-connected",
        "ar": "مُتَّصِل",
        "en": "connected",
        "tr": "muttaṣil",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-60",
        "ar": "نُسْخَة",
        "en": "copy",
        "tr": "nuskha",
        "source": "Madina Book 2 · p. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c10-79-masdar",
        "ar": "نَقْل",
        "en": "copying",
        "tr": "naql",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-digital",
        "ar": "رَقْمِيّ",
        "en": "digital",
        "tr": "raqmī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-document",
        "ar": "وَثِيقَة",
        "en": "document",
        "tr": "wathīqa",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-download-noun",
        "ar": "تَنْزِيل",
        "en": "download",
        "tr": "tanzīl",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-electronic",
        "ar": "إِلِكْتْرُونِيّ",
        "en": "electronic",
        "tr": "iliktrūnī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-85",
        "ar": "مِلَفّ",
        "en": "file",
        "tr": "milaff",
        "source": "Madina Book 2 · p. 5",
        "kind": "core"
      },
      {
        "id": "ak2-c10-60",
        "ar": "أُضِيفُ",
        "en": "I add",
        "tr": "uḍīfu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c9-26",
        "ar": "أَظْهَرُ",
        "en": "I appear",
        "tr": "aẓharu",
        "source": "Al-Kitaab Part 2 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c8-6",
        "ar": "أُبَدِّلُ",
        "en": "I change",
        "tr": "ubaddilu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "remaining-a1-check",
        "ar": "أَتَحَقَّقُ مِنْ",
        "en": "I check",
        "tr": "ataḥaqqaqu min",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c10-79",
        "ar": "أَنْقُلُ",
        "en": "I copy",
        "tr": "anqulu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c9-24",
        "ar": "أَتَطَوَّرُ",
        "en": "I develop (intransitive)",
        "tr": "ataṭawwaru",
        "source": "Al-Kitaab Part 2 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "ak2-c9-23",
        "ar": "أُطَوِّرُ",
        "en": "I develop something (transitive)",
        "tr": "uṭawwiru",
        "source": "Al-Kitaab Part 2 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a2-download-verb",
        "ar": "أُنَزِّلُ",
        "en": "I download",
        "tr": "unazzilu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-email",
        "ar": "أُرْسِلُ بَرِيدًا إِلِكْتُرُونِيًّا",
        "en": "I email",
        "tr": "ursilu barīdan iliktrūniyyan",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c9-64",
        "ar": "أُنْشِئُ",
        "en": "I establish; I erect; I found",
        "tr": "unshiʾu",
        "source": "Al-Kitaab Part 2 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "ak-c13-16",
        "ar": "أَفْشَلُ في",
        "en": "I fail at",
        "tr": "afshalu fī",
        "source": "Al-Kitaab Part 1 · Ch. 13",
        "kind": "core"
      },
      {
        "id": "remaining-a2-link",
        "ar": "أَرْبِطُ",
        "en": "I link",
        "tr": "arbiṭu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-414",
        "ar": "أَمْنَعُ",
        "en": "I prevent",
        "tr": "amnaʿu",
        "source": "Madina Book 2 · p. 20",
        "kind": "core"
      },
      {
        "id": "ak2-c3-34",
        "ar": "أُرْسِلُ",
        "en": "I send",
        "tr": "ursilu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c9-9",
        "ar": "أَسْتَخْدِمُ",
        "en": "I use",
        "tr": "astakhdimu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a1-internet",
        "ar": "الْإِنْتَرْنِت",
        "en": "internet",
        "tr": "al-intarnit",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-laptop",
        "ar": "حَاسُوب مَحْمُول",
        "en": "laptop",
        "tr": "ḥāsūb maḥmūl",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c10-3",
        "ar": "آلَة",
        "en": "machine",
        "tr": "āla",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-network",
        "ar": "شَبَكَة",
        "en": "network",
        "tr": "shabaka",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-printer",
        "ar": "طَابِعَة",
        "en": "printer",
        "tr": "ṭābiʿa",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-profile",
        "ar": "مِلَفّ شَخْصِيّ",
        "en": "profile",
        "tr": "milaff shakhṣī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c3-21",
        "ar": "تَصْلِيحَات",
        "en": "Repairs",
        "tr": "taṣlīḥāt",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c1-12",
        "ar": "حَلّ",
        "en": "Solution",
        "tr": "ḥall",
        "source": "Al-Kitaab Part 2 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-tablet",
        "ar": "جِهَاز لَوْحِيّ",
        "en": "tablet",
        "tr": "jihāz lawḥī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-user",
        "ar": "مُسْتَخْدِم",
        "en": "user",
        "tr": "mustakhdim",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-web",
        "ar": "الْوِيب / شَبَكَة عَنْكَبُوت",
        "en": "web",
        "tr": "al-wīb / shabaka ʿankabūt",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c9-9",
        "ar": "بَرْنامَج",
        "en": "program",
        "tr": "barnāmaj",
        "source": "Al-Kitaab Part 1 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a2-data",
        "ar": "بَيَانَات",
        "en": "data",
        "tr": "bayānāt",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c9-68",
        "ar": "أَتَّصِلُ بِـ",
        "en": "I contact someone",
        "tr": "attaṣilu bi-",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 9",
        "kind": "core"
      },
      {
        "id": "ak2-c3-4",
        "ar": "حِسَاب",
        "en": "Account, bill (in a bank, shop, or restaurant)",
        "tr": "ḥisāb",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c9-64-masdar",
        "ar": "إِنْشَاء",
        "en": "establishing; founding",
        "tr": "inshāʾ",
        "source": "Al-Kitaab (Part 2)",
        "kind": "core"
      },
      {
        "id": "ak2-c7-11",
        "ar": "أُسَجِّلُ",
        "en": "I record, register",
        "tr": "usajjilu",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak2-c7-49",
        "ar": "أَطْبَعُ",
        "en": "I print, type",
        "tr": "aṭbaʿu",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a1-camera",
        "ar": "كَامِيرَا",
        "en": "camera",
        "tr": "kāmīrā",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-197",
        "ar": "خَطَأ",
        "en": "mistake",
        "tr": "khaṭaʾ",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-next10-technology-1",
        "ar": "شَرِيحَة اتِّصَال",
        "tr": "sharīḥat ittiṣāl",
        "en": "SIM card",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-2",
        "ar": "بَاقَة بَيَانَات",
        "tr": "bāqat bayānāt",
        "en": "data plan",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-4",
        "ar": "شَبَكَة الْوَاي فَاي",
        "tr": "shabakat al-wāy fāy",
        "en": "Wi-Fi network",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "كَلِمَة الْمُرُور",
        "tr": "kalimat al-murūr",
        "en": "Password",
        "source": "MoSA FAST supplementary",
        "id": "supp-hotel-13",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-6",
        "ar": "اِتِّصَال",
        "tr": "ittiṣāl",
        "en": "connection",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-11",
        "ar": "إِعْدَادَات",
        "tr": "iʿdādāt",
        "en": "settings",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-12",
        "ar": "مَتْجَر التَّطْبِيقَات",
        "tr": "matjar at-taṭbīqāt",
        "en": "app store",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-13",
        "ar": "طِبَاعَة",
        "tr": "ṭibāʿa",
        "en": "printing",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-14",
        "ar": "مَطْبُوع",
        "tr": "maṭbūʿ",
        "en": "printed",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-16",
        "ar": "بَطَّارِيَّة",
        "tr": "baṭṭāriyya",
        "en": "battery",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-17",
        "ar": "شَحْن",
        "tr": "shaḥn",
        "en": "charging",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-18",
        "ar": "وَصْلَة شَحْن",
        "tr": "waṣlat shaḥn",
        "en": "charging cable",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-19",
        "ar": "شَاحِن",
        "tr": "shāḥin",
        "en": "charger",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-20",
        "ar": "أَسْتَجِيبُ",
        "tr": "astajību",
        "en": "I respond",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-21",
        "ar": "تَكْلِفَة",
        "tr": "taklifa",
        "en": "cost",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-22",
        "ar": "خُصُوصِيَّة",
        "tr": "khuṣūṣiyya",
        "en": "privacy",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-24",
        "ar": "أُذُونَات",
        "tr": "udhūnāt",
        "en": "permissions",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-26",
        "ar": "أَمْن الْحِسَاب",
        "tr": "amn al-ḥisāb",
        "en": "account security",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-27",
        "ar": "أُحَدِّثُ",
        "tr": "uḥaddithu",
        "en": "I update",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-28",
        "ar": "مُبَرْمِج",
        "tr": "mubarmij",
        "en": "programmer",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-29",
        "ar": "مُتَوَافِق",
        "tr": "mutawāfiq",
        "en": "compatible",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-32",
        "ar": "تَوَافُق",
        "tr": "tawāfuq",
        "en": "compatibility",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-23",
        "ar": "إِذْن",
        "tr": "idhn",
        "en": "permission",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "phone-appointments",
    "title": "Phone Calls & Appointments",
    "arabic": "الْمُكَالَمَاتُ وَالْمَوَاعِيدُ",
    "other": "Person on the phone",
    "role": "Person on the phone",
    "partnerVoice": "female",
    "sections": [
      {
        "title": "Making a call",
        "arabic": "إِجْرَاءُ مُكَالَمَةٍ",
        "role": "Receptionist",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَرْحَبًا، هَلْ يُمْكِنُنِي التَّحَدُّثُ إِلَى الْمُدِيرِ؟",
            "en": "Hello, may I speak to the manager?"
          },
          {
            "speaker": "other",
            "ar": "مَنْ الْمُتَحَدِّثُ، مِنْ فَضْلِكَ؟",
            "en": "Who is speaking, please?"
          },
          {
            "speaker": "learner",
            "ar": "أَنَا آدَم. أَتَّصِلُ بِخُصُوصِ مَوْعِدِي.",
            "en": "This is Adam. I am calling regarding my appointment."
          },
          {
            "speaker": "other",
            "ar": "الْمُدِيرُ مَشْغُولٌ الْآنَ.",
            "en": "The manager is busy now."
          },
          {
            "speaker": "learner",
            "ar": "مَتَى يُمْكِنُنِي الِاتِّصَالُ مَرَّةً أُخْرَى؟",
            "en": "When can I call again?"
          },
          {
            "speaker": "other",
            "ar": "اتَّصِلْ بِنَا بَعْدَ الظُّهْرِ، مِنْ فَضْلِكَ.",
            "en": "Please call us in the afternoon."
          }
        ]
      },
      {
        "title": "Leaving a message",
        "arabic": "تَرْكُ رِسَالَةٍ",
        "role": "Receptionist",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي تَرْكُ رِسَالَةٍ؟",
            "en": "Can I leave a message?"
          },
          {
            "speaker": "other",
            "ar": "طَبْعًا. مَاذَا تُرِيدُ أَنْ أَقُولَ لَهُ؟",
            "en": "Of course. What would you like me to tell him?"
          },
          {
            "speaker": "learner",
            "ar": "قُولِي لَهُ إِنَّنِي أُرِيدُ مُنَاقَشَةَ الْمَوْعِدِ الْقَادِمِ.",
            "en": "Tell him I would like to discuss the upcoming appointment."
          },
          {
            "speaker": "other",
            "ar": "مَا رَقْمُ هَاتِفِكَ؟",
            "en": "What is your phone number?"
          },
          {
            "speaker": "learner",
            "ar": "سَأُرْسِلُ الرَّقْمَ فِي رِسَالَةٍ نَصِّيَّةٍ.",
            "en": "I'll send the number in a text message."
          },
          {
            "speaker": "other",
            "ar": "سَأَطْلُبُ مِنْهُ أَنْ يَرُدَّ عَلَى مُكَالَمَتِكَ.",
            "en": "I will ask him to return your call."
          }
        ]
      },
      {
        "title": "Making an appointment",
        "arabic": "حَجْزُ مَوْعِدٍ",
        "role": "Receptionist",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ تَحْدِيدَ مَوْعِدٍ مَعَ طَبِيبِ الْأَسْنَانِ.",
            "en": "I would like to arrange an appointment with the dentist."
          },
          {
            "speaker": "other",
            "ar": "يُوجَدُ مَوْعِدٌ شَاغِرٌ يَوْمَ الثُّلَاثَاءِ.",
            "en": "There is an available appointment on Tuesday."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تُوجَدُ مَوَاعِيدُ فِي الْمَسَاءِ؟",
            "en": "Are there evening appointments?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، فِي السَّاعَةِ الْخَامِسَةِ وَالنِّصْفِ.",
            "en": "Yes, at five thirty."
          },
          {
            "speaker": "learner",
            "ar": "هَذَا الْوَقْتُ يُنَاسِبُنِي.",
            "en": "That time suits me."
          },
          {
            "speaker": "other",
            "ar": "سَأُسَجِّلُ اسْمَكَ وَأُؤَكِّدُ الْمَوْعِدَ.",
            "en": "I will record your name and confirm the appointment."
          }
        ]
      },
      {
        "title": "Rescheduling and cancellation",
        "arabic": "تَغْيِيرُ الْمَوْعِدِ وَإِلْغَاؤُهُ",
        "role": "Receptionist",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَعَ الْأَسَفِ، لَا أَسْتَطِيعُ الْحُضُورَ غَدًا.",
            "en": "Unfortunately, I cannot attend tomorrow."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ إِلْغَاءَ الْمَوْعِدِ أَمْ تَأْجِيلَهُ؟",
            "en": "Do you want to cancel the appointment or postpone it?"
          },
          {
            "speaker": "learner",
            "ar": "أُفَضِّلُ تَأْجِيلَهُ إِلَى الْأُسْبُوعِ الْقَادِمِ.",
            "en": "I prefer to postpone it until next week."
          },
          {
            "speaker": "other",
            "ar": "هَلْ يُنَاسِبُكَ يَوْمُ الْخَمِيسِ؟",
            "en": "Does Thursday suit you?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، هَلْ يُمْكِنُنِي الْحُضُورُ فِي السَّاعَةِ التَّاسِعَةِ؟",
            "en": "Yes, can I come at nine?"
          },
          {
            "speaker": "other",
            "ar": "تَمَّ تَغْيِيرُ الْمَوْعِدِ.",
            "en": "The appointment has been changed."
          }
        ]
      },
      {
        "title": "Poor connection",
        "arabic": "ضَعْفُ الِاتِّصَالِ",
        "role": "Caller",
        "lines": [
          {
            "speaker": "learner",
            "ar": "عُذْرًا، لَا أَسْمَعُكِ جَيِّدًا.",
            "en": "Sorry, I cannot hear you well."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تَسْمَعُنِي الْآنَ؟",
            "en": "Can you hear me now?"
          },
          {
            "speaker": "learner",
            "ar": "الصَّوْتُ يَنْقَطِعُ. هَلْ يُمْكِنُكِ التَّحَدُّثُ بِبُطْءٍ؟",
            "en": "The sound is cutting out. Can you speak slowly?"
          },
          {
            "speaker": "other",
            "ar": "سَأُعِيدُ الْمَعْلُومَاتِ مَرَّةً أُخْرَى.",
            "en": "I will repeat the information once again."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُكِ إِرْسَالُ التَّفَاصِيلِ بِالْبَرِيدِ الْإِلِكْتْرُونِيِّ؟",
            "en": "Can you email the details?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، سَأَرْسِلُهَا الْآنَ.",
            "en": "Yes, I will send them now."
          }
        ]
      },
      {
        "title": "Confirming arrangements",
        "arabic": "تَأْكِيدُ التَّرْتِيبَاتِ",
        "role": "Receptionist",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَتَّصِلُ لِلتَّأَكُّدِ مِنْ مَوْعِدِ الِاجْتِمَاعِ.",
            "en": "I am calling to confirm the meeting time."
          },
          {
            "speaker": "other",
            "ar": "الِاجْتِمَاعُ بَعْدَ غَدٍ فِي مَكْتَبِنَا.",
            "en": "The meeting is the day after tomorrow in our office."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُكِ إِرْسَالُ الْعُنْوَانِ وَاسْمِ الْمَبْنَى؟",
            "en": "Can you send the address and building name?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، سَأُرْفِقُ الْمَوْقِعَ بِالرِّسَالَةِ.",
            "en": "Yes, I will attach the location to the message."
          },
          {
            "speaker": "learner",
            "ar": "شُكْرًا، سَأَكُونُ هُنَاكَ فِي الْوَقْتِ الْمُحَدَّدِ.",
            "en": "Thank you, I will be there at the appointed time."
          },
          {
            "speaker": "other",
            "ar": "نَنْتَظِرُكَ، إِلَى اللِّقَاءِ.",
            "en": "We look forward to seeing you. Goodbye."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "يَرِنُّ هَاتِفِي وَلَا أَسْتَطِيعُ الرَّدَّ عَلَيْهِ الْآنَ.",
            "en": "My phone is ringing and I cannot answer it now."
          },
          {
            "speaker": "narrator",
            "ar": "أَتَوَاصَلُ مَعَ عَائِلَتِي بِالْهَاتِفِ.",
            "en": "I communicate with my family by phone."
          },
          {
            "speaker": "narrator",
            "ar": "أَتْرُكُ رِسَالَةً فِي الْبَرِيدِ الصَّوْتِيِّ.",
            "en": "I leave a message in voicemail."
          },
          {
            "speaker": "narrator",
            "ar": "أُرَتِّبُ مُقَابَلَةً مَعَ الْمُدِيرِ.",
            "en": "I arrange an interview with the manager."
          },
          {
            "speaker": "narrator",
            "ar": "أُحَدِّدُ وَقْتَ الِاجْتِمَاعِ فِي جَدْوَلِي الزَّمَنِيِّ.",
            "en": "I set the meeting time in my schedule."
          },
          {
            "speaker": "narrator",
            "ar": "أَنَا مَشْغُولٌ الْيَوْمَ وَلَكِنَّنِي مُتَفَرِّغٌ غَدًا.",
            "en": "I am busy today but free tomorrow."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "c2-11",
        "ar": "مَشْغُول بِـ",
        "en": "busy with",
        "tr": "mashghūl bi-",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "c1-12",
        "ar": "عُنْوَان",
        "en": "address",
        "tr": "ʿunwān",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c8-8",
        "ar": "فِيما بَعْد",
        "en": "later",
        "tr": "fīmā baʿd",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "ak-c10-16",
        "ar": "أَفْهَمُ",
        "en": "I understand",
        "tr": "afhamu",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a1-call",
        "ar": "مُكَالَمَة",
        "en": "call (noun)",
        "tr": "mukālama",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c5-49",
        "ar": "هاتِف مَحْمُول",
        "en": "cell phone",
        "tr": "hātif maḥmūl",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c12-5",
        "ar": "مُدير",
        "en": "director",
        "tr": "mudīr",
        "source": "Al-Kitaab Part 1 · Ch. 12",
        "kind": "core"
      },
      {
        "id": "mango-c5-43",
        "ar": "الْبَرِيد الإِلِكْتْرُونِيّ",
        "en": "email",
        "tr": "al-barīd al-iliktrūnī",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c11-23",
        "ar": "أَنْقَطِعُ",
        "en": "I am cut off; disconnected",
        "tr": "anqaṭiʿu",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c19-17",
        "ar": "أَتَّصِلُ",
        "en": "I call",
        "tr": "attaṣilu",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-communicate",
        "ar": "أَتَوَاصَلُ",
        "en": "I communicate",
        "tr": "atawāṣalu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c9-68",
        "ar": "أَتَّصِلُ بِـ",
        "en": "I contact someone",
        "tr": "attaṣilu bi-",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 9",
        "kind": "core"
      },
      {
        "id": "madina-book2-422",
        "ar": "أَرُدُّ",
        "en": "I reply",
        "tr": "aruddu",
        "source": "Madina Book 2 · p. 21",
        "kind": "core"
      },
      {
        "id": "ak-c10-18",
        "ar": "مُقابَلَة",
        "en": "interview",
        "tr": "muqābala",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-ring2",
        "ar": "يَرِنُّ",
        "en": "it rings",
        "tr": "yarinnu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c1-18",
        "ar": "لاحِقًا",
        "en": "later",
        "tr": "lāḥiqan",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c11-21",
        "ar": "لَاحِقًا الْيَوْم",
        "en": "later today",
        "tr": "lāḥiqan al-yawm",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "c3-24",
        "ar": "رِسَالَة",
        "en": "letter",
        "tr": "risāla",
        "source": "Al-Kitaab Part 1 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "mango-c4-15",
        "ar": "مَوْقِع",
        "en": "location / site",
        "tr": "mawqiʿ",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a1-message",
        "ar": "رِسَالَة",
        "en": "message (written)",
        "tr": "risāla",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-mobile",
        "ar": "مَحْمُول / هَاتِف مَحْمُول",
        "en": "mobile / mobile phone",
        "tr": "maḥmūl / hātif maḥmūl",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c5-47",
        "ar": "رَقْم",
        "en": "number",
        "tr": "raqm",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c5-46",
        "ar": "هاتِف",
        "en": "phone",
        "tr": "hātif",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c5-48",
        "ar": "رَقْم الْهاتِف",
        "en": "phone number",
        "tr": "raqm al-hātif",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a2-response",
        "ar": "رَدّ",
        "en": "response",
        "tr": "radd",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-smartphone",
        "ar": "هَاتِف ذَكِيّ",
        "en": "smartphone",
        "tr": "hātif dhakī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c6-answer-alt",
        "ar": "الإِجابَة",
        "en": "the answer",
        "tr": "al-ijāba",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c6-28",
        "ar": "الْجَواب",
        "en": "the answer",
        "tr": "al-jawāb",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c6-26",
        "ar": "السُّؤال",
        "en": "the question",
        "tr": "as-suʾāl",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "remaining-a2-voice",
        "ar": "صَوْت",
        "en": "voice",
        "tr": "ṣawt",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c5-42",
        "ar": "الْبَرِيد الصَّوْتِيّ",
        "en": "voicemail",
        "tr": "al-barīd aṣ-ṣawtī",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a1-wait",
        "ar": "أَنْتَظِرُ",
        "en": "I wait",
        "tr": "antaẓiru",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak-c10-28",
        "ar": "مَوْعِد",
        "en": "appointment",
        "tr": "mawʿid",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "c2-17",
        "ar": "غَدًا",
        "en": "tomorrow",
        "tr": "ghadan",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "mango-c5-8",
        "ar": "أَسْمَعُ",
        "en": "I hear",
        "tr": "asmaʿu",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "madina-book2-266",
        "ar": "بِانْتِظَامٍ",
        "en": "regularly",
        "tr": "bintiẓāmin",
        "source": "Madina Book 2 · p. 13",
        "kind": "core"
      },
      {
        "id": "mango-c4-10",
        "ar": "أَتَحَدَّثُ",
        "en": "I speak",
        "tr": "ataḥaddathu",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "madina-book2-372",
        "ar": "أَشْرَحُ",
        "en": "I explain",
        "tr": "ashraḥu",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "mango-c6-14",
        "ar": "أُكَرِّرُ",
        "en": "I repeat",
        "tr": "ukarriru",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "remaining-a2-exact",
        "ar": "دَقِيق",
        "en": "exact",
        "tr": "daqīq",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-exactly",
        "ar": "بِالضَّبْط",
        "en": "exactly",
        "tr": "bi-ḍ-ḍabṭ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c3-9",
        "ar": "أُرَتِّبُ",
        "en": "I arrange",
        "tr": "urattibu",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "madina-book2-337",
        "ar": "أَحْضُرُ",
        "en": "I attend; I am present",
        "tr": "aḥḍuru",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "ak2-c2-6",
        "ar": "أُحَدِّدُ",
        "en": "I determine, set a time or topic",
        "tr": "uḥaddidu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 2",
        "kind": "core"
      },
      {
        "id": "madina-book2-192",
        "ar": "اِجْتِمَاع",
        "en": "meeting",
        "tr": "ijtimāʿ",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "madina-book2-224",
        "ar": "مَرَّةً أُخْرَى",
        "en": "once again",
        "tr": "marratan ukhrā",
        "source": "Madina Book 2 · p. 11",
        "kind": "core"
      },
      {
        "id": "ak-c11-24",
        "ar": "مَرَّة",
        "en": "once; one time",
        "tr": "marra",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "remaining-a2-schedule",
        "ar": "جَدْوَل زَمَنِيّ",
        "en": "schedule",
        "tr": "jadwal zamanī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c11-25",
        "ar": "قَرِيبًا",
        "en": "soon",
        "tr": "qarīban",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c11-23",
        "ar": "هٰذَا الأُسْبُوعَ",
        "en": "this week",
        "tr": "hādhā al-usbūʿa",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "ak-c10-29",
        "ar": "وَقْت",
        "en": "time",
        "tr": "waqt",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-36",
        "ar": "مَشْغُول",
        "en": "busy",
        "tr": "mashghūl",
        "source": "Madina Book 2 · p. 2",
        "kind": "core"
      },
      {
        "id": "ak-c12-13",
        "ar": "أَتَغَيَّبُ عَنْ",
        "en": "I am absent from; miss",
        "tr": "ataghayyabu ʿan",
        "source": "Al-Kitaab Part 1 · Ch. 12",
        "kind": "core"
      },
      {
        "id": "ak2-c6-43",
        "ar": "أَطْلُبُ مِنْ",
        "en": "I ask someone for",
        "tr": "aṭlubu min",
        "source": "Al-Kitaab Part 2 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "ak2-c3-34",
        "ar": "أُرْسِلُ",
        "en": "I send",
        "tr": "ursilu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c10-23",
        "ar": "أُفَسِّرُ",
        "en": "I explain",
        "tr": "ufassiru",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "c4-23",
        "ar": "أَمْسِ",
        "en": "yesterday",
        "tr": "amsi",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "ak2-c7-11",
        "ar": "أُسَجِّلُ",
        "en": "I record, register",
        "tr": "usajjilu",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak2-c7-57",
        "ar": "أُعِيدُ",
        "en": "I repeat, redo",
        "tr": "uʿīdu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 7",
        "kind": "core"
      },
      {
        "id": "madina-book1-59",
        "ar": "مَكْتَب",
        "en": "desk",
        "tr": "maktab",
        "source": "Madina Book 1 · p. 3",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-next10-phone-appointments-1",
        "ar": "مُتَحَدِّث",
        "tr": "mutaḥaddith",
        "en": "speaker",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-2",
        "ar": "بِشَأْنِ",
        "tr": "bishaʾni",
        "en": "regarding",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-3",
        "ar": "أَتْرُكُ رِسَالَةً",
        "tr": "atruku risālatan",
        "en": "I leave a message",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-4",
        "ar": "رِسَالَة نَصِّيَّة",
        "tr": "risāla naṣṣiyya",
        "en": "text message",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-5",
        "ar": "أَرُدُّ عَلَى الْمُكَالَمَةِ",
        "tr": "aruddu ʿalā l-mukālama",
        "en": "I return the call",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-6",
        "ar": "أَحْجِزُ مَوْعِدًا",
        "tr": "aḥjizu mawʿidan",
        "en": "I book an appointment",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-7",
        "ar": "شَاغِر",
        "tr": "shāghir",
        "en": "available; vacant",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-8",
        "ar": "يُنَاسِبُنِي",
        "tr": "yunāsibunī",
        "en": "it suits me",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-9",
        "ar": "أُؤَكِّدُ",
        "tr": "uʾakkidu",
        "en": "I confirm",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-10",
        "ar": "تَأْكِيد",
        "tr": "taʾkīd",
        "en": "confirmation",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-11",
        "ar": "أُلْغِي",
        "tr": "ulghī",
        "en": "I cancel",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-12",
        "ar": "إِلْغَاء",
        "tr": "ilghāʾ",
        "en": "cancellation",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-13",
        "ar": "أُؤَجِّلُ",
        "tr": "uʾajjilu",
        "en": "I postpone",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-14",
        "ar": "تَأْجِيل",
        "tr": "taʾjīl",
        "en": "postponement",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-15",
        "ar": "تَغْيِير الْمَوْعِد",
        "tr": "taghyīr al-mawʿid",
        "en": "rescheduling",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-16",
        "ar": "مَعَ الْأَسَفِ",
        "tr": "maʿa l-asaf",
        "en": "unfortunately",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-17",
        "ar": "ضَعْف الِاتِّصَال",
        "tr": "ḍaʿf al-ittiṣāl",
        "en": "poor connection",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-police-lost-property-16",
        "ar": "تَفَاصِيل",
        "tr": "tafāṣīl",
        "en": "details",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-20",
        "ar": "بَعْدَ غَدٍ",
        "tr": "baʿda ghadin",
        "en": "the day after tomorrow",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-21",
        "ar": "أُرْفِقُ",
        "tr": "urfiqu",
        "en": "I attach",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-22",
        "ar": "مُحَدَّد",
        "tr": "muḥaddad",
        "en": "specified; appointed",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-phone-appointments-23",
        "ar": "مُتَفَرِّغ",
        "tr": "mutafarrigh",
        "en": "free; available",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "أَتَأَكَّدُ مِنْ",
        "tr": "ataʾakkadu min",
        "en": "I make sure of; check",
        "source": "MoSA FAST supplementary",
        "id": "supp-restaurants-cafes-62",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "banking-personal-finances",
    "title": "Banking & Personal Finances",
    "arabic": "الْمَصَارِفُ وَالشُّؤُونُ الْمَالِيَّةُ الشَّخْصِيَّةُ",
    "other": "Bank employee",
    "role": "Bank employee",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Opening a bank account",
        "arabic": "فَتْحُ حِسَابٍ مَصْرِفِيٍّ",
        "role": "Bank employee",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ فَتْحَ حِسَابٍ مَصْرِفِيٍّ.",
            "en": "I would like to open a bank account."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ حِسَابًا جَارِيًا أَمْ حِسَابَ تَوْفِيرٍ؟",
            "en": "Would you like a checking account or a savings account?"
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أَعْرِفَ الْفَرْقَ بَيْنَهُمَا.",
            "en": "I'd like to know the difference between them."
          },
          {
            "speaker": "other",
            "ar": "سَأُعْطِيكَ مَعْلُومَاتٍ عَنْ شُرُوطِ كُلِّ حِسَابٍ.",
            "en": "I will give you information about the terms of each account."
          },
          {
            "speaker": "learner",
            "ar": "مَا الْوَثَائِقُ الَّتِي أَحْتَاجُ إِلَيْهَا؟",
            "en": "What documents do I need?"
          },
          {
            "speaker": "other",
            "ar": "سَنُرَاجِعُ قَائِمَةَ الْوَثَائِقِ الْمَطْلُوبَةِ مَعًا.",
            "en": "We will review the list of required documents together."
          }
        ]
      },
      {
        "title": "Depositing and withdrawing cash",
        "arabic": "إِيدَاعُ الْمَالِ وَسَحْبُهُ",
        "role": "Teller",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ إِيدَاعَ مِئَتَيْ دِينَارٍ فِي حِسَابِي.",
            "en": "I would like to deposit two hundred dinars into my account."
          },
          {
            "speaker": "other",
            "ar": "هَلْ هَذَا هُوَ رَقْمُ الْحِسَابِ؟",
            "en": "Is this the account number?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ. وَأُرِيدُ سَحْبَ خَمْسِينَ دِينَارًا مِنْ حِسَابِي الْآخَرِ.",
            "en": "Yes. And I want to withdraw fifty dinars from my other account."
          },
          {
            "speaker": "other",
            "ar": "سَأَتَحَقَّقُ مِنَ الْحِسَابَيْنِ وَمِنَ الرَّصِيدِ.",
            "en": "I will check both accounts and the balance."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي الْحُصُولُ عَلَى إِيصَالَيْنِ؟",
            "en": "Can I get two receipts?"
          },
          {
            "speaker": "other",
            "ar": "بِالطَّبْعِ، سَنُعْطِيكَ إِيصَالًا لِكُلِّ عَمَلِيَّةٍ.",
            "en": "Of course, we will give you a receipt for each transaction."
          }
        ]
      },
      {
        "title": "At the ATM",
        "arabic": "عِنْدَ الصَّرَّافِ الْآلِيِّ",
        "role": "Bank employee",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَيْنَ أَقْرَبُ صَرَّافٍ آلِيٍّ؟",
            "en": "Where is the nearest ATM?"
          },
          {
            "speaker": "other",
            "ar": "بِجَانِبِ مَدْخَلِ الْمَصْرِفِ.",
            "en": "Next to the bank entrance."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَقْبَلُ بِطَاقَةَ خَصْمٍ أَجْنَبِيَّةً؟",
            "en": "Does it accept a foreign debit card?"
          },
          {
            "speaker": "other",
            "ar": "تَحَقَّقْ مِنْ شِعَارَاتِ الْبِطَاقَاتِ عَلَى الْجِهَازِ.",
            "en": "Check the card logos on the machine."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هُنَاكَ رُسُومٌ لِلسَّحْبِ؟",
            "en": "Are there fees for withdrawing money?"
          },
          {
            "speaker": "other",
            "ar": "سَتَظْهَرُ الْمَعْلُومَاتُ عَنِ الْعَمَلِيَّةِ عَلَى الشَّاشَةِ.",
            "en": "The transaction information will appear on the screen."
          }
        ]
      },
      {
        "title": "Transferring money",
        "arabic": "تَحْوِيلُ الْأَمْوَالِ",
        "role": "Bank employee",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ تَحْوِيلَ مَبْلَغٍ مِنْ حِسَابِي إِلَى حِسَابٍ آخَرَ.",
            "en": "I want to transfer an amount from my account to another account."
          },
          {
            "speaker": "other",
            "ar": "هَلْ هُوَ تَحْوِيلٌ دَاخِلِيٌّ أَمْ دُوَلِيٌّ؟",
            "en": "Is it a domestic or international transfer?"
          },
          {
            "speaker": "learner",
            "ar": "دُوَلِيٌّ. مَا الْمَعْلُومَاتُ الْمَطْلُوبَةُ عَنِ الْمُسْتَفِيدِ؟",
            "en": "International. What information is required about the beneficiary?"
          },
          {
            "speaker": "other",
            "ar": "سَأُرَاجِعُ نَمُوذَجَ التَّحْوِيلِ مَعَكَ.",
            "en": "I will review the transfer form with you."
          },
          {
            "speaker": "learner",
            "ar": "كَمْ تَسْتَغْرِقُ الْعَمَلِيَّةُ وَمَا الرُّسُومُ؟",
            "en": "How long does the transaction take, and what are the fees?"
          },
          {
            "speaker": "other",
            "ar": "سَنَتَحَقَّقُ مِنْ تَفَاصِيلِ هَذَا التَّحْوِيلِ قَبْلَ إِرْسَالِهِ.",
            "en": "We will check the details of this transfer before sending it."
          }
        ]
      },
      {
        "title": "Card problems and statements",
        "arabic": "مُشْكِلَاتُ الْبِطَاقَةِ وَكَشْفُ الْحِسَابِ",
        "role": "Bank employee",
        "lines": [
          {
            "speaker": "learner",
            "ar": "لَا تَعْمَلُ بِطَاقَتِي الِائْتِمَانِيَّةُ.",
            "en": "My credit card is not working."
          },
          {
            "speaker": "other",
            "ar": "هَلْ ظَهَرَتْ رِسَالَةُ خَطَأٍ عِنْدَ الدَّفْعِ؟",
            "en": "Did an error message appear when you paid?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَأُرِيدُ التَّحَقُّقَ مِنْ عَمَلِيَّاتِ حِسَابِي.",
            "en": "Yes, and I would like to check my account transactions."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ كَشْفَ حِسَابٍ لِلشَّهْرِ الْمَاضِي؟",
            "en": "Would you like an account statement for last month?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَهَلْ يُمْكِنُنِي طَلَبُ بِطَاقَةٍ بَدِيلَةٍ إِذَا لَزِمَ ذَلِكَ؟",
            "en": "Yes, and can I request a replacement card if necessary?"
          },
          {
            "speaker": "other",
            "ar": "سَنُرَاجِعُ حَالَةَ الْبِطَاقَةِ مَعَكَ.",
            "en": "We will review the card's status with you."
          }
        ]
      },
      {
        "title": "Budget and personal finances",
        "arabic": "الْمِيزَانِيَّةُ وَالنَّفَقَاتُ الشَّخْصِيَّةُ",
        "role": "Bank employee",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أَفْهَمَ تَفَاصِيلَ الرُّسُومِ وَالْفَائِدَةِ فِي حِسَابِي.",
            "en": "I want to understand the details of my account's fees and interest."
          },
          {
            "speaker": "other",
            "ar": "هَذَا الْكَشْفُ يُبَيِّنُ الرُّسُومَ وَالْمَبَالِغَ الْمُودَعَةَ.",
            "en": "This statement shows the fees and the amounts deposited."
          },
          {
            "speaker": "learner",
            "ar": "أُعِدُّ مِيزَانِيَّتِي كُلَّ شَهْرٍ وَأُسَجِّلُ دَخْلِي وَنَفَقَاتِي.",
            "en": "I prepare my budget each month and record my income and expenses."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ لِقَاءً لِمُرَاجَعَةِ شُرُوطِ الْحِسَابِ؟",
            "en": "Would you like a meeting to review the account terms?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، أُرِيدُ أَنْ أَسْأَلَ عَنْ قَرْضٍ وَمُعَدَّلِ الْفَائِدَةِ.",
            "en": "Yes, I want to ask about a loan and the interest rate."
          },
          {
            "speaker": "other",
            "ar": "سَنُقَدِّمُ لَكَ الْمَعْلُومَاتِ الْمَكْتُوبَةَ لِتُرَاجِعَهَا.",
            "en": "We will give you the written information to review."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "يُوجَدُ فَرْعٌ لِلْمَصْرِفِ فِي وَسَطِ الْمَدِينَةِ.",
            "en": "There is a branch of the bank downtown."
          },
          {
            "speaker": "narrator",
            "ar": "أَتَعَامَلُ مَعَ مَصْرِفٍ مَحَلِّيٍّ.",
            "en": "I deal with a local bank."
          },
          {
            "speaker": "narrator",
            "ar": "يُودَعُ مُرَتَّبِي فِي حِسَابِي كُلَّ شَهْرٍ.",
            "en": "My salary is deposited into my account each month."
          },
          {
            "speaker": "narrator",
            "ar": "أَكْسِبُ دَخْلًا مِنْ عَمَلِي.",
            "en": "I earn income from my work."
          },
          {
            "speaker": "narrator",
            "ar": "أُسَجِّلُ تَكَالِيفَ السَّفَرِ فِي مِيزَانِيَّتِي.",
            "en": "I record travel costs in my budget."
          },
          {
            "speaker": "narrator",
            "ar": "أُقْرِضُ صَدِيقِي مَبْلَغًا صَغِيرًا، وَهُوَ يَقْتَرِضُهُ مِنِّي.",
            "en": "I lend my friend a small amount, and he borrows it from me."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "ak-c7-16",
        "ar": "مال",
        "en": "money",
        "tr": "māl",
        "source": "Al-Kitaab Part 1 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "mango-c20-12",
        "ar": "جَوَاز سَفَر",
        "en": "passport",
        "tr": "jawāz safar",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "ak2-c10-40",
        "ar": "مَبْلَغ",
        "en": "amount",
        "tr": "mablagh",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c1-23",
        "ar": "أُعِدُّ",
        "en": "I prepare, get something ready",
        "tr": "uʿiddu",
        "source": "Al-Kitaab Part 2 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-1",
        "ar": "قِرْش",
        "en": "1/10th of a riyal",
        "tr": "qirsh",
        "source": "Madina Book 1 · p. 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-2",
        "ar": "قُرُوش",
        "en": "1/10ths of riyal",
        "tr": "qurūsh",
        "source": "Madina Book 1 · p. 1",
        "kind": "core"
      },
      {
        "id": "ak2-c10-40-bp",
        "ar": "مَبَالِغ",
        "en": "amounts",
        "tr": "mabāligh",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c10-31",
        "ar": "بَنْك",
        "en": "bank",
        "tr": "bank",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-21",
        "ar": "مَصْرِف",
        "en": "bank",
        "tr": "maṣrif",
        "source": "Madina Book 2 · p. 2",
        "kind": "core"
      },
      {
        "id": "ak2-c10-22",
        "ar": "فَرْع",
        "en": "branch",
        "tr": "farʿ",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a1-cent",
        "ar": "سِنْت",
        "en": "cent",
        "tr": "sint",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-credit",
        "ar": "اِئْتِمَان",
        "en": "credit (finance)",
        "tr": "iʾtimān",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c7-7",
        "ar": "دُولار",
        "en": "dollar",
        "tr": "dūlār",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a1-euro",
        "ar": "يُورُو",
        "en": "euro",
        "tr": "yūrū",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c6-50",
        "ar": "مَالِيّ",
        "en": "Financial",
        "tr": "māliyy",
        "source": "Al-Kitaab Part 2 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c7-8",
        "ar": "لِيرَة",
        "en": "lira",
        "tr": "līra",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "madina-book2-202",
        "ar": "مَزِيد",
        "en": "more",
        "tr": "mazīd",
        "source": "Madina Book 2 · p. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-penny",
        "ar": "بِنْس",
        "en": "penny",
        "tr": "bins",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-per",
        "ar": "لِكُلّ",
        "en": "per",
        "tr": "likull",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c10-77",
        "ar": "نِسْبَة",
        "en": "percentage",
        "tr": "nisba",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-rate",
        "ar": "مُعَدَّل",
        "en": "rate",
        "tr": "muʿaddal",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c3-37",
        "ar": "أَسْتَعْمِلُ",
        "en": "I use",
        "tr": "astaʿmilu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 3",
        "kind": "core"
      },
      {
        "id": "madina-book2-68",
        "ar": "فَرْق",
        "en": "difference",
        "tr": "farq",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "remaining-a2-review-verb",
        "ar": "أُرَاجِعُ",
        "en": "I review",
        "tr": "urājiʿu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-372",
        "ar": "أَشْرَحُ",
        "en": "I explain",
        "tr": "ashraḥu",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "remaining-a1-card",
        "ar": "بِطَاقَة",
        "en": "card",
        "tr": "biṭāqa",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-code",
        "ar": "رَمْز",
        "en": "code",
        "tr": "ramz",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-60",
        "ar": "نُسْخَة",
        "en": "copy",
        "tr": "nuskha",
        "source": "Madina Book 2 · p. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a2-document",
        "ar": "وَثِيقَة",
        "en": "document",
        "tr": "wathīqa",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c6-43",
        "ar": "أَطْلُبُ مِنْ",
        "en": "I ask someone for",
        "tr": "aṭlubu min",
        "source": "Al-Kitaab Part 2 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "remaining-a1-check",
        "ar": "أَتَحَقَّقُ مِنْ",
        "en": "I check",
        "tr": "ataḥaqqaqu min",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c3-34",
        "ar": "أُرْسِلُ",
        "en": "I send",
        "tr": "ursilu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c9-9",
        "ar": "أَسْتَخْدِمُ",
        "en": "I use",
        "tr": "astakhdimu",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a2-record",
        "ar": "سِجِلّ",
        "en": "record (noun)",
        "tr": "sijill",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c10-6",
        "ar": "مُرَتَّب",
        "en": "salary",
        "tr": "murattab",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-179",
        "ar": "قَائِمَة",
        "en": "list",
        "tr": "qāʾima",
        "source": "Madina Book 2 · p. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a1-form-noun",
        "ar": "اِسْتِمَارَة",
        "en": "form (document)",
        "tr": "istimāra",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-sign-verb",
        "ar": "أُوَقِّعُ",
        "en": "I sign",
        "tr": "uwaqqiʿu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c2-45",
        "ar": "هُوِيَّة",
        "en": "Identity",
        "tr": "huwiyya",
        "source": "Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "ak-c8-7",
        "ar": "دُوَلِيّ",
        "en": "international",
        "tr": "duwalī",
        "source": "Al-Kitaab Part 1 · Ch. 8",
        "kind": "core"
      },
      {
        "id": "ak2-c10-23",
        "ar": "أُفَسِّرُ",
        "en": "I explain",
        "tr": "ufassiru",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c10-22-bp",
        "ar": "فُرُوع",
        "en": "branches",
        "tr": "furūʿ",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c10-81",
        "ar": "مِيزَانِيَّة",
        "en": "budget",
        "tr": "mīzāniyya",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c10-39",
        "ar": "مُؤَسَّسَة",
        "en": "establishment; institution",
        "tr": "muʾassasa",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c10-26-bp",
        "ar": "تَكَالِيف",
        "en": "expenses; costs",
        "tr": "takālīf",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c5-28",
        "ar": "التَّمْوِيل",
        "en": "finance",
        "tr": "at-tamwīl",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak2-c10-62",
        "ar": "أَتَعَامَلُ مَعَ",
        "en": "I deal with",
        "tr": "ataʿāmalu maʿa",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-earn",
        "ar": "أَكْسِبُ",
        "en": "I earn",
        "tr": "aksibu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c10-76",
        "ar": "أُمَوِّلُ",
        "en": "I finance; I fund",
        "tr": "umawwilu",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c2-11",
        "ar": "أَزْدَادُ",
        "en": "I increase",
        "tr": "azdādu",
        "source": "Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "ak2-c7-11",
        "ar": "أُسَجِّلُ",
        "en": "I record, register",
        "tr": "usajjilu",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a2-reduce",
        "ar": "أُقَلِّلُ / أُخَفِّضُ",
        "en": "I reduce",
        "tr": "uqallilu / ukhaffiḍu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c10-51",
        "ar": "دَخْل",
        "en": "income",
        "tr": "dakhl",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c10-64",
        "ar": "عَمَلِيَّة",
        "en": "process; operation",
        "tr": "ʿamaliyya",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c7-27",
        "ar": "قِيمَة",
        "en": "Value",
        "tr": "qīma",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak2-c10-18-bp",
        "ar": "شُرُوط",
        "en": "conditions",
        "tr": "shurūṭ",
        "source": "Shared Words · Al-Kitaab (Part 2) · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a1-model",
        "ar": "نَمُوذَج",
        "en": "model",
        "tr": "namūdhaj",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-benefit",
        "ar": "فَائِدَة",
        "en": "benefit",
        "tr": "fāʾida",
        "source": "Remaining A2",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-next10-banking-personal-finances-1",
        "ar": "حِسَاب مَصْرِفِيّ",
        "tr": "ḥisāb maṣrifiyy",
        "en": "bank account",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-2",
        "ar": "حِسَاب جَارٍ",
        "tr": "ḥisāb jārin",
        "en": "checking account",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-3",
        "ar": "حِسَاب تَوْفِير",
        "tr": "ḥisāb tawfīr",
        "en": "savings account",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-5",
        "ar": "وَثَائِق مَطْلُوبَة",
        "tr": "wathāʾiq maṭlūba",
        "en": "required documents",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-6",
        "ar": "إِيدَاع",
        "tr": "īdāʿ",
        "en": "deposit",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-7",
        "ar": "أُودِعُ",
        "tr": "ūdiʿu",
        "en": "I deposit",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-8",
        "ar": "سَحْب",
        "tr": "saḥb",
        "en": "withdrawal",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-9",
        "ar": "أَسْحَبُ",
        "tr": "asḥabu",
        "en": "I withdraw",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-10",
        "ar": "رَقْم الْحِسَاب",
        "tr": "raqm al-ḥisāb",
        "en": "account number",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-11",
        "ar": "رَصِيد",
        "tr": "raṣīd",
        "en": "balance",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-13",
        "ar": "صَرَّاف آلِيّ",
        "tr": "ṣarrāf āliyy",
        "en": "ATM",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-14",
        "ar": "بِطَاقَة خَصْم",
        "tr": "biṭāqat khaṣm",
        "en": "debit card",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "بِطَاقَة ائْتِمَان",
        "tr": "biṭāqat iʾtimān",
        "en": "Credit card",
        "source": "MoSA FAST supplementary",
        "id": "supp-credit-card",
        "kind": "supplemental"
      },
      {
        "ar": "رُسُوم",
        "tr": "rusūm",
        "en": "Fees",
        "source": "MoSA FAST supplementary",
        "id": "supp-exchange-10",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-17",
        "ar": "تَحْوِيل",
        "tr": "taḥwīl",
        "en": "transfer",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-18",
        "ar": "أُحَوِّلُ",
        "tr": "uḥawwilu",
        "en": "I transfer",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-19",
        "ar": "تَحْوِيل دُوَلِيّ",
        "tr": "taḥwīl duwaliyy",
        "en": "international transfer",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-20",
        "ar": "مُسْتَفِيد",
        "tr": "mustafīd",
        "en": "beneficiary",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-22",
        "ar": "رِسَالَة خَطَأ",
        "tr": "risālat khaṭaʾ",
        "en": "error message",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-23",
        "ar": "كَشْف حِسَاب",
        "tr": "kashf ḥisāb",
        "en": "account statement",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-24",
        "ar": "بِطَاقَة بَدِيلَة",
        "tr": "biṭāqa badīla",
        "en": "replacement card",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-25",
        "ar": "نَفَقَات",
        "tr": "nafaqāt",
        "en": "expenses",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-27",
        "ar": "مُعَدَّل الْفَائِدَة",
        "tr": "muʿaddal al-fāʾida",
        "en": "interest rate",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-28",
        "ar": "قَرْض",
        "tr": "qarḍ",
        "en": "loan",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-29",
        "ar": "أُقْرِضُ",
        "tr": "uqriḍu",
        "en": "I lend money",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-30",
        "ar": "أَقْتَرِضُ",
        "tr": "aqtariḍu",
        "en": "I borrow money",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-banking-personal-finances-31",
        "ar": "مُودَع",
        "tr": "mūdaʿ",
        "en": "deposited",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "نَقْدًا",
        "tr": "naqdan",
        "en": "In cash",
        "source": "MoSA FAST supplementary",
        "id": "supp-restaurants-cafes-67",
        "kind": "supplemental"
      },
      {
        "ar": "مُعَامَلَة",
        "tr": "muʿāmala",
        "en": "Transaction",
        "source": "MoSA FAST supplementary",
        "id": "supp-exchange-11",
        "kind": "supplemental"
      },
      {
        "ar": "إِيصَال",
        "tr": "īṣāl",
        "en": "Receipt",
        "source": "MoSA FAST supplementary",
        "id": "supp-exchange-18",
        "kind": "supplemental"
      },
      {
        "ar": "أَدْفَعُ",
        "tr": "adfaʿu",
        "en": "I pay",
        "source": "MoSA FAST supplementary",
        "id": "supp-taxi-rideshare-12",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "grocery-shopping",
    "title": "Grocery Shopping",
    "arabic": "التَّسَوُّقُ فِي مَتْجَرِ الْبِقَالَةِ",
    "other": "Shop assistant",
    "role": "Shop assistant",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Finding items in the supermarket",
        "arabic": "الْبَحْثُ عَنِ السِّلَعِ فِي الْمَتْجَرِ",
        "role": "Shop assistant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَيْنَ قِسْمُ الْفَوَاكِهِ وَالْخُضْرَاوَاتِ؟",
            "en": "Where is the fruit and vegetable section?"
          },
          {
            "speaker": "other",
            "ar": "فِي نِهَايَةِ الْمَمَرِّ الْأَوَّلِ.",
            "en": "At the end of the first aisle."
          },
          {
            "speaker": "learner",
            "ar": "وَأَيْنَ أَجِدُ الْأَرُزَّ وَالدَّقِيقَ؟",
            "en": "And where do I find the rice and flour?"
          },
          {
            "speaker": "other",
            "ar": "فِي الْمَمَرِّ الثَّانِي، عَلَى الرُّفُوفِ الْعُلْوِيَّةِ.",
            "en": "In the second aisle, on the upper shelves."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تُوجَدُ عَرَبَةُ تَسَوُّقٍ عِنْدَ الْمَدْخَلِ؟",
            "en": "Is there a shopping cart at the entrance?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَهُنَاكَ سَلَّاتٌ أَيْضًا.",
            "en": "Yes, and there are also baskets."
          }
        ]
      },
      {
        "title": "Buying fruits and vegetables",
        "arabic": "شِرَاءُ الْفَوَاكِهِ وَالْخُضْرَاوَاتِ",
        "role": "Produce seller",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ كِيلُوغْرَامًا مِنَ التُّفَّاحِ وَنِصْفَ كِيلُوغْرَامٍ مِنَ الْعِنَبِ.",
            "en": "I want a kilogram of apples and half a kilogram of grapes."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ الْمَوْزَ أَوِ الْبُرْتُقَالَ أَيْضًا؟",
            "en": "Would you also like bananas or oranges?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَأَرْبَعَ حَبَّاتٍ مِنَ التِّينِ.",
            "en": "Yes, and four figs."
          },
          {
            "speaker": "other",
            "ar": "وَهَلْ تَحْتَاجُ إِلَى خُضْرَاوَاتٍ؟",
            "en": "And do you need vegetables?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، طَمَاطِمَ وَخِيَارًا وَبَصَلًا وَجَزَرًا.",
            "en": "Yes, tomatoes, cucumbers, onions, and carrots."
          },
          {
            "speaker": "other",
            "ar": "سَأَزِنُهَا لَكَ.",
            "en": "I will weigh them for you."
          }
        ]
      },
      {
        "title": "Bread, dairy and eggs",
        "arabic": "الْخُبْزُ وَالْأَلْبَانُ وَالْبَيْضُ",
        "role": "Shop assistant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ عِنْدَكُمْ خُبْزٌ عَرَبِيٌّ طَازَجٌ؟",
            "en": "Do you have fresh Arabic bread?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، فِي قِسْمِ الْمَخْبَزِ.",
            "en": "Yes, in the bakery section."
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ زُبْدَةً وَحَلِيبًا وَجُبْنًا وَسِتَّ بَيْضَاتٍ.",
            "en": "I want butter, milk, cheese, and six eggs."
          },
          {
            "speaker": "other",
            "ar": "الْأَلْبَانُ وَالْبَيْضُ فِي الثَّلَّاجَاتِ.",
            "en": "Dairy products and eggs are in the refrigerators."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ عِنْدَكُمْ لَبَنٌ وَلَبْنَةٌ أَيْضًا؟",
            "en": "Do you also have yogurt and labneh?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، بِجَانِبِ الْجُبْنِ.",
            "en": "Yes, next to the cheese."
          }
        ]
      },
      {
        "title": "Pantry items and local ingredients",
        "arabic": "مُكَوِّنَاتُ الْمَطْبَخِ وَالْمُؤَنُ",
        "role": "Shop assistant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَبْحَثُ عَنْ زَيْتِ الزَّيْتُونِ وَالْحُمُّصِ وَالْعَدَسِ.",
            "en": "I am looking for olive oil, chickpeas and lentils."
          },
          {
            "speaker": "other",
            "ar": "هِيَ عَلَى الرَّفِّ الْمُقَابِلِ لِلتَّوَابِلِ.",
            "en": "They are on the shelf opposite the spices."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ عِنْدَكُمْ طَحِينَةٌ وَزَعْتَرٌ؟",
            "en": "Do you have tahini and za'atar?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ. هَلْ تُرِيدُ عُلْبَةً صَغِيرَةً أَمْ كَبِيرَةً؟",
            "en": "Yes. Do you want a small or large container?"
          },
          {
            "speaker": "learner",
            "ar": "الصَّغِيرَةَ، وَأُرِيدُ قَلِيلًا مِنَ الْفُلْفُلِ وَالْمِلْحِ.",
            "en": "The small one, and I want a little pepper and salt."
          },
          {
            "speaker": "other",
            "ar": "تَفَضَّلْ، هَذِهِ هِيَ الْمُكَوِّنَاتُ.",
            "en": "Here you are, these are the ingredients."
          }
        ]
      },
      {
        "title": "Meat, fish and dietary preferences",
        "arabic": "اللَّحْمُ وَالسَّمَكُ وَالتَّفْضِيلَاتُ الْغِذَائِيَّةُ",
        "role": "Shop assistant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَنَا لَا آكُلُ اللَّحْمَ. هَلْ عِنْدَكُمْ أَطْعِمَةٌ نَبَاتِيَّةٌ؟",
            "en": "I do not eat meat. Do you have vegetarian foods?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هُنَاكَ فَاصُولِيَا وَحُمُّصٌ وَمُكَسَّرَاتٌ.",
            "en": "Yes, there are beans, chickpeas and nuts."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُوجَدُ قِسْمٌ لِلسَّمَكِ وَالدَّجَاجِ لِعَائِلَتِي؟",
            "en": "Is there a section for fish and chicken for my family?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَقِسْمٌ لِلَحْمِ الْبَقَرِ أَيْضًا.",
            "en": "Yes, and also a beef section."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ أَسْتَطِيعُ قِرَاءَةَ قَائِمَةِ الْمُكَوِّنَاتِ؟",
            "en": "Can I read the ingredients list?"
          },
          {
            "speaker": "other",
            "ar": "بِالطَّبْعِ، هِيَ مَطْبُوعَةٌ عَلَى الْعُبْوَةِ.",
            "en": "Of course, it is printed on the package."
          }
        ]
      },
      {
        "title": "Prices, checkout and bags",
        "arabic": "الْأَسْعَارُ وَالدَّفْعُ وَالْأَكْيَاسُ",
        "role": "Cashier",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ هَذَا السِّعْرُ لِلْكِيلُوغْرَامِ أَمْ لِلْوَحْدَةِ؟",
            "en": "Is this price per kilogram or per unit?"
          },
          {
            "speaker": "other",
            "ar": "لِلْوَحْدَةِ، وَهُنَاكَ خَصْمٌ عَلَى هَذِهِ السِّلْعَةِ.",
            "en": "Per unit, and there is a discount on this item."
          },
          {
            "speaker": "learner",
            "ar": "كَمْ تَبْلُغُ تَكْلِفَةُ الْمُشْتَرَيَاتِ كُلِّهَا؟",
            "en": "How much do all the purchases cost?"
          },
          {
            "speaker": "other",
            "ar": "خَمْسَةٌ وَعِشْرُونَ دِينَارًا.",
            "en": "Twenty-five dinars."
          },
          {
            "speaker": "learner",
            "ar": "سَأَدْفَعُ بِالْبِطَاقَةِ. هَلْ يُمْكِنُنِي الْحُصُولُ عَلَى كِيسٍ وَإِيصَالٍ؟",
            "en": "I'll pay by card. May I have a bag and a receipt?"
          },
          {
            "speaker": "other",
            "ar": "بِالطَّبْعِ، تَفَضَّلْ.",
            "en": "Of course, here you are."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَشْتَرِي الْخُضْرَاوَاتِ مِنَ الْبَقَّالِ وَالْفَوَاكِهَ مِنَ الْفَاكِهَانِيِّ.",
            "en": "I buy vegetables from the grocer and fruit from the fruit seller."
          },
          {
            "speaker": "narrator",
            "ar": "أُعِدُّ حَلْوَى بِالدَّقِيقِ وَالْبَيْضِ وَالزُّبْدَةِ.",
            "en": "I prepare a dessert with flour, eggs, and butter."
          },
          {
            "speaker": "narrator",
            "ar": "أُحِبُّ مُرَبَّى التِّينِ وَالْجُبْنَةَ عَلَى الْخُبْزِ.",
            "en": "I like fig jam and cheese on bread."
          },
          {
            "speaker": "narrator",
            "ar": "هَذَا اللَّيْمُونُ حَامِضٌ، وَهَذِهِ الْمُكَسَّرَاتُ مُمَلَّحَةٌ.",
            "en": "This lemon is sour, and these nuts are salted."
          },
          {
            "speaker": "narrator",
            "ar": "أَحْتَاجُ إِلَى جَزَرَةٍ وَبَصَلَةٍ وَحَبَّتَيْ بَطَاطِسَ.",
            "en": "I need a carrot, an onion, and two potatoes."
          },
          {
            "speaker": "narrator",
            "ar": "أَسْأَلُ عَنْ وُجُودِ الْغُلُوتِينِ أَوِ الصُّويَا فِي الْمُنْتَجِ.",
            "en": "I ask about the presence of gluten or soy in the product."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "remaining-a1-ask",
        "ar": "أَسْأَلُ",
        "en": "I ask",
        "tr": "asʾalu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-367",
        "ar": "أَشْرَبُ",
        "en": "I drink",
        "tr": "ashrabu",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "mango-c17-21",
        "ar": "عَصِير",
        "en": "juice",
        "tr": "ʿaṣīr",
        "source": "Mango MSA · Ch. 17",
        "kind": "core"
      },
      {
        "id": "mango-c17-22",
        "ar": "حَلِيب",
        "en": "milk",
        "tr": "ḥalīb",
        "source": "Mango MSA · Ch. 17",
        "kind": "core"
      },
      {
        "id": "madina-book1-257",
        "ar": "سُكَّر",
        "en": "sugar",
        "tr": "sukkar",
        "source": "Madina Book 1 · p. 12",
        "kind": "core"
      },
      {
        "id": "mango-c9-15",
        "ar": "طَعام",
        "en": "food",
        "tr": "ṭaʿām",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "madina-book2-442",
        "ar": "أَذُوقُ",
        "en": "I taste",
        "tr": "adhūqu",
        "source": "Madina Book 2 · p. 22",
        "kind": "core"
      },
      {
        "id": "madina-book2-272",
        "ar": "أَرُزّ",
        "en": "rice",
        "tr": "aruzz",
        "source": "Madina Book 2 · p. 14",
        "kind": "core"
      },
      {
        "id": "mango-c18-6",
        "ar": "نَبَاتِيّ",
        "en": "vegetarian",
        "tr": "nabātiyy",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "mango-c17-8",
        "ar": "مَاء",
        "en": "water",
        "tr": "māʾ",
        "source": "Mango MSA · Ch. 17",
        "kind": "core"
      },
      {
        "id": "remaining-a1-piece",
        "ar": "قِطْعَة",
        "en": "piece",
        "tr": "qiṭʿa",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c10-74",
        "ar": "كَمِّيَّة",
        "en": "quantity",
        "tr": "kammiyya",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book1-11",
        "ar": "تُفَّاح",
        "en": "apple",
        "tr": "tuffāḥ",
        "source": "Madina Book 1 · p. 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-20",
        "ar": "مَوْز",
        "en": "banana",
        "tr": "mawz",
        "source": "Madina Book 2 · p. 1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-bean",
        "ar": "حَبَّة فَاصُولِيَا",
        "en": "bean",
        "tr": "ḥabba fāṣūliyā",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-beef",
        "ar": "لَحْم بَقَر",
        "en": "beef",
        "tr": "laḥm baqar",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-butter",
        "ar": "زُبْدَة",
        "en": "butter",
        "tr": "zubda",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-carrot",
        "ar": "جَزَرَة",
        "en": "carrot",
        "tr": "jazara",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-44",
        "ar": "جُبْنَة",
        "en": "cheese",
        "tr": "jubna",
        "source": "Madina Book 2 · p. 3",
        "kind": "core"
      },
      {
        "id": "mango-c18-26",
        "ar": "دَجَاج",
        "en": "chicken",
        "tr": "dajāj",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "remaining-a1-cream",
        "ar": "قِشْدَة",
        "en": "cream",
        "tr": "qishda",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c18-30",
        "ar": "بَيْضَة",
        "en": "egg",
        "tr": "bayḍa",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "remaining-a1-enough",
        "ar": "كَافٍ",
        "en": "enough",
        "tr": "kāfin",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-extra",
        "ar": "إِضَافِيّ",
        "en": "extra",
        "tr": "iḍāfī",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-84",
        "ar": "تِين",
        "en": "fig",
        "tr": "tīn",
        "source": "Madina Book 2 · p. 5",
        "kind": "core"
      },
      {
        "id": "c4-4",
        "ar": "سَمَك",
        "en": "fish",
        "tr": "samak",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "madina-book2-89",
        "ar": "دَقِيق",
        "en": "flour",
        "tr": "daqīq",
        "source": "Madina Book 2 · p. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a2-fresh",
        "ar": "طَازَج",
        "en": "fresh",
        "tr": "ṭāzaj",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-94",
        "ar": "ثَلَّاجَة",
        "en": "fridge",
        "tr": "thallāja",
        "source": "Madina Book 1 · p. 5",
        "kind": "core"
      },
      {
        "id": "madina-book1-98",
        "ar": "فَاكِهَة",
        "en": "fruit",
        "tr": "fākiha",
        "source": "Madina Book 1 · p. 5",
        "kind": "core"
      },
      {
        "id": "madina-book2-95",
        "ar": "فَاكِهَانِيّ",
        "en": "fruit seller",
        "tr": "fākihānī",
        "source": "Madina Book 2 · p. 5",
        "kind": "core"
      },
      {
        "id": "c4-2",
        "ar": "فَواكِه",
        "en": "fruits",
        "tr": "fawākih",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "mango-c18-29",
        "ar": "غُلُوتِين",
        "en": "gluten",
        "tr": "ghulūtīn",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "madina-book2-108",
        "ar": "عِنَب",
        "en": "grapes",
        "tr": "ʿinab",
        "source": "Madina Book 2 · p. 6",
        "kind": "core"
      },
      {
        "id": "madina-book2-109",
        "ar": "بَقَّال",
        "en": "grocer",
        "tr": "baqqāl",
        "source": "Madina Book 2 · p. 6",
        "kind": "core"
      },
      {
        "id": "mango-c9-18",
        "ar": "بِقالَة",
        "en": "grocery / grocery business",
        "tr": "biqāla",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c9-19",
        "ar": "مَتْجَر بِقالَة",
        "en": "grocery store",
        "tr": "matjar biqāla",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "ak-c9-28",
        "ar": "نِصْف",
        "en": "half",
        "tr": "niṣf",
        "source": "Al-Kitaab Part 1 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c9-2",
        "ar": "أَشْتَرِي",
        "en": "I buy",
        "tr": "ashtarī",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "ak2-c1-23",
        "ar": "أُعِدُّ",
        "en": "I prepare, get something ready",
        "tr": "uʿiddu",
        "source": "Al-Kitaab Part 2 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-jam",
        "ar": "مُرَبًّى",
        "en": "jam",
        "tr": "murabban",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-162",
        "ar": "كِيلُوغْرَام",
        "en": "kilogram",
        "tr": "kīlūghrām",
        "source": "Madina Book 2 · p. 8",
        "kind": "core"
      },
      {
        "id": "remaining-a2-lemon",
        "ar": "لَيْمُون",
        "en": "lemon",
        "tr": "laymūn",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c11-13",
        "ar": "سوق",
        "en": "market",
        "tr": "sūq",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "c4-5",
        "ar": "لَحْم",
        "en": "meat",
        "tr": "laḥm",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "madina-book1-169",
        "ar": "لَبَن",
        "en": "milk",
        "tr": "laban",
        "source": "Madina Book 1 · p. 8",
        "kind": "core"
      },
      {
        "id": "remaining-a2-nut",
        "ar": "حَبَّة مِنَ الْمُكَسَّرَات",
        "en": "nut (food)",
        "tr": "ḥabba mina l-mukassarāt",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-222",
        "ar": "زَيْت",
        "en": "oil",
        "tr": "zayt",
        "source": "Madina Book 2 · p. 11",
        "kind": "core"
      },
      {
        "id": "remaining-a1-onion",
        "ar": "بَصَلَة",
        "en": "onion",
        "tr": "baṣala",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-232",
        "ar": "بُرْتُقَال",
        "en": "orange",
        "tr": "burtuqāl",
        "source": "Madina Book 2 · p. 12",
        "kind": "core"
      },
      {
        "id": "mango-c18-21",
        "ar": "فُلْفُل",
        "en": "pepper",
        "tr": "fulful",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "remaining-a2-per-cent-noun",
        "ar": "فِي الْمِئَة",
        "en": "per cent; percent",
        "tr": "fī l-miʾa",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-potato",
        "ar": "بَطَاطِس",
        "en": "potato",
        "tr": "baṭāṭis",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c18-19",
        "ar": "مُمَلَّح",
        "en": "salted / salty",
        "tr": "mumallaḥ",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "madina-book1-236",
        "ar": "دُكَّان",
        "en": "shop",
        "tr": "dukkān",
        "source": "Madina Book 1 · p. 11",
        "kind": "core"
      },
      {
        "id": "ak2-c2-10",
        "ar": "مَحَلّ",
        "en": "Shop, store",
        "tr": "maḥall",
        "source": "Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "madina-book2-287",
        "ar": "دَكَاكِين",
        "en": "shops",
        "tr": "dakākīn",
        "source": "Madina Book 2 · p. 14",
        "kind": "core"
      },
      {
        "id": "mango-c18-27",
        "ar": "صُويَا",
        "en": "soy",
        "tr": "ṣūyā",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "mango-c9-3",
        "ar": "مَتْجَر",
        "en": "store",
        "tr": "matjar",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a1-supermarket",
        "ar": "مَتْجَر كَبِير لِلسِّلَعِ الْغِذَائِيَّة / سُوبَرْمَارْكِت",
        "en": "supermarket",
        "tr": "matjar kabīr li-s-silaʿ al-ghidhāʾiyya / sūbarmārkit",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c18-35",
        "ar": "مَذَاق",
        "en": "taste / flavor",
        "tr": "madhāq",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "remaining-a1-tomato",
        "ar": "طَمَاطِم",
        "en": "tomato",
        "tr": "ṭamāṭim",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-unit",
        "ar": "وَحْدَة",
        "en": "unit",
        "tr": "waḥda",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-110",
        "ar": "بَقْل",
        "en": "vegetables; greens",
        "tr": "baql",
        "source": "Madina Book 2 · p. 6",
        "kind": "core"
      },
      {
        "id": "mango-c7-16",
        "ar": "خَصْم",
        "en": "discount",
        "tr": "khaṣm",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "madina-book1-209",
        "ar": "ثَمَن",
        "en": "price",
        "tr": "thaman",
        "source": "Madina Book 1 · p. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c4-27",
        "ar": "مَحَلِّيّ",
        "en": "Local",
        "tr": "maḥalliyy",
        "source": "Al-Kitaab Part 2 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "mango-c18-36",
        "ar": "حَامِض",
        "en": "sour",
        "tr": "ḥāmiḍ",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "remaining-a2-weight",
        "ar": "وَزْن",
        "en": "weight",
        "tr": "wazn",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-14",
        "ar": "حَقِيبَة",
        "en": "bag, case",
        "tr": "ḥaqība",
        "source": "Madina Book 1 · p. 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-402",
        "ar": "أَبْحَثُ عَنْ",
        "en": "I look for",
        "tr": "abḥathu ʿan",
        "source": "Shared Words · Madina (Book 2)",
        "kind": "core"
      },
      {
        "id": "alif-baa-8",
        "ar": "خُبْز عربيّ",
        "en": "Arabic bread",
        "tr": "khubz ʿarabī",
        "source": "Alif Baa",
        "kind": "core"
      },
      {
        "id": "madina-book2-358",
        "ar": "أَطْبُخُ",
        "en": "I cook",
        "tr": "aṭbukhu",
        "source": "Madina Book 2 · p. 18",
        "kind": "core"
      },
      {
        "id": "mango-c18-20",
        "ar": "مِلْح",
        "en": "salt",
        "tr": "milḥ",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "madina-book1-258",
        "ar": "حُلْو",
        "en": "sweet",
        "tr": "ḥulw",
        "source": "Madina Book 1 · p. 12",
        "kind": "core"
      },
      {
        "id": "remaining-a1-prefer",
        "ar": "أُفَضِّلُ",
        "en": "I prefer",
        "tr": "ufaḍḍilu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c17-11",
        "ar": "خُبْز",
        "en": "bread",
        "tr": "khubz",
        "source": "Mango MSA · Ch. 17",
        "kind": "core"
      },
      {
        "id": "c4-27",
        "ar": "آكُلُ",
        "en": "I eat",
        "tr": "ākulu",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a1-card",
        "ar": "بِطَاقَة",
        "en": "card",
        "tr": "biṭāqa",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-455",
        "ar": "أَزِنُ",
        "en": "I weigh",
        "tr": "azinu",
        "source": "Madina Book 2 · p. 22",
        "kind": "core"
      },
      {
        "id": "mango-c18-24",
        "ar": "أَلْبَان",
        "en": "dairy / dairy products",
        "tr": "albān",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "madina-book2-174",
        "ar": "عَدَس",
        "en": "lentil",
        "tr": "ʿadas",
        "source": "Madina Book 2 · p. 9",
        "kind": "core"
      },
      {
        "id": "mango-c17-5",
        "ar": "عُلْبَة",
        "en": "a can",
        "tr": "ʿulba",
        "source": "Mango MSA · Ch. 17",
        "kind": "core"
      },
      {
        "id": "remaining-a1-product",
        "ar": "مُنْتَج",
        "en": "product",
        "tr": "muntaj",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-318",
        "ar": "حَلْوَى",
        "en": "sweets; confectionery",
        "tr": "ḥalwā",
        "source": "Madina Book 2 · p. 16",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-next10-grocery-shopping-1",
        "ar": "قِسْم الْفَوَاكِهِ وَالْخُضْرَاوَات",
        "tr": "qism al-fawākih wa-l-khuḍrāwāt",
        "en": "produce section",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-2",
        "ar": "خُضْرَاوَات",
        "tr": "khuḍrāwāt",
        "en": "vegetables",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-3",
        "ar": "مَمَرّ",
        "tr": "mamarr",
        "en": "aisle",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "رَفّ",
        "tr": "raff",
        "en": "Shelf",
        "id": "supp-pharmacy-76",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-5",
        "ar": "عَرَبَة تَسَوُّق",
        "tr": "ʿarabat tasawwuq",
        "en": "shopping cart",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-6",
        "ar": "سَلَّة",
        "tr": "salla",
        "en": "basket",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "بَنَادُورَة",
        "tr": "banādūra",
        "en": "Tomatoes (regional)",
        "id": "supp-numbers-measurements-103",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-9",
        "ar": "مَخْبَز",
        "tr": "makhbaz",
        "en": "bakery",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "لَبْنَة",
        "tr": "labna",
        "en": "Labneh",
        "source": "MoSA FAST supplementary",
        "id": "supp-restaurants-cafes-18",
        "kind": "supplemental"
      },
      {
        "ar": "زَيْت زَيْتُون",
        "tr": "zayt zaytūn",
        "en": "Olive oil",
        "source": "MoSA FAST supplementary",
        "id": "supp-restaurants-cafes-24",
        "kind": "supplemental"
      },
      {
        "ar": "حُمُّص",
        "tr": "ḥummuṣ",
        "en": "Hummus; chickpeas",
        "source": "MoSA FAST supplementary",
        "id": "supp-restaurants-cafes-29",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-16",
        "ar": "تَوَابِل",
        "tr": "tawābil",
        "en": "spices",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-17",
        "ar": "طَحِينَة",
        "tr": "ṭaḥīna",
        "en": "tahini",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "زَعْتَر",
        "tr": "zaʿtar",
        "en": "Za'atar; thyme",
        "source": "MoSA FAST supplementary",
        "id": "supp-restaurants-cafes-21",
        "kind": "supplemental"
      },
      {
        "ar": "مُكَوِّن",
        "tr": "mukawwin",
        "en": "Ingredient",
        "id": "supp-pharmacy-35",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "مُكَوِّنَات",
        "tr": "mukawwināt",
        "en": "Ingredients",
        "source": "MoSA FAST supplementary",
        "id": "supp-restaurants-cafes-60",
        "kind": "supplemental"
      },
      {
        "ar": "مُكَسَّرَات",
        "tr": "mukassarāt",
        "en": "Nuts",
        "source": "MoSA FAST supplementary",
        "id": "supp-restaurants-cafes-61",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-23",
        "ar": "سِلْعَة",
        "tr": "silʿa",
        "en": "item; commodity",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "عُبْوَة",
        "tr": "ʿubwa",
        "en": "Package; container",
        "id": "supp-pharmacy-33",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "مُشْتَرَيَات",
        "tr": "mushtarayāt",
        "en": "Purchases",
        "id": "supp-pharmacy-78",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-technology-21",
        "ar": "تَكْلِفَة",
        "tr": "taklifa",
        "en": "cost",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "كِيس",
        "tr": "kīs",
        "en": "Bag; sack",
        "source": "MoSA FAST supplementary",
        "id": "supp-hotel-17",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-32",
        "ar": "قَائِمَة الْمُكَوِّنَات",
        "tr": "qāʾimat al-mukawwināt",
        "en": "ingredient list",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-33",
        "ar": "مُنْتَج نَبَاتِيّ",
        "tr": "muntaj nabātiyy",
        "en": "plant-based product",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-34",
        "ar": "تَارِيخ الصَّلَاحِيَّة",
        "tr": "tārīkh aṣ-ṣalāḥiyya",
        "en": "expiration date",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-35",
        "ar": "مُجَمَّد",
        "tr": "mujammad",
        "en": "frozen",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-next10-grocery-shopping-36",
        "ar": "مَوَادّ غِذَائِيَّة",
        "tr": "mawādd ghidhāʾiyya",
        "en": "foodstuffs",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "ar": "خِيَار",
        "tr": "khiyār",
        "en": "Cucumber",
        "source": "MoSA FAST supplementary",
        "id": "supp-restaurants-cafes-34",
        "kind": "supplemental"
      },
      {
        "ar": "إِيصَال",
        "tr": "īṣāl",
        "en": "Receipt",
        "source": "MoSA FAST supplementary",
        "id": "supp-exchange-18",
        "kind": "supplemental"
      },
      {
        "ar": "أَدْفَعُ",
        "tr": "adfaʿu",
        "en": "I pay",
        "source": "MoSA FAST supplementary",
        "id": "supp-taxi-rideshare-12",
        "kind": "supplemental"
      }
    ]
  }
]);

// Chapters 22–31: practical conversations and supplemental sentence exercises.
window.MOSA_LESSONS.push(...[
  {
    "id": "clothing-shopping",
    "title": "Clothing Shopping",
    "arabic": "التَّسَوُّقُ لِشِرَاءِ الْمَلَابِسِ",
    "other": "Shop assistant",
    "role": "Shop assistant",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Finding clothes",
        "arabic": "الْبَحْثُ عَنِ الْمَلَابِسِ",
        "role": "Shop assistant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَبْحَثُ عَنْ قَمِيصٍ وَسِرْوَالٍ لِلْعَمَلِ.",
            "en": "I'm looking for a shirt and trousers for work."
          },
          {
            "speaker": "other",
            "ar": "هَذَا قِسْمُ الْمَلَابِسِ الرِّجَالِيَّةِ.",
            "en": "This is the men's clothing section."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ عِنْدَكُمْ بَدْلَاتٌ أَيْضًا؟",
            "en": "Do you have suits as well?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَعِنْدَنَا سُتَرٌ وَمَعَاطِفُ.",
            "en": "Yes, and we have jackets and coats."
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أَرَى قَمِيصًا قَصِيرَ الْأَكْمَامِ.",
            "en": "I'd like to see a short-sleeved shirt."
          },
          {
            "speaker": "other",
            "ar": "تَفَضَّلْ، هَذِهِ هِيَ الْقُمْصَانُ.",
            "en": "Here you are; these are the shirts."
          }
        ]
      },
      {
        "title": "Colors and styles",
        "arabic": "الْأَلْوَانُ وَالْأَسَالِيبُ",
        "role": "Shop assistant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ عِنْدَكُمْ هَذَا الْقَمِيصُ بِاللَّوْنِ الْأَزْرَقِ؟",
            "en": "Do you have this shirt in blue?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، عِنْدَنَا أَزْرَقُ فَاتِحٌ وَأَزْرَقُ غَامِقٌ.",
            "en": "Yes, we have light blue and dark blue."
          },
          {
            "speaker": "learner",
            "ar": "أُفَضِّلُ اللَّوْنَ الْغَامِقَ.",
            "en": "I prefer the dark color."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ قَمِيصًا مُلَوَّنًا أَمْ أَبْيَضَ؟",
            "en": "Do you want a colored shirt or a white one?"
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ قَمِيصًا أَزْرَقَ وَسِرْوَالًا أَسْوَدَ.",
            "en": "I want a blue shirt and black trousers."
          },
          {
            "speaker": "other",
            "ar": "هَذَا اللَّوْنُ يُنَاسِبُكَ جِدًّا.",
            "en": "This color suits you very well."
          }
        ]
      },
      {
        "title": "Sizes and trying on",
        "arabic": "الْمَقَاسَاتُ وَتَجْرِبَةُ الْمَلَابِسِ",
        "role": "Shop assistant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَا مَقَاسُ هَذِهِ السُّتْرَةِ؟",
            "en": "What size is this jacket?"
          },
          {
            "speaker": "other",
            "ar": "هَذَا مَقَاسٌ مُتَوَسِّطٌ.",
            "en": "This is a medium size."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي أَنْ أُجَرِّبَهَا؟",
            "en": "May I try it on?"
          },
          {
            "speaker": "other",
            "ar": "بِالطَّبْعِ، غُرْفَةُ الْقِيَاسِ هُنَاكَ.",
            "en": "Of course; the fitting room is over there."
          },
          {
            "speaker": "learner",
            "ar": "هِيَ ضَيِّقَةٌ قَلِيلًا. هَلْ عِنْدَكَ مَقَاسٌ أَكْبَرُ؟",
            "en": "It's a little tight. Do you have a larger size?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، جَرِّبْ هَذِهِ السُّتْرَةَ.",
            "en": "Yes, try this jacket."
          }
        ]
      },
      {
        "title": "Fabric and quality",
        "arabic": "الْقُمَاشُ وَالنَّوْعِيَّةُ",
        "role": "Shop assistant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مِمَّ صُنِعَ هَذَا الثَّوْبُ؟",
            "en": "What is this garment made of?"
          },
          {
            "speaker": "other",
            "ar": "صُنِعَ مِنَ الْقُطْنِ.",
            "en": "It's made of cotton."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ عِنْدَكُمْ قُمَاشٌ مِنَ الْحَرِيرِ؟",
            "en": "Do you have silk fabric?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَلَكِنَّ الْحَرِيرَ أَغْلَى مِنَ الْقُطْنِ.",
            "en": "Yes, but silk is more expensive than cotton."
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ قُمَاشًا خَفِيفًا لِلصَّيْفِ.",
            "en": "I want lightweight fabric for summer."
          },
          {
            "speaker": "other",
            "ar": "هَذَا خَفِيفٌ وَنَوْعِيَّتُهُ جَيِّدَةٌ.",
            "en": "This is light and of good quality."
          }
        ]
      },
      {
        "title": "Shoes and accessories",
        "arabic": "الْأَحْذِيَةُ وَالْإِكْسِسْوَارَاتُ",
        "role": "Shop assistant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَحْتَاجُ إِلَى حِذَاءٍ وَحِزَامٍ.",
            "en": "I need a pair of shoes and a belt."
          },
          {
            "speaker": "other",
            "ar": "مَا مَقَاسُ حِذَائِكَ؟",
            "en": "What is your shoe size?"
          },
          {
            "speaker": "learner",
            "ar": "مَقَاسِي اثْنَانِ وَأَرْبَعُونَ.",
            "en": "My size is forty-two."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُفَضِّلُ الْحِذَاءَ الْأَسْوَدَ أَمِ الْبُنِّيَّ؟",
            "en": "Do you prefer the black shoe or the brown one?"
          },
          {
            "speaker": "learner",
            "ar": "الْأَسْوَدَ. وَأُرِيدُ زَوْجًا مِنَ الْجَوَارِبِ.",
            "en": "The black one. And I want a pair of socks."
          },
          {
            "speaker": "other",
            "ar": "عِنْدَنَا جَوَارِبُ وَقُبَّعَاتٌ وَقُفَّازَاتٌ هُنَا.",
            "en": "We have socks, hats and gloves here."
          }
        ]
      },
      {
        "title": "Payment and exchanges",
        "arabic": "الدَّفْعُ وَالِاسْتِبْدَالُ",
        "role": "Shop assistant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "كَمْ ثَمَنُ هَذِهِ الْبَدْلَةِ؟",
            "en": "How much is this suit?"
          },
          {
            "speaker": "other",
            "ar": "ثَمَنُهَا مِئَةُ دِينَارٍ، وَعَلَيْهَا خَصْمٌ.",
            "en": "It costs one hundred dinars, and it is discounted."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ أَسْتَطِيعُ إِرْجَاعَهَا إِذَا لَمْ تُنَاسِبْنِي؟",
            "en": "Can I return it if it doesn't fit me?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، مَعَ الْإِيصَالِ، خِلَالَ أُسْبُوعٍ.",
            "en": "Yes, with the receipt, within a week."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي اسْتِبْدَالُهَا بِمَقَاسٍ آخَرَ؟",
            "en": "Can I exchange it for another size?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، إِذَا كَانَ الْمَقَاسُ الْآخَرُ مُتَوَفِّرًا.",
            "en": "Yes, if the other size is available."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَرْتَدِي مَلَابِسِي قَبْلَ أَنْ أَذْهَبَ إِلَى الْعَمَلِ.",
            "en": "I get dressed before I go to work."
          },
          {
            "speaker": "narrator",
            "ar": "تَلْبَسُ خَطِيبَتِي فُسْتَانًا جَمِيلًا.",
            "en": "My fiancée wears a beautiful dress."
          },
          {
            "speaker": "narrator",
            "ar": "أَشْتَرِي تَنُّورَةً وَوِشَاحًا هَدِيَّةً.",
            "en": "I buy a skirt and a scarf as a gift."
          },
          {
            "speaker": "narrator",
            "ar": "أَلْبَسُ مِعْطَفًا وَقُفَّازَاتٍ فِي الشِّتَاءِ.",
            "en": "I wear a coat and gloves in winter."
          },
          {
            "speaker": "narrator",
            "ar": "زِرُّ الْقَمِيصِ مَكْسُورٌ.",
            "en": "The shirt button is broken."
          },
          {
            "speaker": "narrator",
            "ar": "بِنْطَالُ الْجِينْزِ أَطْوَلُ مِمَّا أُرِيدُ.",
            "en": "The jeans are longer than I want."
          },
          {
            "speaker": "narrator",
            "ar": "أَحْتَاجُ إِلَى لِبَاسِ سِبَاحَةٍ وَصَنَادِلَ.",
            "en": "I need swimwear and sandals."
          },
          {
            "speaker": "narrator",
            "ar": "هَذَا الْقُمَاشُ نَاعِمٌ وَهَذَا خَشِنٌ.",
            "en": "This fabric is soft and that one is rough."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "mango-c8-1",
        "ar": "أَلْبَسُ",
        "en": "I wear",
        "tr": "albasu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-wear-alt",
        "ar": "أَرْتَدِي",
        "en": "I wear",
        "tr": "artadī",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-4",
        "ar": "فُسْتان",
        "en": "dress",
        "tr": "fustān",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-7",
        "ar": "مَلابِس",
        "en": "clothes",
        "tr": "malābis",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-12",
        "ar": "سُتْرَة",
        "en": "jacket",
        "tr": "sutra",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-13",
        "ar": "سِرْوال",
        "en": "pants",
        "tr": "sirwāl",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-14",
        "ar": "جَوارِب",
        "en": "socks",
        "tr": "jawārib",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-15",
        "ar": "أَحْذِيَة",
        "en": "shoes",
        "tr": "aḥdhiya",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-16",
        "ar": "وِشاح",
        "en": "scarf",
        "tr": "wishāḥ",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-17",
        "ar": "مِعْطَف",
        "en": "coat",
        "tr": "miʿṭaf",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-18",
        "ar": "قُفّازات",
        "en": "gloves",
        "tr": "quffāzāt",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-19",
        "ar": "قُبَّعَة",
        "en": "hat",
        "tr": "qubbaʿa",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-20",
        "ar": "بَدْلَة",
        "en": "suit",
        "tr": "badla",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-21",
        "ar": "تَنُّورَة",
        "en": "skirt",
        "tr": "tannūra",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-23",
        "ar": "حِزام",
        "en": "belt",
        "tr": "ḥizām",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-swimwear-libas",
        "ar": "لِباس سِباحَة",
        "en": "swimwear",
        "tr": "libās sibāḥa",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-clothing-libas",
        "ar": "لِباس",
        "en": "clothing / attire",
        "tr": "libās",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-28",
        "ar": "أَرْتَدِي مَلابِسِي",
        "en": "I get dressed",
        "tr": "artadī malābisī",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c8-10",
        "ar": "صَنادِل",
        "en": "sandals",
        "tr": "ṣanādil",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "madina-book1-234",
        "ar": "قَمِيص",
        "en": "shirt",
        "tr": "qamīṣ",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-235",
        "ar": "قُمْصَان",
        "en": "shirts",
        "tr": "qumṣān",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-38",
        "ar": "زِرّ",
        "en": "button",
        "tr": "zirr",
        "source": "Madina Book 2 · p. 2",
        "kind": "core"
      },
      {
        "id": "madina-book2-48",
        "ar": "قُمَاش",
        "en": "cloth",
        "tr": "qumāsh",
        "source": "Madina Book 2 · p. 3",
        "kind": "core"
      },
      {
        "id": "madina-book2-50",
        "ar": "ثَوْب",
        "en": "garment; clothes",
        "tr": "thawb",
        "source": "Madina Book 2 · p. 3",
        "kind": "core"
      },
      {
        "id": "madina-book2-53",
        "ar": "مُلَوَّن",
        "en": "colored",
        "tr": "mulawwan",
        "source": "Madina Book 2 · p. 3",
        "kind": "core"
      },
      {
        "id": "madina-book2-286",
        "ar": "حِذَاء",
        "en": "shoe",
        "tr": "ḥidhāʾ",
        "source": "Madina Book 2 · p. 14",
        "kind": "core"
      },
      {
        "id": "madina-book2-292",
        "ar": "كُمّ",
        "en": "sleeve",
        "tr": "kumm",
        "source": "Madina Book 2 · p. 15",
        "kind": "core"
      },
      {
        "id": "ak2-c3-3",
        "ar": "حَرِير",
        "en": "Silk",
        "tr": "ḥarīr",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c3-23",
        "ar": "غَامِق",
        "en": "Dark (in color)",
        "tr": "ghāmiq",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c3-24",
        "ar": "فَاتِح",
        "en": "Light (in color)",
        "tr": "fātiḥ",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a1-jeans",
        "ar": "بِنْطَال جِينْز",
        "en": "jeans",
        "tr": "binṭāl jīnz",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-t-shirt",
        "ar": "قَمِيص قَصِير الْأَكْمَام",
        "en": "T-shirt",
        "tr": "qamīṣ qaṣīr al-akmām",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-size",
        "ar": "حَجْم / مَقَاس",
        "en": "size",
        "tr": "ḥajm / maqās",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-fit",
        "ar": "لَائِق بَدَنِيًّا / يُنَاسِبُ",
        "en": "fit (physically) / it fits",
        "tr": "lāʾiq badaniyyan / yunāsibu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-50",
        "ar": "لَوْن",
        "en": "colour",
        "tr": "lawn",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-51",
        "ar": "أَلْوَان",
        "en": "colours",
        "tr": "alwān",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-22",
        "ar": "أَسْوَد",
        "en": "black",
        "tr": "aswad",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-23",
        "ar": "أَزْرَق",
        "en": "blue",
        "tr": "azraq",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-291",
        "ar": "أَبْيَض",
        "en": "white",
        "tr": "abyaḍ",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "ak2-c3-41",
        "ar": "بُنِّيّ",
        "en": "Brown",
        "tr": "bunniyy",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "madina-book1-153",
        "ar": "خَفِيف",
        "en": "light",
        "tr": "khafīf",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-208",
        "ar": "ضَيِّق",
        "en": "narrow",
        "tr": "ḍayyiq",
        "source": "Madina Book 2 · p. 11",
        "kind": "core"
      },
      {
        "id": "ak-c11-21",
        "ar": "غالٍ",
        "en": "expensive",
        "tr": "ghālin",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c7-16",
        "ar": "خَصْم",
        "en": "discount",
        "tr": "khaṣm",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "mango-c7-18",
        "ar": "رَخِيص",
        "en": "cheap",
        "tr": "rakhīṣ",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "mango-c9-2",
        "ar": "أَشْتَرِي",
        "en": "I buy",
        "tr": "ashtarī",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c8-6",
        "ar": "أُبَدِّلُ",
        "en": "I change",
        "tr": "ubaddilu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "remaining-a1-prefer",
        "ar": "أُفَضِّلُ",
        "en": "I prefer",
        "tr": "ufaḍḍilu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c8-3",
        "ar": "أُرِيدُ",
        "en": "I want",
        "tr": "urīdu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c6-13",
        "ar": "يُمْكِنُنِي",
        "en": "I can",
        "tr": "yumkinunī",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c19-1",
        "ar": "أَحْتَاجُ",
        "en": "I need",
        "tr": "aḥtāju",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "mango-c8-5",
        "ar": "أَسْتَطِيعُ",
        "en": "I can",
        "tr": "astaṭīʿu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "ak-c5-22",
        "ar": "قَليلًا",
        "en": "a little",
        "tr": "qalīlan",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-14",
        "ar": "الصَّيْف",
        "en": "summer",
        "tr": "al-ṣayf",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-16",
        "ar": "الشِّتاء",
        "en": "winter",
        "tr": "al-shitāʾ",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c14-17",
        "ar": "هَدِيَّة",
        "en": "gift",
        "tr": "hadiyya",
        "source": "Mango MSA · Ch. 14",
        "kind": "core"
      },
      {
        "id": "madina-book1-17",
        "ar": "جَمِيل",
        "en": "beautiful",
        "tr": "jamīl",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "ak2-c10-80",
        "ar": "نَوْعِيَّة",
        "en": "quality",
        "tr": "nawʿiyya",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "c1-37",
        "ar": "عَمَل",
        "en": "working; work",
        "tr": "ʿamal",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c5-19",
        "ar": "أَفْضَل",
        "en": "better",
        "tr": "afḍal",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c10-2",
        "ar": "إِذا",
        "en": "if; when",
        "tr": "idhā",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c20-16",
        "ar": "مَكْسُور",
        "en": "broken",
        "tr": "maksūr",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "madina-book1-114",
        "ar": "ثَقِيل",
        "en": "heavy",
        "tr": "thaqīl",
        "source": "Madina Book 1",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-ch22-31-clothing-shopping-1",
        "ar": "مَلَابِس رِجَالِيَّة",
        "tr": "malābis rijāliyya",
        "en": "men's clothes",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-clothing-shopping-2",
        "ar": "غُرْفَة الْقِيَاس",
        "tr": "ghurfat al-qiyās",
        "en": "fitting room",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-clothing-shopping-3",
        "ar": "قُطْن",
        "tr": "quṭn",
        "en": "cotton",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-clothing-shopping-4",
        "ar": "اسْتِبْدَال",
        "tr": "istibdāl",
        "en": "exchange or replacement",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-clothing-shopping-5",
        "ar": "إِرْجَاع",
        "tr": "irjāʿ",
        "en": "returning an item",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-clothing-shopping-6",
        "ar": "مَقَاس مُتَوَسِّط",
        "tr": "maqās mutawassiṭ",
        "en": "medium size",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-clothing-shopping-7",
        "ar": "أَحْذِيَة وَإِكْسِسْوَارَات",
        "tr": "aḥdhiya wa-iksiswārāt",
        "en": "shoes and accessories",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-clothing-shopping-8",
        "ar": "أُجَرِّبُ",
        "tr": "ujarribu",
        "en": "I try on; I try",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-clothing-shopping-9",
        "ar": "أَدْفَعُ",
        "tr": "adfaʿu",
        "en": "I pay",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-clothing-shopping-10",
        "ar": "إِيصَال",
        "tr": "īṣāl",
        "en": "receipt",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-clothing-shopping-11",
        "ar": "صُنِعَ مِنْ",
        "tr": "ṣuniʿa min",
        "en": "it was made of",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-clothing-shopping-12",
        "ar": "مُتَوَفِّر",
        "tr": "mutawaffir",
        "en": "available",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "souvenir-shopping",
    "title": "Souvenir Shopping",
    "arabic": "شِرَاءُ التَّذْكَارَاتِ",
    "other": "Shopkeeper",
    "role": "Shopkeeper",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "At the local market",
        "arabic": "فِي السُّوقِ الْمَحَلِّيِّ",
        "role": "Shopkeeper",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَبْحَثُ عَنْ هَدِيَّةٍ لِعَائِلَتِي.",
            "en": "I'm looking for a gift for my family."
          },
          {
            "speaker": "other",
            "ar": "أَهْلًا وَسَهْلًا! عِنْدَنَا تَذْكَارَاتٌ كَثِيرَةٌ.",
            "en": "Welcome! We have many souvenirs."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هَذِهِ الْأَشْيَاءُ مِنْ هَذَا الْبَلَدِ؟",
            "en": "Are these things from this country?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هَذِهِ مُنْتَجَاتٌ مَحَلِّيَّةٌ.",
            "en": "Yes, these are local products."
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ شَيْئًا تَقْلِيدِيًّا.",
            "en": "I'd like something traditional."
          },
          {
            "speaker": "other",
            "ar": "تَفَضَّلْ، اُنْظُرْ إِلَى هَذَا الصُّنْدُوقِ الْخَشَبِيِّ.",
            "en": "Here, have a look at this wooden box."
          }
        ]
      },
      {
        "title": "Handicrafts and materials",
        "arabic": "الْحِرَفُ الْيَدَوِيَّةُ وَالْمَوَادُّ",
        "role": "Shopkeeper",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ صُنِعَ هَذَا الصَّحْنُ يَدَوِيًّا؟",
            "en": "Was this plate handmade?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، صَنَعَهُ حِرَفِيٌّ مَحَلِّيٌّ.",
            "en": "Yes, a local artisan made it."
          },
          {
            "speaker": "learner",
            "ar": "مِنْ أَيِّ مَادَّةٍ صُنِعَ؟",
            "en": "What material is it made of?"
          },
          {
            "speaker": "other",
            "ar": "هُوَ مِنَ الْفَخَّارِ، وَهَذَا مِنْ خَشَبِ الزَّيْتُونِ.",
            "en": "It's pottery, and this is olive wood."
          },
          {
            "speaker": "learner",
            "ar": "نَقْشُهُ جَمِيلٌ جِدًّا.",
            "en": "Its pattern is very beautiful."
          },
          {
            "speaker": "other",
            "ar": "هَذَا النَّقْشُ جُزْءٌ مِنْ تُرَاثِنَا.",
            "en": "This pattern is part of our heritage."
          }
        ]
      },
      {
        "title": "Jewelry and gifts",
        "arabic": "الْمُجَوْهَرَاتُ وَالْهَدَايَا",
        "role": "Shopkeeper",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ هَدِيَّةً لِخَطِيبَتِي.",
            "en": "I want a gift for my fiancée."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تَبْحَثُ عَنْ خَاتَمٍ أَمْ قِلَادَةٍ؟",
            "en": "Are you looking for a ring or a necklace?"
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هَذَا الْخَاتَمُ مِنَ الذَّهَبِ؟",
            "en": "Is this ring made of gold?"
          },
          {
            "speaker": "other",
            "ar": "لَا، هُوَ مِنَ الْفِضَّةِ.",
            "en": "No, it's made of silver."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تَبِيعُ مُجَوْهَرَاتٍ مِنَ الذَّهَبِ أَيْضًا؟",
            "en": "Do you sell gold jewelry as well?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هِيَ فِي هَذَا الصُّنْدُوقِ.",
            "en": "Yes, it's in this box."
          }
        ]
      },
      {
        "title": "Negotiating a price",
        "arabic": "التَّفَاوُضُ عَلَى السِّعْرِ",
        "role": "Shopkeeper",
        "lines": [
          {
            "speaker": "learner",
            "ar": "بِكَمْ هَذِهِ اللَّوْحَةُ الْفَنِّيَّةُ؟",
            "en": "How much is this painting?"
          },
          {
            "speaker": "other",
            "ar": "ثَلَاثُونَ دِينَارًا.",
            "en": "Thirty dinars."
          },
          {
            "speaker": "learner",
            "ar": "هَذَا غَالٍ قَلِيلًا. هَلْ يُمْكِنُكَ تَخْفِيضُ السِّعْرِ؟",
            "en": "That's a little expensive. Can you lower the price?"
          },
          {
            "speaker": "other",
            "ar": "يُمْكِنُنِي أَنْ أَبِيعَهَا بِخَمْسَةٍ وَعِشْرِينَ دِينَارًا.",
            "en": "I can sell it for twenty-five dinars."
          },
          {
            "speaker": "learner",
            "ar": "وَإِذَا اشْتَرَيْتُ لَوْحَتَيْنِ، هَلْ تُعْطِينِي خَصْمًا؟",
            "en": "And if I buy two paintings, will you give me a discount?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، يُمْكِنُنِي تَقْدِيمُ سِعْرٍ أَفْضَلَ.",
            "en": "Yes, I can offer a better price."
          }
        ]
      },
      {
        "title": "Choosing and comparing",
        "arabic": "الِاخْتِيَارُ وَالْمُقَارَنَةُ",
        "role": "Shopkeeper",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَيُّهُمَا أَفْضَلُ، هَذَا أَمْ ذَلِكَ؟",
            "en": "Which is better, this one or that one?"
          },
          {
            "speaker": "other",
            "ar": "هَذَا أَصْغَرُ، وَلَكِنَّ نَوْعِيَّتَهُ أَفْضَلُ.",
            "en": "This one is smaller, but its quality is better."
          },
          {
            "speaker": "learner",
            "ar": "أُحِبُّ شَكْلَ هَذَا الْكُوبِ.",
            "en": "I like the shape of this cup."
          },
          {
            "speaker": "other",
            "ar": "هُوَ مُزَيَّنٌ بِنُقُوشٍ تَقْلِيدِيَّةٍ.",
            "en": "It's decorated with traditional patterns."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ عِنْدَكَ مَجْمُوعَةٌ مِنْ سِتَّةِ أَكْوَابٍ؟",
            "en": "Do you have a set of six cups?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هَذِهِ الْمَجْمُوعَةُ كَامِلَةٌ.",
            "en": "Yes, this set is complete."
          }
        ]
      },
      {
        "title": "Wrapping purchases",
        "arabic": "تَغْلِيفُ الْمُشْتَرَيَاتِ",
        "role": "Shopkeeper",
        "lines": [
          {
            "speaker": "learner",
            "ar": "سَآخُذُ هَذَا. هَلْ يُمْكِنُكَ تَغْلِيفُهُ؟",
            "en": "I'll take this. Can you wrap it?"
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ تَغْلِيفَهُ كَهَدِيَّةٍ؟",
            "en": "Do you want it gift-wrapped?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، مِنْ فَضْلِكَ، وَهُوَ قَابِلٌ لِلْكَسْرِ.",
            "en": "Yes, please; and it's fragile."
          },
          {
            "speaker": "other",
            "ar": "سَأَضَعُهُ فِي صُنْدُوقٍ وَأَسْتَخْدِمُ الْوَرَقَ.",
            "en": "I'll put it in a box and use paper."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي حَمْلُهُ فِي حَقِيبَةِ السَّفَرِ؟",
            "en": "Can I carry it in my suitcase?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَلَكِنِ احْمِلْهُ بِحَذَرٍ.",
            "en": "Yes, but carry it carefully."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَشْتَرِي هَدَايَا مِنَ السُّوقِ لِأَصْدِقَائِي.",
            "en": "I buy gifts from the market for my friends."
          },
          {
            "speaker": "narrator",
            "ar": "يَبِيعُ هَذَا الدُّكَّانُ مَجْمُوعَةً مِنَ الْمُجَوْهَرَاتِ.",
            "en": "This shop sells a collection of jewelry."
          },
          {
            "speaker": "narrator",
            "ar": "أُفَضِّلُ الْأَشْيَاءَ الْمَصْنُوعَةَ مِنَ الْخَشَبِ.",
            "en": "I prefer things made of wood."
          },
          {
            "speaker": "narrator",
            "ar": "تَرْتَدِي أُخْتِي خَاتَمًا مِنَ الْفِضَّةِ.",
            "en": "My sister wears a silver ring."
          },
          {
            "speaker": "narrator",
            "ar": "هَذِهِ لَوْحَةٌ فَنِّيَّةٌ مِنْ فَنَّانٍ مَحَلِّيٍّ.",
            "en": "This is a painting by a local artist."
          },
          {
            "speaker": "narrator",
            "ar": "لَا أُرِيدُ أَنْ أَدْفَعَ أَكْثَرَ مِنْ ثَلَاثِينَ دِينَارًا.",
            "en": "I do not want to pay more than thirty dinars."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "madina-book2-428",
        "ar": "أَبِيعُ",
        "en": "I sell",
        "tr": "abīʿu",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-ring1",
        "ar": "خَاتَم",
        "en": "ring (jewellery)",
        "tr": "khātam",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-painting",
        "ar": "لَوْحَة فَنِّيَّة",
        "en": "painting",
        "tr": "lawḥa fanniyya",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c3-8",
        "ar": "ذَهَب",
        "en": "Gold",
        "tr": "dhahab",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a2-jewellery",
        "ar": "مُجَوْهَرَات",
        "en": "jewellery",
        "tr": "mujawharāt",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c3-26",
        "ar": "فِضَّة",
        "en": "Silver",
        "tr": "fiḍḍa",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "mango-c14-17",
        "ar": "هَدِيَّة",
        "en": "gift",
        "tr": "hadiyya",
        "source": "Mango MSA · Ch. 14",
        "kind": "core"
      },
      {
        "id": "ak2-c7-35",
        "ar": "تُرَاث",
        "en": "Heritage",
        "tr": "turāth",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak2-c10-80",
        "ar": "نَوْعِيَّة",
        "en": "quality",
        "tr": "nawʿiyya",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-traditional",
        "ar": "تَقْلِيدِيّ",
        "en": "traditional",
        "tr": "taqlīdī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-wooden",
        "ar": "خَشَبِيّ",
        "en": "wooden",
        "tr": "khashabī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-box",
        "ar": "صُنْدُوق",
        "en": "box",
        "tr": "ṣundūq",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c4-27",
        "ar": "مَحَلِّيّ",
        "en": "Local",
        "tr": "maḥalliyy",
        "source": "Al-Kitaab Part 2 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a2-wood",
        "ar": "خَشَب",
        "en": "wood",
        "tr": "khashab",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c17-7",
        "ar": "كُوب",
        "en": "glass / cup",
        "tr": "kūb",
        "source": "Mango MSA · Ch. 17",
        "kind": "core"
      },
      {
        "id": "ak2-c2-10",
        "ar": "مَحَلّ",
        "en": "Shop, store",
        "tr": "maḥall",
        "source": "Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "mango-c7-12",
        "ar": "السِّعْر",
        "en": "the price",
        "tr": "as-siʿr",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "mango-c9-2",
        "ar": "أَشْتَرِي",
        "en": "I buy",
        "tr": "ashtarī",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "ak-c11-13",
        "ar": "سوق",
        "en": "market",
        "tr": "sūq",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "madina-book1-236",
        "ar": "دُكَّان",
        "en": "shop",
        "tr": "dukkān",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "mango-c5-19",
        "ar": "أَفْضَل",
        "en": "better",
        "tr": "afḍal",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a1-group",
        "ar": "مَجْمُوعَة",
        "en": "group",
        "tr": "majmūʿa",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-artist",
        "ar": "فَنَّان",
        "en": "artist",
        "tr": "fannān",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book1-17",
        "ar": "جَمِيل",
        "en": "beautiful",
        "tr": "jamīl",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-58",
        "ar": "كَامِل",
        "en": "complete",
        "tr": "kāmil",
        "source": "Madina Book 2 · p. 3",
        "kind": "core"
      },
      {
        "id": "c2-13",
        "ar": "بَلَد",
        "en": "country",
        "tr": "balad",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "ak-c11-21",
        "ar": "غالٍ",
        "en": "expensive",
        "tr": "ghālin",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "c3-19",
        "ar": "عَائِلَة",
        "en": "extended family",
        "tr": "ʿāʾila",
        "source": "Al-Kitaab Part 1 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "mango-c2-29",
        "ar": "خَطِيب",
        "en": "fiancé",
        "tr": "khaṭīb",
        "source": "Mango MSA · Ch. 2",
        "kind": "core"
      },
      {
        "id": "mango-c7-3",
        "ar": "بِكَمْ",
        "en": "how much",
        "tr": "bi-kam",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak2-c7-33",
        "ar": "أَنْظُرُ",
        "en": "I look",
        "tr": "anẓuru",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "mango-c3-26",
        "ar": "أُحِبُّ",
        "en": "I love",
        "tr": "uḥibbu",
        "source": "Mango MSA · Ch. 3",
        "kind": "core"
      },
      {
        "id": "mango-c8-wear-alt",
        "ar": "أَرْتَدِي",
        "en": "I wear",
        "tr": "artadī",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c2-2",
        "ar": "أُخْت",
        "en": "sister",
        "tr": "ukht",
        "source": "Mango MSA · Ch. 2",
        "kind": "core"
      },
      {
        "id": "mango-c7-16",
        "ar": "خَصْم",
        "en": "discount",
        "tr": "khaṣm",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a2-pack",
        "ar": "أَحْزِمُ",
        "en": "I pack (luggage)",
        "tr": "aḥzimu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-material",
        "ar": "مَادَّة",
        "en": "material",
        "tr": "mādda",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-209",
        "ar": "ثَمَن",
        "en": "price",
        "tr": "thaman",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-carry",
        "ar": "أَحْمِلُ",
        "en": "I carry",
        "tr": "aḥmilu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-carefully",
        "ar": "بِحَذَر",
        "en": "carefully",
        "tr": "biḥadhar",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-prefer",
        "ar": "أُفَضِّلُ",
        "en": "I prefer",
        "tr": "ufaḍḍilu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c8-3",
        "ar": "أُرِيدُ",
        "en": "I want",
        "tr": "urīdu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c6-13",
        "ar": "يُمْكِنُنِي",
        "en": "I can",
        "tr": "yumkinunī",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c4-39",
        "ar": "بِالطَّبْع",
        "en": "of course",
        "tr": "bi-ṭ-ṭabʿ",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "ak-c10-2",
        "ar": "إِذا",
        "en": "if; when",
        "tr": "idhā",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak-c5-22",
        "ar": "قَليلًا",
        "en": "a little",
        "tr": "qalīlan",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "c4-12",
        "ar": "صَديق",
        "en": "friend",
        "tr": "ṣadīq",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a2-less",
        "ar": "أَقَلّ",
        "en": "less",
        "tr": "aqall",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-195",
        "ar": "وَرَق",
        "en": "paper",
        "tr": "waraq",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-349",
        "ar": "أَكْسِرُ",
        "en": "I break",
        "tr": "aksiru",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-ch22-31-souvenir-shopping-1",
        "ar": "تَذْكَار",
        "tr": "tadhkār",
        "en": "souvenir",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-2",
        "ar": "حِرْفَة يَدَوِيَّة",
        "tr": "ḥirfa yadawiyya",
        "en": "handicraft",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-3",
        "ar": "حِرَفِيّ",
        "tr": "ḥirafiyy",
        "en": "artisan",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-4",
        "ar": "مَصْنُوع يَدَوِيًّا",
        "tr": "maṣnūʿ yadawiyyan",
        "en": "handmade",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-5",
        "ar": "فَخَّار",
        "tr": "fakhkhār",
        "en": "pottery",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-6",
        "ar": "نَقْش",
        "tr": "naqsh",
        "en": "engraving; pattern",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-7",
        "ar": "قِلَادَة",
        "tr": "qilāda",
        "en": "necklace",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-8",
        "ar": "تَغْلِيف",
        "tr": "taghlīf",
        "en": "wrapping",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-9",
        "ar": "قَابِل لِلْكَسْر",
        "tr": "qābil lil-kasr",
        "en": "fragile",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-10",
        "ar": "تَخْفِيض السِّعْر",
        "tr": "takhfīḍ as-siʿr",
        "en": "price reduction",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-11",
        "ar": "مُنْتَج مَحَلِّيّ",
        "tr": "muntaj maḥalliyy",
        "en": "local product",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-12",
        "ar": "مُزَيَّن",
        "tr": "muzayyan",
        "en": "decorated",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-13",
        "ar": "أُغَلِّفُ",
        "tr": "ughallifu",
        "en": "I wrap",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-14",
        "ar": "تُرَاث مَحَلِّيّ",
        "tr": "turāth maḥalliyy",
        "en": "local heritage",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-15",
        "ar": "مَجْمُوعَة كَامِلَة",
        "tr": "majmūʿa kāmila",
        "en": "complete set",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-16",
        "ar": "أَدْفَعُ",
        "tr": "adfaʿu",
        "en": "I pay",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-souvenir-shopping-17",
        "ar": "تَفَاوُض",
        "tr": "tafāwuḍ",
        "en": "negotiation",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "tourism-travel",
    "title": "Tourism & Travel",
    "arabic": "السِّيَاحَةُ وَالسَّفَرُ",
    "other": "Tour guide",
    "role": "Tour guide",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "At the tourist information office",
        "arabic": "فِي مَكْتَبِ الْمَعْلُومَاتِ السِّيَاحِيَّةِ",
        "role": "Tour guide",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَذِهِ أَوَّلُ زِيَارَةٍ لِي إِلَى الْمَدِينَةِ.",
            "en": "This is my first visit to the city."
          },
          {
            "speaker": "other",
            "ar": "أَهْلًا بِكَ! مَا الْأَمَاكِنُ الَّتِي تُرِيدُ زِيَارَتَهَا؟",
            "en": "Welcome! What places do you want to visit?"
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أَزُورَ الْأَمَاكِنَ التَّارِيخِيَّةَ.",
            "en": "I want to visit historical places."
          },
          {
            "speaker": "other",
            "ar": "أَنْصَحُكَ بِزِيَارَةِ الْقَلْعَةِ وَالْمَتْحَفِ.",
            "en": "I recommend visiting the castle and museum."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ عِنْدَكَ خَرِيطَةٌ لِلْمَدِينَةِ؟",
            "en": "Do you have a map of the city?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هَذَا دَلِيلٌ لِلسُّيَّاحِ أَيْضًا.",
            "en": "Yes, this is also a guide for tourists."
          }
        ]
      },
      {
        "title": "Planning an itinerary",
        "arabic": "تَخْطِيطُ الرِّحْلَةِ",
        "role": "Tour guide",
        "lines": [
          {
            "speaker": "learner",
            "ar": "سَأَقْضِي ثَلَاثَةَ أَيَّامٍ هُنَا.",
            "en": "I'll spend three days here."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُفَضِّلُ الْبَقَاءَ فِي الْمَدِينَةِ أَمِ السَّفَرَ إِلَى الرِّيفِ؟",
            "en": "Do you prefer to stay in the city or travel to the countryside?"
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ يَوْمًا فِي الرِّيفِ وَيَوْمَيْنِ هُنَا.",
            "en": "I want one day in the countryside and two days here."
          },
          {
            "speaker": "other",
            "ar": "يُمْكِنُكَ الذَّهَابُ إِلَى الْقَرْيَةِ بِالْحَافِلَةِ.",
            "en": "You can go to the village by bus."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تُوجَدُ رِحْلَةٌ فِي الصَّبَاحِ؟",
            "en": "Is there a trip in the morning?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَتَعُودُ الْحَافِلَةُ فِي الْمَسَاءِ.",
            "en": "Yes, and the bus returns in the evening."
          }
        ]
      },
      {
        "title": "Booking a guided tour",
        "arabic": "حَجْزُ جَوْلَةٍ سِيَاحِيَّةٍ",
        "role": "Tour guide",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أَحْجِزَ جَوْلَةً مَعَ دَلِيلٍ.",
            "en": "I want to book a tour with a guide."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ جَوْلَةً خَاصَّةً أَمْ مَعَ مَجْمُوعَةٍ؟",
            "en": "Do you want a private tour or one with a group?"
          },
          {
            "speaker": "learner",
            "ar": "مَعَ مَجْمُوعَةٍ. كَمْ تَسْتَغْرِقُ الْجَوْلَةُ؟",
            "en": "With a group. How long does the tour take?"
          },
          {
            "speaker": "other",
            "ar": "تَسْتَغْرِقُ سَاعَتَيْنِ.",
            "en": "It takes two hours."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَتَحَدَّثُ الدَّلِيلُ بِالْإِنْجِلِيزِيَّةِ وَالْعَرَبِيَّةِ؟",
            "en": "Does the guide speak English and Arabic?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَيُمْكِنُكَ أَنْ تَسْأَلَهُ بِأَيِّ اللُّغَتَيْنِ.",
            "en": "Yes, and you can ask him in either language."
          }
        ]
      },
      {
        "title": "Admission and opening hours",
        "arabic": "الدُّخُولُ وَسَاعَاتُ الْعَمَلِ",
        "role": "Tour guide",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَتَى يَفْتَحُ الْمَتْحَفُ؟",
            "en": "When does the museum open?"
          },
          {
            "speaker": "other",
            "ar": "يَفْتَحُ فِي السَّاعَةِ التَّاسِعَةِ صَبَاحًا.",
            "en": "It opens at nine in the morning."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هُوَ مَفْتُوحٌ يَوْمَ الْجُمُعَةِ؟",
            "en": "Is it open on Friday?"
          },
          {
            "speaker": "other",
            "ar": "لَا، هُوَ مُغْلَقٌ يَوْمَ الْجُمُعَةِ.",
            "en": "No, it's closed on Friday."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَشْمَلُ سِعْرُ التَّذْكِرَةِ دُخُولَ الْقَصْرِ؟",
            "en": "Does the ticket price include entry to the palace?"
          },
          {
            "speaker": "other",
            "ar": "لَا، لِلْقَصْرِ تَذْكِرَةٌ مُنْفَصِلَةٌ.",
            "en": "No, the palace has a separate ticket."
          }
        ]
      },
      {
        "title": "Historical and religious sites",
        "arabic": "الْمَوَاقِعُ التَّارِيخِيَّةُ وَالدِّينِيَّةُ",
        "role": "Tour guide",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَتَى بُنِيَتْ هَذِهِ الْقَلْعَةُ؟",
            "en": "When was this castle built?"
          },
          {
            "speaker": "other",
            "ar": "بُنِيَتْ مُنْذُ قُرُونٍ.",
            "en": "It was built centuries ago."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي زِيَارَةُ الْكَنِيسَةِ الْقَدِيمَةِ؟",
            "en": "Can I visit the old church?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَهُنَاكَ جَامِعٌ تَارِيخِيٌّ قَرِيبٌ مِنْهَا.",
            "en": "Yes, and there is a historical mosque near it."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي أَنْ أَلْتَقِطَ صُورَةً فِي الدَّاخِلِ؟",
            "en": "Can I take a photo inside?"
          },
          {
            "speaker": "other",
            "ar": "اِسْأَلْ عَنِ الْقَوَاعِدِ عِنْدَ الْمَدْخَلِ.",
            "en": "Ask about the rules at the entrance."
          }
        ]
      },
      {
        "title": "Photography and recommendations",
        "arabic": "التَّصْوِيرُ وَالنَّصَائِحُ",
        "role": "Tour guide",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَيْنَ يُمْكِنُنِي أَنْ أَلْتَقِطَ صُوَرًا جَمِيلَةً؟",
            "en": "Where can I take beautiful photos?"
          },
          {
            "speaker": "other",
            "ar": "مِنْ أَعْلَى التَّلِّ يُمْكِنُكَ رُؤْيَةُ الْمَدِينَةِ كُلِّهَا.",
            "en": "From the top of the hill, you can see the whole city."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هُنَاكَ طَرِيقٌ سَهْلٌ إِلَى هُنَاكَ؟",
            "en": "Is there an easy way to get there?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، اُمْشِ مِنْ هُنَا حَتَّى نِهَايَةِ الشَّارِعِ.",
            "en": "Yes, walk from here to the end of the street."
          },
          {
            "speaker": "learner",
            "ar": "شُكْرًا! أُرِيدُ أَيْضًا أَنْ أَتَعَرَّفَ عَلَى ثَقَافَةِ الْبَلَدِ.",
            "en": "Thank you! I also want to get to know the country's culture."
          },
          {
            "speaker": "other",
            "ar": "زُرِ السُّوقَ الْقَدِيمَ وَتَحَدَّثْ مَعَ السُّكَّانِ.",
            "en": "Visit the old market and talk with the residents."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أُسَافِرُ فِي عُطْلَةِ الصَّيْفِ.",
            "en": "I travel during summer vacation."
          },
          {
            "speaker": "narrator",
            "ar": "يَحْمِلُ السَّائِحُ كَامِيرَا وَخَرِيطَةً.",
            "en": "The tourist carries a camera and a map."
          },
          {
            "speaker": "narrator",
            "ar": "يَزُورُ الزَّائِرُ الْمَتْحَفَ فِي الصَّبَاحِ.",
            "en": "The visitor visits the museum in the morning."
          },
          {
            "speaker": "narrator",
            "ar": "أَلْتَقِطُ صُورَةً فُوتُوغْرَافِيَّةً لِلْقَصْرِ.",
            "en": "I take a photograph of the palace."
          },
          {
            "speaker": "narrator",
            "ar": "أَسْتَمْتِعُ بِالسَّفَرِ وَالتَّعَرُّفِ عَلَى ثَقَافَاتٍ جَدِيدَةٍ.",
            "en": "I enjoy traveling and getting to know new cultures."
          },
          {
            "speaker": "narrator",
            "ar": "يَشْتَرِكُ عَشَرَةُ أَشْخَاصٍ فِي الْجَوْلَةِ.",
            "en": "Ten people take part in the tour."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "ak-c11-9",
        "ar": "جَوْلَة",
        "en": "tour",
        "tr": "jawla",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "remaining-a2-guide",
        "ar": "دَلِيل",
        "en": "guide (noun)",
        "tr": "dalīl",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-palace",
        "ar": "قَصْر",
        "en": "palace",
        "tr": "qaṣr",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-photograph",
        "ar": "أَلْتَقِطُ صُورَةً",
        "en": "I photograph",
        "tr": "altaqiṭu ṣūratan",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-castle",
        "ar": "قَلْعَة",
        "en": "castle",
        "tr": "qalʿa",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-group",
        "ar": "مَجْمُوعَة",
        "en": "group",
        "tr": "majmūʿa",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "c4-17",
        "ar": "السَّفَر",
        "en": "travel / traveling",
        "tr": "al-safar",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a1-photo",
        "ar": "صُورَة فُوتُوغْرَافِيَّة",
        "en": "photo; photograph",
        "tr": "ṣūra fūtūghrāfiyya",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-315",
        "ar": "عُطْلَةُ الصَّيْفِ",
        "en": "summer holidays",
        "tr": "ʿuṭlatu ṣ-ṣayfi",
        "source": "Madina Book 2 · p. 16",
        "kind": "core"
      },
      {
        "id": "ak2-c1-26",
        "ar": "كَنِيسَة",
        "en": "Church",
        "tr": "kanīsa",
        "source": "Al-Kitaab Part 2 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c9-9",
        "ar": "مُغْلَق",
        "en": "closed",
        "tr": "mughlaq",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "ak-c10-4",
        "ar": "جامِع",
        "en": "mosque",
        "tr": "jāmiʿ",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak-c12-10",
        "ar": "عُطْلَة",
        "en": "official holiday",
        "tr": "ʿuṭla",
        "source": "Al-Kitaab Part 1 · Ch. 12",
        "kind": "core"
      },
      {
        "id": "remaining-a1-tourist",
        "ar": "سَائِح",
        "en": "tourist",
        "tr": "sāʾiḥ",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-visitor",
        "ar": "زَائِر",
        "en": "visitor",
        "tr": "zāʾir",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-206",
        "ar": "مَتْحَف",
        "en": "museum",
        "tr": "matḥaf",
        "source": "Madina Book 2 · p. 10",
        "kind": "core"
      },
      {
        "id": "ak-c12-6",
        "ar": "أَزورُ",
        "en": "I visit",
        "tr": "azūru",
        "source": "Al-Kitaab Part 1 · Ch. 12",
        "kind": "core"
      },
      {
        "id": "mango-c10-16",
        "ar": "خَرِيطَة",
        "en": "map",
        "tr": "kharīṭa",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-331",
        "ar": "تَذْكِرَة",
        "en": "ticket",
        "tr": "tadhkira",
        "source": "Madina Book 2 · p. 16",
        "kind": "core"
      },
      {
        "id": "remaining-a1-camera",
        "ar": "كَامِيرَا",
        "en": "camera",
        "tr": "kāmīrā",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "c4-18",
        "ar": "أُسافِرُ",
        "en": "I travel",
        "tr": "usāfiru",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "mango-c13-19",
        "ar": "رِحْلَة",
        "en": "trip",
        "tr": "riḥla",
        "source": "Mango MSA · Ch. 13",
        "kind": "core"
      },
      {
        "id": "ak-c11-12",
        "ar": "السِّياحَة",
        "en": "tourism",
        "tr": "al-siyāḥa",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "ak-c12-4",
        "ar": "إِجازَة",
        "en": "vacation from work",
        "tr": "ijāza",
        "source": "Al-Kitaab Part 1 · Ch. 12",
        "kind": "core"
      },
      {
        "id": "mango-c4-34",
        "ar": "مَدِينَة",
        "en": "city",
        "tr": "madīna",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "c3-25",
        "ar": "صُورَة",
        "en": "picture",
        "tr": "ṣūra",
        "source": "Al-Kitaab Part 1 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak-c11-16",
        "ar": "أَتَعَرَّفُ عَلى",
        "en": "I get to know; meet",
        "tr": "ataʿarrafu ʿalā",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c4-36",
        "ar": "الرِّيف",
        "en": "countryside",
        "tr": "ar-rīf",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "c1-5",
        "ar": "الثَّقَافَة",
        "en": "culture",
        "tr": "al-thaqāfa",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-189",
        "ar": "قَدِيم",
        "en": "old",
        "tr": "qadīm",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "ak-c6-28",
        "ar": "مَتى؟",
        "en": "when?",
        "tr": "matā?",
        "source": "Al-Kitaab Part 1 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "ak-c6-14",
        "ar": "يَوْم",
        "en": "day",
        "tr": "yawm",
        "source": "Al-Kitaab Part 1 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "madina-book2-405",
        "ar": "أَفْتَحُ",
        "en": "I open",
        "tr": "aftaḥu",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      },
      {
        "id": "madina-book1-17",
        "ar": "جَمِيل",
        "en": "beautiful",
        "tr": "jamīl",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "ak2-c7-22",
        "ar": "قَرْن",
        "en": "Century",
        "tr": "qarn",
        "source": "Shared Words · Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "c2-13",
        "ar": "بَلَد",
        "en": "country",
        "tr": "balad",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "madina-book1-71",
        "ar": "سَهْل",
        "en": "easy",
        "tr": "sahl",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-ending",
        "ar": "نِهَايَة",
        "en": "ending",
        "tr": "nihāya",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c4-18",
        "ar": "الْإِنْجِلِيزِيَّة",
        "en": "English",
        "tr": "al-injilīziyya",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a2-hill",
        "ar": "تَلّ",
        "en": "hill",
        "tr": "tall",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "c3-1",
        "ar": "التَّارِيخ",
        "en": "history",
        "tr": "al-tārīkh",
        "source": "Al-Kitaab Part 1 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "mango-c12-8",
        "ar": "أَسْتَمْتِعُ",
        "en": "I enjoy",
        "tr": "astamtiʿu",
        "source": "Mango MSA · Ch. 12",
        "kind": "core"
      },
      {
        "id": "mango-c6-5",
        "ar": "جَدِيد",
        "en": "new",
        "tr": "jadīd",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c4-35",
        "ar": "قَرْيَة",
        "en": "village",
        "tr": "qarya",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a1-prefer",
        "ar": "أُفَضِّلُ",
        "en": "I prefer",
        "tr": "ufaḍḍilu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c7-56",
        "ar": "مَعْلُومَات",
        "en": "Information",
        "tr": "maʿlūmāt",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a1-check",
        "ar": "أَتَحَقَّقُ مِنْ",
        "en": "I check",
        "tr": "ataḥaqqaqu min",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak-c5-14",
        "ar": "الصَّيْف",
        "en": "summer",
        "tr": "al-ṣayf",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c10-2",
        "ar": "إِذا",
        "en": "if; when",
        "tr": "idhā",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c7-12",
        "ar": "السِّعْر",
        "en": "the price",
        "tr": "as-siʿr",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a2-schedule",
        "ar": "جَدْوَل زَمَنِيّ",
        "en": "schedule",
        "tr": "jadwal zamanī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-ask",
        "ar": "أَسْأَلُ",
        "en": "I ask",
        "tr": "asʾalu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c4-10",
        "ar": "أَتَحَدَّثُ",
        "en": "I speak",
        "tr": "ataḥaddathu",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "madina-book2-411",
        "ar": "أَسْمَحُ",
        "en": "I permit",
        "tr": "asmaḥu",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      },
      {
        "id": "mango-c10-13",
        "ar": "أَمْشِي",
        "en": "I walk",
        "tr": "amshī",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-452",
        "ar": "أَسِيرُ",
        "en": "I walk; I travel",
        "tr": "asīru",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-top",
        "ar": "أَعْلَى / قِمَّة",
        "en": "top",
        "tr": "aʿlā / qimma",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c8-3",
        "ar": "أُرِيدُ",
        "en": "I want",
        "tr": "urīdu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c6-13",
        "ar": "يُمْكِنُنِي",
        "en": "I can",
        "tr": "yumkinunī",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "ak-c10-23",
        "ar": "أَسْتَمْتِعُ بِـ",
        "en": "I enjoy",
        "tr": "astamtiʿu bi-",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c9-5",
        "ar": "مَفْتُوح",
        "en": "open",
        "tr": "maftūḥ",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "ak2-c10-12",
        "ar": "أُخَطِّطُ",
        "en": "I plan",
        "tr": "ukhaṭṭiṭu",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-335",
        "ar": "أَصِلُ",
        "en": "I arrive",
        "tr": "aṣilu",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      },
      {
        "id": "madina-book2-350",
        "ar": "أَبْنِي",
        "en": "I build",
        "tr": "abnī",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-ch22-31-tourism-travel-1",
        "ar": "مَكْتَب الْمَعْلُومَات السِّيَاحِيَّة",
        "tr": "maktab al-maʿlūmāt as-siyāḥiyya",
        "en": "tourist information office",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-2",
        "ar": "جَوْلَة سِيَاحِيَّة",
        "tr": "jawla siyāḥiyya",
        "en": "sightseeing tour",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-3",
        "ar": "دَلِيل سِيَاحِيّ",
        "tr": "dalīl siyāḥiyy",
        "en": "tour guide",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-4",
        "ar": "مَوْقِع تَارِيخِيّ",
        "tr": "mawqiʿ tārīkhiyy",
        "en": "historical site",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-5",
        "ar": "سَاعَات الْعَمَل",
        "tr": "sāʿāt al-ʿamal",
        "en": "opening hours",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-6",
        "ar": "تَذْكِرَة مُنْفَصِلَة",
        "tr": "tadhkira munfaṣila",
        "en": "separate ticket",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-7",
        "ar": "تَرْتِيب الرِّحْلَة",
        "tr": "tartīb ar-riḥla",
        "en": "trip arrangements",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-8",
        "ar": "أَحْجِزُ",
        "tr": "aḥjizu",
        "en": "I book",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-9",
        "ar": "حَجْز",
        "tr": "ḥajz",
        "en": "reservation; booking",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-10",
        "ar": "جَوْلَة خَاصَّة",
        "tr": "jawla khāṣṣa",
        "en": "private tour",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-11",
        "ar": "يَسْتَغْرِقُ",
        "tr": "yastaghriqu",
        "en": "it takes (time)",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-12",
        "ar": "أَنْصَحُ",
        "tr": "anṣaḥu",
        "en": "I advise; I recommend",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-13",
        "ar": "بُنِيَ",
        "tr": "buniya",
        "en": "it was built",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-14",
        "ar": "يَشْمَلُ",
        "tr": "yashmalu",
        "en": "it includes",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-tourism-travel-15",
        "ar": "مَدْخَل",
        "tr": "madkhal",
        "en": "entrance",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "the-weather",
    "title": "The Weather",
    "arabic": "الطَّقْسُ",
    "other": "Friend",
    "role": "Friend",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Today's weather",
        "arabic": "طَقْسُ الْيَوْمِ",
        "role": "Friend",
        "lines": [
          {
            "speaker": "learner",
            "ar": "كَيْفَ الطَّقْسُ الْيَوْمَ؟",
            "en": "How is the weather today?"
          },
          {
            "speaker": "other",
            "ar": "الْجَوُّ مُشْمِسٌ وَدَافِئٌ.",
            "en": "It is sunny and warm."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هُنَاكَ رِيَاحٌ؟",
            "en": "Is it windy?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَلَكِنَّهَا خَفِيفَةٌ.",
            "en": "Yes, but the winds are light."
          },
          {
            "speaker": "learner",
            "ar": "أَظُنُّ أَنَّ الْجَوَّ مُنَاسِبٌ لِنُزْهَةٍ.",
            "en": "I think the weather is suitable for an outing."
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، لِنَذْهَبْ إِلَى الْحَدِيقَةِ.",
            "en": "Yes, let's go to the park."
          }
        ]
      },
      {
        "title": "Temperatures and humidity",
        "arabic": "دَرَجَاتُ الْحَرَارَةِ وَالرُّطُوبَةُ",
        "role": "Friend",
        "lines": [
          {
            "speaker": "learner",
            "ar": "كَمْ دَرَجَةُ الْحَرَارَةِ الْآنَ؟",
            "en": "What is the temperature now?"
          },
          {
            "speaker": "other",
            "ar": "خَمْسٌ وَعِشْرُونَ دَرَجَةً مِئَوِيَّةً.",
            "en": "Twenty-five degrees Celsius."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَكُونُ الْجَوُّ حَارًّا بَعْدَ الظُّهْرِ؟",
            "en": "Will it be hot in the afternoon?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، سَتَرْتَفِعُ دَرَجَةُ الْحَرَارَةِ.",
            "en": "Yes, the temperature will rise."
          },
          {
            "speaker": "learner",
            "ar": "وَهَلْ الْجَوُّ رَطْبٌ؟",
            "en": "And is it humid?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، نِسْبَةُ الرُّطُوبَةِ مُرْتَفِعَةٌ الْيَوْمَ.",
            "en": "Yes, the humidity is high today."
          }
        ]
      },
      {
        "title": "Checking the forecast",
        "arabic": "النَّظَرُ فِي تَوَقُّعَاتِ الطَّقْسِ",
        "role": "Friend",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ نَظَرْتَ فِي تَوَقُّعَاتِ الطَّقْسِ لِغَدٍ؟",
            "en": "Did you check tomorrow's weather forecast?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، سَيَكُونُ الْجَوُّ غَائِمًا.",
            "en": "Yes, it will be cloudy."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ سَتُمْطِرُ؟",
            "en": "Will it rain?"
          },
          {
            "speaker": "other",
            "ar": "مِنَ الْمُحْتَمَلِ أَنْ تُمْطِرَ فِي الْمَسَاءِ.",
            "en": "It is likely to rain in the evening."
          },
          {
            "speaker": "learner",
            "ar": "إِذَنْ سَآخُذُ مِظَلَّتِي مَعِي.",
            "en": "Then I will take my umbrella with me."
          },
          {
            "speaker": "other",
            "ar": "فِكْرَةٌ جَيِّدَةٌ.",
            "en": "Good idea."
          }
        ]
      },
      {
        "title": "Seasons and climate",
        "arabic": "الْفُصُولُ وَالْمُنَاخُ",
        "role": "Friend",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَا أَفْضَلُ فَصْلٍ لِزِيَارَةِ هَذَا الْبَلَدِ؟",
            "en": "What is the best season to visit this country?"
          },
          {
            "speaker": "other",
            "ar": "أُفَضِّلُ الرَّبِيعَ، لِأَنَّ الْجَوَّ مُعْتَدِلٌ.",
            "en": "I prefer spring because the weather is mild."
          },
          {
            "speaker": "learner",
            "ar": "هَلِ الشِّتَاءُ بَارِدٌ جِدًّا؟",
            "en": "Is winter very cold?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَيَتَسَاقَطُ الثَّلْجُ عَلَى الْجِبَالِ.",
            "en": "Yes, and snow falls on the mountains."
          },
          {
            "speaker": "learner",
            "ar": "وَكَيْفَ الصَّيْفُ وَالْخَرِيفُ؟",
            "en": "And how are summer and autumn?"
          },
          {
            "speaker": "other",
            "ar": "الصَّيْفُ حَارٌّ، وَالْخَرِيفُ أَلْطَفُ.",
            "en": "Summer is hot, and autumn is milder."
          }
        ]
      },
      {
        "title": "Rain, wind and storms",
        "arabic": "الْمَطَرُ وَالرِّيَاحُ وَالْعَوَاصِفُ",
        "role": "Friend",
        "lines": [
          {
            "speaker": "learner",
            "ar": "اُنْظُرْ إِلَى السَّحَابَاتِ فِي السَّمَاءِ!",
            "en": "Look at the clouds in the sky!"
          },
          {
            "speaker": "other",
            "ar": "تَبْدُو الرِّيَاحُ قَوِيَّةً.",
            "en": "The winds seem strong."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تَسْمَعُ الرَّعْدَ؟",
            "en": "Do you hear the thunder?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَرَأَيْتُ الْبَرْقَ أَيْضًا.",
            "en": "Yes, and I saw lightning too."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ نُؤَجِّلُ رِحْلَتَنَا؟",
            "en": "Shall we postpone our trip?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، لِنَنْتَظِرْ حَتَّى تَنْتَهِيَ الْعَاصِفَةُ.",
            "en": "Yes, let's wait until the storm ends."
          }
        ]
      },
      {
        "title": "Changing plans",
        "arabic": "تَغْيِيرُ الْخُطَطِ",
        "role": "Friend",
        "lines": [
          {
            "speaker": "learner",
            "ar": "كُنْتُ أُرِيدُ الذَّهَابَ إِلَى الشَّاطِئِ الْيَوْمَ.",
            "en": "I wanted to go to the beach today."
          },
          {
            "speaker": "other",
            "ar": "وَلَكِنَّ الْمَطَرَ غَزِيرٌ.",
            "en": "But the rain is heavy."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ نَذْهَبُ إِلَى الْمَتْحَفِ بَدَلًا مِنْ ذَلِكَ؟",
            "en": "Shall we go to the museum instead?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، سَنَكُونُ فِي الدَّاخِلِ.",
            "en": "Yes, we'll be indoors."
          },
          {
            "speaker": "learner",
            "ar": "مَلَابِسِي مُبْتَلَّةٌ. سَأُغَيِّرُهَا أَوَّلًا.",
            "en": "My clothes are wet. I'll change them first."
          },
          {
            "speaker": "other",
            "ar": "حَسَنًا، سَأَنْتَظِرُكَ.",
            "en": "Okay, I'll wait for you."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "مُنَاخُ الصَّحْرَاءِ جَافٌّ.",
            "en": "The desert climate is dry."
          },
          {
            "speaker": "narrator",
            "ar": "تَغْرُبُ الشَّمْسُ فِي الْمَسَاءِ.",
            "en": "The sun sets in the evening."
          },
          {
            "speaker": "narrator",
            "ar": "تَنْخَفِضُ دَرَجَةُ الْحَرَارَةِ لَيْلًا.",
            "en": "The temperature falls at night."
          },
          {
            "speaker": "narrator",
            "ar": "يَكُونُ الْجَوُّ بَارِدًا قَلِيلًا فِي الصَّبَاحِ.",
            "en": "It is a little cool in the morning."
          },
          {
            "speaker": "narrator",
            "ar": "أَحْتَاجُ إِلَى مِعْطَفٍ عِنْدَمَا يَتَسَاقَطُ الثَّلْجُ.",
            "en": "I need a coat when it snows."
          },
          {
            "speaker": "narrator",
            "ar": "لَا تُوجَدُ سَحَابَةٌ وَاحِدَةٌ فِي السَّمَاءِ.",
            "en": "There is not a single cloud in the sky."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "ak-c5-1",
        "ar": "الجَوّ / الطَّقْس",
        "en": "weather; atmosphere",
        "tr": "al-jaww / al-ṭaqs",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-2",
        "ar": "بارِد",
        "en": "cold",
        "tr": "bārid",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-3",
        "ar": "حارّ",
        "en": "hot",
        "tr": "ḥārr",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-4",
        "ar": "مُشْمِس",
        "en": "sunny",
        "tr": "mushmis",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-5",
        "ar": "غائِم",
        "en": "cloudy",
        "tr": "ghāʾim",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-6",
        "ar": "ثَلْج",
        "en": "snow",
        "tr": "thalj",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-7",
        "ar": "مَطَر",
        "en": "rain",
        "tr": "maṭar",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-8",
        "ar": "الرُّطوبة",
        "en": "humidity",
        "tr": "al-ruṭūba",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-9",
        "ar": "دَرَجة",
        "en": "degree",
        "tr": "daraja",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-10",
        "ar": "دَرَجة الحَرارة",
        "en": "temperature",
        "tr": "darajat al-ḥarāra",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-12",
        "ar": "فَصْل",
        "en": "season",
        "tr": "faṣl",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-13",
        "ar": "الرَّبيع",
        "en": "spring",
        "tr": "al-rabīʿ",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-14",
        "ar": "الصَّيْف",
        "en": "summer",
        "tr": "al-ṣayf",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-15",
        "ar": "الخَريف",
        "en": "autumn",
        "tr": "al-kharīf",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-16",
        "ar": "الشِّتاء",
        "en": "winter",
        "tr": "al-shitāʾ",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c12-17",
        "ar": "الشَّمْس",
        "en": "the sun",
        "tr": "ash-shams",
        "source": "Mango MSA · Ch. 12",
        "kind": "core"
      },
      {
        "id": "mango-c12-21",
        "ar": "رِيَاح",
        "en": "wind",
        "tr": "riyāḥ",
        "source": "Mango MSA · Ch. 12",
        "kind": "core"
      },
      {
        "id": "mango-c12-23",
        "ar": "رَطْب",
        "en": "humid",
        "tr": "raṭb",
        "source": "Mango MSA · Ch. 12",
        "kind": "core"
      },
      {
        "id": "mango-c12-24",
        "ar": "دَافِئ",
        "en": "warm",
        "tr": "dāfiʾ",
        "source": "Mango MSA · Ch. 12",
        "kind": "core"
      },
      {
        "id": "madina-book1-242",
        "ar": "السَّمَاء",
        "en": "sky",
        "tr": "as-samāʾ",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-cool",
        "ar": "بَارِد قَلِيلًا",
        "en": "cool (slightly cold)",
        "tr": "bārid qalīlan",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-rain",
        "ar": "تُمْطِرُ",
        "en": "it rains",
        "tr": "tumṭiru",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-snow",
        "ar": "يَتَسَاقَطُ الثَّلْجُ",
        "en": "it snows",
        "tr": "yatasāqaṭu th-thalju",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-umbrella",
        "ar": "مِظَلَّة",
        "en": "umbrella",
        "tr": "miẓalla",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-climate",
        "ar": "مُنَاخ",
        "en": "climate",
        "tr": "munākh",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-cloud",
        "ar": "سَحَابَة",
        "en": "cloud",
        "tr": "saḥāba",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-dry",
        "ar": "جَافّ / أُجَفِّفُ",
        "en": "dry / I dry (something)",
        "tr": "jāff / ujaffifu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-heat-noun",
        "ar": "حَرَارَة",
        "en": "heat",
        "tr": "ḥarāra",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-storm-noun",
        "ar": "عَاصِفَة",
        "en": "storm",
        "tr": "ʿāṣifa",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-wet",
        "ar": "مُبْتَلّ",
        "en": "wet",
        "tr": "mubtall",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-rise",
        "ar": "أَرْتَفِعُ",
        "en": "I rise",
        "tr": "artafiʿu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c10-14",
        "ar": "أَنْخَفِضُ",
        "en": "I become lower; I decrease",
        "tr": "ankhafiḍu",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c2-11",
        "ar": "أَزْدَادُ",
        "en": "I increase",
        "tr": "azdādu",
        "source": "Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "madina-book1-153",
        "ar": "خَفِيف",
        "en": "light",
        "tr": "khafīf",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-253",
        "ar": "قَوِيّ",
        "en": "strong",
        "tr": "qawī",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "ak-c13-11",
        "ar": "أَظُنُّ أَنَّ",
        "en": "I think; believe that",
        "tr": "aẓunnu anna",
        "source": "Al-Kitaab Part 1 · Ch. 13",
        "kind": "core"
      },
      {
        "id": "remaining-a2-instead",
        "ar": "بَدَلًا مِنْ ذَلِكَ",
        "en": "instead",
        "tr": "badalan min dhalika",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-instead-of",
        "ar": "بَدَلًا مِنْ",
        "en": "instead of",
        "tr": "badalan min",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-51",
        "ar": "مَلَابِس",
        "en": "clothes",
        "tr": "malābis",
        "source": "Madina Book 2 · p. 3",
        "kind": "core"
      },
      {
        "id": "mango-c8-17",
        "ar": "مِعْطَف",
        "en": "coat",
        "tr": "miʿṭaf",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "ak2-c7-14",
        "ar": "صَحْرَاء",
        "en": "Desert",
        "tr": "ṣaḥrāʾ",
        "source": "Shared Words · Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "mango-c19-1",
        "ar": "أَحْتَاجُ",
        "en": "I need",
        "tr": "aḥtāju",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "c4-28",
        "ar": "كُنْتُ",
        "en": "I was",
        "tr": "kuntu",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "mango-c11-10",
        "ar": "فِكْرَة",
        "en": "idea",
        "tr": "fikra",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "ak-c11-4",
        "ar": "جَبَل",
        "en": "mountain",
        "tr": "jabal",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "c2-20",
        "ar": "اللَّيْل",
        "en": "night",
        "tr": "al-layl",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "mango-c9-7",
        "ar": "مُحْتَمَل",
        "en": "possible / probable",
        "tr": "muḥtamal",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c10-1",
        "ar": "الشّاطِئ",
        "en": "the beach",
        "tr": "ash-shāṭiʾ",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c3-38",
        "ar": "أُغَيِّرُ",
        "en": "I change",
        "tr": "ughayyiru",
        "source": "Shared Words · Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a1-wait",
        "ar": "أَنْتَظِرُ",
        "en": "I wait",
        "tr": "antaẓiru",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-prefer",
        "ar": "أُفَضِّلُ",
        "en": "I prefer",
        "tr": "ufaḍḍilu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c8-3",
        "ar": "أُرِيدُ",
        "en": "I want",
        "tr": "urīdu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c6-13",
        "ar": "يُمْكِنُنِي",
        "en": "I can",
        "tr": "yumkinunī",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "ak-c6-25",
        "ar": "لِأَنَّ",
        "en": "because",
        "tr": "liʾanna",
        "source": "Al-Kitaab Part 1 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c4-39",
        "ar": "بِالطَّبْع",
        "en": "of course",
        "tr": "bi-ṭ-ṭabʿ",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "ak-c5-22",
        "ar": "قَليلًا",
        "en": "a little",
        "tr": "qalīlan",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c12-4",
        "ar": "إِجازَة",
        "en": "vacation from work",
        "tr": "ijāza",
        "source": "Al-Kitaab Part 1 · Ch. 12",
        "kind": "core"
      },
      {
        "id": "mango-c5-8",
        "ar": "أَسْمَعُ",
        "en": "I hear",
        "tr": "asmaʿu",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c13-23",
        "ar": "أَنْتَهي مِنْ",
        "en": "I finish",
        "tr": "antahī min",
        "source": "Al-Kitaab Part 1 · Ch. 13",
        "kind": "core"
      },
      {
        "id": "madina-book2-368",
        "ar": "أَنْتَهِي",
        "en": "I finish; I come to an end",
        "tr": "antahī",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-ch22-31-the-weather-1",
        "ar": "تَوَقُّعَات الطَّقْس",
        "tr": "tawaqquʿāt aṭ-ṭaqs",
        "en": "weather forecast",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-the-weather-2",
        "ar": "دَرَجَة مِئَوِيَّة",
        "tr": "daraja miʾawiyya",
        "en": "degree Celsius",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-the-weather-3",
        "ar": "مُعْتَدِل",
        "tr": "muʿtadil",
        "en": "mild; moderate",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-the-weather-4",
        "ar": "رَعْد",
        "tr": "raʿd",
        "en": "thunder",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-the-weather-5",
        "ar": "بَرْق",
        "tr": "barq",
        "en": "lightning",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-the-weather-6",
        "ar": "مَطَر غَزِير",
        "tr": "maṭar ghazīr",
        "en": "heavy rain",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-the-weather-7",
        "ar": "نِسْبَة الرُّطُوبَة",
        "tr": "nisbat ar-ruṭūba",
        "en": "humidity level",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-the-weather-8",
        "ar": "رِيَاح قَوِيَّة",
        "tr": "riyāḥ qawiyya",
        "en": "strong winds",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-the-weather-9",
        "ar": "تَغْرُبُ الشَّمْسُ",
        "tr": "taghrubu ash-shams",
        "en": "the sun sets",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-the-weather-10",
        "ar": "تَنْخَفِضُ دَرَجَةُ الْحَرَارَةِ",
        "tr": "tankhafiḍu darajat al-ḥarāra",
        "en": "the temperature falls",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-the-weather-11",
        "ar": "تَرْتَفِعُ دَرَجَةُ الْحَرَارَةِ",
        "tr": "tartafiʿu darajat al-ḥarāra",
        "en": "the temperature rises",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-the-weather-12",
        "ar": "أُؤَجِّلُ",
        "tr": "uʾajjilu",
        "en": "I postpone",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-the-weather-13",
        "ar": "لَيْلًا",
        "tr": "laylan",
        "en": "at night",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "city-activities",
    "title": "City Activities",
    "arabic": "الْأَنْشِطَةُ فِي الْمَدِينَةِ",
    "other": "Friend / attendant",
    "role": "Friend / attendant",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Deciding what to do",
        "arabic": "اخْتِيَارُ النَّشَاطِ",
        "role": "Friend / attendant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَاذَا نَفْعَلُ فِي الْمَدِينَةِ هَذَا الْمَسَاءَ؟",
            "en": "What shall we do in the city this evening?"
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُحِبُّ الْفَنَّ أَمِ الْمُوسِيقَى؟",
            "en": "Do you like art or music?"
          },
          {
            "speaker": "learner",
            "ar": "أُحِبُّ الِاثْنَيْنِ، وَلَكِنَّنِي أُفَضِّلُ الْمُوسِيقَى.",
            "en": "I like both, but I prefer music."
          },
          {
            "speaker": "other",
            "ar": "هُنَاكَ حَفْلٌ مُوسِيقِيٌّ اللَّيْلَةَ.",
            "en": "There is a concert tonight."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ عِنْدَكَ وَقْتٌ لِزِيَارَةِ الْمَتْحَفِ قَبْلَهُ؟",
            "en": "Do you have time to visit the museum before it?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، سَنَذْهَبُ بَعْدَ الْغَدَاءِ.",
            "en": "Yes, we'll go after lunch."
          }
        ]
      },
      {
        "title": "Going to the cinema",
        "arabic": "الذَّهَابُ إِلَى السِّينَمَا",
        "role": "Cinema employee",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَا الْأَفْلَامُ الَّتِي تُعْرَضُ الْيَوْمَ؟",
            "en": "What films are showing today?"
          },
          {
            "speaker": "other",
            "ar": "هُنَاكَ فِيلْمٌ عَرَبِيٌّ وَفِيلْمٌ أَجْنَبِيٌّ.",
            "en": "There is an Arabic film and a foreign film."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ لِلْفِيلْمِ الْعَرَبِيِّ تَرْجَمَةٌ إِنْجِلِيزِيَّةٌ عَلَى الشَّاشَةِ؟",
            "en": "Does the Arabic film have English subtitles?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ. يَبْدَأُ فِي السَّاعَةِ السَّابِعَةِ.",
            "en": "Yes. It starts at seven."
          },
          {
            "speaker": "learner",
            "ar": "كَمْ يَدُومُ الْفِيلْمُ؟",
            "en": "How long does the film last?"
          },
          {
            "speaker": "other",
            "ar": "سَاعَةً وَنِصْفَ سَاعَةٍ.",
            "en": "An hour and a half."
          }
        ]
      },
      {
        "title": "At the theater",
        "arabic": "فِي الْمَسْرَحِ",
        "role": "Ticket clerk",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ مَا زَالَتْ هُنَاكَ تَذَاكِرُ لِلْمَسْرَحِيَّةِ؟",
            "en": "Are there still tickets for the play?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هُنَاكَ مَقَاعِدُ فِي الصَّفِّ الثَّالِثِ.",
            "en": "Yes, there are seats in the third row."
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ تَذْكِرَتَيْنِ لِهَذَا الْعَرْضِ.",
            "en": "I would like two tickets to this performance."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُفَضِّلُ الْجُلُوسَ فِي الْوَسَطِ؟",
            "en": "Do you prefer to sit in the middle?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ. هَلْ هَذِهِ الْمَسْرَحِيَّةُ مُضْحِكَةٌ؟",
            "en": "Yes. Is this play funny?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَالْمُمَثِّلُونَ مَعْرُوفُونَ جِدًّا.",
            "en": "Yes, and the actors are very well known."
          }
        ]
      },
      {
        "title": "Concerts and music",
        "arabic": "الْحَفَلَاتُ الْمُوسِيقِيَّةُ",
        "role": "Friend / attendant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَا نَوْعُ الْمُوسِيقَى فِي هَذَا الْحَفْلِ؟",
            "en": "What kind of music is at this concert?"
          },
          {
            "speaker": "other",
            "ar": "مُوسِيقَى عَرَبِيَّةٌ تَقْلِيدِيَّةٌ.",
            "en": "Traditional Arabic music."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ سَيُغَنِّي الْمُغَنِّي الْمَشْهُورُ؟",
            "en": "Will the famous singer sing?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَسَيَعْزِفُ الْفَنَّانُونَ عَلَى آلَاتٍ مُخْتَلِفَةٍ.",
            "en": "Yes, and the artists will play different instruments."
          },
          {
            "speaker": "learner",
            "ar": "أَسْتَمْتِعُ بِسَمَاعِ الْمُوسِيقَى الْحَيَّةِ.",
            "en": "I enjoy listening to live music."
          },
          {
            "speaker": "other",
            "ar": "سَيَبْدَأُ الْحَفْلُ قَرِيبًا.",
            "en": "The concert will begin soon."
          }
        ]
      },
      {
        "title": "Art and exhibitions",
        "arabic": "الْفَنُّ وَالْمَعَارِضُ",
        "role": "Museum attendant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ يُوجَدُ مَعْرِضٌ فَنِّيٌّ فِي هَذَا الْمَتْحَفِ؟",
            "en": "Is there an art exhibition in this museum?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، فِي الطَّابِقِ الْعُلْوِيِّ.",
            "en": "Yes, on the upper floor."
          },
          {
            "speaker": "learner",
            "ar": "مَنْ رَسَمَ هَذِهِ اللَّوْحَةَ الْفَنِّيَّةَ؟",
            "en": "Who painted this painting?"
          },
          {
            "speaker": "other",
            "ar": "رَسَمَهَا فَنَّانٌ مِنْ هَذِهِ الْمَدِينَةِ.",
            "en": "An artist from this city painted it."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُسْمَحُ بِالتَّصْوِيرِ هُنَا؟",
            "en": "Is photography allowed here?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَلَكِنْ دُونَ اسْتِخْدَامِ الْفَلَاشِ.",
            "en": "Yes, but without using the flash."
          }
        ]
      },
      {
        "title": "Libraries and public parks",
        "arabic": "الْمَكْتَبَاتُ وَالْمُتَنَزَّهَاتُ",
        "role": "Friend / attendant",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ تُوجَدُ مَكْتَبَةٌ عَامَّةٌ هُنَا؟",
            "en": "Is there a public library here?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، بِجَانِبِ الْمُتَنَزَّهِ الْكَبِيرِ.",
            "en": "Yes, next to the large park."
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أَقْرَأَ كِتَابًا بِالْعَرَبِيَّةِ.",
            "en": "I want to read a book in Arabic."
          },
          {
            "speaker": "other",
            "ar": "لَدَيْهِمْ كُتُبٌ وَمَجَلَّاتٌ كَثِيرَةٌ.",
            "en": "They have many books and magazines."
          },
          {
            "speaker": "learner",
            "ar": "بَعْدَ ذَلِكَ، هَلْ نَتَمَشَّى فِي الْمُتَنَزَّهِ؟",
            "en": "After that, shall we take a walk in the park?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هُنَاكَ مَقْهًى جَمِيلٌ أَيْضًا.",
            "en": "Yes, there's a nice café too."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أُحِبُّ رَسْمَ الصُّوَرِ وَقِرَاءَةَ الْكُتُبِ.",
            "en": "I like drawing pictures and reading books."
          },
          {
            "speaker": "narrator",
            "ar": "يُصَفِّقُ الْجُمْهُورُ بَعْدَ الْعَرْضِ.",
            "en": "The audience applauds after the show."
          },
          {
            "speaker": "narrator",
            "ar": "يَعْزِفُ أَخِي عَلَى الْغِيتَارِ وَتَعْزِفُ أُخْتِي عَلَى الْبِيَانُو.",
            "en": "My brother plays the guitar and my sister plays the piano."
          },
          {
            "speaker": "narrator",
            "ar": "أَسْمَعُ أُغْنِيَةً عَرَبِيَّةً وَأُغَنِّي مَعَهَا.",
            "en": "I listen to an Arabic song and sing along."
          },
          {
            "speaker": "narrator",
            "ar": "يَرْقُصُ الرَّاقِصُ عَلَى الْمَسْرَحِ.",
            "en": "The dancer dances on the stage."
          },
          {
            "speaker": "narrator",
            "ar": "أَشْتَرِكُ فِي حَدَثٍ ثَقَافِيٍّ فِي الْمَدِينَةِ.",
            "en": "I participate in a cultural event in the city."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "remaining-a1-music",
        "ar": "مُوسِيقَى",
        "en": "music",
        "tr": "mūsīqā",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-musical",
        "ar": "مُوسِيقِيّ",
        "en": "musical",
        "tr": "mūsīqī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-film",
        "ar": "فِيلْم",
        "en": "film; movie",
        "tr": "fīlm",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c13-8",
        "ar": "حَفْل",
        "en": "party",
        "tr": "ḥafl",
        "source": "Mango MSA · Ch. 13",
        "kind": "core"
      },
      {
        "id": "ak2-c3-12",
        "ar": "أَرْسُمُ",
        "en": "I draw",
        "tr": "arsumu",
        "source": "Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "mango-c12-15",
        "ar": "مُتَنَزَّه",
        "en": "park",
        "tr": "mutanazzah",
        "source": "Mango MSA · Ch. 12",
        "kind": "core"
      },
      {
        "id": "c3-25",
        "ar": "صُورَة",
        "en": "picture",
        "tr": "ṣūra",
        "source": "Al-Kitaab Part 1 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a1-play",
        "ar": "مَسْرَحِيَّة",
        "en": "play (theatre)",
        "tr": "masraḥiyya",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-show",
        "ar": "عَرْض",
        "en": "show (noun)",
        "tr": "ʿarḍ",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-concert",
        "ar": "حَفْل مُوسِيقِيّ",
        "en": "concert",
        "tr": "ḥafl mūsīqī",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-gallery",
        "ar": "مَعْرِض فَنِّيّ",
        "en": "gallery",
        "tr": "maʿriḍ fannī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c2-35",
        "ar": "أَشْتَرِكُ فِي",
        "en": "I participate in, share in",
        "tr": "ashtariku fī",
        "source": "Shared Words · Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-painting",
        "ar": "لَوْحَة فَنِّيَّة",
        "en": "painting",
        "tr": "lawḥa fanniyya",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c5-34",
        "ar": "الْفَنّ",
        "en": "art",
        "tr": "al-fann",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a1-artist",
        "ar": "فَنَّان",
        "en": "artist",
        "tr": "fannān",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-dancer",
        "ar": "رَاقِص",
        "en": "dancer",
        "tr": "rāqiṣ",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c14-16",
        "ar": "حَدَث",
        "en": "event",
        "tr": "ḥadath",
        "source": "Mango MSA · Ch. 14",
        "kind": "core"
      },
      {
        "id": "remaining-a1-guitar",
        "ar": "غِيتَار",
        "en": "guitar",
        "tr": "ghītār",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-dance-verb",
        "ar": "أَرْقُصُ",
        "en": "I dance",
        "tr": "arquṣu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-sing",
        "ar": "أُغَنِّي",
        "en": "I sing",
        "tr": "ughannī",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-instrument",
        "ar": "آلَة",
        "en": "instrument (tool or musical instrument)",
        "tr": "āla",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-piano",
        "ar": "بِيَانُو",
        "en": "piano",
        "tr": "biyānū",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c10-9",
        "ar": "جُمْهُور",
        "en": "public; audience",
        "tr": "jumhūr",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a1-singer",
        "ar": "مُغَنٍّ",
        "en": "singer",
        "tr": "mughannin",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-song",
        "ar": "أُغْنِيَة",
        "en": "song",
        "tr": "ughniya",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak-c13-9",
        "ar": "مَسْرَح",
        "en": "theater",
        "tr": "masraḥ",
        "source": "Al-Kitaab Part 1 · Ch. 13",
        "kind": "core"
      },
      {
        "id": "madina-book2-206",
        "ar": "مَتْحَف",
        "en": "museum",
        "tr": "matḥaf",
        "source": "Madina Book 2 · p. 10",
        "kind": "core"
      },
      {
        "id": "madina-book1-152",
        "ar": "مَكْتَبَة",
        "en": "library",
        "tr": "maktaba",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-screen",
        "ar": "شَاشَة",
        "en": "screen",
        "tr": "shāsha",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-331",
        "ar": "تَذْكِرَة",
        "en": "ticket",
        "tr": "tadhkira",
        "source": "Madina Book 2 · p. 16",
        "kind": "core"
      },
      {
        "id": "remaining-a1-actor",
        "ar": "مُمَثِّل",
        "en": "actor",
        "tr": "mumaththil",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-actress",
        "ar": "مُمَثِّلَة",
        "en": "actress",
        "tr": "mumaththila",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-cinema",
        "ar": "دَار سِينَمَا",
        "en": "cinema",
        "tr": "dār sīnamā",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-dance-noun",
        "ar": "رَقْص",
        "en": "dance",
        "tr": "raqṣ",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-singing",
        "ar": "غِنَاء",
        "en": "singing",
        "tr": "ghināʾ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-282",
        "ar": "مَقْعَد",
        "en": "seat",
        "tr": "maqʿad",
        "source": "Madina Book 2 · p. 14",
        "kind": "core"
      },
      {
        "id": "mango-c4-34",
        "ar": "مَدِينَة",
        "en": "city",
        "tr": "madīna",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "mango-c3-26",
        "ar": "أُحِبُّ",
        "en": "I love",
        "tr": "uḥibbu",
        "source": "Mango MSA · Ch. 3",
        "kind": "core"
      },
      {
        "id": "madina-book2-411",
        "ar": "أَسْمَحُ",
        "en": "I permit",
        "tr": "asmaḥu",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      },
      {
        "id": "ak-c6-2",
        "ar": "بَعْدَ ذٰلِكَ",
        "en": "after that",
        "tr": "baʿda dhālika",
        "source": "Al-Kitaab Part 1 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "ak2-c3-18",
        "ar": "مَشْهُور",
        "en": "Famous",
        "tr": "mashhūr",
        "source": "Shared Words · Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak-c7-11",
        "ar": "عامّ",
        "en": "general; public",
        "tr": "ʿāmm",
        "source": "Al-Kitaab Part 1 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak-c9-11",
        "ar": "أَبْدَأُ",
        "en": "I begin",
        "tr": "abdaʾu",
        "source": "Al-Kitaab Part 1 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c11-7",
        "ar": "أَفْعَلُ",
        "en": "I do",
        "tr": "afʿalu",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c12-8",
        "ar": "أَسْتَمْتِعُ",
        "en": "I enjoy",
        "tr": "astamtiʿu",
        "source": "Mango MSA · Ch. 12",
        "kind": "core"
      },
      {
        "id": "ak-c13-4",
        "ar": "مَجَلَّة",
        "en": "magazine; journal",
        "tr": "majalla",
        "source": "Al-Kitaab Part 1 · Ch. 13",
        "kind": "core"
      },
      {
        "id": "c4-20",
        "ar": "أَقْرَأُ",
        "en": "I read",
        "tr": "aqraʾu",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "ak-c6-19",
        "ar": "التَّصْوير",
        "en": "photography",
        "tr": "al-taṣwīr",
        "source": "Al-Kitaab Part 1 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c3-31",
        "ar": "مَقْهَى",
        "en": "café",
        "tr": "maqhā",
        "source": "Mango MSA · Ch. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a1-prefer",
        "ar": "أُفَضِّلُ",
        "en": "I prefer",
        "tr": "ufaḍḍilu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c8-3",
        "ar": "أُرِيدُ",
        "en": "I want",
        "tr": "urīdu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c6-13",
        "ar": "يُمْكِنُنِي",
        "en": "I can",
        "tr": "yumkinunī",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "ak-c9-1",
        "ar": "آخَر",
        "en": "other; another",
        "tr": "ākhar",
        "source": "Al-Kitaab Part 1 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c1-18",
        "ar": "لاحِقًا",
        "en": "later",
        "tr": "lāḥiqan",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c9-10",
        "ar": "ساعَة",
        "en": "hour",
        "tr": "sāʿa",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a2-last1-taking-time",
        "ar": "أَدُومُ",
        "en": "I last",
        "tr": "adūmu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-17",
        "ar": "جَمِيل",
        "en": "beautiful",
        "tr": "jamīl",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-275",
        "ar": "صَفّ",
        "en": "row",
        "tr": "ṣaff",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      },
      {
        "id": "mango-c6-15",
        "ar": "الْمُضْحِك",
        "en": "funny",
        "tr": "al-muḍḥik",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c5-8",
        "ar": "أَسْمَعُ",
        "en": "I hear",
        "tr": "asmaʿu",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c6-18",
        "ar": "السِّباحة",
        "en": "swimming",
        "tr": "al-sibāḥa",
        "source": "Al-Kitaab Part 1 · Ch. 6",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-ch22-31-city-activities-1",
        "ar": "تَرْجَمَة عَلَى الشَّاشَة",
        "tr": "tarjama ʿalā ash-shāsha",
        "en": "subtitles",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-city-activities-2",
        "ar": "مُوسِيقَى حَيَّة",
        "tr": "mūsīqā ḥayya",
        "en": "live music",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-city-activities-3",
        "ar": "آلَة مُوسِيقِيَّة",
        "tr": "āla mūsīqiyya",
        "en": "musical instrument",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-city-activities-4",
        "ar": "أَعْزِفُ عَلَى",
        "tr": "aʿzifu ʿalā",
        "en": "I play an instrument",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-city-activities-5",
        "ar": "أُصَفِّقُ",
        "tr": "uṣaffiqu",
        "en": "I applaud",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-city-activities-6",
        "ar": "فَلَاش",
        "tr": "falāsh",
        "en": "camera flash",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-city-activities-7",
        "ar": "مَكْتَبَة عَامَّة",
        "tr": "maktaba ʿāmma",
        "en": "public library",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-city-activities-8",
        "ar": "تَذَاكِر",
        "tr": "tadhākir",
        "en": "tickets",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-city-activities-9",
        "ar": "عَرْض مَسْرَحِيّ",
        "tr": "ʿarḍ masraḥiyy",
        "en": "theatrical performance",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-city-activities-10",
        "ar": "مُمَثِّلُون",
        "tr": "mumaththilūn",
        "en": "actors",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-city-activities-11",
        "ar": "حَدَث ثَقَافِيّ",
        "tr": "ḥadath thaqāfiyy",
        "en": "cultural event",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-city-activities-12",
        "ar": "مَجَلَّات",
        "tr": "majallāt",
        "en": "magazines",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "nature-activities",
    "title": "Nature Activities",
    "arabic": "الْأَنْشِطَةُ فِي الطَّبِيعَةِ",
    "other": "Friend / guide",
    "role": "Friend / guide",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Hiking in the mountains",
        "arabic": "التَّنَزُّهُ فِي الْجِبَالِ",
        "role": "Friend / guide",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أَتَنَزَّهَ سَيْرًا عَلَى الْأَقْدَامِ.",
            "en": "I want to go hiking."
          },
          {
            "speaker": "other",
            "ar": "هُنَاكَ طَرِيقٌ جَمِيلٌ فِي الْجَبَلِ.",
            "en": "There is a beautiful trail in the mountain."
          },
          {
            "speaker": "learner",
            "ar": "كَمْ يَبْلُغُ طُولُ الطَّرِيقِ؟",
            "en": "How long is the trail?"
          },
          {
            "speaker": "other",
            "ar": "خَمْسَةُ كِيلُومِتْرَاتٍ ذَهَابًا وَإِيَابًا.",
            "en": "Five kilometers there and back."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَجِبُ أَنْ نَتَسَلَّقَ صُخُورًا؟",
            "en": "Do we have to climb rocks?"
          },
          {
            "speaker": "other",
            "ar": "لَا، يُمْكِنُنَا الْمَشْيُ عَلَى الْمَسَارِ الْمُخَصَّصِ.",
            "en": "No, we can walk along the designated trail."
          }
        ]
      },
      {
        "title": "At the beach",
        "arabic": "عَلَى الشَّاطِئِ",
        "role": "Friend / guide",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ نَذْهَبُ إِلَى الشَّاطِئِ الْيَوْمَ؟",
            "en": "Shall we go to the beach today?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، أُحِبُّ السِّبَاحَةَ فِي الْبَحْرِ.",
            "en": "Yes, I love swimming in the sea."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُسْمَحُ بِالسِّبَاحَةِ هُنَا؟",
            "en": "Is swimming allowed here?"
          },
          {
            "speaker": "other",
            "ar": "اِنْظُرْ إِلَى اللَّافِتَةِ وَاسْأَلِ الْمُنْقِذَ.",
            "en": "Look at the sign and ask the lifeguard."
          },
          {
            "speaker": "learner",
            "ar": "سَأَجْلِسُ عَلَى الرِّمَالِ قَلِيلًا.",
            "en": "I'll sit on the sand for a bit."
          },
          {
            "speaker": "other",
            "ar": "لِنَجْلِسْ فِي الظِّلِّ.",
            "en": "Let's sit in the shade."
          }
        ]
      },
      {
        "title": "Camping and picnics",
        "arabic": "التَّخْيِيمُ وَالنُّزْهَاتُ الْخَلَوِيَّةُ",
        "role": "Friend / guide",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أُخَيِّمَ بِجَانِبِ الْبُحَيْرَةِ.",
            "en": "I want to camp beside the lake."
          },
          {
            "speaker": "other",
            "ar": "هُنَاكَ مُخَيَّمٌ قَرِيبٌ مِنَ الْغَابَةِ.",
            "en": "There is a campsite near the forest."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَجِبُ أَنْ نُحْضِرَ خَيْمَةً مَعَنَا؟",
            "en": "Do we need to bring a tent with us?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَمَاءً وَطَعَامًا.",
            "en": "Yes, and water and food."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ نَذْهَبُ فِي نُزْهَةٍ خَلَوِيَّةٍ قُرْبَ النَّهْرِ؟",
            "en": "Shall we have a picnic near the river?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَلْنَتْرُكِ الْمَكَانَ نَظِيفًا.",
            "en": "Yes, and let's leave the place clean."
          }
        ]
      },
      {
        "title": "Plants and countryside",
        "arabic": "النَّبَاتَاتُ وَالرِّيفُ",
        "role": "Friend / guide",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَا هَذِهِ النَّبَاتَاتُ فِي الْحَقْلِ؟",
            "en": "What are these plants in the field?"
          },
          {
            "speaker": "other",
            "ar": "هَذَا قَمْحٌ، وَهُنَاكَ أَشْجَارُ زَيْتُونٍ.",
            "en": "This is wheat, and there are olive trees over there."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تُوجَدُ مَزْرَعَةٌ قَرِيبَةٌ؟",
            "en": "Is there a farm nearby?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، يُمْكِنُنَا التَّحَدُّثُ مَعَ الْفَلَّاحِ.",
            "en": "Yes, we can talk with the farmer."
          },
          {
            "speaker": "learner",
            "ar": "مَتَى يَقْطِفُ الْفَلَّاحُونَ الزَّيْتُونَ؟",
            "en": "When do the farmers pick olives?"
          },
          {
            "speaker": "other",
            "ar": "عَادَةً فِي الْخَرِيفِ.",
            "en": "Usually in autumn."
          }
        ]
      },
      {
        "title": "Landscapes and views",
        "arabic": "الْمَنَاظِرُ الطَّبِيعِيَّةُ",
        "role": "Friend / guide",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَيُّ جَبَلٍ هَذَا؟",
            "en": "Which mountain is this?"
          },
          {
            "speaker": "other",
            "ar": "هُوَ مِنْ أَعْلَى الْجِبَالِ فِي الْمِنْطَقَةِ.",
            "en": "It is one of the highest mountains in the region."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تَرَى الْوَادِيَ بَيْنَ الْجَبَلَيْنِ؟",
            "en": "Do you see the valley between the two mountains?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَأَرَى نَهْرًا يَمُرُّ بِهِ.",
            "en": "Yes, and I see a river running through it."
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أَلْتَقِطَ صُورَةً لِهَذَا الْمَنْظَرِ.",
            "en": "I want to take a photo of this view."
          },
          {
            "speaker": "other",
            "ar": "اِصْعَدْ إِلَى التَّلِّ، فَالْمَنْظَرُ أَجْمَلُ مِنْ هُنَاكَ.",
            "en": "Go up to the hill; the view is more beautiful from there."
          }
        ]
      },
      {
        "title": "Observing nature",
        "arabic": "مُلَاحَظَةُ الطَّبِيعَةِ",
        "role": "Friend / guide",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَا هَذَا الطَّائِرُ فَوْقَ الشَّجَرَةِ؟",
            "en": "What is that bird above the tree?"
          },
          {
            "speaker": "other",
            "ar": "لَا أَعْرِفُ اسْمَهُ، وَلَكِنَّ صَوْتَهُ جَمِيلٌ.",
            "en": "I don't know its name, but its sound is beautiful."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تُوجَدُ حَيَوَانَاتٌ أُخْرَى فِي الْغَابَةِ؟",
            "en": "Are there other animals in the forest?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، وَلَكِنْ لَا تَقْتَرِبْ مِنْهَا.",
            "en": "Yes, but do not approach them."
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أَرَى الْأَزْهَارَ عِنْدَ النَّهْرِ.",
            "en": "I want to see the flowers by the river."
          },
          {
            "speaker": "other",
            "ar": "لِنَمْشِ بِهُدُوءٍ وَنُحَافِظْ عَلَى الطَّبِيعَةِ.",
            "en": "Let's walk quietly and take care of nature."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَسْتَمْتِعُ بِالْمَشْيِ فِي الْغَابَةِ.",
            "en": "I enjoy walking in the forest."
          },
          {
            "speaker": "narrator",
            "ar": "يَزْرَعُ الْفَلَّاحُ الْقَمْحَ فِي الْحَقْلِ.",
            "en": "The farmer grows wheat in the field."
          },
          {
            "speaker": "narrator",
            "ar": "تَنْبُتُ الْأَزْهَارُ بَيْنَ الصُّخُورِ.",
            "en": "Flowers grow between the rocks."
          },
          {
            "speaker": "narrator",
            "ar": "يَصْطَادُ صَدِيقِي السَّمَكَ فِي الْبُحَيْرَةِ.",
            "en": "My friend fishes in the lake."
          },
          {
            "speaker": "narrator",
            "ar": "فِي الصَّحْرَاءِ رِمَالٌ كَثِيرَةٌ وَنَبَاتَاتٌ قَلِيلَةٌ.",
            "en": "In the desert there is a lot of sand and few plants."
          },
          {
            "speaker": "narrator",
            "ar": "الْعُشْبُ أَخْضَرُ بَعْدَ الْمَطَرِ.",
            "en": "The grass is green after the rain."
          },
          {
            "speaker": "narrator",
            "ar": "الْبَحْرُ الْأَبْيَضُ الْمُتَوَسِّطُ بَيْنَ أُورُوبَّا وَإِفْرِيقِيَا وَآسِيَا.",
            "en": "The Mediterranean Sea lies between Europe, Africa and Asia."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "ak-c11-4",
        "ar": "جَبَل",
        "en": "mountain",
        "tr": "jabal",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "madina-book2-94",
        "ar": "غَابَة",
        "en": "forest",
        "tr": "ghāba",
        "source": "Madina Book 2 · p. 5",
        "kind": "core"
      },
      {
        "id": "madina-book1-219",
        "ar": "نَهْر",
        "en": "river",
        "tr": "nahr",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-86",
        "ar": "فَلَّاح",
        "en": "farmer",
        "tr": "fallāḥ",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-91",
        "ar": "حَقْل",
        "en": "field",
        "tr": "ḥaql",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-lake",
        "ar": "بُحَيْرَة",
        "en": "lake",
        "tr": "buḥayra",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-plant",
        "ar": "نَبَات",
        "en": "plant",
        "tr": "nabāt",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak-c11-3",
        "ar": "بَحْر",
        "en": "sea",
        "tr": "baḥr",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "ak-c6-18",
        "ar": "السِّباحة",
        "en": "swimming",
        "tr": "al-sibāḥa",
        "source": "Al-Kitaab Part 1 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c12-11",
        "ar": "الرِّمَال",
        "en": "the sand",
        "tr": "ar-rimāl",
        "source": "Mango MSA · Ch. 12",
        "kind": "core"
      },
      {
        "id": "remaining-a2-hike",
        "ar": "أَتَنَزَّهُ سَيْرًا عَلَى الْأَقْدَامِ",
        "en": "I hike",
        "tr": "atanazzahu sayran ʿalā l-aqdāmi",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c12-16",
        "ar": "نُزْهَة خَلَوِيَّة",
        "en": "picnic",
        "tr": "nuzha khalawiyya",
        "source": "Mango MSA · Ch. 12",
        "kind": "core"
      },
      {
        "id": "ak2-c2-31",
        "ar": "البَحْر الأَبْيَض المُتَوَسِّط",
        "en": "The Mediterranean Sea",
        "tr": "al-baḥr al-abyaḍ al-mutawassiṭ",
        "source": "Shared Words · Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-animal",
        "ar": "حَيَوَان",
        "en": "animal",
        "tr": "ḥayawān",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book1-21",
        "ar": "طَائِر",
        "en": "bird",
        "tr": "ṭāʾir",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-camp-noun",
        "ar": "مُخَيَّم",
        "en": "camp",
        "tr": "mukhayyam",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c7-14",
        "ar": "صَحْرَاء",
        "en": "Desert",
        "tr": "ṣaḥrāʾ",
        "source": "Shared Words · Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a1-farm",
        "ar": "مَزْرَعَة",
        "en": "farm",
        "tr": "mazraʿa",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-grass",
        "ar": "عُشْب",
        "en": "grass",
        "tr": "ʿushb",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-hill",
        "ar": "تَلّ",
        "en": "hill",
        "tr": "tall",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-camp-verb",
        "ar": "أُخَيِّمُ",
        "en": "I camp",
        "tr": "ukhayyimu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-climb",
        "ar": "أَتَسَلَّقُ",
        "en": "I climb",
        "tr": "atasallaqu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-pick",
        "ar": "أَقْطِفُ",
        "en": "I pick (pluck fruit, flowers, etc.)",
        "tr": "aqṭifu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-plant",
        "ar": "أَزْرَعُ",
        "en": "I plant",
        "tr": "azraʿu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c2-37",
        "ar": "طَبِيعَة",
        "en": "Nature",
        "tr": "ṭabīʿa",
        "source": "Al-Kitaab Part 2 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "mango-c10-1",
        "ar": "الشّاطِئ",
        "en": "the beach",
        "tr": "ash-shāṭiʾ",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book1-276",
        "ar": "شَجَرَة",
        "en": "tree",
        "tr": "shajara",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-valley",
        "ar": "وَادٍ",
        "en": "valley",
        "tr": "wādin",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c10-13",
        "ar": "أَمْشِي",
        "en": "I walk",
        "tr": "amshī",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c7-18",
        "ar": "طَرِيق",
        "en": "Path, road, way",
        "tr": "ṭarīq",
        "source": "Shared Words · Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "c4-4",
        "ar": "سَمَك",
        "en": "fish",
        "tr": "samak",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "madina-book2-452",
        "ar": "أَسِيرُ",
        "en": "I walk; I travel",
        "tr": "asīru",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-rock-stone",
        "ar": "صَخْرَة",
        "en": "rock (stone)",
        "tr": "ṣakhra",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book1-251",
        "ar": "حَجَر",
        "en": "stone",
        "tr": "ḥajar",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-90",
        "ar": "زَهْرَة",
        "en": "flower",
        "tr": "zahra",
        "source": "Madina Book 2 · p. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a2-farm",
        "ar": "أَزْرَعُ الأَرْضَ",
        "en": "I farm",
        "tr": "azraʿu l-arḍa",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-farming",
        "ar": "زِرَاعَة",
        "en": "farming",
        "tr": "zirāʿa",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-camping",
        "ar": "تَخْيِيم",
        "en": "camping",
        "tr": "takhyīm",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-fish",
        "ar": "أَصْطَادُ السَّمَكَ",
        "en": "I fish",
        "tr": "aṣṭādu s-samaka",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-fishing",
        "ar": "صَيْد السَّمَك",
        "en": "fishing",
        "tr": "ṣayd as-samak",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c11-16",
        "ar": "أَسْبَحُ",
        "en": "I swim",
        "tr": "asbaḥu",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c18-28",
        "ar": "قَمْح",
        "en": "wheat",
        "tr": "qamḥ",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "remaining-a2-photograph",
        "ar": "أَلْتَقِطُ صُورَةً",
        "en": "I photograph",
        "tr": "altaqiṭu ṣūratan",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-39",
        "ar": "هُدُوء",
        "en": "calm, quiet",
        "tr": "hudūʾ",
        "source": "Madina Book 2 · p. 2",
        "kind": "core"
      },
      {
        "id": "madina-book2-40",
        "ar": "بِهُدُوءٍ",
        "en": "calmly, quietly",
        "tr": "bihudūʾin",
        "source": "Madina Book 2 · p. 2",
        "kind": "core"
      },
      {
        "id": "madina-book1-74",
        "ar": "أُورُوبَّا",
        "en": "Europe",
        "tr": "ūrubbā",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-13",
        "ar": "آسِيَا",
        "en": "Asia",
        "tr": "āsiyā",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "mango-c17-8",
        "ar": "مَاء",
        "en": "water",
        "tr": "māʾ",
        "source": "Mango MSA · Ch. 17",
        "kind": "core"
      },
      {
        "id": "madina-book1-44",
        "ar": "نَظِيف",
        "en": "clean",
        "tr": "naẓīf",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-104",
        "ar": "أَخْضَر",
        "en": "green",
        "tr": "akhḍar",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-17",
        "ar": "جَمِيل",
        "en": "beautiful",
        "tr": "jamīl",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "ak-c11-6",
        "ar": "بَيْنَ",
        "en": "between; among",
        "tr": "bayna",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c13-3",
        "ar": "يَجِبُ",
        "en": "should / must",
        "tr": "yajibu",
        "source": "Mango MSA · Ch. 13",
        "kind": "core"
      },
      {
        "id": "madina-book2-173",
        "ar": "طُول",
        "en": "length",
        "tr": "ṭūl",
        "source": "Madina Book 2 · p. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a2-top",
        "ar": "أَعْلَى / قِمَّة",
        "en": "top",
        "tr": "aʿlā / qimma",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c9-12",
        "ar": "أَجْلِسُ",
        "en": "I sit",
        "tr": "ajlisu",
        "source": "Al-Kitaab Part 1 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a1-ask",
        "ar": "أَسْأَلُ",
        "en": "I ask",
        "tr": "asʾalu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book2-411",
        "ar": "أَسْمَحُ",
        "en": "I permit",
        "tr": "asmaḥu",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      },
      {
        "id": "ak-c6-28",
        "ar": "مَتى؟",
        "en": "when?",
        "tr": "matā?",
        "source": "Al-Kitaab Part 1 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "ak-c5-15",
        "ar": "الخَريف",
        "en": "autumn",
        "tr": "al-kharīf",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c5-7",
        "ar": "مَطَر",
        "en": "rain",
        "tr": "maṭar",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "c1-11",
        "ar": "مِنْطَقَة",
        "en": "area, region",
        "tr": "minṭaqa",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c8-3",
        "ar": "أُرِيدُ",
        "en": "I want",
        "tr": "urīdu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "remaining-a2-track",
        "ar": "مَسَار",
        "en": "track",
        "tr": "masār",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-407",
        "ar": "أَمُرُّ",
        "en": "I pass",
        "tr": "amurru",
        "source": "Madina Book 2 · p. 20",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-ch22-31-nature-activities-1",
        "ar": "خَيْمَة",
        "tr": "khayma",
        "en": "tent",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-nature-activities-2",
        "ar": "مُنْقِذ",
        "tr": "munqidh",
        "en": "lifeguard; rescuer",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-nature-activities-3",
        "ar": "ظِلّ",
        "tr": "ẓill",
        "en": "shade",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-nature-activities-4",
        "ar": "مَسَار مُخَصَّص",
        "tr": "masār mukhaṣṣaṣ",
        "en": "designated trail",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-nature-activities-5",
        "ar": "مَنْظَر طَبِيعِيّ",
        "tr": "manẓar ṭabīʿiyy",
        "en": "landscape; natural view",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-nature-activities-6",
        "ar": "أُحَافِظُ عَلَى",
        "tr": "uḥāfiẓu ʿalā",
        "en": "I preserve; I take care of",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-nature-activities-7",
        "ar": "خَشَب الزَّيْتُون",
        "tr": "khashab az-zaytūn",
        "en": "olive wood",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-nature-activities-8",
        "ar": "مُخَيَّم قُرْبَ الْبُحَيْرَة",
        "tr": "mukhayyam qurba al-buḥayra",
        "en": "campsite near the lake",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-nature-activities-9",
        "ar": "خَمْسَة كِيلُومِتْرَات",
        "tr": "khamsat kīlūmitrāt",
        "en": "five kilometers",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-nature-activities-10",
        "ar": "ذَهَابًا وَإِيَابًا",
        "tr": "dhahāban wa-iyāban",
        "en": "there and back",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-nature-activities-11",
        "ar": "تَنْبُتُ",
        "tr": "tanbutu",
        "en": "it grows; sprouts",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-nature-activities-12",
        "ar": "أَقْتَرِبُ مِنْ",
        "tr": "aqtaribu min",
        "en": "I approach",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-nature-activities-13",
        "ar": "شَجَرَة زَيْتُون",
        "tr": "shajarat zaytūn",
        "en": "olive tree",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "barber",
    "title": "Barber",
    "arabic": "عِنْدَ الْحَلَّاقِ",
    "other": "Barber",
    "role": "Barber",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Making an appointment",
        "arabic": "حَجْزُ مَوْعِدٍ",
        "role": "Barber",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَرْحَبًا، هَلْ عِنْدَكَ مَوْعِدٌ شَاغِرٌ الْيَوْمَ؟",
            "en": "Hello, do you have an available appointment today?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، فِي السَّاعَةِ الثَّالِثَةِ.",
            "en": "Yes, at three o'clock."
          },
          {
            "speaker": "learner",
            "ar": "كَمْ تَسْتَغْرِقُ الْحِلَاقَةُ؟",
            "en": "How long does the haircut take?"
          },
          {
            "speaker": "other",
            "ar": "نَحْوَ نِصْفِ سَاعَةٍ.",
            "en": "About half an hour."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَشْمَلُ الْمَوْعِدُ حِلَاقَةَ اللِّحْيَةِ؟",
            "en": "Does the appointment include a beard shave?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، إِذَا أَرَدْتَ ذَلِكَ.",
            "en": "Yes, if you want that."
          }
        ]
      },
      {
        "title": "Explaining the haircut",
        "arabic": "وَصْفُ قَصَّةِ الشَّعْرِ",
        "role": "Barber",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أَقُصَّ شَعْرِي.",
            "en": "I want to get my hair cut."
          },
          {
            "speaker": "other",
            "ar": "كَيْفَ تُرِيدُ قَصَّةَ شَعْرِكَ؟",
            "en": "How would you like your haircut?"
          },
          {
            "speaker": "learner",
            "ar": "أُرِيدُهُ قَصِيرًا مِنَ الْجَانِبَيْنِ.",
            "en": "I want it short on the sides."
          },
          {
            "speaker": "other",
            "ar": "وَمِنَ الْأَعْلَى؟",
            "en": "And on top?"
          },
          {
            "speaker": "learner",
            "ar": "أُفَضِّلُ أَنْ يَبْقَى أَطْوَلَ قَلِيلًا.",
            "en": "I prefer it to remain a little longer."
          },
          {
            "speaker": "other",
            "ar": "حَسَنًا، سَأَقُصُّهُ بِالْمِقَصِّ مِنَ الْأَعْلَى.",
            "en": "Okay, I'll cut it with scissors on top."
          }
        ]
      },
      {
        "title": "Length and style",
        "arabic": "الطُّولُ وَالتَّسْرِيحَةُ",
        "role": "Barber",
        "lines": [
          {
            "speaker": "learner",
            "ar": "لَا تَقُصَّ الْكَثِيرَ مِنَ الشَّعْرِ، مِنْ فَضْلِكَ.",
            "en": "Please don't cut off too much hair."
          },
          {
            "speaker": "other",
            "ar": "هَلْ أَقُصُّ سَنْتِيمِتْرًا وَاحِدًا؟",
            "en": "Shall I cut off one centimeter?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، هَذَا كَافٍ.",
            "en": "Yes, that's enough."
          },
          {
            "speaker": "other",
            "ar": "هَلْ عِنْدَكَ صُورَةٌ لِلتَّسْرِيحَةِ الَّتِي تُرِيدُهَا؟",
            "en": "Do you have a photo of the hairstyle you want?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، هَذِهِ الصُّورَةُ عَلَى هَاتِفِي.",
            "en": "Yes, this picture is on my phone."
          },
          {
            "speaker": "other",
            "ar": "فَهِمْتُ. سَأَتَّبِعُ هَذَا الشَّكْلَ.",
            "en": "I understand. I'll follow this style."
          }
        ]
      },
      {
        "title": "Trimming the beard",
        "arabic": "تَهْذِيبُ اللِّحْيَةِ",
        "role": "Barber",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُكَ تَهْذِيبُ لِحْيَتِي أَيْضًا؟",
            "en": "Could you trim my beard too?"
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ أَنْ أَحْلِقَهَا كُلَّهَا؟",
            "en": "Do you want me to shave it all off?"
          },
          {
            "speaker": "learner",
            "ar": "لَا، أُرِيدُ أَنْ أَحْتَفِظَ بِاللِّحْيَةِ.",
            "en": "No, I want to keep my beard."
          },
          {
            "speaker": "other",
            "ar": "هَلْ أُقَصِّرُ الشَّارِبَ أَيْضًا؟",
            "en": "Shall I shorten the mustache too?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَنَظِّفِ الشَّعْرَ حَوْلَ الرَّقَبَةِ.",
            "en": "Yes, and clean up the hair around the neck."
          },
          {
            "speaker": "other",
            "ar": "سَأَسْتَخْدِمُ الْمُوسَى بِحَذَرٍ.",
            "en": "I'll use the razor carefully."
          }
        ]
      },
      {
        "title": "Washing and styling",
        "arabic": "غَسْلُ الشَّعْرِ وَتَسْرِيحُهُ",
        "role": "Barber",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُكَ أَنْ تَغْسِلَ شَعْرِي؟",
            "en": "Can you wash my hair?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، تَفَضَّلْ بِالْجُلُوسِ هُنَا.",
            "en": "Yes, please sit here."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُكَ تَجْفِيفُهُ بَعْدَ الْغَسْلِ؟",
            "en": "Can you dry it after washing?"
          },
          {
            "speaker": "other",
            "ar": "بِالطَّبْعِ. هَلْ تُرِيدُ اسْتِخْدَامَ الْفُرْشَاةِ أَمِ الْمُشْطِ؟",
            "en": "Of course. Would you like me to use the brush or the comb?"
          },
          {
            "speaker": "learner",
            "ar": "الْمُشْطَ، مِنْ فَضْلِكَ، وَلَا أُرِيدُ أَيَّ زَيْتٍ.",
            "en": "The comb, please, and I don't want any oil."
          },
          {
            "speaker": "other",
            "ar": "حَسَنًا، سَأُسَرِّحُ شَعْرَكَ.",
            "en": "Okay, I'll style your hair."
          }
        ]
      },
      {
        "title": "Checking the result and paying",
        "arabic": "فَحْصُ النَّتِيجَةِ وَالدَّفْعُ",
        "role": "Barber",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي أَنْ أَرَى شَعْرِي مِنَ الْخَلْفِ؟",
            "en": "Can I see my hair from the back?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، تَفَضَّلْ هَذِهِ الْمِرْآةَ.",
            "en": "Yes, here is this mirror."
          },
          {
            "speaker": "learner",
            "ar": "مُمْتَازٌ! هَلْ يُمْكِنُكَ تَقْصِيرُ هَذَا الْجَانِبِ قَلِيلًا؟",
            "en": "Excellent! Could you shorten this side a little?"
          },
          {
            "speaker": "other",
            "ar": "بِالطَّبْعِ. هَلْ هَكَذَا أَفْضَلُ؟",
            "en": "Of course. Is that better?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، شُكْرًا. كَمْ أَدْفَعُ؟",
            "en": "Yes, thanks. How much do I pay?"
          },
          {
            "speaker": "other",
            "ar": "عِشْرُونَ دِينَارًا لِلْحِلَاقَةِ وَاللِّحْيَةِ.",
            "en": "Twenty dinars for the haircut and beard."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَذْهَبُ إِلَى الْحَلَّاقِ مَرَّةً فِي الشَّهْرِ.",
            "en": "I go to the barber once a month."
          },
          {
            "speaker": "narrator",
            "ar": "أَحْلِقُ لِحْيَتِي فِي الصَّبَاحِ.",
            "en": "I shave my beard in the morning."
          },
          {
            "speaker": "narrator",
            "ar": "أَغْسِلُ شَعْرِي ثُمَّ أُجَفِّفُهُ.",
            "en": "I wash my hair, then I dry it."
          },
          {
            "speaker": "narrator",
            "ar": "أَنْظُرُ إِلَى وَجْهِي فِي الْمِرْآةِ.",
            "en": "I look at my face in the mirror."
          },
          {
            "speaker": "narrator",
            "ar": "شَعْرُ أَخِي أَطْوَلُ مِنْ شَعْرِي.",
            "en": "My brother's hair is longer than mine."
          },
          {
            "speaker": "narrator",
            "ar": "يَقُصُّ الْحَلَّاقُ الشَّعْرَ حَوْلَ الْأُذُنِ.",
            "en": "The barber cuts the hair around the ear."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "madina-book2-24",
        "ar": "لِحْيَة",
        "en": "beard",
        "tr": "liḥya",
        "source": "Madina Book 2 · p. 2",
        "kind": "core"
      },
      {
        "id": "madina-book2-454",
        "ar": "أَغْسِلُ",
        "en": "I wash",
        "tr": "aghsilu",
        "source": "Madina Book 2 · p. 22",
        "kind": "core"
      },
      {
        "id": "madina-book2-22",
        "ar": "حَلَّاق",
        "en": "barber",
        "tr": "ḥallāq",
        "source": "Madina Book 2 · p. 2",
        "kind": "core"
      },
      {
        "id": "madina-book2-54",
        "ar": "مُشْط",
        "en": "comb",
        "tr": "mushṭ",
        "source": "Madina Book 2 · p. 3",
        "kind": "core"
      },
      {
        "id": "madina-book2-196",
        "ar": "مِرْآة",
        "en": "mirror",
        "tr": "mirʾāh",
        "source": "Madina Book 2 · p. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c5-21",
        "ar": "شَعْر",
        "en": "Hair",
        "tr": "shaʿr",
        "source": "Al-Kitaab Part 2 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a2-brush-noun",
        "ar": "فُرْشَاة",
        "en": "brush",
        "tr": "furshāh",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-429",
        "ar": "أَحْلِقُ",
        "en": "I shave",
        "tr": "aḥliqu",
        "source": "Madina Book 2 · p. 21",
        "kind": "core"
      },
      {
        "id": "madina-book2-264",
        "ar": "مُوسَى",
        "en": "razor",
        "tr": "mūsā",
        "source": "Madina Book 2 · p. 13",
        "kind": "core"
      },
      {
        "id": "mango-c3-17",
        "ar": "قَصِير",
        "en": "short (height)",
        "tr": "qaṣīr",
        "source": "Mango MSA · Ch. 3",
        "kind": "core"
      },
      {
        "id": "mango-c3-16",
        "ar": "طَوِيل",
        "en": "tall",
        "tr": "ṭawīl",
        "source": "Mango MSA · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak-c10-28",
        "ar": "مَوْعِد",
        "en": "appointment",
        "tr": "mawʿid",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c1-8",
        "ar": "جَانِب",
        "en": "Side",
        "tr": "jānib",
        "source": "Al-Kitaab Part 2 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-11-direction",
        "ar": "نَحْو",
        "en": "direction / side / region",
        "tr": "naḥw",
        "source": "Madina Book 2",
        "kind": "core"
      },
      {
        "id": "mango-c16-25",
        "ar": "أُذُن",
        "en": "ear",
        "tr": "udhun",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "mango-c16-21",
        "ar": "رَقَبَة",
        "en": "neck",
        "tr": "raqaba",
        "source": "Mango MSA · Ch. 16",
        "kind": "core"
      },
      {
        "id": "remaining-a2-dry",
        "ar": "جَافّ / أُجَفِّفُ",
        "en": "dry / I dry (something)",
        "tr": "jāff / ujaffifu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-173",
        "ar": "طُول",
        "en": "length",
        "tr": "ṭūl",
        "source": "Madina Book 2 · p. 9",
        "kind": "core"
      },
      {
        "id": "madina-book2-362",
        "ar": "أَقْطَعُ",
        "en": "I cut",
        "tr": "aqṭaʿu",
        "source": "Madina Book 2 · p. 18",
        "kind": "core"
      },
      {
        "id": "madina-book1-44",
        "ar": "نَظِيف",
        "en": "clean",
        "tr": "naẓīf",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "mango-c5-19",
        "ar": "أَفْضَل",
        "en": "better",
        "tr": "afḍal",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c4-39",
        "ar": "بِالطَّبْع",
        "en": "of course",
        "tr": "bi-ṭ-ṭabʿ",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "c3-25",
        "ar": "صُورَة",
        "en": "picture",
        "tr": "ṣūra",
        "source": "Al-Kitaab Part 1 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "mango-c6-13",
        "ar": "يُمْكِنُنِي",
        "en": "I can",
        "tr": "yumkinunī",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c10-24",
        "ar": "اِتْبَعْ",
        "en": "follow (command, to a man)",
        "tr": "itbaʿ",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "ak2-c10-7",
        "ar": "أَتَّبِعُ",
        "en": "I follow",
        "tr": "attabiʿu",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-178",
        "ar": "هٰكَذَا",
        "en": "like this, so",
        "tr": "hākadhā",
        "source": "Madina Book 2 · p. 9",
        "kind": "core"
      },
      {
        "id": "mango-c10-29",
        "ar": "حَوْلَ",
        "en": "around",
        "tr": "ḥawla",
        "source": "Mango MSA · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c9-10",
        "ar": "ساعَة",
        "en": "hour",
        "tr": "sāʿa",
        "source": "Mango MSA · Ch. 9",
        "kind": "core"
      },
      {
        "id": "remaining-a1-keep",
        "ar": "أَحْتَفِظُ بِـ",
        "en": "I keep",
        "tr": "aḥtafiẓu bi-",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-prefer",
        "ar": "أُفَضِّلُ",
        "en": "I prefer",
        "tr": "ufaḍḍilu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-check",
        "ar": "أَتَحَقَّقُ مِنْ",
        "en": "I check",
        "tr": "ataḥaqqaqu min",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c8-3",
        "ar": "أُرِيدُ",
        "en": "I want",
        "tr": "urīdu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "ak-c8-13",
        "ar": "أُريدُ أَنْ",
        "en": "I want to",
        "tr": "urīdu an",
        "source": "Al-Kitaab Part 1 · Ch. 8",
        "kind": "core"
      },
      {
        "id": "ak-c5-22",
        "ar": "قَليلًا",
        "en": "a little",
        "tr": "qalīlan",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c7-19",
        "ar": "واحِد",
        "en": "one (١)",
        "tr": "wāḥid",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a1-ok",
        "ar": "حَسَنًا / لَا بَأْسَ",
        "en": "OK",
        "tr": "ḥasanan / lā baʾsa",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-all-right",
        "ar": "حَسَنًا",
        "en": "all right",
        "tr": "ḥasanan",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-enough",
        "ar": "كَافٍ",
        "en": "enough",
        "tr": "kāfin",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c11-3",
        "ar": "شُكْرًا",
        "en": "thanks",
        "tr": "shukran",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "ak-c10-2",
        "ar": "إِذا",
        "en": "if; when",
        "tr": "idhā",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-482",
        "ar": "الَّتِي",
        "en": "who; which (feminine singular)",
        "tr": "allatī",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      },
      {
        "id": "ak-c9-3",
        "ar": "ثُمَّ",
        "en": "then",
        "tr": "thumma",
        "source": "Al-Kitaab Part 1 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c1-1",
        "ar": "مَرْحَبًا",
        "en": "hello",
        "tr": "marḥaban",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-293",
        "ar": "مَهْلًا",
        "en": "slowly please, don't hurry",
        "tr": "mahlan",
        "source": "Madina Book 2 · p. 15",
        "kind": "core"
      },
      {
        "id": "ak2-c10-28",
        "ar": "نَتِيجَة",
        "en": "result",
        "tr": "natīja",
        "source": "Shared Words · Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-36",
        "ar": "مَشْغُول",
        "en": "busy",
        "tr": "mashghūl",
        "source": "Madina Book 2 · p. 2",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-ch22-31-barber-1",
        "ar": "حِلَاقَة",
        "tr": "ḥilāqa",
        "en": "haircut; shaving",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-2",
        "ar": "قَصَّة شَعْر",
        "tr": "qaṣṣat shaʿr",
        "en": "haircut style",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-3",
        "ar": "تَسْرِيحَة",
        "tr": "tasrīḥa",
        "en": "hairstyle",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-4",
        "ar": "مِقَصّ",
        "tr": "miqaṣṣ",
        "en": "scissors",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-5",
        "ar": "شَارِب",
        "tr": "shārib",
        "en": "mustache",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-6",
        "ar": "تَهْذِيب اللِّحْيَة",
        "tr": "tahdhīb al-liḥya",
        "en": "beard trimming",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-7",
        "ar": "أُسَرِّحُ شَعْرِي",
        "tr": "usarriḥu shaʿrī",
        "en": "I style my hair",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-8",
        "ar": "أَقُصُّ",
        "tr": "aquṣṣu",
        "en": "I cut (hair)",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-9",
        "ar": "أُقَصِّرُ",
        "tr": "uqaṣṣiru",
        "en": "I shorten",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-10",
        "ar": "أُنَظِّفُ",
        "tr": "unaẓẓifu",
        "en": "I clean",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-11",
        "ar": "حَوْلَ الرَّقَبَة",
        "tr": "ḥawla ar-raqaba",
        "en": "around the neck",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-12",
        "ar": "مِنَ الْخَلْف",
        "tr": "mina al-khalf",
        "en": "from behind",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-13",
        "ar": "مِنَ الْجَانِبَيْن",
        "tr": "mina al-jānibayn",
        "en": "from both sides",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-14",
        "ar": "مِنَ الْأَعْلَى",
        "tr": "mina al-aʿlā",
        "en": "from the top",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-15",
        "ar": "تَجْفِيف الشَّعْر",
        "tr": "tajfīf ash-shaʿr",
        "en": "hair drying",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-barber-16",
        "ar": "مَوْعِد شَاغِر",
        "tr": "mawʿid shāghir",
        "en": "available appointment",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "sending-package-mail",
    "title": "Sending a Package and Mail",
    "arabic": "إِرْسَالُ الطُّرُودِ وَالْبَرِيدِ",
    "other": "Postal clerk",
    "role": "Postal clerk",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "At the post office",
        "arabic": "فِي مَكْتَبِ الْبَرِيدِ",
        "role": "Postal clerk",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ أَنْ أُرْسِلَ رِسَالَةً إِلَى عَائِلَتِي.",
            "en": "I want to send a letter to my family."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُرِيدُ إِرْسَالَهَا دَاخِلَ الْبَلَدِ أَمْ إِلَى الْخَارِجِ؟",
            "en": "Do you want to send it within the country or abroad?"
          },
          {
            "speaker": "learner",
            "ar": "إِلَى الْوِلَايَاتِ الْمُتَّحِدَةِ.",
            "en": "To the United States."
          },
          {
            "speaker": "other",
            "ar": "هَلْ عِنْدَكَ ظَرْفٌ وَطَابَعٌ بَرِيدِيٌّ؟",
            "en": "Do you have an envelope and a stamp?"
          },
          {
            "speaker": "learner",
            "ar": "عِنْدِي ظَرْفٌ، وَلَكِنْ لَا يُوجَدُ عِنْدِي طَابَعٌ.",
            "en": "I have an envelope, but I don't have a stamp."
          },
          {
            "speaker": "other",
            "ar": "يُمْكِنُكَ شِرَاءُ الطَّابَعِ مِنْ هُنَا.",
            "en": "You can buy the stamp here."
          }
        ]
      },
      {
        "title": "Addressing a parcel",
        "arabic": "كِتَابَةُ عُنْوَانِ الطَّرْدِ",
        "role": "Postal clerk",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أُرِيدُ إِرْسَالَ هَذَا الطَّرْدِ.",
            "en": "I want to send this parcel."
          },
          {
            "speaker": "other",
            "ar": "هَلْ كَتَبْتَ عُنْوَانَ الْمُرْسَلِ إِلَيْهِ؟",
            "en": "Did you write the recipient's address?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، كَتَبْتُهُ عَلَى الصُّنْدُوقِ.",
            "en": "Yes, I wrote it on the box."
          },
          {
            "speaker": "other",
            "ar": "اُكْتُبِ الرَّمْزَ الْبَرِيدِيَّ وَاسْمَ الْمَدِينَةِ أَيْضًا.",
            "en": "Write the postal code and city name as well."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يَجِبُ أَنْ أَكْتُبَ عُنْوَانِي أَيْضًا؟",
            "en": "Do I have to write my address too?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هَذَا هُوَ مَكَانُ عُنْوَانِ الْمُرْسِلِ.",
            "en": "Yes, this is where the sender's address goes."
          }
        ]
      },
      {
        "title": "Packing and weighing",
        "arabic": "التَّغْلِيفُ وَالْوَزْنُ",
        "role": "Postal clerk",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ هَذَا الصُّنْدُوقُ مُنَاسِبٌ لِلْإِرْسَالِ؟",
            "en": "Is this box suitable for shipping?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ. مَاذَا يُوجَدُ فِي دَاخِلِهِ؟",
            "en": "Yes. What is inside it?"
          },
          {
            "speaker": "learner",
            "ar": "هَدِيَّةٌ قَابِلَةٌ لِلْكَسْرِ.",
            "en": "A fragile gift."
          },
          {
            "speaker": "other",
            "ar": "يَجِبُ تَغْلِيفُهَا جَيِّدًا. لِنَزِنِ الصُّنْدُوقَ.",
            "en": "It must be wrapped well. Let's weigh the box."
          },
          {
            "speaker": "learner",
            "ar": "كَمْ يَبْلُغُ وَزْنُهُ؟",
            "en": "How much does it weigh?"
          },
          {
            "speaker": "other",
            "ar": "كِيلُوغْرَامَيْنِ تَقْرِيبًا.",
            "en": "About two kilograms."
          }
        ]
      },
      {
        "title": "Shipping services and cost",
        "arabic": "خَدَمَاتُ الشَّحْنِ وَالتَّكْلِفَةُ",
        "role": "Postal clerk",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَا خِيَارَاتُ إِرْسَالِ هَذَا الطَّرْدِ؟",
            "en": "What options are there for sending this parcel?"
          },
          {
            "speaker": "other",
            "ar": "عِنْدَنَا بَرِيدٌ عَادِيٌّ وَبَرِيدٌ سَرِيعٌ.",
            "en": "We have ordinary mail and express mail."
          },
          {
            "speaker": "learner",
            "ar": "مَا الْفَرْقُ فِي السِّعْرِ؟",
            "en": "What's the difference in price?"
          },
          {
            "speaker": "other",
            "ar": "الْبَرِيدُ السَّرِيعُ أَغْلَى مِنَ الْبَرِيدِ الْعَادِيِّ.",
            "en": "Express mail is more expensive than ordinary mail."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي مَعْرِفَةُ وَقْتِ التَّسْلِيمِ الْمُتَوَقَّعِ؟",
            "en": "Can I know the expected delivery time?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، سَأَتَحَقَّقُ مِنْهُ حَسَبَ الْوِجْهَةِ.",
            "en": "Yes, I will check it based on the destination."
          }
        ]
      },
      {
        "title": "International documentation",
        "arabic": "وَثَائِقُ الْبَرِيدِ الدَّوْلِيِّ",
        "role": "Postal clerk",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ أَحْتَاجُ إِلَى مَلْءِ اسْتِمَارَةٍ؟",
            "en": "Do I need to fill out a form?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، اُكْتُبْ مُحْتَوَيَاتِ الطَّرْدِ وَقِيمَتَهَا.",
            "en": "Yes, write the contents of the parcel and their value."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ أَذْكُرُ أَنَّهُ هَدِيَّةٌ؟",
            "en": "Should I mention that it is a gift?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، ثُمَّ وَقِّعْ فِي أَسْفَلِ الِاسْتِمَارَةِ.",
            "en": "Yes, then sign at the bottom of the form."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تُوجَدُ وُثَائِقُ أُخْرَى مَطْلُوبَةٌ؟",
            "en": "Are any other documents required?"
          },
          {
            "speaker": "other",
            "ar": "سَأُرَاجِعُ الْمَتَطَلَّبَاتِ لِهَذِهِ الْوِجْهَةِ.",
            "en": "I'll review the requirements for this destination."
          }
        ]
      },
      {
        "title": "Tracking and delivery",
        "arabic": "تَتَبُّعُ الطَّرْدِ وَالتَّسْلِيمُ",
        "role": "Postal clerk",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ يُمْكِنُنِي تَتَبُّعُ الطَّرْدِ بَعْدَ إِرْسَالِهِ؟",
            "en": "Can I track the parcel after sending it?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هَذَا رَقْمُ التَّتَبُّعِ عَلَى الْإِيصَالِ.",
            "en": "Yes, here is the tracking number on the receipt."
          },
          {
            "speaker": "learner",
            "ar": "كَيْفَ أَعْرِفُ أَنَّهُ وَصَلَ؟",
            "en": "How do I know that it has arrived?"
          },
          {
            "speaker": "other",
            "ar": "تَحَقَّقْ مِنْ حَالَةِ الطَّرْدِ عَلَى الْمَوْقِعِ الْإِلِكْتُرُونِيِّ.",
            "en": "Check the parcel's status on the website."
          },
          {
            "speaker": "learner",
            "ar": "مَاذَا أَفْعَلُ إِذَا لَمْ يَصِلْ؟",
            "en": "What do I do if it doesn't arrive?"
          },
          {
            "speaker": "other",
            "ar": "اِتَّصِلْ بِنَا وَأَعْطِنَا رَقْمَ التَّتَبُّعِ.",
            "en": "Contact us and give us the tracking number."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "ضَعِ الرِّسَالَةَ فِي الظَّرْفِ.",
            "en": "Put the letter in the envelope."
          },
          {
            "speaker": "narrator",
            "ar": "أُرْسِلُ هَدِيَّةً بِالْبَرِيدِ إِلَى صَدِيقِي.",
            "en": "I mail a gift to my friend."
          },
          {
            "speaker": "narrator",
            "ar": "يَزِنُ الْمُوَظَّفُ الطَّرْدَ فِي مَكْتَبِ الْبَرِيدِ.",
            "en": "The employee weighs the parcel in the post office."
          },
          {
            "speaker": "narrator",
            "ar": "أَحْتَفِظُ بِالْإِيصَالِ وَأُرَاجِعُ رَقْمَ التَّتَبُّعِ.",
            "en": "I keep the receipt and check the tracking number."
          },
          {
            "speaker": "narrator",
            "ar": "يُوصِلُ الْمُوَظَّفُ الطَّرْدَ إِلَى الْعُنْوَانِ الْمَكْتُوبِ.",
            "en": "The employee delivers the parcel to the written address."
          },
          {
            "speaker": "narrator",
            "ar": "أَحْصُلُ عَلَى رِسَالَةٍ مِنْ عَائِلَتِي.",
            "en": "I receive a letter from my family."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "mango-c5-44",
        "ar": "الْبَرِيد",
        "en": "mail",
        "tr": "al-barīd",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "madina-book2-77",
        "ar": "ظَرْف",
        "en": "envelope",
        "tr": "ẓarf",
        "source": "Madina Book 2 · p. 4",
        "kind": "core"
      },
      {
        "id": "ak2-c9-67",
        "ar": "أُوصِلُ",
        "en": "I bring; I deliver; I take someone or something to",
        "tr": "ūṣilu",
        "source": "Al-Kitaab Part 2 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "ak-c6-4",
        "ar": "أَحْصُلُ عَلى",
        "en": "I obtain; receive",
        "tr": "aḥṣulu ʿalā",
        "source": "Al-Kitaab Part 1 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "remaining-a2-stamp",
        "ar": "طَابَع بَرِيدِيّ",
        "en": "stamp",
        "tr": "ṭābaʿ barīdī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "c1-12",
        "ar": "عُنْوَان",
        "en": "address",
        "tr": "ʿunwān",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-box",
        "ar": "صُنْدُوق",
        "en": "box",
        "tr": "ṣundūq",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "c3-24",
        "ar": "رِسَالَة",
        "en": "letter",
        "tr": "risāla",
        "source": "Al-Kitaab Part 1 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "remaining-a1-form-noun",
        "ar": "اِسْتِمَارَة",
        "en": "form (document)",
        "tr": "istimāra",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c3-34",
        "ar": "أُرْسِلُ",
        "en": "I send",
        "tr": "ursilu",
        "source": "Shared Words · Al-Kitaab Part 2 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "madina-book2-251",
        "ar": "مَكْتَبُ الْبَرِيدِ",
        "en": "post office",
        "tr": "maktabu l-barīdi",
        "source": "Madina Book 2 · p. 13",
        "kind": "core"
      },
      {
        "id": "remaining-a2-sign-verb",
        "ar": "أُوَقِّعُ",
        "en": "I sign",
        "tr": "uwaqqiʿu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-455",
        "ar": "أَزِنُ",
        "en": "I weigh",
        "tr": "azinu",
        "source": "Madina Book 2 · p. 22",
        "kind": "core"
      },
      {
        "id": "remaining-a2-weight",
        "ar": "وَزْن",
        "en": "weight",
        "tr": "wazn",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "c2-8",
        "ar": "مُوَظَّف",
        "en": "employee",
        "tr": "muwaẓẓaf",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "c3-19",
        "ar": "عَائِلَة",
        "en": "extended family",
        "tr": "ʿāʾila",
        "source": "Al-Kitaab Part 1 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "mango-c6-13",
        "ar": "يُمْكِنُنِي",
        "en": "I can",
        "tr": "yumkinunī",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c13-3",
        "ar": "يَجِبُ",
        "en": "should / must",
        "tr": "yajibu",
        "source": "Mango MSA · Ch. 13",
        "kind": "core"
      },
      {
        "id": "remaining-a2-bottom",
        "ar": "أَسْفَل / سُفْلِيّ",
        "en": "bottom",
        "tr": "asfal / suflī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a1-out",
        "ar": "إِلَى الْخَارِج",
        "en": "out",
        "tr": "ilā l-khārij",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c4-6",
        "ar": "الْوِلايات الْمُتَّحِدَة",
        "en": "United States",
        "tr": "al-wilāyāt al-muttaḥida",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "mango-c4-34",
        "ar": "مَدِينَة",
        "en": "city",
        "tr": "madīna",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "c2-13",
        "ar": "بَلَد",
        "en": "country",
        "tr": "balad",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "c4-12",
        "ar": "صَديق",
        "en": "friend",
        "tr": "ṣadīq",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a2-mention",
        "ar": "أَذْكُرُ",
        "en": "I mention",
        "tr": "adhkuru",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c19-1",
        "ar": "أَحْتَاجُ",
        "en": "I need",
        "tr": "aḥtāju",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "c4-43",
        "ar": "كَتَبْتُ",
        "en": "I wrote",
        "tr": "katabtu",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "ak-c10-2",
        "ar": "إِذا",
        "en": "if; when",
        "tr": "idhā",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a2-option",
        "ar": "خِيَار",
        "en": "option",
        "tr": "khiyār",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-symbol",
        "ar": "رَمْز",
        "en": "symbol",
        "tr": "ramz",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c9-3",
        "ar": "ثُمَّ",
        "en": "then",
        "tr": "thumma",
        "source": "Al-Kitaab Part 1 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "ak-c5-19",
        "ar": "جَيِّدًا",
        "en": "well",
        "tr": "jayyidan",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c14-17",
        "ar": "هَدِيَّة",
        "en": "gift",
        "tr": "hadiyya",
        "source": "Mango MSA · Ch. 14",
        "kind": "core"
      },
      {
        "id": "c4-22",
        "ar": "أَكْتُبُ",
        "en": "I write",
        "tr": "aktubu",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a1-fill",
        "ar": "أَمْلَأُ",
        "en": "I fill",
        "tr": "amlaʾu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-check",
        "ar": "أَتَحَقَّقُ مِنْ",
        "en": "I check",
        "tr": "ataḥaqqaqu min",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-keep",
        "ar": "أَحْتَفِظُ بِـ",
        "en": "I keep",
        "tr": "aḥtafiẓu bi-",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a1-post",
        "ar": "أُرْسِلُ بِالْبَرِيدِ",
        "en": "I post (send by mail)",
        "tr": "ursilu bi-l-barīdi",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-mail",
        "ar": "أُرْسِلُ بِالْبَرِيدِ",
        "en": "I mail",
        "tr": "ursilu bi-l-barīdi",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-document",
        "ar": "وَثِيقَة",
        "en": "document",
        "tr": "wathīqa",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-review-verb",
        "ar": "أُرَاجِعُ",
        "en": "I review",
        "tr": "urājiʿu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c8-7",
        "ar": "دُوَلِيّ",
        "en": "international",
        "tr": "duwalī",
        "source": "Al-Kitaab Part 1 · Ch. 8",
        "kind": "core"
      },
      {
        "id": "remaining-a1-carry",
        "ar": "أَحْمِلُ",
        "en": "I carry",
        "tr": "aḥmilu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-pack",
        "ar": "أَحْزِمُ",
        "en": "I pack (luggage)",
        "tr": "aḥzimu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c7-56",
        "ar": "مَعْلُومَات",
        "en": "Information",
        "tr": "maʿlūmāt",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "mango-c7-12",
        "ar": "السِّعْر",
        "en": "the price",
        "tr": "as-siʿr",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "mango-c5-19",
        "ar": "أَفْضَل",
        "en": "better",
        "tr": "afḍal",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c11-21",
        "ar": "غالٍ",
        "en": "expensive",
        "tr": "ghālin",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c8-3",
        "ar": "أُرِيدُ",
        "en": "I want",
        "tr": "urīdu",
        "source": "Mango MSA · Ch. 8",
        "kind": "core"
      },
      {
        "id": "mango-c6-17",
        "ar": "تَقْرِيبًا",
        "en": "almost",
        "tr": "taqrīban",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "remaining-a2-carefully",
        "ar": "بِحَذَر",
        "en": "carefully",
        "tr": "biḥadhar",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c4-39",
        "ar": "بِالطَّبْع",
        "en": "of course",
        "tr": "bi-ṭ-ṭabʿ",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a1-ask",
        "ar": "أَسْأَلُ",
        "en": "I ask",
        "tr": "asʾalu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak2-c7-27",
        "ar": "قِيمَة",
        "en": "Value",
        "tr": "qīma",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "madina-book2-244",
        "ar": "وَرَقَة",
        "en": "piece of paper",
        "tr": "waraqa",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-ch22-31-sending-package-mail-1",
        "ar": "طَرْد",
        "tr": "ṭard",
        "en": "parcel; package",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-2",
        "ar": "مُرْسِل",
        "tr": "mursil",
        "en": "sender",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-3",
        "ar": "مُرْسَل إِلَيْهِ",
        "tr": "mursal ilayhi",
        "en": "recipient",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-4",
        "ar": "رَمْز بَرِيدِيّ",
        "tr": "ramz barīdiyy",
        "en": "postal code",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-5",
        "ar": "شَحْن",
        "tr": "shaḥn",
        "en": "shipping",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-6",
        "ar": "بَرِيد سَرِيع",
        "tr": "barīd sarīʿ",
        "en": "express mail",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-7",
        "ar": "تَسْلِيم",
        "tr": "taslīm",
        "en": "delivery",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-8",
        "ar": "رَقْم التَّتَبُّع",
        "tr": "raqm at-tatabbuʿ",
        "en": "tracking number",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-9",
        "ar": "مُحْتَوَيَات الطَّرْد",
        "tr": "muḥtawayāt aṭ-ṭard",
        "en": "parcel contents",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-10",
        "ar": "وِجْهَة",
        "tr": "wijha",
        "en": "destination",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-11",
        "ar": "إِيصَال",
        "tr": "īṣāl",
        "en": "receipt",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-12",
        "ar": "بَرِيد عَادِيّ",
        "tr": "barīd ʿādiyy",
        "en": "ordinary mail",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-13",
        "ar": "تَتَبُّع",
        "tr": "tatabbuʿ",
        "en": "tracking",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-14",
        "ar": "مَتَطَلَّبَات",
        "tr": "mutaṭallabāt",
        "en": "requirements",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-15",
        "ar": "مَلْء اسْتِمَارَة",
        "tr": "malʾ istimāra",
        "en": "filling out a form",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-sending-package-mail-16",
        "ar": "وَقْت التَّسْلِيم",
        "tr": "waqt at-taslīm",
        "en": "delivery time",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "natural-disasters",
    "title": "Natural Disasters",
    "arabic": "الْكَوَارِثُ الطَّبِيعِيَّةُ",
    "other": "Local resident / official",
    "role": "Local resident / official",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Understanding an alert",
        "arabic": "فَهْمُ التَّحْذِيرِ",
        "role": "Local resident / official",
        "lines": [
          {
            "speaker": "learner",
            "ar": "وَصَلَنِي إِشْعَارٌ طَارِئٌ عَلَى هَاتِفِي.",
            "en": "I received an emergency notification on my phone."
          },
          {
            "speaker": "other",
            "ar": "هُوَ تَحْذِيرٌ مِنْ عَاصِفَةٍ شَدِيدَةٍ.",
            "en": "It's a warning about a severe storm."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هُنَاكَ خَطَرٌ عَلَى هَذِهِ الْمِنْطَقَةِ؟",
            "en": "Is there a danger to this area?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، تَابِعِ التَّعْلِيمَاتِ الرَّسْمِيَّةَ.",
            "en": "Yes, follow the official instructions."
          },
          {
            "speaker": "learner",
            "ar": "أَيْنَ أَجِدُ الْمَعْلُومَاتِ الْجَدِيدَةَ؟",
            "en": "Where do I find the new information?"
          },
          {
            "speaker": "other",
            "ar": "عَلَى الْمَوْقِعِ الرَّسْمِيِّ لِلسُّلُطَاتِ الْمَحَلِّيَّةِ.",
            "en": "On the official website of the local authorities."
          }
        ]
      },
      {
        "title": "After an earthquake",
        "arabic": "بَعْدَ الزِّلْزَالِ",
        "role": "Local resident / official",
        "lines": [
          {
            "speaker": "learner",
            "ar": "شَعَرْتُ بِاهْتِزَازٍ قَوِيٍّ. مَاذَا حَدَثَ؟",
            "en": "I felt a strong shaking. What happened?"
          },
          {
            "speaker": "other",
            "ar": "حَدَثَ زِلْزَالٌ فِي الْمِنْطَقَةِ.",
            "en": "An earthquake occurred in the area."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تَضَرَّرَتْ هَذِهِ الْبِنَايَةُ؟",
            "en": "Was this building damaged?"
          },
          {
            "speaker": "other",
            "ar": "لَا أَعْرِفُ. نَنْتَظِرُ تَعْلِيمَاتِ السُّلُطَاتِ.",
            "en": "I don't know. We are waiting for instructions from the authorities."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ يُوجَدُ أَحَدٌ مُصَابٌ هُنَا؟",
            "en": "Is anyone injured here?"
          },
          {
            "speaker": "other",
            "ar": "وَصَلَ فَرِيقُ الْإِنْقَاذِ إِلَى الْمَكَانِ.",
            "en": "The rescue team has arrived at the location."
          }
        ]
      },
      {
        "title": "Flooding and road closures",
        "arabic": "الْفَيَضَانَاتُ وَإِغْلَاقُ الطُّرُقِ",
        "role": "Local resident / official",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ هَذَا الطَّرِيقُ مَفْتُوحٌ؟",
            "en": "Is this road open?"
          },
          {
            "speaker": "other",
            "ar": "لَا، غَمَرَتِ الْمِيَاهُ جُزْءًا مِنَ الطَّرِيقِ.",
            "en": "No, water has flooded part of the road."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هَذَا بِسَبَبِ الْمَطَرِ الْغَزِيرِ؟",
            "en": "Is this because of the heavy rain?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، حَدَثَ فَيَضَانٌ فِي هَذِهِ الْمِنْطَقَةِ.",
            "en": "Yes, a flood happened in this area."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هُنَاكَ طَرِيقٌ آمِنٌ آخَرُ؟",
            "en": "Is there another safe road?"
          },
          {
            "speaker": "other",
            "ar": "اِسْأَلِ السُّلُطَاتِ عَنِ الطُّرُقِ الْمَفْتُوحَةِ.",
            "en": "Ask the authorities about open roads."
          }
        ]
      },
      {
        "title": "Evacuation and shelter",
        "arabic": "الْإِخْلَاءُ وَالْمَأْوَى",
        "role": "Local resident / official",
        "lines": [
          {
            "speaker": "learner",
            "ar": "قَالُوا إِنَّهُ يَجِبُ إِخْلَاءُ هَذِهِ الْمِنْطَقَةِ.",
            "en": "They said this area must be evacuated."
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هَذَا مَا جَاءَ فِي التَّحْذِيرِ الرَّسْمِيِّ.",
            "en": "Yes, that's what the official warning said."
          },
          {
            "speaker": "learner",
            "ar": "أَيْنَ يُوجَدُ الْمَأْوَى الْمُخَصَّصُ لِلسُّكَّانِ؟",
            "en": "Where is the designated shelter for residents?"
          },
          {
            "speaker": "other",
            "ar": "فِي الْمَرْكَزِ الَّذِي حَدَّدَتْهُ السُّلُطَاتُ.",
            "en": "At the center designated by the authorities."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هُنَاكَ وَسِيلَةُ نَقْلٍ لِلْأُسَرِ؟",
            "en": "Is transportation available for families?"
          },
          {
            "speaker": "other",
            "ar": "سَأَسْأَلُ عَنِ الْمُسَاعَدَةِ الْمُتَاحَةِ.",
            "en": "I will ask about the available assistance."
          }
        ]
      },
      {
        "title": "Reporting damage and outages",
        "arabic": "الْإِبْلَاغُ عَنِ الْأَضْرَارِ وَالِانْقِطَاعِ",
        "role": "Local resident / official",
        "lines": [
          {
            "speaker": "learner",
            "ar": "اِنْقَطَعَتِ الْكَهْرَبَاءُ فِي الْفُنْدُقِ.",
            "en": "The power went out at the hotel."
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، هُنَاكَ أَضْرَارٌ فِي الْمِنْطَقَةِ.",
            "en": "Yes, there is damage in the area."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ تَعْمَلُ شَبَكَةُ الْمِيَاهِ؟",
            "en": "Is the water supply working?"
          },
          {
            "speaker": "other",
            "ar": "لَا نَعْرِفُ بَعْدُ.",
            "en": "We don't know yet."
          },
          {
            "speaker": "learner",
            "ar": "مَنْ أَتَّصِلُ بِهِ لِلْإِبْلَاغِ عَنِ الْمُشْكِلَةِ؟",
            "en": "Who do I contact to report the problem?"
          },
          {
            "speaker": "other",
            "ar": "اتَّصِلْ بِإِدَارَةِ الْفُنْدُقِ وَتَابِعِ الْإِعْلَانَاتِ الرَّسْمِيَّةَ.",
            "en": "Contact hotel management and follow official announcements."
          }
        ]
      },
      {
        "title": "Checking on people",
        "arabic": "الِاطْمِئْنَانُ عَلَى النَّاسِ",
        "role": "Local resident / official",
        "lines": [
          {
            "speaker": "learner",
            "ar": "أَنَا قَلِقٌ عَلَى صَدِيقِي. لَمْ يُجِبْ عَلَى هَاتِفِهِ.",
            "en": "I'm worried about my friend. He hasn't answered his phone."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تَعْرِفُ عُنْوَانَهُ؟",
            "en": "Do you know his address?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، وَأَعْرِفُ اسْمَهُ الْكَامِلَ.",
            "en": "Yes, and I know his full name."
          },
          {
            "speaker": "other",
            "ar": "أَعْطِ هَذِهِ الْمَعْلُومَاتِ لِلْجِهَةِ الْمَسْؤُولَةِ.",
            "en": "Give this information to the responsible authority."
          },
          {
            "speaker": "learner",
            "ar": "هَلْ هُنَاكَ أَشْخَاصٌ مَفْقُودُونَ؟",
            "en": "Are there people missing?"
          },
          {
            "speaker": "other",
            "ar": "سَنَنْتَظِرُ الْمَعْلُومَاتِ الْمُؤَكَّدَةَ.",
            "en": "We will wait for confirmed information."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "الزِّلْزَالُ وَالْفَيَضَانُ كَارِثَتَانِ طَبِيعِيَّتَانِ.",
            "en": "An earthquake and a flood are two natural disasters."
          },
          {
            "speaker": "narrator",
            "ar": "تُسَبِّبُ الْعَوَاصِفُ الشَّدِيدَةُ أَضْرَارًا.",
            "en": "Severe storms cause damage."
          },
          {
            "speaker": "narrator",
            "ar": "دَمَّرَتِ الْعَاصِفَةُ بَعْضَ الْمَبَانِي.",
            "en": "The storm destroyed some buildings."
          },
          {
            "speaker": "narrator",
            "ar": "يُسَاعِدُ فَرِيقُ الْإِنْقَاذِ السُّكَّانَ.",
            "en": "The rescue team helps the residents."
          },
          {
            "speaker": "narrator",
            "ar": "أَخَافُ عَلَى عَائِلَتِي وَأُرِيدُ الِاطْمِئْنَانَ عَلَيْهَا.",
            "en": "I worry about my family and want to check that they are okay."
          },
          {
            "speaker": "narrator",
            "ar": "مِنَ الْمُهِمِّ أَنْ نَفْهَمَ التَّعْلِيمَاتِ وَنَتَّبِعَهَا.",
            "en": "It is important to understand and follow the instructions."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "remaining-a2-storm-noun",
        "ar": "عَاصِفَة",
        "en": "storm",
        "tr": "ʿāṣifa",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c5-13",
        "ar": "أَخَافُ عَلَى",
        "en": "I am afraid for someone",
        "tr": "akhāfu ʿalā",
        "source": "Al-Kitaab Part 2 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "remaining-a2-disaster",
        "ar": "كَارِثَة",
        "en": "disaster",
        "tr": "kāritha",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-electricity",
        "ar": "كَهْرَبَاء",
        "en": "electricity",
        "tr": "kahrabāʾ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c17-8",
        "ar": "مَاء",
        "en": "water",
        "tr": "māʾ",
        "source": "Mango MSA · Ch. 17",
        "kind": "core"
      },
      {
        "id": "remaining-a2-hurt",
        "ar": "أُؤْلِمُ / مُصَاب",
        "en": "I hurt (cause pain) / hurt (injured)",
        "tr": "uʾlimu / muṣāb",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-danger",
        "ar": "خَطَر",
        "en": "danger",
        "tr": "khaṭar",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-378",
        "ar": "أَخَافُ",
        "en": "I fear; I am afraid",
        "tr": "akhāfu",
        "source": "Madina Book 2 · p. 19",
        "kind": "core"
      },
      {
        "id": "ak-c8-14",
        "ar": "أُساعِدُ",
        "en": "I help",
        "tr": "usāʿidu",
        "source": "Al-Kitaab Part 1 · Ch. 8",
        "kind": "core"
      },
      {
        "id": "remaining-a2-safe",
        "ar": "آمِن",
        "en": "safe",
        "tr": "āmin",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c14-16",
        "ar": "حَدَث",
        "en": "event",
        "tr": "ḥadath",
        "source": "Mango MSA · Ch. 14",
        "kind": "core"
      },
      {
        "id": "c2-1",
        "ar": "أُسْرَة",
        "en": "family",
        "tr": "usra",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-formal",
        "ar": "رَسْمِيّ",
        "en": "formal",
        "tr": "rasmī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-population",
        "ar": "سُكَّان",
        "en": "population",
        "tr": "sukkān",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c13-3",
        "ar": "يَجِبُ",
        "en": "should / must",
        "tr": "yajibu",
        "source": "Mango MSA · Ch. 13",
        "kind": "core"
      },
      {
        "id": "madina-book2-323",
        "ar": "فَرِيق",
        "en": "team",
        "tr": "farīq",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      },
      {
        "id": "c1-11",
        "ar": "مِنْطَقَة",
        "en": "area, region",
        "tr": "minṭaqa",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "ak2-c7-18",
        "ar": "طَرِيق",
        "en": "Path, road, way",
        "tr": "ṭarīq",
        "source": "Shared Words · Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "remaining-a2-instruction",
        "ar": "تَعْلِيمَة / تَعْلِيمَات",
        "en": "instruction",
        "tr": "taʿlīma / taʿlīmāt",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c5-28",
        "ar": "بِسَبَبِ",
        "en": "because of",
        "tr": "bi-sababi",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "madina-book2-58",
        "ar": "كَامِل",
        "en": "complete",
        "tr": "kāmil",
        "source": "Madina Book 2 · p. 3",
        "kind": "core"
      },
      {
        "id": "c3-19",
        "ar": "عَائِلَة",
        "en": "extended family",
        "tr": "ʿāʾila",
        "source": "Al-Kitaab Part 1 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "c4-12",
        "ar": "صَديق",
        "en": "friend",
        "tr": "ṣadīq",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "remaining-a2-worry",
        "ar": "أَقْلَقُ",
        "en": "I worry",
        "tr": "aqlaqu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c5-29",
        "ar": "مُهِمّ",
        "en": "Important",
        "tr": "muhimm",
        "source": "Al-Kitaab Part 2 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak2-c9-40",
        "ar": "وَسِيلَة",
        "en": "means; way",
        "tr": "wasīla",
        "source": "Shared Words · Al-Kitaab Part 2 · Ch. 9",
        "kind": "core"
      },
      {
        "id": "mango-c6-5",
        "ar": "جَدِيد",
        "en": "new",
        "tr": "jadīd",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "remaining-a2-notice",
        "ar": "إِشْعَار",
        "en": "notice (announcement)",
        "tr": "ishʿār",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "madina-book2-259",
        "ar": "إِعْلَان",
        "en": "public announcement",
        "tr": "iʿlān",
        "source": "Madina Book 2 · p. 13",
        "kind": "core"
      },
      {
        "id": "ak-c5-7",
        "ar": "مَطَر",
        "en": "rain",
        "tr": "maṭar",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "madina-book1-253",
        "ar": "قَوِيّ",
        "en": "strong",
        "tr": "qawī",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "madina-book2-484",
        "ar": "الَّذِي",
        "en": "who; which (masculine singular)",
        "tr": "alladhī",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-worried",
        "ar": "قَلِق",
        "en": "worried",
        "tr": "qaliq",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-yet",
        "ar": "بَعْدُ",
        "en": "yet (in questions and negatives)",
        "tr": "baʿdu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c7-56",
        "ar": "مَعْلُومَات",
        "en": "Information",
        "tr": "maʿlūmāt",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "ak-c11-22",
        "ar": "فُنْدُق",
        "en": "hotel",
        "tr": "funduq",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "remaining-a1-ask",
        "ar": "أَسْأَلُ",
        "en": "I ask",
        "tr": "asʾalu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "mango-c19-17",
        "ar": "أَتَّصِلُ",
        "en": "I call",
        "tr": "attaṣilu",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "remaining-a2-cause",
        "ar": "أُسَبِّبُ",
        "en": "I cause",
        "tr": "usabbibu",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "mango-c5-46",
        "ar": "هاتِف",
        "en": "phone",
        "tr": "hātif",
        "source": "Mango MSA · Ch. 5",
        "kind": "core"
      },
      {
        "id": "c1-28",
        "ar": "أينَ",
        "en": "where?",
        "tr": "ayna?",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "ak2-c5-6",
        "ar": "جُزْء مِنْ",
        "en": "Part (of)",
        "tr": "juzʾ min",
        "source": "Al-Kitaab Part 2 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "mango-c19-24",
        "ar": "أُنْقِذُ",
        "en": "I save / rescue",
        "tr": "unqidhu",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "mango-c19-18",
        "ar": "مَفْقُود",
        "en": "missing",
        "tr": "mafqūd",
        "source": "Mango MSA · Ch. 19",
        "kind": "core"
      },
      {
        "id": "mango-c20-1",
        "ar": "حَالَة طَارِئَة",
        "en": "emergency",
        "tr": "ḥāla ṭāriʾa",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-4",
        "ar": "أُصَابُ",
        "en": "I am injured / get injured",
        "tr": "uṣābu",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "mango-c20-14",
        "ar": "إِسْعَاف",
        "en": "first aid / emergency medical assistance",
        "tr": "isʿāf",
        "source": "Mango MSA · Ch. 20",
        "kind": "core"
      },
      {
        "id": "remaining-a2-destroy",
        "ar": "أُدَمِّرُ",
        "en": "I destroy",
        "tr": "udammiru",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-report",
        "ar": "أُبَلِّغُ عَنْ",
        "en": "I report",
        "tr": "uballighu ʿan",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "remaining-a2-protect",
        "ar": "أَحْمِي",
        "en": "I protect",
        "tr": "aḥmī",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak2-c10-7",
        "ar": "أَتَّبِعُ",
        "en": "I follow",
        "tr": "attabiʿu",
        "source": "Al-Kitaab Part 2 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "remaining-a1-wait",
        "ar": "أَنْتَظِرُ",
        "en": "I wait",
        "tr": "antaẓiru",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "ak-c8-34",
        "ar": "مُسَاعَدَة",
        "en": "helping; assistance",
        "tr": "musāʿada",
        "source": "Al-Kitaab Part 1 · Ch. 8",
        "kind": "core"
      },
      {
        "id": "c1-12",
        "ar": "عُنْوَان",
        "en": "address",
        "tr": "ʿunwān",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "c3-30",
        "ar": "أَعْرِفُ",
        "en": "I know",
        "tr": "aʿrifu",
        "source": "Al-Kitaab Part 1 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak-c5-25",
        "ar": "أَشْعُرُ بِـ",
        "en": "I feel; experience",
        "tr": "ashʿuru bi-",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak2-c6-36",
        "ar": "أُحِسُّ",
        "en": "I feel",
        "tr": "uḥissu",
        "source": "Al-Kitaab Part 2 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "madina-book2-335",
        "ar": "أَصِلُ",
        "en": "I arrive",
        "tr": "aṣilu",
        "source": "Shared Words · Madina Book 2",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-ch22-31-natural-disasters-1",
        "ar": "زِلْزَال",
        "tr": "zilzāl",
        "en": "earthquake",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-2",
        "ar": "فَيَضَان",
        "tr": "fayaḍān",
        "en": "flood",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-3",
        "ar": "تَحْذِير",
        "tr": "taḥdhīr",
        "en": "warning",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-4",
        "ar": "إِخْلَاء",
        "tr": "ikhlāʾ",
        "en": "evacuation",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-5",
        "ar": "مَأْوًى",
        "tr": "maʾwā",
        "en": "shelter",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-6",
        "ar": "أَضْرَار",
        "tr": "aḍrār",
        "en": "damage",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-7",
        "ar": "فَرِيق الْإِنْقَاذ",
        "tr": "farīq al-inqādh",
        "en": "rescue team",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-8",
        "ar": "اهْتِزَاز",
        "tr": "ihtizāz",
        "en": "shaking",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-9",
        "ar": "تَضَرُّر",
        "tr": "taḍarrur",
        "en": "being damaged",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-10",
        "ar": "مَعْلُومَات مُؤَكَّدَة",
        "tr": "maʿlūmāt muʾakkada",
        "en": "confirmed information",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-11",
        "ar": "سُلُطَات مَحَلِّيَّة",
        "tr": "suluṭāt maḥalliyya",
        "en": "local authorities",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-12",
        "ar": "إِشْعَار طَارِئ",
        "tr": "ishʿār ṭāriʾ",
        "en": "emergency alert",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-13",
        "ar": "مَطَر غَزِير",
        "tr": "maṭar ghazīr",
        "en": "heavy rain",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-14",
        "ar": "أَغْمُرُ",
        "tr": "aghmuru",
        "en": "I flood; submerge",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-15",
        "ar": "انْقِطَاع الْكَهْرَبَاء",
        "tr": "inqiṭāʿ al-kahrabāʾ",
        "en": "power outage",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-16",
        "ar": "إِغْلَاق الطُّرُق",
        "tr": "ighlāq aṭ-ṭuruq",
        "en": "road closures",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-17",
        "ar": "الِاطْمِئْنَان عَلَى",
        "tr": "al-iṭmiʾnān ʿalā",
        "en": "checking on someone",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-natural-disasters-18",
        "ar": "جِهَة مَسْؤُولَة",
        "tr": "jiha masʾūla",
        "en": "responsible authority",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  },
  {
    "id": "small-talk",
    "title": "Small Talk",
    "arabic": "الْحَدِيثُ الْوُدِّيُّ",
    "other": "New acquaintance",
    "role": "New acquaintance",
    "partnerVoice": "male",
    "sections": [
      {
        "title": "Greetings and introductions",
        "arabic": "التَّحِيَّاتُ وَالتَّعَارُفُ",
        "role": "New acquaintance",
        "lines": [
          {
            "speaker": "learner",
            "ar": "صَبَاحُ الْخَيْرِ! كَيْفَ حَالُكَ؟",
            "en": "Good morning! How are you?"
          },
          {
            "speaker": "other",
            "ar": "بِخَيْرٍ، شُكْرًا. وَأَنْتَ؟",
            "en": "Fine, thank you. And you?"
          },
          {
            "speaker": "learner",
            "ar": "الْحَمْدُ لِلَّهِ، أَنَا بِخَيْرٍ. اِسْمِي آدَم.",
            "en": "Thank God, I am fine. My name is Adam."
          },
          {
            "speaker": "other",
            "ar": "أَهْلًا يَا آدَم! اِسْمِي أَحْمَد.",
            "en": "Hello, Adam! My name is Ahmad."
          },
          {
            "speaker": "learner",
            "ar": "سَعِدْتُ بِلِقَائِكَ.",
            "en": "Nice to meet you."
          },
          {
            "speaker": "other",
            "ar": "وَأَنَا سَعِدْتُ بِلِقَائِكَ أَيْضًا.",
            "en": "Nice to meet you too."
          }
        ]
      },
      {
        "title": "Where we are from",
        "arabic": "مِنْ أَيْنَ نَحْنُ",
        "role": "New acquaintance",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مِنْ أَيْنَ أَنْتَ؟",
            "en": "Where are you from?"
          },
          {
            "speaker": "other",
            "ar": "أَنَا مِنْ عَمَّانَ. وَأَنْتَ؟",
            "en": "I'm from Amman. And you?"
          },
          {
            "speaker": "learner",
            "ar": "أَنَا أَمْرِيكِيٌّ. وُلِدْتُ فِي مَدِينَةٍ صَغِيرَةٍ.",
            "en": "I'm American. I was born in a small city."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تَعِيشُ هُنَاكَ الْآنَ؟",
            "en": "Do you live there now?"
          },
          {
            "speaker": "learner",
            "ar": "لَا، نَشَأْتُ هُنَاكَ، وَلَكِنَّنِي أَسْكُنُ الْآنَ فِي مَدِينَةٍ أُخْرَى.",
            "en": "No, I grew up there, but I now live in another city."
          },
          {
            "speaker": "other",
            "ar": "رَائِعٌ! هَلْ تُحِبُّ الْعَيْشَ هُنَاكَ؟",
            "en": "Wonderful! Do you like living there?"
          }
        ]
      },
      {
        "title": "Work and daily life",
        "arabic": "الْعَمَلُ وَالْحَيَاةُ الْيَوْمِيَّةُ",
        "role": "New acquaintance",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ تَعْمَلُ فِي هَذِهِ الْمَدِينَةِ؟",
            "en": "Do you work in this city?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، أَعْمَلُ فِي شَرِكَةٍ صَغِيرَةٍ. وَمَاذَا تَعْمَلُ أَنْتَ؟",
            "en": "Yes, I work at a small company. What do you do?"
          },
          {
            "speaker": "learner",
            "ar": "أَعْمَلُ فِي شَرِكَةٍ تِجَارِيَّةٍ.",
            "en": "I work at a commercial company."
          },
          {
            "speaker": "other",
            "ar": "هَلْ تُحِبُّ عَمَلَكَ؟",
            "en": "Do you like your work?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، عَمَلِي مُمْتِعٌ، وَلَكِنَّنِي مَشْغُولٌ عَادَةً.",
            "en": "Yes, my work is interesting, but I'm usually busy."
          },
          {
            "speaker": "other",
            "ar": "أَتَمَنَّى لَكَ التَّوْفِيقَ فِي عَمَلِكَ.",
            "en": "I wish you success in your work."
          }
        ]
      },
      {
        "title": "Interests and weekend plans",
        "arabic": "الِاهْتِمَامَاتُ وَخُطَطُ نِهَايَةِ الْأُسْبُوعِ",
        "role": "New acquaintance",
        "lines": [
          {
            "speaker": "learner",
            "ar": "مَاذَا تَفْعَلُ فِي وَقْتِ فَرَاغِكَ؟",
            "en": "What do you do in your free time?"
          },
          {
            "speaker": "other",
            "ar": "أُحِبُّ الْقِرَاءَةَ وَمُمَارَسَةَ الرِّيَاضَةِ. وَأَنْتَ؟",
            "en": "I like reading and exercising. And you?"
          },
          {
            "speaker": "learner",
            "ar": "أُحِبُّ تَعَلُّمَ اللُّغَاتِ وَالسَّفَرَ.",
            "en": "I like learning languages and traveling."
          },
          {
            "speaker": "other",
            "ar": "مَاذَا سَتَفْعَلُ فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ؟",
            "en": "What will you do this weekend?"
          },
          {
            "speaker": "learner",
            "ar": "سَأَزُورُ بَعْضَ الْأَصْدِقَاءِ وَأَدْرُسُ الْعَرَبِيَّةَ.",
            "en": "I'll visit some friends and study Arabic."
          },
          {
            "speaker": "other",
            "ar": "أَتَمَنَّى لَكَ عُطْلَةً سَعِيدَةً.",
            "en": "I wish you a happy weekend."
          }
        ]
      },
      {
        "title": "Brief family conversation",
        "arabic": "حَدِيثٌ قَصِيرٌ عَنِ الْعَائِلَةِ",
        "role": "New acquaintance",
        "lines": [
          {
            "speaker": "learner",
            "ar": "هَلْ تَسْكُنُ مَعَ عَائِلَتِكَ؟",
            "en": "Do you live with your family?"
          },
          {
            "speaker": "other",
            "ar": "نَعَمْ، أَسْكُنُ مَعَ زَوْجَتِي. وَأَنْتَ؟",
            "en": "Yes, I live with my wife. And you?"
          },
          {
            "speaker": "learner",
            "ar": "أَسْكُنُ مَعَ خَطِيبَتِي.",
            "en": "I live with my fiancée."
          },
          {
            "speaker": "other",
            "ar": "مَا شَاءَ اللَّهُ! هَلْ عِنْدَكَ إِخْوَةٌ أَوْ أَخَوَاتٌ؟",
            "en": "Wonderful! Do you have brothers or sisters?"
          },
          {
            "speaker": "learner",
            "ar": "لِي أَخٌ وَأُخْتٌ.",
            "en": "I have a brother and a sister."
          },
          {
            "speaker": "other",
            "ar": "أَتَمَنَّى لَكَ وَلِعَائِلَتِكَ كُلَّ الْخَيْرِ.",
            "en": "I wish you and your family all the best."
          }
        ]
      },
      {
        "title": "Keeping the conversation going",
        "arabic": "مُوَاصَلَةُ الْحَدِيثِ",
        "role": "New acquaintance",
        "lines": [
          {
            "speaker": "learner",
            "ar": "آسِفٌ، لَمْ أَفْهَمْ مَا قُلْتَهُ.",
            "en": "Sorry, I did not understand what you said."
          },
          {
            "speaker": "other",
            "ar": "لَا مُشْكِلَةَ، سَأُكَرِّرُ مَا قُلْتُهُ.",
            "en": "No problem, I'll repeat what I said."
          },
          {
            "speaker": "learner",
            "ar": "شُكْرًا. هَلْ يُمْكِنُكَ التَّحَدُّثُ بِبُطْءٍ أَكْثَرَ؟",
            "en": "Thanks. Can you speak more slowly?"
          },
          {
            "speaker": "other",
            "ar": "بِالطَّبْعِ! هَلْ تُرِيدُ أَنْ نَلْتَقِيَ مَرَّةً أُخْرَى؟",
            "en": "Of course! Would you like us to meet again?"
          },
          {
            "speaker": "learner",
            "ar": "نَعَمْ، يَسُرُّنِي ذَلِكَ. إِلَى اللِّقَاءِ!",
            "en": "Yes, I'd be happy to. See you!"
          },
          {
            "speaker": "other",
            "ar": "مَعَ السَّلَامَةِ، أَرَاكَ لَاحِقًا.",
            "en": "Goodbye, see you later."
          }
        ]
      },
      {
        "title": "Supplemental 1",
        "arabic": "تَدْرِيبَات إِضَافِيَّة ١",
        "kind": "sentences",
        "lines": [
          {
            "speaker": "narrator",
            "ar": "أَنَا مَسْرُورٌ بِلِقَائِكَ.",
            "en": "I am pleased to meet you."
          },
          {
            "speaker": "narrator",
            "ar": "أَتَعَرَّفُ عَلَى أَصْدِقَاءَ جُدُدٍ عِنْدَمَا أُسَافِرُ.",
            "en": "I get to know new friends when I travel."
          },
          {
            "speaker": "narrator",
            "ar": "أُقَابِلُ أَحَدَ مَعَارِفِي فِي الْمَقْهَى.",
            "en": "I meet an acquaintance in the café."
          },
          {
            "speaker": "narrator",
            "ar": "هِوَايَتِي تَعَلُّمُ اللُّغَاتِ.",
            "en": "My hobby is learning languages."
          },
          {
            "speaker": "narrator",
            "ar": "أَتَحَدَّثُ عَنْ عَمَلِي وَاهْتِمَامَاتِي.",
            "en": "I talk about my work and interests."
          },
          {
            "speaker": "narrator",
            "ar": "مَسْقَطُ رَأْسِي مَدِينَةٌ صَغِيرَةٌ.",
            "en": "My birthplace is a small city."
          },
          {
            "speaker": "narrator",
            "ar": "أُحِبُّ أَنْ أَتَعَرَّفَ عَلَى النَّاسِ مِنْ بُلْدَانٍ مُخْتَلِفَةٍ.",
            "en": "I like to get to know people from different countries."
          },
          {
            "speaker": "narrator",
            "ar": "يَسُرُّنِي أَنْ أَلْتَقِيَ بِكَ مَرَّةً أُخْرَى.",
            "en": "I'd be happy to meet you again."
          }
        ]
      }
    ],
    "core": [
      {
        "id": "mango-c1-10",
        "ar": "سَعِدْتُ بِلِقائِكَ",
        "en": "nice to meet you",
        "tr": "saʿidtu bi-liqāʾika",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "c1-37",
        "ar": "عَمَل",
        "en": "working; work",
        "tr": "ʿamal",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "ak-c7-12",
        "ar": "أَعيشُ",
        "en": "I live",
        "tr": "aʿīshu",
        "source": "Al-Kitaab Part 1 · Ch. 7",
        "kind": "core"
      },
      {
        "id": "mango-c1-4",
        "ar": "كَيْفَ حالُكَ؟",
        "en": "how are you?",
        "tr": "kayfa ḥāluka?",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "ak-c11-16",
        "ar": "أَتَعَرَّفُ عَلى",
        "en": "I get to know; meet",
        "tr": "ataʿarrafu ʿalā",
        "source": "Al-Kitaab Part 1 · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c1-11",
        "ar": "سَعِدْتُ بِلِقائِكَ أَيْضًا",
        "en": "nice to meet you too",
        "tr": "saʿidtu bi-liqāʾika ayḍan",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "c2-10",
        "ar": "العَمَل / الشُّغْل",
        "en": "work",
        "tr": "al-ʿamal / al-shughl",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "c3-19",
        "ar": "عَائِلَة",
        "en": "extended family",
        "tr": "ʿāʾila",
        "source": "Al-Kitaab Part 1 · Ch. 3",
        "kind": "core"
      },
      {
        "id": "c4-12",
        "ar": "صَديق",
        "en": "friend",
        "tr": "ṣadīq",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "mango-c3-27",
        "ar": "أَحَد مَعَارِفِي",
        "en": "acquaintance / someone I know",
        "tr": "aḥad maʿārifī",
        "source": "Mango MSA · Ch. 3",
        "kind": "core"
      },
      {
        "id": "madina-book2-140",
        "ar": "أَنَا مَسْرُورٌ بِلِقَائِكَ",
        "en": "I am happy to meet you.",
        "tr": "anā masrūrun biliqāʾika",
        "source": "Madina Book 2 · p. 7",
        "kind": "core"
      },
      {
        "id": "mango-c4-40",
        "ar": "وُلِدْتُ فِي",
        "en": "I was born in",
        "tr": "wulidtu fī",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "c2-4",
        "ar": "لُغَة",
        "en": "language",
        "tr": "lugha",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "c2-13",
        "ar": "بَلَد",
        "en": "country",
        "tr": "balad",
        "source": "Al-Kitaab Part 1 · Ch. 2",
        "kind": "core"
      },
      {
        "id": "mango-c2-29",
        "ar": "خَطِيب",
        "en": "fiancé",
        "tr": "khaṭīb",
        "source": "Mango MSA · Ch. 2",
        "kind": "core"
      },
      {
        "id": "ak-c6-23",
        "ar": "هِواية",
        "en": "hobby",
        "tr": "hiwāya",
        "source": "Al-Kitaab Part 1 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "ak-c10-17",
        "ar": "أُقابِلُ",
        "en": "I meet",
        "tr": "uqābilu",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c11-8",
        "ar": "مُمْتِع",
        "en": "interesting / enjoyable",
        "tr": "mumtiʿ",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "madina-book2-191",
        "ar": "لِقَاء",
        "en": "meeting",
        "tr": "liqāʾ",
        "source": "Madina Book 2 · p. 10",
        "kind": "core"
      },
      {
        "id": "madina-book2-248",
        "ar": "مَسْرُور",
        "en": "pleased, happy",
        "tr": "masrūr",
        "source": "Madina Book 2 · p. 12",
        "kind": "core"
      },
      {
        "id": "mango-c7-11",
        "ar": "آسِف",
        "en": "sorry",
        "tr": "āsif",
        "source": "Mango MSA · Ch. 7",
        "kind": "core"
      },
      {
        "id": "mango-c3-9",
        "ar": "نَلْتَقِي",
        "en": "we meet",
        "tr": "naltaqī",
        "source": "Mango MSA · Ch. 3",
        "kind": "core"
      },
      {
        "id": "c1-10",
        "ar": "أَسْكُنُ",
        "en": "I live, reside",
        "tr": "askunu",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "c1-17",
        "ar": "أَعْمَلُ",
        "en": "I work",
        "tr": "aʿmalu",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "madina-book1-179",
        "ar": "اِسْم",
        "en": "name",
        "tr": "ism",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "mango-c4-10",
        "ar": "أَتَحَدَّثُ",
        "en": "I speak",
        "tr": "ataḥaddathu",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "mango-c11-3",
        "ar": "شُكْرًا",
        "en": "thanks",
        "tr": "shukran",
        "source": "Mango MSA · Ch. 11",
        "kind": "core"
      },
      {
        "id": "mango-c1-33",
        "ar": "صَباحُ الخَيْرِ",
        "en": "good morning",
        "tr": "ṣabāḥu al-khayri",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c1-14",
        "ar": "مَعَ السَّلامَةِ",
        "en": "goodbye",
        "tr": "maʿa al-salāma",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c13-1",
        "ar": "عُطْلَة نِهَايَة الأُسْبُوع",
        "en": "weekend",
        "tr": "ʿuṭlat nihāyat al-usbūʿ",
        "source": "Mango MSA · Ch. 13",
        "kind": "core"
      },
      {
        "id": "mango-c6-14",
        "ar": "أُكَرِّرُ",
        "en": "I repeat",
        "tr": "ukarriru",
        "source": "Mango MSA · Ch. 6",
        "kind": "core"
      },
      {
        "id": "ak-c10-16",
        "ar": "أَفْهَمُ",
        "en": "I understand",
        "tr": "afhamu",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c1-18",
        "ar": "لاحِقًا",
        "en": "later",
        "tr": "lāḥiqan",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "remaining-a2-slowly",
        "ar": "بِبُطْء",
        "en": "slowly",
        "tr": "bibuṭʾ",
        "source": "Remaining A2",
        "kind": "core"
      },
      {
        "id": "ak-c10-15",
        "ar": "عادَةً",
        "en": "usually",
        "tr": "ʿādatan",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c3-26",
        "ar": "أُحِبُّ",
        "en": "I love",
        "tr": "uḥibbu",
        "source": "Mango MSA · Ch. 3",
        "kind": "core"
      },
      {
        "id": "madina-book2-17",
        "ar": "أُخْرَى",
        "en": "another (feminine)",
        "tr": "ukhrā",
        "source": "Madina Book 2 · p. 1",
        "kind": "core"
      },
      {
        "id": "mango-c2-3",
        "ar": "عِنْدَ",
        "en": "at / have",
        "tr": "ʿinda",
        "source": "Mango MSA · Ch. 2",
        "kind": "core"
      },
      {
        "id": "mango-c2-4",
        "ar": "أَخ",
        "en": "brother",
        "tr": "akh",
        "source": "Mango MSA · Ch. 2",
        "kind": "core"
      },
      {
        "id": "mango-c1-17",
        "ar": "أَراكَ",
        "en": "see you",
        "tr": "arāka",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c2-2",
        "ar": "أُخْت",
        "en": "sister",
        "tr": "ukht",
        "source": "Mango MSA · Ch. 2",
        "kind": "core"
      },
      {
        "id": "madina-book1-124",
        "ar": "أَنَا بِخَيْر",
        "en": "I am fine",
        "tr": "anā bikhayr",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "ak2-c6-35",
        "ar": "أَتَحَدَّثُ عَنْ",
        "en": "I talk about",
        "tr": "ataḥaddathu ʿan",
        "source": "Al-Kitaab Part 2 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "madina-book2-477",
        "ar": "مَا شَاءَ اللّٰهُ",
        "en": "what Allah has willed; mā shāʾ Allāh",
        "tr": "mā shāʾa llāhu",
        "source": "Madina Book 2 · p. 24",
        "kind": "core"
      },
      {
        "id": "mango-c1-7",
        "ar": "أَنْتَ",
        "en": "you",
        "tr": "anta",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "alif-baa-28",
        "ar": "أنا",
        "en": "I",
        "tr": "anā",
        "source": "Alif Baa",
        "kind": "core"
      },
      {
        "id": "mango-c18-5",
        "ar": "لَكِنَّنِي",
        "en": "but I",
        "tr": "lakinnanī",
        "source": "Mango MSA · Ch. 18",
        "kind": "core"
      },
      {
        "id": "mango-c4-34",
        "ar": "مَدِينَة",
        "en": "city",
        "tr": "madīna",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "mango-c3-2",
        "ar": "رَائِع",
        "en": "great / excellent",
        "tr": "rāʾiʿ",
        "source": "Mango MSA · Ch. 3",
        "kind": "core"
      },
      {
        "id": "ak2-c6-23",
        "ar": "أَنْشَأُ",
        "en": "I grow up",
        "tr": "anshaʾu",
        "source": "Al-Kitaab Part 2 · Ch. 6",
        "kind": "core"
      },
      {
        "id": "mango-c4-41",
        "ar": "مَسْقَط الرَّأْس",
        "en": "hometown",
        "tr": "masqaṭ ar-raʾs",
        "source": "Mango MSA · Ch. 4",
        "kind": "core"
      },
      {
        "id": "c4-18",
        "ar": "أُسافِرُ",
        "en": "I travel",
        "tr": "usāfiru",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "c4-20",
        "ar": "أَقْرَأُ",
        "en": "I read",
        "tr": "aqraʾu",
        "source": "Al-Kitaab Part 1 · Ch. 4",
        "kind": "core"
      },
      {
        "id": "c1-7",
        "ar": "أَدْرُسُ",
        "en": "I study",
        "tr": "adrusu",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "c1-13",
        "ar": "جِنْسِيَّة",
        "en": "nationality",
        "tr": "jinsiyya",
        "source": "Al-Kitaab Part 1 · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c1-1",
        "ar": "مَرْحَبًا",
        "en": "hello",
        "tr": "marḥaban",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c1-15",
        "ar": "كَيْفَ الحالُ؟",
        "en": "how is it going?",
        "tr": "kayfa al-ḥālu?",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c1-16",
        "ar": "الأَخْبار",
        "en": "news",
        "tr": "al-akhbār",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c1-6",
        "ar": "وَ",
        "en": "and",
        "tr": "wa",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "mango-c1-21",
        "ar": "جَيِّد",
        "en": "good",
        "tr": "jayyid",
        "source": "Mango MSA · Ch. 1",
        "kind": "core"
      },
      {
        "id": "ak-c13-15",
        "ar": "فُرْصَة سَعيدة",
        "en": "Nice to meet you",
        "tr": "furṣa saʿīda",
        "source": "Al-Kitaab Part 1 · Ch. 13",
        "kind": "core"
      },
      {
        "id": "remaining-a1-prefer",
        "ar": "أُفَضِّلُ",
        "en": "I prefer",
        "tr": "ufaḍḍilu",
        "source": "Remaining A1",
        "kind": "core"
      },
      {
        "id": "madina-book1-287",
        "ar": "أَهْلًا وَسَهْلًا وَمَرْحَبًا",
        "en": "welcome",
        "tr": "ahlan wa-sahlan wa-marḥaban",
        "source": "Madina Book 1",
        "kind": "core"
      },
      {
        "id": "mango-c2-6",
        "ar": "نَعَمْ",
        "en": "yes",
        "tr": "naʿam",
        "source": "Mango MSA · Ch. 2",
        "kind": "core"
      },
      {
        "id": "ak-c5-22",
        "ar": "قَليلًا",
        "en": "a little",
        "tr": "qalīlan",
        "source": "Al-Kitaab Part 1 · Ch. 5",
        "kind": "core"
      },
      {
        "id": "ak-c10-23",
        "ar": "أَسْتَمْتِعُ بِـ",
        "en": "I enjoy",
        "tr": "astamtiʿu bi-",
        "source": "Al-Kitaab Part 1 · Ch. 10",
        "kind": "core"
      },
      {
        "id": "mango-c15-10",
        "ar": "أَتَمَنَّى",
        "en": "I hope / wish",
        "tr": "atamannā",
        "source": "Mango MSA · Ch. 15",
        "kind": "core"
      },
      {
        "id": "madina-book2-36",
        "ar": "مَشْغُول",
        "en": "busy",
        "tr": "mashghūl",
        "source": "Madina Book 2 · p. 2",
        "kind": "core"
      },
      {
        "id": "ak2-c7-66",
        "ar": "أَهْتَمُّ بِـ",
        "en": "I am interested in",
        "tr": "ahtammu bi-",
        "source": "Al-Kitaab Part 2 · Ch. 7",
        "kind": "core"
      }
    ],
    "supplemental": [
      {
        "id": "supp-ch22-31-small-talk-1",
        "ar": "حَدِيث وُدِّيّ",
        "tr": "ḥadīth wuddiyy",
        "en": "friendly conversation",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-small-talk-2",
        "ar": "وَقْت فَرَاغ",
        "tr": "waqt farāgh",
        "en": "free time",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-small-talk-3",
        "ar": "الْحَيَاة الْيَوْمِيَّة",
        "tr": "al-ḥayāh al-yawmiyya",
        "en": "daily life",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-small-talk-4",
        "ar": "اِهْتِمَامَات",
        "tr": "ihtimāmāt",
        "en": "interests",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-small-talk-5",
        "ar": "يَسُرُّنِي",
        "tr": "yasurrunī",
        "en": "I am pleased; I'd be happy",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-small-talk-6",
        "ar": "كُلّ الْخَيْر",
        "tr": "kull al-khayr",
        "en": "all the best",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-small-talk-7",
        "ar": "مُسْتَثْمِر",
        "tr": "mustathmir",
        "en": "investor",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-small-talk-8",
        "ar": "مَجَال الْمَصَارِف",
        "tr": "majāl al-maṣārif",
        "en": "banking sector",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-small-talk-9",
        "ar": "التَّوْفِيق",
        "tr": "at-tawfīq",
        "en": "success; good fortune",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-small-talk-10",
        "ar": "خَطِيبَة",
        "tr": "khaṭība",
        "en": "fiancée",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-small-talk-11",
        "ar": "إِلَى اللِّقَاءِ",
        "tr": "ilā al-liqāʾ",
        "en": "see you",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-small-talk-12",
        "ar": "مُمَارَسَة الرِّيَاضَة",
        "tr": "mumārasat ar-riyāḍa",
        "en": "exercising",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      },
      {
        "id": "supp-ch22-31-small-talk-13",
        "ar": "لَا مُشْكِلَة",
        "tr": "lā mushkila",
        "en": "no problem",
        "source": "MoSA FAST supplementary",
        "kind": "supplemental"
      }
    ]
  }
]);
