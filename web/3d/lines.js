// Karakterlerin kendi kendine konuşmaları ve iki dedektifin aralarındaki konuşmalar.
// {c} yerine o anki vakanın adı gelir.

export const SELF = {
  asli: {
    wake: ['Yine o rüya mı... Hayır. Sadece yağmur.', 'Pamuk, kalk bakalım. İş var.', 'Sabah. Kahve, dosya, sonra sokak.'],
    home: ['Babam olsa şimdi ne yapardı?', 'Ayrıntılar. Her zaman ayrıntılar.', 'Annem arasa açmayacağım. Bugün değil.', 'Bu evin sessizliği bazen fazla geliyor.', 'Dosya masada bekliyor. Ben de onu bekletiyorum.'],
    scene: ['Ölüler konuşur. Sadece doğru yere bakmak gerekir.', 'Herkes bir şey görmüş, kimse bir şey görmemiş.', 'Kan yalan söylemez. İnsanlar söyler.', 'Burada bir şey yerinde değil. Ama ne?', 'Komiser kanı boğuşma izi diye geçmiş. Hiç sanmıyorum.', 'Acele etme Aslı. Bir daha bak.'],
    map: ['Kasaba küçük. Dedikodu büyük.', 'Tanıklar yalan söylüyorsa, neden söylüyorlar?', 'Önce gerçekler, sonra şüpheliler.'],
    clue: ['İşte bu. Bunu not etmeliyim.', 'Bunu kimse fark etmemiş mi?', 'Bir parça daha. Resim yavaş yavaş oluşuyor.', 'İlginç. Çok ilginç.'],
    notice: ['Dur. Şurada bir şey var.', 'Bu... burada ne arıyor?', 'Bir saniye. Daha yakından bakmalıyım.'],
    locked: ['Kilitli. Anahtarı bir yerde saklamış olmalı.', 'Kilitli çekmece, saklanan bir şey demek.'],
    dark: ['Göremiyorum. Gün ışığında tekrar bakmalıyım.', 'Bu fener yetmiyor. Sabahı beklemem lazım.'],
    tired: ['Gözlerim kapanıyor. Böyle bir şey göremem.', 'Yeter. Yorgun bir dedektif hata yapar.'],
    strike: ['Lanet olsun. Acele ettim.', 'Bir şeyi atladım. Ama ne?', 'Babamın dosyası gibi... Hayır. Bu sefer olmayacak.', 'Sakin ol Aslı. Kanıtlara dön.'],
    night: ['Geç oldu. Yatağa gitmeliyim.', 'Gece düşünmek için iyi, ama uyumak için daha iyi.']
  },
  kemal: {
    wake: ['Saat dört değil en azından. İlerleme.', 'Bir gün daha. Hadi Kemal.', 'Ela\'nın çizimi hâlâ orada. İyi.'],
    home: ['Üç kez kontrol et. Sonra bir kez daha.', 'O adamın yüzü aklımdan çıkmıyor.', 'Hafta sonu Ela gelecek. Bu dosyayı bitirmeliyim.', 'Kahve soğumuş. Her zamanki gibi.', 'Uyku ilacı kutusu yine açılmamış.'],
    scene: ['Her şey birini gösteriyor. Bu beni korkutuyor.', 'Kolay görünen dava kolay değildir.', 'Bir daha yanlış adamı içeri tıkmayacağım.', 'Burada ne oldu? Sırayla düşün.', 'Komiser itiraf istiyor. Ben gerçeği istiyorum.', 'Kanıtlar konuşsun. Ben susayım.'],
    map: ['Bu kasabada herkes herkesi tanıyor. Ve herkes bir şey saklıyor.', 'Tanıkları tekrar dinlemeliyim.', 'Acele etme Kemal. Geçen sefer acele ettin.'],
    clue: ['Tamam. Bu önemli.', 'Bunu daha önce kimse görmemiş mi?', 'Not al Kemal. Not al.', 'Bu hikayeyi değiştirir.'],
    notice: ['Hm. Şu ne?', 'Bir dakika... Burada bir şey var.', 'Bunu gözden kaçırmışlar.'],
    locked: ['Kilitli. Kim, neden kilitler?', 'Anahtar bu evde bir yerde.'],
    dark: ['Hiçbir şey göremiyorum. Sabahı beklemem lazım.', 'Karanlıkta iz aramak, yanlış adamı bulmanın en kısa yolu.'],
    tired: ['Gözlerim yanıyor. Eve gitmeliyim.', 'Yorgunken verdiğim kararlara güvenmiyorum.'],
    strike: ['Yine mi? Yine mi yanlış adam?', 'Lanet olsun... Beş yıl önceki gibi.', 'Dur. Nefes al. Neyi atladın?', 'Bu sefer olmaz. Bu sefer doğru adamı bulacağım.'],
    night: ['Uyumayı deneyeceğim. Deneyeceğim.', 'Gece yine uzun olacak.']
  }
};

