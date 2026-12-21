// Vaka 7: Zehirli Mektuplar (Thomas Neill Cream, "Lambeth zehircisi" vakasından uyarlama, Londra 1891-92)
window.CASEDATA=window.CASEDATA||{};
CASEDATA.cream={
id:'cream',
chief:'Müfettiş Tolley',
chiefNo:'"Mektuplar, söylentiler, bir sürü isim. Bana bir zehir ve onu veren eli gösterin."',
solvedTxt:'Dr. Thomas Crane, Matilda Glover\'ı ve diğer kadınları striknin ile zehirlemekten mahkum edildi.',
ready:'zehir',minClues:12,endClue:'yilan7',
hubPos:{stamford:[30,50],clover:[44,62],lodging:[56,40],pharmacy:[70,24],musichall:[24,30],surgery:[82,40],police:[40,24],pub:[60,70],lab:[84,60]},
lab:{t:'İçişleri bakanlığı laboratuvarı',art:'lab',d:'Westminster\'da, bakanlığın analiz laboratuvarı. Dr. Stevenson camların arkasında. Hangi incelemeyi isteyeceğinizi söyleyin.',tests:[
 {id:'mezar',l:'Matilda\'nın mezardan çıkarılan cesedini incele',need:['olumbelgesi'],ok:'Mezar izni ve belge elinizde',no:'Ölüm belgesi ve mezarı açma izni gerekiyor',who:'Mezardan çıkarma',min:180,res:'Altı ay toprakta kalmış ama striknin bozulmaz. Stevenson midede ve karaciğerde öldürücü dozun üç katını buluyor. "Bu kadın alkolden ölmedi. Saatlerce kasılarak öldü."',c:'zehir',cine:'mezar'},
 {id:'yazi',l:'Şantaj mektubunun yazısını karşılaştır',need:['santaj','recete'],ok:'İki yazı örneği elinizde',no:'Karşılaştırılacak iki yazı gerekiyor',who:'El yazısı',res:'Şantaj mektubu ve Crane\'in reçetesi yan yana. Yazı değiştirilmeye çalışılmış ama "d" harfinin geriye kıvrılan kuyruğu, "M" harfinin üç tepesi aynı. Aynı el.',c:'aynielyazisi'},
 {id:'kapsul',l:'Kapsülleri karşılaştır',need:['kapsul','odakapsul'],ok:'İki kapsül örneği elinizde',no:'Karşılaştırılacak kapsül yok',who:'Kapsüller',min:90,res:'Stamford Sokağı\'ndaki kızın yanında bulunan boş kapsülle Crane\'in odasındaki kutudaki kapsüller aynı Amerikan yapımı jelatin kapsül. Londra\'da bunları satan tek bir eczane var. İçlerindeki toz: striknin.',c:'kapsulesles'}
]},
P:{
 crane:{id:'crane',name:'Dr. Thomas Crane',role:'Kanadalı doktor, 41',skin:'#dcb090',hair:'#2a1a10',cloth:'#1a1a1e',mous:1,glasses:1,hat:'#121212',bg:'#1a1a22',collar:'#efe9e0',eye:'#2a2a1a'},
 lou:{id:'lou',name:'Lou Harper',role:'Müzikhol şarkıcısı, 22',skin:'#f0d0b8',hair:'#c8a060',cloth:'#6a2a3a',female:1,hat:'#4a1a2a',bg:'#3a1a2a',collar:'#e8e0d8'},
 phelps:{id:'phelps',name:'Mrs. Phelps',role:'Matilda\'nın ev sahibesi',skin:'#e0b898',hair:'#6a5a4a',cloth:'#3a3030',female:1,shawl:'#4a3a3a',bg:'#2a2020',collar:'#e8e0d8'},
 comber:{id:'comber',name:'Polis memuru Comber',role:'Lambeth devriyesi',skin:'#d8b090',hair:'#4a3a2a',cloth:'#1a1e2a',mous:1,hat:'#1a1e2a',bg:'#1a2230',collar:'#e8e0d2'},
 haines:{id:'haines',name:'John Haines',role:'Amerikalı, eski dedektif',skin:'#d8b494',hair:'#8a7a6a',cloth:'#3a3428',mous:1,wrinkle:1,bg:'#2a2a22',collar:'#e8e0d2'},
 price:{id:'price',name:'Mr. Price',role:'Eczacı, Parliament Sokağı',skin:'#e0bc9c',hair:'#c8c0b8',cloth:'#2a2a2a',glasses:1,bg:'#22222a',collar:'#efe9e0'},
 broadwood:{id:'broadwood',name:'Dr. Broadwood',role:'Ünlü hekim, Harley Sokağı',skin:'#e4c0a0',hair:'#b8b0a8',cloth:'#1a1a22',mous:1,bg:'#1a1a22',collar:'#efe9e0'},
 tolley:{id:'tolley',name:'Müfettiş Tolley',role:'Scotland Yard',skin:'#d4a684',hair:'#3a2a1c',cloth:'#1e222a',mous:1,bg:'#1a2230',collar:'#e8e0d2'}
},
CL:{
 stamford:{t:'Stamford Sokağı',x:'12 Nisan 1892 gecesi, Stamford Sokağı 118\'de iki genç kadın, Alice March ve Emma Shrill, korkunç kasılmalarla öldü. Ölmeden önce Emma "Fred adında bir beyefendi bize uzun ince haplar verdi" dedi.'},
 kapsul:{t:'Boş kapsül',x:'Emma\'nın odasında yerde, ezilmiş, boş bir jelatin kapsül. İngiltere\'de pek kullanılmayan, Amerikan yapımı bir tür.'},
 silindir:{t:'Silindir şapkalı adam',x:'Polis memuru Comber, o gece Stamford Sokağı 118\'den çıkan silindir şapkalı, gözlüklü, bıyıklı bir adam gördü. Adam hızla Westminster Köprüsü\'ne yürüdü.'},
 olumbelgesi:{t:'Matilda\'nın ölüm belgesi',x:'Matilda Glover, Ekim 1891\'de Lambeth Yolu\'ndaki odasında kasılarak öldü. Ölüm belgesi: "alkol zehirlenmesi, delirium tremens." Kimse otopsi istemedi.'},
 fred:{t:'"Fred"in mektubu',x:'Matilda\'nın eşyaları arasında bir mektup: "Bu akşam yedi buçukta Canterbury\'nin önünde bekle. Bu mektubu yanında getir. Fred." Matilda mektubu getirmemiş.'},
 phelpsifade:{t:'Ev sahibesinin anlattığı',x:'Mrs. Phelps: Matilda o gece uzun boylu, şapkalı, gözlüklü bir beyefendiyle eve geldi. Gece "O adam bana hap verdi" diye bağırarak kasıldı ve sabaha karşı öldü.'},
 santaj:{t:'Şantaj mektubu',x:'Dr. Broadwood\'a gelen mektup, imza "M. Malone": "Matilda Glover\'ı siz zehirlediniz. Kanıtım var. 2.500 sterlin vermezseniz polise giderim." Herkes Matilda\'nın alkolden öldüğünü sanırken.'},
 iftira:{t:'Diğer suçlamalar',x:'Benzer mektuplar başka saygın kişilere de gitmiş: bir lord, bir kitapçının oğlu, bir hekim. Hepsi "zehirleyici" diye suçlanıyor. Hiçbirinin Lambeth\'le ilgisi yok.'},
 lou:{t:'Lou\'nun hikâyesi',x:'Lou Harper: Ekim\'de rıhtımda bir doktor ona "sivilcelerin için" diye iki hap verdi, yutmasını izledi. Lou hapları avucunda sakladı, adam gidince Thames\'e attı. Adam bir daha buluşmaya gelmedi.'},
 yasiyor:{t:'Lou yaşıyor',x:'Crane\'in yazdığı mektuplardan birinde "Lou Harper da öldü" diyor. Ama Lou yaşıyor. Lou\'nun öldüğünü düşünebilecek tek kişi ona hapı veren adam.'},
 tur:{t:'Crane\'in turu',x:'John Haines: Crane bir akşam ona Lambeth\'i gezdirdi ve tek tek evleri gösterdi: Matilda Glover\'ın, Stamford Sokağı\'ndaki kızların, Lou Harper\'ın evi. "Burada biri zehirlendi." Polis Matilda\'yı daha cinayet saymıyordu bile.'},
 striknin:{t:'Eczane kaydı',x:'Mr. Price\'ın zehir defteri: "Dr. T. Crane", nux vomica ve striknin, ayrıca bir kutu boş jelatin kapsül. Ekim 1891 ve Nisan 1892. İmza onun.'},
 recete:{t:'Crane\'in reçetesi',x:'Crane\'in eczaneye bıraktığı el yazısı reçete. Eğik, düzgün bir yazı.'},
 odakapsul:{t:'Odadaki kapsüller',x:'Crane\'in odasında, bir dolabın içinde: yedi şişe striknin ve yarısı boş bir kutu Amerikan jelatin kapsülü.'},
 defter:{t:'Crane\'in defteri',x:'Crane\'in not defterinde baş harfler ve tarihler: "M.G. 20/10", "L.H. 26/10", "A.M. E.S. 12/4". Kurbanların baş harfleri, ölüm tarihleri.'},
 gecmis:{t:'Crane\'in geçmişi',x:'Müfettiş Tolley\'in Amerika\'dan aldığı telgraf: Crane 1881\'de Chicago\'da bir adamı strikninle zehirlemekten ömür boyu hapse mahkum edilmiş, 1891\'de erken salıverilmiş.'},
 zehir:{t:'Matilda\'daki striknin',x:'Mezardan çıkarılan Matilda Glover\'ın cesedinde öldürücü dozun üç katı striknin. Matilda alkolden değil, zehirden öldü.'},
 aynielyazisi:{t:'Aynı el',x:'Şantaj mektubundaki yazı ile Crane\'in reçetesindeki yazı aynı elden çıkmış.'},
 kapsulesles:{t:'Aynı kapsüller',x:'Stamford Sokağı\'ndaki boş kapsül ile Crane\'in odasındaki kapsüller aynı Amerikan jelatin kapsülü. İçlerinde striknin.'},
 yilan7:{t:'Yedinci mühür',x:'Crane\'in defterinin arka kapağına yapıştırılmış bir kart. Mühürde kanatlı bir yılan. Altında tek satır: "Yedi oldu. Sıra sende, dedektif." Kart sana yazılmış.'}
},
PLACES:{
 stamford:{crime:1,t:'Stamford Sokağı 118',d:'Lambeth\'te, dar bir sokakta pansiyon. Alice ve Emma\'nın odası polis tarafından kapatılmış. Kapıda polis memuru Comber bekliyor.',art:'house',hs:[
   {id:'t0',x:40,y:50,l:'İki yatak',c:'stamford',txt:'Yan yana iki dar yatak. Çarşaflar kasılırken yırtılmış. Komodinin üstünde iki boş bardak.'},
   {id:'t1',x:60,y:62,l:'Yerdeki parlak şey',c:'kapsul',hidden:1,txt:'Yatağın altında, halının kenarında ezilmiş, boş bir jelatin kapsül. Bunu kimse fark etmemiş.'}
 ],talk:['comber']},
 clover:{crime:1,t:'Lambeth Yolu 27',d:'Matilda Glover\'ın oturduğu ev. Mrs. Phelps\'in pansiyonu. Matilda\'nın eşyaları hâlâ bir sandıkta.',art:'house',hs:[
   {id:'c0',x:40,y:50,l:'Şöminenin üstündeki belge',c:'olumbelgesi',txt:'Çerçevesiz, sararmış bir kâğıt: ölüm belgesi. "Alkol zehirlenmesi, delirium tremens." Belgeyi imzalayan doktor Matilda\'yı hiç görmemiş.'},
   {id:'c1',x:62,y:60,l:'Matilda\'nın sandığı',c:'fred',hidden:1,txt:'Sandığın dibinde katlanmış bir mektup. "Bu akşam yedi buçukta Canterbury\'nin önünde bekle. Bu mektubu yanında getir. Fred." Matilda getirmemiş. O yüzden hâlâ burada.'}
 ],talk:['phelps']},
 musichall:{t:'Canterbury Müzikholü',d:'Westminster Köprüsü yolunda, ışıklı, gürültülü bir müzikhol. Lou Harper sahne arkasında.',art:'square',hs:[
   {id:'m0',x:50,y:40,l:'Kapıdaki afiş',open:[18,24],txt:'"Bu gece: Miss Lou Harper, Lambeth\'in bülbülü!" Gösteri saat yedide başlıyor.'}
 ],talk:['lou']},
 lodging:{t:'Lambeth Palace Yolu 103',d:'Crane\'in kaldığı pansiyon. Odası ikinci katta. Crane genellikle akşamları dışarıda.',art:'house',hs:[
   {id:'l0',x:40,y:50,l:'Dolabın içi',c:'odakapsul',lock:'arama',lockTxt:'Ev sahibesi izin vermiyor: "Doktor beyin odasına arama izniyle girilir."',txt:'Dolabın arkasında küçük bir kutu. İçinde yedi şişe "striknin" etiketli şişe ve yarısı boş bir kutu jelatin kapsül.'},
   {id:'l1',x:62,y:56,l:'Masadaki not defteri',c:'defter',lock:'arama',lockTxt:'Masa kilitli.',hidden:1,txt:'Küçük, deri kaplı bir defter. Sayfalarda baş harfler ve tarihler. Dikkatli, düzgün bir yazı.'}
 ],talk:['crane']},
 pharmacy:{t:'Price eczanesi, Parliament Sokağı',d:'Köprünün öbür yakasında, cilalı ahşap raflı bir eczane.',art:'station',hs:[
   {id:'e0',x:40,y:55,l:'Zehir defteri',c:'striknin',open:[8,20],need:'kapsul',txt:'Mr. Price defteri isteksizce açıyor. Zehir satışları imzayla yapılır. Ekim 1891, Nisan 1892: "Dr. T. Crane". Striknin. Bir de kutu kutu jelatin kapsül.'},
   {id:'e1',x:62,y:50,l:'Reçete dosyası',c:'recete',hidden:1,need:'striknin',txt:'Dosyanın içinde Crane\'in kendi eliyle yazdığı bir reçete. Eğik, düzgün bir yazı. "d" harflerinin kuyruğu geriye kıvrılıyor.'}
 ],talk:['price']},
 surgery:{t:'Dr. Broadwood\'un muayenehanesi',d:'Harley Sokağı\'nda, mermer basamaklı bir muayenehane. Dr. Broadwood sinirli.',art:'station',hs:[],talk:['broadwood']},
 pub:{t:'Westminster Köprüsü yolundaki meyhane',d:'Islak talaşlı zemin, gaz lambaları. John Haines köşedeki masada.',art:'square',hs:[],talk:['haines']},
 police:{t:'Lambeth karakolu',d:'Müfettiş Tolley\'in odası. Masada üç ayrı dosya: Stamford Sokağı, Matilda Glover, şantaj mektupları. Henüz kimse onları birleştirmedi.',art:'station',hs:[
   {id:'p0',x:50,y:55,l:'Amerika\'dan gelen telgraf',c:'gecmis',need:'tur',txt:'Tolley\'in Chicago polisinden istediği bilgi. Telgrafı okurken eliniz soğuyor.'}
 ],talk:['tolley']},
 lab:{t:'İçişleri bakanlığı laboratuvarı',d:'Westminster.',art:'lab',need:'mezarizni',lab:1}
},
TALK:{
 crane:{intro:'Kapıyı kendisi açıyor. Silindir şapkası askıda, gözlükleri burnunun ucunda. Gülümsüyor ama gözleri gülmüyor. "Dedektifler! Lambeth zehircisini mi arıyorsunuz? Ben de onu arıyorum. Çok şey biliyorum, size yardım edebilirim."',ex:'n',q:[
   {id:'x1',q:'Zehirlenen kızlar hakkında ne biliyorsunuz?',a:'"Matilda Glover\'ı da zehirlediler, biliyor muydunuz? Ve Lou Harper\'ı. Zavallı Lou da öldü. Hepsini bir lord yaptı, ya da Harley Sokağı\'ndan bir hekim. Bu adamlar dokunulmazdır."',ex:'n',lie:1,c:'iftira'},
   {id:'x2',q:'Matilda\'nın zehirlendiğini nereden biliyorsunuz?',a:'Bir an duraksıyor. "Herkes konuşuyor. Ben bir doktorum, belirtileri duyunca anlarım."',ex:'w',lie:1},
   {id:'x3',q:'Fred adında birini tanıyor musunuz?',need:'fred',a:'"Fred mi? Londra\'da binlerce Fred var." Gülüyor, gözlüklerini siliyor.',ex:'n',lie:1},
   {id:'x4',q:'Neden Londra\'ya geldiniz?',a:'"Amerika\'da işler kötüydü. Burada bir ilaç şirketinin temsilcisiyim. Bir de evleneceğim, nişanlım var."',ex:'n'},
   {id:'x5',q:'Striknin satın aldınız mı?',need:'striknin',a:'"Ben doktorum! Striknin bir ilaçtır. Az dozda sinirlere iyi gelir. Her doktor alır."',ex:'a'}
 ],cf:{
   lou:{a:'Crane\'in yüzündeki renk çekiliyor. "Lou... yaşıyor mu?" Hemen toparlanıyor. "Ne güzel. Ne güzel haber."',ex:'w'},
   yasiyor:{a:'"Mektup mu? Ben mektup yazmam. Biri adımı kullanıyor." Elleri titriyor.',ex:'a'},
   santaj:{a:'"Malone mu? Tanımıyorum. Ama Broadwood\'dan şüphelenmekte haklısınız. O adamın gözlerine baktınız mı?"',ex:'n'},
   aynielyazisi:{a:'Gülümsemesi kayboluyor. "El yazısı bir bilim değildir, dedektif. Mahkemede gülerler."',ex:'a'},
   gecmis:{a:'"Chicago mu? Bir yanlış anlamaydı. Ben masumdum, salıverildim." Pencereye bakıyor.',ex:'a'},
   zehir:{a:'Uzun bir sessizlik. Sonra sakin, neredeyse memnun bir sesle: "Demek sonunda anladınız."',ex:'n'},
   defter:{a:'"Hastalarımın baş harfleri. Doktorlar not tutar."',ex:'w'}
 }},
 lou:{intro:'Sahne arkasında, aynanın önünde, tüylü bir şapkayı düzeltiyor. "Dedektif mi? Ben kimseyi soymadım, şekerim. Neden geldiniz?"',ex:'n',q:[
   {id:'u1',q:'Ekim\'de bir doktorla tanıştınız mı?',a:'Gülümsemesi donuyor. "Bir doktor... Evet. Rıhtımda. Gözlüklü, şapkalı. \'Sivilcelerin için ilaç\' dedi, iki hap verdi, yutmamı izledi. Ben yutmuş gibi yaptım. Haplar avucumdaydı. Adam gidince Thames\'e attım."',ex:'w',c:'lou'},
   {id:'u2',q:'Neden yutmadınız?',a:'"Bir adam bir kıza bedava ilaç veriyorsa bir şey vardır. Lambeth\'te büyüdüm ben, şekerim."',ex:'n'},
   {id:'u3',q:'Adamı tekrar görseniz tanır mısınız?',a:'"Tanırım. O gözleri unutmam. Şaşı gibi, ama değil. Bakıyor ama görmüyor."',ex:'s'}
 ],cf:{
   iftira:{a:'"Öldüm mü? Ben mi?" Kahkaha atıyor, sonra birden susuyor. "Kim yazdı bunu? Ben öldüm diye kim düşünür ki?"',ex:'a',c:'yasiyor'},
   silindir:{a:'"Silindir şapka, gözlük, bıyık. Evet. O."',ex:'w'}
 }},
 phelps:{intro:'Önlüğünü düzeltiyor, merdivenin başında. "Matilda mı? Zavallı kız. İçkiden öldü, öyle dediler. Ben de öyle sandım."',ex:'w',q:[
   {id:'h1',q:'Matilda o gece kiminle geldi?',a:'"Uzun boylu bir beyefendi. Silindir şapkalı, gözlüklü. Yüzünü pek görmedim. Matilda ona \'Fred\' diyordu."',ex:'n',c:'phelpsifade'},
   {id:'h2',q:'Matilda nasıl öldü?',a:'"Gece yarısı çığlıklarla uyandım. Yatağında kıvranıyordu, sırtı yay gibi gerilmişti. \'O adam bana hap verdi\' dedi. Sabaha karşı öldü. Doktor geldi, \'içki\' dedi, gitti."',ex:'s'},
   {id:'h3',q:'Matilda içki içer miydi?',a:'"Biraz. Herkes kadar. Ama o gece içmemişti, ben biliyorum. Ağzı içki kokmuyordu."',ex:'a'}
 ],cf:{
   santaj:{a:'"Zehirlendi mi? Biliyordum! Ama kimse beni dinlemedi. Kim bilebilir ki bunu, ben bile emin değildim?"',ex:'a'}
 }},
 comber:{intro:'Stamford Sokağı\'ndaki kapının önünde, yağmurluğu ıslak. "Dedektifler. O gece buradaydım. Devriyedeydim. Bir adam gördüm."',ex:'n',q:[
   {id:'c1',q:'Kimi gördünüz?',a:'"Gece ikiye doğru bu kapıdan çıkan bir beyefendi. Silindir şapka, gözlük, kalın bıyık. Hızlı yürüdü, köprüye doğru. Kızlar kapıdan el salladı. Bir saat sonra çığlıklar başladı."',ex:'n',c:'silindir'},
   {id:'c2',q:'Kızlar ölmeden önce bir şey söyledi mi?',a:'"Emma, \'Fred bize uzun ince haplar verdi\' dedi. Fred. Başka bir şey söyleyemedi."',ex:'s'}
 ],cf:{
   tur:{a:'"Bir adam mı size kızların evini göstermiş? Biz bile o zaman bilmiyorduk ki."',ex:'a'}
 }},
 haines:{intro:'Meyhanenin köşesinde, biranın başında. "New York polisinde yirmi yıl çalıştım. Burada emekliyim. Ve bir adamdan şüpheleniyorum. Size anlatmam gerekiyordu."',ex:'w',q:[
   {id:'j1',q:'Kimden şüpheleniyorsunuz?',a:'"Doktor Thomas Crane. Burada, Lambeth Palace Yolu\'nda kalıyor. Bir akşam bana \'Size Lambeth\'i gezdireyim\' dedi. Gezdirdiği yerler... zehirlenen kızların evleriydi. Tek tek. Matilda Glover\'ınki de. O zaman kimse Matilda\'nın öldürüldüğünü bilmiyordu."',ex:'w',c:'tur'},
   {id:'j2',q:'Crane nasıl biri?',a:'"Hep ölümden konuşuyor. Kızlardan. Ama bir ağlayan adam gibi değil. Bir... meraklı gibi. Bir de hep cebinde hap taşıyor."',ex:'w'}
 ],cf:{
   silindir:{a:'"Silindir şapka, gözlük. Evet, Crane öyle giyinir. Hep."',ex:'n'}
 }},
 price:{intro:'Tezgâhın arkasında, gözlüklerinin üstünden bakıyor. "Eczanemde her satış kayıtlıdır, dedektifler. Zehirler imzayla verilir."',ex:'n',q:[
   {id:'r1',q:'Jelatin kapsül satıyor musunuz?',a:'"Amerikan kapsülleri mi? Londra\'da onları sadece biz getirtiyoruz. Pek kimse istemez. Bir Amerikalı doktor hariç."',ex:'n'},
   {id:'r2',q:'Crane nasıl bir müşteri?',need:'striknin',a:'"Kibar. Çok kibar. Her seferinde striknin aldı. Bir keresinde \'Ne kadar az dozla bir insan ölür?\' diye sordu. Ben güldüm, şaka sandım."',ex:'w'}
 ],cf:{}},
 broadwood:{intro:'Masasının arkasında, kızarmış bir yüzle bir mektubu sallıyor. "Bu bir rezalet! Bir şantajcı beni bir fahişeyi zehirlemekle suçluyor! Ben kraliyet hekimiyim!"',ex:'a',q:[
   {id:'b1',q:'Mektubu görebilir miyiz?',a:'Mektubu masaya fırlatıyor. "İşte. \'M. Malone\'. Matilda Glover diye bir kadını benim zehirlediğimi yazıyor. Bu kadını tanımam bile!"',ex:'a',c:'santaj'},
   {id:'b2',q:'Matilda Glover\'ı tanıyor musunuz?',a:'"Hayır! Ve kimse de onun zehirlendiğini bilmiyordu. Kendim baktım, ölüm belgesinde alkol yazıyor. Bu adam bunu nereden biliyor?"',ex:'w'}
 ],cf:{
   iftira:{a:'"Başkalarına da mı yazmış? Bir lorda? Tanrım. Bu adam deli."',ex:'a'}
 }},
 tolley:{intro:'Masasında üç dosya. "Stamford Sokağı\'nda iki ölü kız. Bir hekime şantaj mektubu. Bir de \'içkiden ölmüş\' bir kız. Herkes bunların ayrı olduğunu düşünüyor. Siz?"',ex:'n',q:[
   {id:'v1',q:'Matilda\'nın mezarını açabilir miyiz?',need:'santaj',a:'"Şantajcı onun zehirlendiğini biliyorsa, belki doğrudur." Bir kâğıt imzalıyor. "İçişleri bakanlığı izin verdi. Dr. Stevenson laboratuvarda sizi bekleyecek."',ex:'n',flag:'mezarizni'},
   {id:'v2',q:'Crane\'in odasını arayabilir miyiz?',need:'striknin',a:'"Zehir satın almış bir doktor, kızların evlerini gezdiren bir adam. Yeter." Arama iznini imzalıyor.',ex:'n',flag:'arama'},
   {id:'v3',q:'Neden mektuplar yazıyor?',a:'"Para mı istiyor? Hiç para almaya gelmedi. Belki... belki sadece fark edilmek istiyor. Ne yaptığını birinin bilmesini."',ex:'w'}
 ],cf:{
   tur:{a:'"Crane mi? Bir hafta önce buraya gelip polisin \'beceriksiz\' olduğunu söyledi. Zehirciyi kendisinin yakalayabileceğini söyledi." Tolley dosyalara bakıyor. "Tanrım."',ex:'w'},
   aynielyazisi:{a:'"Aynı el. Kızları zehirleyen adam, başkalarını suçlayan mektupları da yazmış."',ex:'n'}
 }}
},
ACCUSE:[
 {q:'Kadınları kim zehirledi?',o:[['crane','Dr. Thomas Crane'],['broadwood','Dr. Broadwood'],['haines','John Haines'],['lord','Mektuplardaki lord']],ok:['crane'],
  no:{broadwood:'Broadwood şantaj mektubunu polise kendisi getirdi. Matilda\'yı tanımıyordu.',haines:'Haines şüphelerini polise anlatan kişi.',lord:'Lord bir iftiranın kurbanı. Lambeth\'le hiçbir ilgisi yok.'}},
 {q:'Neden yaptı?',o:[['zevk','Öldürmekten ve fark edilmekten zevk aldığı için'],['para','Şantaj parası için'],['intikam','Kadınlardan intikam almak için'],['kaza','Bir ilaç hatası']],ok:['zevk'],
  no:{para:'Hiçbir şantaj parasını almaya gitmedi.',intikam:'Kurbanlarını tanımıyordu bile. Rastgele seçti.',kaza:'Ölümcül dozun üç katı bir hata değildir.'}},
 {q:'Matilda\'nın zehirlendiğini ne kanıtlıyor?',ev:1,o:[['zehir','Matilda\'daki striknin'],['phelpsifade','Ev sahibesinin anlattığı'],['santaj','Şantaj mektubu'],['olumbelgesi','Ölüm belgesi']],ok:['zehir'],
  no:{phelpsifade:'Mrs. Phelps\'in anlattıkları bir şüphe. Kanıt değil.',santaj:'Mektup bir iddia. Kanıt değil.',olumbelgesi:'Belge tam tersini söylüyor: alkol.'}},
 {q:'Mektupları Crane\'in yazdığını ne gösteriyor?',ev:1,o:[['aynielyazisi','Aynı el'],['yasiyor','Lou yaşıyor'],['iftira','Diğer suçlamalar'],['defter','Crane\'in defteri']],ok:['aynielyazisi','yasiyor'],
  no:{iftira:'Suçlamaların sayısı, kimin yazdığını göstermez.',defter:'Defter baş harfleri gösteriyor. Mektupları değil.'}},
 {q:'Crane\'in kurbanlara hap verdiğini ne gösteriyor?',ev:1,o:[['kapsulesles','Aynı kapsüller'],['lou','Lou\'nun hikâyesi'],['silindir','Silindir şapkalı adam'],['tur','Crane\'in turu']],ok:['kapsulesles','lou'],
  no:{silindir:'Londra\'da binlerce silindir şapkalı adam var.',tur:'Tur, onun çok şey bildiğini gösteriyor. Hap verdiğini değil.'}}
],
CINE:{
 intro:[
  {a:'town',t:'Londra, Nisan. Thames\'in güney yakası, Lambeth. Gaz lambaları, sis, müzikhollerden taşan şarkılar.'},
  {a:'house',t:'Stamford Sokağı\'nda iki genç kadın gece yarısı kasılmalarla can veriyor. Ölmeden önce bir isim söylüyorlar: "Fred."'},
  {a:'locked',t:'Aynı günlerde Londra\'nın saygın adamlarına mektuplar gelmeye başlıyor. Bir lord, bir hekim, bir kitapçı. Hepsi "zehirci" diye suçlanıyor ve para isteniyor.'},
  {a:'station',t:'Kimse para istemeye gelmiyor. Mektuplar sadece... anlatıyor. Sanki yazan, birinin bilmesini istiyor.'},
  {a:'locked',t:'Mektuplardan birinde altı ay önce "içkiden" ölmüş bir kızın adı geçiyor: Matilda Glover. O zaman kimsenin aklına zehir gelmemişti.'}
 ],
 mezar:[{a:'locked',t:'Tooting mezarlığı, şafak. Kürekler ıslak toprağa giriyor. Kimse konuşmuyor.'},{a:'lab',t:'Laboratuvarda Stevenson bir şişeyi ışığa tutuyor. Sıvının dibinde beyaz kristaller birikiyor.'},{a:'lab',t:'"Striknin. Bir atı öldürecek kadar."'}],
 solved:[
  {a:'station',t:'Dr. Thomas Crane tutuklanırken gülümsüyor. "Benim gibi birini yakalamak için çok uğraştınız."'},
  {a:'reveal',t:'Mahkemede Lou Harper tanık kürsüsüne çıkıyor. Crane onu görünce ilk kez yüzü bembeyaz oluyor. Lou ona bakıyor: "Ben yutmadım, doktor."'},
  {a:'town',t:'Jüri on dakikada karar veriyor. Lambeth\'in kızları o gece müzikhollerde şarkı söylemiyor.'},
  {a:'locked',t:'Crane\'in defterinin arka kapağında bir kart. Kanatlı yılan. "Yedi oldu. Sıra sende, dedektif." Bu kart sana yazılmış. Yılan artık seni tanıyor.'}
 ],
 fail:[{a:'station',t:'Crane serbest bırakıldı. Mektuplar bir süre kesildi.'},{a:'locked',t:'Bir ay sonra Liverpool\'da bir kız rıhtımda "sivilceleri için" bir hap aldı. Vakayı baştan açıp yeniden deneyebilirsiniz.'}]
},
REAL:`<div class="real"><h3>Gerçek vaka</h3><p>Bu vaka, 1891-1892'de Londra'nın Lambeth semtinde yaşanan <b>Thomas Neill Cream</b> ("Lambeth zehircisi") vakasından uyarlandı. Kanadalı doktor Cream, daha önce Chicago'da bir adamı strikninle öldürmekten hapis yatmıştı. Londra'da Ellen Donworth'u, Matilda Clover'ı, Alice Marsh'ı ve Emma Shrivell'i striknin dolu kapsüllerle zehirledi. Louisa Harris ("Lou Harvey") hapları yutmuş gibi yapıp Thames'e attı ve hayatta kaldı.</p><p>Cream, ünlü kişilere onları cinayetlerle suçlayan şantaj mektupları yazdı. Matilda Clover'ın ölümünün cinayet olduğunu ilk o "biliyordu". Eski bir New York dedektifi olan John Haynes'i Lambeth'te kurbanların evlerini gezdirmesi ve mektuplarında hayatta olan Lou Harvey'yi ölü sayması onu ele verdi. Clover'ın mezarından çıkarılan cesedinde striknin bulundu. Cream Kasım 1892'de idam edildi.</p><p class="mut small">Oyunda kişilerin adları değiştirildi, olaylar kısaltıldı. Kanatlı yılan ve mühürlü kartlar oyunun kurgusudur.</p></div>`
};
