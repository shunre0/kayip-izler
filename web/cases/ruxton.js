// Vaka 5: Kayıtsız Adam (Buck Ruxton vakasından uyarlama, İngiltere/İskoçya 1935)
window.CASEDATA=window.CASEDATA||{};
CASEDATA.ruxton={
id:'ruxton',
chief:'Komiser Vance',
chiefNo:'"Bu bir hikâye, dedektifler. Mahkemeye hikâye götüremem."',
solvedTxt:'Dr. Adrian Rook, karısı Belle Rook\'u ve hizmetçileri Molly Rogers\'ı öldürmekten mahkum edildi.',
ready:'belle',minClues:12,endClue:'yilan5',
hubPos:{house:[30,46],hale:[18,62],townhall:[50,40],police:[62,52],rogers:[40,74],grange:[14,24],ravine:[78,18],lab:[84,40]},
lab:{t:'Edinburgh anatomi bölümü',art:'lab',d:'Üniversitenin bodrum katı. Mermer masalar, formol kokusu. Profesör Glaston kalıntıları yetmiş parçadan bir araya getirmeye çalışıyor. Hangi deneyi yapacağınızı siz seçiyorsunuz.',tests:[
 {id:'kurtcuk',l:'Kurtçukların yaşını ölç',need:['kurtcuk'],ok:'Kavanoz elinizde',no:'Kalıntılardan alınmış böcek örneği yok',who:'Böcek bilimci',min:120,res:'Larvalar mikroskobun altında. "Bunlar mavi sinek larvası. Gelişimlerine bakılırsa yumurtalar on iki, on dört gün önce bırakılmış." Hesap yapıyorsunuz: ölüm 14-15 Eylül gecesi.',c:'olumtarihi'},
 {id:'parmak',l:'Sol eldeki izleri karşılaştır',need:['el','esyalar'],ok:'İki iz seti hazır',no:'Karşılaştıracak iki iz setine ihtiyacınız var',who:'Parmak izi',min:90,res:'Katil parmak uçlarını kesmiş, ama bir elin derisi suda kalıp sertleşmiş ve izler okunuyor. Molly\'nin odasındaki aynadan alınan izlerle on altı noktada eşleşiyor. Kalıntılardan biri Molly Rogers.',c:'molly'},
 {id:'ust',l:'Kafatasını fotoğrafla çakıştır',need:['portre'],ok:'Portre elinizde',no:'Kafatasıyla çakıştıracak bir fotoğraf yok',who:'Çakıştırma',res:'Glaston kafatasının fotoğrafını Belle\'in portresiyle aynı ölçeğe getiriyor ve iki camı üst üste koyuyor. Göz çukurları, elmacık kemikleri, çene hattı. Kusursuz oturuyor. Kalıntılardan diğeri Belle Rook.',c:'belle',cine:'ust'},
 {id:'boy',l:'Kemiklerden boy ve yaş hesapla',need:['el'],ok:'Kemikler ölçülebilir',no:'Önce kalıntılara bakmanız gerek',who:'Kemik ölçümü',res:'Uyluk kemiklerinden iki kadın: biri otuzlarının ortasında, 1.65 civarı; diğeri yirmisinde, 1.50 civarı. Belle 34 yaşında ve uzun boyluydu. Molly 20 yaşında ve kısaydı.',min:30}
]},
P:{
 rook:{id:'rook',name:'Dr. Adrian Rook',role:'Kasabanın sevilen doktoru, 36',skin:'#c89878',hair:'#1a1410',cloth:'#2a2a30',mous:1,bg:'#22222a',collar:'#efe9e0',eye:'#1a1008'},
 hale:{id:'hale',name:'Mrs. Hale',role:'Gündelikçi',skin:'#e0b898',hair:'#7a6a5a',cloth:'#4a3a3a',female:1,shawl:'#5a4a3a',bg:'#2a2020',collar:'#e8e0d8'},
 holt:{id:'holt',name:'Mrs. Holt',role:'Grange\'da pansiyoncu, dul',skin:'#e8c4a8',hair:'#b8b0a8',cloth:'#3a3a4a',female:1,glasses:1,bg:'#2a2a3a',collar:'#e8e0d8'},
 edwards:{id:'edwards',name:'Robert Edwards',role:'Belediye kâtibi, 25',skin:'#e4c0a0',hair:'#6a4a2a',cloth:'#2a3240',bg:'#1a2230',collar:'#efe9e0'},
 rogers:{id:'rogers',name:'Mrs. Rogers',role:'Molly\'nin üvey annesi',skin:'#dcb090',hair:'#4a3a2a',cloth:'#3a2a2a',female:1,bg:'#2a2020',collar:'#e8e0d8'},
 vance:{id:'vance',name:'Komiser Vance',role:'Lancaster polisi',skin:'#d4a684',hair:'#5a5248',cloth:'#1e222a',mous:1,bg:'#1a2230',collar:'#e8e0d2'},
 glaston:{id:'glaston',name:'Prof. Glaston',role:'Edinburgh, adli tıp',skin:'#e0bc9c',hair:'#c8c0b8',cloth:'#2a2a2a',glasses:1,wrinkle:1,bg:'#22222a',collar:'#efe9e0'}
},
CL:{
 kesif:{t:'Dere kenarındaki paketler',x:'29 Eylül 1935, İskoçya. Moffat yakınlarında, köprünün altındaki derede gazeteye sarılı paketler. İçlerinde insan kalıntıları. Yetmişten fazla parça. Yüzler, parmak uçları, dişler, doğum izleri bilerek yok edilmiş.'},
 gazete:{t:'Sarılı gazete',x:'Paketlerden biri 15 Eylül tarihli Sunday Graphic gazetesine sarılı. Sayfanın köşesinde küçük bir baskı numarası: 1067.'},
 ozelbaski:{t:'Özel baskı',x:'Gazetenin dağıtım kaydı: 1067 numaralı baskı yerel bir etkinlik için basılmış özel bir sayfa. Yalnızca Lancaster ve Morecambe\'de, yaklaşık üç bin adet satılmış.'},
 tulum:{t:'Bebek tulumu',x:'Paketlerden biri yün bir çocuk tulumuna sarılmış. Yakasında elle dikilmiş bir düğüm var.'},
 bluz:{t:'Yamalı bluz',x:'Kalıntıların arasında bir kadın bluzu. Koltuk altında farklı renk iplikle yapılmış bir yama.'},
 kurtcuk:{t:'Kurtçuklar',x:'Kalıntıların üzerinden toplanmış böcek larvaları bir kavanozda.'},
 el:{t:'Derisi kalmış el',x:'Kalıntılardan bir sol elin derisi suda kalıp sertleşmiş. Parmak uçları kesilmemiş tek el bu.'},
 ihbar:{t:'Kayıp ihbarı',x:'Molly Rogers\'ın ailesi 25 Eylül\'de karakola geldi. Molly 14 Eylül\'den beri yok. Dr. Rook kendisi hiçbir ihbarda bulunmadı.'},
 hikaye:{t:'Rook\'un hikâyesi',x:'Dr. Rook: "Belle Edinburgh\'a gitti, Molly\'yi de yanına aldı. Molly hamileydi, Belle onu bir çaresine baktırmaya götürdü. Döneceklerini sanıyordum. Belki o kâtiple kaçtı."'},
 seftali:{t:'Kesik el',x:'Dr. Rook\'un sağ elinde derin, sargılı bir kesik. "15 Eylül sabahı şeftali konservesi açarken kestim."'},
 merdiven:{t:'Sökülmüş halılar',x:'Evin merdiven halıları sökülmüş. Korkuluğun alt kısmında yeni zımparalanmış, kahverengi lekeli tahtalar.'},
 kuvetleke:{t:'Küvetteki halka',x:'Banyo küveti yeni ovulmuş. Ama emayenin iç kenarında, gider deliğine doğru inen sarımsı kahverengi bir halka var. Ovalanınca çıkmıyor.'},
 yanik:{t:'Bahçedeki yanıklar',x:'Arka bahçede bir çukur. Yanmış kumaş, yarı yanmış bir bluz yakası ve kan lekeli kâğıt parçaları.'},
 iptal:{t:'İptal edilen randevular',x:'Muayenehanenin randevu defteri: 15 Eylül Pazartesi sabahı bütün hastalar "doktor rahatsız" diye geri çevrilmiş. Bu, defterdeki tek boş gün.'},
 halilar:{t:'Kanlı halılar',x:'Mrs. Hale\'e "verilen" merdiven halıları ve bir takım elbise. Halılar kandan kaskatı. Rook "eski, istersen al, yıkayıp kullanırsın" demiş.'},
 takim:{t:'Kanlı takım',x:'Rook\'un takım elbisesi. Yeleğin içi ve pantolonun dizleri kurumuş kanla kaplı. Rook temizletmesi için vermiş.'},
 esyalar:{t:'Molly\'nin odası',x:'Kilitli yatak odası: Molly\'nin aynası, tarağı, bir krem kavanozu. Hepsinde parmak izi var. Rook bu odaya kimseyi sokmamış.'},
 dans:{t:'Edwards\'ın gecesi',x:'14 Eylül gecesi Robert Edwards belediyenin dans gecesindeydi, sonra annesinin evinde kaldı. Yirmiden fazla tanık var.'},
 mektuplar:{t:'Molly\'nin mektupları',x:'Molly her hafta eve kartpostal yazardı. Son kartpostal 12 Eylül tarihli: "Pazar günü hanımla Blackpool\'a gideceğiz." Sonra hiçbir şey.'},
 hamile:{t:'Hamilelik yalanı',x:'Mrs. Rogers: Molly hamile değildi. Ayın başında aile doktoruna görünmüştü. Rook bu yalanı kendini korumak için uydurdu.'},
 portre:{t:'Belle\'in portresi',x:'Mrs. Holt\'un albümünden alınmış, stüdyoda çekilmiş bir Belle Rook portresi. Yüzü tam karşıdan.'},
 tulumkimlik:{t:'Tulumun sahibi',x:'Mrs. Holt tulumu tanıdı: yazın Grange\'da Rook\'ların çocuklarına kendisi vermişti, yakasındaki düğümü de kendisi atmıştı.'},
 bluzkimlik:{t:'Bluzun sahibi',x:'Mrs. Rogers bluzu tanıdı: Molly\'nin bluzuydu. Koltuk altındaki yamayı kendi eliyle yapmıştı.'},
 olumtarihi:{t:'Ölüm tarihi',x:'Larvaların yaşına göre ölüm 14-15 Eylül gecesi. Belle ve Molly\'nin son görüldüğü gece.'},
 molly:{t:'Birinci kimlik: Molly',x:'Sol eldeki izler Molly\'nin odasındaki aynadaki izlerle eşleşti. Kalıntılardan biri Molly Rogers.'},
 belle:{t:'İkinci kimlik: Belle',x:'Kafatası fotoğrafı Belle\'in portresiyle çakıştırıldı. Kalıntılardan diğeri Belle Rook. Tarihte ilk kez bir kimlik böyle tespit edildi.'},
 kiskanclik:{t:'Kıskançlık',x:'Hizmetçiler ve komşular: Rook, Belle\'i yıllardır herkesle aldattığına inanıyordu. Kapıları dinler, mektuplarını açar, Belle\'i döverdi. Belle iki kez polise gitmiş, sonra şikâyetini geri çekmişti.'},
 yilan5:{t:'Beşinci mühür',x:'Rook\'un muayenehanesindeki ilaç dolabının arkasında bir zarf. İçinde bir kart. Mühründe kanatlı bir yılan. "Temiz iş, doktor. Bir dahaki sefere yüzlerle uğraşma."'}
},
PLACES:{
 ravine:{t:'Moffat, dere kıyısı',d:'İskoçya. Köprünün altında, kayalık bir vadide akan dere. Paketler burada bulundu. Polis kordonunu henüz kaldırmadı.',art:'square',hs:[
   {id:'m0',x:30,y:60,l:'Gazeteye sarılı paket',c:'gazete',txt:'Islak gazete kâğıdı. Tarih okunuyor: 15 Eylül 1935, Sunday Graphic. Sayfanın köşesinde küçük bir baskı numarası var: 1067.'},
   {id:'m1',x:50,y:55,l:'Yün tulum',c:'tulum',txt:'Bir paketin sargısı küçük, yün bir çocuk tulumu. Yakasında elle atılmış bir düğüm. Bunu kim böyle düğümler?'},
   {id:'m2',x:66,y:62,l:'Kayaların arasındaki kumaş',c:'bluz',hidden:1,txt:'Akıntının taşa sıkıştırdığı bir bluz. Koltuk altında farklı renk iplikle yapılmış bir yama.'},
   {id:'m3',x:40,y:40,l:'Kalıntıların üstündeki larvalar',c:'kurtcuk',day:1,dark:'Hava kararmış. Feneriniz larvaları görmeye yetmiyor. Gün ışığında gelmelisiniz.',txt:'Kalıntıların üzerinde beyaz larvalar. Bir kavanoza topluyorsunuz. Midenize rağmen.'},
   {id:'m4',x:76,y:46,l:'Bir sol el',c:'el',hidden:1,wait:2,waitTxt:'Dere gece yağan yağmurla taşmış. Kayaların arasına ancak su çekilince, yarın inebilirsiniz.',txt:'Diğer ellerin parmak uçları kesilmiş. Bu elinki değil. Derisi suda kalıp sertleşmiş. Katil bunu gözden kaçırmış.'}
 ],talk:['glaston']},
 house:{crime:1,t:'Rook\'un evi, Dalton Meydanı 2',d:'Üç katlı, taş bir ev. Alt katta muayenehane, üstte aile. Çocuklar akrabalarda. Dr. Rook evde, kapıyı kendisi açıyor.',art:'house',hs:[
   {id:'r0',x:40,y:50,l:'Merdiven',c:'merdiven',txt:'Halılar sökülmüş. Basamakların kenarlarında çivi izleri. Korkuluğun alt kısmı yeni zımparalanmış ama tahtaya işlemiş kahverengi lekeler çıkmamış.'},
   {id:'r1',x:60,y:56,l:'Banyo küveti',c:'kuvetleke',hidden:1,txt:'Küvet pırıl pırıl. Fazla pırıl pırıl. Eğiliyorsun: emayenin iç kenarında, gidere doğru inen sarımsı kahverengi bir halka.'},
   {id:'r2',x:20,y:60,l:'Arka bahçe',c:'yanik',day:1,dark:'Bahçe zifiri karanlık. Gündüz bakmalısınız.',txt:'Bahçenin köşesinde bir ateş çukuru. Küllerin arasında yanmamış kumaş parçaları, bir bluz yakası, kan lekeli gazete kâğıtları.'},
   {id:'r3',x:70,y:40,l:'Randevu defteri',c:'iptal',open:[8,20],txt:'Muayenehanenin defteri. Her gün dolu. Bir gün hariç: 15 Eylül Pazartesi. Bütün randevuların yanına aynı not: "Doktor rahatsız."'},
   {id:'r4',x:30,y:30,l:'Kilitli yatak odası',c:'esyalar',lock:'anahtar',lockTxt:'Kapı kilitli. Rook anahtarı bulamadığını söylüyor.',txt:'Molly\'nin odası. Yatak toplanmamış. Aynanın kenarında, tarağın sapında, krem kavanozunun kapağında parmak izleri. Kimse dokunmamış.'}
 ],talk:['rook']},
 hale:{t:'Mrs. Hale\'in evi',d:'Kasabanın arka sokağında küçük bir işçi evi. Mrs. Hale haftada üç gün Rook\'ların evini temizliyor.',art:'house',hs:[
   {id:'h0',x:40,y:60,l:'Avludaki halılar',c:'halilar',txt:'Avluda ipe asılmış iki merdiven halısı. Kenarları kaskatı, kahverengi. Yıkanmış ama su kızıl akmış. Mrs. Hale "Doktor verdi, eski diye" diyor.'},
   {id:'h1',x:62,y:50,l:'Askıdaki takım elbise',c:'takim',hidden:1,txt:'Kapının iç yüzünde asılı bir erkek takımı. Yeleğin içi ve pantolonun dizleri kurumuş kanla kaplı.'}
 ],talk:['hale']},
 townhall:{t:'Belediye binası',d:'Meydandaki belediye binası. Kâtip Robert Edwards üst kattaki odasında.',art:'station',hs:[
   {id:'e0',x:50,y:55,l:'Duvardaki afiş',c:'dans',txt:'"Belediye Sonbahar Dansı, 14 Eylül Cumartesi, gece yarısına kadar." Altında düzenleme kurulu: R. Edwards.'}
 ],talk:['edwards']},
 police:{t:'Lancaster karakolu',d:'Kasabanın karakolu. Komiser Vance\'in odası. Rook buraya neredeyse her gün gelip "dedikodulardan" şikâyet ediyor.',art:'station',hs:[
   {id:'p0',x:40,y:55,l:'Kayıp ihbarı',c:'ihbar',txt:'Rogers ailesinin ihbarı. Tarih: 25 Eylül. "Kızımız Molly 14 Eylül\'den beri yok. Doktor bize Blackpool\'a gittiğini söyledi."'},
   {id:'p1',x:60,y:55,l:'Gazete dağıtım kaydı',c:'ozelbaski',need:'gazete',txt:'Vance\'in gazete şirketinden istediği kayıt. 1067 numaralı baskı: yerel bir karnaval için basılmış özel bir sayfa. Sadece Lancaster ve Morecambe bölgesinde satılmış.'}
 ],talk:['vance']},
 rogers:{t:'Rogers ailesinin evi',d:'Kasabanın dışında, kanal kenarında küçük bir ev. Molly\'nin üvey annesi kapıda.',art:'house',hs:[
   {id:'f0',x:50,y:55,l:'Şöminenin üstündeki kartpostallar',c:'mektuplar',txt:'Şöminenin üstünde sıra sıra kartpostallar. Her hafta bir tane. En sonuncusu 12 Eylül tarihli.'}
 ],talk:['rogers']},
 grange:{t:'Grange, Mrs. Holt\'un pansiyonu',d:'Körfezin karşı yakasında, sakin bir sahil köyü. Rook\'lar yazı burada geçirdi.',art:'house',hs:[
   {id:'g0',x:50,y:50,l:'Fotoğraf albümü',c:'portre',need:'tulumkimlik',txt:'Mrs. Holt albümü açıyor. Yazdan fotoğraflar. Bir tanesi stüdyoda çekilmiş: Belle Rook, tam karşıdan, gülümsemeden. "Bunu alabilirsiniz. Geri getirin ama."'}
 ],talk:['holt']},
 lab:{t:'Edinburgh anatomi bölümü',d:'Üniversitenin bodrumu.',art:'lab',need:'edinburgh',lab:1}
},
TALK:{
 rook:{intro:'Kapıyı kendisi açıyor. Sağ eli sargılı. Hızlı, telaşlı konuşuyor. "Dedektifler! Gelin, gelin. Bu kasabada herkes benim hakkımda konuşuyor. Karım beni bıraktı, o kadar. Bir erkeğe bundan büyük utanç olur mu?"',ex:'a',q:[
   {id:'x1',q:'Karınız nerede?',a:'"Edinburgh\'a gitti. Molly\'yi de yanına aldı. Molly hamileydi, Belle ona bir çare bulmaya götürdü. Belki de o kâtiple kaçmıştır. Robert Edwards! Herkes biliyor!"',ex:'a',lie:1,c:'hikaye'},
   {id:'x2',q:'Elinize ne oldu?',a:'Sargılı elini göğsüne bastırıyor. "Pazartesi sabahı şeftali konservesi açarken kestim. Bir doktorun kendi elini kesmesi komik, değil mi?" Gülmüyor.',ex:'n',lie:1,c:'seftali'},
   {id:'x3',q:'Merdiven halıları nerede?',need:'merdiven',a:'"Halılar mı? Badanacılar gelecek. Kaldırdım. Eskiydi zaten. Bir kadına verdim." Gözleri merdivende.',ex:'w',lie:1},
   {id:'x4',q:'Neden kimseye haber vermediniz?',a:'"Karısı kaçan bir adam polise gidip bunu ilan mı eder? Gururum var benim!"',ex:'a'},
   {id:'x5',q:'Kilitli odanın anahtarı nerede?',a:'"Kayboldu. Bilmiyorum. Orası hizmetçinin odası. Ne işiniz var orada?" Sesi yükseliyor.',ex:'a',lie:1},
   {id:'x6',q:'Karınızla aranız nasıldı?',need:'kiskanclik',a:'"Onu seviyordum! Seviyordum, anlıyor musunuz? Ama o... herkesle... Hayır, bunu konuşmayacağım."',ex:'a'}
 ],cf:{
   gazete:{a:'"Sunday Graphic mi? Herkes okur onu. Bütün İngiltere."',ex:'n'},
   ozelbaski:{a:'Rook bir an duraksıyor. "Lancaster\'da üç bin kişi almış. Üç bin! Neden ben?"',ex:'w'},
   tulum:{a:'"Çocuk tulumu mu? Benim çocuklarım İskoçya\'da paketlere sarılı değil, kız kardeşimin yanında, sapasağlamlar."',ex:'a'},
   tulumkimlik:{a:'Sesi titriyor. "Mrs. Holt yaşlı bir kadın. Her tulumu tanıdığını sanır."',ex:'w'},
   halilar:{a:'"O kadın! O kadına iyilik yaptım ve bu mu karşılığı? Kan mı? Ben doktorum! Elimi kestim, söyledim size!"',ex:'a'},
   takim:{a:'"Takımımı yıkatmak suç mu? Elim kesildi, kanadı, her yer kan oldu!"',ex:'a'},
   kuvetleke:{a:'"Küvette ne olacak? Banyo yapıyoruz!" Elleri titriyor.',ex:'w'},
   molly:{a:'Rook yüzünü ellerinin arasına alıyor. Uzun süre konuşmuyor. Sonra fısıldıyor: "Molly... Molly bir şey yapmadı."',ex:'s'},
   belle:{a:'"Hayır. Hayır. O bir fotoğraf. Fotoğraf her şeye benzer." Ayağa kalkıyor, oturuyor, tekrar kalkıyor. "Avukatımı istiyorum."',ex:'a'},
   dans:{a:'"Dans mı? Edwards her yerde dans eder. Belle\'le de dans etti, gördüm!"',ex:'a'}
 }},
 hale:{intro:'Önlüğüyle ellerini kuruluyor, gözlerini kaçırıyor. "Ben bir şey bilmem, efendim. Ben sadece temizlik yaparım."',ex:'w',q:[
   {id:'a1',q:'O pazartesi Rook\'ların evinde ne oldu?',a:'"Doktor sabah erkenden kapıma geldi. Eli sargılıydı. \'Bugün gelme, ama yarın gel, ev çok kirli\' dedi. Salı günü gittim. Merdivenlerde, banyoda... su gibi akmış kan izleri vardı. Doktor \'elimi kestim\' dedi."',ex:'s'},
   {id:'a2',q:'Halıları neden aldınız?',a:'"Doktor verdi. \'Eski, istersen al\' dedi. Yoksul bir kadınım, efendim. Bedava halı kim istemez?" Sesi titriyor. "Yıkadım. Su kıpkırmızı aktı. Üç kere yıkadım."',ex:'s'},
   {id:'a3',q:'Evde kilitli bir oda var mıydı?',a:'"Hizmetçinin odası. Molly\'nin. Doktor beni oraya hiç sokmadı. Ama anahtar... Pazartesi bana anahtarlığı verdi, ben de çantama koydum ve geri vermeyi unuttum." Çantasını karıştırıyor, bir anahtar çıkarıyor. "Bunu alın. Ben istemiyorum."',ex:'w',flag:'anahtar'},
   {id:'a4',q:'Belle Rook nasıl bir kadındı?',a:'"Güzel, neşeli. Ama korkardı. Doktor kapıları dinlerdi, mektuplarını açardı. İki kere karakola gitti. İkisinde de geri döndü."',ex:'s',c:'kiskanclik'}
 ],cf:{
   hikaye:{a:'"Edinburgh\'a mı? Hanımefendi hiçbir yere bavulsuz gitmezdi. Bavulları dolapta duruyordu, ben gördüm."',ex:'w'},
   seftali:{a:'"Şeftali mi? O hafta evde şeftali konservesi yoktu efendim. Mutfağı ben yaparım."',ex:'w'},
   halilar:{a:'Ağlamaya başlıyor. "Biliyordum. Biliyordum ama bilmek istemedim."',ex:'s'}
 }},
 holt:{intro:'Pansiyonun salonunda örgüsünü bırakıyor. "Rook\'lar mı? Bu yaz buradaydılar. Ne tatlı çocuklardı. Bir şey mi oldu?"',ex:'n',q:[
   {id:'o1',q:'Yazın nasıl geçti?',a:'"Hanımefendi mutluydu burada. Doktor iki kez geldi, ikisinde de kavga ettiler. Bir keresinde bir çay fincanını duvara fırlattı."',ex:'s'},
   {id:'o2',q:'Belle size bir şey anlattı mı?',a:'"Bir gece ağladı. \'Bir gün beni öldürecek\' dedi. Ben güldüm, \'Saçmalama kızım\' dedim. Tanrım."',ex:'s'}
 ],cf:{
   tulum:{a:'Mrs. Holt tulumu eline alınca rengi atıyor. "Bunu ben verdim. Küçük kıza. Yakası sökülüyordu, ben düğümledim. Kendi elimle." Sesi çatlıyor.',ex:'s',c:'tulumkimlik'},
   hikaye:{a:'"Edwards mı? O çocuk mu? Hanımefendi onu bir kere yemekte gördü, kız kardeşinin yanında. Bir kere."',ex:'a'}
 }},
 edwards:{intro:'Masasından kalkıyor, kapıyı kapatıyor. "Doktor bütün kasabaya benim hakkımda yalan söylüyor. Ben evli bir kadınla hiçbir şey yaşamadım."',ex:'a',q:[
   {id:'e1',q:'Belle Rook\'u tanıyor muydunuz?',a:'"Tanıyordum. Bir kez Edinburgh\'a gittik, evet. Ama ablam ve eniştem de yanımızdaydı. Bir otelde, ayrı odalarda kaldık. Doktor bunu öğrendi ve kasabayı ayağa kaldırdı."',ex:'w'},
   {id:'e2',q:'14 Eylül gecesi neredeydiniz?',a:'"Belediyenin dansını ben düzenledim. Gece yarısına kadar oradaydım. Sonra annemin evine gittim. Yirmi kişi sorun, söylesinler."',ex:'n',c:'dans'},
   {id:'e3',q:'Belle sizinle kaçmayı düşündü mü?',a:'"Hayır! Belle çocuklarını asla bırakmazdı. Doktordan korkuyordu, evet. Ama çocuklarını asla."',ex:'a'}
 ],cf:{
   hikaye:{a:'"Kaçtı mı? Benimle mi? Ben buradayım, dedektifler. Her gün bu masada."',ex:'a'}
 }},
 rogers:{intro:'Kapıda, önlüğü bağlı, gözleri şiş. "Molly\'mi buldunuz mu? Doktor bize Blackpool\'a gitti dedi. Molly bize söylemeden hiçbir yere gitmez."',ex:'s',q:[
   {id:'g1',q:'Molly\'den en son ne zaman haber aldınız?',a:'"Her hafta kartpostal yazardı. Son kartı 12 Eylül\'de geldi. Sonra hiçbir şey. Molly yazmayı asla unutmaz."',ex:'s'},
   {id:'g2',q:'Molly hamile miydi?',a:'"Hamile mi?! Kim söyledi bunu? Doktor mu? Ayın başında aile doktorumuza gitti, hiçbir şeyi yoktu. Bu bir yalan, efendim, kızımı lekelemek için."',ex:'a',c:'hamile'},
   {id:'g3',q:'Molly Rook\'lar hakkında ne anlatırdı?',a:'"Hanımı çok severdi. Doktordan korkardı. \'Bir gece kapının arkasında bağırıyordu, ben hanımı odama aldım\' demişti."',ex:'s'}
 ],cf:{
   bluz:{a:'Bluzu görünce çömeliyor. Parmaklarıyla yamayı okşuyor. "Bunu ben diktim. Koltuk altı yırtılmıştı. Bu Molly\'nin bluzu." Başka bir şey söyleyemiyor.',ex:'s',c:'bluzkimlik'},
   hikaye:{a:'"Edinburgh mu? Kızım bana Blackpool demişti. Doktor bize Blackpool dedi, size Edinburgh mu dedi?"',ex:'a'}
 }},
 vance:{intro:'Masasında yığılı dosyalar. "İskoçya polisi bize kalıntıların Lancaster\'la ilgisi olabileceğini söylüyor. Ama elimde iki kayıp kadın ve kimliği belirsiz yetmiş parça var. Bana bağlantıyı gösterin."',ex:'n',q:[
   {id:'v1',q:'Rook buraya neden geliyor?',a:'"Her gün geliyor. \'Benim hakkımda dedikodu yapıyorlar, susturun\' diyor. Bir suçlu neden polise kendini bu kadar hatırlatır, bilmiyorum."',ex:'w'},
   {id:'v2',q:'Kalıntıları kim inceliyor?',need:'gazete',a:'"Edinburgh\'da Profesör Glaston. Kalıntıları üniversitenin bodrumuna götürdüler. İsterseniz size bir giriş yazısı veririm." Bir kâğıt imzalıyor.',ex:'n',flag:'edinburgh'},
   {id:'v3',q:'Belle daha önce şikâyette bulunmuş mu?',a:'"İki kez. Kocasının onu dövdüğünü, öldüreceğini söyledi. İkisinde de ertesi gün gelip şikâyetini geri çekti. Elimden bir şey gelmedi."',ex:'s'}
 ],cf:{
   ozelbaski:{a:'"Lancaster ve Morecambe. Yani paketleri saran adam bu kasabadan." Vance pencereden meydana bakıyor. "Ya da buradan geçmiş."',ex:'n'},
   halilar:{a:'"Halılar? Bunları bir laboratuvara göndermeliyiz. Ama kan, insan kanı olsa bile, kime ait olduğunu söylemez. Kimlik lazım, dedektifler. Kimlik."',ex:'n'},
   molly:{a:'"Molly Rogers. Tanrım. O zaman öbürü..." Cümleyi bitirmiyor.',ex:'s'}
 }},
 glaston:{intro:'Kordonun içinde, eldivenli elleriyle dere kıyısında eğilmiş. "Dedektifler. Bu işi yapan adam ne yaptığını biliyordu. Yüzler, parmak uçları, dişler, doğum izleri. Hepsi bilerek kesilmiş. Bir cerrah eli."',ex:'n',q:[
   {id:'y1',q:'Kaç kişi?',c:'kesif',a:'"İki. İki kadın. Ama parçalar o kadar karışık ki ilk gün bir erkek bile olabilir sandık."',ex:'n'},
   {id:'y2',q:'Ne kadar zamandır burada?',a:'"Bunu kesin söyleyemem. Ama larvalar söyleyebilir. Toplarsanız laboratuvarda bakarız."',ex:'n'},
   {id:'y3',q:'Katil bir hata yaptı mı?',a:'"Hepsi hata yapar. Bu adam her şeyi kesti ama sargıları düşünmedi. Gazeteler, giysiler. Ve aceleyle bir eli unutmuş olabilir. Kayalara iyi bakın."',ex:'n'}
 ],cf:{
   portre:{a:'"Stüdyo portresi. Tam karşıdan. Mükemmel. Kafatasının fotoğrafını aynı açıdan çekip üst üste koyabiliriz. Daha önce kimse denemedi."',ex:'n'}
 }}
},
ACCUSE:[
 {q:'Belle ve Molly\'yi kim öldürdü?',o:[['rook','Dr. Adrian Rook'],['edwards','Robert Edwards'],['hale','Mrs. Hale'],['yabanci','Yoldan geçen bir serseri']],ok:['rook'],
  no:{edwards:'Edwards o gece yirmi kişinin önünde dans ediyordu.',hale:'Mrs. Hale halıları yıkadı, kanı akıttı. Ama bir kadını cerrah gibi parçalayamaz.',yabanci:'Bir serseri neden yüzleri ve parmak uçlarını keser? Kimlik saklamak, tanınan birinin işi.'}},
 {q:'Neden yaptı?',o:[['kiskanclik','Hastalıklı kıskançlıktan'],['para','Para için'],['hamile','Molly\'nin hamileliği yüzünden'],['kacis','Belle\'in kaçmasını önlemek için']],ok:['kiskanclik'],
  no:{para:'Rook ne sigorta yaptı ne miras aldı.',hamile:'Molly hamile değildi. Bu Rook\'un uydurduğu bir yalan.',kacis:'Belle kaçmıyordu. Rook bunu kasabaya kendisi yaydı.'}},
 {q:'Kalıntıların Belle olduğunu ne kanıtlıyor?',ev:1,o:[['belle','Kafatası ve portre'],['tulumkimlik','Tulumun sahibi'],['gazete','Sarılı gazete'],['yanik','Bahçedeki yanıklar']],ok:['belle'],
  no:{tulumkimlik:'Tulum paketin Rook\'ların evinden çıktığını gösteriyor. Kalıntının kim olduğunu değil.',gazete:'Gazete bir yeri gösteriyor, bir kişiyi değil.',yanik:'Yanıklar bir şey saklandığını gösteriyor, kimi değil.'}},
 {q:'Cinayetin evde işlendiğini ne gösteriyor?',ev:1,o:[['halilar','Kanlı halılar'],['merdiven','Sökülmüş halılar'],['seftali','Kesik el'],['iptal','İptal edilen randevular']],ok:['halilar','takim','kuvetleke'],
  no:{merdiven:'Halısız merdiven bir şüphe. Kan nerede?',seftali:'Kesik bir el kanı açıklamaya çalışan bir bahane, kanıt değil.',iptal:'Boş bir gün bir şey göstermez. Rook hasta olduğunu söyleyebilir.'}},
 {q:'Paketlerin Lancaster\'dan geldiğini ne gösteriyor?',ev:1,o:[['ozelbaski','Özel baskı'],['gazete','Sarılı gazete'],['tulumkimlik','Tulumun sahibi'],['olumtarihi','Ölüm tarihi']],ok:['ozelbaski','tulumkimlik'],
  no:{gazete:'Sunday Graphic bütün ülkede satılıyor.',olumtarihi:'Tarih zamanı gösteriyor, yeri değil.'}}
],
CINE:{
 intro:[
  {a:'square',t:'İskoçya, 29 Eylül. Moffat yakınlarında bir köprüden aşağı bakan genç bir kadın, derede bir kol görüyor.'},
  {a:'locked',t:'Gazeteye sarılı paketler. Yetmişten fazla parça. Yüzler kesilmiş, parmak uçları kesilmiş, dişler sökülmüş. Katil, kurbanların kim olduğunu dünyadan silmek istemiş.'},
  {a:'town',t:'Yüz altmış kilometre güneyde, İngiltere\'de Lancaster kasabası. İki kadın iki haftadır kayıp: doktorun karısı Belle Rook ve hizmetçileri Molly Rogers.'},
  {a:'house',t:'Dr. Adrian Rook kasabanın en sevilen doktoru. Fakirlerden para almaz. Karısının onu bırakıp gittiğini söylüyor.'},
  {a:'station',t:'Ama ortada ne isim var ne yüz. Sadece parçalar. Kimlik yoksa dava yok.'}
 ],
 ust:[{a:'lab',t:'Karanlık oda. Glaston iki cam negatifi ışığa tutuyor: bir kafatası, bir portre.'},{a:'locked',t:'Camları yavaşça üst üste kaydırıyor. Göz çukurları gözlere oturuyor. Elmacık kemikleri, çene, alnın kıvrımı.'},{a:'lab',t:'Belle Rook, cam üzerinde, kendi kafatasının içinden size bakıyor.'}],
 solved:[
  {a:'station',t:'Dr. Adrian Rook tutuklanıyor. Hücreye götürülürken bir gazeteciye bağırıyor: "Ben onu seviyordum!"'},
  {a:'reveal',t:'Mahkemede ilk kez bir kafatası fotoğrafı, bir böcek larvası ve bir kadının yamalı bluzu jüriye gösteriliyor. Jüri bir saatten kısa sürede karar veriyor.'},
  {a:'town',t:'Mrs. Rogers Molly\'nin son kartpostalını şöminenin üstünden alıp çantasına koyuyor. Kızını gömebilecek.'},
  {a:'locked',t:'Rook\'un ilaç dolabının arkasında bir zarf. Mühürde kanatlı bir yılan. "Temiz iş, doktor." Biri bu adamı tanıyordu. Biri hepsini tanıyor.'}
 ],
 fail:[{a:'station',t:'Kimlik tespit edilemedi. Savcı "kim olduğunu bilmediğimiz biri için kimseyi asamam" dedi.'},{a:'locked',t:'Dr. Rook muayenehanesini yeniden açtı. Hastaları geri döndü. Vakayı baştan açıp yeniden deneyebilirsiniz.'}]
},
REAL:`<div class="real"><h3>Gerçek vaka</h3><p>Bu vaka, 1935'te İngiltere'nin Lancaster kasabasında yaşanan <b>Buck Ruxton</b> vakasından uyarlandı. Doktor Buck Ruxton, 14-15 Eylül 1935 gecesi ortak hayat arkadaşı Isabella Ruxton'ı ve onu gören hizmetçileri Mary Rogerson'ı öldürdü, cesetleri parçalayıp kimliklerini gizlemek için yüzlerini ve parmak uçlarını kesti ve İskoçya'da Moffat yakınlarındaki bir dereye attı.</p><p>Kalıntıları saran Sunday Graphic gazetesinin yalnızca Lancaster bölgesinde satılan özel baskısı, Mary'nin üvey annesinin tanıdığı yamalı bluz ve çocuk tulumu soruşturmayı Ruxton'a götürdü. Edinburgh'dan Profesör John Glaister ve James Couper Brash, kafatasının fotoğrafını Isabella'nın portresiyle çakıştırdı (bu yöntemin ilk büyük kullanımı). Böcek larvaları ölüm tarihini, bir elde kalan parmak izleri Mary'nin kimliğini doğruladı. Ruxton Mayıs 1936'da idam edildi.</p><p class="mut small">Oyunda kişilerin adları değiştirildi, olaylar kısaltıldı. Kanatlı yılan ve mühürlü kartlar oyunun kurgusudur.</p></div>`
};