// İki dedektif yan yanayken biri bir ipucu bulursa: o ipucu hakkında, sadece o ipucu hakkında konuşurlar.
// Anahtar ipucu kimliği; ipucu bulunmadan o sohbet asla açılmaz. (a: Aslı, k: Kemal)
export const DUO = {
  rojas: {
    kapi: [['k', 'Kapı zorlanmamış. Rosa kapıyı kırdı demişti.'], ['a', 'O zaman ya Rosa yanılıyor ya da yalan söylüyor.'], ['k', 'Ya da biri ona öyle söylemesini istedi.']],
    yara: [['a', 'Boğazındaki kesik yüzeysel. Tek çizgi, hiç tereddüt yok.'], ['k', 'Saldırıya uğrayan biri böyle kesilmez.'], ['a', 'Hayır. Böyle kesilen, kendini keser.']],
    eksik: [['k', 'Askıda en büyük bıçak yok.'], ['a', 'Bıçak bir yere gitmiş olmalı. Uzağa değil.']],
    ines: [['a', 'Inés her şeyi gördüğünü söylüyor.'], ['k', 'Gece, yağmurda, ay yokken. Her şeyi.'], ['a', 'Bazen insanlar görmek istediklerini görür.']],
    iftira: [['k', 'Ramón, Tomás\'ı orada gördüğünü söyledi. Ama o gece nöbetteymiş.'], ['a', 'Korkan insan, başkasını suçlamaya çok hevesli olur.']],
    zincir: [['a', 'Çığlıklardan sonra kuyu zinciri şıngırdamış.'], ['k', 'Kaçan bir katil kuyuya uğramaz. Evde kalan biri uğrar.']],
    iz: [['a', 'Kanlı bir başparmak izi. Göğüs hizasında.'], ['k', 'Komiser bunu görmemiş mi?'], ['a', 'Görmek istemedi. İtiraf daha kolay.']]
  },
  crippen: {
    gardirop: [['a', 'Kürkler, elbiseler, ayakkabılar... Hiçbirini almamış.'], ['k', 'Amerika\'ya giden bir kadın en az bir valiz alır.'], ['a', 'Ya da hiç gitmemiştir.']],
    kalinti: [['a', 'Kömürlüğün altında... kireç.'], ['k', 'Kireç her şeyi yok etsin diye. Ama etmemiş.'], ['a', 'Etmemiş. Bize yetecek kadar bırakmış.']],
    bros: [['a', 'Lillian broşu Edith\'in göğsünde görmüş.'], ['k', 'Edith\'e kim vermiş peki? Asıl soru bu.']],
    hiyosin: [['k', 'Bir hekim zehir alır, kimse sormaz.'], ['a', 'Bu yüzden deftere yazarlar. Ve işte yazılmış.']],
    istifa: [['k', 'Kora adına bir istifa mektubu.'], ['a', 'Kora yazmadı. Kendi adını yanlış yazan kadın olmaz.']]
  },
  lafarge: {
    anne: [['a', 'Hizmetçi süte beyaz bir toz karıştırdığını görmüş.'], ['k', 'Ama hizmetçiler de yanılır. Ve kin tutar.'], ['a', 'O yüzden tozu bulacağız.']],
    fareornek: [['k', 'Fare yemi dolu. Fareler hiç dokunmamış.'], ['a', 'Belki de o arsenik hiç farelere gitmedi.']],
    yerlitest: [['a', 'Köy doktoru bir şey bulamamış.'], ['k', 'Bulamamak, olmadığı anlamına gelmez.'], ['a', 'Babam da hep öyle derdi.']],
    kutu: [['k', 'Yanında taşıdığı küçük bir kutu. İçinde beyaz toz.'], ['a', 'Bir kadın pudrasını böyle saklamaz.']]
  },
  smith: {
    org: [['a', 'O akşam banyodan bir şapırtı, sonra iç çekiş.'], ['k', 'Ve kocası aşağıda org çalıyormuş.'], ['a', 'Biri bir şeyin üstünü sesle örtüyor.']],
    olcu: [['k', 'Bu küvete bir yetişkin boylu boyunca sığmaz.'], ['a', 'Sığmaz. Bayılan biri suyun altına kaymaz.']],
    doktor: [['a', 'Ölümden bir gün önce doktora gitmişler.'], ['k', 'Kocası "nöbet geçiriyor" demiş.'], ['a', 'Önce hikâyeyi kuruyor, sonra kazayı.']],
    sigorta: [['k', 'Düğünden önce hayat sigortası.'], ['a', 'Âşık bir koca bunu ilk ay düşünür mü?'], ['k', 'Düşünmez.']],
    arsiv: [['a', 'İki yıl önce başka bir şehirde, başka bir gelin.'], ['k', 'Aynı küvet hikâyesi.'], ['a', 'Bir kez kaza olur. İki kez olmaz.']]
  },
  ruxton: {
    kesif: [['k', 'Yüzleri kesmiş. Parmak uçlarını kesmiş.'], ['a', 'Ne yaptığını bilen biri. Bir cerrah eli.']],
    merdiven: [['a', 'Merdivenin halıları sökülmüş.'], ['k', 'Badanacı geliyormuş.'], ['a', 'Badanacı gelmeden halı sökülür mü?']],
    ozelbaski: [['k', 'Bu baskı sadece bir bölgeye dağıtılmış.'], ['a', 'Lancaster. Paketleri saran el Lancaster\'dan.']],
    kuvetleke: [['a', 'Küvette sarı bir halka. Temizlenmeye çalışılmış.'], ['k', 'Temizlik de bir iz bırakır.']]
  },
  mahon: {
    canta: [['a', 'Kan ve dezenfektan. Yeni bir bıçak.'], ['k', 'Köpek eti taşıyan adam dezenfektan taşımaz.']],
    ethelifade: [['a', 'Bir hafta sonra buraya başka bir kadın getirmiş.'], ['k', 'Kilitli kapının öbür yanında ceset varken.']],
    komurluk: [['k', 'Kömürlüğe çarpıp ölmüş, öyle mi?'], ['a', 'Bu teneke bir kediyi bile öldürmez.']],
    fatura: [['a', 'Bıçak ve testere. Emily gelmeden üç gün önce.'], ['k', 'Kavga değil. Plan.']]
  },
  cream: {
    kapsul: [['a', 'Boş bir kapsül. Kimse fark etmemiş.'], ['k', 'Biri onlara ilaç diye bir şey verdi.'], ['a', 'Nezaketle. Hep nezaketle.']],
    striknin: [['k', 'Striknin. Ve defterde imzası var.'], ['a', 'Saklamaya bile gerek görmemiş.']],
    santaj: [['a', 'Kendi suçunu başkasına yıkıp şantaj yapıyor.'], ['k', 'Katil değil de dedektif rolü oynuyor.'], ['a', 'O zaman bırakalım oynasın. Kendini ele verene kadar.']],
    yasiyor: [['k', 'Lou yaşıyor. Hapları yutmamış.'], ['a', 'Bize anlatacak tek kurban o.']]
  },
  final: {
    duzyatis: [['a', 'Kolları iki yanında, dümdüz. Kimse böyle düşmez.'], ['k', 'Biri onu yatırmış. Ölümünden sonra.']],
    mektuplar: [['k', 'Hepsi pullu. Hiçbiri postalanmamış.'], ['a', 'Annelerine yazmışlar. Ve o okumuş, saklamış.']],
    labirent: [['k', 'Bu kapılar hiçbir yere açılmıyor.'], ['a', 'Açılıyor. Sadece geri dönüşü yok.'], ['k', 'Yakın dur. Ayrılmayalım.']],
    firin: [['a', 'Bu koku.'], ['k', 'Biliyorum. Bir daha konuşmayalım. Sadece bakalım.']],
    kizlar: [['k', 'Komşu kadın bütün gece pencereden bakmış. Kimse sormamış.'], ['a', 'Biz soruyoruz. Geç ama soruyoruz.']],
    kasa: [['a', 'Küçük bir ayak izi. İçeriden.'], ['k', 'Kapıyı itmiş. Kimse açmamış.']]
  }
};

