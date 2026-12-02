const AUTOS_DB = [
  {
    id: "toyota-hilux",
    marca: "Toyota",
    modelo: "Hilux (2.4 / 2.8 TDI)",
    segmento: "Pick-up",
    tipoDistribucion: "Cadena",
    intervaloDistribucionKm: 200000,
    intervaloDistribucionAnios: 10,
    muestrasMercado: [
      [0, 42000], [30000, 37500], [60000, 34000], [100000, 29500], [150000, 25000], [220000, 20500]
    ],
    puntosCriticos: [
      "Estado de inyectores y valores de retorno (crítico si superó los 120.000 km).",
      "Saturación del filtro de partículas (DPF) en modelos post-2016 usados mayormente en ciudad.",
      "Juego en crucetas de cardán y estado de amortiguadores traseros/elásticos.",
      "Verificar historial de uso (si trabajó en campo o minería, revisar bajos y chasis)."
    ]
  },
  {
    id: "vw-amarok",
    marca: "Volkswagen",
    modelo: "Amarok (2.0 TDI)",
    segmento: "Pick-up",
    tipoDistribucion: "Correa dentada",
    intervaloDistribucionKm: 90000,
    intervaloDistribucionAnios: 5,
    muestrasMercado: [
      [0, 40000], [35000, 34500], [70000, 30000], [110000, 25500], [160000, 21000], [210000, 17500]
    ],
    puntosCriticos: [
      "Cambio estricto de correa de distribución y bomba de agua cada 90.000 km (rotura destruye tapa).",
      "Revisar enfriador de gases de escape (válvula EGR) por posibles pérdidas de refrigerante.",
      "Estado de volante bimasa (vibraciones al presionar embrague en versiones manuales).",
      "Verificar turbocompresor (especialmente en versiones biturbo de 180 CV)."
    ]
  },
  {
    id: "peugeot-208",
    marca: "Peugeot",
    modelo: "208 (1.6 VTi / 1.2 PureTech)",
    segmento: "Hatchback",
    tipoDistribucion: "Correa dentada",
    intervaloDistribucionKm: 60000,
    intervaloDistribucionAnios: 4,
    muestrasMercado: [
      [0, 21500], [25000, 18500], [50000, 16200], [85000, 13800], [120000, 11500], [160000, 9500]
    ],
    puntosCriticos: [
      "En motores 1.2 PureTech: revisar urgente estado de correa bañada en aceite (se degrada prematuramente).",
      "En motores 1.6 VTi: controlar transpiración de aceite en tapa de válvulas y caja termostática.",
      "Desgaste prematuro en bieletas, bujes de parrilla y cazoletas del tren delantero.",
      "Funcionamiento completo de pantalla multimedia y levantavidrios eléctricos."
    ]
  },
  {
    id: "fiat-cronos",
    marca: "Fiat",
    modelo: "Cronos (1.3 Firefly)",
    segmento: "Sedán",
    tipoDistribucion: "Cadena",
    intervaloDistribucionKm: 180000,
    intervaloDistribucionAnios: 10,
    muestrasMercado: [
      [0, 19500], [20000, 16800], [45000, 14900], [80000, 12800], [120000, 10900], [170000, 8900]
    ],
    puntosCriticos: [
      "Verificar si fue utilizado como remis, Uber o Cabify (desgaste interior en volante y pedales).",
      "Controlar transpiraciones de aceite en el cárter y retenes de semieje.",
      "Estado de bieletas y amortiguadores delanteros por uso urbano intensivo.",
      "Revisar funcionamiento del aire acondicionado y electroventilador."
    ]
  },
  {
    id: "toyota-etios",
    marca: "Toyota",
    modelo: "Etios (1.5 Dual VVT-i)",
    segmento: "Hatchback / Sedán",
    tipoDistribucion: "Cadena",
    intervaloDistribucionKm: 200000,
    intervaloDistribucionAnios: 10,
    muestrasMercado: [
      [0, 18500], [30000, 16200], [65000, 14300], [100000, 12500], [140000, 10800], [190000, 9000]
    ],
    puntosCriticos: [
      "Revisar embrague (suele ponerse duro o patinar alrededor de los 90.000 - 110.000 km).",
      "Controlar estado de amortiguadores delanteros y cazoletas.",
      "Verificar que no tenga ruidos en la cremallera de dirección eléctrica en empedrado.",
      "Inspeccionar burletes de puertas y levantavidrios."
    ]
  },
  {
    id: "vw-gol-trend",
    marca: "Volkswagen",
    modelo: "Gol Trend (1.6 MSI)",
    segmento: "Hatchback",
    tipoDistribucion: "Correa dentada",
    intervaloDistribucionKm: 60000,
    intervaloDistribucionAnios: 4,
    muestrasMercado: [
      [15000, 14500], [45000, 12800], [80000, 11000], [115000, 9400], [150000, 8100], [190000, 6800]
    ],
    puntosCriticos: [
      "Pérdidas de líquido refrigerante en la pipa/caja termostática plástica (falla muy común).",
      "Estado de cables de bujías y bobina de encendido (produce tironeos en baja).",
      "Bujes de tren delantero y patas de motor/caja.",
      "Verificar que el cambio de correa de distribución incluya tensor y bomba de agua."
    ]
  },
  {
    id: "ford-ranger",
    marca: "Ford",
    modelo: "Ranger (2.2 / 3.2 TDCi)",
    segmento: "Pick-up",
    tipoDistribucion: "Cadena",
    intervaloDistribucionKm: 200000,
    intervaloDistribucionAnios: 10,
    muestrasMercado: [
      [0, 39000], [35000, 33500], [75000, 28500], [120000, 24000], [165000, 19800], [210000, 16500]
    ],
    puntosCriticos: [
      "Revisar enfriador de aceite y mangueras de turbo (posibles fisuras por presión).",
      "En motores 3.2: controlar estado de bomba de aceite (en modelos 2012-2015).",
      "Verificar funcionamiento de la caja de transferencia 4x4 (alta y baja) si es versión integral.",
      "Estado de inyectores y filtro de partículas (DPF)."
    ]
  },
  {
    id: "renault-kangoo",
    marca: "Renault",
    modelo: "Kangoo (1.6 16v K4M / SCe)",
    segmento: "Utilitario / Familiar",
    tipoDistribucion: "Correa dentada",
    intervaloDistribucionKm: 60000,
    intervaloDistribucionAnios: 4,
    muestrasMercado: [
      [0, 20500], [30000, 17500], [65000, 15000], [105000, 12600], [150000, 10200], [200000, 8000]
    ],
    puntosCriticos: [
      "En motor K4M (1.6 16v): el corte de correa de distribución dobla válvulas; exigir comprobante de cambio.",
      "Revisar bobinas individuales de encendido (tienden a fallar por humedad o temperatura).",
      "Estado del tren trasero (torrington/rulemanes de eje trasero en modelos de primera generación).",
      "Desgaste en correderas y cerraduras del portón lateral corredizo."
    ]
  },
  {
    id: "chevrolet-onix",
    marca: "Chevrolet",
    modelo: "Onix (1.4 SPE / 1.0 Turbo)",
    segmento: "Hatchback",
    tipoDistribucion: "Correa dentada",
    intervaloDistribucionKm: 60000,
    intervaloDistribucionAnios: 4,
    muestrasMercado: [
      [0, 20000], [25000, 17200], [55000, 15100], [90000, 12900], [130000, 10700], [175000, 8600]
    ],
    puntosCriticos: [
      "En versiones 1.0 Turbo (Onix nuevo): lleva correa bañada en aceite; exigir historial de aceite exacto Dexos.",
      "En versiones 1.4: revisar pérdidas de aceite por junta de tapa de válvulas y retenes.",
      "Controlar estado del depósito de líquido refrigerante y mangueras de calefacción.",
      "Revisar desgaste irregular de neumáticos (alineación y tren delantero)."
    ]
  },
  {
    id: "toyota-corolla",
    marca: "Toyota",
    modelo: "Corolla (1.8 / 2.0)",
    segmento: "Sedán",
    tipoDistribucion: "Cadena",
    intervaloDistribucionKm: 200000,
    intervaloDistribucionAnios: 10,
    muestrasMercado: [
      [0, 28500], [30000, 24800], [65000, 21900], [100000, 19200], [145000, 16400], [190000, 13800]
    ],
    puntosCriticos: [
      "Si es caja automática CVT: verificar que se haya realizado el cambio de fluido de transmisión cada 80.000 km.",
      "Revisar estado de bujes de parrilla delantera y bieletas.",
      "Controlar pastillas y discos de freno en las 4 ruedas.",
      "Verificar estado de batería auxiliar en versiones Híbridas (HEV)."
    ]
  }
];
