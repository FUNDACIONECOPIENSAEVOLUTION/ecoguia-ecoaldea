window.ECOGUIAS = [
  {
    "id": "tilapia",
    "name": "Tilapia / mojarra",
    "cat": "Piscicultura",
    "icon": "🐟",
    "color": "blue",
    "scientific": "Oreochromis niloticus y variedades comerciales autorizadas",
    "eta": "6–8 meses orientativos",
    "yield": "450–800 g por pez (referencia, no garantía)",
    "intro": "Cultivo semi-intensivo en estanque o tanque con aireación, agua controlada y alimentación calculada por biomasa. Seleccionar especie y alevines de proveedor autorizado según la región.",
    "phases": [
      [
        "Siembra",
        "20–30 g",
        "Aclimatación, conteo y observación diaria"
      ],
      [
        "Mes 2",
        "100–200 g",
        "Muestreo de una submuestra; recalcular ración"
      ],
      [
        "Mes 4",
        "250–450 g",
        "Control de oxígeno, densidad y crecimiento"
      ],
      [
        "Mes 6–8",
        "450–800 g",
        "Cosecha según pesos reales y condiciones"
      ]
    ],
    "inputs": [
      "Alevines trazables y autorizados",
      "Estanque/tanque con entrada, salida y protección",
      "Aireación o intercambio de agua dimensionado",
      "Medidor de oxígeno, pH y temperatura",
      "Alimento completo apto para cada etapa",
      "Registro de peso, mortalidad y consumo"
    ],
    "routine": [
      "Mañana: medir oxígeno y temperatura; observar apetito",
      "Dividir la ración en 2–3 entregas diurnas según tamaño y temperatura",
      "Retirar sobrantes; no alimentar si hay estrés por baja oxigenación",
      "Cada 2 semanas: pesar muestra, estimar biomasa y ajustar dieta"
    ],
    "risk": "No echar estiércol fresco, gallinaza, aguas residuales ni restos de cocina directamente al estanque. Las larvas de insecto solo podrían complementar una formulación balanceada, previo control sanitario y nutricional. No improvisar sustituciones completas.",
    "connections": [
      [
        "mosca",
        "Larvas producidas sobre sustratos limpios y seguros pueden evaluarse como ingrediente complementario, sin reemplazar dieta balanceada."
      ],
      [
        "tomate",
        "El agua de un sistema acuapónico filtrado y controlado puede nutrir cultivos; no usar agua contaminada directamente sobre hojas comestibles."
      ]
    ],
    "calculator": {
      "kind": "fish",
      "units": 100,
      "weight": 200,
      "percent": 3,
      "price": 3600
    },
    "doc": "guias/piscicultura/tilapia.md",
    "sources": [
      [
        "WorldFish: manual de tilapia",
        "https://digitalarchive.worldfishcenter.org/items/64a7273f-396c-459c-a95e-50ef14399629"
      ],
      [
        "FAO: reglas de acuaponía",
        "https://www.fao.org/newsroom/story/Seven-rules-of-thumb-to-follow-in-aquaponics/en"
      ],
      [
        "AGROSAVIA: policultivos",
        "https://redcol.minciencias.gov.co/Record/Agrosavia2_69d9bf5cf9d1b565284780ebf3990dc7/Description"
      ]
    ],
    "image": "assets/fotos/08_acuicultura_peces.jpg",
    "layout": "Estanque en tierra: ejemplo de 5 × 10 m (50 m²) y profundidad orientativa 1–1,5 m. La FAO describe 1–2 peces/m² para sistemas de estanque poco intensivos (50–100 peces aquí), condicionado a agua, oxígeno y permisos; no extrapolar a tanques."
  },
  {
    "id": "ponedoras",
    "name": "Gallinas ponedoras",
    "cat": "Avicultura",
    "icon": "🐔",
    "color": "yellow",
    "scientific": "Gallus gallus domesticus",
    "eta": "Inicio de postura: 18–24 semanas",
    "yield": "Consumo adulto: aprox. 100–130 g/ave/día",
    "intro": "Cría de aves adaptadas al sistema agroecológico con refugio seco, ventilado, agua permanente, alimento completo y acceso a patio seguro.",
    "phases": [
      [
        "Semanas 0–6",
        "Cría",
        "Calor, agua y alimento iniciador; registro de bajas"
      ],
      [
        "Semanas 7–17",
        "Levante",
        "Control de peso, perchas, espacio y transición nutricional"
      ],
      [
        "Semanas 18–24",
        "Inicio de postura",
        "Ajustar alimento y calcio de acuerdo con la línea"
      ],
      [
        "Adulta",
        "Producción variable",
        "Registrar huevos, consumo y salud diariamente"
      ]
    ],
    "inputs": [
      "Pollitas sanas con origen verificable",
      "Gallinero ventilado, nidos, perchas y patio",
      "Agua potable disponible en todo momento",
      "Alimento completo de postura y calcio adecuado",
      "Comederos, bebederos y cama seca",
      "Bioseguridad y asesoría veterinaria"
    ],
    "routine": [
      "Mañana: revisar animales, suministrar alimento y agua limpia",
      "Mediodía: revisar sombra, ventilación, bebederos y nidos",
      "Tarde: revisar consumo, recolectar huevos y retirar residuos",
      "Semanal: limpiar equipos y registrar postura/estado de cama"
    ],
    "risk": "Gusanos, verduras o forrajes son complementos, no sustituyen el aporte de calcio, aminoácidos y energía. No alimentar con larvas criadas en heces, residuos peligrosos o sustratos sin trazabilidad. Compostar gallinaza con manejo higiénico; no aplicar fresca sobre hortalizas.",
    "connections": [
      [
        "mosca",
        "Subproductos vegetales limpios → crianza controlada de larvas → posible complemento proteico para aves."
      ],
      [
        "tomate",
        "Cama y gallinaza → compostaje termófilo validado → fertilización del suelo, no aplicación cruda."
      ]
    ],
    "calculator": {
      "kind": "hens",
      "units": 50,
      "weight": 115,
      "percent": 0,
      "price": 2700
    },
    "doc": "guias/avicultura/gallinas-ponedoras.md",
    "sources": [
      [
        "University of Minnesota Extension",
        "https://extension.umn.edu/agriculture/animals-and-livestock/poultry/raising-chickens-for-eggs"
      ],
      [
        "UMN: crianza de pollitas",
        "https://extension.umn.edu/agriculture/animals-and-livestock/poultry/raising-layer-chicks-and-pullets"
      ],
      [
        "ICA: agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "image": "assets/fotos/05_avicultura_gallinas.jpg",
    "layout": "50 gallinas: entre 14 y 23 m² interiores como referencia educativa de 3–5 ft²/ave (UMN), además de patio, sombra y zonas de manejo. Adaptar al bienestar y normas locales."
  },
  {
    "id": "mosca",
    "name": "Mosca soldado negra",
    "cat": "Bioinsumos",
    "icon": "🐛",
    "color": "orange",
    "scientific": "Hermetia illucens",
    "eta": "Larvas: aprox. 2–3 semanas, según manejo",
    "yield": "Producción variable: pesar biomasa real por lote",
    "intro": "Bioconversión con larvas de mosca soldado negra para transformar subproductos vegetales seleccionados en biomasa; requiere segregación, control sanitario y documentación del destino del producto.",
    "phases": [
      [
        "Día 0",
        "Huevos / neonatas",
        "Iniciar con colonia sana; anotar origen"
      ],
      [
        "Días 1–7",
        "Larvas jóvenes",
        "Sustrato vegetal limpio en capas controladas"
      ],
      [
        "Días 8–15",
        "Engorde larvario",
        "Supervisar humedad, temperatura y olores"
      ],
      [
        "Días 15–21+",
        "Cosecha orientativa",
        "Separar larvas, procesar y verificar inocuidad"
      ]
    ],
    "inputs": [
      "Contenedores ventilados y protegidos",
      "Colonia o huevos trazables",
      "Subproductos vegetales limpios y segregados",
      "Malla anti-plagas, bandejas y tamiz",
      "Báscula, registro de entradas/salidas",
      "Protocolo de procesamiento e inocuidad"
    ],
    "routine": [
      "Mañana: revisar humedad, temperatura, olor y presencia de plagas",
      "Añadir solo sustrato vegetal limpio conforme a capacidad real del lote",
      "Retirar contaminantes; evitar líquidos estancados y sobrecargas",
      "Cosecha: separar, higienizar/procesar según destino y conservar registros"
    ],
    "risk": "La aptitud de las larvas para alimentación animal depende del sustrato, procesamiento y normativa aplicable. Para la fase inicial usar solo residuos vegetales limpios preconsumo, sin heces, desechos hospitalarios, carnes ni sustancias peligrosas. El residuo larvario no equivale automáticamente a compost maduro.",
    "connections": [
      [
        "ponedoras",
        "Ingrediente complementario sujeto a evaluación nutricional, higiénica y normativa."
      ],
      [
        "tomate",
        "Frass o residuo del proceso solo tras estabilización, análisis y validación como enmienda."
      ]
    ],
    "calculator": null,
    "doc": "guias/bioinsumos/mosca-soldado-negra.md",
    "sources": [
      [
        "FAO Feedipedia: Hermetia illucens",
        "https://feedipedia.review.fao.org/node/16388"
      ],
      [
        "FAO AGRIS: perspectiva sanitaria",
        "https://agris.fao.org/search/en/providers/122575/records/65fb19166b92502a85e4bde2"
      ],
      [
        "FAO AGRIS: sustratos vegetales",
        "https://agris.fao.org/search/en/records/65de351663b8185d9ca787cc"
      ]
    ],
    "layout": "Ensayo: dos bandejas lavables de 60 × 40 × 15 cm. La carga de larvas, cantidad de sustrato y rendimiento deben comprobarse experimentalmente; dimensiones no son una capacidad certificada."
  },
  {
    "id": "tomate",
    "name": "Tomate de huerta",
    "cat": "Hortalizas",
    "icon": "🍅",
    "color": "red",
    "scientific": "Solanum lycopersicum",
    "eta": "Primera cosecha: variable; aprox. 75–120 días desde trasplante",
    "yield": "Producción depende de variedad, clima y manejo",
    "intro": "Cultivo de suelo vivo con semillas adecuadas al clima, compost maduro, acolchado vegetal, rotación y monitoreo preventivo sin plaguicidas sintéticos de rutina.",
    "phases": [
      [
        "Días 6–12",
        "Germinación orientativa",
        "Semillero aireado; evitar encharcamiento"
      ],
      [
        "Semana 4–6",
        "Trasplante",
        "Plantines robustos, sustrato drenado"
      ],
      [
        "Semana 7–11",
        "Floración / cuajado",
        "Entutorar y regar de forma uniforme"
      ],
      [
        "Desde 75–120 días pos-trasplante",
        "Cosecha progresiva",
        "Depende de variedad, ambiente y sanidad"
      ]
    ],
    "inputs": [
      "Semillas adecuadas y semillero",
      "Camas elevadas de suelo fértil/drenado",
      "Compost completamente estabilizado",
      "Acolchado vegetal limpio y tutores",
      "Riego por goteo o dirigido al suelo",
      "Bitácora de plagas, humedad y cosecha"
    ],
    "routine": [
      "Mañana: revisar humedad del suelo, manchas y plagas",
      "Regar la zona radicular sin mojar innecesariamente el follaje",
      "Semanal: tutorar, deshierbar y revisar acolchado",
      "Cosecha: manipular con higiene y registrar kilos por cama"
    ],
    "risk": "No aplicar gallinaza cruda ni aguas residuales sobre cultivos. Los residuos vegetales enfermos no van automáticamente al compost de la huerta. Antes de afirmar 'certificación orgánica' deben verificarse requisitos colombianos, trazabilidad e insumos autorizados.",
    "connections": [
      [
        "mosca",
        "Recortes vegetales limpios y sin plaguicidas pueden alimentar larvas con proceso separado."
      ],
      [
        "ponedoras",
        "Gallinaza solo después de compostaje adecuado y controles de inocuidad."
      ]
    ],
    "calculator": null,
    "doc": "guias/hortalizas/tomate.md",
    "sources": [
      [
        "Cornell: guía de cultivo de tomate",
        "https://gardening.cals.cornell.edu/garden-guidance/foodgarden/vegetable-growing-guides/tomato-growing-guide/"
      ],
      [
        "Minnesota: compost y seguridad",
        "https://blog-fruit-vegetable-ipm.extension.umn.edu/2024/04/can-i-safely-use-animal-based-compost.html"
      ],
      [
        "ICA: agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "image": "assets/fotos/03_huerta_hortalizas.jpg",
    "layout": "Ensayo: 20 plantas a 0,50 m entre plantas × 1 m entre hileras: unos 10 m² netos de camas, sin senderos; ajustar a variedad y ventilación."
  },
  {
    "id": "lechuga",
    "name": "Lechuga",
    "scientific": "Lactuca sativa",
    "cat": "Hortalizas",
    "eta": "40–60 días (tipo hoja)",
    "icon": "",
    "color": "orange",
    "intro": "Clima fresco; en tierras cálidas ensayar variedades tolerantes y sombra parcial.",
    "yield": "Registrar rendimiento comercial real por área o lote; sin garantía.",
    "layout": "Suelo friable, drenado y con materia orgánica madura; cama de 1 m de ancho, 20–30 cm entre plantas según variedad.",
    "phases": [
      [
        "Días 0–10",
        "Emergencia",
        "Mantener humedad superficial"
      ],
      [
        "Semanas 2–3",
        "Hojas verdaderas",
        "Aclarar o trasplantar"
      ],
      [
        "Semanas 4–6",
        "Roseta",
        "Revisar calor y humedad"
      ],
      [
        "Días 40–60",
        "Cosecha",
        "Cortar hojas o planta según variedad"
      ]
    ],
    "inputs": [
      "Suelo friable, drenado y con materia orgánica madura; cama de 1 m de ancho, 20–30 cm entre plantas según variedad.",
      "Sembrar superficialmente en semillero o cama; mantener humedad; aclarar y trasplantar con raíces intactas."
    ],
    "routine": [
      "Compost maduro antes de sembrar según análisis; revisar vigor semanalmente y corregir nitrógeno solo si se diagnostica déficit; evitar estiércol crudo.",
      "Revisar humedad cada mañana; riego suave al suelo, especialmente al germinar; evitar saturación.",
      "Pulgones, babosas y espigado por calor; malla, monitoreo y rotación; lavar con agua segura."
    ],
    "risk": "Pulgones, babosas y espigado por calor; malla, monitoreo y rotación; lavar con agua segura.",
    "connections": [
      [
        "compost",
        "Usar únicamente compost maduro y apto según análisis."
      ],
      [
        "mosca",
        "Segregar descartes vegetales sanos para bioconversión controlada."
      ]
    ],
    "sources": [
      [
        "Referencia técnica",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-lettuce-endive-and-radicchio"
      ],
      [
        "Manejo del suelo",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/living-soil-healthy-garden"
      ]
    ],
    "doc": "guias/hortalizas/lechuga.md",
    "climate": "Clima fresco; en tierras cálidas ensayar variedades tolerantes y sombra parcial.",
    "plant": "Sembrar superficialmente en semillero o cama; mantener humedad; aclarar y trasplantar con raíces intactas.",
    "feed": "Compost maduro antes de sembrar según análisis; revisar vigor semanalmente y corregir nitrógeno solo si se diagnostica déficit; evitar estiércol crudo.",
    "water": "Revisar humedad cada mañana; riego suave al suelo, especialmente al germinar; evitar saturación."
  },
  {
    "id": "zanahoria",
    "name": "Zanahoria",
    "scientific": "Daucus carota",
    "cat": "Hortalizas",
    "eta": "50–75 días, según variedad",
    "icon": "",
    "color": "orange",
    "intro": "Preferir ambientes frescos y suelos profundos.",
    "yield": "Registrar rendimiento comercial real por área o lote; sin garantía.",
    "layout": "Suelo franco arenoso, sin piedras ni terrones; siembra directa en hileras separadas 25–30 cm, aclarar a 5–8 cm.",
    "phases": [
      [
        "Semana 1–3",
        "Emergencia",
        "Evitar costra superficial"
      ],
      [
        "Semana 3–4",
        "Aclareo",
        "Separar plantas"
      ],
      [
        "Semana 5–8",
        "Engrosamiento",
        "Mantener humedad estable"
      ],
      [
        "Días 50–75",
        "Cosecha",
        "Comprobar diámetro y calidad"
      ]
    ],
    "inputs": [
      "Suelo franco arenoso, sin piedras ni terrones; siembra directa en hileras separadas 25–30 cm, aclarar a 5–8 cm.",
      "Preparar cama fina y sembrar poco profundo; no trasplantar raíces; aclarar temprano."
    ],
    "routine": [
      "Compost completamente maduro incorporado antes de siembra según análisis; evitar estiércol fresco y exceso de nitrógeno que favorece follaje.",
      "Mantener humedad superficial durante emergencia; después riego uniforme según humedad a profundidad.",
      "Evitar compactación, alternar familias, vigilar mosca de la zanahoria y pudriciones."
    ],
    "risk": "Evitar compactación, alternar familias, vigilar mosca de la zanahoria y pudriciones.",
    "connections": [
      [
        "compost",
        "Usar únicamente compost maduro y apto según análisis."
      ],
      [
        "mosca",
        "Segregar descartes vegetales sanos para bioconversión controlada."
      ]
    ],
    "sources": [
      [
        "Referencia técnica",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-carrots-and-parsnips"
      ],
      [
        "Manejo del suelo",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/living-soil-healthy-garden"
      ]
    ],
    "doc": "guias/hortalizas/zanahoria.md",
    "climate": "Preferir ambientes frescos y suelos profundos.",
    "plant": "Preparar cama fina y sembrar poco profundo; no trasplantar raíces; aclarar temprano.",
    "feed": "Compost completamente maduro incorporado antes de siembra según análisis; evitar estiércol fresco y exceso de nitrógeno que favorece follaje.",
    "water": "Mantener humedad superficial durante emergencia; después riego uniforme según humedad a profundidad."
  },
  {
    "id": "habichuela",
    "name": "Habichuela",
    "scientific": "Phaseolus vulgaris",
    "cat": "Hortalizas",
    "eta": "45–65 días, variedades arbustivas",
    "icon": "",
    "color": "orange",
    "intro": "Clima templado a cálido sin calor extremo.",
    "yield": "Registrar rendimiento comercial real por área o lote; sin garantía.",
    "layout": "Suelo drenado, con estructura estable; ensayo de hileras a 45–60 cm y plantas a 10–15 cm.",
    "phases": [
      [
        "Semana 1–2",
        "Emergencia",
        "Revisar población"
      ],
      [
        "Semana 3–4",
        "Desarrollo",
        "Tutorar si corresponde"
      ],
      [
        "Semana 4–6",
        "Floración",
        "Evitar estrés hídrico"
      ],
      [
        "Días 45–65",
        "Vainas tiernas",
        "Cosechar periódicamente"
      ]
    ],
    "inputs": [
      "Suelo drenado, con estructura estable; ensayo de hileras a 45–60 cm y plantas a 10–15 cm.",
      "Siembra directa de semilla sana, aproximadamente 2–3 cm de profundidad; instalar soporte si es trepadora."
    ],
    "routine": [
      "Compost maduro previo según análisis; evitar exceso de nitrógeno; verificar nodulación y fósforo/potasio antes de complementar.",
      "Revisar humedad diaria, especialmente floración y llenado de vainas; regar al pie.",
      "Monitorear antracnosis, roya y trips; no manipular follaje mojado; rotar con otras familias."
    ],
    "risk": "Monitorear antracnosis, roya y trips; no manipular follaje mojado; rotar con otras familias.",
    "connections": [
      [
        "compost",
        "Usar únicamente compost maduro y apto según análisis."
      ],
      [
        "mosca",
        "Segregar descartes vegetales sanos para bioconversión controlada."
      ]
    ],
    "sources": [
      [
        "Referencia técnica",
        "https://extension.umn.edu/agriculture/specialty-crops/vegetable-farming/climate-resilience-resources-vegetable-growers-minnesota"
      ],
      [
        "Manejo del suelo",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/living-soil-healthy-garden"
      ]
    ],
    "doc": "guias/hortalizas/habichuela.md",
    "climate": "Clima templado a cálido sin calor extremo.",
    "plant": "Siembra directa de semilla sana, aproximadamente 2–3 cm de profundidad; instalar soporte si es trepadora.",
    "feed": "Compost maduro previo según análisis; evitar exceso de nitrógeno; verificar nodulación y fósforo/potasio antes de complementar.",
    "water": "Revisar humedad diaria, especialmente floración y llenado de vainas; regar al pie."
  },
  {
    "id": "yuca",
    "name": "Yuca",
    "scientific": "Manihot esculenta",
    "cat": "Raíces y tubérculos",
    "eta": "8–12 meses como hipótesis de planificación",
    "icon": "",
    "color": "orange",
    "intro": "Zonas cálidas; seleccionar material regional y verificar aptitud local.",
    "yield": "Registrar rendimiento comercial real por área o lote; sin garantía.",
    "layout": "Suelo profundo, aireado y sin encharcamiento; módulo de ensayo 1 × 1 m por planta.",
    "phases": [
      [
        "Mes 0",
        "Estaca",
        "Seleccionar material sano"
      ],
      [
        "Mes 1–2",
        "Brotación",
        "Controlar competencia"
      ],
      [
        "Mes 3–6",
        "Desarrollo",
        "Monitorear nutrición"
      ],
      [
        "Mes 8–12",
        "Cosecha tentativa",
        "Muestrear raíces y materia seca"
      ]
    ],
    "inputs": [
      "Suelo profundo, aireado y sin encharcamiento; módulo de ensayo 1 × 1 m por planta.",
      "Seleccionar estacas sanas de tallo maduro, preparar terreno con mínima perturbación y sembrar según recomendación varietal."
    ],
    "routine": [
      "Compost maduro antes de siembra según análisis; evaluar potasio y otros nutrientes durante establecimiento y engrosamiento; no aplicar dosis fijas.",
      "Asegurar humedad durante establecimiento; luego regar según lluvia y suelo, evitando saturación.",
      "Vigilar bacteriosis, ácaros y pudriciones; usar material sano. No consumir raíces crudas; procesar apropiadamente según variedad."
    ],
    "risk": "Vigilar bacteriosis, ácaros y pudriciones; usar material sano. No consumir raíces crudas; procesar apropiadamente según variedad.",
    "connections": [
      [
        "compost",
        "Usar únicamente compost maduro y apto según análisis."
      ],
      [
        "mosca",
        "Segregar descartes vegetales sanos para bioconversión controlada."
      ]
    ],
    "sources": [
      [
        "Referencia técnica",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/401"
      ],
      [
        "Manejo del suelo",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/living-soil-healthy-garden"
      ]
    ],
    "doc": "guias/raices/yuca.md",
    "climate": "Zonas cálidas; seleccionar material regional y verificar aptitud local.",
    "plant": "Seleccionar estacas sanas de tallo maduro, preparar terreno con mínima perturbación y sembrar según recomendación varietal.",
    "feed": "Compost maduro antes de siembra según análisis; evaluar potasio y otros nutrientes durante establecimiento y engrosamiento; no aplicar dosis fijas.",
    "water": "Asegurar humedad durante establecimiento; luego regar según lluvia y suelo, evitando saturación."
  },
  {
    "id": "compost",
    "name": "Compostaje controlado",
    "scientific": "Proceso biológico aeróbico",
    "cat": "Bioinsumos",
    "eta": "Semanas a meses, según madurez",
    "icon": "",
    "color": "orange",
    "intro": "Área cubierta, ventilada y separada de alimentos y fuentes de agua.",
    "yield": "Registrar rendimiento comercial real por área o lote; sin garantía.",
    "layout": "Base drenada con control de lixiviados; módulo piloto de aproximadamente 1 m³, sin asumir capacidad térmica.",
    "phases": [
      [
        "Inicio",
        "Clasificación",
        "Separar materiales"
      ],
      [
        "Fase activa",
        "Calentamiento",
        "Registrar temperatura"
      ],
      [
        "Enfriamiento",
        "Estabilización",
        "Mantener aireación"
      ],
      [
        "Maduración",
        "Producto evaluado",
        "Verificar madurez e inocuidad"
      ]
    ],
    "inputs": [
      "Base drenada con control de lixiviados; módulo piloto de aproximadamente 1 m³, sin asumir capacidad térmica.",
      "Separar residuos vegetales limpios y material seco; mezclar, humedecer y registrar temperatura; manejar estiércoles en proceso separado validado."
    ],
    "routine": [
      "Equilibrar materiales ricos en carbono y nitrógeno; ajustar humedad y aireación según medición, no calendario fijo.",
      "Revisar temperatura, humedad y olor diariamente; voltear si el protocolo lo requiere; dejar madurar.",
      "No usar residuos peligrosos ni compost inmaduro; para estiércoles verificar reducción de patógenos y análisis antes de usar en cultivos."
    ],
    "risk": "No usar residuos peligrosos ni compost inmaduro; para estiércoles verificar reducción de patógenos y análisis antes de usar en cultivos.",
    "connections": [
      [
        "mosca",
        "Segregar descartes vegetales sanos para bioconversión controlada."
      ]
    ],
    "sources": [
      [
        "Referencia técnica",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/living-soil-healthy-garden"
      ],
      [
        "Manejo del suelo",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/living-soil-healthy-garden"
      ]
    ],
    "doc": "guias/bioinsumos/compost.md",
    "climate": "Área cubierta, ventilada y separada de alimentos y fuentes de agua.",
    "plant": "Separar residuos vegetales limpios y material seco; mezclar, humedecer y registrar temperatura; manejar estiércoles en proceso separado validado.",
    "feed": "Equilibrar materiales ricos en carbono y nitrógeno; ajustar humedad y aireación según medición, no calendario fijo.",
    "water": "Revisar temperatura, humedad y olor diariamente; voltear si el protocolo lo requiere; dejar madurar."
  }
];