// Vakaya özel kendi kendine konuşmalar (genel satırların yerine)
export const SELF_CASE = {
  crippen: {
    asli: { map: ['Londra sisi. Her şeyi saklıyor.', 'Ortada ceset yok. Ama yalan çok.', 'Bir kadın böyle iz bırakmadan kaybolmaz.'] },
    kemal: { map: ['Bu sis insanın içine işliyor.', 'Ceset yoksa dava yok derler. Ben öyle demem.', 'Doktorun hikayesi fazla düzgün.'] }
  },
  final: {
    asli: { map: ['Yedi mühür. Hepsi bu adamın elinden geçmiş.', 'Babam da bu yılanı görmüştü. Rüyalarımdaki dosya bu.', 'Kar her şeyi örtüyor. Ama bu binanın altındakini örtemez.'] },
    kemal: { map: ['Kibar adam. Hep kibar adamlar.', 'Bu sefer acele yok. Her şeyi üç kez kontrol edeceğim. Dört kez.', 'O tren her geçtiğinde bina titriyor. Sanki içinde bir şey uyanıyor.'] }
  },
  cream: {
    asli: { map: ['Gaz lambaları, sis, nehir. Bu şehir sırlarını iyi saklar.', 'Mektuplar yazıyor. Katil olmayı oynamaktan zevk alıyor.', 'Bu kadınların adını kimse hatırlamadı. Ben hatırlayacağım.'] },
    kemal: { map: ['Nehir kokusu ve kömür dumanı. Lambeth hiç değişmemiş.', 'Doktor dediğin can kurtarır. Bu adam kapsül dağıtıyor.', 'Şantaj mektubu yazan katil. Kibri onu yakalatacak.'] }
  },
  mahon: {
    asli: { map: ['Çakıl, rüzgâr, deniz. Burada çığlık atsan kimse duymaz.', 'Ceset yok, kurban yok. Ama bir çanta dolusu yalan var.', 'Bu kumsal bir şey saklıyor.'] },
    kemal: { map: ['Gülümseyen katillerden nefret ederim.', 'Kaza diyecek. Hepsi kaza der.', 'Bıçağı ne zaman aldığını bulursam, hikâyesi biter.'] }
  },
  ruxton: {
    asli: { map: ['Bir doktor ölüleri en iyi bilir. Nasıl saklanacaklarını da.', 'Yüzü olmayan iki kadın. Onlara adlarını geri vereceğim.', 'Babam da bir gün böyle bir dosyada kayboldu.'] },
    kemal: { map: ['Kasabanın en sevilen adamı. Hep onlar çıkar.', 'Herkes karısının kaçtığına inanmış. Ben inanmıyorum.', 'Bu sefer acele etmeyeceğim. Her parça yerine oturmalı.'] }
  },
  smith: {
    asli: { map: ['Deniz kasabası. Kış. Herkes ya hasta ya yalnız.', 'Üç ayrı şehir, üç ayrı gelin. Aynı küvet.', 'Bu rüzgâr insanın sesini bile götürüyor.'] },
    kemal: { map: ['Tuz kokusu, yağmur. Bir de yalan.', 'Bir kaza bir kazadır. Üç kaza bir plan.', 'Bu adam her seferinde adını değiştirmiş. Yüzünü değiştirememiş.'] }
  },
  lafarge: {
    asli: { map: ['Kar her şeyi örtüyor. İzleri de.', 'Bir köy, bir şato, bir ölü. Ve herkesin bir fikri var.', 'Zehir sessizdir. Ama iz bırakır.'] },
    kemal: { map: ['Soğuk kemiklerime işliyor.', 'Bütün Fransa bu davayı konuşuyormuş. Ben sadece gerçeği konuşmak istiyorum.', 'Bir kadını yanlış yere asmayacağım.'] }
  }
};

export function pick(arr, avoid) {
  if (!arr || !arr.length) return null;
  let x, n = 0;
  do { x = arr[Math.floor(Math.random() * arr.length)]; } while (x === avoid && arr.length > 1 && n++ < 5);
  return x;
}
