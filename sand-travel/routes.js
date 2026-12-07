/*
  Sand Travel rotaları
  --------------------
  Yeni rota eklemek için ROUTES listesine aşağıdaki kalıpta bir nesne ekleyin.
  - id: adres çubuğunda görünür (ör. #erzurum), boşluksuz ve küçük harf
  - cover: images/ klasöründeki kapak görseli (ör. "erzurum/kale-2.webp", yoksa "" bırakın)
  - photos: durağın fotoğrafları, images/ klasörüne göre (isteğe bağlı)
  - credit: fotoğrafın kaynağı (isteğe bağlı)
  - groups: rotanın bölümleri (ör. Şehir içi / Şehir dışı)
  - map: Google Maps'te aranacak yer adı
  - tip: isteğe bağlı, yoksa satırı silin
*/
const ROUTES = [
  {
    id: "erzurum",
    cover: "erzurum/kale-2.webp",
    name: { tr: "Erzurum", en: "Erzurum" },
    region: { tr: "Doğu Anadolu", en: "Eastern Anatolia" },
    title: { tr: "Kale, Medreseler ve Tortum", en: "Citadel, Madrasas and Tortum" },
    summary: {
      tr: "Önce kaleden Taşhan'a uzanan tarihi merkez yürüyerek gezilir; Selçuklu ve İlhanlı medreseleri, kümbetler ve Osmanlı camileri birbirine birkaç dakika mesafededir. Arada cağ kebabı ve kadayıf dolması tadılır. Ardından şehir dışına çıkılıp Palandöken, Tortum Şelalesi ve Gölü ile Uzundere'ye gidilir.",
      en: "Start by walking the historic centre from the citadel to Taşhan; the Seljuk and Ilkhanid madrasas, tombs and Ottoman mosques are only a few minutes apart. Stop for cağ kebab and kadayıf dolması along the way. Then leave the city for Palandöken, Tortum Waterfall and Lake, and Uzundere."
    },
    groups: [
      {
        name: { tr: "Şehir içi", en: "In the city" },
        stops: [
          {
            name: { tr: "Erzurum Kalesi ve Tepsi Minare", en: "Erzurum Citadel and Tepsi Minaret" },
            subtitle: {
              tr: "Erzurum'un Zirvesinde Bin Yıllık Tarih",
              en: "A Thousand Years of History at the Top of Erzurum"
            },
            text: {
              tr: "Erzurum şehir merkezine hakim bir tepede yükselen Erzurum Kalesi, geçmişi MS 5. yüzyıla uzanan köklü bir savunma yapısıdır. Bizans İmparatoru II. Theodosius döneminde yaptırılan, Saltuklu ve Osmanlı dönemlerinde onarımlardan geçen kale, yüzyıllar boyunca İpek Yolu üzerindeki bu stratejik kentin koruyucusu olmuştur.\n\nKalenin iç surları içinde yer alan Tepsi Minare (Erzurum Saat Kulesi) ise kompleksin en dikkat çekici simgesidir. 12. yüzyılda Saltuklu Beyi Ebu'l-Muzaffer Gazi tarafından Kale Mescidi'nin minaresi olarak yaptırılan eser, kesme taş kaidesi ve silindirik tuğla gövdesiyle Anadolu Türk mimarisinin erken dönem başyapıtlarındandır.\n\nZamanla üst kısmının yıkılması ve 19. yüzyılda buraya bir saat eklenmesiyle yapı bugünkü \"Saat Kulesi\" görünümüne kavuşmuştur. Hem minare hem gözetleme kulesi hem de saat kulesi olarak üç farklı işlevi bir arada taşıyan yapı, Anadolu'da nadir görülen örneklerdendir.",
              en: "Rising on a hill that overlooks the centre of Erzurum, Erzurum Citadel is a long-standing defensive structure whose history reaches back to the 5th century AD. Built under the Byzantine Emperor Theodosius II and repaired in the Saltukid and Ottoman eras, the citadel guarded this strategic city on the Silk Road for centuries.\n\nInside the inner walls stands the Tepsi Minaret (Erzurum Clock Tower), the most striking symbol of the complex. Built in the 12th century by the Saltukid ruler Abu'l-Muzaffar Ghazi as the minaret of the Citadel Mosque, it is one of the early masterpieces of Anatolian Turkish architecture, with its cut-stone base and cylindrical brick body.\n\nAfter its upper part collapsed and a clock was added in the 19th century, the structure took on its present \"Clock Tower\" look. Having served as a minaret, a watchtower and a clock tower, it is one of the rare examples of its kind in Anatolia."
            },
            tips: [
              {
                tr: "Manzara: Kale burçları ve Tepsi Minare çevresi, Erzurum ovasını ve Palandöken dağlarını 360 derece izlemek için şehrin en iyi noktasıdır. Özellikle gün batımında eşsiz fotoğraf kareleri yakalayabilirsiniz.",
                en: "View: The citadel ramparts and the area around the Tepsi Minaret are the best spot in the city for a 360-degree view of the Erzurum plain and the Palandöken mountains. Sunset is especially good for photos."
              }
            ],
            photoTips: [
              {
                tr: "Mavi Saat: Gün batımından sonraki 20-30 dakikada surların aydınlatması yanar ama gökyüzü henüz kararmaz. Lacivert gök ile turuncu ışıklı surlar bir arada en etkileyici kareyi verir; birkaç dakika erken gidip yer seçin.",
                en: "Blue hour: In the 20-30 minutes after sunset the wall lighting is on but the sky is not yet dark. Navy sky and orange-lit walls together make the most striking shot; arrive a few minutes early to pick your spot."
              },
              {
                tr: "Gece Çekimi: Işık azaldığında telefonu bir duvara ya da korkuluğa dayayın veya küçük bir tripod kullanın. Telefonun gece modu birkaç saniye sabit durmanızı ister; deklanşöre bastıktan sonra kıpırdamayın.",
                en: "Night shots: As the light fades, rest your phone on a wall or railing, or use a small tripod. Night mode needs you to hold still for a few seconds; don't move after pressing the shutter."
              },
              {
                tr: "Saat Kulesi: Kuleyi alçak bir açıdan, önündeki sur dişleriyle birlikte çekin; dişler kareye derinlik katar. Kule ile surların aynı karede durduğu kemerli girişin önü iyi bir başlangıç noktasıdır.",
                en: "Clock tower: Shoot the tower from a low angle with the crenellations in front of it; they add depth to the frame. The area in front of the arched entrance, where tower and walls line up, is a good starting point."
              },
              {
                tr: "Panorama: Burçlardan Palandöken'e ve ovaya bakan geniş manzarayı panorama moduyla çekin. Telefonu yavaş ve düz bir çizgide çevirin, ufuk çizgisini ekrandaki kılavuz çizgiyle hizalayın.",
                en: "Panorama: From the ramparts, use panorama mode for the wide view towards Palandöken and the plain. Turn the phone slowly in a straight line and keep the horizon on the on-screen guide line."
              }
            ],
            map: "Erzurum Kalesi",
            photos: ["erzurum/kale-1.webp", "erzurum/kale-2.webp", "erzurum/kale-3.webp"],
            credit: "Türkiye Kültür Portalı"
          },
          {
            name: { tr: "Çifte Minareli Medrese", en: "Double Minaret Madrasa" },
            subtitle: {
              tr: "Anadolu Selçuklu Sanatının Taşa İşlenmiş Şaheseri",
              en: "A Masterpiece of Anatolian Seljuk Art Carved in Stone"
            },
            text: {
              tr: "Erzurum'un en tanınmış simgesi olan Çifte Minareli Medrese, 13. yüzyılın sonlarına tarihlenir. Kitabesi olmadığı için yaptıranı ve yapım yılı kesin olarak bilinmez; geleneksel olarak Anadolu Selçuklu Sultanı Alaeddin Keykubat'ın kızı Hüdavent Hatun'a atfedilir. Halk arasında \"Hatuniye Medresesi\" olarak da bilinen bu görkemli yapı, Selçuklu taş işçiliğinin ulaştığı en yüksek estetik seviyeyi gözler önüne serer.\n\nYapının ön cephesindeki taç kapı; çift başlı kartal, hayat ağacı ve ejder figürleriyle bezeli kabartmalarıyla adeta bir sanat galerisini andırır. Taç kapının iki yanında yükselen ve yapıya adını veren firuze çini süslemeli tuğla minareler, Erzurum silüetinin ayrılmaz bir parçasıdır.\n\nKapıdan içeri adım attığınızda sizi iki katlı revaklarla çevrili huzurlu bir açık avlu, dört ana yönde eyvanlar ve geçmişte ilim tahsil edilen 37 öğrenci odası karşılar. Avlunun güney ucunda yer alan, iç mekânı 12 köşeli Hatuniye Türbesi yapının mimari ihtişamını tamamlar. Medrese günümüzde Vakıf Müzesi olarak ziyaretçilere açıktır.",
              en: "The best-known symbol of Erzurum, the Double Minaret Madrasa dates to the late 13th century. As it has no inscription, its founder and exact date are not known for certain; it is traditionally attributed to Hüdavent Hatun, daughter of the Anatolian Seljuk Sultan Alaeddin Keykubat. Also known locally as the \"Hatuniye Madrasa\", this grand building shows Seljuk stone carving at its finest.\n\nThe portal on the main façade, decorated with reliefs of a double-headed eagle, the tree of life and dragons, feels almost like an art gallery. The brick minarets with turquoise tile decoration rising on either side of the portal, which give the building its name, are an inseparable part of Erzurum's skyline.\n\nStep inside and you will find a peaceful open courtyard surrounded by two-storey arcades, iwans on four sides and the 37 rooms where students once studied. At the south end of the courtyard, the Hatuniye Tomb, twelve-sided inside, completes the building's architectural splendour. Today the madrasa is open to visitors as a Foundation Museum."
            },
            tips: [
              {
                tr: "Detayları İnceleyin: Taç kapı üzerindeki, Orta Asya Türk mitolojisiyle ilişkilendirilen hayat ağacı ve çift başlı kartal kabartmalarını yakından incelemeyi ve gün ışığının avluya vurduğu saatlerde fotoğraf çekmeyi unutmayın.",
                en: "Look at the details: Take a close look at the tree of life and double-headed eagle reliefs on the portal, motifs associated with Central Asian Turkic mythology, and take photos when daylight reaches the courtyard."
              }
            ],
            photoTips: [
              {
                tr: "Tek Karede Cephe: Taç kapıyı ve iki minareyi birlikte sığdırmak için merdivenlerin alt basamaklarına inin, telefonu dikey tutup geniş açı (0,5x) lensini kullanın. Ekranı tam ortadan bölecek şekilde simetrik durun.",
                en: "The whole façade: To fit the portal and both minarets, step down to the lowest stairs, hold the phone upright and use the ultra-wide (0.5x) lens. Stand dead centre for a symmetrical frame."
              },
              {
                tr: "Dikey Çizgiler: Geniş açıda yukarı doğru çekince minareler içe doğru eğik görünür. Düzenleme ekranındaki perspektif düzeltme ayarıyla dikey çizgileri doğrultun; bu yüzden kenarlarda biraz boşluk bırakın.",
                en: "Vertical lines: Shooting upwards with a wide lens makes the minarets lean inwards. Straighten them with the perspective tool in your photo editor, so leave a little room around the edges."
              },
              {
                tr: "Kabartmalar: Çift başlı kartal, hayat ağacı ve ejder kabartmalarını 2x-3x yakınlaştırarak çekin. Işığın taşa yandan vurduğu saatlerde oymalar gölge kazanır ve çok daha derin görünür; tam karşıdan gelen ışık oymaları düzleştirir.",
                en: "Reliefs: Use 2x-3x zoom for the double-headed eagle, tree of life and dragon reliefs. When light hits the stone from the side the carving gains shadows and looks much deeper; light from straight ahead flattens it."
              },
              {
                tr: "Çiniler: Minarelerin üst kısmındaki firuze çinileri yakınlaştırarak, gökyüzünü arka plan yapacak şekilde çekin. Mavi gökyüzü ile firuze çini birbirini güzel tamamlar.",
                en: "Tiles: Zoom in on the turquoise tiles at the top of the minarets with the sky as a backdrop. Blue sky and turquoise tile complement each other nicely."
              }
            ],
            map: "Çifte Minareli Medrese Erzurum",
            photos: ["erzurum/medrese-1.webp", "erzurum/medrese-2.webp", "erzurum/medrese-4.webp", "erzurum/medrese-5.webp"],
            credit: "Türkiye Kültür Portalı"
          },
          {
            name: { tr: "Ulu Cami", en: "Grand Mosque (Ulu Cami)" },
            subtitle: {
              tr: "Sekiz Asırlık Maneviyat ve Mimari Zarafet",
              en: "Eight Centuries of Spirituality and Architectural Elegance"
            },
            text: {
              tr: "Erzurum'un en eski ve en büyük tarihi camilerinden biri olan Erzurum Ulu Cami, 1179 yılında Saltuklu Emiri Nasreddin Aslan Mehmet tarafından yaptırılmıştır. Saltuklulara duyulan saygıdan dolayı halk arasında \"Atabey Camisi\" olarak da anılan bu köklü yapı, Erzurum Kalesi ve Çifte Minareli Medrese'nin hemen yanında kentin tarihi kalbini oluşturur.\n\nAnadolu'daki erken dönem çok sütunlu cami mimarisinin en özgün örneklerinden biri olan yapı, mihraba dik uzanan yedi geniş nef ve bu nefleri taşıyan kırk taş payeyle ferah bir ibadet alanı sunar. Caminin en dikkat çekici mimari detayı ise mihrap önündeki Kırlangıç Kubbe'dir. Ahşap kirişlerin bindirme tekniğiyle sekizgen formda üst üste yerleştirilmesiyle oluşturulan bu özgün örtü sistemi, Selçuklu ve Saltuklu yapı sanatının ustalığını yansıtır.\n\nYaklaşık 850 yıllık tarihinde büyük depremler ve çeşitli dönemlerde yiyecek deposu olarak kullanılma gibi zorlu süreçler atlatan cami, yapılan onarımlarla günümüze ulaşmayı başarmıştır. Erzurum'da 16. yüzyıldan beri süren \"Binbir Hatim\" geleneğinin dua törenine ev sahipliği yapan yapı, sade ve vakur atmosferiyle ziyaretçilerine derin bir huzur sunar.",
              en: "One of the oldest and largest historic mosques in Erzurum, the Grand Mosque was built in 1179 by the Saltukid emir Nasreddin Aslan Mehmet. Out of respect for the Saltukids it is also known locally as the \"Atabey Mosque\", and together with Erzurum Citadel and the Double Minaret Madrasa next to it, it forms the historic heart of the city.\n\nOne of the most original examples of early hypostyle mosque architecture in Anatolia, it offers a spacious prayer hall with seven wide aisles running perpendicular to the mihrab, carried by forty stone piers. Its most striking feature is the Kırlangıç Dome in front of the mihrab: an unusual roof made by stacking wooden beams in an octagonal, corbelled pattern, reflecting the skill of Seljuk and Saltukid builders.\n\nIn its roughly 850-year history the mosque survived major earthquakes and periods of use as a food store, and has come down to us through repeated restorations. Host to the closing prayer of Erzurum's \"Binbir Hatim\" (Thousand and One Recitations) tradition, which dates back to the 16th century, it offers visitors a deep sense of calm with its plain and dignified atmosphere."
            },
            tips: [
              {
                tr: "Mimari Detay: İç mekâna girdiğinizde mihrap önündeki katmanlı ahşap Kırlangıç Kubbe'yi ve dış cephedeki farklı dönemlere ait onarım kitabelerini mutlaka inceleyin.",
                en: "Architectural detail: Inside, be sure to look at the layered wooden Kırlangıç Dome in front of the mihrab, and outside, at the repair inscriptions from different periods on the façade."
              },
              {
                tr: "Ziyaret Zamanı: Cami aktif olarak ibadete açıktır; tarihi dokuyu daha sakin bir atmosferde gözlemlemek için namaz vakitleri dışındaki saatleri tercih edebilirsiniz.",
                en: "When to visit: The mosque is in active use for worship; visit outside prayer times to take in the historic interior in a calmer atmosphere."
              }
            ],
            photoTips: [
              {
                tr: "Simetri: Orta nefin tam ekseninde durun; kemerlerin arka arkaya dizilip mihraba doğru küçüldüğü perspektif caminin en güçlü karesidir. Telefonu göğüs hizasında ve yere dik tutun, kılavuz çizgileri açın.",
                en: "Symmetry: Stand on the exact axis of the central aisle; the arches lining up and shrinking towards the mihrab are the mosque's strongest shot. Hold the phone at chest height and upright, with grid lines on."
              },
              {
                tr: "Kırlangıç Kubbe: Kubbenin tam altında durup telefonu yere paralel tutarak yukarı çekin; kubbeyi ekranın ortasına oturtun. Avizenin merkezi ile kubbenin merkezi üst üste geldiğinde kare kusursuz simetrik olur.",
                en: "Kırlangıç Dome: Stand right under the dome and shoot straight up with the phone parallel to the floor, centring the dome on screen. When the chandelier's centre lines up with the dome's, the frame is perfectly symmetrical."
              },
              {
                tr: "Işık: İç mekân loştur; flaş kullanmayın, hem ortamı bozar hem de taşın dokusunu düzleştirir. Telefonu bir payeye dayayıp sabitleyin, gerekirse gece modunu kullanın.",
                en: "Light: The interior is dim; don't use flash, it disturbs the space and flattens the stone texture. Steady your phone against a pier and use night mode if needed."
              },
              {
                tr: "Saygı: İbadet edenleri izinsiz çekmeyin, namaz sırasında fotoğraf çekmeyin ve sessiz modu açın.",
                en: "Respect: Don't photograph worshippers without permission, don't take photos during prayers, and switch your phone to silent."
              }
            ],
            map: "Erzurum Ulu Camii",
            photos: ["erzurum/ulucami-1.webp", "erzurum/ulucami-3.png", "erzurum/ulucami-2.png"],
            credit: "Türkiye Kültür Portalı"
          },
          {
            name: { tr: "Üç Kümbetler", en: "The Three Tombs (Üç Kümbetler)" },
            subtitle: {
              tr: "Anadolu'nun En Görkemli Anıt Mezar Topluluklarından",
              en: "One of Anatolia's Most Magnificent Groups of Tombs"
            },
            text: {
              tr: "Çifte Minareli Medrese'nin hemen güneyinde yer alan Üç Kümbetler, Anadolu'daki Türk-İslam mezar mimarisinin en özgün ve etkileyici örneklerini bir arada sunar. Adı \"Üç Kümbetler\" olarak bilinse de alanda üç ana kümbet ve onlara eşlik eden kare planlı dördüncü bir mezar yapısı bulunur. Farklı yüzyıllarda inşa edilen bu anıt mezarlar, Erzurum'un orta çağdaki tarihî dokusunu günümüze taşıyan sessiz tanıklardır.\n\nTopluluğun en büyüğü ve en dikkat çekicisi, 12. yüzyılın sonlarına tarihlenen ve geleneksel olarak Saltuklu Hükümdarı İzzeddin Saltuk'a atfedilen Emir Saltuk Kümbeti'dir. İki renkli kesme taş işçiliği ve sekizgen gövdesiyle öne çıkan yapının üst kasnağındaki nişlerde birbirine dolanmış ejderler, kartal, yarasa ve tavşan olduğu düşünülen hayvanlar ve boynuzları arasında bir insan başı taşıyan boğa başı gibi figürler yer alır. Eski Türk inanç sistemleriyle İslam sanatının sembolizmini buluşturan bu taş kabartmalar, Anadolu mimarisinde eşine az rastlanan bir detaydır.\n\nEmir Saltuk Kümbeti'nin yanında yükselen ve 13. ile 14. yüzyıllara tarihlenen diğer iki kümbetin kimler adına yapıldığı kesin olarak bilinmemektedir. Silindirik ve çokgen gövde yapıları, konik taş külahları ve kemerli nişleriyle bu anonim kümbetler, Selçuklu ve İlhanlı dönemi taş ustalığının zarafetini yansıtır.",
              en: "Just south of the Double Minaret Madrasa, the Three Tombs bring together some of the most original and striking examples of Turkish-Islamic funerary architecture in Anatolia. Although known as the \"Three Tombs\", the site has three main tombs and a fourth, square-plan tomb beside them. Built in different centuries, these monuments are silent witnesses to Erzurum's medieval past.\n\nThe largest and most striking is the Tomb of Emir Saltuk, dated to the late 12th century and traditionally attributed to the Saltukid ruler İzzeddin Saltuk. Notable for its two-coloured cut stone and octagonal body, its upper drum has niches with figures such as intertwined dragons, an eagle, animals thought to be a bat and a rabbit, and a bull's head with a human head between its horns. Bringing together old Turkic beliefs and Islamic artistic symbolism, these reliefs are a rare detail in Anatolian architecture.\n\nThe other two tombs beside it, dated to the 13th and 14th centuries, are of unknown patrons. With their cylindrical and polygonal bodies, conical stone roofs and arched niches, these anonymous tombs reflect the refinement of Seljuk and Ilkhanid stonework."
            },
            tips: [
              {
                tr: "Kabartmaları Keşfedin: Emir Saltuk Kümbeti'nin üst kasnağındaki nişlerde yer alan hayvan figürlerini ve boğa boynuzları arasındaki insan başı kabartmasını mutlaka yakından inceleyin.",
                en: "Discover the reliefs: Be sure to take a close look at the animal figures in the niches of the upper drum of the Tomb of Emir Saltuk, and at the human head between the bull's horns."
              }
            ],
            photoTips: [
              {
                tr: "Silüet: Kümbetlerin konik külahlarının Palandöken Dağları ile oluşturduğu silüeti yakalamak için sabah veya ikindi güneşinde açık park alanından geniş açıyla çekin.",
                en: "Skyline: To capture the conical roofs against the Palandöken mountains, shoot wide from the open park area in morning or afternoon sun."
              },
              {
                tr: "Üçü Bir Arada: Üç kümbeti tek karede toplamak için biraz uzaklaşın ve hafif çapraz bir açıdan çekin; tam karşıdan çekince kümbetler üst üste biner.",
                en: "All three together: Step back and shoot from a slight diagonal to fit all three tombs; from straight on they overlap."
              },
              {
                tr: "Gökyüzü: Konik külahlar sade bir gökyüzüne karşı en iyi görünür. Kareyi alçaktan kurup arka plandaki binaları kadrajın dışında bırakmaya çalışın.",
                en: "Sky: The conical roofs look best against a plain sky. Shoot from low down to keep the buildings behind out of the frame."
              },
              {
                tr: "Detay: Emir Saltuk Kümbeti'nin cephesindeki hayvan figürlü ve geometrik bezemeleri yakınlaştırarak çekin.",
                en: "Detail: Zoom in on the animal figures and geometric decoration on the façade of the Tomb of Emir Saltuk."
              },
              {
                tr: "Mevsim: Karlı günlerde koyu taş ile beyaz kar arasındaki zıtlık çok güçlüdür; gün batımında ise taş sıcak bir renge bürünür.",
                en: "Season: On snowy days the contrast of dark stone and white snow is striking; at sunset the stone takes on a warm tone."
              }
            ],
            map: "Üç Kümbetler Erzurum",
            photos: ["erzurum/kumbetler-1.webp", "erzurum/kumbetler-2.webp"],
            credit: "Türkiye Kültür Portalı"
          },
          {
            name: { tr: "Yakutiye Medresesi", en: "Yakutiye Madrasa" },
            subtitle: {
              tr: "Erzurum'un Kalbinde Bir İlhanlı Şaheseri",
              en: "An Ilkhanid Masterpiece in the Heart of Erzurum"
            },
            text: {
              tr: "Erzurum şehir merkezinin tam kalbinde, Cumhuriyet Caddesi üzerinde yükselen Yakutiye Medresesi, 1310 yılında İlhanlı Hükümdarı Sultan Olcayto döneminde Gazan Han ve Bolugan Hatun adına Vali Hoca Yakut Gazani tarafından yaptırılmıştır. Bulunduğu ilçeye de adını veren bu görkemli yapı, Anadolu'daki kapalı avlulu medreselerin en etkileyici örneklerindendir.\n\nYapının batı cephesinden dışa taşan anıtsal taç kapısı, taş işçiliğinin en zarif örnekleriyle bezenmiştir. Kapının yan yüzlerindeki nişlerde yer alan karşılıklı aslanlar, kartal ve hayat ağacı kabartmaları, Orta Asya Türk sanatının sembolizmini Erzurum'un kalbine taşır. Cephenin güneybatı köşesinde yükselen tuğla gövdeli minaresi ve yapının arkasındaki kümbeti ise medreseye özgün bir silüet kazandırır.\n\nİç mekâna adım attığınızda sizi üç eyvanlı bir avlu düzeni ve ortada yükselen görkemli mukarnaslı kubbe karşılar. Günümüzde Türk-İslam Eserleri ve Etnografya Müzesi olarak hizmet veren medresede, Türk-İslam sanatına ait eserler ile Erzurum'un geleneksel yaşamını yansıtan etnografik eserler sergilenmektedir.",
              en: "Rising on Cumhuriyet Avenue in the very heart of Erzurum, the Yakutiye Madrasa was built in 1310, during the reign of the Ilkhanid ruler Sultan Öljeitü, by the governor Hoca Yakut Gazani in the name of Ghazan Khan and Bolugan Khatun. This grand building, which also gave its name to the district it stands in, is one of the most impressive examples of covered-courtyard madrasas in Anatolia.\n\nThe monumental portal projecting from the west façade is decorated with some of the finest stone carving. The reliefs in the niches on either side of the portal, with facing lions, an eagle and the tree of life, bring the symbolism of Central Asian Turkic art to the heart of Erzurum. The brick minaret rising at the south-west corner of the façade and the tomb behind the building give the madrasa its distinctive silhouette.\n\nInside, you are greeted by a courtyard with three iwans and a magnificent muqarnas dome rising in the centre. Today the madrasa serves as the Museum of Turkish-Islamic Arts and Ethnography, displaying works of Turkish-Islamic art alongside ethnographic pieces reflecting traditional life in Erzurum."
            },
            tips: [
              {
                tr: "Kabartmaları İnceleyin: Taç kapının yan yüzeylerindeki panolarda yer alan aslan, kartal ve hurma yapraklı hayat ağacı motiflerini yakından incelemeyi unutmayın.",
                en: "Look at the reliefs: Don't miss the lions, eagle and palm-leaved tree of life on the panels on either side of the portal."
              },
              {
                tr: "Müze Koleksiyonu: Avluyu çevreleyen eski öğrenci odalarındaki etnografya bölümünde Erzurum'un geleneksel yaşamını yansıtan eserleri mutlaka gezin.",
                en: "Museum collection: Be sure to visit the ethnography section in the former student rooms around the courtyard, with pieces reflecting traditional life in Erzurum."
              }
            ],
            photoTips: [
              {
                tr: "Çinili Minare: Minarenin geometrik desenli çinilerini yakınlaştırarak, desen kareyi tamamen dolduracak şekilde çekin. Bu tür soyut kareler galeride çok iyi durur.",
                en: "Tiled minaret: Zoom in on the geometric tilework so the pattern fills the whole frame. Abstract shots like this look great in a gallery."
              },
              {
                tr: "Taç Kapı: Taç kapıyı tam karşıdan, simetrik çekin; ardından yaklaşıp kapının iki yanındaki kabartmalara ayrı ayrı odaklanın.",
                en: "Portal: Shoot the portal straight on and symmetrical, then move closer and focus on the reliefs on either side separately."
              },
              {
                tr: "Müze: İçeride fotoğraf ve flaş kurallarını girişte sorun. Vitrinlerde yansımayı azaltmak için telefonu cama yaslayın.",
                en: "Museum: Ask about photo and flash rules at the entrance. To cut reflections on display cases, rest your phone against the glass."
              }
            ],
            map: "Yakutiye Medresesi Erzurum",
            photos: ["erzurum/yakutiye-1.png", "erzurum/yakutiye-2.webp", "erzurum/yakutiye-3.webp", "erzurum/yakutiye-4.webp"]
          },
          {
            name: { tr: "Lala Mustafa Paşa Camii", en: "Lala Mustafa Pasha Mosque" },
            subtitle: {
              tr: "Erzurum'daki İlk Osmanlı Mirası",
              en: "Erzurum's First Ottoman Legacy"
            },
            text: {
              tr: "Erzurum şehir merkezinde, Yakutiye Medresesi'nin hemen yanında yükselen Lala Mustafa Paşa Camii, 1562-1563 yıllarında Kıbrıs Fatihi olarak da bilinen Erzurum Beylerbeyi Lala Mustafa Paşa tarafından yaptırılmıştır. Mimar Sinan'a atfedilen ve onun Erzurum'daki tek eseri olarak kabul edilen bu yapı, Erzurum'da inşa edilen ilk Osmanlı camisi olma özelliğini taşır.\n\nKlasik Osmanlı mimarisinin zarif bir örneği olan yapı, İstanbul'daki Şehzade Camii gibi merkezi kubbeli büyük camilerin daha küçük ölçekli ve yalın bir yorumudur. Dört sekizgen paye üzerine oturan merkezi kubbesi, dört yandaki tonozları ve köşelerdeki küçük kubbeleriyle dengeli bir iç mekân sunar. Kesme taş işçiliğiyle inşa edilen caminin beyaz taş üzerine kırmızı taş bantlarla süslenmiş tek şerefeli minaresi dikkat çeker; pencerelerden süzülen gün ışığı ise içeride dingin ve huzurlu bir atmosfer yaratır.",
              en: "Rising in the centre of Erzurum right next to the Yakutiye Madrasa, the Lala Mustafa Pasha Mosque was built in 1562-1563 by Lala Mustafa Pasha, Governor-General of Erzurum, also known as the conqueror of Cyprus. Attributed to Mimar Sinan and regarded as his only work in Erzurum, it is the first Ottoman mosque built in the city.\n\nAn elegant example of classical Ottoman architecture, it is a smaller and simpler take on great central-domed mosques such as the Şehzade Mosque in Istanbul. Its central dome resting on four octagonal piers, the vaults on four sides and the small domes at the corners create a balanced interior. The single-balcony minaret of white stone decorated with red stone bands stands out, while daylight filtering through the windows gives the interior a calm and peaceful atmosphere."
            },
            tips: [
              {
                tr: "Tarihi Fermanı Görün: Caminin son cemaat yerindeki batı mihrabiyesinde yer alan, Sultan IV. Mehmed'in 1670 tarihli ve Erzurum halkını vergiden muaf tutan mermer kitabesini mutlaka inceleyin.",
                en: "See the historic decree: Don't miss the marble inscription in the west niche of the portico, recording Sultan Mehmed IV's 1670 decree exempting the people of Erzurum from taxes."
              },
              {
                tr: "Şadırvan Detayı: Caminin avlusunda yer alan sekiz köşeli ahşap şadırvanı yakından görmeyi unutmayın.",
                en: "Fountain detail: Take a close look at the octagonal wooden ablution fountain in the mosque's courtyard."
              }
            ],
            photoTips: [
              {
                tr: "Karşılıklı Kare: Yakutiye Medresesi ile karşılıklı durdukları için meydandan geniş açıyla iki yapıyı aynı karede yakalayabilirsiniz.",
                en: "Two in one: As it faces the Yakutiye Madrasa, you can fit both buildings into one wide-angle shot from the square."
              },
              {
                tr: "Kubbe ve Minare: Kubbe ile minareyi alçak bir açıdan, gökyüzüyle birlikte çekin. Minareyi kadrajın bir kenarına yerleştirmek kareyi dengeler.",
                en: "Dome and minaret: Shoot the dome and minaret from a low angle against the sky. Placing the minaret near one edge of the frame balances the shot."
              },
              {
                tr: "Saygı: İç mekânda flaş kullanmayın ve ibadet edenleri izinsiz çekmeyin.",
                en: "Respect: Don't use flash inside and don't photograph worshippers without permission."
              }
            ],
            map: "Lala Mustafa Paşa Camii Erzurum",
            photos: ["erzurum/lalapasa-1.webp", "erzurum/lalapasa-2.webp", "erzurum/lalapasa-3.webp"]
          },
          {
            name: { tr: "Taşhan (Rüstem Paşa Kervansarayı)", en: "Taşhan (Rüstem Pasha Caravanserai)" },
            subtitle: {
              tr: "Oltu Taşının Asırlık Kalbi",
              en: "The Centuries-Old Heart of Oltu Stone"
            },
            text: {
              tr: "Erzurum şehir merkezinde, Cumhuriyet Caddesi üzerinde yer alan Taşhan, 1561 yılında Kanuni Sultan Süleyman'ın sadrazamı Damat Rüstem Paşa tarafından yaptırılmıştır. Kesme taştan inşa edilen sağlam yapısı nedeniyle halk arasında \"Taşhan\" olarak anılan ve \"Rüstem Paşa Bedesteni\" adıyla da bilinen bu tarihi kervansaray, yüzyıllar boyunca İpek Yolu üzerindeki kervanların ve tüccarların buluşma noktası olmuştur.\n\nDikdörtgen bir avlu çevresinde iki katlı olarak düzenlenen yapının ortasında ferah bir açık avlu ve avluyu çevreleyen taş revaklar yer alır. Plan şemasıyla Mimar Sinan'ın Edirne'deki Rüstem Paşa Kervansarayı'nı hatırlatan Taşhan; kemerli kapıları, dükkânları ve sade taş işçiliğiyle döneminin ticari mimarisini günümüze taşır. Bugün Erzurum'un en önemli el sanatı olan Oltu taşı işçiliğinin merkezi konumundadır; avludaki atölyelerde ve dükkânlarda ustaların elinden çıkan tespihler, yüzükler ve geleneksel takılar ziyaretçilerin beğenisine sunulmaktadır.",
              en: "On Cumhuriyet Avenue in the centre of Erzurum, Taşhan was built in 1561 by Damat Rüstem Pasha, grand vizier to Suleiman the Magnificent. Known locally as \"Taşhan\" (the Stone Inn) for its solid cut-stone construction, and also called the \"Rüstem Pasha Bedesten\", this historic caravanserai was for centuries a meeting point for caravans and merchants on the Silk Road.\n\nLaid out on two floors around a rectangular plan, it has a spacious open courtyard surrounded by stone arcades. Its plan recalls Mimar Sinan's Rüstem Pasha Caravanserai in Edirne, and with its arched doorways, shops and plain stonework it carries the commercial architecture of its time into the present. Today it is the centre of oltu stone craft, Erzurum's most important handicraft; prayer beads, rings and traditional jewellery made by craftsmen are sold in the workshops and shops around the courtyard."
            },
            tips: [
              {
                tr: "El İşçiliğini İzleyin: Hanın taş kemerleri altındaki dükkânlarda Oltu taşının ustalar tarafından nasıl işlendiğini yakından izleyebilir, tespih ve takı çeşitlerini doğrudan üreticilerinden temin edebilirsiniz.",
                en: "Watch the craft: In the shops under the stone arches you can watch craftsmen working oltu stone up close, and buy prayer beads and jewellery directly from the makers."
              },
              {
                tr: "Mola Verin: Tarihi avlunun dingin atmosferinde kısa bir çay molası vererek yüzyıllardır süregelen han kültürünü hissedebilirsiniz.",
                en: "Take a break: Stop for a short tea break in the calm of the historic courtyard and get a feel for the centuries-old culture of the inn."
              }
            ],
            photoTips: [
              {
                tr: "Avlu: Üst kat revaklarından avluya doğru çekin; kemerler kareyi doğal bir çerçeve gibi sarar.",
                en: "Courtyard: Shoot down into the courtyard from the upper arcades; the arches frame the shot naturally."
              },
              {
                tr: "Oltu Taşı: Tesbih ve takıları yakından, sade bir zemin önünde çekin. Telefonun makro ya da portre modu taşın parlaklığını öne çıkarır.",
                en: "Oltu stone: Shoot prayer beads and jewellery close up against a plain background. Macro or portrait mode brings out the stone's shine."
              },
              {
                tr: "Ustalar: Atölyede çalışan ustaların el işçiliği çok güzel kareler verir, ama çekmeden önce mutlaka izin isteyin.",
                en: "Craftsmen: Artisans at work make great photos, but always ask permission first."
              }
            ],
            map: "Taşhan Erzurum",
            photos: ["erzurum/tashan-1.webp", "erzurum/tashan-2.png", "erzurum/tashan-3.webp", "erzurum/tashan-4.webp"],
            credit: "Nursen Seval Bilgin (karlı dış cephe)"
          },
          {
            name: { tr: "Oltu Cağ Kebabı", en: "Oltu Cağ Kebab" },
            subtitle: {
              tr: "Odun Ateşinde Asırlık Lezzet Mirası",
              en: "A Centuries-Old Taste Cooked over a Wood Fire"
            },
            text: {
              tr: "Erzurum'un en ünlü gastronomi simgesi olan Oltu Cağ Kebabı, kentin kültürel tarihini sofralara taşıyan coğrafi işaretli bir lezzet mirasıdır. Kökeni Erzurum'un Oltu ve çevre ilçelerindeki yayla kültürüne dayanan bu geleneksel yemek, doğal meralarda beslenen kuzu veya oğlak etinin ustalara has yöntemlerle işlenmesiyle hazırlanır.\n\nAyıklanan etler yalnızca soğan, tuz ve karabiber ile yoğrularak yaklaşık 12 saat dinlendirilir. Büyük bir şişe yatay olarak geçirilen et, taş ya da tuğla ocakta odun ateşinde ağır ağır çevrilerek pişirilir. Dış yüzeyi nar gibi kızaran etten özel bıçağıyla ince dilimler kesilir ve \"cağ\" adı verilen küçük metal şişlere geçirilerek sıcak olarak servis edilir; isteyenlere et şişten çıkarılarak da sunulur.",
              en: "Erzurum's most famous culinary symbol, Oltu Cağ Kebab is a geographically protected dish that brings the city's cultural history to the table. Rooted in the highland pasture culture of Oltu and the surrounding districts of Erzurum, it is made from lamb or kid raised on natural pastures and prepared with methods passed down among master cooks.\n\nThe trimmed meat is kneaded with nothing but onion, salt and black pepper and left to rest for about 12 hours. Threaded onto a large horizontal skewer, it is turned slowly over a wood fire in a stone or brick hearth. Thin slices are cut from the browned outer layer with a special knife, threaded onto small metal skewers called \"cağ\" and served hot; if you prefer, the meat can also be served off the skewer."
            },
            tips: [
              {
                tr: "Sunum ve Eşlikçiler: Cağ kebabını sıcak lavaşa sarıp yanında közlenmiş biber, domates, taze soğan ve buz gibi ayranla birlikte tüketerek geleneksel tadımı tamamlayabilirsiniz.",
                en: "Sides: Wrap the kebab in warm lavash and enjoy it with roasted peppers, tomatoes, spring onions and ice-cold ayran for the traditional experience."
              },
              {
                tr: "Servis Ritmi: Etin soğumaması için siparişinizi toplu vermek yerine, masaya tek tek ve sıcak olarak gelen cağlarla ilerlemek lezzet deneyimini artırır.",
                en: "Serving rhythm: Rather than ordering everything at once, let the skewers come to the table one at a time, hot, so the meat never gets cold."
              }
            ],
            photoTips: [
              {
                tr: "Hazırlık Anı: Kebap yatay ocakta dönerken ya da usta şişe dizerken çekin; hareket ve ateş kareye hayat katar.",
                en: "In the making: Shoot while the kebab turns on the horizontal grill or the cook threads the skewer; movement and fire bring the shot to life."
              },
              {
                tr: "Masada: Şişi tabağa sıyırdığı anı yakalamak için seri çekim (burst) modunu kullanın.",
                en: "At the table: Use burst mode to catch the moment the meat is slid off the skewer onto your plate."
              },
              {
                tr: "Işık: Mümkünse pencere kenarına oturun; yandan gelen doğal ışık yemeği iştah açıcı gösterir. Flaştan kaçının, yemeği soluk ve düz gösterir.",
                en: "Light: Sit by a window if you can; soft side light makes food look appetising. Avoid flash, it makes food look pale and flat."
              }
            ],
            map: "cağ kebabı Erzurum",
            photos: ["erzurum/cag-1.png", "erzurum/cag-2.png"]
          },
          {
            name: { tr: "Kadayıf Dolması", en: "Kadayıf Dolması" },
            subtitle: {
              tr: "Çıtır Dokusuyla Erzurum Sofralarının Tatlı Finali",
              en: "The Crispy Sweet Finale of Erzurum's Table"
            },
            text: {
              tr: "Erzurum mutfağının en sevilen coğrafi işaretli tatlısı olan Kadayıf Dolması, kentin misafirperverliğini ve geleneksel sofra kültürünü yansıtan eşsiz bir lezzettir. Geçmişi eskiye dayanan bu tatlı, incecik tel kadayıfın ustalıkla sarılıp kızartılmasıyla hazırlanır ve özellikle cağ kebabı ziyafetlerinin vazgeçilmez tamamlayıcısıdır.\n\nHazırlık aşamasında taze tel kadayıfın içine bol miktarda iri çekilmiş ceviz içi yerleştirilir ve yaprak sarma gibi sıkıca rulo yapılır. Ardından çırpılmış yumurtaya bulanarak kızgın yağda altın sarısı rengini alana kadar kızartılan kadayıf dolmaları, hiç bekletilmeden önceden hazırlanmış soğuk şerbetin içine bırakılır. Bu özel pişirme tekniği sayesinde tatlı, dışının çıtırlığını korurken iç kısmında yumuşak ve şerbetli bir doku sunar.",
              en: "Erzurum's best-loved geographically protected dessert, Kadayıf Dolması reflects the city's hospitality and traditional table culture. With a long history, it is made by skilfully rolling and frying fine shredded kadayıf pastry, and it is the essential finale to a cağ kebab feast.\n\nPlenty of coarsely ground walnuts are placed on fresh shredded kadayıf, which is then rolled up tightly like stuffed vine leaves. The rolls are dipped in beaten egg, fried in hot oil until golden, and dropped straight into cold syrup prepared in advance. This technique keeps the outside crisp while the inside stays soft and syrupy."
            },
            tips: [
              {
                tr: "Tadım Dengesi: Kadayıf dolmasının en ideal hali dışı çıtır, içi ise tam kıvamında şerbet çekmiş olanıdır; yanında sade kaymak veya bir bardak demli Erzurum çayıyla tadını dengeleyebilirsiniz.",
                en: "Balance: At its best, kadayıf dolması is crisp outside and just syrupy enough inside; balance it with plain clotted cream (kaymak) or a glass of strong Erzurum tea."
              },
              {
                tr: "Taze Tüketim: Tatlıyı kızartıldıktan ve şerbetlendikten kısa bir süre sonra taze olarak tüketmek, hamurlaşmadan o meşhur çıtır dokuyu deneyimlemenizi sağlar.",
                en: "Eat it fresh: Having it shortly after it is fried and soaked in syrup lets you enjoy the famous crunch before it turns soggy."
              }
            ],
            photoTips: [
              {
                tr: "Açı: Tatlıyı yukarıdan değil, hafif yandan ve yakından çekin; rulo formu ve tel dokusu böyle daha iyi görünür.",
                en: "Angle: Shoot the dessert close up from a slight side angle rather than from above; the roll shape and strands show better this way."
              },
              {
                tr: "Kesit: Cevizli iç dolguyu göstermek için bir dilimini ikiye ayırıp kesit yüzünü kameraya çevirin.",
                en: "Cross-section: Cut one in half and turn the cut side to the camera to show the walnut filling."
              },
              {
                tr: "Işık: Şerbetin parlaklığını yakalamak için yandan gelen doğal ışığı kullanın; flaş şerbette sert yansımalar yapar.",
                en: "Light: Use natural side light to catch the shine of the syrup; flash causes harsh reflections on it."
              }
            ],
            map: "kadayıf dolması Erzurum",
            photos: ["erzurum/kadayif-1.webp", "erzurum/kadayif-2.png"]
          }
        ]
      },
      {
        name: { tr: "Şehir dışı", en: "Out of the city" },
        stops: [
          {
            name: { tr: "Palandöken", en: "Palandöken" },
            subtitle: {
              tr: "Türkiye'nin Zirvesinde Beyaz Macera",
              en: "A White Adventure at the Top of Türkiye"
            },
            text: {
              tr: "Erzurum şehir merkezinin hemen güneyinde yükselen Palandöken Dağları, 3.176 metrelik Büyük Ejder Tepesi ve ünlü \"toz kar\" kalitesiyle Türkiye'nin en önemli kış turizmi merkezlerinden biridir. Kuru ve soğuk karasal iklimin kazandırdığı kristal kar yapısı kayakçılara keyifli bir kayma deneyimi sunarken; aralıktan nisana kadar süren uzun kayak sezonu kış sporları tutkunları için kesintisiz bir rota oluşturur.\n\nFarklı zorluk seviyelerine hitap eden çok sayıda pisti, Ejder Tepesi'nden başlayan 12 kilometreyi aşan kesintisiz iniş parkuru ve aydınlatmalı gece kayağı pistleriyle Palandöken, hem profesyonel sporculara hem de kayak yapmayı yeni öğrenenlere hitap eder. Şehir merkezine yaklaşık 5-7 kilometre, havalimanına ise yaklaşık 15 kilometre mesafede yer alması, onu şehre en yakın kayak merkezlerinden biri yapar.",
              en: "Rising just south of Erzurum, the Palandöken Mountains, with the 3,176-metre Büyük Ejder Peak and their famous \"powder snow\", are among Türkiye's most important winter tourism centres. The dry, crystalline snow created by the cold, dry continental climate makes for great skiing, and the long season from December to April offers winter sports fans a reliable destination.\n\nWith many runs for every level, an uninterrupted descent of more than 12 kilometres starting from Ejder Peak and floodlit runs for night skiing, Palandöken suits both professionals and beginners. Just 5-7 kilometres from the city centre and about 15 kilometres from the airport, it is one of the ski resorts closest to a city."
            },
            tips: [
              {
                tr: "Zirve ve Gece Kayağı: Gondol ve telesiyejlerle Ejder Tepesi'ne çıkarak Erzurum ovasının panoramik manzarasını izleyebilir; akşam saatlerinde ise ışıklandırılan pistlerde gece kayağı deneyimi yaşayabilirsiniz.",
                en: "Summit and night skiing: Take the gondola and chairlifts up to Ejder Peak for a panoramic view of the Erzurum plain, and in the evening try night skiing on the floodlit runs."
              },
              {
                tr: "Kayak Dışı Aktiviteler: Kayak veya snowboard yapmıyorsanız bile kızak, kar motoru turları ve seyir noktalarında sıcak içecekler eşliğinde kış atmosferinin tadını çıkarabilirsiniz.",
                en: "Beyond skiing: Even if you don't ski or snowboard, you can enjoy the winter atmosphere with sledging, snowmobile tours and hot drinks at the viewpoints."
              }
            ],
            photoTips: [
              {
                tr: "Kar ve Pozlama: Karlı karelerde telefon sahneyi fazla parlak sanıp karartır ve kar gri çıkar. Ekrana dokunup güneş simgesini biraz yukarı kaydırarak pozlamayı artırın (+0,7 / +1).",
                en: "Snow and exposure: In snowy scenes the phone thinks the scene is too bright and darkens it, turning snow grey. Tap the screen and slide the sun icon up a little to raise exposure (+0.7 / +1)."
              },
              {
                tr: "Manzara: Teleferikten ya da üst istasyondan, gün batımında şehre doğru çekin. Teleferik camında yansımayı önlemek için telefonu cama yaslayın.",
                en: "View: Shoot towards the city at sunset from the cable car or top station. Rest your phone against the cable-car window to avoid reflections."
              },
              {
                tr: "Hareket: Kayakçıları yakalamak için seri çekim modunu kullanın ve kişiyi kadrajın hareket yönünde boşluk bırakacak şekilde yerleştirin.",
                en: "Action: Use burst mode for skiers and leave space in the frame in the direction they are moving."
              },
              {
                tr: "Pil: Soğukta pil hızlı biter; telefonu iç cebinizde taşıyın ve yedek şarj aleti bulundurun.",
                en: "Battery: Batteries drain fast in the cold; keep your phone in an inside pocket and carry a power bank."
              }
            ],
            map: "Palandöken Kayak Merkezi",
            photos: ["erzurum/palandoken-1.webp", "erzurum/palandoken-2.png", "erzurum/palandoken-3.webp", "erzurum/palandoken-4.webp"]
          },
          {
            name: { tr: "Tortum Şelalesi ve Tortum Gölü", en: "Tortum Waterfall and Lake Tortum" },
            subtitle: {
              tr: "Doğu Anadolu'nun Doğa Harikası",
              en: "A Natural Wonder of Eastern Anatolia"
            },
            text: {
              tr: "Erzurum şehir merkezinin yaklaşık 100 kilometre kuzeyinde, Uzundere ilçesi sınırları içinde yer alan Tortum Şelalesi, Türkiye'nin en etkileyici doğal anıtlarından biridir. Yaklaşık 300 yılı aşkın bir süre önce Kemerli Dağı'ndan kopan dev bir heyelan kütlesinin vadiyi kapatmasıyla önce Tortum Gölü oluşmuş, göl sularının bu doğal seti aşarak dökülmesiyle de Tortum Şelalesi meydana gelmiştir.\n\nYaklaşık 21-22 metre genişliğe ve 48 metre yüksekliğe sahip olan şelale, döküldüğü noktada derin bir \"dev kazanı\" oluştururken, güneş ışığının su zerrecikleriyle buluştuğu anlarda ziyaretçilerine gökkuşağı manzaraları sunar. Hemen güneyinde, bir \"sakin şehir\" (Cittaslow) olan Uzundere ile Tortum ilçeleri arasında uzanan Tortum Gölü ise zümrüt yeşili suları ve dik yamaçlarıyla bölgeye eşsiz bir huzur katar.",
              en: "About 100 kilometres north of Erzurum, in the Uzundere district, Tortum Waterfall is one of Türkiye's most impressive natural monuments. Over 300 years ago a huge landslide from Mount Kemerli blocked the valley and created Lake Tortum; the lake's water spilling over this natural dam formed the waterfall.\n\nAbout 21-22 metres wide and 48 metres high, the waterfall carves a deep plunge pool where it lands, and when sunlight meets the spray it treats visitors to rainbows. Just to the south, between Uzundere, a Cittaslow (\"slow city\"), and Tortum, Lake Tortum adds a unique calm to the area with its emerald water and steep slopes."
            },
            tips: [
              {
                tr: "En İyi Dönem: Karların erimesiyle su debisinin zirveye ulaştığı mayıs ve haziran ayları, şelalenin en görkemli halini görmek için en ideal dönemdir. Yaz ortasından itibaren hidroelektrik santrali kullanımı ve mevsimsel şartlar nedeniyle su akışı azalabilmektedir.",
                en: "Best time: May and June, when snowmelt brings the flow to its peak, are the best months to see the waterfall at its grandest. From midsummer the flow can drop because of the hydroelectric plant and seasonal conditions."
              },
              {
                tr: "Seyir Noktaları: Merdivenleri takip ederek şelalenin alt kısmındaki izleme balkonuna inebilir, suyun gücünü ve serinliğini yakından hissedebilirsiniz.",
                en: "Viewpoints: Follow the stairs down to the viewing balcony at the bottom of the falls to feel the power and coolness of the water up close."
              }
            ],
            photoTips: [
              {
                tr: "İpeksi Su: Suyu ipek gibi akıyor göstermek için tripod veya sabit bir yüzey kullanın. iPhone'da Canlı Fotoğraf açıkken çekip efektlerden \"Uzun Pozlama\"yı seçmek aynı etkiyi verir.",
                en: "Silky water: Use a tripod or a steady surface to make the water look like silk. On iPhone, shoot a Live Photo and choose the \"Long Exposure\" effect for the same result."
              },
              {
                tr: "Ölçek: Şelalenin büyüklüğünü göstermek için seyir terasındaki bir insanı ya da korkuluğu kadraja dahil edin.",
                en: "Scale: Include a person or the railing on the viewing terrace to show how big the waterfall is."
              },
              {
                tr: "Gökkuşağı: Güneşli günlerde su zerreciklerinde gökkuşağı oluşabilir; güneşi arkanıza alarak bakın.",
                en: "Rainbow: On sunny days a rainbow can form in the spray; look for it with the sun behind you."
              },
              {
                tr: "Lens: Şelaleye yakınken su zerrecikleri lensi ıslatır; her kareden önce lensi yumuşak bir bezle silin.",
                en: "Lens: Spray wets the lens near the falls; wipe it with a soft cloth before each shot."
              }
            ],
            map: "Tortum Şelalesi",
            photos: ["erzurum/tortum-1.webp", "erzurum/tortum-2.webp", "erzurum/tortum-3.webp"]
          },
          {
            name: { tr: "Uzundere", en: "Uzundere" },
            subtitle: {
              tr: "Doğu Anadolu'nun Huzur Dolu Sakin Şehri",
              en: "Eastern Anatolia's Peaceful Slow City"
            },
            text: {
              tr: "Erzurum şehir merkezinin kuzeyinde, Tortum Çayı vadisinin eşsiz doğası içinde yer alan Uzundere, 2016 yılında uluslararası Cittaslow (Sakin Şehir) ağına katılarak Türkiye'nin 11. sakin kenti unvanını almıştır. Mikroklima iklimi, zengin bitki örtüsü, geleneksel taş ve ahşap dokusuyla ilçe, Erzurum'un diğer bölgelerinden ayrılan yemyeşil bir vahayı andırır.\n\nDoğal güzellikleri kadar köklü tarihiyle de öne çıkan Uzundere; Türkiye'nin en görkemli şelalelerinden Tortum Şelalesi, zümrüt yeşili sularıyla Tortum Gölü ve Tortum Gölü havzasından sızan sulardan oluşan irili ufaklı yedi gölüyle Yedigöller ile doğa tutkunlarına benzersiz rotalar sunar. Tarih meraklıları için ise 10. yüzyılda (963-973) Gürcü Bagratlı döneminde inşa edilen görkemli Öşvank Kilisesi (Öşk Manastırı) ve Tortum Çayı vadisine bakan sarp kayalıklar üzerinde yükselen Engüzekkapı Kalesi, ilçenin çok katmanlı kültürel mirasını gözler önüne serer.",
              en: "North of Erzurum, set in the striking nature of the Tortum River valley, Uzundere joined the international Cittaslow network in 2016, becoming Türkiye's 11th \"slow city\". With its microclimate, rich vegetation and traditional stone and timber buildings, the district feels like a green oasis, quite different from the rest of Erzurum.\n\nKnown as much for its history as for its nature, Uzundere offers nature lovers unique routes: Tortum Waterfall, one of Türkiye's grandest, the emerald waters of Lake Tortum, and Yedigöller, seven small lakes formed by water seeping from the Lake Tortum basin. For history lovers, the magnificent Oshki Church (Öşvank), built in the 10th century (963-973) under the Georgian Bagratids, and Engüzekkapı Castle on the steep cliffs above the Tortum valley reveal the district's many-layered heritage."
            },
            tips: [
              {
                tr: "Doğa ve Macera: Tortum Gölü ve Çayı'nda kano ve rafting gibi su sporlarını deneyimleyebilir; Tortum Gölü Fiyort Park Cam Seyir Terası'ndan vadinin panoramik manzarasını izleyebilirsiniz.",
                en: "Nature and adventure: Try water sports such as canoeing and rafting on Lake Tortum and the Tortum River, and take in the panoramic valley view from the Lake Tortum Fjord Park Glass Viewing Terrace."
              },
              {
                tr: "En İyi Zaman: Bahar aylarında şelalenin ve yaylaların canlandığı, sonbaharda ise vadinin sarı ve kızıl tonlara büründüğü dönemler fotoğraf ve doğa yürüyüşleri için en ideal zamanlardır.",
                en: "Best time: Spring, when the waterfall and highland pastures come alive, and autumn, when the valley turns yellow and red, are the best times for photos and hiking."
              }
            ],
            photoTips: [
              {
                tr: "Vadi: Yol kenarındaki yüksek noktalardan vadiyi ve Tortum Gölü'nü birlikte çekin; kıvrılan yol ya da nehir kareye derinlik katar.",
                en: "Valley: From high points along the road, shoot the valley together with Lake Tortum; a winding road or river adds depth."
              },
              {
                tr: "Rafting: Botları yakalamak için seri çekim modunu kullanın; suyun en çok köpürdüğü noktaları seçin. Kendiniz rafting yapıyorsanız su geçirmez kılıf kullanın.",
                en: "Rafting: Use burst mode for the boats and choose the spots where the water foams most. If you're rafting yourself, use a waterproof case."
              },
              {
                tr: "Işık: Vadide gün ortasında ışık serttir; sabah erken ya da akşamüstü renkler çok daha yumuşak olur.",
                en: "Light: Midday light in the valley is harsh; early morning or late afternoon gives much softer colours."
              }
            ],
            map: "Uzundere Erzurum",
            photos: ["erzurum/uzundere-1.webp", "erzurum/uzundere-2.webp"]
          }
        ]
      }
    ]
  }
];
