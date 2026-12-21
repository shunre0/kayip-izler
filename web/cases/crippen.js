// Vaka 2: Bodrumdaki Sessizlik (Hawley Harvey Crippen vakasından uyarlama, Londra 1910)
window.CASEDATA=window.CASEDATA||{};
CASEDATA.crippen={
id:'crippen',
chief:'Müfettiş Dale',
chiefNo:'"Bununla savcının karşısına çıkamam. Bir şey eksik."',
solvedTxt:'Dr. Harvey Collins, okyanusun ortasında, kılık değiştirmiş halde tutuklandı. Edith Lane serbest bırakıldı.',
ready:'kalinti',minClues:8,endClue:'yilan2',
hubPos:{house:[22,58],office:[62,40],guild:[80,70],pharmacy:[40,78],yard:[44,28],lab:[56,22]},
lab:{t:'Adli tıp masası',art:'lab',d:'Bodrumdan çıkan kalıntıları inceleyin. Bazı testler için önce ne arayacağınızı bilmeniz gerekir.',tests:[
 {id:'zehir',l:'Organlarda zehir ara',need:['kalinti'],ok:'Örnekler hazır',no:'Önce incelenecek bir şey bulmalısın',who:'Zehir testi',res:'Damıtma, kristaller, damla damla ayıraç... Sonunda kaplarda tanıdık bir tepki. Organlarda hiyosin var. Bir insanı birkaç saatte öldürecek kadar.',c:'zehir',min:60},
 {id:'sac',l:'Bigudideki saçı incele',need:['sac'],ok:'Saç tutamı elinde',no:'İncelenecek saç yok',who:'Saç',res:'Saçın kökleri koyu kahverengi, uçları sarıya boyanmış. Kora saçını yıllardır sarıya boyatıyordu. Ama Londra\'da saçını boyatan tek kadın o değil.'},
 {id:'yara',l:'Deri parçasında iz ara',need:['kalinti'],ok:'Deri parçası elinde',no:'Önce incelenecek bir şey bulmalısın',who:'Deri parçası',res:'Mikroskobun altında karın derisinden bir parça. Ortasında düz, beyazımsı bir çizgi: eski bir ameliyat izi. Bodrumdaki kadın hayattayken karnından ameliyat olmuş. Kora\'yı yakından tanıyan biri, onda böyle bir iz olup olmadığını söyleyebilir.',c:'yaraizi',cine:'lab',min:60}
]},
P:{
 harvey:{id:'harvey',name:'Dr. Harvey Collins',role:'Kora\'nın kocası, homeopat, 48',skin:'#e0bc9c',hair:'#8a6a4a',cloth:'#3a3a34',mous:1,glasses:1,bg:'#2a2a30',collar:'#e8e0d2',eye:'#5a6a7a'},
 edith:{id:'edith',name:'Edith Lane',role:'Collins\'in daktilografı, 27',skin:'#ecc8aa',hair:'#4a2a1a',cloth:'#4a3a4a',female:1,bg:'#3a2a3a',collar:'#efe9e0'},
 lillian:{id:'lillian',name:'Lillian Nash',role:'Müzikhol şarkıcısı, Kora\'nın arkadaşı',skin:'#efcfb4',hair:'#c8a050',cloth:'#6a2a3a',female:1,hat:'#2a1a2a',bg:'#4a2a30',collar:'#e0c8a0'},
 pike:{id:'pike',name:'Mr. Pike',role:'Eczacı',skin:'#d8b090',hair:'#cfc8c0',cloth:'#e8e4da',bg:'#2a3a30',collar:'#3a3a3a',eye:'#3a3a2a'},
 dale:{id:'dale',name:'Müfettiş Dale',role:'Scotland Yard',skin:'#d4a684',hair:'#2a221c',cloth:'#22262e',mous:1,hat:'#1a1a1e',bg:'#1a2230',collar:'#e8e0d2'}
},
CL:{
 gardirop:{t:'Dolu gardırop',x:'Kora\'nın gardırobu ağzına kadar dolu: kürkler, sahne elbiseleri, şapka kutuları. "Amerika\'ya giden" bir kadın hepsini geride bırakmış.'},
 mucevher:{t:'Boş mücevher kutusu',x:'Kora\'nın kadife mücevher kutusu bomboş. Arkadaşlarına göre Kora mücevhersiz sokağa bile çıkmazdı.'},
 bros:{t:'Güneş broşu',x:'Lillian: Şubat\'taki yardım balosunda Edith Lane, Kora\'nın güneş biçimli elmas broşunu takıyordu. Herkes gördü.'},
 foto:{t:'Belle Aurora afişi',x:'Derneğin duvarındaki afişte Kora, sahne kıyafetiyle. Göğsünde aynı güneş biçimli broş.'},
 istifa:{t:'Sahte istifa mektubu',x:'2 Şubat\'ta derneğe Kora adına bir istifa mektubu gelmiş: "Amerika\'ya gidiyorum, acil." Yazı Kora\'nın yazısı değil. Kâğıt, Collins\'in ofisinin antetli kâğıdı.'},
 kayityok:{t:'Amerika\'dan cevap',x:'Kaliforniya polisinin telgrafı: Kora Collins ya da Belle Aurora adına hiçbir ölüm, cenaze ya da yakma kaydı yok.'},
 terk:{t:'Collins\'in ikinci hikayesi',x:'Collins ölüm haberini uydurduğunu kabul etti: "Kora beni Bruno Mills adında bir adamla terk etti. Rezalet olmasın diye öldü dedim."'},
 bruno:{t:'Chicago\'dan mektup',x:'Bruno Mills, Chicago polisine ifade verdi: Kora\'yı yıllardır görmemiş. Evli, Chicago\'dan hiç ayrılmamış. Mektuplaşmaları da yıllar önce bitmiş.'},
 rehin:{t:'Rehin makbuzları',x:'Collins\'in çekmecesinde rehinci makbuzları: 2 ve 9 Şubat tarihli. Bir yüzük, iki küpe ve bir kolye. Hepsi Kora\'nın.'},
 hiyosin:{t:'Zehir satış defteri',x:'Pike Eczanesi\'nin zehir defteri, 17 Ocak: "Dr. H. Collins, hiyosin hidrobromür, 5 grain." Eczacı bu kadarını yıllardır satmamış.'},
 edithalibi:{t:'Edith\'in pansiyonu',x:'Edith 31 Ocak gecesi kendi pansiyonundaymış. Ev sahibesi doğruluyor. Ertesi sabah Edith işe solgun ve titrek gelmiş.'},
 pijamaalt:{t:'Eşi olmayan pijama altları',x:'Yatak odasındaki çekmecede "Jones Kardeşler, Holloway" etiketli üç pijama altı var. Takımlardan birinin üstü eksik.'},
 kalinti:{t:'Bodrumdaki kalıntılar',x:'Kömürlüğün tuğla zemininin altında, kireçe gömülmüş insan kalıntıları. Kemik yok, baş yok. Kim olduğu belli değil.'},
 pijama:{t:'Pijama üstü',x:'Kalıntıların sarıldığı kumaş bir pijama üstü. Etiket: "Jones Kardeşler, Holloway". Mağaza bu kumaşı 1909\'da satmaya başlamış. Collins\'ler bu eve 1905\'te taşınmıştı.'},
 sac:{t:'Bigudi ve saç',x:'Kalıntıların arasında bir kadın bigudisi. Etrafına sarılı, sarıya boyanmış bir tutam saç.'},
 ameliyat:{t:'Kora\'nın ameliyatı',x:'Lillian: Kora yıllar önce karın ameliyatı geçirmiş. Karnının altında belirgin bir iz varmış, kostüm provalarında görmüşler.'},
 zehir:{t:'Hiyosin bulundu',x:'Adli tıp testi: Kalıntıların organlarında ölümcül miktarda hiyosin var.'},
 yaraizi:{t:'Ameliyat izi',x:'Kalıntılardan çıkan deri parçasında eski bir karın ameliyatı izi var. Lillian\'a göre Kora\'nın karnında da tam böyle bir iz vardı: bodrumdaki ceset Kora Collins.'},
 edithbilmiyor:{t:'Edith\'in şaşkınlığı',x:'Edith, broşun Kora\'ya ait olduğunu bilmiyordu. Collins ona "annemden kaldı" demiş. Kora\'nın Amerika\'da olduğuna da inanıyordu.'},
 yilan2:{t:'İkinci mühür',x:'Collins\'in valizinde, Kora\'nın mücevher kutusundan çıkan küçük bir kart. Mühründe yine kanatlı bir yılan. Tek satır: "Borcun ödendi."'}
},
PLACES:{
 house:{crime:1,t:'Collins\'lerin evi',d:'Hilltop Sokağı 39. Yatak odası, salon ve bodrumdaki kömürlük.',art:'house',hs:[
   {id:'c0',x:20,y:50,l:'Kora\'nın gardırobu',c:'gardirop',txt:'Kapağı açıyorsun. Naftalin kokusu. Kürkler, payetli sahne elbiseleri, en az otuz çift ayakkabı. Hepsi yerli yerinde.'},
   {id:'c1',x:45,y:58,l:'Tuvalet masası',c:'mucevher',txt:'Aynanın önünde kadife bir mücevher kutusu. Açıyorsun. İçi bomboş, kadifenin üstünde yüzüklerin bıraktığı izler duruyor.'},
   {id:'c2',x:60,y:66,l:'Komodin çekmecesi',c:'pijamaalt',hidden:1,txt:'Çekmecede katlanmış pijamalar. Hepsi aynı mağazadan: Jones Kardeşler. Üç alt var, iki üst. Bir takımın üstü yok.'},
   {id:'c3',x:70,y:40,l:'Salondaki yazı masası',txt:'Masada yarım kalmış bir mektup: "Sevgili dostlar, Kora\'nın Kaliforniya\'daki ölümünü size bildirmek..." Kâğıt Collins\'in ofisinin antetli kâğıdı. Mürekkep lekeli, birkaç kez baştan yazılmış.'},
   {id:'c4',x:30,y:78,l:'Kömür küreği',flag:'kurek',txt:'Kömürlüğün köşesinde ağır, demir uçlu bir kürek. Ucunda kömür tozu değil, kurumuş kireç var.'},
   {id:'c5',x:50,y:84,l:'Kömürlüğün tuğla zemini',c:'kalinti',hidden:1,lock:'kurek',lockTxt:'Bir tuğla ayağının altında hafifçe oynuyor. Etrafındaki harç diğerlerinden yeni. Ama çıplak elle kaldıramazsın, bir alet lazım.',cine:'cellar',txt:'Küreği tuğlanın kenarına sokuyorsun. Tuğlalar birer birer kalkıyor. Altta toprak, kireç ve dayanılmaz bir koku.'},
   {id:'c6',x:58,y:86,l:'Kalıntıların arasındaki kumaş',c:'pijama',need:'kalinti',txt:'Kireçten bir kumaş parçası çekiyorsun. Çizgili bir pijama üstü. Yakasında hâlâ okunabilen bir etiket: "Jones Kardeşler, Holloway".'},
   {id:'c7',x:42,y:86,l:'Toprakta parlayan bir şey',c:'sac',need:'kalinti',hidden:1,txt:'Metal bir kadın bigudisi. Etrafına sarılı bir tutam saç, sarıya boyanmış.'}
 ]},
 office:{t:'Albion Binası, Collins\'in ofisi',d:'Collins\'in ilaç satış bürosu. Edith Lane de burada çalışıyor.',art:'station',hs:[
   {id:'o1',x:40,y:55,l:'Duvardaki takvim',txt:'1910 takvimi. 31 Ocak\'ın yanına kurşunkalemle küçük bir not: "Moretti\'ler, akşam yemeği." 1 Şubat boş. 2 Şubat\'ın üstünde silinmiş bir şey var.'},
   {id:'o2',x:56,y:55,l:'Collins\'in kilitli olmayan çekmecesi',c:'rehin',hidden:1,txt:'Çekmecenin dibinde, reçetelerin altında katlanmış kâğıtlar. Rehinci makbuzları. Tarihler: 2 Şubat ve 9 Şubat.'}
 ],talk:['harvey','edith']},
 guild:{t:'Müzikhol Kadınlar Derneği',d:'Kora\'nın saymanlık yaptığı dernek. Lillian Nash burada.',art:'square',hs:[
   {id:'g1',x:30,y:45,l:'Pano: gelen mektuplar',c:'istifa',txt:'Panoda iğnelenmiş bir mektup: "Kora Collins adına: Amerika\'ya gitmem gerekiyor, saymanlıktan istifa ediyorum." Altında imza yok, sadece "K." Yazı ince, eğik, düzgün. Kora\'nın kocaman, yuvarlak harflerine hiç benzemiyor.'},
   {id:'g2',x:70,y:40,l:'Duvardaki afiş',c:'foto',txt:'"BELLE AURORA, Londra\'nın Amerikan Bülbülü." Afişte Kora, tüylü şapkası ve göğsünde güneş biçimli bir broşla gülümsüyor.'}
 ],talk:['lillian']},
 pharmacy:{t:'Pike Eczanesi',d:'New Oxford Caddesi. Collins\'in malzeme aldığı eczane.',art:'station',hs:[
   {id:'f1',x:50,y:55,l:'Zehir satış defteri',c:'hiyosin',open:[9,18],txt:'Mr. Pike, kanun gereği tutulan zehir defterini isteksizce açıyor. 17 Ocak 1910 satırında tanıdık bir imza.'}
 ],talk:['pike']},
 yard:{t:'Scotland Yard',d:'Müfettiş Dale\'in odası. Kayıp kişi dosyası burada.',art:'station',hs:[
   {id:'y1',x:40,y:55,l:'Kayıp kişi dosyası',txt:'İnce bir dosya. "Kora Collins, 1 Şubat\'tan beri görülmedi. Kocasının ifadesi: Amerika\'ya gitti. Arkadaşları şikayetçi." Altında Dale\'in notu: "Aile meselesi. Kapatılabilir."'},
   {id:'y2',x:60,y:50,l:'Amerika\'dan gelen telgraf',c:'kayityok',need:'d3',wait:2,waitTxt:'Amerika\'dan henüz cevap gelmedi. Telgraf okyanusu bir günde geçer. Yarın tekrar bak.',txt:'Dale\'in masasında Kaliforniya\'dan gelen telgraf duruyor.'},
   {id:'y3',x:70,y:60,l:'Chicago polisinin mektubu',c:'bruno',need:'terk',txt:'Dale, Collins\'in hikayesini duyunca Chicago\'ya yazmış. Cevap gelmiş.'}
 ],talk:['dale']},
 lab:{t:'Adli tıp masası',d:'Kalıntıların incelendiği yer.',art:'lab',need:'kalinti',lab:1}
},
TALK:{
 harvey:{intro:'Gözlükleri kalın, bıyığı özenle kesilmiş. Sakin, kibar, fazla kibar. "Dedektifler, lütfen oturun. Zavallı Kora için mi geldiniz?"',ex:'n',q:[
   {id:'h1',q:'Kora nerede?',a:'"Amerika\'ya gitti, Şubat başında. Hasta bir akrabası vardı. Sonra orada zatürreye yakalandı. Kaliforniya\'da öldü. Hâlâ inanamıyorum."',ex:'s',lie:1},
   {id:'h2',q:'Cenaze nerede yapıldı?',a:'"Orada yakıldı. Külleri gönderilecek. Bu kadar uzaktan ne yapabilirdim ki?"',ex:'w',lie:1},
   {id:'h3',q:'Kora\'yı son ne zaman gördünüz?',a:'"31 Ocak akşamı. Moretti\'ler yemeğe geldi, gece yarısından sonra gittiler. Sabah kalktığımda Kora gitmişti. Bir not bırakmıştı."',ex:'n'},
   {id:'h4',q:'Edith Lane\'le ilişkiniz nedir?',a:'"Edith benim daktilografım. Çok sadık bir çalışan. Kora gittikten sonra evi toparlamama yardım ediyor, o kadar."',ex:'w',lie:1},
   {id:'h5',q:'Hiyosini neden aldınız?',need:'hiyosin',a:'"Homeopatik ilaçlarım için. Çok küçük dozlarda, sinir hastalıklarına iyi gelir. Bir hekimin zehir alması garip mi?"',ex:'n'}
 ],cf:{
   gardirop:{a:'"Kora sahneden bıkmıştı. Yeni hayatına eski kostümlerini taşımak istemedi." Gözlüğünü siliyor.',ex:'w'},
   mucevher:{a:'"Mücevherlerini yanında götürdü elbette. Kadınlar böyledir."',ex:'n'},
   kayityok:{a:'Uzun bir sessizlik. Gözlüğünü çıkarıyor. "Peki. Öldü demedim, yani... öldü dedim ama ölmedi. Kora beni Bruno Mills diye bir adamla terk etti. Rezalet olmasın diye ölüm uydurdum. Bunu anlarsınız, değil mi?"',ex:'s',c:'terk'},
   bruno:{a:'"Mills değilse başka biridir. Kora\'nın hayranı çoktu." Ama sesi ilk kez titriyor.',ex:'w'},
   rehin:{a:'"O mücevherleri ben aldım, benim parammla. Bana aitti. Borçlarım vardı."',ex:'a'},
   bros:{a:'"Edith\'e ödünç verdim. Kora geri gelmeyecekti, o broş çekmecede çürüyecekti."',ex:'w'},
   istifa:{a:'"Kora acelesi vardı, ben yazdım, o söyledi. Ne var bunda?"',ex:'w'},
   kalinti:{a:'Yüzü bembeyaz oluyor ama sesi hâlâ sakin. "O ev eskidir. Biz taşınmadan önce kim bilir neler olmuştur."',ex:'w'},
   pijama:{a:'"Jones\'tan herkes alışveriş yapar. Londra\'nın yarısı o pijamalardan giyer." Ellerini masanın altına saklıyor.',ex:'w'},
   yaraizi:{a:'Collins hiçbir şey söylemiyor. Bir süre pencereden dışarı bakıyor. Sonra sadece "Avukatımla konuşmak istiyorum" diyor.',ex:'s'}
 }},
 edith:{intro:'Daktilonun başında, parmakları tuşlarda donup kalmış. "Doktor Bey\'i mi soracaksınız? Ben hiçbir şey bilmiyorum."',ex:'w',q:[
   {id:'e1',q:'Kora Collins\'i tanır mıydınız?',a:'"Birkaç kez ofise geldi. Doktor Bey\'e karşı çok sertti, herkesin önünde bağırırdı. Gittiği iyi oldu bence." Hemen pişman oluyor.',ex:'a'},
   {id:'e2',q:'Doktorla aranızda ne var?',a:'"Ben onun daktilografıyım. O kadar." Yanakları kızarıyor.',ex:'w',lie:1},
   {id:'e3',q:'31 Ocak gecesi neredeydiniz?',a:'"Pansiyonumdaydım. Bayan Jackson\'a sorabilirsiniz. Ertesi sabah... Doktor Bey çok yorgun görünüyordu, o kadar."',ex:'n',c:'edithalibi'},
   {id:'e4',q:'O broşu nereden aldınız?',need:'bros',a:'"Doktor Bey hediye etti. Annesinden kalmaymış. Neden soruyorsunuz?"',ex:'n',lie:1}
 ],cf:{
   foto:{a:'Afişe bakıyor, sonra yakasındaki broşa. Elleri titriyor. "Bu... bu Kora Hanım\'ın mı? Bana annesinin olduğunu söyledi. Yemin ederim bilmiyordum!"',ex:'s',c:'edithbilmiyor'},
   gardirop:{a:'"Kora Hanım\'ın kürklerini giymemi istedi. Ben istemedim! Ama Amerika\'da yeni şeyler alır dedi."',ex:'w'},
   kalinti:{a:'Edith bir an sana bakıyor, sonra yere yığılıyor. Kendine geldiğinde fısıldıyor: "Hayır... O bana Amerika\'ya gitti dedi. Ben o evde yattım. O evde..."',ex:'s'},
   rehin:{a:'"Doktor Bey borçları olduğunu söylemişti. Bunlar mıydı?"',ex:'w'}
 }},
 lillian:{intro:'Tüylü şapkası, yüksek sesi, her elinde bir yüzük. "Nihayet! Biri bizi dinleyecek mi? Kora ölmedi, öldürüldü! Ve ben kimin yaptığını biliyorum."',ex:'a',q:[
   {id:'l1',q:'Kora nasıl biriydi?',a:'"Gürültülü, neşeli, cömert. Sahnede kötüydü, kabul, ama sahne dışında bir yıldızdı. Mücevhersiz sokağa çıkmazdı. Gardırobuna aşıktı."',ex:'n'},
   {id:'l2',q:'Neden şüphelendiniz?',a:'"Önce derneğe tuhaf bir istifa mektubu geldi. Sonra \'Amerika\'da öldü\' haberi. Sonra o kız, Edith, baloda Kora\'nın güneş broşunu taktı! Kendi gözlerimle gördüm."',ex:'a',c:'bros'},
   {id:'l3',q:'Sizce kim yaptı?',a:'"O daktilograf kız! Kora\'nın kocasını, evini, mücevherlerini aldı. Kim olacak? Harvey zavallının teki, sinekten korkar."',ex:'a',lie:1},
   {id:'l4',q:'Kora\'nın Amerika\'da tanıdığı biri var mıydı?',a:'"Eskiden bir sevgilisi vardı, Bruno Mills. Bir müzikhol şarkıcısı. Chicago\'ya döndü. Ama Kora bana söylemeden ona gitmez!"',ex:'w'},
   {id:'l5',q:'Kora\'nın vücudunda tanınacak bir iz var mıydı?',need:'kalinti',a:'Lillian bir an susuyor, sonra yüzünü buruşturuyor. "Karnında bir ameliyat izi vardı. Yıllar önce rahim ameliyatı geçirdi. Kostüm provalarında görürdük, utanmazdı."',ex:'s',c:'ameliyat'}
 ],cf:{
   istifa:{a:'"Bu Kora\'nın yazısı değil! Kora kocaman, yuvarlak harflerle yazardı. Bu yazı... bir sekreter yazısı."',ex:'a'},
   edithalibi:{a:'"Pansiyonundaymış! Olabilir... Ama o broş, o kürk! Bir şey biliyor o kız." Ama sesi eskisi kadar emin değil.',ex:'w'},
   kayityok:{a:'"Gördünüz mü! Amerika falan yok! Söyledim size!"',ex:'a'},
   kalinti:{a:'Lillian\'ın elleri ağzına gidiyor. Uzun süre konuşamıyor. "Kora... O evden hiç çıkmamış."',ex:'s'}
 }},
 pike:{intro:'Tezgâhın arkasında, beyaz önlüklü yaşlı bir adam. Kavanozların arasından sana bakıyor. "Reçeteniz var mı, efendim?"',ex:'n',q:[
   {id:'p1',q:'Dr. Collins sizin müşteriniz mi?',a:'"Yıllardır. Homeopatik ilaçları için malzeme alır. Kibar adamdır, borcunu hep öder."',ex:'n'},
   {id:'p2',q:'Son zamanlarda alışılmadık bir şey aldı mı?',a:'"Hmm... Ocak ortasında hiyosin istedi. Beş grain. Bu kadarını yıllardır satmadım, toptancıdan getirtmem gerekti. Deftere yazdım, kanun böyle."',ex:'w'},
   {id:'p3',q:'Hiyosin ne işe yarar?',a:'"Çok az miktarda sakinleştirir. Biraz fazlası insanı önce sersemletir, sonra uyutur. Beş grain mi? Beş grain bir atı bile uyutur, efendim. Sonsuza kadar."',ex:'w'}
 ],cf:{
   zehir:{a:'Pike gözlüğünü çıkarıyor. "Benim sattığım şey mi? Tanrım. O adam bana \'hastalarım için\' dedi."',ex:'s'},
   hiyosin:{a:'"Evet, o satır benim el yazım. Altındaki imza da onun."',ex:'n'}
 }},
 dale:{intro:'Masasında dosyalar, çayı soğumuş. "Collins mi? Kibar adam. Karısı bir aktörle kaçmış, utancından yalan söylemiş. Rezalet, cinayet değil. Dosyayı kapatıyorum."',ex:'n',q:[
   {id:'d1',q:'Collins\'le konuştunuz mu?',a:'"Elbette. Bana her şeyi anlattı, yazılı ifade bile verdi. Utanmış bir koca. Bu kadar."',ex:'n'},
   {id:'d2',q:'Evi aradınız mı?',a:'"Baştan aşağı. Bodrum dahil. Kömürden başka bir şey yok. Zemini sökecek değiliz ya."',ex:'n'},
   {id:'d3',flag:'d3',q:'Amerika\'ya sordunuz mu?',a:'"Arkadaşları ısrar edince Kaliforniya\'ya telgraf çektim. Cevap gelince masama bırakırlar. Ama size söylüyorum, boşuna."',ex:'n'},
   {id:'d4',q:'Edith Lane hakkında ne düşünüyorsunuz?',a:'"Kızın kafası karışık. Ama bir kadının başka bir kadını kömürlüğe gömdüğünü mü düşünüyorsunuz? Hadi canım."',ex:'a'}
 ],cf:{
   kayityok:{a:'Telgrafı uzun uzun okuyor. "Hm. Kaliforniya\'da kayıt yok. Collins\'le bir daha konuşmak lazım."',ex:'w'},
   kalinti:{a:'Dale ayağa kalkıyor, sandalyesi devriliyor. "Kömürlükte mi? Ben o kömürlükteydim. Ayağımın altındaymış..."',ex:'s'},
   rehin:{a:'"Karısı kaçtıktan iki gün sonra mücevherlerini rehine vermiş. Hmm. Bu hoşuma gitmedi."',ex:'w'},
   istifa:{a:'"Antetli kâğıt mı? Collins\'in kendi ofisinin? İlginç."',ex:'w'}
 }}
},
ACCUSE:[
 {q:'Kora Collins\'i kim öldürdü?',o:[['harvey','Dr. Harvey Collins'],['edith','Edith Lane'],['lillian','Lillian Nash'],['yok','Kimse, Kora kaçtı']],ok:['harvey'],
  no:{edith:'Edith o gece pansiyonundaydı. Broşun kimin olduğunu bile bilmiyordu.',lillian:'Şikayeti yapan kişiyi mi suçluyorsunuz? Dale gülmüyor bile.',yok:'Bodrumda bir ceset var. Kimse o bodruma kendi isteğiyle gömülmez.'}},
 {q:'Neden yaptı?',o:[['ask','Edith\'le yeni bir hayat kurmak için'],['para','Kora\'nın mücevherleri için'],['kiskanc','Kora\'nın sevgilisini kıskandığı için'],['kaza','Bir kazaydı, panikledi']],ok:['ask'],
  no:{para:'Mücevherleri rehine verdi ama bu sonradan oldu. Asıl istediği şey para değildi.',kiskanc:'Bruno Mills yıllardır Chicago\'da. Kıskanacak kimse yoktu.',kaza:'Hiyosin iki hafta önceden alınmış. Kaza değil, plan.'}},
 {q:'Bodrumdaki cesedin Kora olduğunu hangi kanıt gösteriyor?',ev:1,o:[['yaraizi','Ameliyat izi'],['sac','Bigudi ve saç'],['kalinti','Bodrumdaki kalıntılar'],['pijama','Pijama üstü']],ok:['yaraizi'],
  no:{sac:'Saç bir ipucu, ama Londra\'da saçını sarıya boyatan çok kadın var.',kalinti:'Kalıntıların kime ait olduğu tek başına belli değil.',pijama:'Pijama gömülme zamanını gösterir, kimliği değil.'}},
 {q:'Ölümü Collins\'e bağlayan kanıt hangisi?',ev:1,o:[['hiyosin','Zehir satış defteri'],['zehir','Hiyosin bulundu'],['rehin','Rehin makbuzları'],['bros','Güneş broşu']],ok:['hiyosin'],
  no:{zehir:'Zehir bulundu, evet. Ama o zehri kimin aldığını gösteren başka bir kayıt var.',rehin:'Bu ölümden sonrasını anlatır, ölümü değil.',bros:'Broş bir hediye. Edith\'i gösteriyor, ölümü değil.'}},
 {q:'Cesedin Collins\'ler oradayken gömüldüğünü ne gösteriyor?',ev:1,o:[['pijama','Pijama üstü'],['kayityok','Amerika\'dan cevap'],['istifa','Sahte istifa mektubu'],['gardirop','Dolu gardırop']],ok:['pijama'],
  no:{kayityok:'Bu, Collins\'in yalan söylediğini gösterir. Gömülme zamanını değil.',istifa:'Mektup bir yalan, ama bodrumla ilgili bir şey söylemiyor.',gardirop:'Gardırop Kora\'nın gitmediğini düşündürür, ama gömülme zamanını göstermez.'}}
],
CINE:{
 intro:[
  {a:'town',t:'Londra, Temmuz. Kuzey Londra\'da sıra sıra tuğla evler. Sis her gece biraz daha erken iniyor.'},
  {a:'house',t:'Beş ay önce, Şubat başında, bir müzikhol şarkıcısı ortadan kayboldu. Kora Collins. Sahnedeki adıyla Belle Aurora.'},
  {a:'station',t:'Kocası Dr. Harvey Collins herkese aynı şeyi söyledi: Kora Amerika\'ya gitti. Birkaç hafta sonra bir haber daha verdi: Kora orada ölmüş.'},
  {a:'locked',t:'Ama Kora\'nın arkadaşları bir şey fark etti. Doktorun genç daktilografı onun evine taşınmıştı ve Kora\'nın broşunu takıyordu.'},
  {a:'station',t:'Scotland Yard\'dan Müfettiş Dale dosyayı kapatmak üzere. Arkadaşların ısrarı üzerine dosya size verildi.'},
  {a:'town',t:'Ortada bir ceset yok. Bir suç işlendiği bile belli değil. Sadece yalanlar var.'}
 ],
 cellar:[{a:'locked',t:'Kürek tuğlanın kenarına giriyor. Bir tuğla kalkıyor, altında bir başkası. Onun altında toprak ve kireç.'},{a:'locked',t:'Fenerin ışığı titriyor. Koku bodrumu dolduruyor. Kirecin içinde, bir zamanlar bir insan olan şey.'}],
 lab:[{a:'lab',t:'Mikroskobun altında küçük bir deri parçası. Ortasında düz, solgun bir çizgi.'},{a:'print',t:'Eski bir ameliyat izi. Belle Aurora hiç Amerika\'ya gitmedi.'}],
 solved:[
  {a:'reveal',t:'Collins\'in ofisine gittiğinizde masası boş. Edith de yok. İkisi bir gece önce Londra\'dan sessizce ayrılmış.'},
  {a:'town',t:'Birkaç gün sonra Kanada\'ya giden bir gemiden telsiz mesajı geliyor. Kaptan iki yolcudan şüphelenmiş: bir baba ve "oğlu". Oğlan kılığında bir genç kadın.'},
  {a:'station',t:'Müfettiş Dale daha hızlı bir gemiyle okyanusu geçiyor. Kanada kıyısında, kılavuz kaptan kılığında güverteye çıkıyor.'},
  {a:'reveal',t:'Bıyığını kesmiş, gözlüklerini çıkarmış Collins onu görünce sadece şunu söylüyor: "Şükürler olsun, bitti. Bu bekleyiş fazla uzun sürdü."'},
  {a:'locked',t:'Collins\'in valizinde, Kora\'nın mücevher kutusundan çıkan küçük bir kart var. Mühründe yine kanatlı bir yılan. "Borcun ödendi."'}
 ],
 fail:[{a:'station',t:'Müfettiş Dale dosyayı "aile meselesi" diye kapatıyor.'},{a:'locked',t:'Dr. Collins ve Edith bir gece sessizce Londra\'dan ayrıldı. Bodrumdaki sır yıllarca orada kaldı. Vakayı baştan açıp yeniden deneyebilirsiniz.'}]
},
REAL:`<div class="real"><h3>Gerçek vaka</h3><p>Bu vaka, 1910'da Londra'da yaşanan <b>Dr. Hawley Harvey Crippen</b> vakasından uyarlandı. Crippen'in karısı, sahne adı Belle Elmore olan müzikhol şarkıcısı Cora, Şubat 1910'da ortadan kayboldu. Crippen önce karısının Amerika'ya gittiğini, sonra orada öldüğünü söyledi. Sevgilisi Ethel Le Neve evine taşındı ve Cora'nın mücevherlerini taktı. Cora'nın arkadaşları Scotland Yard'a gitti.</p><p>Başmüfettiş Walter Dew'in ilk sorgusunda Crippen, karısının başka bir adamla kaçtığını söyledi. Dew ikna oldu, ama Crippen ve Le Neve hemen ülkeden kaçtı. Dew evi yeniden aradı ve kömürlüğün tuğla zemininin altında kireçle örtülmüş kalıntılar buldu. Kalıntılarda hiyosin, bir ameliyat izi, bigudili saç ve Jones Brothers etiketli bir pijama üstü vardı. Crippen'in hiyosin aldığı eczane defterinden ortaya çıktı.</p><p>Le Neve oğlan kılığında, Crippen'le birlikte Kanada'ya giden Montrose gemisindeydi. Kaptan Kendall onları tanıyıp telsizle haber verdi. Dew daha hızlı bir gemiyle önlerine geçti ve Crippen'i tutukladı. Bu, telsizle yakalanan ilk suçlu olarak bilinir. Crippen Kasım 1910'da idam edildi, Le Neve beraat etti. 2007'de yapılan bir DNA çalışması kalıntıların Cora'ya ait olmayabileceğini öne sürdü; bu bulgu hâlâ tartışılıyor.</p><p class="mut small">Oyunda kişi ve yer adları değiştirildi. Bazı ayrıntılar oyun için sadeleştirildi. Mühürlü kart tamamen kurgudur.</p></div>`
};
