const projects = [
  {
    "id": "load",
    "topics": [
      "analog",
      "power",
      "hardware",
      "pcb"
    ],
    "title": [
      "Akım sınırlamalı elektronik yük",
      "Current-limited electronic load"
    ],
    "area": [
      "Analog elektronik · Devre tasarımı",
      "Analog electronics · Circuit design"
    ],
    "summary": [
      "Ayarlanabilir akım sınırına sahip elektronik yükün devre tasarımı, PCB üretimi ve prototip montajı.",
      "Circuit design, PCB fabrication and assembly of an electronic load with an adjustable current limit."
    ],
    "notes": [
      [
        "Akım eşiği",
        "Current threshold",
        "İşlemsel yükselteç şönt gerilimini yükseltir. Potansiyometre referansı belirler. Karşılaştırıcı transistörü kontrol eder. İdeal eşik I = Vref / (A × Rşönt). Kazanç ve direnç değerleri olmadan sayısal sınır belirsiz.",
        "An op amp amplifies the shunt voltage. A potentiometer sets the reference and a comparator controls the transistor. The ideal threshold is I = Vref / (A × Rshunt). The numerical limit depends on gain and resistance."
      ],
      [
        "Prototip üretimi",
        "Prototype fabrication",
        "Bakır plakete desen aktarımı ve aşındırmadan sonra kart delindi, bileşenler lehimlendi ve soğutucular takıldı. Akım sınırı ve ısıl performans için ölçüm kaydı bulunmuyor.",
        "Pattern transfer and etching were followed by drilling, soldering and heat sink installation. No measurements of the current limit or thermal performance are available."
      ]
    ],
    "photos": [
      [
        "load/assembled.jpg",
        "Montajlı elektronik yük ve soğutucular",
        "Assembled electronic load and heat sinks"
      ],
      [
        "load/layout.png",
        "Elektronik yük · PCB yerleşimi",
        "Electronic load · PCB layout"
      ],
      [
        "load/circuit.png",
        "Besleme ve kontrol devresi",
        "Power and control schematic"
      ],
      [
        "load/model.png",
        "Orijinal kartın üç boyutlu tasarım görünümü",
        "Original 3D board design view"
      ],
      [
        "load/copper.jpg",
        "Üretim aşamasında bakır plaket",
        "Copper board during fabrication"
      ],
      [
        "load/solder.jpg",
        "Kartın lehim yüzü",
        "Solder side of the board"
      ]
    ],
    "video": "https://youtu.be/OZKmLbZWrCc"
  },
  {
    "id": "motionvr",
    "topics": [
      "hardware",
      "pcb",
      "embedded",
      "digital"
    ],
    "title": [
      "MotionVR",
      "MotionVR"
    ],
    "area": [
      "Hareket takibi · Prototip",
      "Motion tracking · Prototype"
    ],
    "summary": [
      "Sekiz kablosuz hareket takip modülü için taşıyıcı kart tasarladım, prototipleri ürettim ve SlimeVR entegrasyonuna katkıda bulundum.",
      "I designed and built carrier boards for eight wireless trackers and contributed to SlimeVR integration."
    ],
    "notes": [
      [
        "Veri yolu",
        "Data path",
        "BMI160 üç eksende ivme ve açısal hız ölçer. ESP8266 tabanlı D1 Mini, veriyi 2,4 GHz Wi-Fi üzerinden SlimeVR sunucusuna iletir. Sunucu yönelimleri avatara aktarır.",
        "The BMI160 senses acceleration and angular velocity on three axes. An ESP8266 D1 Mini sends readings over 2.4 GHz Wi-Fi to SlimeVR, which maps orientations to the avatar."
      ],
      [
        "Üretim ve montaj",
        "Fabrication and assembly",
        "KiCad yerleşiminde anten altında bakırsız alan bıraktım. Modülleri değiştirilebilir taşıyıcıya lehimledim. Aşındırma sırasında kopan hatlar tel ve lehimle onarıldı. Ara parçalar BMI160 ile D1 Mini arasında açıklık sağladı.",
        "I left a copper keepout under the antenna in KiCad and soldered the modules onto a carrier. Broken etched traces were repaired with wire and solder. Spacers provided clearance between the BMI160 and D1 Mini."
      ],
      [
        "Gözlemler",
        "Observations",
        "Sekiz modül üretildi. Altı atanmış takipçinin ekranında 16–26 ms görülüyor. Rapordaki 10–15 ms gözleminin ağ koşulları ve ölçüm yöntemi belirsiz. Manyetometresiz yönelim tahmininde uzun kullanımda sapma gözlendi.",
        "Eight nodes were built. The screen shows 16–26 ms for six assigned trackers. Network conditions and timing methods for the reported 10–15 ms observation remain unclear. Heading drift appeared during extended use without a magnetometer."
      ]
    ],
    "photos": [
      [
        "tracker.jpg",
        "Montajlı modül ve pil yalıtımı",
        "Assembled node and battery insulation"
      ],
      [
        "layout.jpg",
        "KiCad taşıyıcı yerleşimi",
        "KiCad carrier layout"
      ],
      [
        "copper.jpg",
        "Bakır plaketlerin aşındırılması",
        "Etched copper boards"
      ],
      [
        "nodes.jpg",
        "Sekiz takip modülü",
        "Eight trackers"
      ],
      [
        "p30_1.jpg",
        "SlimeVR ekranı · Altı atanmış modül",
        "SlimeVR · Six assigned nodes"
      ]
    ],
    "spec": [
      [
        "Sensör",
        "Sensor",
        "BMI160"
      ],
      [
        "İşlemci",
        "Controller",
        "ESP8266 · D1 Mini"
      ],
      [
        "Besleme",
        "Power",
        "TP4056 · Li-Po 3,7 V · 1000 mAh"
      ],
      [
        "Enerji",
        "Energy",
        "3,7 Wh nominal"
      ]
    ]
  },
  {
    "id": "emi",
    "topics": [
      "hardware",
      "pcb",
      "power",
      "analog"
    ],
    "title": [
      "İki hatlı EMI filtresi",
      "Two-line EMI filter"
    ],
    "area": [
      "Güç elektroniği · PCB tasarımı",
      "Power electronics · PCB design"
    ],
    "summary": [
      "Diferansiyel ve ortak mod girişimini azaltmak için iki kademeli bir filtre tasarladım. Aynı devre için 3 mm ve 5 mm hat genişliklerine sahip iki PCB yerleşimi hazırladım.",
      "I designed a two-stage filter to reduce differential-mode and common-mode interference. I created two PCB layouts for the same circuit using 3 mm and 5 mm power traces."
    ],
    "notes": [
      [
        "Diferansiyel mod",
        "Differential mode",
        "Girişte 68 µH seri bobin (L5) ve iki hat arasındaki 470 µF kondansatör (C8) bir LC alçak geçiren filtre oluşturuyor. Bu kademe iki hat arasındaki gerilim farkında oluşan girişimi azaltıyor.",
        "A 68 µH series inductor (L5) and a 470 µF capacitor (C8) across the two lines form a low-pass LC stage at the input. This stage attenuates interference in the voltage difference between the lines."
      ],
      [
        "Ortak mod",
        "Common mode",
        "İki hat ortak mod bobininden (L2) geçiyor. Çıkışta C9 ve C10, her hattı 100 pF üzerinden koruyucu toprağa (PE) bağlıyor. PCB’de PE ile güç dönüş hattını ayrı tuttum.",
        "Both lines pass through the common-mode choke (L2). At the output, C9 and C10 each connect one line to protective earth (PE) through 100 pF. I kept PE separate from the power return on the PCB."
      ],
      [
        "Frekans cevabı",
        "Frequency response",
        "Özgün simülasyonda 1 V AC kaynak ve 100 Ω yük kullanıldı. Kırmızı eğri diferansiyel mod cevabını, mavi eğri ortak mod cevabını gösteriyor. Diferansiyel mod eğrisinde 1 kHz civarında bir tepe görülüyor.",
        "The original simulation used a 1 V AC source and a 100 Ω load. The red trace shows the differential-mode response and the blue trace shows the common-mode response. The differential response peaks near 1 kHz."
      ]
    ],
    "photos": [
      [
        "emi/board.png",
        "EMI filtresi · 3B PCB görünümü",
        "EMI filter · 3D PCB view"
      ],
      [
        "emi/pcb-3mm.png",
        "PCB yerleşimi · 3 mm ana hatlar",
        "PCB layout · 3 mm main traces"
      ],
      [
        "emi/pcb-5mm.png",
        "PCB yerleşimi · 5 mm ana hatlar",
        "PCB layout · 5 mm main traces"
      ],
      [
        "emi/circuit.png",
        "EMI filtresi · Devre şeması",
        "EMI filter · Circuit schematic"
      ],
      [
        "emi/schematic.png",
        "İki kademeli filtre ve simülasyon devresi",
        "Two-stage filter and simulation circuit"
      ],
      [
        "emi/response.png",
        "Simülasyon · Diferansiyel ve ortak mod frekans cevabı",
        "Simulation · Differential and common-mode frequency response"
      ]
    ],
    "spec": [
      [
        "Kart boyutu",
        "Board size",
        "84 × 58 mm"
      ],
      [
        "Bakır katman",
        "Copper layers",
        "2"
      ],
      [
        "Ana hat genişlikleri",
        "Main trace widths",
        "3 mm / 5 mm"
      ],
      [
        "Kart başına via",
        "Vias per board",
        "72"
      ]
    ]
  },
  {
    "id": "heater",
    "topics": ["hardware", "pcb"],
    "title": ["Esnek rezistif ısıtıcı", "Flexible resistive heater"],
    "area": ["Esnek devre · Tasarım", "Flexible circuit · Design"],
    "summary": [
      "10 V beslemede 3 W ve 6 W güç hedefleri için aynı 30 × 20 mm alana iki farklı rezistif iz deseni tasarladım.",
      "I designed two resistive trace patterns for the same 30 × 20 mm footprint, targeting 3 W and 6 W at 10 V."
    ],
    "photos": [
      ["heater/3w-cad.png", "10 V · 3 W hedefi — EasyEDA kart görünümü", "10 V · 3 W target — EasyEDA board view"],
      ["heater/6w-cad.png", "10 V · 6 W hedefi — EasyEDA kart görünümü", "10 V · 6 W target — EasyEDA board view"],
      ["heater/3w.svg", "10 V · 3 W hedefi — Rezistif iz deseni, yaklaşık 0,25 mm iz genişliği", "10 V · 3 W target — Resistive pattern, approximately 0.25 mm trace width"],
      ["heater/6w.svg", "10 V · 6 W hedefi — Rezistif iz deseni, 0,40 mm iz genişliği", "10 V · 6 W target — Resistive pattern, 0.40 mm trace width"]
    ],
    "notes": [
      [
        "Güç hedefinden iz geometrisine", "From target power to trace geometry",
        "Poliimid üzerinde 50 µm kalınlığında FeCrAl folyo öngördüm. Her iki desende de şeridi paralel sıralar ve yay biçimli dönüşlerle iki bağlantı pedi arasına yerleştirdim. Sabit gerilimde gücü iki katına çıkarmak için hedef direnci yarıya indirdim (R = V²/P).",
        "I specified 50 µm FeCrAl foil on polyimide and routed each strip between two pads using parallel runs and curved turns. To double the power at a fixed voltage, I halved the target resistance (R = V²/P)."
      ],
      [
        "3 W hedefi · 33,33 Ω", "3 W target · 33.33 Ω",
        "Daha yüksek direnç için yaklaşık 0,25 mm genişliğinde, 326 mm uzunluğunda bir şerit kullandım. Bu hedefe karşılık gelen nominal akım 0,30 A.",
        "For the higher resistance, I used a narrower strip approximately 0.25 mm wide and 326 mm long. The corresponding nominal current is 0.30 A."
      ],
      [
        "6 W hedefi · 16,67 Ω", "6 W target · 16.67 Ω",
        "Aynı alanda direnci düşürmek için şeridi 0,40 mm’ye genişlettim ve toplam iz uzunluğunu yaklaşık 261 mm’ye indirdim. Bu tasarımın nominal akım hedefi 0,60 A.",
        "To reduce resistance within the same footprint, I widened the strip to 0.40 mm and shortened the trace to approximately 261 mm. The nominal current target is 0.60 A."
      ]
    ]
  },
  {
    "id": "ir",
    "topics": [
      "hardware",
      "pcb",
      "analog",
      "digital"
    ],
    "title": [
      "Kızılötesi algılama ve röle kontrolü",
      "Infrared sensing and relay control"
    ],
    "area": [
      "Donanım · PCB tasarımı",
      "Hardware · PCB design"
    ],
    "summary": [
      "Dört katmanlı kartın komponent yerleşimini ve hat yönlendirmesini Altium Designer’da tamamladım.",
      "I placed components and routed a four-layer board in Altium Designer."
    ],
    "notes": [
      [
        "Optik eşik ve sayaç",
        "Optical threshold and counter",
        "TSAL6200 vericinin ışığını PT334-6B algılar. LM358 sensör gerilimini ayarlı referansla karşılaştırır. CD4017’nin ikinci sayım çıkışı reset girişine döner. Q1 çıkışı 2N7002 üzerinden röleyi sürer. D1 bobin gerilimini sınırlar.",
        "The PT334-6B senses light from the TSAL6200. An LM358 compares the sensor voltage with an adjustable reference. The CD4017 second count resets the counter. The Q1 output drives the relay through a 2N7002. D1 clamps coil voltage."
      ],
      [
        "Yerleşim",
        "Layout",
        "Optik giriş, sayaç ve röle kart üzerinde sıralı. İki iç katmanda GND poligonları var. 19 Ağustos 2026 DRC kaydı dokuz kuralda sıfır ihlal gösteriyor.",
        "The optical input, counter and relay follow the signal path. Both inner layers carry ground pours. The 19 August 2026 DRC report lists zero violations across nine rules."
      ]
    ],
    "photos": [
      [
        "ir/board.png",
        "PCB · Altium Designer 3B görünümü",
        "PCB · Altium Designer 3D view"
      ],
      [
        "ir/ir1.png",
        "Optik giriş şeması",
        "Optical input schematic"
      ],
      [
        "ir/ir2.png",
        "Sayaç ve röle şeması",
        "Counter and relay schematic"
      ]
    ],
    "spec": [
      [
        "Boyut",
        "Size",
        "82 × 45,1 mm"
      ],
      [
        "Katman",
        "Layers",
        "4"
      ],
      [
        "Bileşen",
        "Components",
        "23"
      ],
      [
        "Via",
        "Vias",
        "18"
      ]
    ]
  },
  {
    "id": "gis",
    "topics": [
      "renewable",
      "gis",
      "analysis",
      "energy",
      "optimization"
    ],
    "title": [
      "CBS Tabanlı Ankara Güneş Enerjisi Santrali Yer Seçimi Optimizasyonu",
      "GIS-Based Solar Power Plant Site Optimization in Ankara"
    ],
    "area": [
      "Enerji sistemleri · Mekânsal analiz",
      "Energy systems · Spatial analysis"
    ],
    "summary": [
      "Ankara’da güneş santrali için aday alanları belirlemek üzere ArcGIS ArcMap’te yedi veri seti birleştirildi.",
      "Seven datasets were combined in ArcGIS ArcMap to identify candidate sites for solar power plants in Ankara."
    ],
    "notes": [
      [
        "Çalışma alanı",
        "Study area",
        "Harita Genel Müdürlüğünün idari sınır vektörü ve Clip aracıyla ulusal veriler Ankara il sınırlarına kırpıldı. Sayısal yükseklik modeli (DEM), eğim ve bakı hesaplarının temelini oluşturdu. Spatial Analyst Hillshade aracıyla arazi kabartısı incelendi.",
        "The Clip tool restricted national data to Ankara Province using the administrative boundary from the General Directorate of Mapping. The digital elevation model (DEM) provided the basis for slope and aspect. Spatial Analyst Hillshade provided a view of terrain relief."
      ],
      [
        "Güneş ve arazi",
        "Solar resource and terrain",
        "Global Solar Atlas yıllık ışınımı kWh/m² olarak sağladı. Slope aracıyla 0–63° aralığında eğim hesaplandı. 0–4° aralığı daha az tesviye gerektirebileceği için öncelikliydi. Aspect aracıyla güney, güneydoğu ve güneybatı yönleri önceliklendirildi.",
        "Global Solar Atlas supplied annual irradiation in kWh/m². The Slope tool returned 0–63°. The model favoured 0–4° to limit grading. The Aspect tool identified south, southeast and southwest slopes as preferred orientations."
      ],
      [
        "Şebeke erişimi",
        "Grid access",
        "Overpass Turbo üzerinden OpenStreetMap enerji nakil hatları sorgulandı. İl sınırına kırpılan hatlara en kısa doğrusal mesafe Euclidean Distance ile hesaplandı. Bu mesafe olası bağlantı uzunluğunu taramak için kullanıldı. Hat kapasitesi ve güzergâh ayrıca incelenmeli.",
        "Overpass Turbo supplied transmission line data from OpenStreetMap. Euclidean Distance measured straight-line distance to the nearest clipped line. This screens potential connection length. Capacity and routing require separate checks."
      ],
      [
        "Çok kriterli karar analizi",
        "Multi-criteria decision analysis",
        "Reclassify ile dört katmana 1 (en düşük) ile 5 (en yüksek) arasında puan verildi. Işınımda yüksek değerler, eğim ve mesafede düşük değerler avantajlı. Weighted Overlay her hücrede puanları ağırlıklarıyla topladı. Işınım enerji potansiyelini, eğim inşaat koşullarını, bakı güneşe yönelimi ve mesafe bağlantı ihtiyacını temsil ediyor. Uygunluk skoru = 0,35 × ışınım + 0,25 × eğim + 0,20 × bakı + 0,20 × yakınlık.",
        "Reclassify scored four layers from 1 (least suitable) to 5 (most suitable). Higher irradiation, gentler slopes and shorter distances score higher. Weighted Overlay combines scores for each cell. Irradiation represents energy potential, slope affects construction, aspect captures orientation and distance approximates connection needs. Suitability score = 0.35 × irradiation + 0.25 × slope + 0.20 × aspect + 0.20 × proximity."
      ],
      [
        "Arazi kullanımı ve sonuç",
        "Land cover and outcome",
        "CORINE Land Cover 2018 katmanı hesaplamadan sonra kontrol için kullanıldı. Orman, havalimanı ve kent merkezleriyle çakışmalar incelendi. Mera ve seyrek bitki örtülü alanlar değerlendirildi. Mavi bölgeler en yüksek uygunluk sınıfını gösteriyor. Harita ön fizibilite için aday alanları belirliyor. Saha ve yatırım kararı ek inceleme gerektiriyor.",
        "CORINE Land Cover 2018 served as a check after scoring. The review covered overlap with forests, airports and urban centres, as well as pasture and sparse vegetation. Blue indicates the highest suitability class. The map identifies candidates for preliminary feasibility studies. Site and investment decisions require further assessment."
      ]
    ],
    "photos": [
      [
        "g15_0.png",
        "Nihai uygunluk · Mavi en yüksek sınıf",
        "Final suitability · Blue marks the highest class"
      ],
      [
        "g3_0.png",
        "DEM · Yükseklik 2.042 m’ye ulaşıyor",
        "DEM · Elevation reaches 2,042 m"
      ],
      [
        "g4_0.png",
        "Hillshade · Aydınlatma ile yüzey biçimi",
        "Hillshade · Relief under simulated lighting"
      ],
      [
        "g5_0.png",
        "Ankara il sınırı · Analiz maskesi",
        "Ankara Province · Analysis boundary"
      ],
      [
        "g6_0.png",
        "Yıllık ışınım · Güneyde daha yüksek değerler",
        "Annual irradiation · Higher values in the south"
      ],
      [
        "g7_0.png",
        "Eğim · Yeşil alanlar 0–4°",
        "Slope · Green areas span 0–4°"
      ],
      [
        "g8_0.png",
        "Bakı · Yamaç yönleri",
        "Aspect · Slope orientation"
      ],
      [
        "g9_0.png",
        "İletim hatları · © OpenStreetMap katkıda bulunanlar",
        "Transmission lines · © OpenStreetMap contributors"
      ],
      [
        "g10_0.png",
        "Öklid mesafesi · Sarı ve turuncu yakın bölgeler",
        "Euclidean distance · Yellow and orange indicate proximity"
      ],
      [
        "g11_0.png",
        "CORINE 2018 · Arazi örtüsü kontrolü",
        "CORINE 2018 · Land cover check"
      ],
      [
        "g12_0.png",
        "Dört kriterin uygunluk sınıfları",
        "Suitability classes for four criteria"
      ],
      [
        "g13_2.png",
        "Işınım dağılımı · Jenks doğal kırılmaları",
        "Irradiation distribution · Jenks natural breaks"
      ],
      [
        "g13_3.png",
        "Işınım sınıf aralıkları",
        "Irradiation class intervals"
      ],
      [
        "g13_4.png",
        "Yeniden sınıflandırma · Işınım puanları",
        "Reclassification · Irradiation scores"
      ]
    ]
  },
  {
    "id": "motor",
    "topics": [
      "hardware",
      "digital"
    ],
    "title": [
      "Motor sayacı sistemi",
      "Engine counter system"
    ],
    "area": [
      "Donanım testi · EMI",
      "Hardware testing · EMI"
    ],
    "summary": [
      "ELBESIS Elektronik Savunma Sistemleri’nde aday mühendis olarak Altay tankında kullanılması planlanan motor sayacı sisteminin kartlarında arıza tespiti yaptım. EMI testlerinde gözlenen yüksek gürültü seviyesine yönelik revizyon önerileri hazırladım.",
      "As a trainee engineer at ELBESIS Elektronik Savunma Sistemleri, I diagnosed board faults in an engine counter system intended for the Altay tank and proposed design changes to address high noise levels observed during EMI testing."
    ],
    "photos": [],
    "notes": [
      [
        "Arıza tespiti",
        "Fault diagnosis",
        "Ekran ve güç kartlarında besleme gerilimlerini ölçtüm. Mikrodenetleyici devrelerini, EEPROM’u ve şerit kablo bağlantılarını kontrol ederek arızanın kaynağını araştırdım.",
        "I measured supply voltages on the display and power boards. I checked the microcontroller circuits, EEPROM and ribbon cable connections to trace the source of each fault."
      ],
      [
        "EMI testleri ve sonuçları",
        "EMI testing and results",
        "ATAQ İleri Teknoloji’de çalışan kartlar üzerinde gerçekleştirilen MIL-STD kapsamındaki elektromanyetik girişim (EMI) testlerini takip ettim. Test sırasında kartta yüksek seviyede elektriksel gürültü gözlendi ve cihaz testi geçemedi.",
        "I monitored electromagnetic interference (EMI) tests on functional boards at ATAQ İleri Teknoloji under MIL-STD requirements. The tests revealed high levels of electrical noise on the board, and the device failed the test."
      ],
      [
        "Revizyon önerisi",
        "Proposed revision",
        "Dijital girişlerin boşta kaldığında kararlı bir lojik seviyede tutulması için pull-up ve pull-down dirençlerinin değerlerinin ve bağlantılarının gözden geçirilmesini önerdim. Bu değişiklikle girişlerin gürültüye bağlı hatalı seviye değişimlerine karşı daha dayanıklı olmasını amaçladım.",
        "I recommended reviewing the values and connections of the pull-up and pull-down resistors to keep undriven digital inputs at a defined logic level. The aim was to reduce false transitions caused by electrical noise."
      ]
    ]
  },
  {
    "id": "academic",
    "topics": [
      "rf",
      "simulation",
      "hardware",
      "analog"
    ],
    "title": [
      "Akademik Elektronik, RF ve Anten Tasarımı Projeleri",
      "Academic Electronics, RF & Antenna Design Projects"
    ],
    "area": [
      "RF ve anten · Laboratuvar",
      "RF & antennas · Laboratory"
    ],
    "summary": [
      "144 MHz RF osilatörü ve yükselteci, karıştırıcı devreleri, antenler ve empedans uyumlama üzerine 11 çalışma.",
      "11 studies on 144 MHz RF oscillators and amplifiers, mixers, antennas and impedance matching."
    ],
    "photos": [],
    "notes": [],
    "children": [
      {
        "id": "academic/oscillator",
        "area": [
          "RF ve Mikrodalga Devre Tasarımı",
          "RF & Microwave Circuit Design"
        ],
        "topics": [
          "rf",
          "simulation",
          "hardware"
        ],
        "title": [
          "144 MHz transistörlü RF osilatörü",
          "144 MHz transistor RF oscillator"
        ],
        "summary": [
          "144 MHz için modellenen RF osilatörünün mikroşerit kartı ve osiloskopta kaydedilen çıkış dalga biçimi.",
          "The microstrip prototype and recorded output waveform of an RF oscillator modelled for 144 MHz."
        ],
        "notes": [
          [
            "Salınım koşulları",
            "Oscillation conditions",
            "10 V beslemeli 2N1893 ADS modelinde S-parametreleri ve yük kararlılık çemberi incelendi. 144 MHz’teki ilk modelde |S₁₁| = 1,002 elde edildi. Osilatörün büyük sinyal davranışı için OscPort ile harmonik denge analizi yapıldı.",
            "S-parameters and the load stability circle were examined for the 10 V circuit. The initial model gave |S₁₁| = 1.002 at 144 MHz. A harmonic balance setup with OscPort was used for large-signal behaviour."
          ],
          [
            "Prototip ve bakır yerleşimi",
            "Prototype and copper layout",
            "Kartın solunda besleme bağlantısı ve hava nüveli bobin, ortasında transistör, sağında koaksiyel RF çıkışı bulunuyor. Ölçülü referans yerleşim, ayar kolunu ve mikroşerit bağlantıları prototiple karşılaştırmayı sağlıyor.",
            "The supply connection and air-core coil sit on the left, the transistor in the centre and the coaxial RF output on the right. The dimensioned reference layout shows how the tuning branch and microstrip connections correspond to the prototype."
          ],
          [
            "Simülasyon ve ölçüm",
            "Simulation and measurement",
            "ADS’te temel bileşen yaklaşık 10 dBm, ikinci harmonik yaklaşık −20 dBm seviyesinde. Osiloskop kaydında 144,0 MHz okunuyor. Ölçüm hedef frekansla örtüşüyor. Çıkış gücü ve harmonik seviyeleri yalnızca simülasyondan alınmıştır.",
            "ADS shows a fundamental near 10 dBm and a second harmonic near −20 dBm. The oscilloscope reads 144.0 MHz, consistent with the target frequency. Output power and harmonic levels come from simulation only."
          ]
        ],
        "photos": [
          [
            "academic/oscillator/prototype.png",
            "RF osilatörü · Montajlı prototip ve koaksiyel çıkış",
            "RF oscillator · Assembled prototype and coaxial output"
          ],
          [
            "academic/oscillator/layout.png",
            "PCB bakır deseni · 40,5 × 65 mm ölçülü mikroşerit referans yerleşimi",
            "PCB copper pattern · 40.5 × 65 mm microstrip reference layout"
          ],
          [
            "academic/oscillator/scope.png",
            "Osiloskop kaydı · 144,0 MHz, 5 ns/bölme, 100 mV/bölme",
            "Oscilloscope capture · 144.0 MHz, 5 ns/div, 100 mV/div"
          ],
          [
            "academic/oscillator/small-signal.png",
            "ADS · Küçük sinyal modeli",
            "ADS · Small-signal model"
          ],
          [
            "academic/oscillator/stability.png",
            "144 MHz · Kararlılık çemberi ve S matrisi",
            "144 MHz · Stability circle and S matrix"
          ],
          [
            "academic/oscillator/oscport.png",
            "ADS · OscPort ile harmonik denge modeli",
            "ADS · Harmonic balance model with OscPort"
          ],
          [
            "academic/oscillator/harmonics.png",
            "Simülasyon · Harmonikler ve çıkış dalga biçimi",
            "Simulation · Harmonics and output waveform"
          ]
        ]
      },
      {
        "id": "amplifier",
        "topics": [
          "rf",
          "analog",
          "simulation"
        ],
        "title": [
          "144 MHz RF yükselteç",
          "144 MHz RF amplifier"
        ],
        "area": [
          "RF ve Mikrodalga Devre Tasarımı",
          "RF & Microwave Circuit Design"
        ],
        "summary": [
          "BFR96 yükseltecin kazancı ve yük kararlılığı Keysight ADS ile incelendi.",
          "BFR96 gain and load stability were evaluated in Keysight ADS."
        ],
        "notes": [
          [
            "Küçük sinyal",
            "Small signal",
            "10 V beslemeli ortak emetör katında 15 kΩ ve 220 kΩ baz kutuplamasını belirler. Kolektör bobini DC besleme sağlar. 50 Ω portlarda DC bloklar bulunur.",
            "A 15 kΩ and 220 kΩ divider biases the common-emitter stage at a 10 V supply. The collector coil feeds DC and both 50 Ω ports use DC blocks."
          ],
          [
            "Özgün ADS sonuçları",
            "Original ADS results",
            "144 MHz’te S21 23,328 dB. Çıkış ağına 130 nH paralel bobin ve 30 pF seri kapasite eklenen harmonik denge analizinde −20 dBm girişte 3,328 dBm çıkış görüldü.",
            "S21 reached 23.328 dB at 144 MHz. Harmonic balance with a 130 nH shunt inductor and 30 pF series capacitor gave 3.328 dBm output at −20 dBm input."
          ]
        ],
        "photos": [
          [
            "Z02.png",
            "ADS · S matrisi ve kazanç çemberi",
            "ADS · S matrix and gain circle"
          ],
          [
            "Z09.png",
            "Ortak emetör katı",
            "Common-emitter stage"
          ],
          [
            "Z07.png",
            "Harmonik denge devresi",
            "Harmonic balance circuit"
          ],
          [
            "Z13.png",
            "ADS güç taraması",
            "ADS power sweep"
          ]
        ]
      },
      {
        "id": "academic/dipole",
        "area": [
          "Anten Tasarımı ve Elektromanyetik Simülasyon",
          "Antenna Design & Electromagnetic Simulation"
        ],
        "topics": [
          "rf",
          "simulation",
          "hardware"
        ],
        "title": [
          "433 MHz tel dipol ve yansıma ölçümleri",
          "433 MHz wire dipole and reflection measurements"
        ],
        "summary": [
          "Tel dipolün HFSS modeli, prototipin açısal alım deneyi ve giriş yansıması ölçümleriyle birlikte incelendi.",
          "The wire dipole study combines an HFSS model with angular reception tests and input reflection measurements."
        ],
        "notes": [
          [
            "HFSS modeli",
            "HFSS model",
            "İki iletken kol arasındaki besleme aralığı 5 mm olarak tanımlandı. 433 MHz hedefi için 216,5–649,5 MHz aralığında frekans taraması ayarlandı. Farklı kol boylarıyla giriş uyumu ve ışıma örüntüsü incelendi.",
            "The two conducting arms were separated by a 5 mm feed gap. A sweep from 216.5 to 649.5 MHz was set up around the 433 MHz target to examine input matching and radiation patterns for different arm lengths."
          ],
          [
            "Alım deneyi",
            "Reception test",
            "İlk düzenekte verici ve alıcı arasındaki açı değiştirildi. Kaydedilen bağıl sinyal seviyesi 0° konumunda −8 dB, 45° konumunda −12 dB ve 90° konumunda −14 dB oldu. Bu değerler alım seviyesini gösteriyor.",
            "In the first setup, the relative received level fell from −8 dB at 0° to −12 dB at 45° and −14 dB at 90° as the angle between the transmitter and receiver changed."
          ],
          [
            "Prototip ölçümü",
            "Prototype measurement",
            "İkinci düzenekte en düşük S₁₁ yaklaşık 356 MHz’te −18,242 dB olarak kaydedildi. Ölçümdeki minimum, 433 MHz tasarım hedefinin altında kaldı.",
            "In a second setup, the lowest measured S₁₁ was −18.242 dB near 356 MHz. The minimum occurred below the 433 MHz design target."
          ]
        ],
        "photos": [
          [
            "academic/dipole/prototype.jpg",
            "Ölçüm düzeneğindeki tel elemanlar",
            "Wire elements on the test fixture"
          ],
          [
            "academic/dipole/s11.png",
            "Ölçülen S₁₁ ve frekans işaretçileri",
            "Measured S₁₁ with frequency markers"
          ],
          [
            "academic/dipole/feed.png",
            "HFSS · Besleme aralığı",
            "HFSS · Feed gap"
          ],
          [
            "academic/dipole/sweep.png",
            "HFSS · Frekansa göre giriş yansıması",
            "HFSS · Input reflection versus frequency"
          ],
          [
            "academic/dipole/pattern.png",
            "HFSS · 433 MHz kazanç kesiti",
            "HFSS · Gain cut at 433 MHz"
          ]
        ]
      },
      {
        "id": "academic/array",
        "area": [
          "Anten Tasarımı ve Elektromanyetik Simülasyon",
          "Antenna Design & Electromagnetic Simulation"
        ],
        "topics": [
          "rf",
          "simulation"
        ],
        "title": [
          "İki elemanlı dipol dizisi",
          "Two-element dipole array"
        ],
        "summary": [
          "İki dipolün birlikte oluşturduğu ana ve yan loblar HFSS’te incelendi.",
          "HFSS simulations show the main and side lobes produced by two dipoles."
        ],
        "notes": [
          [
            "Dizi geometrisi",
            "Array geometry",
            "433 MHz’te iki elemanın ortak ışıma örüntüsünü incelemek için dipoller aynı eksen üzerinde modellendi. İki farklı düzlemden alınan kesitler üç boyutlu kazanç dağılımıyla karşılaştırıldı.",
            "Two dipoles were modelled along a common axis at 433 MHz. Cuts in two planes were compared with the three-dimensional gain distribution."
          ],
          [
            "Simülasyon sonucu",
            "Simulation result",
            "Kutup grafiğinde θ = 90° işaretçisi toplam kazancı 4,33 dB gösteriyor. Bu sonuç HFSS modeline aittir. Dizi için fiziksel kazanç ölçümü bulunmuyor.",
            "The marker at θ = 90° reads 4.33 dB of total gain in the HFSS polar plot. No physical array gain measurement is available."
          ]
        ],
        "photos": [
          [
            "academic/array/gain.png",
            "HFSS · Üç boyutlu toplam kazanç",
            "HFSS · 3D total gain"
          ],
          [
            "academic/array/polar.png",
            "433 MHz · İki düzlemde kazanç kesitleri",
            "433 MHz · Gain cuts in two planes"
          ],
          [
            "academic/array/model.png",
            "HFSS · İki elemanın yerleşimi",
            "HFSS · Element placement"
          ]
        ]
      },
      {
        "id": "academic/loop",
        "area": [
          "Anten Tasarımı ve Elektromanyetik Simülasyon",
          "Antenna Design & Electromagnetic Simulation"
        ],
        "topics": [
          "rf",
          "simulation"
        ],
        "title": [
          "433 MHz halka anten",
          "433 MHz loop antenna"
        ],
        "summary": [
          "Dairesel bir halkanın ışıma yönleri ve 50 Ω beslemeye uyum koşulları incelendi.",
          "The study examines radiation from a circular loop and the matching requirements for a 50 Ω feed."
        ],
        "notes": [
          [
            "Tasarım yaklaşımı",
            "Design approach",
            "Halkanın endüktif reaktansını dengelemek için kapasitif ayar değerlendirildi. HFSS modelinde ideal iletken, toplu port ve açık uzayı temsil eden radyasyon sınırı kullanıldı.",
            "Capacitive tuning was considered to offset the inductive reactance of the loop. The HFSS model used a perfect conductor, a lumped port and a radiation boundary to represent free space."
          ],
          [
            "Yönlülük",
            "Directivity",
            "433 MHz’te üç boyutlu yönlülük grafiğinin tepe değeri 1,72 dBi. Halka ekseni boyunca yönlülük azalıyor. Grafikteki değer simülasyon sonucudur. 50 Ω uyumu için doğrulanmış bir ölçüm yok.",
            "The 3D directivity plot peaks at 1.72 dBi at 433 MHz and falls along the loop axis. This is a simulation result. A measured 50 Ω match has not been established."
          ]
        ],
        "photos": [
          [
            "academic/loop/directivity.png",
            "433 MHz · Simülasyondaki yönlülük dağılımı",
            "433 MHz · Simulated directivity distribution"
          ],
          [
            "academic/loop/geometry.png",
            "Halka geometrisi ve besleme noktası",
            "Loop geometry and feed point"
          ]
        ]
      },
      {
        "id": "academic/lc",
        "area": [
          "RF ve Mikrodalga Devre Tasarımı",
          "RF & Microwave Circuit Design"
        ],
        "topics": [
          "rf",
          "simulation",
          "hardware"
        ],
        "title": [
          "144 MHz LC empedans uyumlama",
          "144 MHz LC impedance matching"
        ],
        "summary": [
          "50 Ω kaynak ile 200 Ω yük arasındaki LC ağı, deney tahtasında kurularak ağ analizörüyle test edildi.",
          "An LC network matching a 50 Ω source to a 200 Ω load was assembled on a breadboard and tested with a network analyzer."
        ],
        "notes": [
          [
            "Devre ve ADS modeli",
            "Circuit and ADS model",
            "Seri 15 pF kondansatör ve yüke paralel 120 nH bobin kullanıldı. ADS’te 10–200 MHz taramasında S₁₁, 143,9 MHz’te −18,751 dB olarak hesaplandı.",
            "The network uses a 15 pF series capacitor and a 120 nH inductor in parallel with the load. A 10–200 MHz ADS sweep gave S₁₁ of −18.751 dB at 143.9 MHz."
          ],
          [
            "Laboratuvar ölçümleri",
            "Laboratory measurements",
            "İlk taramada 144,8 MHz’te −4,52 dB, ikinci taramada 143,8 MHz civarında −4,13 dB görüldü. Hedef frekansta ölçülen yansıma modeldekinden yüksek kaldı. Parazitik etkiler ve eleman toleransları olası nedenler arasında.",
            "The first sweep showed −4.52 dB at 144.8 MHz and the second about −4.13 dB near 143.8 MHz. Measured reflection near the target was higher than predicted. Component tolerances and parasitics are possible contributors."
          ]
        ],
        "photos": [
          [
            "academic/lc/bench.jpg",
            "Deney tahtasındaki LC ağı ve koaksiyel bağlantı",
            "Breadboard LC network and coaxial connection"
          ],
          [
            "academic/lc/network.png",
            "ADS · Seri C ve paralel L",
            "ADS · Series C and shunt L"
          ],
          [
            "academic/lc/ads.png",
            "ADS · S₁₁ frekans taraması",
            "ADS · S₁₁ sweep"
          ],
          [
            "academic/lc/test-a.png",
            "Ağ analizörü · İlk S₁₁ ölçümü",
            "Network analyzer · First S₁₁ measurement"
          ],
          [
            "academic/lc/test-b.png",
            "Ağ analizörü · İkinci S₁₁ ölçümü",
            "Network analyzer · Second S₁₁ measurement"
          ]
        ]
      },
      {
        "id": "academic/attenuator",
        "area": [
          "RF ve Mikrodalga Devre Tasarımı",
          "RF & Microwave Circuit Design"
        ],
        "topics": [
          "rf",
          "simulation",
          "hardware"
        ],
        "title": [
          "10 dB RF zayıflatıcı",
          "10 dB RF attenuator"
        ],
        "summary": [
          "π ve T tipi direnç ağları için tasarım hesapları, ADS sonuçları ve test kartının iki portlu ölçümleri karşılaştırıldı.",
          "The study compares resistive π and T pad calculations with ADS results and two-port measurements on a test board."
        ],
        "notes": [
          [
            "Direnç ağı",
            "Resistor network",
            "50 Ω sistemde π tipi ağın iki paralel kolunda 91 Ω, seri kolunda 68 Ω kullanıldı. Teorik iletim −10,06 dB. Eşdeğer T ağı için hesaplanan seri dirençler 25,97 Ω, paralel direnç 35,14 Ω.",
            "The 50 Ω π network has two 91 Ω shunt resistors and a 68 Ω series resistor. Calculated transmission is −10.06 dB. The equivalent T design calls for two 25.97 Ω series resistors and a 35.14 Ω shunt resistor."
          ],
          [
            "ADS ve kart ölçümü",
            "ADS and board measurements",
            "ADS taramasında 269 MHz’te |S₁₂| = 0,314 ve 404 MHz’te |S₁₁| = 0,023 görüldü. Test kartının 17 numaralı bölümünde ölçülen S₂₁, 127,42 MHz’te −10,096 dB ve 261,94 MHz’te −10,038 dB oldu. Aynı noktalarda S₁₁ sırasıyla −33,629 ve −34,513 dB.",
            "The ADS sweep gave |S₁₂| = 0.314 at 269 MHz and |S₁₁| = 0.023 at 404 MHz. Test section 17 showed S₂₁ of −10.096 dB at 127.42 MHz and −10.038 dB at 261.94 MHz. S₁₁ at those points was −33.629 and −34.513 dB, respectively."
          ]
        ],
        "photos": [
          [
            "academic/attenuator/fixture.jpg",
            "Test kartı · 17 numaralı zayıflatıcı ve koaksiyel portlar",
            "Test board · Attenuator 17 and coaxial ports"
          ],
          [
            "academic/attenuator/pi.png",
            "ADS · π tipi direnç ağı",
            "ADS · π resistor network"
          ],
          [
            "academic/attenuator/ads.png",
            "ADS · S₁₂ ve S₁₁ genlikleri",
            "ADS · S₁₂ and S₁₁ magnitudes"
          ],
          [
            "academic/attenuator/through.png",
            "Ölçüm · İleri iletim S₂₁",
            "Measurement · Forward transmission S₂₁"
          ],
          [
            "academic/attenuator/return.png",
            "Ölçüm · Giriş yansıması S₁₁",
            "Measurement · Input reflection S₁₁"
          ]
        ]
      },
      {
        "id": "academic/fet",
        "area": [
          "RF ve Mikrodalga Devre Tasarımı",
          "RF & Microwave Circuit Design"
        ],
        "topics": [
          "rf",
          "simulation"
        ],
        "title": [
          "FET karıştırıcı ile 33 MHz ara frekans üretimi",
          "33 MHz IF conversion with a FET mixer"
        ],
        "summary": [
          "433 MHz RF sinyalini 400 MHz yerel osilatörle karıştıran aktif devrenin çıkışı ADS’te incelendi.",
          "ADS harmonic balance simulation of an active mixer driven by a 433 MHz RF signal and a 400 MHz local oscillator."
        ],
        "notes": [
          [
            "Aktif karıştırıcı",
            "Active mixer",
            "ATF13284 modeli için kapı kutuplaması −0,15 V, besleme 2,5 V olarak ayarlandı. İki giriş iletim hatları üzerinden kapıya bağlandı. Çıkışta 50 MHz geçiş bandına sahip Butterworth alçak geçiren filtre kullanıldı.",
            "The ATF13284 model uses a −0.15 V gate bias and a 2.5 V supply. Transmission lines couple both tones to the gate. A Butterworth low-pass filter with a 50 MHz passband selects the output."
          ],
          [
            "Harmonik denge",
            "Harmonic balance",
            "50 Ω çıkışta 33 MHz fark bileşeni −4,308 dBm olarak hesaplandı. Zaman alanı grafiğinde işaretçiler arasındaki süre yaklaşık 30,27 ns. Sonuçlar FET modelinin simülasyonuna aittir.",
            "The simulated 33 MHz difference component reached −4.308 dBm into 50 Ω. Time-domain markers show approximately 30.27 ns between corresponding points. Both readings come from the FET simulation."
          ]
        ],
        "photos": [
          [
            "academic/fet/circuit.png",
            "ADS · İki tonlu FET karıştırıcı",
            "ADS · Two-tone FET mixer"
          ],
          [
            "academic/fet/if.png",
            "33 MHz çıkış spektrumu ve zaman alanı işaretçileri",
            "33 MHz output spectrum and time-domain markers"
          ]
        ]
      },
      {
        "id": "mixer",
        "topics": [
          "rf",
          "analog",
          "simulation"
        ],
        "title": [
          "400/433 MHz diyotlu karıştırıcı",
          "400/433 MHz diode mixer"
        ],
        "area": [
          "RF ve Mikrodalga Devre Tasarımı",
          "RF & Microwave Circuit Design"
        ],
        "summary": [
          "İki tonlu diyot karıştırıcının fark frekansı ve filtreli çıkışı ADS ile incelendi.",
          "ADS simulation of the difference frequency and filtered output of a two-tone diode mixer."
        ],
        "notes": [
          [
            "Özgün analiz",
            "Original analysis",
            "İki seri 10 V tepe kaynak ve ideal diyot 50 Ω yükte 33 MHz fark ve 833 MHz toplam bileşenlerini oluşturur. ADS harmonik denge sonuçları sırasıyla 18,510 ve 18,814 dBm gösteriyor.",
            "Two series sources at 10 V peak and an ideal diode produce 33 MHz difference and 833 MHz sum components across 50 Ω. ADS harmonic balance gives 18.510 and 18.814 dBm respectively."
          ]
        ],
        "photos": [
          [
            "Z04.png",
            "Özgün ADS spektrumu",
            "Original ADS spectrum"
          ],
          [
            "Z08.png",
            "İki tonlu devre",
            "Two-tone circuit"
          ],
          [
            "Z10.png",
            "ADS filtreli devre",
            "ADS filtered circuit"
          ],
          [
            "Z06.png",
            "Özgün geçici rejim",
            "Original transient response"
          ]
        ]
      },
      {
        "id": "academic/lines",
        "area": [
          "ADS Simülasyonları ve RF Analizi",
          "ADS Simulations & RF Analysis"
        ],
        "topics": [
          "rf",
          "simulation"
        ],
        "title": [
          "İletim hattında empedans ve Smith diyagramı",
          "Transmission-line impedance and the Smith chart"
        ],
        "summary": [
          "Yükten uzaklaştıkça giriş empedansının değişimi, Smith diyagramı ve ADS hat modeliyle incelendi.",
          "A Smith chart and ADS transmission-line model show how input impedance changes with distance from the load."
        ],
        "notes": [
          [
            "240 MHz hat modeli",
            "240 MHz line model",
            "100 Ω yükle sonlandırılan 50 Ω hattın 50 cm’lik bölümü 144° elektriksel uzunlukla modellendi. Smith diyagramından yaklaşık 50 + j35 Ω okundu. ADS sonucu 49,104 + j35,026 Ω oldu.",
            "A 50 cm section of 50 Ω line terminated in 100 Ω was modelled with an electrical length of 144°. The Smith chart estimate was about 50 + j35 Ω. ADS returned 49.104 + j35.026 Ω."
          ],
          [
            "Yansıma ve güç aktarımı",
            "Reflection and power transfer",
            "Yansıma katsayısının genliği 0,33 alınarak 72°–360° faz taramasıyla sabit VSWR çemberi oluşturuldu. Ayrı bir 1 GHz modelinde 180° hat için 30 Ω kaynak ve 75 Ω yük değerleri güç kazancı hesabında kullanıldı.",
            "A phase sweep from 72° to 360° at a reflection magnitude of 0.33 traced a constant VSWR circle. A separate 1 GHz model used a 180° line with 30 Ω source and 75 Ω load values in the power gain calculation."
          ]
        ],
        "photos": [
          [
            "academic/lines/vswr.png",
            "Smith diyagramı · Sabit VSWR çemberi",
            "Smith chart · Constant VSWR circle"
          ],
          [
            "academic/lines/line.png",
            "ADS · 240 MHz iletim hattı",
            "ADS · 240 MHz transmission line"
          ],
          [
            "academic/lines/point.png",
            "240 MHz · Giriş empedansının gerçek ve sanal bileşenleri",
            "240 MHz · Real and imaginary input impedance"
          ],
          [
            "academic/lines/half-wave.png",
            "1 GHz · Yarım dalga hat ve güç kazancı modeli",
            "1 GHz · Half-wave line and power gain model"
          ],
          [
            "academic/lines/phase.png",
            "ADS · 72°–360° faz taraması",
            "ADS · 72°–360° phase sweep"
          ]
        ]
      },
      {
        "id": "academic/transformer",
        "area": [
          "ADS Simülasyonları ve RF Analizi",
          "ADS Simulations & RF Analysis"
        ],
        "topics": [
          "rf",
          "simulation"
        ],
        "title": [
          "1 GHz çeyrek dalga empedans dönüştürücü",
          "1 GHz quarter-wave impedance transformer"
        ],
        "summary": [
          "Dirençli ve karmaşık yüklerin 50 Ω hatta uyumlanması için iki farklı hat yapısı incelendi.",
          "Two transmission-line layouts were considered for matching resistive and complex loads to a 50 Ω line."
        ],
        "notes": [
          [
            "Dirençli yük ve ADS taraması",
            "Resistive load and ADS sweep",
            "200 Ω yük için hesaplanan çeyrek dalga hat empedansı 100 Ω. ADS’te 90° hattın karakteristik empedansı 50–150 Ω aralığında 1 Ω adımlarla tarandı. Smith diyagramında S₁₁ eğrisinin merkezden geçişi uyum noktasını gösteriyor.",
            "A 200 Ω load requires a calculated quarter-wave impedance of 100 Ω. The ADS sweep varied the 90° line impedance from 50 to 150 Ω in 1 Ω steps. The S₁₁ trace crosses the Smith chart centre at the match."
          ],
          [
            "Karmaşık yük hesabı",
            "Complex load calculation",
            "150 − j100 Ω yük için önce 6,72 cm uzunluğunda 50 Ω hatla yaklaşık 11 Ω dirençli bir giriş hesaplandı. İkinci bölüm için 23,45 Ω ve 7,5 cm değerleri elde edildi. ADS’te iki bölüm birlikte modellendiğinde 1 GHz’te |S₁₁| = 0,013 ve giriş empedansı 48,842 + j0,512 Ω bulundu.",
            "For a 150 − j100 Ω load, a 6.72 cm section of 50 Ω line was calculated to present about 11 Ω of resistance. The second section was calculated as 23.45 Ω and 7.5 cm. The two-section ADS model returned |S₁₁| = 0.013 and an input impedance of 48.842 + j0.512 Ω at 1 GHz."
          ]
        ],
        "photos": [
          [
            "academic/transformer/sweep.png",
            "ADS · Çeyrek dalga hattın empedans taraması",
            "ADS · Quarter-wave line impedance sweep"
          ],
          [
            "academic/transformer/smith.png",
            "1 GHz · Smith diyagramında S₁₁",
            "1 GHz · S₁₁ on the Smith chart"
          ],
          [
            "academic/transformer/two-section.png",
            "ADS · 150 − j100 Ω için iki hatlı uyumlama",
            "ADS · Two-section match for 150 − j100 Ω"
          ],
          [
            "academic/transformer/result.png",
            "1 GHz · Simülasyondaki yansıma ve giriş empedansı",
            "1 GHz · Simulated reflection and input impedance"
          ]
        ]
      }
    ],
    "cover": [
      "academic/oscillator/prototype.png",
      "RF osilatörü · Montajlı prototip ve koaksiyel çıkış",
      "RF oscillator · Assembled prototype and coaxial output"
    ]
  },
  {
    "id": "library",
    "topics": [
      "hardware",
      "pcb",
      "embedded"
    ],
    "title": [
      "Kablosuz güvenlik sistemi",
      "Wireless security system"
    ],
    "area": [
      "Altium Designer · Sertifika eğitimi",
      "Altium Designer · Certificate course"
    ],
    "summary": [
      "xBowtie’nin Udemy eğitimindeki referans tasarım üzerinden devre şemalarını okumayı, bileşen seçimini ve PCB yerleşimini öğrendim.",
      "I used the reference design from xBowtie’s Udemy course to practise reading schematics, selecting components and reviewing PCB layouts."
    ],
    "notes": [
      [
        "Eğitim çalışması",
        "Course project",
        "Kart tasarımı ve görseller xBowtie eğitimine ait. Sertifika eğitimi sırasında blok diyagramındaki güç, algılama ve haberleşme işlevlerini ayrı şema sayfalarında takip ettim.",
        "The board design and images come from the xBowtie course. During the certificate programme, I traced the power, sensing and communication functions from the block diagram through the individual schematics."
      ],
      [
        "Sistem mimarisi",
        "System architecture",
        "Referans devrede STM32F103 mikrodenetleyici, PIR hareket algılayıcısı ve sıcaklık sensörleriyle çalışıyor. ESP32 Wi-Fi modülü mikrodenetleyiciye UART üzerinden bağlanıyor. Şemalarda bu bağlantıları, röle ve sesli uyarı devrelerini inceledim.",
        "The reference design pairs an STM32F103 microcontroller with a PIR motion detector and temperature sensors. The ESP32 Wi-Fi module connects to the controller over UART. I studied these connections along with the relay and buzzer circuits."
      ],
      [
        "Bileşen seçimi ve yerleşim",
        "Component selection and layout",
        "Muadil bileşenleri elektriksel özellikleri, bulunabilirlikleri, fiyatları ve kılıf uyumları açısından karşılaştırdım. Altium kütüphanesinde sembol pinlerini veri sayfalarındaki pin dizilimiyle ve PCB ayak izlerindeki padlerle eşleştirdim. Bu çalışma, şemadaki bağlantıların kart üzerindeki karşılığını görmemi sağladı.",
        "I compared alternative parts by electrical ratings, availability, cost and package compatibility. In Altium, I checked symbol pins against datasheet pinouts and footprint pads. This helped me connect the schematic to the physical board layout."
      ]
    ],
    "photos": [
      [
        "security/board.jpg",
        "Referans tasarım · 3B PCB görünümü",
        "Reference design · 3D PCB view"
      ],
      [
        "security/block.png",
        "Sistem blok diyagramı",
        "System block diagram"
      ],
      [
        "security/power.png",
        "Güç yönetimi ve röle devresi",
        "Power management and relay circuit"
      ],
      [
        "security/mcu.png",
        "Mikrodenetleyici ve Wi-Fi modülü",
        "Microcontroller and Wi-Fi module"
      ],
      [
        "security/sensor.png",
        "Hareket ve sıcaklık algılama devreleri",
        "Motion and temperature sensing circuits"
      ],
      [
        "security/pcb.png",
        "PCB · Üst bakır katmanı ve bileşen yerleşimi",
        "PCB · Top copper and component placement"
      ]
    ]
  }
];
