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
    "Suyun davranışı genel olarak iki bileşenle ele alınır. Suyun bir kısmı hazneyle birlikte hareket eder ve duvarlara ani bir basınç uygular; bu itkisel (impulsive) etkidir. Serbest yüzeye yakın kısım ise daha uzun periyotla çalkalanır; bu da çalkalanma (konvektif) etkisidir.",
    "Çalkalanma, duvarlara ve temele gelen kuvvetlerin yanı sıra su yüzeyinde dalgalanma oluşturur. Bu dalgalanma, haznede bırakılacak hava payını ve varsa örtü tasarımını ilgilendirir.",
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
   "tr": "Deprem Yönetmeliği (TBDY 2018) Statik Projeye Nasıl Yansır?",
   "en": "How the Turkish Seismic Code (TBDY 2018) Shapes a Structural Design"
  },
  "summary": {
   "tr": "Türkiye Bina Deprem Yönetmeliği'nin statik projede hangi kararları etkilediğine genel bir bakış.",
   "en": "A general look at the design decisions influenced by the Turkish Building Earthquake Code."
  },
  "body": {
   "tr": [
    "Türkiye Bina Deprem Yönetmeliği (TBDY 2018), 1 Ocak 2019'dan bu yana yeni binaların deprem hesabında ve mevcut binaların değerlendirilmesinde uygulanan temel yönetmeliktir. Betonarme tasarım kuralları için TS 500 ile birlikte kullanılır. Bu notta yönetmeliğin statik projeye nasıl yansıdığını genel hatlarıyla ele alıyoruz.",
    "## Konuma Özgü Deprem Tehlikesi",
    "TBDY 2018 ile birlikte deprem tehlikesi il ya da bölge bazında değil, yapının bulunduğu konuma göre tanımlanmaktadır. Tasarımda kullanılan deprem etkileri, AFAD'ın Türkiye Deprem Tehlike Haritası'ndan yapının koordinatlarına göre elde edilir. Bu nedenle birbirine yakın yapılar için de farklı tasarım değerleri söz konusu olabilir.",
    "## Zemin Koşulları",
    "Yerel zemin sınıfı, yapıya etkiyen deprem kuvvetlerinin büyüklüğünü doğrudan etkiler. Bu nedenle zemin etüdü raporu, statik projenin başlangıç verilerinden biridir. Zemin özellikleri temel sisteminin seçiminde de belirleyici rol oynar.",
    "## Bina Sınıflandırması ve Taşıyıcı Sistem",
    "Yönetmelik binaları kullanım amacına, yüksekliğine ve bulundukları yerin deprem tehlikesine göre sınıflandırır. Bu sınıflar; uygulanacak hesap yöntemini, taşıyıcı sistemden beklenen süneklik düzeyini ve kullanılabilecek sistem türlerini belirler. Çerçeve, perde ya da ikisinin birlikte kullanıldığı taşıyıcı sistemlerden hangisinin seçileceği bu çerçevede değerlendirilir.",
    "## Projeye Yansıması",
    "Bu kararlar sonunda kolon ve perde boyutlarına, donatı miktarlarına ve donatı detaylarına yansır. Yönetmelik ayrıca yapının deprem altındaki yer değiştirmelerine ve planda ya da düşeyde düzensizliklere ilişkin kontroller tanımlar. Mimari tasarımın erken aşamada statik projeyle birlikte ele alınması, bu kontrollerin daha dengeli bir taşıyıcı sistemle sağlanmasına yardımcı olur.",
    "Mevcut binalar için ise yönetmeliğin 15. bölümü, deprem performansının değerlendirilmesini ve gerektiğinde güçlendirme tasarımını kapsar.",
    "Vektörel Yapı olarak betonarme yapıların statik projelerini TBDY 2018 ve TS 500'e göre hazırlıyor, mevcut yapılarda performans analizi ve güçlendirme projeleri yürütüyoruz. Görseldeki model, Aliağa'daki Şakran konut projesine aittir."
   ],
   "en": [
    "The Turkish Building Earthquake Code (TBDY 2018) has been the main code for the seismic design of new buildings and the assessment of existing ones in Türkiye since 1 January 2019. It is used together with TS 500 for reinforced concrete design rules. This note gives a general outline of how the code shapes a structural design.",
    "## Site-Specific Seismic Hazard",
    "Under TBDY 2018, seismic hazard is defined for the building's own location rather than by province or zone. The seismic actions used in design are obtained from the AFAD Turkish Earthquake Hazard Map using the coordinates of the site. Buildings close to each other may therefore have different design values.",
    "## Ground Conditions",
    "The local soil class directly affects the magnitude of the earthquake forces acting on the structure. The geotechnical report is therefore one of the starting inputs of the structural design, and the soil properties also play a decisive role in the choice of foundation system.",
    "## Building Classification and Structural System",
    "The code classifies buildings by occupancy, height and the seismic hazard of the site. These classes determine the analysis method, the expected ductility level of the structural system and the system types that may be used. The choice between frames, shear walls or a combination of both is made within this framework.",
    "## Effect on the Design",
    "These decisions are ultimately reflected in the sizes of columns and walls, the amount of reinforcement and its detailing. The code also sets out checks on lateral displacements under earthquake loading and on irregularities in plan and elevation. Considering the architectural design together with the structural design at an early stage helps to meet these checks with a more balanced structural system.",
    "For existing buildings, Chapter 15 of the code covers the assessment of seismic performance and, where needed, the design of strengthening.",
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
    "Betonda çatlaklar farklı nedenlerle oluşabilir. Suyun basıncı ve toprak itkisi gibi yükler, duvarlarda ve tabanda eğilme ve çekme etkileri yaratır. Bunların yanında betonun prizi sırasındaki ısı değişimleri, kuruma ve rötre, mevsimsel sıcaklık farkları ve yapının farklı bölümlerinin birbirini kısıtlaması da çatlaklara yol açabilir. Bu etkilerin bir kısmı, yapı henüz suyla doldurulmadan önce ortaya çıkar. Bu nedenle çatlak davranışı, yalnızca işletme yükleri altında değil, inşaat süreci boyunca da düşünülür.",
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
 }
];
