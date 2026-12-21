// Vaka 6: Soğuk İz (Patrick Mahon vakasından uyarlama, İngiltere 1924)
window.CASEDATA=window.CASEDATA||{};
CASEDATA.mahon={
id:'mahon',
chief:'Başmüfettiş Sawyer',
chiefNo:'"Savunma bunu bir kaza diye anlatacak, dedektifler. Ve jüri ona inanabilir."',
solvedTxt:'Peter Mallory, Emily Carver\'ı önceden planlayarak öldürmekten mahkum edildi.',
ready:'kazayok',minClues:12,endClue:'yilan6',
hubPos:{station:[20,40],home:[30,64],police:[44,30],bungalow:[78,60],shop:[54,46],ethel:[36,24],office:[60,20],lab:[84,40]},
lab:{t:'Bungalovun bahçesindeki çadır',art:'lab',d:'Sir Bernard Spencer bungalovun bahçesine bir çadır kurdu. Önlüğüyle, eldivensiz, kalıntıları tek tek ayırıyor. Hangi incelemeyi yapacağınızı söyleyin.',tests:[
 {id:'kemik',l:'Kalıntıları say ve ayır',need:['sandik','yanik'],ok:'Sandık ve şömine örnekleri burada',no:'Önce bungalovdaki kalıntıları bulmalısınız',who:'Ayırma',min:120,res:'Spencer bin parçadan fazlasını tek tek ayırıyor. "Tek bir kadın. Otuzlarında. Bir kısmı kaynatılmış, bir kısmı yakılmış. Kafatası yok, yakılmış olmalı."',c:'kadin'},
 {id:'hamile',l:'Kaynatılmış dokuları incele',need:['tencere'],ok:'Tenceredeki doku burada',no:'İncelenecek doku yok',who:'Doku',min:90,res:'Spencer uzun süre mikroskoba bakıyor. "Bu kadın hamileydi. Üç aylık, belki biraz fazla."',c:'hamile'},
 {id:'komur',l:'Kömürlüğü dene: düşen biri buna çarparak ölebilir mi?',need:['komurluk','kazahikaye'],ok:'Kömürlük ve Mallory\'nin hikâyesi elinizde',no:'Neyi deneyeceğinizi bilmiyorsunuz',who:'Kömürlük deneyi',res:'Kömürlük ince tenekeden. Spencer içine kum doldurup yere düşen bir başın ağırlığıyla deniyor. Kenarı hemen eğiliyor ama ezilmiyor; kenarlarında tek bir çizik bile yok. "Bu kömürlüğe çarparak kimse ölmez. Ve bu kömürlük hiçbir başa çarpmamış."',c:'kazayok',cine:'komur'},
 {id:'bicak',l:'Çantadaki bıçağı incele',need:['canta'],ok:'Bıçak burada',no:'İncelenecek bıçak yok',who:'Bıçak',res:'Yepyeni bir aşçı bıçağı. Sapında küçük bir damga: Londra\'da Victoria Caddesi\'nde bir hırdavatçı. Bıçakla birlikte, sapında aynı damga olan bir testere de bungalovda bulunmuştu.',c:'bicakiz'}
]},
P:{
 mallory:{id:'mallory',name:'Peter Mallory',role:'Satış müdürü, 34',skin:'#e4c0a0',hair:'#6a4a2a',cloth:'#2a2e3a',bg:'#22222a',collar:'#efe9e0',eye:'#3a5a7a'},
 janet:{id:'janet',name:'Janet Mallory',role:'Mallory\'nin karısı',skin:'#e8c4a8',hair:'#3a2a1a',cloth:'#4a3a4a',female:1,bg:'#2a2030',collar:'#e8e0d8'},
 baird:{id:'baird',name:'Mr. Baird',role:'Emekli demiryolu polisi',skin:'#d8b090',hair:'#a8a098',cloth:'#2a2a22',mous:1,wrinkle:1,bg:'#2a2a22',collar:'#e8e0d2'},
 ethel:{id:'ethel',name:'Ethel Dunn',role:'Richmond\'da daktilocu, 30',skin:'#ecccb0',hair:'#8a5a2a',cloth:'#5a4a6a',female:1,hat:'#3a2a3a',bg:'#2a3040',collar:'#e8e0d8'},
 spencer:{id:'spencer',name:'Sir Bernard Spencer',role:'Patolog',skin:'#e0bc9c',hair:'#4a4038',cloth:'#1a1a1e',bg:'#1a1a22',collar:'#efe9e0'},
 sawyer:{id:'sawyer',name:'Başmüfettiş Sawyer',role:'Scotland Yard',skin:'#d4a684',hair:'#2a221c',cloth:'#1e222a',mous:1,bg:'#1a2230',collar:'#e8e0d2'},
 pratt:{id:'pratt',name:'Mr. Pratt',role:'Hırdavatçı',skin:'#dcb898',hair:'#c8c0b8',cloth:'#4a3a2a',glasses:1,bg:'#2a2218',collar:'#e8e0d2'},
 warren:{id:'warren',name:'Miss Warren',role:'Emily\'nin iş arkadaşı',skin:'#e8c8a8',hair:'#2a1a10',cloth:'#3a4a4a',female:1,glasses:1,bg:'#22302e',collar:'#e8e0d8'}
},
CL:{
 bilet:{t:'Emanet fişi',x:'Janet Mallory kocasının takımının cebinde Waterloo istasyonunun emanet bürosundan bir fiş buldu. Arkadaşı Mr. Baird, eski demiryolu polisi, fişle çantayı açtırdı.'},
 canta:{t:'Gladstone çantası',x:'Emanetteki çantada kana bulanmış bir kadın iç çamaşırı, yeni bir aşçı bıçağı, bir kanvas torba ve bir şişe dezenfektan. Çanta Mallory\'nin.'},
 kopek:{t:'"Köpek eti"',x:'Mallory çantanın neden kanlı olduğu sorulduğunda: "Köpekler için et taşıdım."'},
 harfler:{t:'E.B.C. harfleri',x:'Kanvas torbanın içinde, dikiş yerinde mürekkeple yazılmış harfler: E.B.C.'},
 emily:{t:'Emily Carver',x:'E.B.C. harfleri, Nisan\'dan beri haber alınamayan Emily Beatrice Carver\'a uyuyor. 37 yaşında, bir şehir bürosunda sekreter.'},
 kira:{t:'Kira makbuzu',x:'Mallory\'nin cüzdanından: Langney sahilindeki, "Crumbles" denen çakıl kumsalda yalnız duran bir bungalovun Nisan ayı kira makbuzu. "Mr. Waller" adına.'},
 telgraf:{t:'Telgraf',x:'Mallory\'nin cebinden, 17 Nisan tarihli bir telgraf: "Paskalya\'da sahilde beklerim, istasyonda karşılarım. Pat." Alıcı: Miss Ethel Dunn, Richmond.'},
 kazahikaye:{t:'Mallory\'nin kaza hikâyesi',x:'Mallory: "Kavga ettik. Bana bir balta fırlattı. Boğuştuk, düştü, başını demir kömürlüğe çarptı. Öldü. Panikledim. Kimse bana inanmazdı, onu... ortadan kaldırdım."'},
 yanik:{t:'Şömine',x:'Bungalovun oturma odasındaki şöminede yanmış kemik parçaları ve erimiş bir kadın ayakkabısının tokası.'},
 sandik:{t:'Kilitli sandık',x:'Yatak odasındaki kilitli sandıkta E.B.C. harfli bir valiz ve insan kalıntıları.'},
 tencere:{t:'Tencere',x:'Mutfakta, ocağın üstünde bir tencere. İçinde kaynatılmış et. Yanında, içi yağla dolu bir bisküvi kutusu.'},
 komurluk:{t:'Kömürlük',x:'Oturma odasında, şöminenin yanında hafif, ince tenekeden bir kömürlük. Tertemiz. Kenarlarında tek bir göçük yok.'},
 ethelifade:{t:'Ethel\'in hafta sonu',x:'Ethel Dunn, Paskalya hafta sonunu Mallory\'yle bungalovda geçirdi. Yatak odalarından biri kilitliydi, Mallory "eşyalar var" dedi. Mallory çok sinirliydi, ama ona çok iyi davrandı.'},
 para:{t:'Emily\'nin parası',x:'Miss Warren: Emily Nisan başında bütün hisse senetlerini sattı ve parayı Mallory\'ye verdi. "Güney Afrika\'da yeni bir hayat kuracağız" diyordu.'},
 kurtulmak:{t:'Emily\'nin ısrarı',x:'Emily hamileydi ve Mallory\'den karısını bırakıp onunla gitmesini istiyordu. Mallory Ethel\'e kur yapıyor, karısından ayrılmayı hiç düşünmüyordu.'},
 kadin:{t:'Tek kadın',x:'Spencer: kalıntılar tek bir kadına ait. Otuzlu yaşlarda. Bir kısmı kaynatılmış, bir kısmı yakılmış.'},
 hamile:{t:'Hamilelik',x:'Spencer: kadın üç aylık hamileydi.'},
 kazayok:{t:'Kömürlük deneyi',x:'İnce teneke kömürlük bir başa çarpınca eğilir, ama kimseyi öldüremez. Bungalovdaki kömürlüğün kenarında tek bir iz yok. Kaza hikâyesi çöktü.'},
 bicakiz:{t:'Bıçağın izi',x:'Çantadaki bıçak ve bungalovdaki testere aynı Londra hırdavatçısının damgasını taşıyor.'},
 fatura:{t:'Hırdavatçının faturası',x:'Mr. Pratt\'ın defteri: 12 Nisan, bir aşçı bıçağı ve bir et testeresi, nakit. Emily bungalova 15 Nisan\'da geldi. "Kavga" ondan sonra oldu. Aletler önceden alınmış.'},
 yilan6:{t:'Altıncı mühür',x:'Bungalovun kira sözleşmesinin arkasında, Mallory\'nin el yazısıyla değil, başka birinin yazısıyla bir not ve bir mühür: kanatlı bir yılan. "Sahil sessizdir. Sen de sessiz ol."'}
},
PLACES:{
 station:{t:'Waterloo istasyonu, emanet bürosu',d:'Londra\'nın en kalabalık istasyonu. Emanet bürosunun tezgâhı. Mr. Baird hâlâ burada, Mallory\'yi yakalattığı köşede.',art:'station',hs:[
   {id:'s0',x:40,y:55,l:'Gladstone çantası',c:'canta',txt:'Çantayı açıyorsunuz. Kan kokusu ve dezenfektan. Kanlı bir kadın iç çamaşırı, yepyeni bir aşçı bıçağı, bir kanvas torba.'},
   {id:'s1',x:60,y:50,l:'Kanvas torbanın dikişi',c:'harfler',hidden:1,need:'canta',txt:'Torbanın iç dikişinde mürekkeple yazılmış üç harf: E.B.C.'}
 ],talk:['baird']},
 home:{t:'Mallory\'lerin evi, Richmond',d:'Sakin bir sokakta düzenli bir ev. Janet Mallory perdeleri kapatmış, gazetecilerden saklanıyor.',art:'house',hs:[
   {id:'h0',x:40,y:50,l:'Gardıroptaki takım',c:'bilet',txt:'Mallory\'nin takımı. Cebinde artık bir şey yok ama Janet fişi buradan bulduğunu gösteriyor: "Bir kadını mı var diye baktım. Keşke sadece bir kadın olsaydı."'}
 ],talk:['janet']},
 police:{t:'Kennington karakolu',d:'Mallory burada gözaltında. Başmüfettiş Sawyer onun eşyalarını masasına yaymış.',art:'station',hs:[
   {id:'p0',x:40,y:55,l:'Mallory\'nin cüzdanı',c:'kira',need:'canta',txt:'Cüzdanın içinde katlanmış bir kira makbuzu: "Officer\'s House, Crumbles, Langney. Nisan. Mr. Waller." Mallory\'nin el yazısı.'},
   {id:'p1',x:60,y:55,l:'Paltosunun iç cebi',c:'telgraf',hidden:1,need:'kira',txt:'İç cepte buruşturulmuş bir telgraf kopyası. 17 Nisan. "Paskalya\'da sahilde beklerim. Pat." Alıcı: Miss Ethel Dunn.'}
 ],talk:['sawyer','mallory']},
 bungalow:{crime:1,t:'Crumbles bungalovu',d:'Çakıllı, rüzgârlı, ıssız bir kumsalın ortasında tek başına duran bir bungalov. Perdeler kapalı. Polis kapıda bekliyor.',art:'house',need:'kira',hs:[
   {id:'b0',x:30,y:50,l:'Şömine',c:'yanik',txt:'Külleri karıştırıyorsunuz. Küçük, beyaz, kırık parçalar. Kemik. Ve erimiş bir ayakkabı tokası.'},
   {id:'b1',x:50,y:55,l:'Kömürlük',c:'komurluk',txt:'Şöminenin yanında teneke bir kömürlük. Elinize alıyorsunuz: hafif, ince. Ve tertemiz. Mallory\'nin hikâyesindeki "demir kömürlük" bu mu?'},
   {id:'b2',x:70,y:50,l:'Kilitli yatak odası',c:'sandik',lock:'anahtar',lockTxt:'Kapı kilitli. Anahtar Mallory\'nin üzerinden çıkan anahtarlıkta olmalı.',txt:'Oda soğuk. Köşede büyük, kilitli bir sandık. Kapağını kaldırıyorsunuz ve geri çekiliyorsunuz. İçinde E.B.C. harfli bir valiz ve...'},
   {id:'b3',x:60,y:35,l:'Mutfak ocağı',c:'tencere',hidden:1,txt:'Ocağın üstünde büyük bir tencere. Kapağını kaldırıyorsunuz. Kokuyu asla unutmayacaksınız. Yanında yağla dolu bir bisküvi kutusu.'}
 ],talk:[]},
 shop:{t:'Hırdavatçı, Victoria Caddesi',d:'Londra\'da dar bir dükkân. Tavanda asılı testereler, tezgâhta bıçaklar.',art:'station',need:'bicakiz',hs:[
   {id:'d0',x:50,y:55,l:'Satış defteri',c:'fatura',open:[9,17],txt:'Mr. Pratt defteri açıyor, parmağıyla satırları izliyor. "12 Nisan. Bir aşçı bıçağı, bir et testeresi. Nakit. Bıyıksız, iyi giyimli bir bey. Hatırlıyorum, çok kibardı."'}
 ],talk:['pratt']},
 ethel:{t:'Ethel Dunn\'ın odası, Richmond',d:'Bir pansiyonda küçük, temiz bir oda. Ethel gazeteleri okumuş, yüzü bembeyaz.',art:'house',need:'telgraf',hs:[],talk:['ethel']},
 office:{t:'Emily\'nin bürosu',d:'Şehirde bir yazıhane. Daktiloların sesi. Emily\'nin masası Nisan\'dan beri boş.',art:'station',need:'emily',hs:[
   {id:'o0',x:50,y:55,l:'Emily\'nin masası',txt:'Masada bir takvim. 7 Nisan\'ın üstüne yazılmış: "P. ile Güney Afrika!" Altı çizili. Bir kalp çizilmiş.'}
 ],talk:['warren']},
 lab:{t:'Bahçedeki çadır',d:'Bungalovun bahçesi.',art:'lab',need:'kira',lab:1}
},
TALK:{
 mallory:{intro:'Karakolun masasında, temiz bir takım, düzgün taranmış saç. Sigarasını ikram etmeye çalışıyor. "Dedektifler. Bütün bunlar korkunç bir yanlış anlaşılma. Bir satıcıyım ben, cinayetle ne işim olur?"',ex:'n',q:[
   {id:'x1',q:'Çantadaki kan nereden geldi?',a:'"Köpek eti. Köpeklerim için et taşıdım. Çantada sızmış. Bu kadar basit." Gülümsüyor.',ex:'n',lie:1,c:'kopek'},
   {id:'x2',q:'Nisan ayında neredeydiniz?',a:'"İş seyahatindeydim. Sahilde. Bir satıcı her yerdedir, değil mi?"',ex:'w',lie:1},
   {id:'x3',q:'Emily Carver\'ı tanıyor musunuz?',need:'emily',a:'Sigarası parmaklarının arasında duruyor. "Bir... arkadaştı. İş arkadaşı gibi. Ne oldu ona?"',ex:'w',lie:1},
   {id:'x4',q:'Bungalovun anahtarları nerede?',need:'kira',a:'Uzun bir sessizlik. Sonra anahtarlığını masaya bırakıyor. "Peki. Size anlatacağım. Ama inanmayacaksınız."',ex:'s',flag:'anahtar'},
   {id:'x5',q:'Ethel Dunn kim?',need:'telgraf',a:'"Ethel\'i bu işe karıştırmayın. Onun hiçbir şeyden haberi yoktu. Hiçbir şeyden!"',ex:'a'}
 ],cf:{
   harfler:{a:'Mallory\'nin yüzü bir an kayıyor. "E.B.C. mi? Bilmiyorum. Bir torba işte."',ex:'w'},
   sandik:{a:'Mallory başını ellerinin arasına alıyor. Sonra hikâyeyi anlatıyor, sakin, düzgün, sanki defalarca prova etmiş gibi: "Kavga ettik. Bana bir balta fırlattı. Boğuştuk, düştü, başını demir kömürlüğe çarptı. Öldü. Panikledim. Kimse bana inanmazdı."',ex:'s',c:'kazahikaye'},
   fatura:{a:'"12 Nisan mı? Bahçe için aldım. Bahçede çalı kesecektim." Gözlerini kırpmıyor.',ex:'a'},
   kazayok:{a:'Mallory ayağa kalkıyor. "Bu bir kazaydı! Bir kaza! Onu öldürmek istemedim!" Sesi titriyor. Bir an sonra oturuyor, ellerini dizlerine koyuyor. Bir daha konuşmuyor.',ex:'a'},
   hamile:{a:'"Bunu... bunu bilmiyordum." Yalan söylediği, sesinden belli.',ex:'w'},
   para:{a:'"Bana borç verdi. Geri ödeyecektim."',ex:'n'}
 }},
 janet:{intro:'Kapıyı aralıyor, zinciri çıkarmadan. "Gazeteci değilsiniz, değil mi? Peter\'ın ne yaptığını bilmiyorum. Bilmek de istemiyorum."',ex:'w',q:[
   {id:'j1',q:'Fişi nasıl buldunuz?',a:'"Takımını temizletecektim. Cebinde emanet fişi vardı. Bir kadını var diye düşündüm. Arkadaşım Mr. Baird\'e götürdüm, o eskiden demiryolu polisiydi. Çantayı açtırdı."',ex:'s'},
   {id:'j2',q:'Kocanız Nisan\'da evde miydi?',a:'"Hayır. Hafta sonları hep \'iş\' diye gidiyordu. Paskalya\'yı bile evde geçirmedi."',ex:'s'},
   {id:'j3',q:'Kocanız nasıl biridir?',a:'"Çekici. Herkes onu sever. Bir kez banka soymaktan hapse girdi, biliyor musunuz? Ben yine de onu bekledim. Şimdi..."',ex:'s'}
 ],cf:{
   canta:{a:'Elini ağzına götürüyor. "Köpek eti mi dedi? Bizim köpeğimiz yok."',ex:'a'},
   kopek:{a:'"Köpek mi? Bizim hiç köpeğimiz olmadı."',ex:'a'}
 }},
 baird:{intro:'Emanet bürosunun yanındaki bankta, şapkası dizinde. "Mrs. Mallory benim eski komşumdur. Çantayı açtırdığımda midem bulandı. Hemen Scotland Yard\'a haber verdim. Adamı burada, çantayı almaya geldiğinde yakaladılar."',ex:'n',q:[
   {id:'k1',q:'Mallory çantayı almaya geldiğinde ne yaptı?',a:'"Hiç şaşırmadı. Sanki bekliyormuş gibi. Polise gülümsedi, \'Bir yanlışlık olmalı\' dedi. Otuz yıllık polisliğimde öyle sakin bir adam görmedim."',ex:'n'},
   {id:'k2',q:'Çantada başka ne vardı?',need:'canta',a:'"Bir kanvas torba. İçine bakmadım. Polisler bakar diye dokunmadım." Torbayı gösteriyor.',ex:'n'}
 ],cf:{
   kopek:{a:'"Köpek eti mi? Ben kasabın oğluyum, dedektif. O kokuyu bilirim. O köpek eti değildi."',ex:'a'}
 }},
 ethel:{intro:'Pencerenin önünde, elinde bir mendil. "Gazetelerde okudum. Ben... ben o hafta sonu oradaydım. Tanrım. Oradaydım."',ex:'s',q:[
   {id:'e1',q:'Mallory\'yi nasıl tanıdınız?',a:'"Richmond\'da, yağmurda. Şemsiyesini uzattı. Çok kibardı. \'Pat\' dedi adı. Bir hafta sonra beni sahile davet etti."',ex:'s'},
   {id:'e2',q:'Bungalovda ne gördünüz?',a:'"Yatak odalarından biri kilitliydi. \'Bir arkadaşın eşyaları var\' dedi. Bir gece kapının önünden geçerken çok kötü bir koku aldım. Pat \'fareler\' dedi."',ex:'s',c:'ethelifade'},
   {id:'e3',q:'Mallory o hafta sonu nasıldı?',a:'"Çok sinirli. Gece uyuyamıyordu. Ama bana çok iyi davrandı. Çok." Mendilini sıkıyor.',ex:'w'}
 ],cf:{
   kazahikaye:{a:'"Kaza mı? O hafta sonu kilitli odanın önünde bir kere bile durmadı. Bir kazadan sonra insan bu kadar sakin olur mu?"',ex:'a'}
 }},
 warren:{intro:'Daktilosunun başında, gözlükleri alnında. "Emily için mi geldiniz? Nisan\'da \'Güney Afrika\'ya gidiyorum\' deyip ayrıldı. Bir kartpostal bile atmadı. Emily öyle değildi."',ex:'w',q:[
   {id:'w1',q:'Emily kiminle gidecekti?',a:'"Pat adında biriyle. Evli olduğunu biliyordu ama \'karısını bırakacak\' diyordu. Hepsi öyle der, değil mi?"',ex:'a'},
   {id:'w2',q:'Emily parasını ne yaptı?',a:'"Bütün hisselerini sattı. Yıllarca biriktirmişti. \'Pat\'e verdim, Güney Afrika\'da bir çiftlik alacağız\' dedi."',ex:'s',c:'para'},
   {id:'w3',q:'Emily bir şeyden endişeli miydi?',a:'Sesini alçaltıyor. "Hamileydi. Bana söyledi. Pat\'e de söylemiş. \'Artık beni bırakamaz\' dedi."',ex:'s',c:'kurtulmak'}
 ],cf:{
   kazahikaye:{a:'"Balta mı fırlattı? Emily mi? Emily bir örümceği bile öldüremezdi."',ex:'a'}
 }},
 sawyer:{intro:'Masasında Mallory\'nin eşyaları: cüzdan, anahtarlık, bir palto. "Elimizde kanlı bir çanta ve \'köpek eti\' diyen bir adam var. Ceset yok, kurban yok, yer yok. Bana bir yer bulun, dedektifler."',ex:'n',q:[
   {id:'v1',q:'Mallory\'nin geçmişi var mı?',a:'"Gençken bir bankaya girip kasiyerin başına çekiçle vurmuş. Beş yıl yatmış. Şimdi saygın bir satış müdürü. İnsan değişir derler."',ex:'w'},
   {id:'v2',q:'Torbadaki harfler kimi gösteriyor?',need:'harfler',a:'"E.B.C. Kayıp kişi kayıtlarına baktık. Emily Beatrice Carver. Nisan\'dan beri yok. Bürosundaki arkadaşı her hafta karakola gelip soruyormuş."',ex:'n',c:'emily'}
 ],cf:{
   kira:{a:'"Langney. Crumbles. Issız bir çakıl kumsalı." Şapkasını alıyor. "Bungalovu açtırıyorum. Spencer\'ı da çağırın."',ex:'n'},
   kazahikaye:{a:'"Kaza dedi ha? Herkes kaza der. Ama kazada adam balta, testere ve bıçak hazır bulundurmaz."',ex:'n'}
 }},
 pratt:{intro:'Tezgâhın arkasında, önlüğü yağlı. "Polis mi? Ben bir şey yapmadım. Bıçak satarım, ne yapılacağı beni ilgilendirmez."',ex:'w',q:[
   {id:'r1',q:'Bu damga sizin mi?',need:'bicakiz',a:'"Evet, benim. Her bıçağa vururum. Bakayım defterime."',ex:'n'},
   {id:'r2',q:'Alıcıyı hatırlıyor musunuz?',a:'"İyi giyimli, kibar bir bey. Bıçağın keskinliğini sordu. Bir de testerenin kemik kesip kesmeyeceğini. \'Et için\' dedi. Kasap değildi ama."',ex:'w'}
 ],cf:{}}
},
ACCUSE:[
 {q:'Emily Carver\'ı kim öldürdü?',o:[['mallory','Peter Mallory'],['ethel','Ethel Dunn'],['janet','Janet Mallory'],['kaza','Kimse, bir kazaydı']],ok:['mallory'],
  no:{ethel:'Ethel o hafta sonu bungalova geldiğinde Emily zaten ölmüştü.',janet:'Janet kocasını kendisi ele verdi.',kaza:'Kömürlük kimseyi öldüremez, bıçak ve testere önceden alınmış.'}},
 {q:'Neden yaptı?',o:[['kurtulmak','Hamile Emily\'den kurtulmak için'],['para','Sadece para için'],['kiskanc','Kıskançlıktan'],['ofke','Bir kavgada öfkeyle']],ok:['kurtulmak'],
  no:{para:'Para çoktan Mallory\'nin cebindeydi. Emily\'nin istediği para değildi.',kiskanc:'Kıskanacak biri yoktu. Başka kadın peşinde koşan Mallory\'ydi.',ofke:'Bir kavgada öfkelenen adam aletleri üç gün önceden satın almaz.'}},
 {q:'Cinayeti önceden planladığını ne gösteriyor?',ev:1,o:[['fatura','Hırdavatçının faturası'],['kira','Kira makbuzu'],['telgraf','Telgraf'],['bicakiz','Bıçağın izi']],ok:['fatura'],
  no:{kira:'Bir bungalov kiralamak cinayet planı değil.',telgraf:'Telgraf başka bir kadını davet ettiğini gösteriyor, planı değil.',bicakiz:'Bıçağın nereden alındığını gösteriyor. Ne zaman?'}},
 {q:'Kaza hikâyesini ne çürütüyor?',ev:1,o:[['kazayok','Kömürlük deneyi'],['ethelifade','Ethel\'in hafta sonu'],['yanik','Şömine'],['kopek','"Köpek eti"']],ok:['kazayok'],
  no:{ethelifade:'Ethel bir şüphe uyandırıyor. Kanıt değil.',yanik:'Cesedin yok edildiğini gösteriyor, ölüm şeklini değil.',kopek:'Bir yalan daha. Ama kazayı çürütmüyor.'}},
 {q:'Kurbanın Emily olduğunu ne gösteriyor?',ev:1,o:[['harfler','E.B.C. harfleri'],['hamile','Hamilelik'],['kadin','Tek kadın'],['para','Emily\'nin parası']],ok:['harfler','hamile','sandik'],
  no:{kadin:'Bir kadın. Ama hangi kadın?',para:'Para bir bağ, ama kalıntıların kime ait olduğunu söylemez.'}}
],
CINE:{
 intro:[
  {a:'station',t:'Londra, 2 Mayıs. Waterloo istasyonu. İyi giyimli bir adam emanet bürosuna bir fiş uzatıyor.'},
  {a:'locked',t:'Görevli çantayı uzatırken arkasından iki sivil polis yaklaşıyor. Çantanın dikişlerinden kahverengi bir leke sızmış.'},
  {a:'station',t:'Adam şaşırmıyor. Gülümsüyor. "Köpekler için et. Bir yanlışlık olmalı."'},
  {a:'town',t:'Peter Mallory. Satış müdürü, evli, sevimli. Gençken bir bankacıyı çekiçle yaralamaktan hapis yatmış.'},
  {a:'locked',t:'Ortada bir ceset yok. Bir kurban yok. Bir yer yok. Sadece kanlı bir çanta ve bir gülümseme.'}
 ],
 komur:[{a:'lab',t:'Spencer teneke kömürlüğü kumla dolduruyor, iki eliyle yukarı kaldırıyor.'},{a:'locked',t:'Bırakıyor. Kömürlük yere çarpıyor, kenarı hafifçe eğiliyor. O kadar.'},{a:'lab',t:'"Bir insan başı bundan daha serttir, dedektifler. Ve bu kömürlükte hiçbir baş iz bırakmamış."'}],
 solved:[
  {a:'station',t:'Mahkemede Mallory kaza hikâyesini anlatırken dışarıda gök gürlüyor. Bir şimşek mahkeme salonunu aydınlatıyor. Mallory sıçrıyor ve sustuğu yerden bir daha devam edemiyor.'},
  {a:'reveal',t:'Jüri, 12 Nisan tarihli faturaya ve teneke kömürlüğe bakıyor. Karar: kasten adam öldürme.'},
  {a:'town',t:'Crumbles\'daki bungalov aylarca meraklıları çekiyor. Sonra rüzgâr ve çakıl onu yavaş yavaş gömüyor.'},
  {a:'locked',t:'Kira sözleşmesinin arkasında bir mühür: kanatlı bir yılan. "Sahil sessizdir." Altı vaka, altı mühür. Hepsi aynı ele işaret ediyor.'}
 ],
 fail:[{a:'station',t:'Jüri kaza hikâyesine inandı. Mallory "kasıtsız adam öldürme"den birkaç yıl yatıp çıktı.'},{a:'locked',t:'Çıktığı gün şemsiyesini bir kadına uzattı. Vakayı baştan açıp yeniden deneyebilirsiniz.'}]
},
REAL:`<div class="real"><h3>Gerçek vaka</h3><p>Bu vaka, 1924'te İngiltere'de yaşanan <b>Patrick Mahon</b> ("Crumbles cinayeti") vakasından uyarlandı. Satış müdürü Patrick Mahon, hamile sevgilisi Emily Kaye'i Eastbourne yakınlarında, Crumbles denen çakıllı kumsaldaki bir bungalovda öldürdü ve cesedi parçalayıp kaynatarak ve yakarak yok etmeye çalıştı. Cinayetten sonraki Paskalya hafta sonunu, yeni tanıştığı Ethel Duncan'la aynı bungalovda geçirdi.</p><p>Karısı takımının cebinde Waterloo istasyonunun emanet fişini buldu. Eski demiryolu polisi bir arkadaşı çantayı açtırdı ve Scotland Yard'a haber verdi. Mahon çantayı almaya geldiğinde tutuklandı ve önce "köpek eti" taşıdığını söyledi. Patolog Sir Bernard Spilsbury, Emily'nin hamile olduğunu gösterdi. Mahon'un "kavga, kömürlüğe çarpma, kaza" hikâyesini, bıçak ve testereyi Emily bungalova gelmeden önce satın aldığını gösteren fatura çürüttü. Mahon Eylül 1924'te idam edildi.</p><p class="mut small">Oyunda kişilerin adları değiştirildi, olaylar kısaltıldı. Kanatlı yılan ve mühürlü kartlar oyunun kurgusudur.</p></div>`
};
