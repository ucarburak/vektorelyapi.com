// Yayın kopyası: tools/build.js üretir, taslaklar çıkarılmıştır.
window.NOTES = [
 {
  "slug": "su-tutan-yapilarda-hidrodinamik-etkiler",
  "date": "2026-11-20",
  "cat": "water",
  "image": {
   "src": "suluq-tank-2.jpg",
   "fit": "contain",
   "alt": {
    "tr": "Suluq Temiz Su Deposu hesap modeli",
    "en": "Suluq Clean Water Reservoir analysis model"
   }
  },
  "related": "suluq-temiz-su-tanki",
  "title": {
   "tr": "Su Tutan Yapılarda Hidrodinamik Etkiler",
   "en": "Hydrodynamic Effects in Water-Retaining Structures"
  },
  "summary": {
   "tr": "Deprem sırasında hazne içindeki suyun yapıya aktardığı ek kuvvetlere genel bir bakış.",
   "en": "A general look at the additional forces the contained water transfers to a tank during an earthquake."
  },
  "body": {
   "tr": [
    "Su depoları, arıtma havuzları ve hazneler yalnızca içindeki suyun ağırlığını ve hidrostatik basıncını taşıyan yapılar değildir. Deprem sırasında hazne içindeki su da harekete geçer ve yapıya ek kuvvetler aktarır. Bu etkiler hidrodinamik etkiler olarak adlandırılır.",
    "## İki Bileşen: İtkisel ve Çalkalanma Etkileri",
    "Suyun davranışı genel olarak iki bileşenle ele alınır. Suyun bir kısmı hazneyle birlikte hareket eder ve perdelere ani bir basınç uygular; bu itkisel (impulsive) etkidir. Serbest yüzeye yakın kısım ise daha uzun periyotla çalkalanır; bu da çalkalanma (konvektif) etkisidir.",
    "Çalkalanma, perdelere ve temele gelen kuvvetlerin yanı sıra su yüzeyinde dalgalanma oluşturur. Bu dalgalanma, haznede bırakılacak hava payını ve varsa örtü tasarımını ilgilendirir.",
    "## Etkiyi Belirleyen Etkenler",
    "Hidrodinamik etkilerin büyüklüğü haznenin boyutlarına ve biçimine, su derinliğine, zemin koşullarına ve yapının bulunduğu bölgenin deprem tehlikesine bağlıdır. ACI 350.3 gibi su tutan yapılara özgü yönetmelikler, bu etkilerin tasarımda nasıl hesaba katılacağını tarif eder.",
    "Vektörel Yapı olarak su tutan yapıların statik projelerinde hidrodinamik etkileri, projenin yerine ve şartnamesine göre ilgili yönetmeliklerle birlikte değerlendiriyoruz. Görseldeki model, Libya'daki Suluq Temiz Su Deposu'na (20.000 m³) aittir."
   ],
   "en": [
    "Water tanks, treatment basins and reservoirs carry more than the weight and hydrostatic pressure of the water they hold. During an earthquake, the contained water also moves and transfers additional forces to the structure. These are known as hydrodynamic effects.",
    "## Two Components: Impulsive and Convective",
    "The behaviour of the water is generally considered in two parts. Part of the water moves together with the tank and exerts a sudden pressure on the walls: the impulsive component. The water near the free surface sloshes with a longer period: the convective component.",
    "Sloshing adds forces on the walls and foundation, and it also produces waves at the surface. These waves affect the freeboard provided in the tank and, where there is one, the design of the roof.",
    "## What Governs the Effects",
    "The magnitude of hydrodynamic effects depends on the tank's dimensions and shape, the water depth, the ground conditions and the seismic hazard of the site. Codes specific to water-retaining structures, such as ACI 350.3, set out how these effects are taken into account in design.",
    "At Vektörel Yapı, we consider hydrodynamic effects in the structural design of water-retaining structures using the codes that apply to each project's location and specification. The model shown is from the Suluq Clean Water Reservoir (20,000 m³) in Libya."
   ]
  }
 },
 {
  "slug": "tbdy-2018-statik-projeye-nasil-yansir",
  "date": "2026-11-20",
  "updated": "2026-12-07",
  "cat": "rc",
  "image": {
   "src": "sakran-2.jpg",
   "fit": "contain",
   "alt": {
    "tr": "Aliağa Şakran konut projesi betonarme hesap modeli",
    "en": "Aliağa Şakran residential building, reinforced concrete analysis model"
   }
  },
  "related": "aliaga-sakran-konut",
  "title": {
   "tr": "TBDY 2018 Deprem Yönetmeliği Statik Projeye Nasıl Yansır?",
   "en": "TBDY 2018 Turkish Building Earthquake Code: How It Shapes Structural Design"
  },
  "summary": {
   "tr": "Türkiye Bina Deprem Yönetmeliği'nin (TBDY 2018) statik projede belirlediği kararlara genel bir bakış: deprem tehlikesi, zemin, bina sınıfları, taşıyıcı sistem ve mevcut binalar.",
   "en": "A general overview of how the Turkish Building Earthquake Code (TBDY 2018) shapes structural design: seismic hazard, ground conditions, building classes, structural systems and existing buildings."
  },
  "body": {
   "tr": [
    "Türkiye Bina Deprem Yönetmeliği, kısa adıyla TBDY 2018, 18 Mart 2018'de Resmî Gazete'de yayımlandı ve 1 Ocak 2019'da yürürlüğe girdi. 2007 tarihli Deprem Bölgelerinde Yapılacak Binalar Hakkında Yönetmelik'in yerini aldı. Bugün yeni bir binanın deprem hesabı da, mevcut bir binanın değerlendirilmesi de bu yönetmeliğe göre yapılıyor; betonarme tasarım kurallarında TS 500 ile birlikte kullanılıyor. Bu notta yönetmeliğin bir statik projeye nerelerde dokunduğunu genel hatlarıyla anlatıyoruz.",
    "## Deprem Tehlikesi Artık Konuma Göre Belirleniyor",
    "Eski yönetmelikte ülke beş deprem bölgesine ayrılmıştı ve aynı bölgedeki yapılar için aynı tehlike esas alınıyordu. TBDY 2018 ile bu yaklaşım değişti. Tasarımda kullanılan deprem etkileri artık AFAD'ın Türkiye Deprem Tehlike Haritası'ndan, yapının koordinatlarına göre alınıyor. Bu yüzden birbirine yakın iki parselde bile tasarım değerleri farklı çıkabiliyor.",
    "## Zemin Koşulları",
    "Yapının oturduğu zemin, deprem kuvvetlerinin büyüklüğünü doğrudan etkiler. Zemin etüdü raporu bu yüzden statik projenin ilk girdilerinden biridir; temel sistemini seçerken de belirleyici olur.",
    "## Bina Sınıfları: BKS, DTS ve BYS",
    "Yönetmelik her binayı üç ayrı sınıfla tanımlar. Bina Kullanım Sınıfı (BKS) binanın ne amaçla kullanılacağına bakar. Deprem Tasarım Sınıfı (DTS), kullanım sınıfını konumun deprem tehlikesiyle birlikte değerlendirir. Bina Yükseklik Sınıfı (BYS) ise binanın yüksekliğine göre belirlenir. Hangi hesap yönteminin uygulanacağı, taşıyıcı sistemden ne kadar süneklik beklendiği ve hangi sistem türlerinin kullanılabileceği bu üç sınıfa göre ortaya çıkar.",
    "## Taşıyıcı Sistem Seçimi",
    "Çerçeveli bir sistem mi, perdeli bir sistem mi, yoksa ikisinin birlikte çalıştığı bir sistem mi kullanılacağı bu sınıflar içinde değerlendirilir. Seçimde binanın kullanımı, açıklıklar ve mimari düzen de rol oynar.",
    "## Projeye Yansıması",
    "Bütün bu kararlar sonunda kolon ve perde boyutlarında, donatı miktarlarında ve detaylarda karşılık bulur. Yönetmelik ayrıca yapının deprem sırasında ne kadar yer değiştireceğini ve planda ya da düşeyde düzensizlik olup olmadığını kontrol eder. Mimari proje ile statik proje erken aşamada birlikte ele alındığında bu kontrolleri daha dengeli bir taşıyıcı sistemle sağlamak mümkün olur.",
    "## Betonarme ve Çelik Binalar",
    "Betonarme binalara ilişkin deprem tasarım kuralları yönetmeliğin 7. bölümünde, çelik binalara ilişkin kurallar ise 9. bölümünde yer alır. Çelik yapılarda eleman ve birleşim tasarımı, bu kurallarla birlikte ÇYTHYE 2018'e göre yapılır.",
    "## Mevcut Binalar: Performans Değerlendirmesi ve Güçlendirme",
    "Yönetmeliğin 15. bölümü mevcut binalarla ilgilidir. Değerlendirme, binanın bugünkü durumunu yerinde incelemekle başlar. Toplanan bilgilerle bir hesap modeli kurulur ve binanın hedeflenen performansı sağlayıp sağlamadığına bakılır. Sağlamıyorsa güçlendirme projesi de aynı bölümün kurallarına göre hazırlanır.",
    "## Su Tutan Yapılar",
    "Arıtma tesislerindeki havuzlar ve depolar gibi su tutan yapılarda deprem hesabı bir binanınkinden farklıdır. Deprem sırasında suyun perdelere yaptığı ek basınçlar, yani hidrodinamik basınçlar, ayrıca hesaplanır. Bu konuyu Teknik Notlar bölümündeki ayrı yazılarımızda anlattık.",
    "Vektörel Yapı olarak betonarme yapıların statik projelerini TBDY 2018 ve TS 500'e göre hazırlıyor, mevcut yapılarda performans analizi ve güçlendirme projeleri yürütüyoruz. Görseldeki model, Aliağa'daki Şakran konut projesine aittir."
   ],
   "en": [
    "TBDY 2018 (Türkiye Bina Deprem Yönetmeliği), the Turkish Building Earthquake Code, was published in the Official Gazette on 18 March 2018 and came into force on 1 January 2019, replacing the 2007 Turkish seismic code. Today it governs both the seismic design of new buildings and the assessment of existing ones in Türkiye, and it is used alongside TS 500 for reinforced concrete design. This note outlines where the code touches a structural design.",
    "## Seismic Hazard Is Now Defined by Location",
    "The previous code divided the country into five seismic zones, and buildings in the same zone were designed for the same hazard. TBDY 2018 changed this. Design seismic actions are now taken from the AFAD Turkish Earthquake Hazard Map using the coordinates of the site, so two plots close to each other can still end up with different design values.",
    "## Ground Conditions",
    "The ground a building sits on directly affects the size of the earthquake forces. That makes the geotechnical report one of the first inputs to a structural design, and it also drives the choice of foundation system.",
    "## Building Classes: BKS, DTS and BYS",
    "The code describes every building through three classes. The Building Importance Class (BKS) looks at how the building will be used. The Seismic Design Class (DTS) combines that class with the seismic hazard of the site. The Building Height Class (BYS) depends on the height of the building. Together they decide which analysis method applies, how much ductility is expected of the structural system and which system types may be used.",
    "## Choosing the Structural System",
    "Whether to use frames, shear walls or a combination of the two is decided within these classes. The building's use, its spans and the architectural layout also play a part in the choice.",
    "## Effect on the Design",
    "All of these decisions end up in the sizes of columns and walls, the amount of reinforcement and the detailing. The code also checks how far the structure will move sideways during an earthquake and whether it has irregularities in plan or elevation. When the architectural and structural designs are developed together from an early stage, these checks can be met with a more balanced structural system.",
    "## Reinforced Concrete and Steel Buildings",
    "The seismic design rules for reinforced concrete buildings are in Chapter 7 of the code, and those for steel buildings in Chapter 9. In steel structures, members and connections are designed to these rules together with the Turkish steel design code (ÇYTHYE 2018).",
    "## Existing Buildings: Performance Assessment and Strengthening",
    "Chapter 15 deals with existing buildings. The assessment begins with an on-site survey of the building's current condition. An analysis model is built from what is found and used to check whether the building meets its target performance. If it does not, the strengthening design is prepared under the same chapter.",
    "## Water-Retaining Structures",
    "The seismic design of water-retaining structures, such as the basins and tanks of treatment plants, differs from that of buildings. The additional pressures the water exerts on the walls during an earthquake, known as hydrodynamic pressures, are calculated separately. We cover this in separate articles in our Technical Notes.",
    "At Vektörel Yapı, we prepare the structural design of reinforced concrete buildings to TBDY 2018 and TS 500, and carry out performance assessment and strengthening projects for existing buildings. The model shown is from the Şakran residential building in Aliağa."
   ]
  }
 },
 {
  "slug": "celik-depo-ve-atolye-yapilarinda-tasiyici-sistem",
  "date": "2026-11-20",
  "cat": "steel",
  "image": {
   "src": "novart-2.jpg",
   "fit": "contain",
   "alt": {
    "tr": "Novart atölye yapısı çelik hesap modeli",
    "en": "Novart workshop building steel analysis model"
   }
  },
  "related": "novart-atolye",
  "title": {
   "tr": "Çelik Depo ve Atölye Yapılarında Taşıyıcı Sistem Seçenekleri",
   "en": "Structural System Options for Steel Warehouses and Workshops"
  },
  "summary": {
   "tr": "Depo, atölye ve benzeri tek katlı çelik yapılarda taşıyıcı sistemi belirleyen etkenlere genel bir bakış.",
   "en": "A general look at what determines the structural system of single-storey steel buildings such as warehouses and workshops."
  },
  "body": {
   "tr": [
    "Depo, atölye, üretim binası ve tarım yapıları gibi tek katlı çelik yapılar, geniş açıklıkları kısa sürede geçebildiği için sıkça tercih edilir. Bu yapılarda taşıyıcı sistemin seçimi; yapının maliyetini, montaj süresini ve ileride yapılabilecek değişikliklere uygunluğunu doğrudan etkiler.",
    "## Yaygın Sistemler",
    "En yaygın çözüm, kolonlar ve çatı kirişlerinden oluşan çerçeve sistemlerdir. Çatı kirişleri dolu gövdeli profillerle ya da daha büyük açıklıklarda kafes kirişlerle oluşturulabilir. Yapının yatay yüklere karşı kararlılığı, çerçevelerin kendisiyle ya da çatı ve cephe düzleminde yerleştirilen çapraz elemanlarla sağlanır. Aşıklar ve cephe kuşakları ise kaplama yüklerini ana taşıyıcı sisteme aktarır.",
    "## Seçimi Belirleyen Etkenler",
    "Taşıyıcı sistemi belirleyen başlıca etkenler; açıklık ve kolon aralıkları, köprülü vinç bulunup bulunmadığı, çatı ve cephe kaplamasının türü, kar ve rüzgâr yükleri, yapının bulunduğu yerin deprem tehlikesi ve ileride genişleme ihtiyacıdır. Örneğin köprülü vinç bulunan bir atölyede kolonlar ve vinç yolu kirişleri, vinç yüklerine göre ayrıca tasarlanır.",
    "## Temeller ve Bağlantılar",
    "Kolon ayakları ve temel bağlantıları, taşıyıcı sistemde yapılan kabule uygun şekilde detaylandırılmalıdır. Kolon ayaklarının mafsallı ya da ankastre kabul edilmesi, hem çelik elemanların hem de temellerin boyutlarını etkiler.",
    "Tasarımda projenin yerine ve şartnamesine göre yükler için TS 498 ya da ASCE 7, çelik eleman ve birleşimler için ÇYTHYE 2018 ya da AISC 360, deprem etkileri için TBDY 2018 ya da ASCE 7 gibi yönetmelikler kullanılır.",
    "Vektörel Yapı olarak depo, atölye, tarım ve endüstriyel tesis yapılarında çelik konstrüksiyonun statik hesabını ve uygulama projesini hazırlıyoruz. Görseldeki model, Teknopark İstanbul'daki Novart atölye yapısına aittir."
   ],
   "en": [
    "Single-storey steel buildings such as warehouses, workshops, production halls and agricultural buildings are often preferred because they can span large distances and be erected quickly. In these buildings, the choice of structural system directly affects cost, erection time and how easily the building can be modified later.",
    "## Common Systems",
    "The most common solution is a frame system made up of columns and roof beams. Roof beams may be solid-web sections or, for larger spans, trusses. Stability against lateral loads is provided either by the frames themselves or by bracing placed in the roof and wall planes. Purlins and side rails carry the cladding loads to the main structure.",
    "## What Drives the Choice",
    "The main factors are the span and column spacing, whether there is an overhead crane, the type of roof and wall cladding, snow and wind loads, the seismic hazard of the site and any need for future extension. In a workshop with an overhead crane, for example, the columns and crane runway beams are designed separately for the crane loads.",
    "## Foundations and Connections",
    "Column bases and their connections to the foundations should be detailed in line with the assumptions made for the structural system. Whether the column bases are taken as pinned or fixed affects the sizes of both the steel members and the foundations.",
    "Depending on the project location and specification, design follows codes such as TS 498 or ASCE 7 for loads, ÇYTHYE 2018 or AISC 360 for steel members and connections, and TBDY 2018 or ASCE 7 for seismic actions.",
    "At Vektörel Yapı, we prepare structural calculations and construction drawings for steel structures in warehouses, workshops, agricultural and industrial buildings. The model shown is from the Novart workshop building at Teknopark İstanbul."
   ]
  }
 },
 {
  "slug": "su-tutan-yapilarda-catlak-kontrolu",
  "date": "2026-12-01",
  "cat": "water",
  "image": {
   "src": "kutahya-4.jpg",
   "fit": "contain",
   "alt": {
    "tr": "Kütahya OSB Atıksu Arıtma Tesisi havuz hesap modeli",
    "en": "Kütahya OIZ Wastewater Treatment Plant, basin analysis model"
   }
  },
  "related": "kutahya-osb-aat",
  "title": {
   "tr": "Su Tutan Betonarme Yapılarda Çatlak Kontrolü Neden Önemlidir?",
   "en": "Why Crack Control Matters in Water-Retaining Concrete Structures"
  },
  "summary": {
   "tr": "Su tutan betonarme yapılarda çatlakların neden oluştuğuna ve tasarımda neden ayrıca ele alındığına genel bir bakış.",
   "en": "A general look at why cracks form in water-retaining concrete structures and why design treats them as a separate concern."
  },
  "body": {
   "tr": [
    "Atıksu arıtma havuzları, içme suyu depoları ve hazneler, içlerindeki suyu uzun yıllar boyunca güvenle tutmak üzere tasarlanır. Bu yapılarda taşıyıcılık kadar sızdırmazlık da temel bir gerekliliktir. Betonarme, doğası gereği çatlayabilen bir malzemedir. Bu nedenle su tutan yapılarda çatlakların kontrol altında tutulması, tasarımın önemli bir parçasıdır.",
    "## Çatlaklar Neden Oluşur?",
    "Betonda çatlaklar farklı nedenlerle oluşabilir. Suyun basıncı ve toprak itkisi gibi yükler, perdelerde ve tabanda eğilme ve çekme etkileri yaratır. Bunların yanında betonun prizi sırasındaki ısı değişimleri, kuruma ve rötre, mevsimsel sıcaklık farkları ve yapının farklı bölümlerinin birbirini kısıtlaması da çatlaklara yol açabilir. Bu etkilerin bir kısmı, yapı henüz suyla doldurulmadan önce ortaya çıkar. Bu nedenle çatlak davranışı, yalnızca işletme yükleri altında değil, inşaat süreci boyunca da düşünülür.",
    "## Çatlak Kontrolü Neyi Korur?",
    "Çatlak kontrolünün amacı çatlakları tamamen ortadan kaldırmak değildir. Amaç, çatlakların genişliğini ve dağılımını yapının işlevine uygun sınırlar içinde tutmaktır. Kontrolsüz çatlaklar sızıntıya yol açabilir. Sızıntı yalnızca su kaybı anlamına gelmez; içeri giren nem ve atıksudaki kimyasal etkenler donatının korozyonuna neden olabilir ve yapının ömrünü kısaltabilir. Arıtma tesislerinde çevredeki toprağın ve yeraltı suyunun korunması da bu konunun bir parçasıdır.",
    "İşletmedeki bir tesiste sonradan yapılan onarımlar, havuzun boşaltılmasını ve işletmenin bir süre aksamasını gerektirebilir. Bu nedenle çatlak davranışı, tasarımın başından itibaren dikkate alınır.",
    "## Tasarımdaki Yeri",
    "Çatlak kontrolü, statik projede eleman kalınlıkları, donatı düzeni, beton sınıfı ve derz yerleri gibi kararlarla birlikte ele alınır. Su tutan yapılara özgü yönetmelikler bu konuda ayrı hükümler içerir; BS 8007, ACI 350 ve EN 1992-3 bunlara örnektir. Hangi yönetmeliğin kullanılacağı, projenin yerine ve şartnamesine göre belirlenir. Tasarımın yanı sıra sahada beton dökümü, kür ve derz uygulaması da yapının çatlak davranışını etkiler. Havuzlarda işletmeye alınmadan önce yapılan sızdırmazlık deneyi, yapının bu açıdan beklentiyi karşılayıp karşılamadığını gösterir.",
    "Vektörel Yapı olarak su tutan yapıların statik projelerinde çatlak kontrolünü taşıyıcılık hesaplarıyla birlikte, projenin yerine ve şartnamesine göre ilgili yönetmeliklerle değerlendiriyoruz. Görseldeki model, Kütahya OSB Atıksu Arıtma Tesisi projesine aittir."
   ],
   "en": [
    "Wastewater treatment basins, drinking water reservoirs and tanks are designed to hold water safely for many years. In these structures, watertightness is as fundamental a requirement as strength. Reinforced concrete is, by nature, a material that cracks. Keeping those cracks under control is therefore an essential part of designing water-retaining structures.",
    "## Why Cracks Form",
    "Cracks in concrete have several causes. Water pressure and earth pressure produce bending and tension in the walls and base slab. Beyond these loads, heat released as the concrete sets, drying shrinkage, seasonal temperature changes and the restraint that one part of a structure places on another can all lead to cracking. Some of these effects appear before the structure is ever filled with water, so cracking is considered throughout construction, not only under operating loads.",
    "## What Crack Control Protects",
    "The aim of crack control is not to eliminate cracks altogether. It is to keep their width and distribution within limits that suit the function of the structure. Uncontrolled cracks can cause leakage, and leakage means more than lost water: moisture and aggressive substances in wastewater can corrode the reinforcement and shorten the life of the structure. At treatment plants, protecting the surrounding soil and groundwater is also part of the picture.",
    "Repairs carried out later at an operating plant may require a basin to be emptied and operations to be interrupted for a time. This is why cracking behaviour is considered from the very start of the design.",
    "## Its Place in Design",
    "In a structural design, crack control is addressed together with decisions on member thickness, reinforcement layout, concrete grade and joint locations. Codes for water-retaining structures contain specific provisions on the subject; BS 8007, ACI 350 and EN 1992-3 are examples. Which code applies depends on the project's location and specification. Alongside design, concrete placement, curing and joint construction on site also influence how a structure cracks. The watertightness test carried out on basins before commissioning shows whether the structure meets expectations in this respect.",
    "At Vektörel Yapı, we assess crack control together with the strength design of water-retaining structures, using the codes that apply to each project's location and specification. The model shown is from the Kütahya OIZ Wastewater Treatment Plant."
   ]
  }
 },
 {
  "slug": "ekipman-ve-makine-temelleri",
  "date": "2026-12-17",
  "cat": "rc",
  "image": {
   "src": "kosk-2.jpg",
   "fit": "contain",
   "alt": {
    "tr": "Şişecam Kırklareli AG köşk temeli analiz sonucu",
    "en": "Şişecam Kırklareli LV kiosk foundation, analysis result"
   }
  },
  "related": "sisecam-ag-kosk-temeli",
  "title": {
   "tr": "Ekipman ve Makine Temelleri: Neden Ayrı Bir Tasarım Gerekir?",
   "en": "Equipment and Machine Foundations: Why They Need Their Own Design"
  },
  "summary": {
   "tr": "Endüstriyel tesislerde ekipman ve makine temellerini sıradan temellerden ayıran noktaların kısa bir özeti.",
   "en": "A short overview of what sets equipment and machine foundations apart from ordinary foundations in industrial facilities."
  },
  "body": {
   "tr": [
    "Endüstriyel tesislerde pompalar, kompresörler, fanlar, jeneratörler, transformatörler ve elektrik köşkleri gibi ekipmanlar genellikle kendi betonarme temelleri üzerine oturur. Bu temeller ilk bakışta basit bir beton blok gibi görünebilir. Ancak ekipmanın güvenli ve sorunsuz çalışması için ayrı bir tasarım gerektirir. Tesisin üretim sürekliliği de çoğu zaman bu ekipmanlara bağlıdır.",
    "## Sıradan Bir Temelden Farkı",
    "Bina temelleri çoğunlukla yapının kendi ağırlığını, kullanım yüklerini ve deprem etkilerini zemine aktarır. Ekipman temellerinde bunlara ekipmanın çalışmasından doğan etkiler eklenir. Dönen ya da titreşen makineler temele tekrarlı yükler aktarır. Bazı ekipmanlar ise montaj, bakım ya da beklenmedik duruşlar sırasında farklı yükler oluşturur.",
    "Bu temellerde dayanım kadar kullanılabilirlik de önemlidir. Temeldeki küçük oturmalar ya da dönmeler, ekipmanın hizasını bozabilir ve çalışmasını etkileyebilir. Titreşimler ise çevredeki yapılara, boru hatlarına ve diğer ekipmanlara iletilebilir. Bu nedenle ekipman temellerinde hem taşıma gücü hem de temelin ekipmanla birlikte davranışı ele alınır.",
    "Elektrik köşkleri ve transformatörler gibi ekipmanlarda ise kablo girişleri, bakım erişimi ve çevre düzenlemesi, temelin biçimini belirleyen etkenler arasındadır.",
    "## Tasarımın Girdileri",
    "Ekipman temeli tasarımının başlangıç verilerinin önemli bir kısmı ekipman üreticisinden gelir. Ekipmanın ağırlığı, çalışma yükleri, bağlantı noktaları ve ankraj ayrıntıları bunların başındadır. Zemin etüdü raporu, temel türünün seçiminde ve zemin davranışının değerlendirilmesinde belirleyicidir. Tesisin yerleşimi, komşu temeller, kablo ve boru geçişleri de tasarımı etkiler. Bu bilgilerin tasarımın başında eksiksiz toplanması, sonradan yapılacak değişiklikleri azaltır.",
    "Tasarımda TS 500, TBDY 2018, ACI 318 ve ASCE 7 gibi yönetmelikler, projenin yerine ve şartnamesine göre kullanılır.",
    "## Projeden Uygulamaya",
    "Ankraj bulonlarının ve gömülü parçaların yerleri, ekipmanın montajıyla uyumlu olmalıdır. Küçük bir ölçü farkı bile sahada ekipmanın yerine oturmasını zorlaştırabilir. Bu nedenle statik proje, ekipman üreticisinin çizimleriyle birlikte hazırlanır ve tesisin diğer disiplinleriyle eşgüdüm içinde yürütülür. Mevcut bir tesise yeni ekipman eklenirken mevcut yapılar ve altyapı da dikkate alınır. Beton dökümünden önce ankraj yerlerinin sahada kontrol edilmesi de uygulamanın bir parçasıdır.",
    "Vektörel Yapı olarak endüstriyel tesislerde ekipman ve makine temellerinin statik projelerini hazırlıyoruz. Görseldeki analiz modeli, Şişecam Kırklareli AG Köşk Temeli projesine aittir."
   ],
   "en": [
    "In industrial facilities, equipment such as pumps, compressors, fans, generators, transformers and electrical kiosks usually sits on its own reinforced concrete foundation. At first sight these foundations may look like simple concrete blocks. In practice, they need a design of their own if the equipment is to run safely and without trouble. The continuity of production often depends on this equipment.",
    "## How They Differ From Ordinary Foundations",
    "Building foundations mainly carry the self-weight of the structure, imposed loads and seismic actions to the ground. Equipment foundations carry the effects of the equipment's operation as well. Rotating or vibrating machines apply repeated loads to the foundation, and some equipment produces different loads during installation, maintenance or unplanned shutdowns.",
    "For these foundations, serviceability matters as much as strength. Small settlements or rotations can throw the equipment out of alignment and affect how it runs. Vibrations can also travel to nearby structures, pipework and other equipment. The design therefore looks at both the bearing capacity and the way the foundation and the equipment behave together.",
    "For electrical kiosks and transformers, cable entries, maintenance access and the surrounding layout are among the factors that shape the foundation.",
    "## Design Inputs",
    "Much of the starting information for an equipment foundation comes from the equipment manufacturer: the weight of the unit, its operating loads, connection points and anchorage details. The geotechnical report is decisive in choosing the foundation type and assessing how the ground will behave. The plant layout, neighbouring foundations, and cable and pipe routes also shape the design. Gathering this information in full at the outset reduces changes later on.",
    "Codes such as TS 500, TBDY 2018, ACI 318 and ASCE 7 are used as each project's location and specification require.",
    "## From Design to Site",
    "The positions of anchor bolts and embedded items must match the installation of the equipment. Even a small dimensional difference can make it hard to set the unit in place on site. The structural design is therefore prepared together with the manufacturer's drawings and coordinated with the other disciplines on the plant. When new equipment is added to an existing facility, the existing structures and services are taken into account as well. Checking anchor positions on site before the concrete is poured is also part of the work.",
    "At Vektörel Yapı, we prepare structural designs for equipment and machine foundations in industrial facilities. The analysis model shown is from the Şişecam Kırklareli LV Kiosk Foundation."
   ]
  }
 },
 {
  "slug": "ihale-asamasinda-yapisal-kesif-ve-metraj",
  "date": "2026-12-28",
  "cat": "water",
  "image": {
   "src": "albayda-2.jpg",
   "alt": {
    "tr": "Al Bayda AAT çöktürme havuzları görselleştirmesi",
    "en": "Al Bayda WWTP clarifiers rendering"
   }
  },
  "related": "al-bayda-ihale",
  "title": {
   "tr": "İhale Aşamasında Yapısal Keşif ve Metraj: Yükleniciye Faydası",
   "en": "Structural Quantities at Tender Stage: What They Offer the Contractor"
  },
  "summary": {
   "tr": "Arıtma tesisi ihalelerinde yapısal keşif ve metraj çalışmasının yükleniciye sağladığı katkıya genel bir bakış.",
   "en": "A general look at how a structural quantity study supports contractors bidding for treatment plant tenders."
  },
  "body": {
   "tr": [
    "Arıtma tesisi ve benzeri altyapı ihalelerinde yükleniciler, teklif hazırlarken çoğu zaman kesinleşmiş bir uygulama projesine sahip değildir. İdarenin verdiği şartname ve ön tasarım üzerinden, sınırlı bir sürede gerçekçi bir fiyat oluşturmaları gerekir. İhale aşamasında yapılan yapısal keşif ve metraj çalışması bu noktada devreye girer. Süre kısıtlı olduğu için çalışma, yüklenicinin teklif ekibiyle birlikte ve ihale takvimine göre planlanır.",
    "## Yapısal Keşif ve Metraj Nedir?",
    "İhale aşamasındaki yapısal çalışma, tesisteki yapıların taşıyıcı sistemini ön boyutlarla ortaya koyar. Havuzlar, kanallar, binalar ve diğer yapılar için beton, donatı, kalıp ve kazı gibi kalemlerin miktarları bu ön tasarıma göre hesaplanır. Ortaya çıkan metraj, yüklenicinin maliyet hesabının yapısal kısmını oluşturur.",
    "Bu çalışma bir uygulama projesi değildir. Amacı, teklif için gereken miktarları ve yapıların genel boyutlarını ihale takvimine uygun bir sürede ortaya koymaktır. Birden fazla tesisi kapsayan ihalelerde çalışma, her tesis için ayrı ayrı yürütülür.",
    "## Yükleniciye Faydası",
    "Arıtma tesislerinde betonarme işler, inşaat kapsamının önemli bir bölümünü oluşturur. Bu kalemlerin bir ön tasarıma dayanarak hesaplanması, teklif fiyatının daha sağlam bir temele oturmasına yardımcı olur. Miktarların hangi kabullere dayandığının açıkça belirtilmesi, teklif ekibinin fiyatı değerlendirmesini de kolaylaştırır.",
    "Ön tasarım ayrıca yapıların uygulanabilirliği hakkında erken bir fikir verir. Zemin koşulları, yeraltı suyu ya da deprem tehlikesi gibi konular teklif aşamasında görünür hâle gelir. Projenin yerine ve şartnamesine göre esas alınacak yönetmelikler de bu aşamada dikkate alınır. Böylece teklif, işverenin teknik beklentileriyle uyumlu bir zemine oturur.",
    "## İhale Sonrası",
    "İhale kazanıldığında bu çalışma, uygulama projesine geçişte bir başlangıç noktası olur. Teklif aşamasında belirlenen yapı boyutları ve taşıyıcı sistem kararları, uygulama projesinde ayrıntılandırılır. Teklif ile uygulama arasında süreklilik, iş programının ve maliyetin takibini kolaylaştırır. Ana yüklenici ile proses firmasının birlikte çalıştığı işlerde bu çalışma, iki taraf arasındaki teknik eşgüdümü de destekler.",
    "Vektörel Yapı olarak arıtma tesisi ihalelerinde yükleniciler için yapısal keşif ve metraj çalışmaları hazırlıyoruz. Görseldeki görselleştirme, Libya'daki Al Bayda AAT İhale Dosyası projesine aittir."
   ],
   "en": [
    "When bidding for treatment plants and similar infrastructure, contractors rarely have a finalised construction design to work from. They need to arrive at a realistic price within a limited time, based on the employer's specification and preliminary design. This is where a structural quantity study at tender stage comes in. Because time is short, the study is planned with the contractor's bid team and around the tender timetable.",
    "## What the Study Involves",
    "At tender stage, the structural work sets out the structural system of each facility with preliminary dimensions. Quantities of concrete, reinforcement, formwork and excavation are then calculated from this preliminary design for the basins, channels, buildings and other structures. The resulting bill of quantities forms the structural part of the contractor's cost estimate.",
    "The study is not a construction design. Its purpose is to provide the quantities and overall dimensions needed for the bid within the tender timetable. Where a tender covers several plants, the study is carried out for each plant separately.",
    "## What It Offers the Contractor",
    "At treatment plants, reinforced concrete work makes up a significant share of the construction scope. Basing these quantities on a preliminary design helps the bid price rest on firmer ground. Stating clearly which assumptions the quantities are based on also makes it easier for the bid team to review the price.",
    "A preliminary design also gives an early view of buildability. Issues such as ground conditions, groundwater and seismic hazard become visible at bid stage. The codes that apply, which depend on the project location and specification, are also taken into account at this stage, so the bid is aligned with the employer's technical expectations.",
    "## After the Tender",
    "If the contract is awarded, the study becomes a starting point for the construction design. Structure dimensions and structural system decisions made at bid stage are developed in detail. Continuity between bid and construction design makes it easier to track programme and cost. Where a main contractor and a process company bid together, the study also supports technical coordination between them.",
    "At Vektörel Yapı, we prepare structural quantity studies for contractors bidding for treatment plant tenders. The rendering shown is from the Al Bayda WWTP Tender Design in Libya."
   ]
  }
 },
 {
  "slug": "celik-mi-betonarme-mi-depremde-hangisi-daha-dayanikli",
  "date": "2026-12-02",
  "cat": "steel",
  "image": {
   "src": "mesire-2.jpg",
   "fit": "contain",
   "alt": {
    "tr": "Betonarme temellere oturan çelik taşıyıcı sistem, hesap modeli",
    "en": "Steel structure on reinforced concrete foundations, analysis model"
   }
  },
  "title": {
   "tr": "Çelik Mi, Betonarme Mi? Depremde Hangisi Daha Dayanıklı?",
   "en": "Steel or Concrete: Which Performs Better in an Earthquake?"
  },
  "summary": {
   "tr": "Taşıyıcı sistem seçiminde en sık sorulan soru: yönetmeliğe göre tasarlanıp projesine uygun yapılan çelik ve betonarme yapılar, depremde aynı güvenlik seviyesini hedefler.",
   "en": "The question we hear most when choosing a structural system. Steel and concrete buildings designed to the code and built as designed are aimed at the same level of seismic safety."
  },
  "body": {
   "tr": [
    "Bir yapının statik projesi konuşulurken en sık duyduğumuz sorulardan biri şu: \"Çelik mi yapalım, betonarme mi? Depremde hangisi daha sağlam?\" Çok yerinde bir soru. Yalnız cevabı malzemede değil, yapının nasıl tasarlandığında ve nasıl inşa edildiğinde aramak gerekiyor.",
    "## Yönetmelik İkisinden de Aynı Şeyi İster",
    "Türkiye Bina Deprem Yönetmeliği (TBDY 2018), yapının hangi malzemeyle yapıldığına bakmadan aynı güvenlik hedefini koyar. Tasarım depreminde, yapı için seçilen performans seviyesinin koşullarının sağlanması hedeflenir. Çelikte de betonarmede de bu hedefe giden yol farklıdır, hedefin kendisi değişmez.",
    "Bu yüzden yönetmelik her sistem için ayrı kurallar tanımlar. Betonarmede kolon ve kiriş boyutları, etriye aralıkları ve donatı detayları; çelikte kesitlerin narinliği, birleşimler ve çaprazların davranışı ayrı ayrı kontrol edilir. Her sistemin depremde enerji tüketme biçimi farklı olduğu için hesapta kullanılan katsayılar da farklıdır.",
    "## Çeliğin Artıları ve Eksileri",
    "Çelik yapı, aynı işi gören betonarme bir yapıdan çok daha hafiftir. Deprem kuvveti yapının kütlesiyle doğrudan ilişkili olduğundan hafif yapıya daha az kuvvet gelir. Çelik ayrıca sünek bir malzemedir. Yönetmelik kurallarına uygun detaylandırıldığında, aşırı yüklendiğinde aniden kırılmaz; şekil değiştirerek enerjiyi sönümler. Geniş açıklıklı depo, atölye ve fabrika yapılarında sık tercih edilmesinin bir nedeni de budur.",
    "Çelik yapının başarısı ise büyük ölçüde birleşimlere bağlıdır. Kaynak ve bulon detayları doğru tasarlanmaz ya da şantiyede projeye uygun yapılmazsa, elemanlar ne kadar güçlü olursa olsun sistem beklenen davranışı gösteremez. Çelik yapılar daha esnek olduğu için deprem sırasındaki yer değiştirmelerin de sınırlanması gerekir. Yangına ve korozyona karşı koruma da işin bir parçasıdır, sonradan düşünülecek bir ayrıntı değil.",
    "## Betonarmenin Artıları ve Eksileri",
    "Türkiye'de konut ve ticari yapıların büyük çoğunluğu betonarmedir. Betonarme rijit bir sistemdir, deprem sırasında daha az yer değiştirir. Perdeli sistemlerle çok katlı yapılarda dengeli bir taşıyıcı sistem kurmak kolaylaşır. Yangına karşı dayanımı da malzemenin kendisinden gelir.",
    "Buna karşılık betonarme yapı ağırdır ve deprem kuvveti bu ağırlıkla birlikte artar. Betonarmenin depremdeki davranışı da büyük ölçüde şantiyede belirlenir: betonun dayanımı, etriyelerin projedeki aralıkla ve doğru kancayla konması, donatının yeterli boyda eklenmesi gibi. Projede doğru çizilmiş bir detay, sahada uygulanmazsa yapıya bir katkısı olmaz.",
    "## Asıl Belirleyici: Proje ve Uygulama",
    "Depremlerden sonra yapılan incelemelerde ağır hasar gören yapıların ortak noktası çoğu zaman malzeme türü değildir. Yönetmeliğe uygun hazırlanmamış projeler, düşük dayanımlı beton, eksik ya da yanlış yerleştirilmiş donatı, denetimsiz uygulama ve kullanım sırasında yapılan izinsiz değişiklikler çok daha belirleyicidir. Yönetmeliğe göre tasarlanmış ve projesine uygun inşa edilmiş bir yapı, çelik de olsa betonarme de olsa aynı güvenlik seviyesine göre boyutlandırılmış olur.",
    "## Seçim Neye Göre Yapılır?",
    "Bu durumda çelik ile betonarme arasındaki tercih, \"hangisi daha sağlam\" sorusuyla değil, yapının ihtiyaçlarıyla yapılır. Açıklıklar ve kat sayısı, kullanım amacı, zemin koşulları, inşaat süresi, bütçe, yangın ve korozyon şartları birlikte değerlendirilir. Çoğu zaman en uygun çözüm ikisinin birlikte kullanılmasıdır; betonarme temel ve bodrum üzerine oturan çelik bir üst yapı gibi.",
    "Vektörel Yapı olarak betonarme ve çelik yapıların statik projelerini TBDY 2018'e göre hazırlıyoruz. Görselde betonarme temellere oturan çelik bir taşıyıcı sistemin hesap modeli yer alıyor."
   ],
   "en": [
    "When we discuss the structural design of a new building, one question comes up more than any other: \"Should we build in steel or in concrete? Which one is safer in an earthquake?\" It is a fair question. The answer, though, lies less in the material than in how the building is designed and how it is built.",
    "## The Code Asks the Same of Both",
    "The Turkish Building Earthquake Code (TBDY 2018) sets the same safety objective regardless of the material. Under the design earthquake, the aim is to meet the conditions of the performance level chosen for the building. Steel and reinforced concrete reach that objective by different routes; the objective itself does not change.",
    "That is why the code has separate rules for each system. In reinforced concrete, member sizes, tie spacing and reinforcement detailing are checked; in steel, section slenderness, connections and the behaviour of bracing. Because each system dissipates earthquake energy in its own way, the factors used in the analysis differ as well.",
    "## Steel: Strengths and Weaknesses",
    "A steel building is much lighter than a concrete building doing the same job. Earthquake forces are directly related to mass, so a lighter building attracts smaller forces. Steel is also ductile. When it is detailed in line with the code, it does not fail suddenly under overload but deforms and absorbs energy. This is one reason it is so common in long-span warehouses, workshops and factory buildings.",
    "The performance of a steel structure, however, depends heavily on its connections. If welded and bolted details are poorly designed, or not built as drawn, the system will not behave as intended, however strong the members are. Steel frames are also more flexible, so lateral displacements during an earthquake have to be kept within limits. Protection against fire and corrosion is part of the design, not an afterthought.",
    "## Reinforced Concrete: Strengths and Weaknesses",
    "Most residential and commercial buildings in Türkiye are reinforced concrete. Concrete frames are stiff and sway less during an earthquake, and shear walls make it easier to give multi-storey buildings a well-balanced structural system. Its fire resistance comes from the material itself.",
    "On the other hand, concrete buildings are heavy, and earthquake forces grow with that weight. Their seismic behaviour is also decided largely on site: concrete strength, ties placed at the specified spacing with proper hooks, and reinforcement lapped over the required length. A detail drawn correctly on paper adds nothing to the building if it is not built that way.",
    "## What Really Decides It: Design and Construction",
    "When buildings are inspected after an earthquake, what the heavily damaged ones have in common is usually not the material. Designs that ignore the code, low-strength concrete, missing or misplaced reinforcement, unsupervised construction and unauthorised alterations during use matter far more. A building designed to the code and built as designed is sized for the same level of safety, whether it is steel or concrete.",
    "## So How Is the Choice Made?",
    "The choice between steel and concrete is therefore made on the building's needs, not on which material is \"stronger\". Spans and number of storeys, use, ground conditions, construction time, budget, fire and corrosion requirements are weighed together. Quite often the best answer is a combination of the two, such as a steel superstructure on a concrete foundation and basement.",
    "At Vektörel Yapı, we prepare the structural design of reinforced concrete and steel buildings to TBDY 2018. The image shows the analysis model of a steel structure sitting on reinforced concrete foundations."
   ]
  }
 },
 {
  "slug": "aritma-tesislerinde-deprem-hesabi",
  "date": "2026-12-06",
  "cat": "water",
  "image": {
   "src": "manisa-3.jpg",
   "fit": "contain",
   "alt": {
    "tr": "Uzunburun Katı Atık Tesisi havalandırma havuzu hesap modeli",
    "en": "Uzunburun Solid Waste Facility, aeration basin analysis model"
   }
  },
  "related": "manisa-uzunburun",
  "title": {
   "tr": "Arıtma Tesislerinde Deprem Hesabı: Su Tutan Yapılar Neden Bina Gibi Hesaplanmaz?",
   "en": "Seismic Analysis in Treatment Plants: Why Water-Retaining Structures Are Not Analysed Like Buildings"
  },
  "summary": {
   "tr": "Statik hesap programlarının deprem hesabı bina tipi yapılara göre kuruludur. Su tutan yapılarda suyu modele kütle olarak tanımlamak bile bu hesabı tek başına doğru kılmaz.",
   "en": "Structural analysis software sets up seismic analysis for buildings. In water-retaining structures, even defining the water as mass in the model is not enough on its own."
  },
  "body": {
   "tr": [
    "Bir binanın deprem hesabında izlenen yol bellidir. Statik hesap programları yapının kendi ağırlığını ve hareketli yüklerin yönetmeliğin öngördüğü kısmını kat seviyelerinde toplar, deprem kuvvetini de bu kütlelerden ve yapının titreşim özelliklerinden hesaplar. Programların deprem hesabı büyük ölçüde bu davranışa, yani bina tipi yapılara göre kurulmuştur.",
    "Arıtma tesislerindeki yapıların önemli bir kısmı ise su tutar: havalandırma havuzları, çöktürme havuzları, dengeleme hazneleri, temiz su depoları. Bu yapılarda deprem hesabının merkezinde su vardır. Su da bir binadaki döşeme ya da eşya gibi davranmaz.",
    "## Suyu Kütle Olarak Tanımlamak Yetmez",
    "Akla gelen ilk yol, haznedeki suyun ağırlığını hesap modeline ek kütle olarak tanımlamaktır. Böylece program suyu da hesaba katmış olur. Ama bu durumda su, perdelere ve tabana yapışık, yapıyla birlikte aynı şekilde hareket eden katı bir kütle gibi kabul edilir. Gerçekte durum böyle değildir.",
    "Deprem sırasında suyun bir kısmı hazneyle birlikte hareket eder. Serbest yüzeye yakın kısım ise kendi ritminde, çok daha yavaş çalkalanır. Bu iki davranışın yapıya aktardığı kuvvetler farklıdır, etkidikleri yükseklik farklıdır ve deprem sırasında en büyük değerlerine aynı anda ulaşmazlar. Su tek parça bir kütle gibi tanımlandığında hem toplam kuvvet hem de bu kuvvetin perdelere dağılışı gerçekte olduğundan farklı çıkabilir. Bu iki bileşeni daha önce Su Tutan Yapılarda Hidrodinamik Etkiler notumuzda anlatmıştık.",
    "## Kuvvet Perdeye Nasıl Gelir?",
    "Binada deprem kuvveti kat seviyelerinde toplanır. Su tutan bir yapıda ise suyun etkisi perde yüzeyine yayılan bir basınç olarak gelir ve bu basınç perde yüksekliği boyunca belirli bir dağılım izler. Perdeler, taban ve birleşim bölgeleri bu basınca göre tasarlanır. Bu nedenle deprem sırasında oluşan ek su basınçları ayrıca hesaplanır ve hesap modeline yük olarak verilir. Programın kendiliğinden bulduğu bina tipi deprem kuvveti bunun yerini tutmaz.",
    "## Farklı Beklenti, Farklı Katsayılar",
    "Bina yönetmelikleri, yapının şiddetli bir depremde kontrollü biçimde hasar alarak enerji tüketmesine izin verir ve hesapta kullanılan katsayıları buna göre belirler. Su tutan bir yapıdan ise depremden sonra da su tutmaya devam etmesi beklenir. Bu yüzden ACI 350.3 gibi su tutan yapılara özgü yönetmelikler, bina yönetmeliklerinden farklı katsayılar ve sönüm değerleri tanımlar. Çalkalanma etkisi yapının değil suyun kendi salınımına bağlı olduğu için ayrı ele alınır.",
    "Bunların yanında gömülü yapılarda deprem sırasında artan toprak itkisi, depremin düşey bileşeninin su basıncına etkisi ve çalkalanmanın su yüzeyinde oluşturduğu dalgalanma da tasarımda değerlendirilir. Dalgalanma, haznede bırakılacak hava payını ve varsa örtünün tasarımını doğrudan ilgilendirir.",
    "## Program Bir Araçtır",
    "Bu farklar, statik hesap programlarının su tutan yapılarda işe yaramadığı anlamına gelmez. Programlar bu yapılarda da temel araçtır. Fark, programa neyin ve nasıl tanıtıldığındadır. Suyun deprem etkisi ilgili yönetmeliğe göre ayrıca hesaplanır, modele doğru biçimde aktarılır ve sonuçlar bu gözle değerlendirilir. Bina hesabındaki alışkanlıklarla kurulan bir model, su tutan yapının depremdeki davranışını doğru yansıtmayabilir.",
    "Vektörel Yapı olarak arıtma tesislerindeki su tutan yapıların deprem hesabını, projenin yerine ve şartnamesine göre TBDY 2018, ACI 350.3 ve ilgili yönetmeliklerle yapıyoruz. Görseldeki model, Manisa Büyükşehir Belediyesi'nin Uzunburun Katı Atık Tesisi'ndeki havalandırma havuzuna (500 m³/gün) aittir."
   ],
   "en": [
    "Seismic analysis of a building follows a familiar path. Structural analysis software lumps the self-weight of the structure, together with the share of live load the code calls for, at each floor level, and works out the earthquake forces from these masses and the dynamic properties of the structure. In other words, the seismic routines in these programs are built largely around how buildings behave.",
    "Many of the structures in a treatment plant, however, hold water: aeration basins, clarifiers, equalisation tanks, clean water reservoirs. In these structures the water is at the heart of the seismic design, and water does not behave like a floor slab or the contents of a building.",
    "## Defining the Water as Mass Is Not Enough",
    "The obvious first step is to add the weight of the water to the model as extra mass, so that the program takes it into account. But the water is then treated as a solid mass stuck to the walls and the base, moving exactly as the structure does. That is not what happens.",
    "During an earthquake, part of the water moves with the tank, while the water near the free surface sloshes at its own, much slower rhythm. These two parts transfer different forces to the structure, act at different heights and do not reach their peaks at the same moment. Modelling the water as a single block of mass can misrepresent both the total force and the way it is distributed over the walls. We described these two components in an earlier note, Hydrodynamic Effects in Water-Retaining Structures.",
    "## How the Force Reaches the Walls",
    "In a building, earthquake forces are concentrated at floor levels. In a water-retaining structure, the water acts on the walls as a pressure spread over their surface, and that pressure follows a particular distribution over the wall height. Walls, base slab and wall-to-base joints are designed for it. The additional water pressures caused by the earthquake are therefore calculated separately and applied to the model as loads. The building-type seismic force the program generates on its own does not replace them.",
    "## Different Expectations, Different Factors",
    "Building codes accept that a structure will be damaged in a controlled way in a strong earthquake, dissipating energy as it does so, and set the analysis factors accordingly. A water-retaining structure, on the other hand, is expected to go on holding water after the earthquake. Codes written for these structures, such as ACI 350.3, therefore define factors and damping values that differ from those in building codes. Sloshing depends on the oscillation of the water itself rather than the structure, so it is treated separately.",
    "Beyond this, the design of buried structures also considers the increase in earth pressure during an earthquake, the effect of vertical ground acceleration on water pressure, and the waves that sloshing produces at the water surface. Those waves directly affect the freeboard left in the tank and, where there is one, the design of the roof.",
    "## Software Is a Tool",
    "None of this means analysis software is of no use for water-retaining structures. It remains the basic tool. The difference lies in what is given to the program and how. The seismic effect of the water is calculated separately to the relevant code, transferred to the model correctly, and the results are read with that in mind. A model set up out of habit from building design may not reflect how a water-retaining structure actually behaves in an earthquake.",
    "At Vektörel Yapı, we carry out the seismic design of water-retaining structures in treatment plants to TBDY 2018, ACI 350.3 and the other codes that apply to each project's location and specification. The model shown is the aeration basin (500 m³/day) at Manisa Metropolitan Municipality's Uzunburun Solid Waste Facility."
   ]
  }
 },
 {
  "slug": "derzle-bolunen-yapilar",
  "date": "2026-12-10",
  "cat": "rc",
  "image": {
   "src": "derz-1.jpg",
   "alt": {
    "tr": "İnşaat aşamasında betonarme havuz perdeleri ve taban plakları",
    "en": "Reinforced concrete basin walls and base slabs under construction"
   }
  },
  "title": {
   "tr": "Derzle Bölünen Yapılar: Her Blok Kendi Başına Bir Yapıdır",
   "en": "Structures Divided by Joints: Each Block Is a Structure of Its Own"
  },
  "summary": {
   "tr": "Genleşme derzi yapıyı yalnızca fiziksel olarak ayırmaz. Derzle ayrılan her bölüm, taşıyıcı sistemi, deprem davranışı ve temeliyle ayrı bir yapı gibi tasarlanır.",
   "en": "An expansion joint does more than physically separate a structure. Each part it creates is designed as a structure of its own, with its own lateral system, seismic behaviour and foundation."
  },
  "body": {
   "tr": [
    "Uzun bir atölye, geniş bir depo ya da birkaç hazneden oluşan bir arıtma havuzu çoğu zaman tek parça yapılmaz. Sıcaklık değişimi, rötre ve zemindeki farklı oturmaların etkisini sınırlamak için yapı genleşme derzleriyle bölümlere ayrılır. Derzin yeri çizimde ince bir çizgidir, ama statik açıdan sonucu büyüktür: o çizginin iki yanı artık birbirine yaslanamaz.",
    "## Her Blok Kendi Ayakları Üzerinde Durur",
    "Derzle ayrılan her blok, yatay yükleri kendi taşıyıcı sistemiyle karşılamak zorundadır. Tek parça bir yapıda bir bölümün eksik kalan rijitliğini komşu bölüm tamamlayabilir. Derzden sonra bu destek ortadan kalkar. Bu yüzden her blokta deprem ve rüzgâr kuvvetlerini temele aktaracak perde, çerçeve ya da çapraz düzeni ayrı ayrı kurulur. Blokların biçimi ve rijitlik dağılımı da ayrı ayrı değerlendirilir. Yapının bütününde dengeli görünen bir plan, bölündüğünde dengesiz bloklar ortaya çıkarabilir.",
    "## Derz Aralığı ve Çarpışma",
    "Deprem sırasında komşu bloklar birbirinden bağımsız ve farklı biçimde salınır. Aradaki boşluk yeterli değilse bloklar birbirine çarpar ve tasarımda öngörülmeyen kuvvetler oluşur. TBDY 2018 bu nedenle bloklar arasında bırakılacak boşluğu blokların yer değiştirmelerine bağlar. Derz aralığı yalnız sıcaklık hareketine göre değil, depremdeki yer değiştirmeye göre de belirlenir.",
    "## Hesap Modeli",
    "Derzle ayrılan bloklar hesapta da ayrı yapılar olarak ele alınır. Tek bir model içinde bırakıldıklarında aralarındaki bağlantının gerçekte olmayan bir etkileşim yaratmaması gerekir. Temel ise ayrı ayrı ya da ortak olabilir. Ortak bir temel, üst yapıda ayrılmış blokları alttan birbirine bağlar ve farklı oturmaları birlikte karşılar. Ayrı temeller ise blokların oturmalarının da birbirinden bağımsız olmasına izin verir. Hangisinin seçileceği zemin koşullarına ve blokların yüklerine göre belirlenir.",
    "## Su Tutan Yapılarda Derzin Yanındaki Perde",
    "Su tutan yapılarda derz, perdenin davranışını da değiştirir. Sürekli bir perdede yükler komşu bölüme de dağılır. Derzde biten bir perde kenarı ise serbest kalır ve aynı su basıncı altında farklı çalışır. Hazneler derzle ayrıldığında bir bölümün dolu, yanındakinin boş olduğu durumlar ayrıca kontrol edilir. Bakım için tek bir hazne boşaltıldığında komşu haznenin su basıncı derz perdesine tek yandan etkir.",
    "## Derzden Geçen Her Şey",
    "Derz yalnız taşıyıcı sistemi ilgilendirmez. Derzi geçen borular, kanallar, servis köprüleri, kablo tavaları ve çelik yapılarda vinç yolları iki bloğun farklı hareketine uyum sağlayacak biçimde düzenlenir. Bu, statik projenin mekanik ve proses projeleriyle birlikte ele alınması gereken noktalardan biridir.",
    "Vektörel Yapı olarak derzle bölünen yapılarda her bloğu taşıyıcı sistemi, deprem davranışı ve temeliyle ayrı ayrı tasarlıyor, derz düzenini diğer disiplinlerle birlikte değerlendiriyoruz. Görselde inşaat aşamasındaki betonarme havuz perdeleri ve taban plakları görülüyor."
   ],
   "en": [
    "A long workshop, a large warehouse or a treatment basin made up of several tanks is rarely built as one piece. To limit the effects of temperature change, shrinkage and differential settlement, the structure is divided into parts by expansion joints. On the drawing a joint is a thin line, but structurally it matters a great deal: the two sides of that line can no longer lean on each other.",
    "## Each Block Stands on Its Own",
    "Every block separated by a joint has to resist lateral loads with its own structural system. In a continuous structure, a neighbouring part can make up for stiffness that one part lacks. Once the joint is introduced, that support is gone. Each block therefore needs its own arrangement of walls, frames or bracing to carry earthquake and wind forces down to the foundation. The shape and stiffness distribution of each block are assessed separately, too. A plan that looks well balanced as a whole can produce unbalanced blocks once it is divided.",
    "## Joint Width and Pounding",
    "During an earthquake, neighbouring blocks sway independently and differently. If the gap between them is too small, they strike each other and generate forces the design never allowed for. This is why TBDY 2018 relates the gap between blocks to their displacements. The joint width is set not only by thermal movement but also by seismic displacement.",
    "## The Analysis Model",
    "Blocks separated by a joint are treated as separate structures in the analysis as well. If they are kept in a single model, the connection between them must not create an interaction that does not exist in reality. The foundation may be separate or shared. A shared foundation ties blocks that are separated above ground together at the base and resists differential settlement as a whole. Separate foundations allow the blocks to settle independently. Which is chosen depends on the ground conditions and the loads on each block.",
    "## The Wall Next to the Joint in Water-Retaining Structures",
    "In water-retaining structures, a joint also changes how the wall behaves. In a continuous wall, loads are shared with the adjoining part. A wall edge that stops at a joint is free, and it works differently under the same water pressure. When tanks are separated by a joint, cases where one compartment is full and the next is empty are checked separately. When a single tank is emptied for maintenance, the water pressure of the neighbouring tank acts on the joint wall from one side only.",
    "## Everything That Crosses the Joint",
    "A joint is not only a matter for the structural system. Pipes, channels, service bridges, cable trays and, in steel buildings, crane rails that cross the joint are detailed to accommodate the different movements of the two blocks. This is one of the points where the structural design has to be coordinated with the mechanical and process designs.",
    "At Vektörel Yapı, we design each block of a structure divided by joints separately, with its own structural system, seismic behaviour and foundation, and we coordinate the joint layout with the other disciplines. The image shows reinforced concrete basin walls and base slabs under construction."
   ]
  }
 }
];
