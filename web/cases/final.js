// Final: Kanatlı Yılan (H. H. Holmes vakasından uyarlama, Chicago/Philadelphia/Toronto 1894-95)
window.CASEDATA=window.CASEDATA||{};
CASEDATA.final={
id:'final',
chief:'Dedektif Gayle',
chiefNo:'"Bu adam yalan söylemekten zevk alıyor, dedektifler. Ona bir hikâye daha anlatma fırsatı vermeyelim. Bana kanıt getirin."',
solvedTxt:'Dr. Henry Webb, Ben Fessel\'i öldürmekten mahkum edildi. Toronto\'daki bodrum ve Chicago\'daki bina geri kalanını anlattı.',
ready:'kasa',minClues:16,endClue:'yilandefter',
hubPos:{callowhill:[22,56],insurance:[36,30],carrie:[14,30],police:[50,46],toronto:[30,78],castle:[70,40],upstairs:[78,24],basement:[84,58],lab:[56,70]},
lab:{t:'Philadelphia morgu',art:'lab',d:'Şehir morgunun soğuk odası. Dr. Matthews önlüğünü bağlıyor. "Mezardan çıkarmak, kesmek, tartmak. Ne istiyorsanız söyleyin, dedektifler."',tests:[
 {id:'kimlik',l:'Callowhill\'deki cesedi mezardan çıkarıp kimliğini doğrula',need:['police10','plan'],ok:'Poliçe ve Hedley\'nin anlattığı plan elinizde',no:'Neden mezar açtırdığınızı söyleyebilmeniz gerekiyor',who:'Kimlik',min:180,res:'Ceset bir kadavra değil. Sol bacakta eski bir kırık, dişlerde Fessel\'in dişçi kaydındaki altın dolgu, boynunun arkasında Fessel\'in karısının tarif ettiği ben. "Bu adam Ben Fessel, dedektifler. Ve bir tıp okulunun masasından gelmedi. Eylül ayına kadar yaşıyordu."',c:'teshis',cine:'mezar'},
 {id:'mide',l:'Midedeki sıvıyı incele',need:['kloroform','duzyatis'],ok:'Kırık şişe ve cesedin duruşu elinizde',no:'Neyi aradığınızı bilmiyorsunuz',who:'Mide',min:120,res:'Midede kloroform var. Ama mide duvarında tek bir tahriş izi yok. "Kloroform yutan biri midesini yakar. Bu adamın midesi yanmamış. Kloroform ona öldükten sonra, ya da baygınken bir hortumla verilmiş. Ve yüzündeki yanıklar: ciğerlerinde duman yok. Yandığında zaten ölüydü."',c:'midekloroform'},
 {id:'kemik',l:'Kalenin fırınından çıkan kemikleri incele',need:['firin'],ok:'Fırındaki kemikler burada',no:'İncelenecek kemik yok',who:'Kemikler',min:150,res:'Matthews kemikleri masaya diziyor ve uzun süre konuşmuyor. "En az üç kişi. Biri bir kadın. Biri..." Küçük bir kaburgayı kaldırıyor. "Biri bir çocuk."',c:'cocukkemik'},
 {id:'yazi',l:'Otel kayıtlarındaki imzaları Webb\'in yazısıyla karşılaştır',need:['rota','kayit'],ok:'Toronto otel kaydı ve kalenin defteri elinizde',no:'Karşılaştırılacak iki imza gerekiyor',who:'İmzalar',res:'Toronto\'da "Mr. Howard" adıyla atılan imza, Chicago\'daki defterde "H. Webb" olarak atılan imza. Farklı adlar, aynı el. "H" harfinin sağ ayağı ikisinde de aşağıya, kıvrılarak iniyor.',c:'ayniel'}
]},
P:{
 webb:{id:'webb',name:'Dr. Henry Webb',role:'Eczacı ve "mucit", 34',skin:'#e4c0a0',hair:'#4a3020',cloth:'#1e1e26',mous:1,hat:'#141418',bg:'#16161e',collar:'#efe9e0',eye:'#3a5a7a'},
 gayle:{id:'gayle',name:'Dedektif Gayle',role:'Philadelphia polisi',skin:'#d4a684',hair:'#5a4a3a',cloth:'#22262e',mous:1,wrinkle:1,hat:'#1a1e26',bg:'#1a2230',collar:'#e8e0d2'},
 carrie:{id:'carrie',name:'Carrie Fessel',role:'Ben Fessel\'in karısı',skin:'#e8c4a8',hair:'#5a3a22',cloth:'#2a2228',female:1,shawl:'#3a2a2a',bg:'#2a2020',collar:'#e8e0d8'},
 garrett:{id:'garrett',name:'Mr. Garrett',role:'Sigorta müfettişi',skin:'#e0bc9c',hair:'#8a7a6a',cloth:'#2a2a2a',glasses:1,bg:'#22222a',collar:'#efe9e0'},
 hedley:{id:'hedley',name:'Marion Hedley',role:'Tren soyguncusu, mahkum',skin:'#d8b090',hair:'#2a1a10',cloth:'#4a4a42',mous:1,bg:'#2a2a22',collar:'#c8c0b0'},
 quill:{id:'quill',name:'Pat Quill',role:'Binanın kapıcısı',skin:'#dcb898',hair:'#8a5a3a',cloth:'#3a3022',mous:1,wrinkle:1,bg:'#2a2218',collar:'#c8c0b0'},
 ezra:{id:'ezra',name:'Ezra Smith',role:'Marangoz, mucit adayı',skin:'#c99470',hair:'#3a2a1a',cloth:'#4a3a2a',bg:'#2a2218',collar:'#d8d0c0'},
 matthews:{id:'matthews',name:'Dr. Matthews',role:'Philadelphia adli hekimi',skin:'#e0bc9c',hair:'#b8b0a8',cloth:'#e8e4dc',glasses:1,bg:'#2a2a30',collar:'#efe9e0'}
},
CL:{
 barry:{t:'B. F. Barry\'nin ölümü',x:'Eylül 1894, Philadelphia. Callowhill Sokağı\'nda "patent bürosu" işleten B. F. Barry ölü bulundu. Yüzü yanmış, yanında kırık bir şişe. Polis "laboratuvar kazası" dedi.'},
 police10:{t:'On bin dolarlık poliçe',x:'Barry aslında Ben Fessel\'di. Fessel\'in 10.000 dolarlık hayat sigortası vardı. Cesedi teşhis eden ve parayı avukatla birlikte tahsil eden: Dr. Henry Webb. Paranın büyük kısmı Webb\'in cebine girdi.'},
 hedleymektup:{t:'Hedley\'nin mektubu',x:'St. Louis cezaevinden, tren soyguncusu Marion Hedley\'den sigorta şirketine bir mektup: "Webb burada yanımda yatıyordu. Bir ceset bulup Fessel diye gösterecek, sigortayı bölüşeceklerdi. Bana bir avukat sözü verdi, tutmadı."'},
 plan:{t:'Kadavra planı',x:'Hedley: plan, bir tıp okulundan alınmış bir kadavrayı Fessel diye göstermekti. Fessel saklanacak, para bölünecekti. "Fessel\'i öldürmek planda yoktu. En azından bana anlatılan planda."'},
 duzyatis:{t:'Cesedin duruşu',x:'Barry/Fessel yerde sırtüstü, kolları iki yanında, dümdüz yatıyormuş. Bir patlamada savrulan biri böyle düşmez. Biri onu yatırmış.'},
 kloroform:{t:'Kırık şişe',x:'Cesedin yanındaki kırık şişede tatlımsı, keskin bir koku: kloroform. Etrafta tek bir yanık izi yok. Patlama yalnızca yüzü yakmış.'},
 sahnelenmis:{t:'Sahnelenmiş kaza',x:'Masanın altında yanmış bir kibrit, ağzı açık bir benzin şişesi ve dolu bir pipo. Fessel pipo içmezdi. Biri bir laboratuvar kazası sahnesi kurmuş.'},
 tanik:{t:'Ezra\'nın gördüğü',x:'Marangoz Ezra Smith, ölümden bir gün önce büroda B. F. Barry\'yi ziyaret etti. Ertesi gün kapı açıktı, kimse yoktu. Bir de: merdivenlerde Barry\'nin "ortağı" diye tanıttığı bıyıklı, kibar bir adamla karşılaştı.'},
 yasiyor:{t:'"Fessel yaşıyor"',x:'Webb: "Ceset bir kadavraydı. Ben Fessel yaşıyor, Güney Amerika\'da. Sigortayı dolandırdık, kabul ediyorum. Ama kimse ölmedi."'},
 intihar:{t:'Webb\'in ikinci hikâyesi',x:'Webb: "Peki, ceset Ben\'in. Ama onu ben öldürmedim. Geldiğimde kendini kloroformla öldürmüştü. Sigorta intiharı ödemez, o yüzden kaza sahnesi kurdum."'},
 cocuklar:{t:'Üç çocuk',x:'Carrie Fessel\'in üç çocuğu, Ada (15), Nell (11) ve Harry (8), Eylül sonunda Webb\'e emanet edildi. Webb "Onları babalarına götürüyorum" demişti. O günden beri haber yok.'},
 londra:{t:'"Çocuklar Londra\'da"',x:'Webb: "Çocuklar Londra\'da, Minnie adında güvendiğim bir hanımın yanında. Güvendeler."'},
 mektuplar:{t:'Postalanmamış mektuplar',x:'Webb\'in teneke kutusunda, çocukların annelerine yazdığı mektuplar. Hiçbiri postalanmamış. Cincinnati, Indianapolis, Detroit, Toronto. Ada: "Anne, Harry\'yi çok özlüyoruz. Bay Webb onun başka bir otelde olduğunu söylüyor."'},
 rota:{t:'Otellerin izi',x:'Gayle mektuplardaki şehirlerin otel kayıtlarını taradı. Her şehirde çocuklar bir otelde, birkaç sokak ötede "Mr. Howard" adlı bir adam. Toronto\'da Mr. Howard St. Vincent Sokağı\'nda bir ev kiralamış. Bir haftalığına.'},
 kurek:{t:'Komşunun küreği',x:'St. Vincent Sokağı\'ndaki komşu: kiracı bir sabah "patates saklamak için bodruma çukur kazacağım" deyip küreğini ödünç istemiş. İki gün sonra geri getirmiş.'},
 kizlar:{t:'Bodrum',x:'St. Vincent Sokağı 16\'nın bodrumunda, zemindeki taze toprağın altında: Ada ve Nell. İki kız kardeş, yan yana.'},
 hortum:{t:'Delikli sandık',x:'Bodrumdaki büyük sandığın kapağında açılmış küçük, yuvarlak bir delik. Yanında yerde, bir ucu kesilmiş lastik gaz hortumu. Kızlar sandığa kapatılmış, gaz içeri verilmiş.'},
 kale:{t:'Chicago\'daki bina',x:'Webb\'in Chicago Englewood\'da, 63. Cadde\'de koca bir binası var. Zemin katta eczane, üstte 1893 Dünya Fuarı için "otel" odaları. Chicago polisi aramaya izin verdi.'},
 kayit:{t:'Otelin defteri',x:'1893 fuar yazında kalenin otel defterine kayıt yaptıran onlarca genç kadın. Çoğunun çıkış tarihi boş.'},
 labirent:{t:'Labirent',x:'Üst katta hiçbir yere açılmayan kapılar, tuğla duvara çıkan merdivenler, dışarıdan kilitlenen odalar. Bu bir otel değil. Bir tuzak.'},
 gaz:{t:'Gaz vanaları',x:'Webb\'in yatak odasındaki dolabın arkasında bir sıra vana. Her biri bir konuk odasına giden gaz borusuna bağlı. Odalarda gaz lambası yok.'},
 kasa:{t:'Kasa odası',x:'Üst kattaki çelik kapılı, havasız kasa odası. Kapının iç yüzünde, cilanın üstünde bir kadının çıplak ayak izi. Biri içeriden kapıyı itmiş.'},
 firin:{t:'Bodrumdaki fırın',x:'Kalenin bodrumunda insan boyunda bir fırın. Küllerin içinde küçük kemik parçaları, bir kadın saatinin zinciri ve kemik düğmeler.'},
 kirec:{t:'Kireç çukuru',x:'Bodrumun köşesinde, tahtalarla örtülmüş bir sönmemiş kireç çukuru. Ve yanında Webb\'in "tıp okullarına iskelet sattığı" kadavra masası.'},
 cocukkemik:{t:'Fırındaki kemikler',x:'Matthews: fırındaki kemikler en az üç kişiye ait. Biri bir çocuk.'},
 teshis:{t:'Kimlik',x:'Mezardan çıkarılan ceset kadavra değil, Ben Fessel. Eski kırık, altın dolgu, boynundaki ben. "Kadavra planı" Fessel\'i öldürmek için bir bahaneydi.'},
 midekloroform:{t:'Mide',x:'Matthews: kloroform Fessel\'e öldükten sonra ya da baygınken verildi, midesi yanmamış. Yüzü yandığında zaten ölüydü. Kimse kendine böyle intihar etmez.'},
 ayniel:{t:'Aynı el',x:'Toronto\'daki "Mr. Howard" ile Chicago\'daki "H. Webb" aynı kişi. Aynı el, aynı kıvrık "H".'},
 quillsus:{t:'Kapıcının sustuğu',x:'Quill yıllarca Webb\'in "yeni ustalar" için kapı açtığını, ama hiçbir ustayı iki haftadan fazla görmediğini anlattı. Binanın tam planını bilen tek kişi Webb.'},
 yilandefter:{t:'Yılanın defteri',x:'Kasa odasının duvarına gömülü bir çekmecede ince, siyah, deri bir defter. Kapağında kanatlı bir yılan. İçinde yedi vakanın yedi ismi, tarihleri ve tek bir kelime: "Ödendi."'}
},
PLACES:{
 callowhill:{crime:1,t:'Callowhill Sokağı 1316, Philadelphia',d:'Dar bir sokakta, kapısında "B. F. Barry, Patentler, Alınır Satılır" yazan iki katlı bir bina. Üst kattaki odada hâlâ yanık kokusu var.',art:'house',hs:[
   {id:'c0',x:40,y:55,l:'Cesedin bulunduğu yer',c:'duzyatis',txt:'Tahtaların üstünde tebeşirle çizilmiş bir insan silüeti. Kolları iki yanında, bacakları bitişik. Dümdüz. Sanki biri onu yatırmış.'},
   {id:'c1',x:58,y:60,l:'Kırık şişe',c:'kloroform',txt:'Kırık camların kenarında hâlâ tatlımsı, baş döndüren bir koku. Kloroform. Duvarlarda, tavanda tek bir is lekesi yok.'},
   {id:'c2',x:70,y:45,l:'Masanın altı',c:'sahnelenmis',hidden:1,need:'kloroform',txt:'Masanın altında yanmış bir kibrit, ağzı açık bir benzin şişesi ve dolu bir pipo. Pipoyu koklayın: hiç yakılmamış.'}
 ],talk:['ezra']},
 insurance:{t:'Fidelity Karşılıklı Sigorta, Philadelphia',d:'Mermer merdivenler, pirinç lambalar. Müfettiş Garrett\'ın masası dosyalarla dolu.',art:'station',hs:[
   {id:'i0',x:40,y:55,l:'Fessel\'in poliçesi',c:'police10',txt:'On bin dolar. Lehdar: Carrie Fessel. Ama ödeme makbuzunda iki imza daha var: bir avukat ve "teşhis eden yakın dost" Dr. H. Webb.'},
   {id:'i1',x:62,y:50,l:'Garrett\'ın çekmecesi',c:'hedleymektup',hidden:1,need:'police10',txt:'Garrett\'ın "deliler ve ihbarcılar" diye etiketlediği çekmece. En üstte St. Louis cezaevi damgalı bir mektup. Kimse ciddiye almamış.'}
 ],talk:['garrett']},
 carrie:{t:'Carrie Fessel\'in odası, St. Louis',d:'Kiralık, soğuk bir oda. Masada üç küçük fincan. Pencerenin önünde bir kadın, postacıyı bekliyor.',art:'house',hs:[
   {id:'f0',x:45,y:45,l:'Çerçevedeki fotoğraf',c:'cocuklar',txt:'Üç çocuk, en büyükleri ciddi bakıyor, en küçüğü gülmemek için dudaklarını ısırıyor. Ada, Nell ve Harry. Arkasında: "Eylül 1894, gitmeden bir gün önce."'}
 ],talk:['carrie']},
 police:{t:'Moyamensing cezaevi, Philadelphia',d:'Taş koridorlar, demir kapılar. Webb sigorta dolandırıcılığından burada tutuluyor. Dedektif Gayle eşyalarını bir masaya yaymış.',art:'station',hs:[
   {id:'p0',x:42,y:55,l:'Webb\'in teneke kutusu',c:'mektuplar',need:'cocuklar',txt:'Kutunun içinde bir deste mektup. Çocuk el yazısı. Pulları yapıştırılmış ama hiçbiri postalanmamış. Webb onları saklamış. Neden?'},
   {id:'p1',x:62,y:50,l:'Webb\'in cebinden çıkanlar',txt:'Bir saat, birkaç kartvizit: "Dr. H. Webb", "H. M. Howard", "A. E. Holt". Dört farklı şehir, dört farklı ad.'}
 ],talk:['gayle','webb','hedley']},
 toronto:{crime:1,t:'St. Vincent Sokağı 16, Toronto',d:'Karlı, sessiz bir sokakta boş bir kiralık ev. Pencerelerinde perde yok. Komşu kadın kapısının önünden izliyor.',art:'house',need:'rota',hs:[
   {id:'t0',x:35,y:55,l:'Komşunun küreği',c:'kurek',txt:'Komşu kadın küreği gösteriyor: "Kiracı bunu istedi. Patates için bodruma çukur kazacağım dedi. Kibar adamdı. İki gün sonra geri getirdi, tertemiz yıkamıştı."'},
   {id:'t1',x:55,y:65,l:'Bodrumun zemini',c:'kizlar',hidden:1,need:'kurek',txt:'Bir köşede toprak ötekilerden daha koyu, daha gevşek. Kazıyorsunuz. Bir metre değil, yarım metre bile değil. Önce bir saç örgüsü.',cine:'bodrum'},
   {id:'t2',x:72,y:50,l:'Büyük sandık',c:'hortum',hidden:1,need:'kizlar',txt:'Bodrumun öbür köşesinde büyük, boş bir sandık. Kapağında el yapımı küçük, yuvarlak bir delik. Yerde kesik bir lastik gaz hortumu.'}
 ],talk:[]},
 castle:{t:'Webb\'in binası, 63. Cadde, Chicago',d:'Englewood\'da, yükseltilmiş tren hattının altında üç katlı koca bir bina. Zemin katta eczane. Komşular ona "kale" diyor.',art:'square',need:'kale',hs:[
   {id:'k0',x:40,y:50,l:'Otel defteri',c:'kayit',txt:'1893 fuar yazı. Sayfa sayfa genç kadın adı: daktilocular, öğretmenler, fuarı görmeye gelmiş kızlar. "Giriş" sütunu dolu. "Çıkış" sütunu çoğunlukla boş.'},
   {id:'k1',x:62,y:55,l:'Eczanenin rafları',hidden:1,txt:'Kloroform, eter, arsenik. Bir mahalle eczanesi için çok fazla. Satış defterinde aylardır hiçbiri satılmamış. Hepsi "dükkân kullanımı".'}
 ],talk:['quill']},
 upstairs:{t:'Kalenin üst katı',d:'Uzun, karanlık koridorlar. Kapılar, kapılar, kapılar. Bazıları tuğla duvara açılıyor.',art:'house',need:'kale',hs:[
   {id:'u0',x:35,y:50,l:'Koridorun sonundaki kapı',c:'labirent',txt:'Kapıyı açıyorsunuz: tuğla duvar. Yandaki kapı: tuğla duvar. Merdiven: tavana çıkıyor ve bitiyor. Bu bina birini kaybetmek için yapılmış.'},
   {id:'u1',x:55,y:45,l:'Webb\'in yatak odasındaki dolap',c:'gaz',hidden:1,need:'labirent',txt:'Dolabın arka tahtası oynuyor. Arkasında bir sıra pirinç vana. Her birinin üstünde bir numara: 3, 5, 6, 9, 11. Konuk odalarının numaraları.'},
   {id:'u2',x:72,y:55,l:'Çelik kapı',c:'kasa',lock:'kasaanahtar',lockTxt:'Çelik bir kapı, kalın bir kilit. Anahtarı binayı en iyi bilen kişide olmalı.',txt:'Kasa odası. Bir dolaptan biraz büyük, penceresiz, havasız. Lambayı kapının iç yüzüne tutuyorsunuz: cilanın üstünde bir ayak izi. Çıplak, küçük. Bir kadının.',cine:'kasa'}
 ],talk:[]},
 basement:{t:'Kalenin bodrumu',d:'Rutubet, kireç ve başka bir şey kokuyor. Lambanın ışığı köşelere yetmiyor.',art:'well',need:'labirent',hs:[
   {id:'b0',x:40,y:55,l:'Büyük fırın',c:'firin',txt:'İnsan boyunda, demir kapaklı bir fırın. "Cam bükmek için" demiş Webb. Küllerin içinde küçük, beyaz parçalar. Bir saat zinciri. Kemik düğmeler.'},
   {id:'b1',x:65,y:60,l:'Tahtalarla örtülü köşe',c:'kirec',hidden:1,need:'firin',txt:'Tahtaları kaldırıyorsunuz. Sönmemiş kireç dolu bir çukur, gözlerinizi yakıyor. Yanında taş bir masa ve kayışlar.'}
 ],talk:[]},
 lab:{t:'Philadelphia morgu',d:'Morgun soğuk odası.',art:'lab',need:'police10',lab:1}
},
TALK:{
 webb:{intro:'Hücresinde, tıraşlı, ütülü. Sizi görünce ayağa kalkıp eğiliyor. "Dedektifler. Ne büyük onur. Sigorta şirketini dolandırdığımı kabul ettim zaten. Ama siz başka bir şey için gelmişsiniz, değil mi? Gözlerinizden anlıyorum."',ex:'n',q:[
   {id:'w1',q:'Ben Fessel nerede?',a:'"Yaşıyor. Güney Amerika\'da, sanırım. Ceset bir kadavraydı, bir tıp okulundan aldık. Sigortayı dolandırdık, kabul ediyorum. Ama kimse ölmedi, dedektif." Gülümsüyor.',ex:'n',lie:1,c:'yasiyor'},
   {id:'w2',q:'Fessel\'in çocukları nerede?',need:'cocuklar',a:'"Londra\'da. Minnie adında, güvendiğim bir hanımın yanındalar. Annelerine söyleyin, çok iyiler. Harry İngiliz aksanı bile kaptı." Hiç duraksamıyor.',ex:'s',lie:1,c:'londra'},
   {id:'w3',q:'Chicago\'daki binanızı neden bu kadar garip yaptırdınız?',need:'labirent',a:'"Müteahhitlere güvenmem. Her ustayı birkaç hafta çalıştırıp gönderdim, kimse binanın tamamını bilmesin diye. Hırsızlara karşı, anlarsınız."',ex:'w',lie:1},
   {id:'w4',q:'Bu mührü tanıyor musunuz?',a:'Masaya bıraktığınız yedi karta bakıyor. Uzun bir süre. Sonra parmağıyla yılanın kanadını okşuyor. "Güzel bir kuş, değil mi? Ben sadece bir kâtibim, dedektif. Hesapları tutan biri. Asıl soru şu: siz neden bunları topluyorsunuz?"',ex:'s'}
 ],cf:{
   teshis:{a:'Gülümsemesi bir an donuyor. Sonra yeniden yerine oturuyor. "Peki. Ceset Ben\'in. Ama onu ben öldürmedim. Geldiğimde ölüydü, kloroformla kendini öldürmüştü. Zavallı Ben, içkiye düşmüştü. Sigorta intiharı ödemez, Carrie\'ye ve çocuklara bir şey kalmayacaktı. O yüzden bir kaza sahnesi kurdum. Bir iyilikti bu."',ex:'s',c:'intihar'},
   midekloroform:{a:'"Matthews mi? Ben de doktorum. Kloroform her hastada farklı..." Cümlesini bitirmiyor. Bıyığını düzeltiyor. "Avukatımla konuşmalıyım."',ex:'w'},
   mektuplar:{a:'"Çocuklar yazmayı sever. Postalamayı unuttum. Bir adam her şeyi hatırlayamaz."',ex:'n'},
   kizlar:{a:'Tek kelime etmiyor. Saatini çıkarıp bakıyor. Kapağını kapatıyor. Sonra size değil, duvara bakıyor ve ıslık çalmaya başlıyor.',ex:'n'},
   hortum:{a:'"Bir sandık ve bir hortum. Toronto\'da herkesin bodrumunda vardır."',ex:'n'},
   hedleymektup:{a:'"Hedley mi? Bir tren soyguncusu. Benden para koparamadı, şimdi intikam alıyor. Ona mı inanacaksınız, bir doktora mı?"',ex:'a'},
   gaz:{a:'"Isıtma sistemi. Chicago kışları sert geçer."',ex:'n'},
   kasa:{a:'İlk kez gerçekten sizin yüzünüze bakıyor. "O odaya girdiniz demek. Peki." Sesi değişmiyor ama elleri dizlerinin üstünde kenetleniyor. "O zaman defteri de buldunuz. Ya da bulacaksınız."',ex:'s'},
   ayniel:{a:'"Howard, Holt, Webb. Bir adamın birkaç adı olması suç değil, dedektif. İş adamıyım."',ex:'n'}
 }},
 gayle:{intro:'Masasında Webb\'in eşyaları, yanında bir harita, üstüne iğneler batırılmış. "Elimizde sigorta dolandırıcılığı var, o kadar. Webb bir yıl yatar, çıkar. Ama Carrie Fessel\'in çocukları hâlâ ortada yok ve ben o adamın yüzündeki gülümsemeden hoşlanmıyorum."',ex:'n',q:[
   {id:'g1',q:'Webb hakkında ne biliyorsunuz?',a:'"Gerçek adı bile belli değil. New Hampshire\'da tıp okumuş, Chicago\'da eczane işletmiş, birkaç kez evlenmiş, aynı anda. Teksas\'ta at dolandırıcılığı, St. Louis\'de hapis. Her şehirde başka bir isim."',ex:'n'},
   {id:'g2',q:'Mektuplardaki şehirleri takip edebilir miyiz?',need:'mektuplar',a:'Haritaya iğneler batırıyor. "Cincinnati, Indianapolis, Detroit, Toronto. Her şehirde otel kayıtlarını tek tek tarayacağım." Günler sonra elinde bir kâğıtla dönüyor. "Toronto. Mr. Howard, St. Vincent Sokağı 16. Bir haftalık kiralık ev."',ex:'n',c:'rota',flag:'rota'},
   {id:'g3',q:'Webb\'in Chicago\'da bir mülkü var mı?',need:'kizlar',a:'Gayle\'in yüzü gri. "63. Cadde\'de bir bina. Mahalle ona kale diyor. Chicago polisine telgraf çektim. Kapılarını açacaklar. Gidin. Ne bulursanız bulun, bana yazın."',ex:'s',c:'kale',flag:'arama'}
 ],cf:{
   londra:{a:'"Londra mı? Scotland Yard\'a telgraf çektim. Minnie adında, üç çocuklu bir hanım yok. Kimse yok."',ex:'n'},
   kizlar:{a:'Gayle uzun süre konuşmuyor. Sonra şapkasını çıkarıp masaya bırakıyor. "Harry. Küçük oğlan. O hâlâ bir yerde."',ex:'s'},
   yasiyor:{a:'"Güney Amerika mı? Fessel\'in karısı ondan Eylül\'den beri tek mektup almadı. Kocası yaşıyor olsa en azından çocuklarını sorardı."',ex:'n'}
 }},
 carrie:{intro:'Kapıyı açıyor, yüzünüze bakıp nefesini tutuyor. "Haber mi var? Çocuklardan? Bay Webb onları Ben\'e götüreceğini söyledi. Ben yaşıyor, değil mi? Bay Webb öyle dedi."',ex:'s',q:[
   {id:'r1',q:'Çocuklar ne zaman gitti?',a:'"Eylül sonunda. Bay Webb geldi, Ben\'in saklandığını, çocukları onun yanına götüreceğini söyledi. Ada, Nell ve Harry. Ada\'nın sonra beni de çağıracaklarını söyledi." Fotoğrafı gösteriyor.',ex:'s'},
   {id:'r2',q:'Kocanız Webb\'le ne zamandır çalışıyordu?',a:'"Yıllardır. Ben ona hayır diyemezdi. Bay Webb ona iş verdi, borçlarını ödedi. Ben\'e \'kardeşim\' derdi."',ex:'w'},
   {id:'r3',q:'Sigorta parası nerede?',need:'police10',a:'"Hangi para? Bana beş yüz dolar verdiler. Gerisi avukat masrafı, dedi Bay Webb. Ben anlamam bunlardan."',ex:'w'}
 ],cf:{
   yasiyor:{a:'"Güney Amerika mı? Ben oraya gitmez. Ben deniz görse midesi bulanır." Elleri titriyor.',ex:'a'},
   londra:{a:'"Londra? Ada bana her şehirden yazacağına söz verdi. Tek mektup gelmedi. Tek mektup." Sesi kırılıyor.',ex:'s'},
   mektuplar:{a:'Mektupları elinize alıp okuyor. Okudukça yere çöküyor. "Yazmış. Her gün yazmış. Ben de bekledim. Her gün bekledim."',ex:'s'}
 }},
 garrett:{intro:'Gözlüklerini çıkarıp siliyor. "Bu şirkete her yıl yüzlerce sahte ölüm dosyası gelir, dedektifler. Fessel dosyasında beni rahatsız eden bir şey yok. Teşhis yapıldı, para ödendi. Dosya kapandı."',ex:'n',q:[
   {id:'a1',q:'Cesedi kim teşhis etti?',a:'"Dr. Webb ve Fessel\'in büyük kızı Ada. Webb kıza bacaktaki yarayı ve boynundaki beni gösterdi, kız ağlayarak \'babam\' dedi. Webb çok yardımcı oldu, açıkçası."',ex:'n'},
   {id:'a2',q:'Hiç ihbar aldınız mı?',need:'police10',a:'"Deliler ve ihbarcılar. Her hafta gelir." Bir çekmeceyi işaret ediyor. "Bir tren soyguncusu yazdı geçenlerde. Ciddiye almadım."',ex:'w'}
 ],cf:{
   hedleymektup:{a:'Mektubu yeniden okuyor, bu sefer dikkatle. Yüzü kızarıyor. "Tanrım. Bunu üç hafta önce okumalıydım. Pinkerton\'lara Webb\'i bulmalarını söyleyeceğim."',ex:'s'},
   teshis:{a:'"Gerçekten Fessel mi? O zaman bir dolandırıcılık değil." Sesini alçaltıyor. "Biz bir cinayetin parasını ödedik."',ex:'s'}
 }},
 hedley:{intro:'İfade vermesi için St. Louis cezaevinden getirilmiş. Webb\'in yanındaki hücrede, zincirli elleri önünde. "Webb mi? O pislik. Söz verdi bana. Avukat bulacaktı. Ne geldi? Hiçbir şey. Bu yüzden konuşuyorum, dedektif. Hiç kimseyi sevdiğimden değil."',ex:'a',q:[
   {id:'h1',q:'Webb size ne anlattı?',a:'"Bir ceset bulacak, Fessel diye gösterecekti. Kadavra. Tıp okullarıyla işi varmış, kolay. Fessel saklanacak, para bölünecekti. Benden avukat ismi istedi, ben verdim. Karşılığında beş yüz dolar sözü."',ex:'n',c:'plan'},
   {id:'h2',q:'Fessel\'i öldürmekten söz etti mi?',a:'"Hayır. Ama şunu söyledi, hiç unutmam: \'Ben\'e güvenmiyorum, içki içince çok konuşuyor.\' Bir de güldü."',ex:'w'},
   {id:'h3',q:'Bu fikir sizin miydi?',a:'"Benim mi? Ben tren soyarım, dedektif. Silahla, yüzüne bakarak. Ceset taşımam." Gülüyor. Sonra gülmeyi kesiyor. "Tamam, avukatı ben önerdim. O kadar."',ex:'a',lie:1}
 ],cf:{
   teshis:{a:'"Gerçekten Ben mi?" İlk kez sesi kısılıyor. "Kadavra diyordu. Lanet olsun. Kadavra diyordu."',ex:'s'}
 }},
 quill:{intro:'Eczanenin arkasındaki odadan çıkıyor, elinde bir süpürge. "Doktor yok. Hapiste diyorlar. Ben sadece kapıcıyım. Bir şey bilmem. Odalar otel odası, aşağısı depo. Hepsi bu."',ex:'w',q:[
   {id:'q1',q:'Bu binada kaç kişi kaldı?',a:'"Fuar yazı mı? Çok. Kızlar gelirdi, kalırdı, giderdi. Ben kimin gittiğini görmezdim. Doktor kendi hallederdi."',ex:'w',lie:1},
   {id:'q2',q:'Binanın planını kim çizdi?',need:'labirent',a:'"Doktor. Her ustayı iki hafta çalıştırırdı, sonra kavga çıkarıp parasını vermeden kovardı. Yeni usta, yeni kat. Kimse bütün binayı görmedi. Ben bile."',ex:'n',c:'quillsus'},
   {id:'q3',q:'Kasa odasının anahtarı kimde?',need:'gaz',a:'Süpürgeyi duvara dayıyor. Uzun bir sessizlik. Sonra cebinden bir anahtar çıkarıp masaya bırakıyor. "Bir kere bana açtırdı. İçeriden bir ses geliyordu. \'Kapıyı aç Pat\' dedi, sonra \'Boş ver, kapat\'. Kapattım. Tanrı beni affetsin, kapattım."',ex:'s',flag:'kasaanahtar'}
 ],cf:{
   kayit:{a:'"Çıkış yazılmamış mı? Kızlar sabah erken çıkardı. Ben uyurdum." Gözlerini kaçırıyor.',ex:'w'},
   gaz:{a:'"Vanalar... Doktor \'ısıtma\' derdi. Bazı geceler bir koku olurdu. Gaz kokusu. Ben pencereyi açardım."',ex:'s'},
   firin:{a:'"Cam bükmek için dedi. Bir kere bir sandık indirdik oraya. Ağırdı. Sormadım. Asla sormadım."',ex:'s'}
 }},
 ezra:{intro:'Elinde bir maket, şapkası yamuk. "Ben bir icadımı satmaya gelmiştim. Bay Barry\'ye. Ölü bulunan adam. Tanrım, daha bir gün önce konuşmuştuk."',ex:'w',q:[
   {id:'e1',q:'Barry\'yi son ne zaman gördünüz?',a:'"Ölümünden bir gün önce. Gergindi. Merdivende bıyıklı, kibar bir bey indi, Barry \'ortağım\' dedi. Ertesi gün geldim, kapı açıktı, kimse yoktu. Bir gün sonra polis."',ex:'w',c:'tanik'},
   {id:'e2',q:'Odada bir patlama sesi duyan oldu mu?',a:'"Patlama mı? Bu sokakta herkes her şeyi duyar. Kimse patlama duymadı."',ex:'n'}
 ],cf:{
   sahnelenmis:{a:'"Pipo mu? Barry pipo içmezdi. Bana \'tütün kokusuna dayanamam\' demişti. Benim piposumu bile söndürtmüştü."',ex:'a'}
 }}
},
ACCUSE:[
 {q:'Ben Fessel\'i kim öldürdü?',o:[['webb','Dr. Henry Webb'],['intihar','Kimse, intihar etti'],['hedley','Marion Hedley'],['quill','Pat Quill']],ok:['webb'],
  no:{intihar:'Kloroform Fessel\'e öldükten sonra verildi. Kimse kendini böyle öldüremez.',hedley:'Hedley o sırada St. Louis\'de hapisteydi.',quill:'Quill Chicago\'dan hiç ayrılmadı.'}},
 {q:'İntihar hikâyesini ne çürütüyor?',ev:1,o:[['midekloroform','Mide'],['duzyatis','Cesedin duruşu'],['kloroform','Kırık şişe'],['sahnelenmis','Sahnelenmiş kaza']],ok:['midekloroform'],
  no:{duzyatis:'Duruş biri onu yatırmış dedirtiyor. Ama Webb zaten "kaza sahnesini ben kurdum" diyor.',kloroform:'Şişe kloroform olduğunu gösteriyor, kimin verdiğini değil.',sahnelenmis:'Webb sahneyi kurduğunu kabul ediyor. Mesele ölümün kendisi.'}},
 {q:'Cesedin bir kadavra değil, Fessel olduğunu ne gösteriyor?',ev:1,o:[['teshis','Kimlik'],['police10','On bin dolarlık poliçe'],['plan','Kadavra planı'],['tanik','Ezra\'nın gördüğü']],ok:['teshis'],
  no:{police10:'Poliçe bir sebep. Kimlik değil.',plan:'Plan bir kadavrayı gösteriyordu. Tam tersini kanıtlamalısınız.',tanik:'Ezra Webb\'i gördü. Cesedin kimliğini değil.'}},
 {q:'Webb\'in çocuklara ne yaptığını ne kanıtlıyor?',ev:1,o:[['kizlar','Bodrum'],['mektuplar','Postalanmamış mektuplar'],['rota','Otellerin izi'],['londra','"Çocuklar Londra\'da"']],ok:['kizlar','hortum'],
  no:{mektuplar:'Mektuplar onları sakladığını gösteriyor. Ne yaptığını değil.',rota:'Onları takip ettiğini gösteriyor. Sonrasını değil.',londra:'Bir yalan daha.'}},
 {q:'Chicago\'daki bina ne için yapılmıştı?',o:[['olum','İçine gireni öldürmek için'],['otel','Fuar için bir otel'],['eczane','Eczane ve depo'],['saklanmak','Webb\'in saklanması için']],ok:['olum'],
  no:{otel:'Otel defterinin "çıkış" sütunu boş.',eczane:'Bir eczanenin gaz vanalarına ve kasaya ihtiyacı yok.',saklanmak:'Webb orada saklanmadı. Başkalarını sakladı.'}}
],
CINE:{
 intro:[
  {a:'locked',t:'Sabah. Kapının altından içeri bir zarf itilmiş. Pul yok, adres yok. Mühürde kanatlı bir yılan.'},
  {a:'locked',t:'İçinde yedi kart var. Yedi vakadan topladığın yedi mühür. Ve bir sekizincisi: "Yedi oldu. Sıra sende, dedektif."'},
  {a:'town',t:'Kartın arkasında bir isim ve bir şehir: Dr. Henry Webb, Philadelphia.'},
  {a:'house',t:'Eylül. Callowhill Sokağı\'nda, kapısında "Patentler" yazan bir odada bir adam ölü bulunuyor. Yüzü yanmış. Polis "kaza" diyor.'},
  {a:'station',t:'Bir sigorta şirketi on bin dolar ödüyor. Cesedi teşhis eden kibar, bıyıklı bir doktor.'},
  {a:'locked',t:'Ve üç çocuk, babalarının yanına götürülmek üzere bir trene biniyor.'}
 ],
 mezar:[{a:'lab',t:'Gece yarısı, bir mezarlık. Kürekler soğuk toprağa giriyor.'},{a:'locked',t:'Matthews tabutun kapağını kaldırıyor, lambayı yaklaştırıyor. Uzun süre bakıyor.'},{a:'lab',t:'"Bu bir kadavra değil, dedektifler. Bu, birinin kocası."'}],
 bodrum:[{a:'locked',t:'Kürek bir şeye değiyor. Yumuşak bir şeye.'},{a:'well',t:'Komşu kadın kapının önünde dua etmeye başlıyor. Gayle şapkasını çıkarıyor.'},{a:'locked',t:'İki kız kardeş. Yan yana. Ada, Nell\'in elini tutuyor.'}],
 kasa:[{a:'locked',t:'Anahtar dönüyor. Çelik kapı ağır ağır açılıyor. İçeriden hapsolmuş, eski bir hava çıkıyor.'},{a:'locked',t:'Lambayı yükseltiyorsun. Kapının iç yüzünde bir ayak izi. Küçük. Çıplak. Ve dört tırnak izi.'},{a:'locked',t:'Duvarda, bir tuğla diğerlerinden açık renkli. Arkası boş. İçinde siyah, deri bir şey.'}],
 solved:[
  {a:'station',t:'Philadelphia, Kasım 1895. Jüri iki buçuk saat düşünüyor. Karar: Henry Webb, Benjamin Fessel\'i kasten öldürmekten suçlu.'},
  {a:'locked',t:'Harry\'nin izi Indianapolis yakınlarında kiralık bir evin sobasında bulunuyor. Gayle o gün eve dönüp kendi oğlunu uzun süre kucaklıyor.'},
  {a:'reveal',t:'Kasa odasındaki siyah defter. Kapağında kanatlı bir yılan. İlk sayfası 1840\'tan eski.'},
  {a:'locked',t:'"Fransa, 1840: arsenik, ödendi." "Arjantin, 1892: söz verildiği gibi." "Londra, 1910: borç ödendi." Yedi vaka. Yedi isim. Her birinin yanında tek kelime: Ödendi.'},
  {a:'locked',ch:'asli',t:'Son sayfada, mürekkebi ötekilerden daha yeni bir satır var. Bir tarih ve bir polis rozeti numarası. Aslı numarayı ezbere biliyor: babasının rozeti. Yirmi iki yıl önce, eve dönmediği gece göğsünde taşıdığı rozet.'},
  {a:'locked',ch:'asli',t:'Rozetin yanında tek kelime: "Kapatıldı." Defterdeki cinayetlerin yanında "Ödendi" yazıyor. Ama birkaç satır farklı: Yılan\'ın izini sürmeye başlayan polisler. Onların yanında hep aynı kelime var: "Kapatıldı."'},
  {a:'locked',ch:'asli',t:'Aslı anlıyor. Babası kaçmadı, kaybolmadı. Kanatlı Yılan\'ın peşine düşmüştü ve Yılan onu bir dosya kapatır gibi ortadan kaldırdı. Yıllardır kâbuslarında babasının uzattığı o yılanlı dosya buydu.'},
  {a:'locked',ch:'asli',t:'Babası dönmeyecek. Ama Aslı artık neden dönmediğini biliyor. Ve şimdi babasının durduğu yerde duruyor: Yılan\'ın tam karşısında. Bu sefer o dosyayı Aslı kapatacak.'},
  {a:'locked',ch:'kemal',t:'Son sayfada, mürekkebi ötekilerden daha yeni bir satır var. Bir isim. Beş yıl önce Kemal\'in tutuklattığı, cezaevinde "Ben yapmadım" diyerek ölen adamın adı.'},
  {a:'locked',ch:'kemal',t:'Yanında: "Günah keçisi. Dedektif ikna edildi." O cinayeti Yılan işlemişti. Bütün kanıtları o adamı gösterecek şekilde yerleştirip suçu ona yıkmışlardı. Defterdeki "ikna edilen dedektif" Kemal\'in kendisi.'},
  {a:'locked',ch:'kemal',t:'Kemal yanılmamıştı, kandırılmıştı. Kanıtlar sahteydi. Ama o kanıtlara inandığı için masum bir adam hücrede öldü. Beş yıldır onu uyutmayan sesin cevabı bu sayfada yazıyor.'},
  {a:'locked',ch:'kemal',t:'Bu, o adamı geri getirmez. Uyumaya da yetmeyebilir. Ama Kemal artık kimin peşinde olduğunu biliyor. Ve bu sefer kandırılmayacak.'},
  {a:'town',t:'Webb Mayıs 1896\'da asılıyor. Son sözü: "Yanlış adamı asıyorsunuz. Ben sadece hesapları tutuyordum."'},
  {a:'locked',t:'Defterin arka kapağında yeni bir mühür. Kanatlı yılan. Altında: "Bir sonraki defter başka ellerde." 1. Sezon sona erdi.'}
 ],
 fail:[{a:'station',t:'Webb dolandırıcılıktan iki yıl yattı. Çocukların izi hiç sürülmedi.'},{a:'locked',t:'Çıktığı gün yeni bir isim, yeni bir şehir. Vakayı baştan açıp yeniden deneyebilirsiniz.'}]
},
REAL:`<div class="real"><h3>Gerçek vaka</h3><p>Bu final, 1894-1896 yılları arasında ABD ve Kanada'da yaşanan <b>H. H. Holmes</b> (gerçek adıyla Herman Webster Mudgett) vakasından uyarlandı. Holmes, ortağı Benjamin Pitezel'i Eylül 1894'te Philadelphia'da Callowhill Sokağı'ndaki "patent bürosunda" öldürdü, ölümü bir laboratuvar kazası gibi gösterdi ve 10.000 dolarlık sigortayı tahsil etti. Plan, St. Louis cezaevinde birlikte yattığı tren soyguncusu Marion Hedgepeth'in sigorta şirketine yazdığı ihbarla ortaya çıktı.</p><p>Holmes, Pitezel'in üç çocuğunu, Alice, Nellie ve Howard'ı babalarının yanına götürme bahanesiyle yanına aldı ve şehir şehir dolaştırdı. Philadelphia polisinden dedektif Frank Geyer, çocukların postalanmamış mektuplarından ve otel kayıtlarından yola çıkarak izi sürdü; kızların cesetlerini Toronto'da St. Vincent Sokağı'ndaki kiralık evin bodrumunda, Howard'ın kalıntılarını Indianapolis yakınlarında buldu. Chicago'da Englewood'daki "kale" diye anılan binasında gaz boruları, havasız bir kasa odası, fırın ve kireç çukurları bulundu. Holmes Pitezel cinayetinden mahkum oldu ve Mayıs 1896'da asıldı. Kaç kişiyi öldürdüğü hiçbir zaman kesin olarak bilinmedi.</p><p class="mut small">Oyunda kişilerin adları değiştirildi, olaylar kısaltıldı. Kanatlı yılan, mühürlü kartlar ve defter oyunun kurgusudur.</p></div>`
};
