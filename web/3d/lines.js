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

// İki dedektif aynı yerdeyse (a: Aslı, k: Kemal)
export const DUO = {
  rojas: {
  house: [
    [['a', 'Kanın dağılımına bak Kemal. Burada boğuşma olmamış.'], ['k', 'Komiser başka türlü yazmış ama. Her zamanki gibi.'], ['a', 'Komiserin gözleri itiraf görmek istiyor, iz değil.']],
    [['k', 'Kapı zorlanmamış. Rosa kapıyı kırdı demişti.'], ['a', 'O zaman ya Rosa yanılıyor ya da yalan söylüyor.'], ['k', 'Ya da biri ona öyle söylemesini istedi.']],
    [['a', 'Çocukların yatağı... Uyurken yakalanmışlar.'], ['k', 'Bunu yapan, buraya ilk kez girmiyordu.'], ['a', 'Evi tanıyan biri. Evet.']],
    [['k', 'Sen detaylara bak, ben de insanlara. Olur mu?'], ['a', 'İnsanlar yalan söyler, Kemal.'], ['k', 'İşte o yüzden ben bakıyorum.']]
  ],
  station: [
    [['k', 'Tomás\'ı dövmüşler. İtiraf için.'], ['a', 'Dövülerek alınan itiraf, hiçbir şey değildir.'], ['k', 'Bunu bana anlatmana gerek yok. İnan bana.']],
    [['a', 'Komiser bizi pek sevmedi.'], ['k', 'Dosyasını elinden alıyoruz. Sevmesini beklemiyordum.']]
  ],
  square: [
    [['a', 'Inés her şeyi gördüğünü söylüyor.'], ['k', 'Gece, yağmurda, ay yokken. Her şeyi.'], ['a', 'Bazen insanlar görmek istediklerini görür.']],
    [['k', 'Ramón bir şeyden korkuyor.'], ['a', 'Korkan insan, başkasını suçlamaya çok hevesli olur.']]
  ],
  },
  map: [
    [['a', 'Nereden başlıyoruz?'], ['k', 'Olay yerinden. Her zaman olay yerinden.']],
    [['k', 'Bir şey söyleyeyim mi? Bu dava bana bir şeyi hatırlatıyor.'], ['a', 'Neyi?'], ['k', 'Boş ver. Sonra anlatırım.']]
  ]
};


// Vaka 2 (Londra) için yere göre sohbetler
DUO.crippen = {
  house: [
    [['a', 'Kürkler, elbiseler, ayakkabılar... Hiçbirini almamış.'], ['k', 'Amerika\'ya giden bir kadın en az bir valiz alır.'], ['a', 'Ya da hiç gitmemiştir.']],
    [['k', 'Bu evde bir şey var. Hissediyorum.'], ['a', 'Hisler kanıt değil Kemal.'], ['k', 'Biliyorum. Ama beni hiç yanıltmadılar. Bir kere hariç.']],
    [['a', 'Bodrumun kokusu... Kireç.'], ['k', 'Kömürlükte kireç ne arar?'], ['a', 'İyi soru.']]
  ],
  office: [
    [['k', 'Doktor çok sakin. Fazla sakin.'], ['a', 'Karısı ölmüş bir adam için, evet.'], ['k', 'Ya da hiç ölmediğini bilen biri için.']],
    [['a', 'Edith korkuyor.'], ['k', 'Neyden? Bizden mi, ondan mı?']]
  ],
  guild: [
    [['a', 'Lillian çok emin. Edith yaptı diyor.'], ['k', 'Kıskançlık insanı çok emin yapar.'], ['a', 'Ama yine de broşu o gördü.']]
  ],
  pharmacy: [
    [['k', 'Bir hekim zehir alır, kimse sormaz.'], ['a', 'Bu yüzden deftere yazarlar.']]
  ],
  yard: [
    [['a', 'Dale dosyayı kapatmak istiyor.'], ['k', 'Herkes kapatmak ister. Kolay olan bu.'], ['a', 'Biz kolay olanı yapmayacağız.']]
  ]
};

DUO.lafarge = {
  chateau: [
    [['a', 'Bu ev bir manastırmış. Duvarlar hâlâ dua kokuyor.'], ['k', 'Bana sadece rutubet kokuyor.'], ['a', 'Ve fare.']],
    [['k', 'Anne gelini suçluyor, gelin kâtibi. Herkes birini suçluyor.'], ['a', 'Biz de kanıta bakacağız. Sadece kanıta.']],
    [['a', 'Marianne hiç ağlamıyor.'], ['k', 'Herkes farklı yas tutar.'], ['a', 'Ya da hiç tutmaz.']]
  ],
  mill: [
    [['k', 'Bu kâtip fazla gülümsüyor.'], ['a', 'Sahtekârlar hep gülümser. Katiller her zaman değil.']]
  ],
  court: [
    [['a', 'Köy doktoru bir şey bulamamış.'], ['k', 'Bulamamak, olmadığı anlamına gelmez.'], ['a', 'Babam da hep öyle derdi.']]
  ],
  cemetery: [
    [['k', 'Mezar açmaktan nefret ederim.'], ['a', 'Ölüler kızmaz Kemal. Sadece anlatır.'], ['k', 'Yine de nefret ederim.']]
  ]
};

