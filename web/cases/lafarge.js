// Vaka 3: Tatlı Bir Zehir (Marie Lafarge vakasından uyarlama, Fransa 1840)
window.CASEDATA=window.CASEDATA||{};
CASEDATA.lafarge={
id:'lafarge',
chief:'Sorgu Yargıcı Moreau',
chiefNo:'"Mahkeme bununla ikna olmaz, mösyö. Paris\'teki gazeteler bizi parçalar."',
solvedTxt:'Marianne Ferrand kocasını zehirlemekten mahkum edildi. Kâtip Barral\'ın adı temize çıktı.',
ready:'marsh',minClues:9,endClue:'yilan3',
hubPos:{chateau:[24,50],mill:[70,62],pharmacy:[44,76],court:[60,30],cemetery:[14,24],lab:[52,20]},
lab:{t:'Marsh aygıtı',art:'lab',d:'Profesör Orsini\'nin Paris\'ten getirdiği yeni yöntem: şüpheli maddeyi ısıtıp çıkan gazı soğuk porselene tutmak. Arsenik varsa porselende parlak, siyah bir leke kalır.',tests:[
 {id:'mide',l:'Charles\'ın mide örneğini test et',need:['mide'],ok:'Örnek mezardan alındı',no:'Önce mezardan örnek alınmalı',who:'Mide örneği',res:'Alev mavi, porselen soğuk... Ve yavaş yavaş beliren parlak, siyah bir halka. Arsenik. Charles Ferrand zehirlenerek öldü.',c:'marsh',cine:'marsh',min:60},
 {id:'bardak',l:'Yumurtalı süt bardağındaki tortuyu test et',need:['bardak'],ok:'Tortu elinde',no:'Test edilecek bir şey yok',who:'Bardaktaki tortu',res:'Porselende yine siyah bir leke. Charles\'ın son günlerde içtiği yumurtalı sütte arsenik var.',c:'yumurtatest'},
 {id:'fare',l:'Fare yemini test et',need:['fareornek'],ok:'Fare yemi elinde',no:'Test edilecek fare yemi yok',who:'Fare yemi',res:'Porselen tertemiz kalıyor. Tekrar deniyorsun. Yine temiz. "Fareler için" alınan arseniğin fare yemine hiç girmediği anlaşılıyor. İçinde sadece un ve karbonat var.',c:'farezehir'},
 {id:'kutu',l:'Malakit kutudaki beyaz tozu test et',need:['kutu'],ok:'Kutu elinde',no:'Test edilecek toz yok',who:'Malakit kutu',res:'Siyah, parlak bir leke. Neredeyse saf arsenik. Marianne\'ın her zaman yanında taşıdığı kutunun içinde.',c:'kutuarsenik'}
]},
P:{
 marianne:{id:'marianne',name:'Marianne Ferrand',role:'Charles\'ın dul eşi, 24',skin:'#ecd0b8',hair:'#1a1210',cloth:'#141218',female:1,bg:'#2a2030',collar:'#e8e0d8',eye:'#3a2a1a'},
 madame:{id:'madame',name:'Madame Ferrand',role:'Charles\'ın annesi',skin:'#dcbca0',hair:'#a8a098',cloth:'#1a1616',female:1,shawl:'#2a2224',wrinkle:1,bg:'#2a2428'},
 anne:{id:'anne',name:'Anne Brunel',role:'Hizmetçi',skin:'#e4c0a0',hair:'#6a4a2a',cloth:'#4a4a52',female:1,bg:'#2a2a30',collar:'#f0ece4'},
 barral:{id:'barral',name:'Denis Barral',role:'Dökümhanenin kâtibi',skin:'#d4aa88',hair:'#2a1a10',cloth:'#3a3428',mous:1,bg:'#2a2418',collar:'#d8d0c0',eye:'#2a2010'},
 fayolle:{id:'fayolle',name:'Mösyö Fayolle',role:'Köy eczacısı',skin:'#d8b494',hair:'#bcb4ac',cloth:'#2a3a30',glasses:1,bg:'#1a2a22',collar:'#e8e4da'},
 moreau:{id:'moreau',name:'Yargıç Moreau',role:'Sorgu yargıcı',skin:'#d4aa8a',hair:'#3a3028',cloth:'#141418',mous:1,bg:'#1a1a22',collar:'#f0ece4'},
 mazel:{id:'mazel',name:'Dr. Mazel',role:'Köy doktoru',skin:'#d8b090',hair:'#5a4a3a',cloth:'#2a2420',bg:'#2a2018',collar:'#e8e0d2',eye:'#4a3a2a'}
},
CL:{
 pasta:{t:'Paris\'e giden pasta',x:'Aralık\'ta Marianne, Paris\'te iş için bulunan Charles\'a bir pasta gönderdi. Charles pastadan bir dilim yedikten sonra bütün gece kustu. Otel görevlisinin mektubu masada.'},
 arsenik1:{t:'Marianne\'ın arsenik alımları',x:'Eczane defteri: Marianne Ferrand 12 Aralık\'ta ve 2 Ocak\'ta arsenik almış. İkisinde de not: "Şatodaki fareler için."'},
 arsenik2:{t:'Barral\'ın arsenik alımı',x:'Eczane defteri: Kâtip Denis Barral 5 Ocak\'ta arsenik almış. Barral bunu kimseye söylememiş.'},
 anne:{t:'Anne\'ın gördüğü',x:'Hizmetçi Anne: Marianne, Charles\'ın yumurtalı sütüne beyaz bir toz karıştırıyordu. Sorunca "portakal çiçeği şekeri" dedi.'},
 bardak:{t:'Yumurtalı süt bardağı',x:'Charles\'ın odasında, komodinin arkasına itilmiş bir bardak. Dibinde kurumuş, beyaz bir tortu.'},
 kutu:{t:'Malakit kutu',x:'Marianne\'ın odasında, çekmecenin içinde yeşil taştan küçük bir kutu. İçinde beyaz bir toz. Anne, Marianne\'ın bu kutuyu her zaman cebinde taşıdığını söylüyor.'},
 fareornek:{t:'Fare yemi',x:'Mahzende, Marianne\'ın "arsenikle hazırladığı" fare yemi. Kaplar dolu, fareler hiç dokunmamış.'},
 ilkmektup:{t:'Düğün gecesi mektubu',x:'Marianne\'ın evliliklerinin ilk gecesi Charles\'a yazdığı mektup: başka birini sevdiğini, kendisini bırakmazsa arsenik içeceğini yazmış. Sonra "şakaydı" demiş.'},
 elmas:{t:'Kayıp elmaslar',x:'Marianne\'ın eşyalarının arasında, bir arkadaşının aylar önce çalındığını bildirdiği elmas kolye. Marianne yalan söylemekte ustaymış.'},
 borc:{t:'Dökümhanenin borçları',x:'Defterler: Ferrand ailesinin dökümhanesi batmak üzere. Charles, Marianne\'a zengin olduğunu söyleyerek evlenmiş. Şato aslında yıkık bir manastır.'},
 yerlitest:{t:'Dr. Mazel\'in testi',x:'Köy doktoru Charles\'ın mide içeriğini eski yöntemle test etmiş ve "arsenik bulunamadı" demiş. Kendi yöntemine de pek güvenmiyor.'},
 barralkavanoz:{t:'Değirmendeki kavanoz',x:'Barral\'ın aldığı arsenik, değirmenin ambarında mühürlü bir kavanozda. Mühür hiç açılmamış, kavanoz ağzına kadar dolu.'},
 madamebarral:{t:'Madame\'ın siparişi',x:'Madame Ferrand, Barral\'a değirmendeki fareler için arsenik aldırdığını doğruladı. Gelinine güvenmediği için ondan saklamış.'},
 marsh:{t:'Marsh testi: arsenik',x:'Profesör Orsini\'nin Marsh testi: Charles Ferrand\'ın mezardan alınan mide örneğinde arsenik var. Köy doktorunun testi yanılmış.'},
 yumurtatest:{t:'Bardakta arsenik',x:'Charles\'ın son günlerde içtiği yumurtalı sütün bardağındaki tortuda arsenik çıktı.'},
 farezehir:{t:'Fare yeminde arsenik yok',x:'Marianne\'ın "fareler için" diye aldığı arsenikle hazırlandığı söylenen fare yemi test edildi. İçinde hiç arsenik yok.'},
 kutuarsenik:{t:'Kutuda arsenik',x:'Marianne\'ın her zaman yanında taşıdığı malakit kutudaki beyaz toz: neredeyse saf arsenik.'},
 yilan3:{t:'Üçüncü mühür',x:'Marianne\'ın mücevher kutusunda, kadifenin altında bir kart. Mühründe kanatlı bir yılan. "Kendini kurtar. Biz de seni."'}
},
PLACES:{
 chateau:{crime:1,t:'Glandier Şatosu',d:'Ferrand ailesinin yıkık manastırdan bozma evi. Charles burada öldü.',art:'house',hs:[
   {id:'l0',x:20,y:50,l:'Charles\'ın yatağı',txt:'Ölüm döşeği hâlâ toplanmamış. Yastıkta sarımsı lekeler. Başucunda ilaç şişeleri, bir kaşık, kurumuş mum.'},
   {id:'l1',x:30,y:60,l:'Komodinin arkası',c:'bardak',hidden:1,txt:'Komodini çekiyorsun. Duvara dayanmış, unutulmuş bir bardak. Dibinde kurumuş beyaz bir tortu var.'},
   {id:'l2',x:60,y:55,l:'Marianne\'ın çalışma masası',c:'pasta',txt:'Masada Paris\'teki otelden gelen bir mektup: "Mösyö Ferrand, hanımefendinin gönderdiği pastadan yedikten sonra bütün gece hastalandı."'},
   {id:'l3',x:66,y:45,l:'Marianne\'ın çekmecesi',c:'kutu',hidden:1,lock:'anahtar3',lockTxt:'Çekmece kilitli. Marianne anahtarı üzerinde taşıyor olmalı. Ya da hizmetçiler nerede durduğunu biliyordur.',txt:'Çekmecede mendiller, mektuplar ve yeşil taştan küçük bir kutu. Kapağını açıyorsun: beyaz bir toz.'},
   {id:'l4',x:72,y:62,l:'Mücevher kutusu',c:'elmas',hidden:1,txt:'Kadife kutunun alt katında, mendile sarılı bir elmas kolye. Marianne\'ın değil. Aylar önce bir arkadaşının evinden çalındığı bildirilmiş.'},
   {id:'l5',x:40,y:40,l:'Yazı kutusu',c:'ilkmektup',hidden:1,txt:'Charles\'ın eşyaları arasında katlanmış bir mektup. Marianne\'ın el yazısı. Tarih: düğün gecesi.'},
   {id:'l6',x:50,y:82,l:'Mahzendeki fare yemi',c:'fareornek',txt:'Mahzende, köşelere dizilmiş fare yemi kapları. Dolu. Fareler kapların etrafında dolaşmış ama hiçbirine dokunmamış.'},
   {id:'l7',x:80,y:30,l:'Muhasebe defterleri',c:'borc',txt:'Charles\'ın odasındaki dolapta borç senetleri, ödenmemiş faturalar, bankadan gelen uyarılar.'}
 ],talk:['marianne','madame','anne']},
 mill:{t:'Dökümhane ve değirmen',d:'Nehrin kıyısında, Ferrand\'ların batmakta olan dökümhanesi.',art:'well',hs:[
   {id:'m0',x:40,y:55,l:'Kâtibin masası',txt:'Barral\'ın masası düzenli. Fazla düzenli. Defterlerde birkaç sayfa yırtılmış. Kalan sayfalarda Charles\'ın imzasıyla bir sürü senet.'},
   {id:'m1',x:70,y:60,l:'Ambardaki raf',c:'barralkavanoz',need:'madamebarral',txt:'Madame\'ın tarif ettiği yerde, unun arkasında mühürlü bir kavanoz. Etiketinde eczanenin adı ve tarih: 5 Ocak.'}
 ],talk:['barral']},
 pharmacy:{t:'Uzerche Eczanesi',d:'Köyün tek eczanesi. Zehir defteri burada tutuluyor.',art:'station',hs:[
   {id:'p0',x:50,y:55,l:'Zehir defteri',c:'arsenik1',open:[8,19],txt:'Mösyö Fayolle defteri açıyor. Aralık ve Ocak sayfalarında tanıdık bir isim.'},
   {id:'p1',x:62,y:55,l:'Defterin sonraki sayfası',c:'arsenik2',need:'arsenik1',open:[8,19],txt:'Sayfayı çeviriyorsun. 5 Ocak: başka bir imza.'}
 ],talk:['fayolle']},
 court:{t:'Adliye',d:'Yargıç Moreau\'nun odası. Köy doktoru da burada ifade veriyor.',art:'station',hs:[
   {id:'j0',x:50,y:55,l:'Dosya: ilk otopsi raporu',c:'yerlitest',txt:'Dr. Mazel\'in raporu: "Mide içeriğinde, bilinen yöntemlerle arsenik tespit edilememiştir." Altında Mazel\'in titrek imzası.'}
 ],talk:['moreau','mazel']},
 cemetery:{t:'Köy mezarlığı',d:'Kilisenin arkasında. Charles Ferrand burada gömülü.',art:'locked',secret:1,need:'izin',hs:[
   {id:'g0',x:50,y:60,l:'Charles Ferrand\'ın mezarı',flag:'mide',cine:'mezar',txt:'Mezarcılar toprağı kaldırıyor. Tabut açılıyor. Profesör Orsini eldivenlerini giyip örnek alıyor. Kimse konuşmuyor.'}
 ]},
 lab:{t:'Marsh aygıtı',d:'Profesör Orsini\'nin adliyede kurduğu masa.',art:'lab',need:'orsini',lab:1}
},
TALK:{
 marianne:{intro:'Siyahlar içinde, solgun, kusursuz. Pencerenin önünde oturuyor. "Beni de mi suçlamaya geldiniz? Kocamın annesi gibi?"',ex:'s',q:[
   {id:'a1',q:'Charles nasıl hastalandı?',a:'"Paris\'teydi. Yediği bir şey dokundu herhalde. Eve döndüğünde çok halsizdi. Ben gece gündüz başında bekledim, kendi ellerimle besledim."',ex:'s'},
   {id:'a2',q:'Paris\'e pasta gönderdiniz mi?',a:'"Küçük kurabiyeler gönderdim, sevgimin bir işareti olarak. Ama oraya büyük bir pasta varmış. Ben büyük pasta göndermedim! Biri değiştirmiş olmalı."',ex:'w',lie:1},
   {id:'a3',q:'Neden arsenik aldınız?',need:'arsenik1',a:'"Fareler için! Bu şato farelerle dolu, geceleri uyuyamıyorduk. Arseniği Barral\'a verdim, o yem yaptı. Ona sorun."',ex:'n',lie:1},
   {id:'a4',q:'Evliliğiniz mutlu muydu?',a:'"Elbette. Charles iyi bir adamdı." Bakışlarını pencereye çeviriyor. "İyi bir adamdı."',ex:'w',lie:1},
   {id:'a5',q:'Charles\'a ne içiriyordunuz?',need:'anne',a:'"Yumurtalı süt, ıhlamur, et suyu. Ne verdiysem iyileşsin diye verdim. İçine biraz portakal çiçeği şekeri koyardım, severdi."',ex:'n',lie:1}
 ],cf:{
   ilkmektup:{a:'"O mektup... Gençtim, korkmuştum. Beni bir yabancıyla, bu harabeye evlendirdiler! Sonra Charles\'ı sevmeyi öğrendim." Sesi titremiyor.',ex:'a'},
   elmas:{a:'"Arkadaşım bana emanet etti! Kocasından saklamamı istedi." Ama gözleri bir an kaçıyor.',ex:'w'},
   borc:{a:'"Zengin olduğunu söyledi. Şato dedi, dökümhane dedi. Geldim, yıkık bir manastır ve fareler buldum." İlk kez öfkeli.',ex:'a'},
   farezehir:{a:'Uzun bir sessizlik. "Barral yanlış hazırlamıştır. Ben ne bileyim fare yemi yapmayı?"',ex:'w'},
   kutuarsenik:{a:'"O kutu... Arseniği orada saklıyordum, fareler için." Sesi ilk kez kırılıyor. "Ben onu sevmedim, evet. Ama..." Cümleyi bitirmiyor.',ex:'s'},
   barralkavanoz:{a:'"Barral\'ın kavanozu mu? Ne ilgisi var? O adam yalancı! Ona bakın!"',ex:'a'},
   marsh:{a:'Marianne ayağa kalkıyor. "Paris\'teki bilim adamları, köy doktoru, hepsi farklı şey söylüyor. Bana inanmayacaksınız, biliyorum." Ağlamıyor.',ex:'s'}
 }},
 madame:{intro:'Siyah şalının içinde kaskatı. Elinde tespih. "O kadın oğlumu öldürdü. Bunu söylemek için Paris\'ten dedektif gelmesine gerek yoktu."',ex:'a',q:[
   {id:'b1',q:'Neden bu kadar eminsiniz?',a:'"Oğlum ölürken bana \'Anne, beni zehirliyorlar\' dedi. Yanında kim vardı? O. Sabah, öğle, akşam. Hiç kimseyi yaklaştırmadı."',ex:'a'},
   {id:'b2',q:'Marianne\'la evlilikleri nasıldı?',a:'"İlk gece odasına kapandı, oğluma bir mektup yazdı. Başka birini seviyormuş. Arsenik içecekmiş! Sonra özür diledi, güldü. Ben o gün anladım."',ex:'a'},
   {id:'b3',q:'Şatoda arsenik var mıydı?',a:'"O aldı. Fareler için diye. Fare falan öldüğü yok." Bir an duraksıyor. "Başka arsenik yok bu evde."',ex:'w',lie:1},
   {id:'b4',q:'Barral hakkında ne düşünüyorsunuz?',a:'"Oğlumun kâtibi. Sadık bir çocuk. Onu karıştırmayın."',ex:'n'}
 ],cf:{
   arsenik2:{a:'Tespihi duruyor. "Peki. Barral\'a ben aldırdım. Değirmende de fare var. O kadına güvenmediğim için kimseye söylemedim. Kavanoz ambarda, unun arkasında. Kendiniz bakın."',ex:'w',c:'madamebarral'},
   borc:{a:'"Borç mu? Her aile borçlanır. Oğlum çok çalışıyordu, düzeltecekti." Sesi alçalıyor.',ex:'s'},
   ilkmektup:{a:'"Gördünüz mü? Ben size söyledim. Arsenik! Daha ilk geceden!"',ex:'a'},
   marsh:{a:'Madame Ferrand haç çıkarıyor, bir şey söylemeden oturuyor. Sonra fısıldıyor: "Oğlum..."',ex:'s'}
 }},
 anne:{intro:'Önlüğünü sıkıca tutmuş, kapının yanında duruyor. "Hanımefendi beni görmesin, mösyö. Rica ederim."',ex:'w',q:[
   {id:'n1',q:'Charles\'ın son günlerinde ne gördün?',a:'"Madam her yemeği kendisi hazırlardı, kimseye bırakmazdı. Bir gece mutfakta, beyefendinin yumurtalı sütüne beyaz bir toz karıştırdığını gördüm. Sordum. \'Portakal çiçeği şekeri\' dedi."',ex:'w',c:'anne'},
   {id:'n2',q:'Marianne\'ın anahtarları nerede durur?',a:'"Küçük çekmecenin anahtarını dikiş kutusunda saklar. Ben toz alırken gördüm."',ex:'n',flag:'anahtar3'},
   {id:'n3',q:'Barral sık gelir miydi?',a:'"Kâtip mi? Mutfağa da gelirdi, beyefendinin odasına da. Ama yemeklere dokunmazdı. Bir kere ilaç şişelerine baktığını gördüm, o kadar." Sesini alçaltıyor: "Ondan da hoşlanmam."',ex:'w'},
   {id:'n4',q:'Marianne\'ın her zaman taşıdığı bir şey var mıydı?',a:'"Yeşil taştan küçük bir kutu. Hiç yanından ayırmazdı. İçinde ne olduğunu hiç söylemedi."',ex:'n'}
 ],cf:{
   bardak:{a:'"Bu bardak! Beyefendinin son içtiği. Madam bana \'bunu hemen yıka\' demişti. Ben de unuttum, komodinin arkasında kalmış."',ex:'w'},
   kutu:{a:'"Evet, bu o kutu. Madam hep yanında taşırdı."',ex:'n'},
   farezehir:{a:'"Fare yemi mi? Madam onu bir gün önce mahzene kendisi koymuştu. Barral\'a hiç vermedi."',ex:'w'}
 }},
 barral:{intro:'Defterin başında, mürekkep parmaklarında. Gülümsemesi çabuk ve ince. "Dedektifler! Buyurun. Zavallı Mösyö Charles. Neye ihtiyacınız varsa."',ex:'n',q:[
   {id:'r1',q:'Charles\'la aranız nasıldı?',a:'"Patronumdu, dostumdu. Birlikte dökümhaneyi kurtaracaktık. Paris\'e de beraber gittik."',ex:'n'},
   {id:'r2',q:'Marianne size fare yemi yaptırdı mı?',need:'arsenik1',a:'"Fare yemi mi? Bana öyle bir şey vermedi. Hanımefendi bana pek bir şey vermezdi, beni sevmezdi."',ex:'w'},
   {id:'r3',q:'Sizce kim yaptı?',a:'"Ben bir şey demem. Ama bir kadın kocasından nefret ediyorsa... Herkes biliyor işte."',ex:'n'},
   {id:'r4',q:'Senetlerde Charles\'ın imzası neden bu kadar çok?',need:'borc',a:'Gülümsemesi donuyor. "İşler kötüydü. Mösyö Charles bana imzalama yetkisi vermişti. Yasal, yasal." Fazla hızlı konuşuyor.',ex:'w',lie:1}
 ],cf:{
   arsenik2:{a:'Kalemini bırakıyor. "Ben... Evet, arsenik aldım. Ama kendim için değil! Söyleyemem, bir söz verdim." Terliyor.',ex:'w'},
   madamebarral:{a:'Barral derin bir nefes alıyor. "Madame söyledi demek. Evet, onun için aldım. Kavanozu açmadım bile. Gelinine güvenmiyordu."',ex:'n'},
   barralkavanoz:{a:'"Gördünüz mü? Mühür bile açılmamış. Ben kimseyi zehirlemedim. Senetler... o başka bir hikâye."',ex:'n'},
   kutuarsenik:{a:'"Kendi kutusunda mı?" Barral\'ın yüzünde rahatlamaya benzer bir şey beliriyor.',ex:'n'}
 }},
 fayolle:{intro:'Tezgâhın arkasında, porselen havanların arasında yaşlı bir adam. "Bu dava köyü ikiye böldü, mösyö. Ben sadece defter tutarım."',ex:'n',q:[
   {id:'f1',q:'Marianne Ferrand arsenik aldı mı?',a:'"İki kez. Her seferinde fareler dedi. Kibar, okumuş bir hanım. Kim şüphelenir?"',ex:'n'},
   {id:'f2',q:'Başka kim arsenik aldı?',a:'"Bu kışın başka alıcısı da oldu. Defterde yazar. Ben dedikodu yapmam."',ex:'w'},
   {id:'f3',q:'Arsenik nasıl anlaşılır?',a:'"Tatsız, kokusuz, suda erir. Belirtileri kolera gibidir: kusma, ishal, kramp. Köy doktorları çoğu zaman anlamaz." Gözlüğünü düzeltiyor. "Paris\'te yeni bir test varmış. Marsh testi. Ölüden bile bulurmuş."',ex:'n'}
 ],cf:{
   yerlitest:{a:'"Mazel iyi doktordur ama eski yöntemle çalışır. O yöntemle ben de bir şey bulamam."',ex:'n'},
   farezehir:{a:'"Fare yeminde arsenik yok mu? O zaman aldığı arsenik nereye gitti?"',ex:'w'}
 }},
 moreau:{intro:'Masasında dağ gibi dosyalar. Yorgun, kibar, sabırsız. "Bütün Fransa bu davayı konuşuyor. Gazeteler Marianne\'ı ya azize ya cadı yapıyor. Bana gerçeği getirin."',ex:'n',q:[
   {id:'j1',q:'Ölüm sebebi ne?',a:'"Dr. Mazel test etti, arsenik bulamadı. Avukatlar bunu bayrak yaptı. Belki gerçekten koleradır. Belki değildir."',ex:'n'},
   {id:'j2',q:'Paris\'ten bir uzman çağırabilir misiniz?',need:'yerlitest',flag:'orsini',a:'"Profesör Orsini. Paris\'in en iyi toksikoloğu. Yeni bir yöntemi var. Onu çağırırım, laboratuvarını burada kurar." Bir kâğıda not alıyor.',ex:'n'},
   {id:'j3',q:'Mezarı açma izni verir misiniz?',need:'orsini',flag:'izin',a:'"Mezar açmak... Kolay karar değil. Ama Orsini burada olacaksa, evet. İzni imzalıyorum. Gece açın, köylüler görmesin."',ex:'w'},
   {id:'j4',q:'Barral hakkında ne biliyorsunuz?',a:'"Kâtip mi? Dökümhanede senetlerle ilgili bir şikâyet var. Sahtecilik olabilir. Ama sahtecilik ayrı, zehir ayrı."',ex:'n'}
 ],cf:{
   marsh:{a:'"Siyah bir leke mi? Porselende?" Raporu iki kez okuyor. "Bu her şeyi değiştirir."',ex:'w'},
   elmas:{a:'"Çalıntı elmaslar mı? Bu kadın hakkında ne çok şey bilmiyormuşuz."',ex:'w'},
   barralkavanoz:{a:'"Mühürlü ve dolu. Barral\'ın arseniği kullanılmamış. Peki."',ex:'n'}
 }},
 mazel:{intro:'Elinde şapkası, gözleri yerde. "Testi ben yaptım. Bir şey bulamadım. Bunu herkese söyledim. Bundan fazlası elimden gelmez."',ex:'w',q:[
   {id:'z1',q:'Charles\'ın belirtileri nelerdi?',a:'"Kusma, şiddetli karın ağrısı, kramplar, susuzluk. Önce kolera dedim. Ama köyde başka kolera vakası yoktu." Sesini alçaltıyor: "Bu beni rahatsız etti."',ex:'w'},
   {id:'z2',q:'Testinize güveniyor musunuz?',a:'"Elimdeki yöntem kaba. Örnekler de iyi saklanmadı. Bulamadım dedim, olmadığını değil." Yere bakıyor.',ex:'s'},
   {id:'z3',q:'Marianne kocasına bakarken ne gördünüz?',a:'"Çok özenliydi. Hiç başından ayrılmadı. Herkesi uzaklaştırdı. O zaman bunun sevgi olduğunu düşündüm."',ex:'n'}
 ],cf:{
   marsh:{a:'Dr. Mazel gözlerini kapatıyor. "Tanrım. Ben onu kolera diye gömdürdüm."',ex:'s'},
   anne:{a:'"Beyaz toz mu? Yumurtalı sütte? Ben o sütü ona iyi gelsin diye önermiştim..."',ex:'s'}
 }}
},
ACCUSE:[
 {q:'Charles Ferrand\'ı kim öldürdü?',o:[['marianne','Marianne Ferrand'],['barral','Denis Barral'],['madame','Madame Ferrand'],['yok','Kimse, koleradan öldü']],ok:['marianne'],
  no:{barral:'Barral bir sahtekâr olabilir, ama aldığı arsenik mühürlü bir kavanozda duruyor.',madame:'Bir anne oğlunu mu? Yargıç dosyayı kapatıp size bakıyor.',yok:'Köyde başka kolera vakası yok. Ve bir de test var.'}},
 {q:'Neden yaptı?',o:[['mutsuz','Aldatıldığı bu evlilikten kurtulmak için'],['para','Mirası almak için'],['ask','Başka bir adamla evlenmek için'],['kaza','Bir kazaydı, ilaç sanıyordu']],ok:['mutsuz'],
  no:{para:'Miras mı? Dökümhane batmak üzere, ortada sadece borç var.',ask:'İlk gece mektubunda başka birinden söz ediyor ama o adam hiç ortaya çıkmadı.',kaza:'Fare yemine hiç girmeyen arsenik ve haftalarca süren dozlar. Kaza değil.'}},
 {q:'Charles\'ın zehirlendiğini ne kanıtlıyor?',ev:1,o:[['marsh','Marsh testi: arsenik'],['yerlitest','Dr. Mazel\'in testi'],['pasta','Paris\'e giden pasta'],['anne','Anne\'ın gördüğü']],ok:['marsh'],
  no:{yerlitest:'Mazel\'in testi hiçbir şey bulamadı. Avukatlar bunu kullanıyor.',pasta:'Pasta bir şüphe. Kanıt değil.',anne:'Anne bir toz gördü. Ne olduğunu bilmiyor.'}},
 {q:'Zehri Marianne\'ın verdiğini en güçlü ne gösteriyor?',ev:1,o:[['kutuarsenik','Kutuda arsenik'],['farezehir','Fare yeminde arsenik yok'],['yumurtatest','Bardakta arsenik'],['ilkmektup','Düğün gecesi mektubu']],ok:['kutuarsenik','farezehir'],
  no:{yumurtatest:'Bardakta arsenik var, ama o bardağa mutfakta başkası da dokunmuş olabilir.',ilkmektup:'Mektup bir niyet gösterir, eylem değil.'}},
 {q:'Kâtip Barral\'ı ne aklıyor?',ev:1,o:[['barralkavanoz','Değirmendeki kavanoz'],['madamebarral','Madame\'ın siparişi'],['elmas','Kayıp elmaslar'],['borc','Dökümhanenin borçları']],ok:['barralkavanoz'],
  no:{madamebarral:'Madame\'ın sözü yetmez. Arseniğin gerçekten kullanılmadığını göstermek lazım.',elmas:'Elmaslar Marianne\'la ilgili, Barral\'la değil.',borc:'Borçlar Barral\'ı aklamaz. Tersine, onu şüpheli yapar.'}}
],
CINE:{
 intro:[
  {a:'town',t:'Fransa, Corrèze. Ocak. Kar, ormanların ve yıkık bir manastırın üstüne sessizce yağıyor.'},
  {a:'house',t:'Charles Ferrand, Paris\'ten eve hasta döndü. İki hafta boyunca kustu, kıvrandı, eridi. 14 Ocak gecesi öldü.'},
  {a:'locked',t:'Annesi bir gün bile beklemedi: "Gelinim oğlumu zehirledi." Gelin Marianne, Paris\'te büyümüş, okumuş, yirmi dört yaşında bir kadın.'},
  {a:'station',t:'Köy doktoru test etti ve zehir bulamadı. Bütün Fransa ikiye bölündü: Marianne bir katil mi, yoksa bir kurban mı?'},
  {a:'town',t:'Yargıç Moreau dosyayı size verdi. Zehir varsa bulun. Yoksa bir kadını kurtarın.'}
 ],
 mezar:[{a:'locked',t:'Gece yarısı. Fenerlerin ışığı karda titriyor. Mezarcılar sessizce kazıyor.'},{a:'locked',t:'Kürek tahtaya çarpıyor. Kimse konuşmuyor. Profesör Orsini eldivenlerini giyiyor.'}],
 marsh:[{a:'lab',t:'Gaz alevin içinden geçiyor. Orsini soğuk bir porselen tabağı alevin üstüne tutuyor.'},{a:'print',t:'Porselende, yavaş yavaş, parlak siyah bir halka beliriyor. Arsenik.'}],
 solved:[
  {a:'reveal',t:'Marianne Ferrand mahkemeye siyahlar içinde geliyor. Salon tıklım tıklım. Paris gazeteleri her kelimesini yazıyor.'},
  {a:'station',t:'Orsini kürsüde porselen tabağı gösteriyor. Siyah halka herkesin önünde. Salonda bir uğultu.'},
  {a:'reveal',t:'Marianne hiç ağlamıyor. Kararı duyduğunda sadece başını kaldırıyor ve pencereye bakıyor.'},
  {a:'house',t:'Glandier\'de Madame Ferrand oğlunun odasını kilitliyor. Anahtarı kuyuya atıyor.'},
  {a:'locked',t:'Marianne\'ın mücevher kutusunda, kadifenin altında küçük bir kart var. Mühründe yine kanatlı bir yılan. "Kendini kurtar. Biz de seni."'}
 ],
 fail:[{a:'station',t:'Yargıç Moreau dosyayı "doğal ölüm" diye kapatıyor.'},{a:'locked',t:'Marianne Ferrand Paris\'e döndü. Glandier\'de bir mezar ve cevapsız bir soru kaldı. Vakayı baştan açıp yeniden deneyebilirsiniz.'}]
},
REAL:`<div class="real"><h3>Gerçek vaka</h3><p>Bu vaka, 1840'ta Fransa'da yaşanan <b>Marie Lafarge</b> vakasından uyarlandı. Marie Capelle, kendisine zengin olduğunu söyleyen dökümhane sahibi Charles Lafarge'la evlendi ve Le Glandier'deki yıkık bir manastıra taşındı. İlk gece Charles'a başka birini sevdiğini ve arsenik içeceğini yazdığı bir mektup yazdı.</p><p>Charles Paris'teyken Marie'nin gönderdiği bir pastayı yedikten sonra hastalandı. Eve döndü ve 14 Ocak 1840'ta öldü. Marie fareler için arsenik almıştı, ama hazırlanan fare yeminde arsenik çıkmadı. Hizmetçi Anna Brun, Marie'nin içeceklere beyaz bir toz karıştırdığını söyledi. Marie'nin yanında taşıdığı malakit kutuda arsenik bulundu. Kâtip Denis Barbier de gizlice arsenik almıştı ve bazıları onu suçladı.</p><p>Yerel doktorların testleri sonuçsuz kaldı. Ünlü toksikolog Mathieu Orfila, yeni Marsh testiyle mezardan çıkarılan kalıntılarda arsenik buldu. Bu, adli toksikolojinin bir mahkemede ilk kez belirleyici olduğu davalardan biridir. Marie ömür boyu hapse mahkum edildi ve hep suçsuz olduğunu söyledi. Dava bugün bile tartışılıyor.</p><p class="mut small">Oyunda kişi ve yer adları değiştirildi. Bazı ayrıntılar oyun için düzenlendi. Mühürlü kart tamamen kurgudur.</p></div>`
};
