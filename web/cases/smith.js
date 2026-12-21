// Vaka 4: Üçüncü Küvet (George Joseph Smith, "küvetteki gelinler" vakasından uyarlama, İngiltere 1915)
window.CASEDATA=window.CASEDATA||{};
CASEDATA.smith={
id:'smith',
chief:'Müfettiş Neale',
chiefNo:'"Jüri bunu kaza sayar, dedektifler. Üç kaza bile olsa."',
solvedTxt:'Henry Shaw üç kadını öldürmekten mahkum edildi. Mahkeme salonundan çıkarken hâlâ masum olduğunu bağırıyordu.',
ready:'deney',minClues:9,endClue:'yilan4',
hubPos:{lodging:[24,50],surgery:[44,70],insurance:[62,64],archive:[70,36],police:[44,28],lab:[56,20]},
lab:{t:'Küvet deneyi',art:'lab',d:'Karakolun arka odasına üç küvet getirildi. Her biri bir kadının öldüğü küvet. Deneyleri adli tıpçı ve gönüllü bir yüzücü hemşireyle yapacaksınız.',tests:[
 {id:'olcu',l:'Alice\'in küvetini ölç',need:['kuvetler'],ok:'Küvetler burada',no:'Önce küvetlerin getirilmesi gerek',who:'Ölçüm',res:'Küvet 1 metre 50 santim. Alice 1 metre 70\'ti. Bayılan bir kadın böyle bir küvette ancak başı kenara dayalı oturur. Kendiliğinden suyun altına kayamaz.',c:'olcu'},
 {id:'bayilma',l:'Bayılmayı dene: hemşire küvette kendini bırakır',need:['kuvetler'],ok:'Hemşire hazır',no:'Önce küvetlerin getirilmesi gerek',who:'Bayılma denemesi',res:'Hemşire suya giriyor, gözlerini kapatıp kendini bırakıyor. Başı küvetin kenarına yaslanıyor. Yüzü suyun üstünde kalıyor. Bir sara krizi bile onu suyun altına sokamaz.'},
 {id:'ayak',l:'Ayaklarından aniden çek',need:['olcu'],ok:'Neyi deneyeceğini biliyorsun',no:'Önce küveti ölçmelisin',who:'Ayak deneyi',res:'Hemşirenin ayak bileklerini tutup birden yukarı çekiyorsun. Başı bir anda suyun altına kayıyor. Hiç çırpınmıyor. Hemen çekip çıkarıyorsunuz. Yarım dakika boyunca kendine gelmiyor. Odadaki herkes bembeyaz. Ne iz kalıyor ne boğuşma. Öldürmenin yolu buymuş.',c:'deney',cine:'deney',min:60},
 {id:'foto',l:'Fotoğrafları karşılaştır',need:['gazete','arsiv','dugun'],ok:'Üç fotoğraf elinde',no:'Karşılaştıracak fotoğraf yok',who:'Üç koca',res:'Harold Wells, John Lowe ve Henry Shaw. Bıyık, çene, kulakların biçimi... Üç farklı isim, aynı adam.',c:'ayniadam'}
]},
P:{
 shaw:{id:'shaw',name:'Henry Shaw',role:'Alice\'in kocası, 42',skin:'#dcb090',hair:'#3a2a1c',cloth:'#2a2a2e',mous:1,bg:'#22222a',collar:'#efe9e0',eye:'#2a1a10',hat:'#1a1a1a'},
 croft:{id:'croft',name:'Mrs. Croft',role:'Pansiyon sahibi',skin:'#e4c0a0',hair:'#8a7a6a',cloth:'#3a2a3a',female:1,shawl:'#4a3a4a',bg:'#2a2030',collar:'#e8e0d8'},
 burnley:{id:'burnley',name:'Mr. Burnley',role:'Alice\'in babası',skin:'#d8b090',hair:'#c8c0b8',cloth:'#2a2a22',mous:1,wrinkle:1,bg:'#2a2a22',collar:'#e8e0d2'},
 bell:{id:'bell',name:'Dr. Bell',role:'Pansiyonun doktoru',skin:'#e0bc9c',hair:'#4a3a2a',cloth:'#22262e',glasses:1,bg:'#1a2230',collar:'#efe9e0'},
 prior:{id:'prior',name:'Mr. Prior',role:'Sigorta memuru',skin:'#dcb898',hair:'#1a1410',cloth:'#3a3a40',bg:'#22222a',collar:'#efe9e0',eye:'#3a3a3a'},
 maud:{id:'maud',name:'Maud Pegg',role:'Shaw\'un "nişanlısı"',skin:'#ecccb0',hair:'#6a4a2a',cloth:'#4a5a6a',female:1,hat:'#3a2a2a',bg:'#2a3040',collar:'#e8e0d8'},
 neale:{id:'neale',name:'Müfettiş Neale',role:'Scotland Yard',skin:'#d4a684',hair:'#2a221c',cloth:'#1e222a',mous:1,bg:'#1a2230',collar:'#e8e0d2'}
},
CL:{
 sorusturma:{t:'Soruşturma kararı',x:'Alice Shaw, evliliğinin altıncı haftasında, pansiyonun banyosunda ölü bulundu. Ölüm soruşturması: "Banyoda bayılarak boğulma. Kaza."'},
 mektup:{t:'Babanın mektubu',x:'Mr. Burnley\'nin polise yazdığı mektup: Kızı Alice evlendikten altı hafta sonra küvette boğulmuş. Bir gazetede okuduğu başka bir "küvette ölen gelin" haberine dikkat çekiyor.'},
 gazete:{t:'Gazete kupürü',x:'Aralık 1914, Londra: "Gelinin trajik sonu: düğünden bir gün sonra küvette boğuldu." Kocasının adı John Lowe. Haberde kocanın bulanık bir fotoğrafı var.'},
 arsiv:{t:'Eski soruşturma kaydı',x:'1912, sahil kasabası: Beatrice Munday, evlendikten sonra küvette "sara krizi geçirip" boğulmuş. Kocası Harold Wells, küveti ölümden iki gün önce satın almış. Bütün mirası Wells\'e kalmış. Kayıtta Wells\'in bir fotoğrafı var.'},
 dugun:{t:'Düğün fotoğrafı',x:'Mr. Burnley\'nin cüzdanından çıkan fotoğraf: Alice ve Henry Shaw, düğün günü. Shaw gülümsemiyor.'},
 sigorta:{t:'Hayat sigortası',x:'Alice, düğünden bir ay önce 500 sterlinlik bir hayat sigortası yaptırmış. Lehtar: Henry Shaw. Primi Shaw ödemiş.'},
 vasiyet:{t:'Vasiyet',x:'Alice düğün günü bir vasiyet yazdırmış: her şey kocası Henry Shaw\'a. Vasiyeti hazırlayan avukatı Shaw bulmuş.'},
 doktor:{t:'Doktor ziyareti',x:'Dr. Bell: Shaw, Alice\'i ölümünden bir gün önce "baş ağrısı" için getirdi. Hep Shaw konuştu. Alice\'te bir şey bulamadı, ama kayda "baş ağrısı, olası nöbet" yazdı.'},
 banyo:{t:'Banyoyu soran kiracı',x:'Mrs. Croft: Shaw odayı tutmadan önce evde banyo olup olmadığını özellikle sordu. Banyosu olmayan iki pansiyonu geri çevirmiş.'},
 org:{t:'Mrs. Croft\'un duyduğu',x:'Mrs. Croft o akşam banyodan bir şapırtı, sonra bir iç çekiş duydu. Sonra sessizlik. Birkaç dakika sonra salondaki orgdan "Sana Daha Yakın, Tanrım" ilahisi çalmaya başladı. Çalan Shaw\'du.'},
 maudifade:{t:'Maud\'un anlattıkları',x:'Maud Pegg: Henry yıllardır onunla "nişanlı". Ara sıra "antika işi için" aylarca kayboluyor, her seferinde parayla dönüyor. 1912\'de, 1913\'te ve 1914\'ün sonunda da böyle olmuş.'},
 kuvetler:{t:'Üç küvet',x:'Müfettiş Neale, üç kadının öldüğü üç küveti Londra\'daki karakola getirtti.'},
 olcu:{t:'Küvetin ölçüsü',x:'Alice\'in küveti 1.50 metre, Alice 1.70 metreydi. Bayılan biri bu küvette suyun altına kendiliğinden kayamaz.'},
 deney:{t:'Ayak deneyi',x:'Küvetteki birinin ayakları aniden yukarı çekilince başı suyun altına kayıyor, kişi çırpınamadan bayılıyor. İz kalmıyor. Gönüllü hemşire neredeyse ölüyordu.'},
 ayniadam:{t:'Üç isim, tek adam',x:'Harold Wells, John Lowe ve Henry Shaw\'un fotoğrafları karşılaştırıldı: üçü aynı adam.'},
 kayit:{t:'Sahte nikâh kaydı',x:'Shaw, nikâh defterine sahte bir isim ve meslek yazdırmış. Müfettiş Neale onu bu suçla gözaltına aldı. Cinayetle suçlamak için daha fazlası lazım.'},
 yilan4:{t:'Dördüncü mühür',x:'Shaw\'un pansiyondaki valizinde, İncil\'in kapağının iç tarafına yapıştırılmış bir kart. Mühründe kanatlı bir yılan. "Sigorta şirketindeki dostumuza selam."'}
},
PLACES:{
 lodging:{crime:1,t:'Croft Pansiyonu',d:'Sahil yolunda, Alice\'in öldüğü pansiyon. Banyo üst katta.',art:'house',hs:[
   {id:'b0',x:30,y:60,l:'Küvet',txt:'Küçük, demir ayaklı, beyaz emaye bir küvet. Kenarında hâlâ sabun izi. İnsan uzanırsa ayakları öbür kenara değer.'},
   {id:'b1',x:50,y:50,l:'Banyo kapısı',txt:'Kapının kilidi yok, sürgüsü de yok. Merdivenin hemen başında. İçeriden ses dışarıya rahatça duyulur.'},
   {id:'b2',x:70,y:58,l:'Salondaki org',txt:'Eski bir ayaklı org. Nota sehpasında açık bir ilahi kitabı: "Sana Daha Yakın, Tanrım."'},
   {id:'b3',x:20,y:40,l:'Shaw\'un valizi',c:'vasiyet',hidden:1,txt:'Yatağın altında bir valiz. İçinde temiz gömlekler, bir İncil ve kâğıtlar. Kâğıtlardan biri Alice\'in vasiyetinin bir kopyası.'},
   {id:'b4',x:40,y:70,l:'Su kovaları',txt:'Banyonun köşesinde iki teneke kova. Evde sıcak su borusu yok, su mutfakta ısıtılıp yukarı taşınıyor. Mrs. Croft o akşam suyu Shaw\'un taşıdığını söylemişti.'}
 ],talk:['croft']},
 surgery:{t:'Dr. Bell\'in muayenehanesi',d:'Sahil yolunun arkasında küçük bir muayenehane.',art:'station',hs:[
   {id:'d0',x:50,y:55,l:'Hasta kayıtları',c:'doktor',open:[9,18],txt:'Dr. Bell kayıt defterini açıyor. Ölümden bir gün önceki satır: "Mrs. Shaw. Baş ağrısı. Kocası olası nöbetlerden söz etti."'}
 ],talk:['bell']},
 insurance:{t:'Sigorta şirketi',d:'Kasabanın tek sigorta acentesi.',art:'station',hs:[
   {id:'s0',x:50,y:55,l:'Poliçe dosyası',c:'sigorta',open:[9,17],txt:'Mr. Prior isteksizce dosyayı açıyor. Alice Burnley adına yapılmış bir poliçe.'}
 ],talk:['prior']},
 archive:{t:'Gazete okuma salonu',d:'Kütüphanenin üst katı. Eski gazeteler ve soruşturma kayıtları.',art:'station',hs:[
   {id:'a0',x:40,y:55,l:'Son gazeteler',c:'gazete',need:'mektup',txt:'Mr. Burnley\'nin mektubunda söz ettiği haber. Aralık 1914 tarihli bir Londra gazetesi.'},
   {id:'a1',x:60,y:55,l:'Eski soruşturma kayıtları',c:'arsiv',hidden:1,need:'gazete',txt:'Tozlu dosyalar arasında "küvet" kelimesini arıyorsun. Saatler geçiyor. Sonunda 1912 tarihli bir kayıt.'}
 ],talk:['maud']},
 police:{t:'Karakol',d:'Müfettiş Neale\'in odası ve nezarethane. Shaw burada tutuluyor.',art:'station',hs:[
   {id:'k0',x:40,y:55,l:'Soruşturma dosyası',c:'sorusturma',txt:'Alice Shaw\'un ölüm soruşturması dosyası. Karar sayfasında tek kelime altı çizili: "Kaza."'},
   {id:'k1',x:60,y:55,l:'Nikâh kaydı',c:'kayit',need:'ayniadam',txt:'Neale\'in masasında nikâh defterinin bir kopyası. Shaw\'un yazdığı isim ve meslek, bildiğiniz hiçbir şeye uymuyor.'}
 ],talk:['neale','burnley','shaw']},
 lab:{t:'Küvet deneyi',d:'Karakolun arka odası.',art:'lab',need:'kuvetler',lab:1}
},
TALK:{
 shaw:{intro:'Nezarethanenin bankında, şapkası dizlerinde. Sakin, kibar, kendinden emin. "Dedektifler. Karımın yasını tutuyorum ve beni bir kâğıt hatası yüzünden burada tutuyorlar. Ne istiyorsunuz?"',ex:'n',q:[
   {id:'h1',q:'Alice nasıl öldü?',a:'"Banyo yapıyordu. Ben aşağıda, salondaydım. Bir süre ses gelmeyince yukarı çıktım. Suyun altındaydı. Zavallı kız. Bayılmış, doktor da öyle dedi."',ex:'s',lie:1},
   {id:'h2',q:'Neden doktora götürdünüz?',a:'"Baş ağrıları vardı. Nöbet geçirdiğini de düşünüyordum. Doktor bir şey bulamadı ama ben endişeliydim. İyi bir koca endişelenir."',ex:'n',lie:1},
   {id:'h3',q:'Daha önce evlendiniz mi?',a:'"Hayır. Alice ilk ve tek aşkımdı." Gözlerini kırpmadan söylüyor.',ex:'n',lie:1},
   {id:'h4',q:'Alice öldüğünde ne yapıyordunuz?',need:'org',a:'"Org çalıyordum. Karım banyodayken org çalmak suç mu?" Gülümsüyor.',ex:'a'},
   {id:'h5',q:'Sigortadan haberiniz var mıydı?',need:'sigorta',a:'"Alice istedi. Ailesi yoksul, başına bir şey gelirse ben aç kalmayayım diye. Ne kadar düşünceliydi."',ex:'s',lie:1}
 ],cf:{
   gazete:{a:'"John Lowe mu? Tanımam. Londra\'da her gün biri küvette ölüyor, bana ne?"',ex:'a'},
   arsiv:{a:'Bir an susuyor. "Harold Wells... Tanımıyorum. Küvette boğulmak yaygın bir kaza, dedektifler."',ex:'w'},
   ayniadam:{a:'Shaw\'un yüzündeki gülümseme ilk kez kayboluyor. "Fotoğraf bir şey kanıtlamaz. Bıyıklı adamların hepsi birbirine benzer." Ama sesi kısılmış.',ex:'w'},
   banyo:{a:'"Temiz bir adamım. Banyosuz pansiyonda kalınmaz."',ex:'n'},
   maudifade:{a:'"Maud mu konuştu? Zavallı, saf Maud." Dişlerini sıkıyor. "Ona dokunmayın."',ex:'a'},
   deney:{a:'Shaw ayağa kalkıp parmaklıklara yapışıyor. "Bunu kimse göremez! Kimse! Ben aşağıdaydım, org çalıyordum!"',ex:'a'},
   olcu:{a:'"Küvetin ölçüsü mü? Ne saçmalık bu?"',ex:'a'}
 }},
 croft:{intro:'Önlüğünü düzeltiyor, kapıyı yarı aralık tutuyor. "Evimde bir trajedi oldu, efendim. Ama bir kaza. Soruşturma öyle dedi. Pansiyonumun adının çıkmasını istemem."',ex:'w',q:[
   {id:'c1',q:'O akşam ne duydunuz?',a:'"Hiçbir şey, efendim. Ben mutfaktaydım. Sonra Mr. Shaw aşağı inip yardım istedi."',ex:'w',lie:1},
   {id:'c2',q:'Shaw odayı nasıl tuttu?',a:'"İlk sorusu banyo oldu. \'Banyonuz var mı?\' Varmış, iyi. Odayı görmeden bile tuttu."',ex:'n',c:'banyo'},
   {id:'c3',q:'Alice nasıl biriydi?',a:'"Sessiz, utangaç bir kız. Kocasına bakarken gözleri parlıyordu. Sağlıklı görünüyordu, bayılacak bir hali yoktu."',ex:'s'},
   {id:'c4',q:'Banyonun suyunu kim taşıdı?',a:'"Mr. Shaw kendisi taşıdı. Ben ısıttım, o kovalarla yukarı çıkardı. Çok kibardı, beni yormak istemedi."',ex:'n'}
 ],cf:{
   sorusturma:{a:'"Gördünüz mü? Kaza. Bunu yazdılar."',ex:'n'},
   gazete:{a:'Gazeteyi okurken elleri titremeye başlıyor. Bir sandalyeye çöküyor. "Peki. Size söyleyeyim. O akşam banyodan bir şapırtı duydum, sonra bir iç çekiş. Sonra sessizlik. Birkaç dakika sonra salondaki org çalmaya başladı. \'Sana Daha Yakın, Tanrım.\' O çalıyordu. Ben... ben bir şey olduğunu düşünmek istemedim."',ex:'s',c:'org'},
   doktor:{a:'"Baş ağrısı mı? Kız bana hiç baş ağrısından bahsetmedi."',ex:'w'}
 }},
 burnley:{intro:'Karakolun koridorunda, elinde buruşmuş bir gazete. "Kızım öldü, efendim. Herkes kaza diyor. Ama ben bu haberi okudum ve uyuyamıyorum."',ex:'s',q:[
   {id:'u1',q:'Neden polise yazdınız?',a:'"Bir Londra gazetesinde başka bir gelinin küvette öldüğünü okudum. Düğünden bir gün sonra. Aynı hikaye, efendim. Aynı hikaye." Mektubun kopyasını uzatıyor.',ex:'s',c:'mektup'},
   {id:'u2',q:'Shaw\'u ilk gördüğünüzde ne düşündünüz?',a:'"Hiç sevmedim. Geçmişini sordum, hiçbir şey anlatmadı. Akrabası yok, işi belirsiz. Alice\'i ondan uzak tutmaya çalıştım. Dinlemedi."',ex:'a'},
   {id:'u3',q:'Elinizde Shaw\'un fotoğrafı var mı?',a:'Cüzdanından bir fotoğraf çıkarıyor. "Düğün günü. Bakın, gülmüyor bile."',ex:'s',c:'dugun'}
 ],cf:{
   sigorta:{a:'"Beş yüz sterlin mi? Benim kızım için mi? Biz o parayı hayatımız boyunca görmedik."',ex:'a'},
   ayniadam:{a:'Mr. Burnley fotoğraflara uzun uzun bakıyor. Sonra başını ellerinin arasına alıyor.',ex:'s'}
 }},
 bell:{intro:'Steteskopu boynunda, kayıtsız. "Soruşturmada ifademi verdim. Kız banyoda bayılıp boğuldu. Sağlığı zayıftı. Bunlar olur."',ex:'n',q:[
   {id:'e1',q:'Alice\'te ne buldunuz?',a:'"Açıkçası hiçbir şey. Biraz sinirliydi, o kadar. Ama kocası nöbetlerinden söz etti, ben de kayda geçtim. Kocası en iyisini bilir."',ex:'n'},
   {id:'e2',q:'Cesedi gördüğünüzde ne fark ettiniz?',a:'"Küvetteydi, başı suyun altında. Ayakları küvetin dışında, kenarın üstündeydi. Garip bir pozisyon, ama boğulanlar tuhaf pozisyonlarda bulunur."',ex:'w'},
   {id:'e3',q:'Boğuşma izi var mıydı?',a:'"Hiç. Tek bir çizik bile yok. Kadın hiç direnmemiş. Bayılmış, işte bu yüzden."',ex:'n'}
 ],cf:{
   olcu:{a:'"Bir metre elli mi? Ve kız bir yetmiş?" Gözlüğünü çıkarıyor. "Hmm. O zaman nasıl kaydı ki?"',ex:'w'},
   deney:{a:'Dr. Bell uzun süre bir şey söylemiyor. "Ayakları kenarın üstündeydi. Ben bunu yazdım ve... hiç düşünmedim." Başını eğiyor.',ex:'s'},
   gazete:{a:'"Londra\'da da mı? Bu bir tesadüf olmalı."',ex:'w'}
 }},
 prior:{intro:'Masasında düzenli dosyalar, kalemler ölçülerek dizilmiş. "Müşterilerimizin bilgileri gizlidir, efendim. Bir izniniz var mı?"',ex:'n',q:[
   {id:'r1',q:'Alice Burnley adına bir poliçe var mı?',a:'"Varsa da söyleyemem." Bir an duraksıyor. "Ama polis isterse dosya açılır."',ex:'n'},
   {id:'r2',q:'Poliçeyi kim yaptırdı?',need:'sigorta',a:'"Genç hanım imzaladı. Ama bütün soruları beyefendi yanıtladı, primi de o ödedi. Kibar bir adamdı."',ex:'n'},
   {id:'r3',q:'Para ödendi mi?',need:'sigorta',a:'"Soruşturma kaza dedi, ödeme yaptık. Beş yüz sterlin. Beyefendi parayı aynı gün aldı." Gözlerini kaçırıyor. "Bizim için sıradan bir işlemdi."',ex:'w'}
 ],cf:{
   ayniadam:{a:'"Aynı adam mı? Hayır... Bizim şirket 1912\'de de... Bir dakika." Bir dosya daha arıyor, yüzü kızarıyor.',ex:'w'}
 }},
 maud:{intro:'Okuma salonunun köşesinde, çantasını sıkı sıkı tutuyor. "Henry\'yi soruyorsunuz, değil mi? O iyi bir adam. Siz onu tanımıyorsunuz."',ex:'a',q:[
   {id:'m1',q:'Henry\'yi nereden tanıyorsunuz?',a:'"Yıllardır birlikteyiz. Evleneceğiz. Henry antika işiyle uğraşır, bu yüzden çok seyahat eder."',ex:'n',lie:1},
   {id:'m2',q:'Henry son yıllarda nerelerdeydi?',a:'"İş için gidiyordu. Aylarca. Her seferinde para ile dönerdi, iyi bir iş yaptım derdi. 1912\'de, 1913\'te, geçen kış..." Sesi gittikçe kısılıyor.',ex:'w',c:'maudifade'},
   {id:'m3',q:'Henry hiç başka bir kadından söz etti mi?',a:'"Asla! Ve bana banyo yapmamı da söylemezdi, çok sıcak su sağlığa zararlıdır derdi." Kendi söylediğine şaşırıyor.',ex:'w'}
 ],cf:{
   gazete:{a:'"John Lowe? Henry\'nin böyle bir arkadaşı yok." Kupüre bakıyor. Fotoğrafa. Çantası elinden kayıyor.',ex:'s'},
   ayniadam:{a:'Maud ağlamıyor. Sadece çok uzun süre pencereye bakıyor. "Bana hep \'sen farklısın\' derdi."',ex:'s'}
 }},
 neale:{intro:'Masasında üç ayrı şehirden gelmiş dosyalar. Pipo soğumuş. "Shaw\'u sahte nikâh kaydından tutuyorum. Birkaç gün daha tutabilirim. Cinayet için bana sağlam bir şey lazım."',ex:'n',q:[
   {id:'n1',q:'Elinizde ne var?',a:'"Bir babanın mektubu ve bir sürü soruşturma kararı. Hepsi \'kaza\' diyor. Jüri kazaya inanmayı sever."',ex:'n'},
   {id:'n2',q:'Küvetleri buraya getirtebilir misiniz?',need:'arsiv',flag:'kuvetler',a:'"Üç küveti mi? Üç şehirden?" Bir süre düşünüyor. "Getirtirim. Arka odaya koyarız. Bir de yüzme bilen bir hemşire bulalım, deney yapmak lazım." Küvetler ertesi sabah gelecek.',ex:'w'},
   {id:'n3',q:'Shaw\'un geçmişi hakkında ne biliyorsunuz?',a:'"Hiçbir şey. Kayıt yok, akraba yok. Sanki kendini her seferinde baştan yaratıyor."',ex:'n'}
 ],cf:{
   mektup:{a:'"Bu mektup her şeyi başlattı. Bir babanın içgüdüsü."',ex:'n'},
   ayniadam:{a:'"Üç isim, tek adam. Bu jüriye söyleyebileceğim bir şey." Pipo yakıyor.',ex:'w'},
   deney:{a:'"Hemşire neredeyse ölüyordu." Neale\'in sesi alçak. "Ama artık nasıl yaptığını biliyoruz."',ex:'s'},
   sigorta:{a:'"Beş yüz sterlin. Her kadın için para. Her seferinde."',ex:'a'}
 }}
},
ACCUSE:[
 {q:'Alice Shaw\'u kim öldürdü?',o:[['shaw','Henry Shaw'],['croft','Mrs. Croft'],['bell','Dr. Bell'],['kaza','Kimse, bir kazaydı']],ok:['shaw'],
  no:{croft:'Pansiyonunun adını korumaya çalıştı, o kadar. Bir sebebi yok.',bell:'Dr. Bell dikkatsiz, ama katil değil.',kaza:'Üç küvet, üç gelin, aynı koca. Kaza değil.'}},
 {q:'Neden yaptı?',o:[['para','Sigorta ve miras parası için'],['kiskanc','Kıskançlıktan'],['ask','Maud\'la evlenmek için'],['delilik','Bir anlık öfkeyle']],ok:['para'],
  no:{kiskanc:'Kimi kıskanacaktı? Her seferinde tanımadığı bir kadınla evlendi.',ask:'Maud\'la yıllardır birlikte ve hiç evlenmedi.',delilik:'Banyoyu soran kiracı, önceden yapılan sigorta ve vasiyet. Öfke değil, plan.'}},
 {q:'Üç ölümü aynı adama ne bağlıyor?',ev:1,o:[['ayniadam','Üç isim, tek adam'],['gazete','Gazete kupürü'],['arsiv','Eski soruşturma kaydı'],['maudifade','Maud\'un anlattıkları']],ok:['ayniadam'],
  no:{gazete:'Kupür benzer bir ölümü anlatıyor, ama aynı kişi olduğunu göstermiyor.',arsiv:'Bir kayıt daha. Ama Wells\'in Shaw olduğunu ne gösteriyor?',maudifade:'Maud\'un anlattıkları şüphe uyandırıyor, kanıt değil.'}},
 {q:'Kadınları nasıl öldürdüğünü ne gösteriyor?',ev:1,o:[['deney','Ayak deneyi'],['olcu','Küvetin ölçüsü'],['org','Mrs. Croft\'un duyduğu'],['doktor','Doktor ziyareti']],ok:['deney'],
  no:{olcu:'Ölçü, kazanın imkânsız olduğunu gösteriyor. Ama nasıl yaptığını göstermiyor.',org:'Org bir soğukkanlılık gösteriyor, yöntem değil.',doktor:'Doktor ziyareti sadece bir hazırlık.'}},
 {q:'"Bayılıp boğuldu" hikâyesini ne çürütüyor?',ev:1,o:[['olcu','Küvetin ölçüsü'],['doktor','Doktor ziyareti'],['sigorta','Hayat sigortası'],['sorusturma','Soruşturma kararı']],ok:['olcu'],
  no:{doktor:'Doktor ziyareti tam tersine nöbet hikâyesini destekliyor. Shaw da bunun için yaptı.',sigorta:'Sigorta bir sebep, ama ölüm şeklini çürütmez.',sorusturma:'Soruşturma kararı "kaza" diyor. Çürütmüyor, destekliyor.'}}
],
CINE:{
 intro:[
  {a:'town',t:'İngiltere, Ocak. Kuzeyde bir sahil kasabası. Kış, rüzgâr ve boş pansiyonlar. Denizin ötesinde savaş var.'},
  {a:'house',t:'Aralık\'ın son günlerinde genç bir gelin, Alice Shaw, pansiyonun küvetinde ölü bulundu. Evleneli altı hafta olmuştu.'},
  {a:'station',t:'Soruşturma tek kelimeyle kapandı: kaza. Kocası Henry Shaw sigorta parasını aldı ve kasabadan ayrıldı.'},
  {a:'locked',t:'Ama Alice\'in babası bir Londra gazetesinde başka bir haber okudu: başka bir gelin, başka bir küvet, başka bir koca.'},
  {a:'town',t:'Shaw şimdi sahte bir nikâh kaydı yüzünden gözaltında. Müfettiş Neale onu birkaç gün tutabilir. Zaman daralıyor.'}
 ],
 deney:[{a:'lab',t:'Hemşire küvete giriyor. Suya yaslanıyor, gülümsüyor. "Hazırım."'},{a:'locked',t:'Ayak bileklerini tutup birden çekiyorsun. Başı suyun altına kayıyor. Çırpınmıyor. Hiç çırpınmıyor.'},{a:'lab',t:'Çekip çıkarıyorsunuz. Yarım dakika boyunca nefes almıyor. Sonra öksürerek kendine geliyor. Odada kimse konuşmuyor.'}],
 solved:[
  {a:'reveal',t:'Mahkeme salonuna üç küvet getiriliyor. Jüri sessizce onlara bakıyor.'},
  {a:'station',t:'Shaw tanık kürsüsündekilere bağırıyor, savcıyı lanetliyor, yargıcın sözünü kesiyor. Jüri yirmi dakikada karar veriyor.'},
  {a:'reveal',t:'Henry Shaw, gerçek adıyla, üç kadını öldürmekten mahkum ediliyor. Dışarıda Mr. Burnley yağmurun altında bekliyor.'},
  {a:'town',t:'Maud Pegg o gün sahile iniyor ve denize uzun süre bakıyor.'},
  {a:'locked',t:'Shaw\'un İncil\'inin kapağının iç tarafında bir kart var. Mühründe kanatlı bir yılan. "Sigorta şirketindeki dostumuza selam." Yılan her vakada biraz daha yaklaşıyor.'}
 ],
 fail:[{a:'station',t:'Gözaltı süresi doldu. Henry Shaw sahte kayıt için küçük bir para cezası ödeyip serbest kaldı.'},{a:'locked',t:'Birkaç ay sonra başka bir şehirde, başka bir isimle, başka bir gelinle evlendi. Vakayı baştan açıp yeniden deneyebilirsiniz.'}]
},
REAL:`<div class="real"><h3>Gerçek vaka</h3><p>Bu vaka, İngiltere'de 1912-1914 yılları arasında yaşanan <b>George Joseph Smith</b> ("küvetteki gelinler") vakasından uyarlandı. Smith farklı isimlerle evlendiği üç kadını, Bessie Mundy'yi (1912, Herne Bay), Alice Burnham'ı (1913, Blackpool) ve Margaret Lofty'yi (1914, Londra) küvette boğdu. Her seferinde öncesinde bir vasiyet ya da hayat sigortası yapıldı ve kadın "baş ağrısı" ya da "nöbet" için doktora götürüldü. Her ölüm kaza olarak kapandı.</p><p>Alice Burnham'ın babası Charles Burnham ve Blackpool'daki pansiyon sahibi Joseph Crossley, Margaret Lofty'nin ölümünü anlatan gazete haberini okuyup polise yazdı. Müfettiş Arthur Neil, Smith'i önce sahte nikâh kaydı suçlamasıyla gözaltına aldı. Adli tıpçı Bernard Spilsbury, kurbanların küvetlerini Londra'ya getirtti ve gönüllü bir dalgıç kadınla deney yaptı. Ayakları aniden çekilince kadın bir anda bilincini kaybetti ve güçlükle kurtarıldı.</p><p>Smith 1915'te mahkum edilip idam edildi. Uzun süredir birlikte yaşadığı Edith Pegler hiçbir şey bilmiyordu. Davada ilk kez "benzer olaylar" kanıtı, yani farklı ölümler arasındaki desen, bir cinayeti kanıtlamak için kullanıldı.</p><p class="mut small">Oyunda kişi ve yer adları değiştirildi, üç şehir tek bir sahil kasabasında birleştirildi. Mühürlü kart tamamen kurgudur.</p></div>`
};