DUO.smith = {
  lodging: [
    [['a', 'Banyonun kapısında kilit yok.'], ['k', 'Yeni evli bir kadın kilitsiz banyoda yıkanmış.'], ['a', 'Ve kocası aşağıda org çalıyormuş.']],
    [['k', 'Bu küvete bir yetişkin sığmaz.'], ['a', 'Sığmaz. Ama birinin sığdırması gerekmiş.']]
  ],
  surgery: [
    [['a', 'Ölümden bir gün önce doktora gitmişler.'], ['k', 'Kocası "nöbet geçiriyor" demiş.'], ['a', 'Önce hikâyeyi kuruyor, sonra kazayı.']]
  ],
  insurance: [
    [['k', 'Düğünden üç hafta sonra hayat sigortası.'], ['a', 'Âşık bir koca böyle bir şeyi ilk ay düşünür mü?'], ['k', 'Düşünmez.']]
  ],
  archive: [
    [['a', 'İki yıl önce başka bir şehirde, başka bir gelin.'], ['k', 'Aynı küvet hikâyesi.'], ['a', 'Bir kez kaza olur. İki kez olmaz.']]
  ],
  police: [
    [['k', 'Jüri kanıt ister. Duygu değil.'], ['a', 'O zaman ona kanıt götüreceğiz.']],
    [['a', 'Shaw hiç sesini yükseltmiyor.'], ['k', 'Ezberlemiş adam bağırmaz.']]
  ]
};

DUO.ruxton = {
  ravine: [
    [['k', 'Yüzleri kesmiş. Parmak uçlarını kesmiş.'], ['a', 'Ne yaptığını bilen biri. Bir cerrah eli.'], ['k', 'Ya da bir doktor.']],
    [['a', 'Kimlik yoksa dava yok, diyorlar.'], ['k', 'O zaman kimliği biz bulacağız.']]
  ],
  house: [
    [['a', 'Merdivenin halısı yok.'], ['k', 'Badanacı geliyormuş.'], ['a', 'Badanacı gelmeden halı sökülür mü?']],
    [['k', 'Bu ev fazla temiz.'], ['a', 'Temizlik de bir iz bırakır Kemal.']]
  ],
  hale: [
    [['k', 'Kadın bir şey biliyor.'], ['a', 'Biliyor. Ama bilmek istemiyor.']]
  ],
  police: [
    [['a', 'Rook her gün buraya geliyormuş.'], ['k', 'Masum adam polise bu kadar uğramaz.']]
  ]
};

DUO.mahon = {
  bungalow: [
    [['a', 'Bu evde biri öldü. Duvarlar bile biliyor.'], ['k', 'Ve o adam bir hafta sonra buraya başka bir kadın getirdi.'], ['a', 'Kapının öbür yanında ceset varken.']],
    [['k', 'Kömürlüğe çarpıp ölmüş, öyle mi?'], ['a', 'Bu teneke bir kediyi bile öldürmez.']]
  ],
  station: [
    [['a', 'Bir fiş. Her şey bir emanet fişiyle başladı.'], ['k', 'Kocasından şüphelenen bir kadın, eski bir polis. Ve bir çanta.']]
  ],
  police: [
    [['k', 'Fazla sakin.'], ['a', 'Prova etmiş. Her cümleyi.'], ['k', 'O zaman onu provasında yakalayacağız.']]
  ]
};

DUO.cream = {
  stamford: [
    [['a', 'İki genç kadın, aynı gece, aynı acı.'], ['k', 'Ve biri onlara ilaç diye bir şey verdi.'], ['a', 'Nezaketle. Hep nezaketle.']]
  ],
  pharmacy: [
    [['k', 'Bu raflarda bir mahalleyi öldürecek kadar zehir var.'], ['a', 'Ve defter kimin ne aldığını söylüyor. Yeter ki okuyalım.']]
  ],
  police: [
    [['a', 'Kendi suçunu bize anlatmaya gelmiş.'], ['k', 'Katil değil de dedektif rolü oynuyor.'], ['a', 'O zaman ona sahneyi verelim. Kendini ele verene kadar.']]
  ]
};

DUO.final = {
  police: [
    [['a', 'Gülümsüyor. Yedi vakadır karşımızda hep bu gülümseme vardı.'], ['k', 'Bu sefer gülümsemenin arkasında ne olduğunu göreceğiz.']]
  ],
  upstairs: [
    [['k', 'Bu kapılar hiçbir yere açılmıyor.'], ['a', 'Açılıyor. Sadece geri dönüşü yok.'], ['k', 'Yakın dur. Ayrılmayalım.']]
  ],
  basement: [
    [['a', 'Bu koku.'], ['k', 'Biliyorum. Bir daha konuşmayalım. Sadece bakalım.']]
  ],
  toronto: [
    [['k', 'Komşu kadın bütün gece pencereden bakmış. Kimse sormamış.'], ['a', 'Biz soruyoruz. Geç ama soruyoruz.']]
  ]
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
