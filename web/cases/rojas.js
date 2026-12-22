// Vaka 1: Kapı Çerçevesindeki İz (Francisca Rojas vakasından uyarlama, 1892)
window.CASEDATA=window.CASEDATA||{};
CASEDATA.rojas={
id:'rojas',
chief:'Komiser Ruiz',
chiefNo:'"Bu kadar mı? Hikayeniz tutmuyor, müfettişler."',
solvedTxt:'Rosa Medina itiraf etti. Tomás Varela serbest.',
ready:'iz',minClues:5,endClue:'amblem',
hubPos:{house:[22,58],station:[62,40],square:[80,70],inesev:[34,66],well:[14,82],lab:[44,28]},
lab:{t:'Parmak izi masası',art:'lab',d:'Olay yerindeki kanlı izi, aldığınız parmak izleriyle karşılaştırın. İz almak için şüpheliye sorguda sorun.',tests:[
 {id:'tomas',l:'Tomás Varela ile karşılaştır',need:['pr_tomas'],ok:'İz alındı',no:'Önce sorguda parmak izini iste',who:'Karşılaştırma: Tomás Varela',res:'Çizgiler tutmuyor. Sarmalın yönü bile farklı. Bu iz Tomás Varela\'ya ait değil.'},
 {id:'ramon',l:'Ramón Ortiz ile karşılaştır',need:['pr_ramon'],ok:'İz alındı',no:'Önce sorguda parmak izini iste',who:'Karşılaştırma: Ramón Ortiz',res:'Çizgiler tutmuyor. Sarmalın yönü bile farklı. Bu iz Ramón Ortiz\'e ait değil.'},
 {id:'rosa',l:'Rosa Medina ile karşılaştır',need:['pr_rosa'],ok:'İz alındı',no:'Önce sorguda parmak izini iste',who:'Karşılaştırma: Rosa Medina',res:'Sarmallar, çatallar, sol alttaki kesik çizgi... Birebir aynı. Kapıdaki kanlı iz Rosa Medina\'nın.',c:'eslesme',cine:'match'}
]},
P:{
 rosa:{id:'rosa',name:'Rosa Medina',role:'Çocukların annesi, 27',skin:'#d9a982',hair:'#1c120e',cloth:'#3a2a3a',female:1,wrap:1,bg:'#4a2a2a',tear:1},
 tomas:{id:'tomas',name:'Tomás Varela',role:'Komşu, tutuklu',skin:'#c99472',hair:'#22160f',cloth:'#4a4038',mous:1,bruise:1,bg:'#2a2a3a',collar:'#9a8f80'},
 ramon:{id:'ramon',name:'Ramón Ortiz',role:'Estancia işçisi',skin:'#b98262',hair:'#120c08',cloth:'#5a3a22',hat:'#2a1c12',bg:'#3a2a1a',collar:'#c9b48a'},
 ines:{id:'ines',name:'Doña Inés',role:'Yaşlı komşu',skin:'#e0b896',hair:'#cfc8c0',cloth:'#1a1a1a',female:1,shawl:'#2a2030',wrinkle:1,bg:'#2a2436'},
 ruiz:{id:'ruiz',name:'Komiser Ruiz',role:'Kasaba polis şefi',skin:'#c48a64',hair:'#3a2a1e',cloth:'#1e2a3a',mous:1,bg:'#1a2230',collar:'#c9a060'}
},
CL:{
 iz:{t:'Kanlı başparmak izi',x:'Yatak odası kapısının çerçevesinde, göğüs hizasında, kurumuş kandan bir başparmak izi. Kimse fark etmemiş; komiser kanı "boğuşma izi" diye geçmiş.'},
 kapi:{t:'Sürgülü kapı',x:'Ön kapı zorlanmamış. Menteşe sağlam, kilit kırık değil. Komiserin tutanağına göre kapı bulunduğunda içeriden sürgülüymüş.'},
 eksik:{t:'Eksik mutfak bıçağı',x:'Duvardaki bıçak askısında bir boşluk var. Evin en büyük bıçağı yok.'},
 mektup:{t:'Ramón\'un mektubu',x:'Rosa\'nın çekmecesinde, mendile sarılı: "Rosa, seni seviyorum. Ama iki çocukla seni alamam. Onlar olmasa yarın evlenirdik. — R."'},
 yara:{t:'Doktor raporu',x:'Rosa\'nın boğazındaki kesik yüzeysel ve düzgün. Tek bir çizgi, hiç tereddüt izi yok. Doktor notu: "Bir saldırgandan çok, kişinin kendi eliyle yapabileceği türden."'},
 alibi:{t:'Tomás\'ın tanıkları',x:'Pablo, Luis ve Andrés ayrı ayrı ifade verdi: Tomás o gece saat dokuzdan gece yarısına kadar Pablo\'nun evinde kart oynadı, hiç çıkmadı.'},
 ines:{t:'Inés\'in duyduğu kavga',x:'İki gün önce Tomás, Rosa\'nın kapısında bağırmış: "Pişman olacaksın!" Inés kendi kulaklarıyla duymuş.'},
 tehdit:{t:'Tomás\'ın itirafı',x:'Tomás, Rosa\'yı tehdit ettiğini kabul etti: "Sinirle söyledim. Ama bir çocuğa el kaldırmam."'},
 ramonalibi:{t:'Estancia nöbet defteri',x:'Ramón Ortiz o gece 20.00 ile 06.00 arası hayvanların başında nöbetteymiş. Kâhya bütün gece yanındaymış.'},
 iliski:{t:'Ramón\'un itirafı',x:'Ramón, Rosa\'yla gizlice görüştüğünü ve "çocuklar olmasa evlenirdim" dediğini kabul etti.'},
 iftira:{t:'Ramón\'un yalanı',x:'Ramón, Tomás\'ı o gece Rosa\'nın evinin yakınında gördüğünü söyledi. Oysa kendisi bütün gece estancia\'daydı. Kendini korumak için iftira attı.'},
 gormedi:{t:'Inés aslında görmedi',x:'Inés gördüğü adamın yüzünü görmedi. Ay yoktu, yağmur yağıyordu. "Tomás\'tı" demesi bir tahmin.'},
 zincir:{t:'Kuyu zinciri',x:'Inés: Çığlıklar kesildikten sonra evin arkasındaki kuyunun zinciri şıngırdadı. Hemen ardından Rosa bağırarak ön kapıdan sokağa koştu.'},
 bicak:{t:'Kuyudaki bıçak',x:'Evin arkasındaki kuyunun dibinden kanlı, büyük bir mutfak bıçağı çıktı. Askıdaki boşluğa tam uyuyor.'},
 eslesme:{t:'Parmak izi eşleşmesi',x:'Kapı çerçevesindeki kanlı iz, Tomás\'a da Ramón\'a da uymuyor. Rosa Medina\'nın sağ başparmağıyla birebir eşleşiyor.'},
 amblem:{t:'Mühürlü zarf',x:'Rosa\'nın eşyaları arasında açılmamış bir zarf. Mühründe kanatlı bir yılan var. İçinde para ve tek satır: "Söz verdiğimiz gibi." Kimden geldiği belli değil.'}
},
PLACES:{
 house:{crime:1,t:'Rosa\'nın evi',d:'Olay yeri. Kapı, mutfak ve yatak odası.',art:'house',hs:[
   {id:'h0',x:22,y:66,l:'Çocukların yatağı',txt:'Küçük, dağınık bir yatak. Kan lekeleri, devrilmiş bir oyuncak at. Boğuşma izi yok denecek kadar az. Çocuklar uyurken yakalanmış.'},
   {id:'h2',x:88,y:51,l:'Ön kapının sürgüsü',c:'kapi',txt:'Kapıda hiçbir zorlama izi yok. Rosa "kapıyı kırdı" demişti.'},
   {id:'h4',x:43,y:62,l:'Çekmece',c:'mektup',lock:'anahtar',lockTxt:'Çekmece kilitli. Anahtarı evde bir yerde olmalı.',txt:'Küçük pirinç anahtar kilide tam oturuyor. Çekmecenin dibinde, mendile sarılı bir mektup.'},
   {id:'h3',x:52,y:31,l:'Bıçak askısı',c:'eksik',hidden:1,txt:'Askıdaki bıçaklar büyükten küçüğe dizili. En büyüğünün yeri boş.'},
   {id:'h5',x:12,y:57,l:'Rosa\'nın yastığı',hidden:1,flag:'anahtar',txt:'Yastık kılıfının içine sıkıştırılmış küçük bir pirinç anahtar. Neden saklamış?'},
   {id:'h1',x:74,y:38,l:'Kapı çerçevesi',c:'iz',hidden:1,day:1,dark:'Kapı çerçevesinde bir şey var gibi ama fenerin ışığı yetmiyor. Gün ışığında tekrar bakmalısın.',txt:'Gün ışığında yatak odası kapısının çerçevesine eğiliyorsun. Göğüs hizasında kurumuş kandan bir leke... hayır, bir iz. Başparmak izi.'}
 ]},
 station:{t:'Karakol',d:'Tutanaklar, raporlar ve sorgu odası.',art:'station',hs:[
   {id:'s1',x:40,y:55,l:'Doktor raporu',c:'yara',txt:'Kasaba doktorunun Rosa için yazdığı rapor masada duruyor.'},
   {id:'s2',x:56,y:55,l:'Komiserin çekmecesindeki tutanak',c:'alibi',need:'k2',txt:'Komiserin okumaya bile gerek görmediği bir tutanak, çekmecenin dibinde. Üç imza var.'}
 ],talk:['tomas','rosa','ramon','ruiz']},
 square:{t:'Meydan',d:'Estancia bürosu.',art:'square',hs:[
   {id:'q1',x:87,y:60,l:'Estancia bürosu',c:'ramonalibi',open:[8,18],txt:'Estancia kâhyası nöbet defterini açıyor.'}
 ]},
 inesev:{t:'Doña Inés\'in evi',d:'Rosa\'nın yan komşusu. Kapısının önünde oturuyor.',art:'square',talk:['ines']},
 well:{secret:1,t:'Arka bahçedeki kuyu',d:'Evin arkasında, sokaktan görünmüyor.',art:'well',need:'zincir',hs:[
   {id:'w1',x:50,y:60,l:'Kuyunun dibi',c:'bicak',cine:'well',txt:'Kovayı kancayla değiştirip defalarca indiriyorsun. Sonunda kanca bir şeye takılıyor. Kanlı, büyük bir mutfak bıçağı.'}
 ]},
 lab:{t:'Parmak izi masası',d:'Yanınızda getirdiğiniz yeni yöntem: izleri karşılaştırmak.',art:'lab',need:'iz',lab:1}
},
TALK:{
 rosa:{intro:'Gözleri kızarmış, boynunda sargı var. "Müfettiş... Tomás\'ı tuttunuz, değil mi? Lütfen onu asın."',ex:'s',q:[
   {id:'r1',q:'O gece ne oldu?',a:'"Çocukları yatırmıştım. Tomás kapıyı kırıp içeri daldı, elinde bıçak vardı. Önce yavrularıma... sonra bana saldırdı. Boğazımı kesti ve kaçtı. Bayılmışım."',ex:'s'},
   {id:'r2',q:'Tomás neden böyle bir şey yapsın?',a:'"Benimle evlenmek istedi, reddettim. \'Pişman olacaksın\' dedi! Bütün sokak duydu."',ex:'a'},
   {id:'r3',q:'Hayatınızda başka biri var mı?',a:'"Hayır! Ben dul bir kadınım, kimsem yok. Bunun ne ilgisi var?" Gözlerini kaçırıyor.',ex:'w',lie:1},
   {id:'r5',q:'Bıçağa ne oldu?',need:'eksik',a:'"Tomás götürdü herhalde. Ön kapıdan kaçtı, ben bayılmıştım, bilmiyorum."',ex:'w'},
   {id:'r4',q:'Parmak izinizi alabilir miyiz?',need:'iz',a:'"Benim mi? Ben kurbanım!" Bir an duraksıyor. "...Peki. Ne isterseniz."',ex:'w',flag:'pr_rosa'}
 ],cf:{
   kapi:{a:'"Kapı... Belki sonradan ben sürgüledim. Korkudan! Ne yaptığımı bilmiyordum."',ex:'w'},
   mektup:{a:'"Ramón sadece bir arkadaş! O mektubu kimseye göstermeyin, rica ederim." Sesi titriyor.',ex:'a'},
   yara:{a:'"Yani yalan mı söylüyorum? Çocuklarım öldü, siz bana bunu mu soruyorsunuz!" Ağlamaya başlıyor.',ex:'s'},
   bicak:{a:'"Kuyu mu? Tomás atmıştır, kaçarken!" Ama az önce Tomás\'ın ön kapıdan kaçtığını söylemişti. Kuyu evin arkasında.',ex:'w'},
   eslesme:{a:'Rosa uzun süre hiçbir şey söylemiyor. Elleri titriyor. Sonra fısıldıyor: "Komisere söyleyecek misiniz?"',ex:'w'},
   amblem:{a:'Zarfı görünce yüzü bembeyaz oluyor. "Onu nereden buldunuz? O... benim değil." İlk kez gerçekten korkmuş görünüyor.',ex:'w'}
 }},
 tomas:{intro:'Gözünün altı morarmış, bilekleri kelepçeli. "Yapmadım. Komiser beni dövdü ama yapmadığım şeyi bana söyletemez."',ex:'a',q:[
   {id:'t1',q:'O gece neredeydin?',a:'"Pablo\'nun evinde kart oynuyorduk. Gece yarısına kadar. Pablo, Luis, Andrés oradaydı. Sorun onlara!"',ex:'a'},
   {id:'t2',q:'Rosa\'yla aranız nasıldı?',a:'"Ona evlenme teklif ettim, reddetti. O kadar. Haftalardır konuşmadık bile."',ex:'n',lie:1},
   {id:'t4',q:'Rosa\'nın görüştüğü başka biri var mıydı?',a:'"Ramón Ortiz. Estancia\'da çalışır. Akşamları Rosa\'nın evine gelirdi. Ramón çocukları hiç sevmezdi, herkes bilir."',ex:'n'},
   {id:'t3',q:'Parmak izini alabilir miyiz?',need:'iz',a:'"Al, ne istiyorsan al. Saklayacak bir şeyim yok."',ex:'n',flag:'pr_tomas'}
 ],cf:{
   ines:{a:'Yumruğunu masaya vuruyor. "Tamam! Kavga ettik. \'Pişman olacaksın\' dedim, sinirliydim. Ama bir çocuğa el kaldırmam, yemin ederim!"',ex:'a',c:'tehdit'},
   alibi:{a:'"Gördünüz mü? Söyledim size! Şimdi şu komisere de söyleyin."',ex:'n'},
   iftira:{a:'"Ramón mu söyledi bunu? O gece o evin yakınından bile geçmedim! Ramón kendi pisliğini örtüyor."',ex:'a'},
   eslesme:{a:'Kartı uzun uzun inceliyor. "Rosa mı? Hayır... Hayır, olamaz." Sesi kırılıyor.',ex:'s'}
 }},
 ramon:{intro:'Şapkasını elinde çeviriyor, gözü kapıda. "Beni neden çağırdınız? İşim var benim."',ex:'w',q:[
   {id:'m1',q:'Rosa\'yı nereden tanıyorsun?',a:'"Küçük kasaba, herkes herkesi tanır. Arada selamlaşırız, o kadar."',ex:'n',lie:1},
   {id:'m2',q:'O gece neredeydin?',a:'"Estancia\'da, gece nöbetindeydim. Kâhyaya sorun."',ex:'n'},
   {id:'m3',q:'Sence kim yaptı?',a:'"Tomás tabii! Rosa\'nın peşini hiç bırakmazdı. Hatta... o gece onu Rosa\'nın evinin oralarda gördüm, evet."',ex:'a',flag:'ramon_iftira',lie:1},
   {id:'m4',q:'Parmak izini alabilir miyiz?',need:'iz',a:'"Neden benim? ...Peki, alın."',ex:'w',flag:'pr_ramon'}
 ],cf:{
   mektup:{a:'Uzun bir sessizlik. "Peki, evet. Görüşüyorduk. \'Çocukların olmasa evlenirdim\' dedim. Ama bu laf işte! Öyle demek istemedim..."',ex:'s',c:'iliski'},
   ramonalibi:{need:'ramon_iftira',a:'Yüzü kızarıyor. "Tamam... Tomás\'ı görmedim. Tomás\'ı suçlarsam kimse bana bakmaz diye düşündüm. Korktum."',ex:'w',c:'iftira'},
   eslesme:{a:'"Rosa\'nın mı?" Şapkası elinden düşüyor. "Ben ona sadece... Tanrım, ne dedim ben ona."',ex:'s'}
 }},
 ines:{intro:'Şalına sarılmış, haç çıkarıyor. "Ah, zavallı yavrular! Size söyleyeyim kim yaptı: Tomás!"',ex:'a',q:[
   {id:'i1',q:'O gece ne gördünüz?',a:'"Uzun boylu bir adam gördüm, karanlıkta Rosa\'nın evine doğru gidiyordu. Tomás\'tı, eminim!"',ex:'a',lie:1},
   {id:'i2',q:'Tomás ile Rosa arasında ne oldu?',a:'"İki gün önce kapının önünde bağrıştılar. Tomás \'Pişman olacaksın!\' diye bağırdı. Kendi kulaklarımla duydum."',ex:'n',c:'ines'},
   {id:'i3',q:'Adamın yüzünü gördünüz mü?',a:'"Yüzünü mü... Yok, o gece ay yoktu, yağmur da yağıyordu. Ama kim olacak, Tomás tabii!"',ex:'w',c:'gormedi'},
   {id:'i4',q:'Çığlıklardan sonra başka bir ses duydunuz mu?',need:'gormedi',a:'"Şimdi düşünüyorum da... Çığlıklar kesildi. Sonra evin arkasındaki kuyunun zinciri şıngırdadı. Bu saatte kim su çeker diye şaşırdım. Hemen ardından Rosa bağırarak sokağa koştu."',ex:'w',c:'zincir'}
 ],cf:{
   alibi:{a:'"Kart mı oynuyormuş? O Pablo da onun gibi bir serseri, yalan söylüyordur!" Ama sesi eskisi kadar emin değil.',ex:'a'},
   eslesme:{a:'"Rosa mı? Hayır... Ben onu kızım gibi bilirdim." Haç çıkarıp oturuyor.',ex:'s'}
 }},
 ruiz:{intro:'Masasında puro tüttürüyor. "La Plata\'dan bilim mi getirdiniz? Burada bilime gerek yok. Katil hücrede. Bir gece daha verin, itiraf eder."',ex:'a',q:[
   {id:'k1',q:'Neden Tomás?',a:'"Anne onu gösterdi. Bir anne, çocuklarının katili hakkında yalan söyler mi?"',ex:'n'},
   {id:'k2',flag:'k2',q:'Olay yerini kim inceledi?',a:'"Ben baktım. Kan, kırık eşya, ne olacak? Bir de şu tanık tutanağı var, ama okumadım. Arkadaşları tabii ki onu kollar."',ex:'n'},
   {id:'k3',q:'Tomás\'a ne yaptınız?',a:'"Biraz sıkıştırdık. Konuşmuyor. İnatçı."',ex:'a'}
 ],cf:{
   alibi:{a:'"Üç arkadaşı mı? Üçü de yalan söylüyordur!"',ex:'a'},
   eslesme:{a:'"Parmak izi mi? Bu bilim değil, büyücülük!" Puroyu söndürüyor. "...Ama annenin izi, kapıda, kanla mı? Hmm."',ex:'w'},
   yara:{a:'"Doktor da ne bilir? Kadın boğazından kesilmiş, daha ne olsun."',ex:'a'}
 }}
},
ACCUSE:[
 {q:'Katil kim?',o:[['tomas','Tomás Varela'],['ramon','Ramón Ortiz'],['rosa','Rosa Medina'],['ines','Doña Inés']],ok:['rosa'],
  no:{tomas:'Komiser sırıtıyor: "Ben de öyle diyordum!" Ama Tomás\'ın üç tanığı var. Bir şey uymuyor.',ramon:'Ramón bütün gece estancia\'daymış. Kâhya yeminle doğruluyor.',ines:'Yaşlı bir komşu mu? Komiser kahkahayı basıyor.'}},
 {q:'Neden yaptı?',o:[['kiskanc','Reddedilmenin kıskançlığı'],['ask','Ramón\'la evlenebilmek için'],['para','Para ve miras'],['delilik','Bir anlık delilik']],ok:['ask'],
  no:{kiskanc:'Bu Tomás\'ın sebebi olurdu, katilinki değil.',para:'Evde ne para var ne miras.',delilik:'Kapıyı sürgülemek, bıçağı kuyuya atmak, bir iftira kurmak... Bu planlı.'}},
 {q:'Onu olay yerine kesin bağlayan kanıt hangisi?',ev:1,o:[['eslesme','Parmak izi eşleşmesi'],['bicak','Kuyudaki bıçak'],['mektup','Ramón\'un mektubu'],['ines','Inés\'in duyduğu kavga']],ok:['eslesme'],
  no:{bicak:'Bıçak evin kendi bıçağı. Kimin kullandığını tek başına göstermez.',mektup:'Mektup bir sebep gösterir ama olay yerine bağlamaz.',ines:'Bu Tomás\'la ilgili, katille değil.'}},
 {q:'Katilin anlattığı hikayeyi hangi kanıt çürütüyor?',ev:1,o:[['kapi','Sürgülü kapı'],['yara','Doktor raporu'],['alibi','Tomás\'ın tanıkları'],['tehdit','Tomás\'ın itirafı']],ok:['kapi','yara','alibi'],
  no:{tehdit:'Tomás\'ın tehdidi onun aleyhine. Hikayeyi çürütmez, güçlendirir.'}}
],
CINE:{
 intro:[
  {a:'town',t:'Arjantin kıyısında küçük bir kasaba. Haziran. Yağmur üç gündür dinmiyor.'},
  {a:'house',t:'Gece yarısına doğru bir kadın çığlıklar içinde sokağa fırladı. Rosa Medina. Boğazında bir kesik, ellerinde kan.'},
  {a:'house',t:'Evde iki küçük çocuğu yatıyordu. İkisi de artık nefes almıyordu.'},
  {a:'station',t:'Rosa tek bir isim verdi: komşusu Tomás Varela. Komiser Ruiz onu o gece tutukladı ve "itiraf edene kadar" sorguya aldı.'},
  {a:'lab',t:'Başkentten iki müfettiş gönderildi. Yanlarında kimsenin inanmadığı yeni bir yöntem vardı: parmak izleri.'},
  {a:'town',t:'Dosya artık Aslı ve Kemal\'de. Herkes bir şey saklıyor. Gerçeği bulun.'}
 ],
 well:[{a:'well',t:'Kova karanlığa iniyor. Zincir yağmurda şıngırdıyor, tıpkı Inés\'in anlattığı gibi.'},{a:'well',t:'Kanca bir şeye takılıyor. Yukarı çektiğinde, fenerin ışığında çelik parlıyor.'}],
 match:[{a:'print',t:'Büyüteç izin üzerinde yavaşça kayıyor. Sarmallar, çatallar, kesik bir çizgi...'},{a:'print',t:'Tomás\'ınki değil. Ramón\'unki değil. Kapıdaki kan, annenin parmağından.'}],
 solved:[
  {a:'reveal',t:'Rosa\'yı karakola getirdiğinizde ona kanlı izi ve kendi parmak izini yan yana gösteriyorsunuz.'},
  {a:'reveal',t:'Uzun bir sessizlik. Sonra Rosa konuşuyor: "Ramón beni çocuklarla istemiyordu."'},
  {a:'house',t:'O gece çocukları kendisi öldürmüş. Bıçağı arka bahçedeki kuyuya atmış, kendi boğazını hafifçe çizmiş, kapıyı sürgüleyip suçu reddettiği adama yıkmış.'},
  {a:'station',t:'Tomás Varela serbest bırakılıyor. Komiser Ruiz ilk kez susuyor.'},
  {a:'locked',t:'Ama Rosa\'nın eşyaları arasında açılmamış bir zarf var. Mühründe kanatlı bir yılan. Bu vaka belki bitti. Hikaye bitmedi.'}
 ],
 fail:[{a:'station',t:'Üç yanlış suçlamadan sonra Komiser Ruiz dosyayı kendisi kapatıyor.'},{a:'locked',t:'Tomás Varela mahkum edildi. Gerçek katil serbest. Vakayı baştan açıp yeniden deneyebilirsiniz.'}]
},
REAL:`<div class="real"><h3>Gerçek vaka</h3><p>Bu vaka, 1892'de Arjantin'in Necochea kasabasında yaşanan <b>Francisca Rojas</b> vakasından uyarlandı. Rojas iki çocuğunu öldürüp suçu komşusu Pedro Velázquez'e yıktı. Velázquez sert bir sorguya rağmen itiraf etmedi ve bir mazereti vardı. Rojas'ın sevgilisinin çocukları istemediği söyleniyordu ve boğazındaki yara yüzeyseldi.</p><p>Müfettiş Eduardo Álvarez kapı çerçevesinde kanlı bir başparmak izi buldu. İz, Juan Vucetich'in yeni sistemiyle Rojas'ın parmağına eşleşti ve Rojas itiraf etti. Bu, parmak iziyle çözülen ilk cinayet olarak bilinir.</p><p class="mut small">Oyunda kişi adları değiştirildi. Kuyu, mektup, Inés ve Ramón'un iftirası gibi bazı ayrıntılar oyun için eklendi. Mühürlü zarf tamamen kurgudur.</p></div>`
};
