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
    "layout": "Estanque en tierra: ejemplo de 5 × 10 m (50 m²) y profundidad orientativa 1–1,5 m. La FAO describe 1–2 peces/m² para sistemas de estanque poco intensivos (50–100 peces aquí), condicionado a agua, oxígeno y permisos; no extrapolar a tanques.",
    "status": "Base técnica · ampliación pendiente"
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
        "Día 1",
        "Pollitas",
        "Recepción, pesaje y crianza."
      ],
      [
        "Semanas 1–6",
        "Levante",
        "Controlar peso, uniformidad y temperatura."
      ],
      [
        "Semanas 7–17",
        "Desarrollo",
        "Transición nutricional, espacio y perchas."
      ],
      [
        "Semanas 18–24 orientativas",
        "Inicio de postura",
        "Revisar peso, madurez y dieta según línea."
      ],
      [
        "Según curva genética",
        "Producción",
        "Registrar huevos, peso, agua y calcio."
      ],
      [
        "Según ciclo",
        "Recolección",
        "Clasificar huevos y evaluar bienestar y continuidad."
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
    "layout": "50 gallinas: entre 14 y 23 m² interiores como referencia educativa de 3–5 ft²/ave (UMN), además de patio, sombra y zonas de manejo. Adaptar al bienestar y normas locales.",
    "status": "Base técnica · ampliación pendiente"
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
    "layout": "Ensayo: dos bandejas lavables de 60 × 40 × 15 cm. La carga de larvas, cantidad de sustrato y rendimiento deben comprobarse experimentalmente; dimensiones no son una capacidad certificada.",
    "status": "Base técnica · ampliación pendiente"
  },
  {
    "id": "tomate",
    "name": "Tomate de huerta",
    "cat": "Hortalizas",
    "icon": "🍅",
    "color": "red",
    "scientific": "Solanum lycopersicum",
    "eta": "75–120 días desde trasplante, escenario conservador",
    "yield": "2 kg útiles/planta en el periodo como supuesto = 200 kg. Presupuestar semillas, bandejas, sustrato, tutores, laterales, empaques y herramientas.",
    "intro": "Templado a cálido, evaluar 20–28 °C diurnos y pH 6–6,8 como hipótesis. Elegir chonto o cherry, hábito determinado o indeterminado; verificar cuajado bajo calor y ventilación.",
    "phases": [
      [
        "Días 6–12 desde siembra",
        "Germinación",
        "Sembrar a 0,5–1 cm como ensayo y mantener humedad sin saturación."
      ],
      [
        "Semanas 2–6",
        "Plántula",
        "Seleccionar raíces sanas y hojas verdaderas; endurecer gradualmente."
      ],
      [
        "Semana 4–6",
        "Trasplante",
        "Regar antes y después, entutorar y verificar supervivencia a los siete días."
      ],
      [
        "Según cultivar",
        "Floración",
        "Contar flores y racimos, controlar calor, humedad y plagas."
      ],
      [
        "Tras cuajado",
        "Fruto verde",
        "Medir diámetro de frutos y sostener ramas; evitar oscilaciones de agua."
      ],
      [
        "Desde 75–120 días postrasplante",
        "Cosecha",
        "Recolectar por madurez y destino; pesar frutos útiles y descartados."
      ]
    ],
    "inputs": [
      "Cinco hileras de 10 m a 1 m y plantas a 0,5 m. 50 m de goteo, filtro, válvula, 100 puntos de tutorado; dimensionar estructura por carga y viento. Semillero 110 celdas como reserva. Sustrato limpio aireado.",
      "Semilla trazable, análisis de suelo y agua, compost maduro y registros."
    ],
    "routine": [
      "FAO tabla 8, Kc de referencia inicial/desarrollo/medio/final: 0.45 / 0.75 / 1.15 / 0.8. Con ETo supuesta de 4 mm/día, Kc medio 1.15, sin lluvia y eficiencia 90 %, el módulo requiere 256 L/día brutos en este escenario.",
      "Semillero: salinidad baja, evitar N excesivo. Vegetativo: N, P y Mg según suelo. Floración: revisar P, K, Ca y B por análisis. Fruto: K, Ca y humedad estable; no atribuir pudrición apical automáticamente a falta de Ca. Evitar abonos líquidos sobre flores y frutos."
    ],
    "risk": "Mosca blanca, Tuta absoluta y manchas: inspección dos veces por semana, malla cuando proceda, tutorado, poda higiénica, trampas específicas y diagnóstico. Rotar fuera de solanáceas, evitar hojas mojadas.",
    "connections": [
      [
        "compost",
        "Compost y humus maduros analizados desde la central de fertilidad. Residuos vegetales sanos a compostaje o sustratos autorizados; separar enfermos. Rotar por familia botánica. Agua piscícola solo tras tratamiento y comprobación de aptitud. Las asociaciones se desarrollarán en guías colectivas posteriores."
      ],
      [
        "lombricultura",
        "Humus estabilizado según diagnóstico."
      ]
    ],
    "calculator": null,
    "doc": "guias/hortalizas/tomate.md",
    "sources": [
      [
        "AGROSAVIA, tomate en invernadero",
        "https://vivo.agrosavia.co/display/li1607"
      ],
      [
        "AGROSAVIA, lombricompostaje y tomate",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/327"
      ],
      [
        "UMN, cultivo de tomate",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-tomatoes"
      ],
      [
        "FAO, agua por etapas",
        "https://www.fao.org/4/s2022e/s2022e07.htm"
      ],
      [
        "UMN, interpretación de análisis de suelo",
        "https://es.extension.umn.edu/agriculture/specialty-crops/interpreting-soil-tests-for-fruit-and-vegetable-crops"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "image": "assets/fotos/03_huerta_hortalizas.jpg",
    "layout": "Cinco hileras de 10 m a 1 m y plantas a 0,5 m. 50 m de goteo, filtro, válvula, 100 puntos de tutorado; dimensionar estructura por carga y viento. Semillero 110 celdas como reserva. Sustrato limpio aireado.",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "lechuga",
    "name": "Lechuga",
    "scientific": "Lactuca sativa",
    "cat": "Hortalizas",
    "eta": "40–60 días desde siembra, ensayo",
    "icon": "",
    "color": "orange",
    "intro": "Clima fresco; UMN señala pH 6–6,8. En zonas calientes ensayar variedades resistentes a espigado y sombra ventilada.",
    "yield": "250 g útiles/sitio como supuesto = 80 kg antes de pérdidas. Semilla, sustrato, 40 m lateral, malla si procede, cajas y frío.",
    "layout": "Dos camas de 1 × 10 m, cuatro hileras por cama a 25 cm y plantas a 25 cm. 320 sitios; cuatro laterales de 10 m (comprobar humectación transversal), pasillos 0,5 m, semillero con 10 % de reserva. No enterrar corona.",
    "phases": [
      [
        "Día 0",
        "Siembra",
        "Sembrar superficialmente y regar suave."
      ],
      [
        "Días 7–21",
        "Plántula",
        "Mantener luz y humedad, seleccionar plantas sanas."
      ],
      [
        "Semanas 2–3",
        "Trasplante",
        "Trasplantar con cepellón y corona libre."
      ],
      [
        "Semanas 3–5",
        "Desarrollo foliar",
        "Vigilar hojas nuevas, pulgones y quemadura marginal."
      ],
      [
        "Semanas 4–7",
        "Engorde",
        "Medir diámetro y peso de muestra; evitar calor y exceso de N."
      ],
      [
        "Días 40–60",
        "Cosecha",
        "Cortar con herramienta limpia, retirar hojas dañadas y enfriar."
      ]
    ],
    "inputs": [
      "Dos camas de 1 × 10 m, cuatro hileras por cama a 25 cm y plantas a 25 cm. 320 sitios; cuatro laterales de 10 m (comprobar humectación transversal), pasillos 0,5 m, semillero con 10 % de reserva. No enterrar corona.",
      "Semilla trazable, análisis de suelo y agua, compost maduro y registros."
    ],
    "routine": [
      "FAO tabla 8, Kc de referencia inicial/desarrollo/medio/final: 0.45 / 0.6 / 1 / 0.9. Con ETo supuesta de 4 mm/día, Kc medio 1, sin lluvia y eficiencia 90 %, el módulo requiere 89 L/día brutos en este escenario.",
      "Compost maduro antes de siembra según análisis. Arraigo: P. Hojas: N, Mg y K según vigor y tejido. Formación final: Ca, agua y ventilación. Evitar exceso de N y contacto de hojas con estiércol y líquidos no validados."
    ],
    "risk": "Vigilar babosas, pulgones, mildiu, pudriciones y espigado. Barreras físicas, riego al suelo, ventilación, rotación e higiene. Cosechar antes del espigado; lavado con agua apta y cadena de frío.",
    "connections": [
      [
        "compost",
        "Compost y humus maduros analizados desde la central de fertilidad. Residuos vegetales sanos a compostaje o sustratos autorizados; separar enfermos. Rotar por familia botánica. Agua piscícola solo tras tratamiento y comprobación de aptitud. Las asociaciones se desarrollarán en guías colectivas posteriores."
      ],
      [
        "lombricultura",
        "Humus estabilizado según diagnóstico."
      ]
    ],
    "sources": [
      [
        "UMN, lechuga",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-lettuce-endive-and-radicchio"
      ],
      [
        "FAO, agua por etapas",
        "https://www.fao.org/4/s2022e/s2022e07.htm"
      ],
      [
        "UMN, interpretación de análisis de suelo",
        "https://es.extension.umn.edu/agriculture/specialty-crops/interpreting-soil-tests-for-fruit-and-vegetable-crops"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/hortalizas/lechuga.md",
    "climate": "Clima fresco; en tierras cálidas ensayar variedades tolerantes y sombra parcial.",
    "plant": "Sembrar superficialmente en semillero o cama; mantener humedad; aclarar y trasplantar con raíces intactas.",
    "feed": "Compost maduro antes de sembrar según análisis; revisar vigor semanalmente y corregir nitrógeno solo si se diagnostica déficit; evitar estiércol crudo.",
    "water": "Revisar humedad cada mañana; riego suave al suelo, especialmente al germinar; evitar saturación.",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "zanahoria",
    "name": "Zanahoria",
    "scientific": "Daucus carota",
    "cat": "Hortalizas",
    "eta": "70–110 días desde siembra, hipótesis",
    "icon": "",
    "color": "orange",
    "intro": "Clima fresco, suelo franco arenoso profundo, sin piedras ni compactación, pH piloto 6–7. Seleccionar variedad por longitud de raíz y profundidad efectiva.",
    "yield": "80 g útiles/sitio como supuesto = 89,6 kg. Semillas, herramientas, 40 m lateral, cajas y lavado.",
    "layout": "Dos camas 1 × 10 m, cuatro hileras por cama a 25 cm; 140 sitios por hilera a unos 7 cm. Siembra directa 0,5–1 cm según textura; no trasplantar. Preparar 25–30 cm de suelo suelto para cultivares largos, ajustar variedad; cuatro laterales de 10 m.",
    "phases": [
      [
        "Día 0",
        "Siembra",
        "Sembrar fino, evitar costra y saturación."
      ],
      [
        "Semanas 1–3",
        "Emergencia",
        "Registrar emergencia y controlar arvenses."
      ],
      [
        "Semanas 3–6",
        "Desarrollo foliar",
        "Aclarar a 5–8 cm según calibre."
      ],
      [
        "Semanas 6–12",
        "Engrosamiento",
        "Muestrear raíces y mantener humedad estable."
      ],
      [
        "Días 70–110",
        "Cosecha",
        "Aflojar suelo, extraer sin romper y medir calibre."
      ],
      [
        "Día de cosecha",
        "Selección",
        "Retirar follaje, clasificar, lavar con agua apta y enfriar."
      ]
    ],
    "inputs": [
      "Dos camas 1 × 10 m, cuatro hileras por cama a 25 cm; 140 sitios por hilera a unos 7 cm. Siembra directa 0,5–1 cm según textura; no trasplantar. Preparar 25–30 cm de suelo suelto para cultivares largos, ajustar variedad; cuatro laterales de 10 m.",
      "Semilla trazable, análisis de suelo y agua, compost maduro y registros."
    ],
    "routine": [
      "FAO tabla 8, Kc de referencia inicial/desarrollo/medio/final: 0.45 / 0.75 / 1.05 / 0.9. Con ETo supuesta de 4 mm/día, Kc medio 1.05, sin lluvia y eficiencia 90 %, el módulo requiere 93 L/día brutos en este escenario.",
      "P antes de siembra según suelo, N moderado para hojas, K y agua durante engrosamiento; B solo por análisis. Evitar estiércol fresco y exceso de N."
    ],
    "risk": "Evitar compactación, costra y fluctuaciones hídricas. Vigilar pudriciones y plagas de raíz según región; rotar fuera de Apiaceae (cilantro incluido). Segregar raíces enfermas.",
    "connections": [
      [
        "compost",
        "Compost y humus maduros analizados desde la central de fertilidad. Residuos vegetales sanos a compostaje o sustratos autorizados; separar enfermos. Rotar por familia botánica. Agua piscícola solo tras tratamiento y comprobación de aptitud. Las asociaciones se desarrollarán en guías colectivas posteriores."
      ],
      [
        "lombricultura",
        "Humus estabilizado según diagnóstico."
      ]
    ],
    "sources": [
      [
        "UMN, zanahoria",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-carrots-and-parsnips"
      ],
      [
        "FAO, agua por etapas",
        "https://www.fao.org/4/s2022e/s2022e07.htm"
      ],
      [
        "UMN, interpretación de análisis de suelo",
        "https://es.extension.umn.edu/agriculture/specialty-crops/interpreting-soil-tests-for-fruit-and-vegetable-crops"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/hortalizas/zanahoria.md",
    "climate": "Preferir ambientes frescos y suelos profundos.",
    "plant": "Preparar cama fina y sembrar poco profundo; no trasplantar raíces; aclarar temprano.",
    "feed": "Compost completamente maduro incorporado antes de siembra según análisis; evitar estiércol fresco y exceso de nitrógeno que favorece follaje.",
    "water": "Mantener humedad superficial durante emergencia; después riego uniforme según humedad a profundidad.",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "habichuela",
    "name": "Habichuela",
    "scientific": "Phaseolus vulgaris",
    "cat": "Hortalizas",
    "eta": "45–65 días desde siembra, primeras vainas, ensayo",
    "icon": "",
    "color": "orange",
    "intro": "Templado a cálido moderado, suelo drenado, pH piloto 6–7. Variedad arbustiva para vainas tiernas; trepadoras requieren otro soporte.",
    "yield": "0,15 kg útiles/planta como supuesto = 99 kg. Registrar cosechas sucesivas, semilla, riego, trabajo y empaque.",
    "layout": "Diez hileras de 10 m a 0,5 m, plantas a 0,15 m (66 por hilera), 100 m de goteo si se utiliza. Siembra directa a 2–3 cm como ensayo; semilla sana.",
    "phases": [
      [
        "Día 0",
        "Siembra",
        "Sembrar y registrar lote."
      ],
      [
        "Semanas 1–2",
        "Emergencia",
        "Contar emergencia y fallas."
      ],
      [
        "Semanas 2–4",
        "Crecimiento",
        "Verificar nodulación de muestra y controlar arvenses."
      ],
      [
        "Semanas 4–6",
        "Floración",
        "Vigilar flores, trips y agua."
      ],
      [
        "Desde semana 5",
        "Vainas",
        "Medir ternura y longitud de vainas."
      ],
      [
        "Días 45–65 y sucesivas",
        "Cosecha",
        "Cortar periódicamente antes de endurecer; pesar y refrigerar."
      ]
    ],
    "inputs": [
      "Diez hileras de 10 m a 0,5 m, plantas a 0,15 m (66 por hilera), 100 m de goteo si se utiliza. Siembra directa a 2–3 cm como ensayo; semilla sana.",
      "Semilla trazable, análisis de suelo y agua, compost maduro y registros."
    ],
    "routine": [
      "FAO tabla 8, Kc de referencia inicial/desarrollo/medio/final: 0.35 / 0.7 / 1.1 / 0.9. Con ETo supuesta de 4 mm/día, Kc medio 1.1, sin lluvia y eficiencia 90 %, el módulo requiere 244 L/día brutos en este escenario.",
      "P y K según suelo, N moderado y nodulación efectiva. Si falla nodulación, diagnosticar pH, estrés y rizobios específicos permitidos. Floración y llenado: agua y K, Ca según análisis. No asumir aporte ilimitado de N."
    ],
    "risk": "Antracnosis, roya, bacteriosis y trips: semilla sana, ventilación, no manipular follaje mojado, rotar fuera de Fabaceae (fríjol incluido). No usar grano crudo como dieta animal.",
    "connections": [
      [
        "compost",
        "Compost y humus maduros analizados desde la central de fertilidad. Residuos vegetales sanos a compostaje o sustratos autorizados; separar enfermos. Rotar por familia botánica. Agua piscícola solo tras tratamiento y comprobación de aptitud. Las asociaciones se desarrollarán en guías colectivas posteriores."
      ],
      [
        "lombricultura",
        "Humus estabilizado según diagnóstico."
      ]
    ],
    "sources": [
      [
        "UMN, fríjoles y habichuelas",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-beans"
      ],
      [
        "AGROSAVIA, manejo de fríjol",
        "https://vivo.agrosavia.co/display/rete1801"
      ],
      [
        "FAO, agua por etapas",
        "https://www.fao.org/4/s2022e/s2022e07.htm"
      ],
      [
        "UMN, interpretación de análisis de suelo",
        "https://es.extension.umn.edu/agriculture/specialty-crops/interpreting-soil-tests-for-fruit-and-vegetable-crops"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/hortalizas/habichuela.md",
    "climate": "Clima templado a cálido sin calor extremo.",
    "plant": "Siembra directa de semilla sana, aproximadamente 2–3 cm de profundidad; instalar soporte si es trepadora.",
    "feed": "Compost maduro previo según análisis; evitar exceso de nitrógeno; verificar nodulación y fósforo/potasio antes de complementar.",
    "water": "Revisar humedad diaria, especialmente floración y llenado de vainas; regar al pie.",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "yuca",
    "name": "Yuca",
    "scientific": "Manihot esculenta",
    "cat": "Raíces y tubérculos",
    "eta": "8–12 meses desde plantación como escenario; depende de variedad y destino",
    "icon": "",
    "color": "orange",
    "intro": "Cálido tropical, suelo profundo y drenado, pH piloto 5,5–6,5. Seleccionar variedad regional y destino, dulce o industrial; el potencial de compuestos cianogénicos varía y no puede determinarse solo por sabor. Evitar terrenos saturados y suelos erosionables sin protección.",
    "yield": "100 estacas más reserva, herramientas, cobertura, transporte, lavado y procesamiento. Escenario 1,5 kg útiles/planta = 150 kg hipotéticos; registrar peso, calidad y materia seca.",
    "layout": "Módulo neto de 10 × 10 m, 10 hileras de 10 sitios a 1 × 1 m como ensayo; ajustar a ramificación y cultivar. Preparar suelo profundo sin compactación, conservar cobertura y curvas a nivel según pendiente. Seleccionar estacas de unos 20 cm con 5–7 nudos de tallos maduros sanos (referencia FAO); preservar polaridad, plantar según humedad y textura con protocolo varietal. Reservar material de reposición sano.",
    "phases": [
      [
        "Día 0",
        "Estaca",
        "Elegir estacas trazables sanas; plantar con orientación correcta."
      ],
      [
        "Semanas 1–4",
        "Brotación",
        "Verificar brotes y pudriciones, reponer temprano si corresponde."
      ],
      [
        "Meses 1–3",
        "Planta joven",
        "Mantener cobertura y controlar arvenses sin dañar raíces."
      ],
      [
        "Meses 3–6",
        "Desarrollo",
        "Registrar vigor y plagas, evaluar nutrientes y humedad."
      ],
      [
        "Meses 4–10",
        "Engrosamiento",
        "Muestrear raíces de plantas representativas, evitar compactación."
      ],
      [
        "Meses 8–12",
        "Cosecha",
        "Cosechar por madurez varietal, medir masa fresca y materia seca; procesar sin demora."
      ]
    ],
    "inputs": [
      "Módulo neto de 10 × 10 m, 10 hileras de 10 sitios a 1 × 1 m como ensayo; ajustar a ramificación y cultivar. Preparar suelo profundo sin compactación, conservar cobertura y curvas a nivel según pendiente. Seleccionar estacas de unos 20 cm con 5–7 nudos de tallos maduros sanos (referencia FAO); preservar polaridad, plantar según humedad y textura con protocolo varietal. Reservar material de reposición sano.",
      "Material sano, suelo y agua analizados, compost maduro, registros."
    ],
    "routine": [
      "Ejemplo no prescriptivo: déficit diario neto 3 mm, superficie 100 m², eficiencia supuesta 90 %: 333 L/día brutos antes de considerar lluvia real. Calcular ETc = ETo × Kc por etapa y descontar lluvia efectiva y reserva del suelo. Medir caudal y tiempo; revisar humedad mañana y tarde durante arraigo y llenado, ajustar al suelo, no saturar. No se fija un Kc ni una dosis sin datos locales.",
      "Establecimiento: P según diagnóstico y humedad para enraizar; vegetativo: N equilibrado; engrosamiento: K, Mg y otros nutrientes según suelo y tejido. Evitar exceso N que favorezca follaje y agotamiento de K en cultivos repetidos. Aplicar compost maduro calculado, conservar residuos sanos como cobertura."
    ],
    "risk": "Inspeccionar bacteriosis, ácaros, mosca blanca y pudriciones. No propagar tallos enfermos; higiene de herramientas, diversidad y drenaje. No consumir yuca cruda ni suministrar hojas, cáscaras o raíces crudas a animales. Utilizar únicamente variedades de consumo y procesamiento validado para reducir cianógenos; cocción simple no garantiza seguridad de variedades industriales. No almacenar raíces dañadas; procesar pronto y segregar material enfermo.",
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
        "FAO, Save and Grow: Cassava",
        "https://www.fao.org/4/i3278e/i3278e00.htm"
      ],
      [
        "FAO, guía sostenible de yuca",
        "https://www.fao.org/family-farming/detail/es/c/273828/"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ],
      [
        "FAO, evapotranspiración",
        "https://www.fao.org/4/X0490E/x0490e0a.htm"
      ],
      [
        "USU, fuentes orgánicas de nutrientes",
        "https://extension.usu.edu/vegetableguide/management/organic-nutrient-sources"
      ]
    ],
    "doc": "guias/raices/yuca.md",
    "climate": "Zonas cálidas; seleccionar material regional y verificar aptitud local.",
    "plant": "Seleccionar estacas sanas de tallo maduro, preparar terreno con mínima perturbación y sembrar según recomendación varietal.",
    "feed": "Compost maduro antes de siembra según análisis; evaluar potasio y otros nutrientes durante establecimiento y engrosamiento; no aplicar dosis fijas.",
    "water": "Asegurar humedad durante establecimiento; luego regar según lluvia y suelo, evitando saturación.",
    "status": "Ampliada · prefactibilidad"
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
    "water": "Revisar temperatura, humedad y olor diariamente; voltear si el protocolo lo requiere; dejar madurar.",
    "image": "assets/fotos/04_compostaje_monitoreado.jpg",
    "status": "Base técnica · ampliación pendiente"
  },
  {
    "id": "pollo",
    "name": "Pollo de engorde",
    "scientific": "Gallus gallus domesticus",
    "cat": "Avicultura",
    "eta": "35–42 días comercial; campero variable",
    "icon": "",
    "color": "orange",
    "intro": "Preparar galpón limpio y seco, calefacción controlada, bebederos y comederos antes de llegada; verificar origen y plan veterinario.",
    "yield": "Medir producción útil; calendario no garantiza rendimiento.",
    "layout": "Lote piloto de 50 aves; dimensionar área por kg vivos finales, ventilación y bienestar, no solo número de aves.",
    "phases": [
      [
        "Día 1",
        "Recepción",
        "Pesar pollitos, comprobar agua y temperatura según línea."
      ],
      [
        "Día 7",
        "Inicio",
        "Pesar y comparar con curva genética."
      ],
      [
        "Día 14",
        "Crecimiento",
        "Revisar consumo, agua, plumaje y ventilación."
      ],
      [
        "Día 21",
        "Desarrollo",
        "Pesar y ajustar equipos y espacio."
      ],
      [
        "Día 28",
        "Finalización",
        "Controlar calor, bienestar y consumo."
      ],
      [
        "Días 35–42 comercial, campero variable",
        "Salida",
        "Decidir por peso, genética, bienestar y mercado."
      ]
    ],
    "inputs": [
      "Lote piloto de 50 aves; dimensionar área por kg vivos finales, ventilación y bienestar, no solo número de aves.",
      "Preparar galpón limpio y seco, calefacción controlada, bebederos y comederos antes de llegada; verificar origen y plan veterinario."
    ],
    "routine": [
      "Alimento completo iniciador, crecimiento y finalizador según genética; acceso continuo a agua y alimento. Registrar consumo diario, no reemplazar concentrado con maíz o larvas sin formulación.",
      "Revisar temperatura a nivel de pollito y comportamiento varias veces al día, cama seca, ventilación y agua; pesar muestra semanal."
    ],
    "risk": "Mortalidad inusual, jadeo o cojera requieren revisión veterinaria; separar lotes y compostar cama bajo protocolo validado.",
    "connections": [
      [
        "compost",
        "Aprovechar residuos aptos mediante compostaje controlado."
      ]
    ],
    "sources": [
      [
        "Referencia técnica",
        "https://aviagen.com/es/brands/ross/products/ross-308-ap"
      ]
    ],
    "doc": "guias/avicultura/pollo.md",
    "status": "Base técnica · ampliación pendiente"
  },
  {
    "id": "cachama",
    "name": "Cachama blanca",
    "scientific": "Piaractus brachypomus",
    "cat": "Piscicultura",
    "eta": "6–8 meses: escenario preliminar",
    "icon": "",
    "color": "orange",
    "intro": "Verificar aptitud regional, especie autorizada y proveedor de alevines; preparar estanque, aireación, drenaje y control de escapes; aclimatar antes de sembrar.",
    "yield": "Medir producción útil; calendario no garantiza rendimiento.",
    "layout": "Estanque piloto de 50 m² como ejemplo geométrico, profundidad y densidad definidas por técnico según oxígeno, caudal, biomasa y permisos.",
    "phases": [
      [
        "Inicio",
        "Alevines",
        "Registrar talla y origen"
      ],
      [
        "Semanas 1–2",
        "Adaptación",
        "Vigilar mortalidad y agua"
      ],
      [
        "Meses 1–2",
        "Juveniles",
        "Muestrear biomasa"
      ],
      [
        "Meses 3–5",
        "Engorde",
        "Recalcular raciones"
      ],
      [
        "Meses 5–6",
        "Pre-cosecha",
        "Evaluar peso comercial"
      ],
      [
        "Meses 6–8",
        "Cosecha tentativa",
        "Confirmar peso y cadena de frío"
      ]
    ],
    "inputs": [
      "Estanque piloto de 50 m² como ejemplo geométrico, profundidad y densidad definidas por técnico según oxígeno, caudal, biomasa y permisos.",
      "Verificar aptitud regional, especie autorizada y proveedor de alevines; preparar estanque, aireación, drenaje y control de escapes; aclimatar antes de sembrar."
    ],
    "routine": [
      "Alimento completo para cachama según etapa y talla; calcular kg/día = biomasa viva × tasa diaria/100; ajustar con tabla del proveedor, temperatura y apetito. Fraccionar en tomas diurnas.",
      "Medir oxígeno especialmente al amanecer, temperatura y pH; revisar sólidos y amonio; pesar muestra quincenal."
    ],
    "risk": "No incorporar estiércol, agua residual o residuos crudos al estanque. Suspender alimentación ante estrés por hipoxia y corregir con asistencia técnica.",
    "connections": [
      [
        "compost",
        "Aprovechar residuos aptos mediante compostaje controlado."
      ]
    ],
    "sources": [
      [
        "Referencia técnica",
        "https://upra.gov.co/sites/default/files/publicaciones/documentos/20240320_Zonif_Cachama.pdf"
      ]
    ],
    "doc": "guias/piscicultura/cachama.md",
    "status": "Base técnica · ampliación pendiente"
  },
  {
    "id": "maiz",
    "name": "Maíz",
    "scientific": "Zea mays",
    "cat": "Cereales",
    "eta": "14–20 semanas para grano seco, escenario; choclo antes",
    "icon": "",
    "color": "orange",
    "intro": "Cálido a templado según genotipo, pH piloto 5,8–7, suelo profundo y drenado. Diferenciar choclo, grano seco y forraje.",
    "yield": "0,12 kg de grano seco útil/sitio como supuesto = 60 kg. Distinguir choclo fresco, grano y forraje; presupuestar secado y almacenamiento.",
    "layout": "Surcos a 0,8 m y plantas a 0,25 m: 500 sitios teóricos; ajustar bordes. Bloque de varias hileras para polinización, no hilera aislada. Profundidad piloto 3–5 cm según textura; 125 m teóricos de surco.",
    "phases": [
      [
        "Día 0",
        "Siembra",
        "Seleccionar semilla y destino."
      ],
      [
        "Días 5–10",
        "Emergencia",
        "Contar población emergida."
      ],
      [
        "Semanas 2–5",
        "Crecimiento",
        "Evaluar hojas, vigor y arvenses."
      ],
      [
        "Semanas 5–10",
        "Desarrollo",
        "Vigilar cogollero y floración masculina/femenina."
      ],
      [
        "Semanas 9–14",
        "Llenado de mazorca",
        "Controlar humedad y llenado; medir mazorcas."
      ],
      [
        "Semanas 14–20",
        "Cosecha",
        "Choclo: grano lechoso; seco: madurez, secado y control de humedad."
      ]
    ],
    "inputs": [
      "Surcos a 0,8 m y plantas a 0,25 m: 500 sitios teóricos; ajustar bordes. Bloque de varias hileras para polinización, no hilera aislada. Profundidad piloto 3–5 cm según textura; 125 m teóricos de surco.",
      "Semilla trazable, análisis de suelo y agua, compost maduro y registros."
    ],
    "routine": [
      "Sin Kc específico confirmado para esta variedad y destino. Ejemplo de déficit neto supuesto 3 mm/día y eficiencia 90 %: 333 L/día brutos.",
      "N y P al establecimiento según suelo; N disponible durante crecimiento; K y agua en floración y llenado; Mg según diagnóstico. Programar mineralización de compost maduro. No asumir que leguminosa vecina suministra todo el N."
    ],
    "risk": "Vigilar cogollero, daños de tallo y pudriciones; conservar enemigos naturales, control biológico específico permitido cuando proceda. Secar y medir humedad; segregar grano mohoso, no suministrarlo a animales.",
    "connections": [
      [
        "compost",
        "Compost y humus maduros analizados desde la central de fertilidad. Residuos vegetales sanos a compostaje o sustratos autorizados; separar enfermos. Rotar por familia botánica. Agua piscícola solo tras tratamiento y comprobación de aptitud. Las asociaciones se desarrollarán en guías colectivas posteriores."
      ],
      [
        "lombricultura",
        "Humus estabilizado según diagnóstico."
      ]
    ],
    "sources": [
      [
        "UMN, crecimiento de maíz",
        "https://extension.umn.edu/agriculture/crop-production/corn/growth-and-development"
      ],
      [
        "UMN, maíz dulce y polinización",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-sweet-corn"
      ],
      [
        "AGROSAVIA, sistemas maíz-fríjol",
        "https://av.agrosavia.co/display/arco5370"
      ],
      [
        "FAO, agua por etapas",
        "https://www.fao.org/4/s2022e/s2022e07.htm"
      ],
      [
        "UMN, interpretación de análisis de suelo",
        "https://es.extension.umn.edu/agriculture/specialty-crops/interpreting-soil-tests-for-fruit-and-vegetable-crops"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/cereales/maiz.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "pimenton",
    "name": "Pimentón",
    "scientific": "Capsicum annuum",
    "cat": "Hortalizas",
    "eta": "14–20 semanas desde siembra como escenario piloto",
    "icon": "",
    "color": "orange",
    "intro": "Templado a cálido moderado. Suelo franco drenado; pH piloto 6–7. Seleccionar variedad dulce, porte y tolerancia según altitud y mercado. Evitar temperaturas extremas durante cuajado. El manual AGROSAVIA para Oriente antioqueño corresponde a condiciones protegidas y no se extrapola automáticamente a campo abierto.",
    "yield": "100 plantas, reserva de semillero, 45 m de lateral, filtro, soporte, cajas y trabajo. Escenario matemático 1 kg útil/planta durante periodo definido = 100 kg; no rendimiento esperado.",
    "layout": "Cinco hileras de 9 m, separadas 1,05 m, con 20 sitios cada una a 0,45 m. Área neta nominal 47,25 m², redondeada a 48 para presupuesto; añadir pasillos y cabeceras. 45 m de lateral de goteo, 100 tutores o sistema de soporte calculado por carga, 110 celdas de semillero como reserva. Usar malla y ventilación cuando corresponda.",
    "phases": [
      [
        "Días 8–14",
        "Germinación",
        "Sembrar semilla sana a unos 0,5–1 cm como ensayo; mantener sustrato húmedo y aireado."
      ],
      [
        "Semanas 3–5",
        "Plántula",
        "Seleccionar plántulas robustas; endurecer gradualmente, comprobar raíces y hojas."
      ],
      [
        "Semanas 5–7",
        "Trasplante",
        "Plantar al nivel del cepellón, regar, instalar soporte y verificar prendimiento."
      ],
      [
        "Semanas 8–10",
        "Floración",
        "Registrar flores y cuajado; controlar calor, humedad y trips."
      ],
      [
        "Semanas 10–14",
        "Fructificación",
        "Medir frutos por planta; sostener ramas y mantener agua uniforme."
      ],
      [
        "Semanas 14–20",
        "Cosecha",
        "Cortar con pedúnculo al calibre y color del destino; pesar, separar daños y enfriar."
      ]
    ],
    "inputs": [
      "Cinco hileras de 9 m, separadas 1,05 m, con 20 sitios cada una a 0,45 m. Área neta nominal 47,25 m², redondeada a 48 para presupuesto; añadir pasillos y cabeceras. 45 m de lateral de goteo, 100 tutores o sistema de soporte calculado por carga, 110 celdas de semillero como reserva. Usar malla y ventilación cuando corresponda.",
      "Material sano, suelo y agua analizados, compost maduro, registros."
    ],
    "routine": [
      "Ejemplo no prescriptivo: déficit diario neto 3 mm, superficie 48 m², eficiencia supuesta 90 %: 160 L/día brutos antes de considerar lluvia real. Calcular ETc = ETo × Kc por etapa y descontar lluvia efectiva y reserva del suelo. Medir caudal y tiempo; revisar humedad mañana y tarde durante arraigo y llenado, ajustar al suelo, no saturar. No se fija un Kc ni una dosis sin datos locales.",
      "Semillero: sustrato de baja salinidad; arraigo: P disponible según análisis; vegetativo: N y Mg moderados; floración y fruto: K, Ca y B solo según diagnóstico, humedad uniforme. No aplicar extractos caseros ni abonos líquidos sobre flores/frutos; evitar exceso N. La pudrición apical puede relacionarse con transporte de Ca y estrés hídrico."
    ],
    "risk": "Vigilar trips, ácaros, mosca blanca, virosis y pudriciones; aislar sospechas, usar material sano y mallas compatibles con ventilación. Inspeccionar dos veces por semana y aumentar en focos. Rotar fuera de Solanaceae (tomate, papa, lulo); no confundir pimentón y tomate con rotación sanitaria.",
    "connections": [
      [
        "compost",
        "Aprovechar residuos aptos mediante compostaje controlado."
      ]
    ],
    "sources": [
      [
        "AGROSAVIA, modelo de pimentón protegido",
        "https://www.fao.org/family-farming/detail/es/c/1737416/"
      ],
      [
        "UMN, cultivo de pimientos",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-peppers"
      ],
      [
        "University of Maryland, pimientos",
        "https://www.extension.umd.edu/resource/growing-peppers-home-garden"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ],
      [
        "FAO, evapotranspiración",
        "https://www.fao.org/4/X0490E/x0490e0a.htm"
      ],
      [
        "USU, fuentes orgánicas de nutrientes",
        "https://extension.usu.edu/vegetableguide/management/organic-nutrient-sources"
      ]
    ],
    "doc": "guias/hortalizas/pimenton.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "pepino",
    "name": "Pepino",
    "scientific": "Cucumis sativus",
    "cat": "Hortalizas",
    "eta": "7–10 semanas desde siembra como escenario",
    "icon": "",
    "color": "orange",
    "intro": "Cálido moderado, suelo drenado y materia orgánica estabilizada, pH piloto 6–7. Elegir pepino de ensalada, encurtido o cultivar protegido; verificar tolerancia a enfermedades y polinización. Evitar calor extremo y saturación.",
    "yield": "100 plantas, 40 m de lateral, soporte, filtro, semilla, cajas. Supuesto 1,5 kg útiles/planta durante periodo = 150 kg, no rendimiento garantizado.",
    "layout": "Cinco hileras de 8 m a 1,2 m con 20 plantas a 0,40 m: 48 m² netos más accesos. 40 m de laterales si goteo, postes y espaldera dimensionados por peso, viento y suelo. Siembra directa o bandejas individuales; no dañar raíces al trasplantar. Separar variedades partenocárpicas de las que requieren polinizadores.",
    "phases": [
      [
        "Días 4–8",
        "Germinación",
        "Sembrar a 1–2 cm según textura y recomendación de semilla; humedad sin saturación."
      ],
      [
        "Semanas 2–3",
        "Plántula",
        "Revisar emergencia y vigor, aclarar sin dañar raíces."
      ],
      [
        "Semanas 3–4",
        "Trasplante",
        "Trasplantar solo si se produjo plántula; siembra directa: completar establecimiento. Guiar al tutor."
      ],
      [
        "Semanas 5–6",
        "Floración",
        "Distinguir flores, proteger polinizadores cuando el cultivar los necesita."
      ],
      [
        "Semanas 6–8",
        "Fruto tierno",
        "Medir longitud y calibre; agua estable, registrar defectos."
      ],
      [
        "Semanas 7–10",
        "Cosecha",
        "Cortar frutos tiernos antes de sobremadurez, inspeccionar diariamente en pico de cosecha."
      ]
    ],
    "inputs": [
      "Cinco hileras de 8 m a 1,2 m con 20 plantas a 0,40 m: 48 m² netos más accesos. 40 m de laterales si goteo, postes y espaldera dimensionados por peso, viento y suelo. Siembra directa o bandejas individuales; no dañar raíces al trasplantar. Separar variedades partenocárpicas de las que requieren polinizadores.",
      "Material sano, suelo y agua analizados, compost maduro, registros."
    ],
    "routine": [
      "Ejemplo no prescriptivo: déficit diario neto 3 mm, superficie 48 m², eficiencia supuesta 90 %: 160 L/día brutos antes de considerar lluvia real. Calcular ETc = ETo × Kc por etapa y descontar lluvia efectiva y reserva del suelo. Medir caudal y tiempo; revisar humedad mañana y tarde durante arraigo y llenado, ajustar al suelo, no saturar. No se fija un Kc ni una dosis sin datos locales.",
      "Antes de siembra: compost maduro analizado, P y K según suelo. Vegetativo: N moderado. Floración/llenado: revisar K, Ca y Mg según análisis y mantener humedad uniforme; evitar N excesivo que favorezca follaje. No prometer que un bioinsumo sustituye toda la nutrición."
    ],
    "risk": "Vigilar mildeos, oídio, mosca blanca, áfidos y virosis; monitoreo dos veces por semana, ventilación, riego al suelo, eliminación higiénica de focos y rotación fuera de Cucurbitaceae (incluye ahuyama). No excluir polinizadores por malla si la variedad los requiere. Cosechar con herramienta limpia y proteger de daño mecánico.",
    "connections": [
      [
        "compost",
        "Aprovechar residuos aptos mediante compostaje controlado."
      ]
    ],
    "sources": [
      [
        "Virginia Tech, cucurbitáceas",
        "https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/426/426-406/426-406.html"
      ],
      [
        "UMN, pepino",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-cucumbers"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ],
      [
        "FAO, evapotranspiración",
        "https://www.fao.org/4/X0490E/x0490e0a.htm"
      ],
      [
        "USU, fuentes orgánicas de nutrientes",
        "https://extension.usu.edu/vegetableguide/management/organic-nutrient-sources"
      ]
    ],
    "doc": "guias/hortalizas/pepino.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "platano",
    "name": "Plátano",
    "scientific": "Musa AAB",
    "cat": "Frutales",
    "eta": "10–18 meses desde plantación para primer racimo, hipótesis",
    "icon": "",
    "color": "orange",
    "intro": "Musa AAB, cálido a templado húmedo según cultivar; requiere protección de viento, agua suficiente y suelo sin saturación. Seleccionar Hartón, Dominico-Hartón u otro material regional según piso térmico, calidad sanitaria y mercado. pH piloto 5,5–7 según análisis y tolerancia varietal.",
    "yield": "20 sitios, material trazable, 60 m lateral si se usa, filtro, herramientas, coberturas y soportes según carga. Ejemplo de 12 kg útiles/racimo × 20 racimos cosechados = 240 kg hipotéticos; no es rendimiento garantizado ni cosecha simultánea. Registrar ciclos sucesivos sin duplicar costos.",
    "layout": "Cuatro hileras de cinco sitios a 3 × 3 m: módulo nominal 12 × 15 m = 180 m² más accesos y drenajes. 60 m de lateral si se adopta riego localizado; comprobar distribución alrededor de cada mata. Elegir colinos de vivero trazable o material autorizado, no transportar suelo o material sospechoso. Diseñar drenajes a partir de pendiente, estabilidad y descarga permitida; prever soportes de racimo y herramientas sanitarias separadas.",
    "phases": [
      [
        "Día 0",
        "Colino",
        "Seleccionar material sano y registrar lote, cultivar y procedencia; plantar según tamaño de cormo y condición de suelo."
      ],
      [
        "Meses 1–3",
        "Establecimiento",
        "Verificar prendimiento, humedad, hojas nuevas y drenaje."
      ],
      [
        "Meses 4–8",
        "Crecimiento",
        "Deshije gradual según sistema; mantener sucesión madre/hijo/nieto solo si capacidad y sanidad lo permiten; deshoje sanitario sin eliminar área foliar sana innecesariamente."
      ],
      [
        "Según emisión floral",
        "Floración",
        "Registrar emisión floral, vigor, altura y estabilidad; revisar soporte y disponibilidad de nutrientes."
      ],
      [
        "Después de floración",
        "Llenado",
        "Medir manos, calibre y daños; vigilar agua y estabilidad del pseudotallo, apoyar racimo cuando proceda."
      ],
      [
        "Meses 10–18",
        "Cosecha",
        "Cosechar con dos operarios si carga y altura lo exigen, evitando golpes; pesar racimo y fruta útil, registrar mata sucesora."
      ]
    ],
    "inputs": [
      "Cuatro hileras de cinco sitios a 3 × 3 m: módulo nominal 12 × 15 m = 180 m² más accesos y drenajes. 60 m de lateral si se adopta riego localizado; comprobar distribución alrededor de cada mata. Elegir colinos de vivero trazable o material autorizado, no transportar suelo o material sospechoso. Diseñar drenajes a partir de pendiente, estabilidad y descarga permitida; prever soportes de racimo y herramientas sanitarias separadas.",
      "Material trazable, análisis de suelo y agua, compost maduro y registros."
    ],
    "routine": [
      "Ejemplo matemático de déficit neto supuesto 3 mm/día sobre 180 m², eficiencia 90 %: 600 L/día brutos. No es una dosis de riego ni una recomendación por planta. En riego localizado calcular área efectivamente humedecida y demanda del cultivo según ETc, suelo y etapa; medir lluvia efectiva, humedad radicular y caudal. Verificar diariamente durante establecimiento, floración y llenado y después de lluvias. Dividir volumen calculado por caudal total medido para estimar tiempo; suspender si saturado.",
      "Establecimiento: P y N según suelo; vegetativo: alta demanda de N y K, revisar Mg y balance catiónico; floración/llenado: K, agua y área foliar funcional. Fraccionar aportes orgánicos según mineralización, no aplicar dosis convencionales del manual sin recalcular. Analizar tejido con protocolo local y conservar hojas sanas y pseudotallos no enfermos como cobertura o compost."
    ],
    "risk": "Vigilar sigatokas, picudos y marchiteces. No movilizar material sospechoso de moko o Fusarium R4T; aislar, consultar ICA y seguir instrucciones oficiales, no compostar ni trasladar suelo de focos. Herramientas y calzado según protocolo sanitario; no confiar en extractos caseros contra enfermedades cuarentenarias. Prevenir caída de plantas y riesgos de herramientas durante cosecha.",
    "connections": [
      [
        "compost",
        "Integrar compost apto y trazable según diagnóstico."
      ]
    ],
    "sources": [
      [
        "AGROSAVIA: densidades, fertilización y picudos",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/189"
      ],
      [
        "AGROSAVIA: tecnología Suroeste antioqueño",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/303"
      ],
      [
        "AGROSAVIA: crecimiento verde y agricultura climáticamente inteligente",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/275"
      ],
      [
        "FAO: evapotranspiración de cultivos",
        "https://www.fao.org/4/X0490E/x0490e0a.htm"
      ],
      [
        "USU: fuentes orgánicas de nutrientes",
        "https://extension.usu.edu/vegetableguide/management/organic-nutrient-sources"
      ],
      [
        "ICA: agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/frutales/platano.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "aguacate",
    "name": "Aguacate Hass",
    "scientific": "Persea americana",
    "cat": "Frutales",
    "eta": "Primeras cosechas generalmente a partir de varios años",
    "icon": "",
    "color": "orange",
    "intro": "Pisos templados aptos para Hass; no extrapolar al valle cálido sin evaluación.",
    "yield": "Medir producción útil por lote; sin garantía.",
    "layout": "Suelo aireado, profundo y con drenaje excelente; ensayo 6 × 6 m sujeto a patrón y pendiente.",
    "phases": [
      [
        "Mes 0",
        "Plantación",
        "Registrar patrón y variedad"
      ],
      [
        "Año 1",
        "Establecimiento",
        "Evaluar raíces y copa"
      ],
      [
        "Años 2–3",
        "Formación",
        "Manejo de copa y nutrición"
      ],
      [
        "Años 3+",
        "Producción tentativa",
        "Evaluar floración y materia seca"
      ]
    ],
    "inputs": [
      "Suelo aireado, profundo y con drenaje excelente; ensayo 6 × 6 m sujeto a patrón y pendiente.",
      "Seleccionar plantas injertadas sanas, analizar suelo y agua, plantar al nivel del cepellón y proteger de viento."
    ],
    "routine": [
      "Compost maduro según análisis antes de siembra; evaluar nutrición foliar y suelo por fase vegetativa, floración y llenado; evitar acumulación de sales.",
      "Revisar humedad de raíces y lluvia; regar según balance hídrico y evitar saturación; cobertura sin tocar tronco."
    ],
    "risk": "Vigilar pudrición radicular por Phytophthora, trips y daños de fruto; usar material limpio y drenaje; consultar especialista.",
    "connections": [
      [
        "compost",
        "Integrar compost apto y trazable según diagnóstico."
      ]
    ],
    "sources": [
      [
        "Manual técnico AGROSAVIA / FAO",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/357"
      ]
    ],
    "doc": "guias/frutales/aguacate.md",
    "status": "Base técnica · ampliación pendiente"
  },
  {
    "id": "lombricultura",
    "name": "Lombricultura",
    "scientific": "Eisenia fetida",
    "cat": "Bioinsumos",
    "eta": "Ciclo variable; semanas a meses",
    "icon": "",
    "color": "orange",
    "intro": "Área sombreada, ventilada y protegida de lluvia intensa.",
    "yield": "Medir producción útil por lote; sin garantía.",
    "layout": "Lecho piloto de 1 × 2 m con drenaje y material de cama húmedo; sin profundidad universal.",
    "phases": [
      [
        "Inicio",
        "Preparación",
        "Precompostar y enfriar"
      ],
      [
        "Semana 1",
        "Inoculación",
        "Observar adaptación"
      ],
      [
        "Semanas siguientes",
        "Transformación",
        "Alimentar según consumo"
      ],
      [
        "Final variable",
        "Separación",
        "Evaluar humus y recuperar lombrices"
      ]
    ],
    "inputs": [
      "Lecho piloto de 1 × 2 m con drenaje y material de cama húmedo; sin profundidad universal.",
      "Preparar sustrato vegetal precompostado y enfriado; introducir lombrices de origen conocido; agregar alimento por capas delgadas solo cuando se consume el anterior."
    ],
    "routine": [
      "No añadir estiércol fresco ni residuos calientes; revisar temperatura, humedad y pH del sustrato antes de alimentar. Evitar exceso de cítricos, sal y grasas.",
      "Inspeccionar diariamente humedad, olor, temperatura y presencia de plagas; mantener humedad sin charcos y evitar sol directo."
    ],
    "risk": "No usar lixiviados como fertilizante foliar sin tratamiento y análisis; comprobar madurez e inocuidad del humus.",
    "connections": [
      [
        "compost",
        "Integrar compost apto y trazable según diagnóstico."
      ]
    ],
    "sources": [
      [
        "Manual técnico AGROSAVIA / FAO",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/327"
      ]
    ],
    "doc": "guias/bioinsumos/lombricultura.md",
    "status": "Base técnica · ampliación pendiente"
  },
  {
    "id": "papaya",
    "name": "Papaya",
    "scientific": "Carica papaya",
    "cat": "Frutales",
    "color": "orange",
    "icon": "",
    "eta": "Primera cosecha piloto 8–12 meses desde siembra; verificar variedad",
    "intro": "Frutal tropical a pleno sol, sensible a encharcamiento, heladas y viento. Referencia UF/IFAS para Florida: crecimiento óptimo aproximado 21–32 °C; no es un rango validado para todas las variedades colombianas. Suelo profundo y drenado, pH piloto 5,5–7. Seleccionar variedad por adaptación, sexo floral, mercado y resistencia; consultar proveedor sobre proporción de plantas hermafroditas o dioicas.",
    "yield": "20 sitios finales, semilla o plantas de reserva según sexo y germinación, 50 m de lateral, emisores, filtro, cobertura, protección de viento, recipientes y mano de obra. Escenario aritmético: 10 kg útiles por sitio en un periodo definido × 20 = 200 kg; no pronóstico ni rendimiento anual.",
    "layout": "Cuatro hileras de cinco sitios a 2,5 × 2,5 m: módulo nominal 10 × 12,5 m (125 m²) más accesos. 50 m de lateral por cuatro hileras de 12,5 m, filtro y válvulas; emisores alejados del cuello y ajustados al crecimiento radicular. Semillero protegido, sustrato limpio, bolsas o celdas con drenaje. Si se requiere seleccionar sexo, planear plantas de reserva y raleo según cultivar; no fijar una proporción universal. Caballones solo si el diagnóstico de drenaje los exige.",
    "phases": [
      [
        "Día 0",
        "Semillero",
        "Sembrar semilla trazable a profundidad indicada por proveedor, mantener humedad y temperatura estable sin saturación."
      ],
      [
        "Semanas 2–8",
        "Plántula",
        "Evaluar germinación, raíces y vigor; registrar fallas y endurecer gradualmente."
      ],
      [
        "Semanas 6–10",
        "Trasplante",
        "Trasplantar con cepellón al nivel del suelo, regar y proteger de viento; controlar supervivencia semanalmente."
      ],
      [
        "Meses 4–7",
        "Floración",
        "Identificar sexo floral según material, seleccionar plantas y polinizadores cuando proceda; registrar flores y cuajado."
      ],
      [
        "Meses 6–10",
        "Fruto verde",
        "Medir diámetro, número de frutos y defectos; sostener plantas expuestas y mantener agua uniforme."
      ],
      [
        "Meses 8–12",
        "Cosecha",
        "Recolectar según cambio de color y destino comercial, sin heridas; seleccionar, pesar y enfriar según madurez."
      ]
    ],
    "inputs": [
      "Cuatro hileras de cinco sitios a 2,5 × 2,5 m: módulo nominal 10 × 12,5 m (125 m²) más accesos. 50 m de lateral por cuatro hileras de 12,5 m, filtro y válvulas; emisores alejados del cuello y ajustados al crecimiento radicular. Semillero protegido, sustrato limpio, bolsas o celdas con drenaje. Si se requiere seleccionar sexo, planear plantas de reserva y raleo según cultivar; no fijar una proporción universal. Caballones solo si el diagnóstico de drenaje los exige.",
      "Material trazable, análisis de suelo y agua, compost maduro y registros."
    ],
    "routine": [
      "Ejemplo matemático de déficit neto supuesto 3 mm/día sobre 125 m², eficiencia 90 %: 417 L/día brutos. No es una dosis de riego ni una recomendación por planta. En riego localizado calcular área efectivamente humedecida y demanda del cultivo según ETc, suelo y etapa; medir lluvia efectiva, humedad radicular y caudal. Verificar diariamente durante establecimiento, floración y llenado y después de lluvias. Dividir volumen calculado por caudal total medido para estimar tiempo; suspender si saturado.",
      "Semillero: sustrato aireado de baja salinidad. Arraigo: P disponible y agua, sin compost concentrado contra raíces. Crecimiento: N y Mg según análisis; floración y llenado: K, Ca y B según diagnóstico, sin dosis de B a ciegas. Frutal de producción continua: revisar carga y tejido por fase, dividir aportes según mineralización y evitar acumulación de P por gallinaza. No aplicar lixiviados ni preparados crudos sobre frutos."
    ],
    "risk": "Vigilar mosaicos y deformaciones por virosis (incluido virus de mancha anular), áfidos, ácaros, antracnosis y pudriciones de raíz/cuello. Selección sanitaria, drenaje, eliminación de focos bajo diagnóstico, herramientas limpias, evitar traslado de plantas sospechosas. Controlar insectos mediante manejo integrado específico; el control de áfidos no garantiza prevenir transmisión viral. No alimentar animales con material podrido.",
    "connections": [
      [
        "compost",
        "Compost maduro proveniente de residuos vegetales o estiércol tratado, según análisis."
      ],
      [
        "lombricultura",
        "Humus estabilizado como enmienda según diagnóstico."
      ],
      [
        "mosca",
        "Solo descartes vegetales sanos y trazables, si el sustrato es apto."
      ]
    ],
    "sources": [
      [
        "AGROSAVIA: establecimiento",
        "https://vivo.agrosavia.co/display/cali1284"
      ],
      [
        "AGROSAVIA: cosecha y poscosecha",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/12"
      ],
      [
        "UF/IFAS: papaya, suelo y manejo",
        "https://ask.ifas.ufl.edu/es/publication/hs296"
      ],
      [
        "FAO: evapotranspiración de cultivos",
        "https://www.fao.org/4/X0490E/x0490e0a.htm"
      ],
      [
        "USU: fuentes orgánicas de nutrientes",
        "https://extension.usu.edu/vegetableguide/management/organic-nutrient-sources"
      ],
      [
        "ICA: agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/frutales/papaya.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "pina",
    "name": "Piña",
    "scientific": "Ananas comosus",
    "cat": "Frutales",
    "eta": "12–24 meses desde plantación, escenario dependiente del propágulo",
    "icon": "",
    "color": "orange",
    "intro": "Clima cálido, pleno sol, drenaje excelente; referencia UF/IFAS 20–30 °C óptimos en Florida. Suelo ligeramente ácido a ácido, pH piloto 5–6,5 sujeto a análisis. Seleccionar MD2 u otro material regional conforme destino; no extrapolar el manual de propagación a rendimiento comercial de fruta.",
    "yield": "100 colinos más reposición documentada, 20 m de laterales, cuatro camas, filtro, herramientas, cobertura y transporte. Ejemplo de 1,2 kg útiles por sitio × 100 = 120 kg si todos producen; descontar fallas y rechazos. Diferenciar fruta principal y eventual rebrote, no contabilizar ambos sin medir.",
    "layout": "Cuatro camas de 1 × 5 m (20 m² cultivados), separadas por tres pasillos de aproximadamente 0,33 m: rectángulo nominal 5 × 5 m (25 m²), sin cabeceras exteriores. Cada cama con dos hileras a 0,5 m, alternar 12 y 13 colinos a unos 0,4 m: 25 por cama, 100 total. Cuatro laterales de 5 m como ensayo; verificar humectación de ambas hileras. Plantar colinos uniformes sin cubrir el cogollo; no incorporar sustrato enfermo.",
    "phases": [
      [
        "Día 0",
        "Propagación",
        "Elegir colinos MD2 u otro cultivar trazable, clasificar por tamaño y descartar daños."
      ],
      [
        "Semanas 1–8",
        "Enraizamiento",
        "Comprobar anclaje y raíces, evitar agua estancada en cogollo, reponer fallas."
      ],
      [
        "Meses 2–10",
        "Crecimiento",
        "Registrar número de hojas, vigor y cobertura; evaluar nutrición mediante muestreo especializado."
      ],
      [
        "Según desarrollo",
        "Floración",
        "Registrar diferenciación floral; no inducir con sustancias o dosis improvisadas; consultar protocolo ecológico autorizado."
      ],
      [
        "Tras floración",
        "Fruto verde",
        "Medir diámetro y desarrollo del fruto, vigilar cochinillas y pudriciones; proteger de quemadura según diagnóstico."
      ],
      [
        "Meses 12–24",
        "Cosecha",
        "Cosechar según madurez y mercado; registrar peso con/sin corona y calidad, evitar golpes."
      ]
    ],
    "inputs": [
      "Cuatro camas de 1 × 5 m (20 m² cultivados), separadas por tres pasillos de aproximadamente 0,33 m: rectángulo nominal 5 × 5 m (25 m²), sin cabeceras exteriores. Cada cama con dos hileras a 0,5 m, alternar 12 y 13 colinos a unos 0,4 m: 25 por cama, 100 total. Cuatro laterales de 5 m como ensayo; verificar humectación de ambas hileras. Plantar colinos uniformes sin cubrir el cogollo; no incorporar sustrato enfermo.",
      "Material trazable, análisis de suelo y agua, compost maduro y registros."
    ],
    "routine": [
      "Ejemplo matemático de déficit neto supuesto 3 mm/día sobre 25 m², eficiencia 90 %: 83 L/día brutos. No es una dosis de riego ni una recomendación por planta. En riego localizado calcular área efectivamente humedecida y demanda del cultivo según ETc, suelo y etapa; medir lluvia efectiva, humedad radicular y caudal. Verificar diariamente durante establecimiento, floración y llenado y después de lluvias. Dividir volumen calculado por caudal total medido para estimar tiempo; suspender si saturado.",
      "Arraigo: P según disponibilidad y raíces; desarrollo vegetativo: N y K equilibrados, Mg y Fe según diagnóstico; floración y llenado: K y agua estable, evitar exceso de N y salinidad. No aplicar cal ni ceniza sin verificar pH. Usar compost maduro al suelo, evitando acumulación en cogollo; no trasladar fórmulas de fertilización convencional de MD2 a un programa orgánico."
    ],
    "risk": "Vigilar cochinillas asociadas a marchitez, hormigas, pudriciones de cogollo y raíz (Phytophthora y otros agentes). Material sano, drenaje, segregación de lotes, vigilancia semanal y control específico autorizado. Cosecha con guantes y herramienta limpia; prevenir heridas. No presumir que corona, hojas o cáscara sirven automáticamente como alimento animal.",
    "connections": [
      [
        "compost",
        "Compost maduro de residuos aptos y estiércol tratado, según análisis."
      ],
      [
        "lombricultura",
        "Humus estabilizado según diagnóstico."
      ],
      [
        "mosca",
        "Solo descartes vegetales sanos, trazables y admitidos."
      ]
    ],
    "sources": [
      [
        "AGROSAVIA: manual de semilla MD2, CI Palmira",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/39"
      ],
      [
        "FAO: propagación MD2",
        "https://www.fao.org/family-farming/detail/es/c/1732423/"
      ],
      [
        "UF/IFAS: piña",
        "https://ask.ifas.ufl.edu/publication/mg055"
      ],
      [
        "FAO: evapotranspiración de cultivos",
        "https://www.fao.org/4/X0490E/x0490e0a.htm"
      ],
      [
        "USU: fuentes orgánicas de nutrientes",
        "https://extension.usu.edu/vegetableguide/management/organic-nutrient-sources"
      ],
      [
        "ICA: agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/frutales/pina.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "mango",
    "name": "Mango",
    "scientific": "Mangifera indica",
    "cat": "Frutales",
    "eta": "Primeras cosechas de injertados generalmente después de varios años; no en un ciclo de semanas",
    "icon": "",
    "color": "orange",
    "intro": "Clima cálido con buen drenaje; piloto de 10 árboles a 8 × 8 m (640 m² netos teóricos), ajustar a patrón y copa.",
    "yield": "Medir producción comercial; sin garantía.",
    "layout": "Clima cálido con buen drenaje; piloto de 10 árboles a 8 × 8 m (640 m² netos teóricos), ajustar a patrón y copa.",
    "phases": [
      [
        "Inicio",
        "Vivero e injerto",
        "Adquirir árboles injertados sanos, plantar sin enterrar injerto, tutorar y cubrir suelo sin tocar tronco."
      ],
      [
        "Según desarrollo",
        "Trasplante",
        "Comprobar raíces y vigor"
      ],
      [
        "Según desarrollo",
        "Formación del árbol",
        "Registrar crecimiento y nutrición"
      ],
      [
        "Según desarrollo",
        "Floración",
        "Verificar floración y sanidad"
      ],
      [
        "Según desarrollo",
        "Cuajado",
        "Revisar humedad y calidad"
      ],
      [
        "Madurez comercial",
        "Cosecha",
        "Registrar kg y descartes"
      ]
    ],
    "inputs": [
      "Clima cálido con buen drenaje; piloto de 10 árboles a 8 × 8 m (640 m² netos teóricos), ajustar a patrón y copa.",
      "Adquirir árboles injertados sanos, plantar sin enterrar injerto, tutorar y cubrir suelo sin tocar tronco."
    ],
    "routine": [
      "Compost maduro según análisis; revisar nutrición al establecimiento, brotación, floración y llenado; evitar excesos de N y podas severas sin criterio.",
      "Revisar humedad semanalmente y diariamente durante establecimiento seco; regar según demanda, lluvia y profundidad radicular."
    ],
    "risk": "Vigilar antracnosis y moscas de fruta; recoger descartes, manejar según diagnóstico y proteger polinizadores.",
    "connections": [
      [
        "compost",
        "Compost maduro de residuos aptos y estiércol tratado, según análisis."
      ],
      [
        "lombricultura",
        "Humus estabilizado según diagnóstico."
      ],
      [
        "mosca",
        "Solo descartes vegetales sanos, trazables y admitidos."
      ]
    ],
    "sources": [
      [
        "Referencia técnica AGROSAVIA",
        "https://www.fao.org/family-farming/detail/es/c/1742508/"
      ]
    ],
    "doc": "guias/frutales/mango.md",
    "status": "Base técnica · ampliación pendiente"
  },
  {
    "id": "maracuya",
    "name": "Maracuyá",
    "scientific": "Passiflora edulis",
    "cat": "Frutales",
    "eta": "Primera cosecha 8–12 meses, escenario",
    "icon": "",
    "color": "orange",
    "intro": "Passiflora edulis amarilla, clima cálido a templado según genotipo; referencia UF/IFAS 18–30 °C para crecimiento en Florida. Suelo profundo, drenado, pH piloto 5,5–6,5. Seleccionar variedad por aptitud del predio, calidad y polinización; consultar zonificación UPRA, que no sustituye evaluación predial.",
    "yield": "20 plantas más reserva, 60 m de línea de alambre (más tensores/anclajes), postes según cálculo, 60 m lateral, filtro, recipientes y horas de poda y cosecha. Ejemplo 5 kg útiles por sitio en periodo definido × 20 = 100 kg hipotéticos; medir frutos útiles y descartados. No es proyección anual.",
    "layout": "Cuatro hileras de cinco sitios a 3 × 3 m: 180 m² nominales más accesos. Cuatro líneas de espaldera de 15 m y 60 m de alambre superior como presupuesto preliminar, más anclajes, postes y tensores. Altura piloto de 1,8–2 m, verificar carga, viento, resistencia y ergonomía con diseño estructural. Instalar drenaje, filtro y 60 m de goteo. Entrenar un tallo hacia alambre y dos ramas principales laterales; mantener cortina productiva aireada.",
    "phases": [
      [
        "Día 0",
        "Semillero",
        "Sembrar material trazable en sustrato limpio; seleccionar plantas sanas."
      ],
      [
        "Semanas 6–10",
        "Trasplante",
        "Endurecer, trasplantar con cepellón, regar y revisar prendimiento."
      ],
      [
        "Meses 2–5",
        "Tutorado",
        "Conducir tallo y ramas sobre espaldera; revisar tensores, guías y ventilación."
      ],
      [
        "Meses 4–7",
        "Floración",
        "Observar apertura floral y visitas de abejas grandes; evaluar cuajado y compatibilidad varietal. Si se ensaya polinización manual, usar protocolo validado y registrar flores marcadas."
      ],
      [
        "Tras cuajado",
        "Fruto verde",
        "Medir frutos, agua y nutrición; retirar focos bajo diagnóstico y registrar abortos."
      ],
      [
        "Meses 8–12",
        "Cosecha",
        "Cosechar según madurez y destino, recoger frutos caídos aptos sin contaminación; seleccionar, pesar y conservar."
      ]
    ],
    "inputs": [
      "Cuatro hileras de cinco sitios a 3 × 3 m: 180 m² nominales más accesos. Cuatro líneas de espaldera de 15 m y 60 m de alambre superior como presupuesto preliminar, más anclajes, postes y tensores. Altura piloto de 1,8–2 m, verificar carga, viento, resistencia y ergonomía con diseño estructural. Instalar drenaje, filtro y 60 m de goteo. Entrenar un tallo hacia alambre y dos ramas principales laterales; mantener cortina productiva aireada.",
      "Material trazable, análisis de suelo y agua, compost maduro y registros."
    ],
    "routine": [
      "Ejemplo matemático de déficit neto supuesto 3 mm/día sobre 180 m², eficiencia 90 %: 600 L/día brutos. No es una dosis de riego ni una recomendación por planta. En riego localizado calcular área efectivamente humedecida y demanda del cultivo según ETc, suelo y etapa; medir lluvia efectiva, humedad radicular y caudal. Verificar diariamente durante establecimiento, floración y llenado y después de lluvias. Dividir volumen calculado por caudal total medido para estimar tiempo; suspender si saturado.",
      "Semillero: baja salinidad; trasplante: P y N según diagnóstico; crecimiento de guías: N moderado; floración y fruto: K, Ca, Mg y B solo según necesidad comprobada. Evitar N excesivo y exceso de sombra. Mantener agua uniforme, revisar fertilidad después de cosechas, sin sumar dosis de otros cultivos. Proteger polinizadores y evitar tratamientos sobre flores."
    ],
    "risk": "AGROSAVIA desarrolla monitoreo específico de trips y mosca del botón floral en Valle del Cauca y Huila. Revisar botones y flores con metodología de referencia; registrar porcentaje dañado y decidir según umbrales del protocolo, no improvisarlos. Vigilar marchitez, virosis y pudriciones; usar plantas sanas, drenaje, poda higiénica y diagnóstico. No eliminar polinizadores ni afirmar eficacia universal de plantas aromáticas.",
    "connections": [
      [
        "compost",
        "Compost maduro de residuos aptos y estiércol tratado, según análisis."
      ],
      [
        "lombricultura",
        "Humus estabilizado según diagnóstico."
      ],
      [
        "mosca",
        "Solo descartes vegetales sanos, trazables y admitidos."
      ]
    ],
    "sources": [
      [
        "AGROSAVIA: oferta tecnológica para maracuyá",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/172"
      ],
      [
        "FAO/AGROSAVIA: sanidad en norte del Valle del Cauca",
        "https://www.fao.org/family-farming/detail/es/c/1641223/"
      ],
      [
        "UPRA: zonificación gulupa y maracuyá",
        "https://upra.gov.co/es-co/node/1023"
      ],
      [
        "AGROSAVIA/UNAL: tecnología de maracuyá",
        "https://agris.fao.org/search/es/records/67dab6a1677d8be0233b59f2"
      ],
      [
        "FAO: evapotranspiración de cultivos",
        "https://www.fao.org/4/X0490E/x0490e0a.htm"
      ],
      [
        "USU: fuentes orgánicas de nutrientes",
        "https://extension.usu.edu/vegetableguide/management/organic-nutrient-sources"
      ],
      [
        "ICA: agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/frutales/maracuya.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "guayaba",
    "name": "Guayaba",
    "scientific": "Psidium guajava",
    "cat": "Frutales",
    "eta": "Producción inicial variable; fase productiva consolidada de varios años",
    "icon": "",
    "color": "orange",
    "intro": "Piloto de 10 árboles a 5 × 5 m, 250 m² netos; ajustar a copa, variedad y pendiente. Suelo profundo drenado.",
    "yield": "Medir producción útil; sin garantía.",
    "layout": "Piloto de 10 árboles a 5 × 5 m, 250 m² netos; ajustar a copa, variedad y pendiente. Suelo profundo drenado.",
    "phases": [
      [
        "Inicio",
        "Vivero",
        "Adquirir plantas sanas de vivero trazable; plantar a nivel del cepellón, tutorar y cubrir sin tocar el tronco."
      ],
      [
        "Según desarrollo",
        "Trasplante",
        "Verificar establecimiento y registros"
      ],
      [
        "Según desarrollo",
        "Formación",
        "Medir crecimiento y calidad"
      ],
      [
        "Según desarrollo",
        "Floración",
        "Revisar nutrición y agua"
      ],
      [
        "Según desarrollo",
        "Fruto verde",
        "Evaluar aptitud de aprovechamiento"
      ],
      [
        "Según desarrollo",
        "Cosecha",
        "Registrar producción y destino"
      ]
    ],
    "inputs": [
      "Piloto de 10 árboles a 5 × 5 m, 250 m² netos; ajustar a copa, variedad y pendiente. Suelo profundo drenado.",
      "Adquirir plantas sanas de vivero trazable; plantar a nivel del cepellón, tutorar y cubrir sin tocar el tronco."
    ],
    "routine": [
      "Compost maduro según análisis antes de plantar; revisar nutrición después de poda, durante brotación y llenado. AGROSAVIA propone integrar poda, fertilización y riego en árboles productivos; no extrapolar dosis a plantas jóvenes.",
      "Revisar humedad diariamente al establecer; en árboles adultos ajustar riego al balance hídrico y zona radicular."
    ],
    "risk": "Vigilar moscas de fruta, picudo y antracnosis; retirar frutos infestados del circuito de alimentación. Cosechar a mano evitando golpes.",
    "connections": [
      [
        "compost",
        "Compost maduro de residuos aptos y estiércol tratado según análisis."
      ],
      [
        "lombricultura",
        "Humus estabilizado según diagnóstico."
      ],
      [
        "mosca",
        "Descartes vegetales sanos únicamente si el sustrato está autorizado."
      ]
    ],
    "sources": [
      [
        "Referencia técnica",
        "https://agris.fao.org/search/es/records/67dab6b0677d8be0233b5bb4"
      ]
    ],
    "doc": "guias/frutales/guayaba.md",
    "status": "Base técnica · ampliación pendiente"
  },
  {
    "id": "cilantro",
    "name": "Cilantro",
    "scientific": "Coriandrum sativum",
    "cat": "Hortalizas",
    "eta": "40–60 días desde siembra para hoja, ensayo",
    "icon": "",
    "color": "orange",
    "intro": "Ambiente fresco, suelo drenado y pH piloto 6–7; en calor ensayar sombra ventilada y variedades de espigado lento.",
    "yield": "10 g útiles/sitio como supuesto = 8 kg. Semilla según pureza y germinación, 20 m de lateral, herramientas y empaques.",
    "layout": "Cama 1 × 10 m, cuatro hileras a 25 cm. Aclarar a 5 cm: 800 sitios para hoja, no 800 semillas. USU señala separación cercana a 5 cm. Siembra directa a 1–1,3 cm ajustada a textura; dos laterales de 10 m.",
    "phases": [
      [
        "Día 0",
        "Siembra",
        "Sembrar directo y cubrir sin compactar."
      ],
      [
        "Días 7–21",
        "Plántula",
        "Contar emergencia y aclarar gradualmente."
      ],
      [
        "Semanas 2–4",
        "Crecimiento",
        "Retirar arvenses y observar hojas verdaderas."
      ],
      [
        "Semanas 4–6",
        "Follaje",
        "Medir altura y peso; revisar espigado."
      ],
      [
        "Días 40–60",
        "Corte",
        "Cortar antes de floración con herramienta limpia."
      ],
      [
        "Día del corte",
        "Selección y empaque",
        "Seleccionar, pesar, enfriar y proteger de contaminación."
      ]
    ],
    "inputs": [
      "Cama 1 × 10 m, cuatro hileras a 25 cm. Aclarar a 5 cm: 800 sitios para hoja, no 800 semillas. USU señala separación cercana a 5 cm. Siembra directa a 1–1,3 cm ajustada a textura; dos laterales de 10 m.",
      "Semilla trazable, análisis de suelo y agua, compost maduro y registros."
    ],
    "routine": [
      "Sin Kc específico confirmado para esta variedad y destino. Ejemplo de déficit neto supuesto 3 mm/día y eficiencia 90 %: 33 L/día brutos.",
      "Antes de siembra: P, K y pH según análisis; crecimiento: N y Mg según diagnóstico; antes del corte: no aplicar abonos líquidos sobre hojas. Producción de semilla requiere otro espaciamiento y calendario."
    ],
    "risk": "Vigilar manchas, pudriciones, pulgones y espigado. Rotar fuera de Apiaceae, regar al suelo, escalonar siembras cada 14 días como ensayo. Agua apta para poscosecha.",
    "connections": [
      [
        "compost",
        "Compost y humus maduros analizados desde la central de fertilidad. Residuos vegetales sanos a compostaje o sustratos autorizados; separar enfermos. Rotar por familia botánica. Agua piscícola solo tras tratamiento y comprobación de aptitud. Las asociaciones se desarrollarán en guías colectivas posteriores."
      ],
      [
        "lombricultura",
        "Humus estabilizado según diagnóstico."
      ]
    ],
    "sources": [
      [
        "USU, cilantro y coriandro",
        "https://extension.usu.edu/yardandgarden/research/cilantro-coriander-in-the-garden"
      ],
      [
        "FAO, agua por etapas",
        "https://www.fao.org/4/s2022e/s2022e07.htm"
      ],
      [
        "UMN, interpretación de análisis de suelo",
        "https://es.extension.umn.edu/agriculture/specialty-crops/interpreting-soil-tests-for-fruit-and-vegetable-crops"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/hortalizas/cilantro.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "frijol",
    "name": "Fríjol de grano",
    "scientific": "Phaseolus vulgaris",
    "cat": "Leguminosas",
    "eta": "3–5 meses desde siembra, ensayo",
    "icon": "",
    "color": "orange",
    "intro": "Grano seco, variedad arbustiva piloto, suelo drenado, pH piloto 6–7; seleccionar variedad colombiana por adaptación y resistencia.",
    "yield": "35 g útiles de grano seco/sitio como supuesto = 46,2 kg. Presupuestar semilla, riego, secado, recipientes y medidor de humedad.",
    "layout": "Veinte hileras de 10 m a 0,5 m y plantas a 0,15 m (66 por hilera); 200 m de lateral si se usa goteo. Siembra directa a 3–5 cm según textura. Variedades volubles requieren otro diseño.",
    "phases": [
      [
        "Día 0",
        "Siembra",
        "Sembrar material sano y registrar lote."
      ],
      [
        "Semanas 1–2",
        "Emergencia",
        "Contar emergencia y observar pudriciones."
      ],
      [
        "Semanas 2–5",
        "Crecimiento",
        "Evaluar nodulación, vigor y arvenses."
      ],
      [
        "Semanas 4–7",
        "Floración",
        "Mantener humedad y ventilación."
      ],
      [
        "Semanas 6–12",
        "Llenado de vainas",
        "Medir llenado de vainas y evitar estrés."
      ],
      [
        "Meses 3–5",
        "Cosecha",
        "Cosechar maduro, secar, medir humedad y almacenar protegido."
      ]
    ],
    "inputs": [
      "Veinte hileras de 10 m a 0,5 m y plantas a 0,15 m (66 por hilera); 200 m de lateral si se usa goteo. Siembra directa a 3–5 cm según textura. Variedades volubles requieren otro diseño.",
      "Semilla trazable, análisis de suelo y agua, compost maduro y registros."
    ],
    "routine": [
      "FAO tabla 8, Kc de referencia inicial/desarrollo/medio/final: 0.35 / 0.7 / 1.1 / 0.3. Con ETo supuesta de 4 mm/día, Kc medio 1.1, sin lluvia y eficiencia 90 %, el módulo requiere 489 L/día brutos en este escenario.",
      "P y K según suelo; evitar exceso N que reduzca fijación. Revisar nodulación, usar inoculante específico permitido solo si procede. Floración y llenado: equilibrio K, P y demás nutrientes. N fijado no equivale a N inmediatamente disponible para otra planta."
    ],
    "risk": "Antracnosis, roya, bacteriosis y gorgojos: semilla sana, rotación fuera Fabaceae y no manipular follaje húmedo. No usar grano mohoso; fríjol crudo requiere procesamiento apropiado para consumo humano y animal.",
    "connections": [
      [
        "compost",
        "Compost y humus maduros analizados desde la central de fertilidad. Residuos vegetales sanos a compostaje o sustratos autorizados; separar enfermos. Rotar por familia botánica. Agua piscícola solo tras tratamiento y comprobación de aptitud. Las asociaciones se desarrollarán en guías colectivas posteriores."
      ],
      [
        "lombricultura",
        "Humus estabilizado según diagnóstico."
      ]
    ],
    "sources": [
      [
        "AGROSAVIA, manejo de fríjol",
        "https://vivo.agrosavia.co/display/rete1801"
      ],
      [
        "UMN, fríjoles",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-beans"
      ],
      [
        "FAO, agua por etapas",
        "https://www.fao.org/4/s2022e/s2022e07.htm"
      ],
      [
        "UMN, interpretación de análisis de suelo",
        "https://es.extension.umn.edu/agriculture/specialty-crops/interpreting-soil-tests-for-fruit-and-vegetable-crops"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/leguminosas/frijol.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "bovinos",
    "name": "Producción bovina",
    "scientific": "Bos taurus / Bos indicus",
    "cat": "Ganadería",
    "eta": "Ciclo plurianual; definir leche, cría o engorde por separado",
    "icon": "",
    "color": "orange",
    "intro": "Dimensionar potreros por disponibilidad de materia seca en época crítica; sombra, cercas, bebederos y corral seguro. No fijar carga por hectárea sin aforo.",
    "yield": "Medir producción útil; sin garantía.",
    "layout": "Dimensionar potreros por disponibilidad de materia seca en época crítica; sombra, cercas, bebederos y corral seguro. No fijar carga por hectárea sin aforo.",
    "phases": [
      [
        "Inicio",
        "Cría",
        "Seleccionar animales sanos adaptados al clima, registrar identificación y peso, acordar plan veterinario y cuarentena; verificar calostrado temprano en terneros."
      ],
      [
        "Según desarrollo",
        "Levante",
        "Verificar establecimiento y registros"
      ],
      [
        "Según desarrollo",
        "Pastoreo",
        "Medir crecimiento y calidad"
      ],
      [
        "Según desarrollo",
        "Agua y suplemento",
        "Revisar nutrición y agua"
      ],
      [
        "Según desarrollo",
        "Leche o engorde",
        "Evaluar aptitud de aprovechamiento"
      ],
      [
        "Según desarrollo",
        "Estiércol y compost",
        "Registrar producción y destino"
      ]
    ],
    "inputs": [
      "Dimensionar potreros por disponibilidad de materia seca en época crítica; sombra, cercas, bebederos y corral seguro. No fijar carga por hectárea sin aforo.",
      "Seleccionar animales sanos adaptados al clima, registrar identificación y peso, acordar plan veterinario y cuarentena; verificar calostrado temprano en terneros."
    ],
    "routine": [
      "Forraje de calidad como base; agua limpia permanente, sales minerales y suplemento formulado según peso y estado productivo. Ejemplo de cálculo: bovino de 400 kg × 2,5 % de peso vivo = 10 kg de materia seca/día como hipótesis, no prescripción. Si forraje tiene 25 % MS, equivalen a 40 kg frescos si fuera la única fuente; evaluar calidad y pérdidas.",
      "Revisar animales, agua y cercas mañana y tarde; medir oferta antes y después del pastoreo; pesar mensualmente y ajustar descansos a rebrote."
    ],
    "risk": "Plan sanitario y reproductivo con veterinario; no omitir tratamiento necesario por enfoque ecológico. Separar estiércol para compostaje validado, proteger fuentes de agua. Leche requiere higiene y cadena de frío.",
    "connections": [
      [
        "forrajes",
        "Forraje medido y formulado como base de dieta."
      ],
      [
        "compost",
        "Estiércol separado, tratado y analizado para fertilidad."
      ]
    ],
    "sources": [
      [
        "Referencia técnica",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/455"
      ]
    ],
    "doc": "guias/ganaderia/bovinos.md",
    "status": "Base técnica · ampliación pendiente"
  },
  {
    "id": "forrajes",
    "name": "Pastos y forrajes",
    "scientific": "Gramíneas y leguminosas forrajeras",
    "cat": "Ganadería",
    "eta": "Ciclos de rebrote según especie, clima y manejo",
    "icon": "",
    "color": "orange",
    "intro": "Módulo piloto 500 m²; elegir especie según suelo, clima, uso y disponibilidad de agua. Separar potreros de áreas de compost.",
    "yield": "Medir producción útil; sin garantía.",
    "layout": "Módulo piloto 500 m²; elegir especie según suelo, clima, uso y disponibilidad de agua. Separar potreros de áreas de compost.",
    "phases": [
      [
        "Inicio",
        "Preparación",
        "Analizar suelo, seleccionar semilla o material vegetativo según especie, preparar con mínima perturbación, establecer cobertura y controlar competencia."
      ],
      [
        "Según desarrollo",
        "Siembra",
        "Verificar establecimiento y registros"
      ],
      [
        "Según desarrollo",
        "Emergencia",
        "Medir crecimiento y calidad"
      ],
      [
        "Según desarrollo",
        "Desarrollo",
        "Revisar nutrición y agua"
      ],
      [
        "Según desarrollo",
        "Corte o pastoreo",
        "Evaluar aptitud de aprovechamiento"
      ],
      [
        "Según desarrollo",
        "Ensilaje",
        "Registrar producción y destino"
      ]
    ],
    "inputs": [
      "Módulo piloto 500 m²; elegir especie según suelo, clima, uso y disponibilidad de agua. Separar potreros de áreas de compost.",
      "Analizar suelo, seleccionar semilla o material vegetativo según especie, preparar con mínima perturbación, establecer cobertura y controlar competencia."
    ],
    "routine": [
      "Compost estabilizado según análisis antes de establecimiento; revisar nutrientes tras corte o pastoreo según extracción y rebrote. Incorporar leguminosas adaptadas cuando proceda.",
      "Aforar biomasa antes y después del aprovechamiento; determinar materia seca y ajustar descanso a recuperación de hojas. Reservar forraje para sequía."
    ],
    "risk": "No pastorear suelo saturado ni permitir sobrepastoreo; ensilar con compactación y sellado apropiados, descartar material mohoso o deteriorado.",
    "connections": [
      [
        "bovinos",
        "Suministrar forraje de calidad según materia seca y formulación."
      ],
      [
        "compost",
        "Enmienda madura según análisis."
      ]
    ],
    "sources": [
      [
        "Referencia técnica",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/297"
      ]
    ],
    "doc": "guias/ganaderia/forrajes.md",
    "status": "Base técnica · ampliación pendiente"
  },
  {
    "id": "fresa",
    "name": "Fresa",
    "scientific": "Fragaria × ananassa",
    "cat": "Frutales",
    "eta": "Primeras cosechas: escenario de 3–5 meses desde trasplante de planta apta; validar variedad",
    "icon": "",
    "color": "orange",
    "intro": "Guía agroecológica ampliada: Preferir piso fresco templado o frío, variedad adaptada al fotoperiodo y al clima local; no extrapolar calendarios de Minnesota al trópico. Suelo drenado, raíces superficiales; ensayo pH 5,5–6,5.",
    "yield": "Consultar módulo, supuestos y registros de rendimiento en documento técnico.",
    "layout": "Cinco camas de 1 × 10 m, pasillos de 0,5 m (superficie cultivada 50 m², más pasillos y cabeceras). Dos hileras por cama a 0,30 m entre plantas: 330 sitios aproximados. Separación transversal piloto 0,4 m. Dos líneas de goteo por cama, 100 m de lateral en total; filtro y válvula. Cobertura de paja limpia; corona al nivel del suelo.",
    "phases": [
      [
        "Antes de trasplantar",
        "Preparación del suelo",
        "Muestreo de suelo, camas elevadas si hay riesgo de encharcamiento, compost analizado y prueba de goteo."
      ],
      [
        "Día 0",
        "Trasplante",
        "Planta sana, corona al nivel del suelo, riego inmediato; contar sitios ocupados."
      ],
      [
        "Semanas 1–6, ensayo",
        "Desarrollo vegetativo",
        "Inspeccionar supervivencia, raíces y hojas nuevas; manejar estolones según sistema."
      ],
      [
        "Según cultivar",
        "Floración",
        "Proteger polinizadores, evitar mojado de flores; evaluar N, P, K, B y Ca según análisis."
      ],
      [
        "Tras cuajado",
        "Fructificación",
        "Humedad uniforme, cosechar frutos dañados por separado; revisar K y Ca sin sobrefertilizar."
      ],
      [
        "Desde mes 3–5, supuesto",
        "Cosecha y selección",
        "Recolectar fruto firme y coloreado según destino; enfriar y registrar kg útiles."
      ]
    ],
    "inputs": [
      "Cinco camas de 1 × 10 m, pasillos de 0,5 m (superficie cultivada 50 m², más pasillos y cabeceras). Dos hileras por cama a 0,30 m entre plantas: 330 sitios aproximados. Separación transversal piloto 0,4 m. Dos líneas de goteo por cama, 100 m de lateral en total; filtro y válvula. Cobertura de paja limpia; corona al nivel del suelo.",
      "Material de propagación sano, análisis de suelo y agua, compost maduro analizado, herramientas y registros."
    ],
    "routine": [
      "UMN indica como referencia de su entorno aproximadamente 25 mm/semana al establecimiento y 25–50 mm/semana en producción; NO adoptar como dotación colombiana fija. Revisar humedad superficial y radicular mañana y tarde, aplicar goteo temprano, dividir pulsos en suelo ligero y descontar lluvia. Ejemplo de cálculo: 50 m² × 25 mm = 1.250 L netos/semana antes de lluvia y eficiencia.",
      "Establecimiento: evaluar P, N y pH antes de plantar; no colocar compost concentrado contra raíces. Vegetativo: ajustar N a vigor y análisis de tejido. Floración y fruto: mantener K y Ca suficientes y humedad uniforme; B solo ante diagnóstico por riesgo de toxicidad. No usar extractos ácidos ni estiércol fresco sobre frutos. La fresa no requiere una dosis universal de gallinaza: ajustar por N disponible, P acumulado, sales y análisis de lote."
    ],
    "risk": "Botrytis y otras pudriciones: ventilación, goteo, cobertura limpia, retirar frutos enfermos y no almacenar húmedos. Ácaros y trips: monitoreo de envés y flores; identificar antes de control biológico. Renovar material sano; rotar camas con gramíneas o especies no hospedantes según diagnóstico. Evitar aplicar preparados caseros sin evaluación. Cosechar en recipientes limpios, enfriar pronto y mantener cadena de frío.",
    "connections": [
      [
        "compost",
        "Compost y humus maduros desde central de fertilidad; paja sana de cereales como cobertura. Cultivar bandas florales con especies locales no invasoras sin afirmar repulsión universal. Retirar fruta enferma del circuito animal. Usar agua de calidad verificada; no riego sobre fruto con efluentes piscícolas sin validación."
      ],
      [
        "lombricultura",
        "Humus estabilizado y analizado según necesidad."
      ]
    ],
    "sources": [
      [
        "AGROSAVIA, guía del manejo de fresa",
        "https://redcol.minciencias.gov.co/Record/Agrosavia2_72b270502b23fecf0d02c604e489837f"
      ],
      [
        "UMN, cultivo de fresa",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-strawberries-in-the-home-garden"
      ],
      [
        "UMN, riego de fresa",
        "https://extension.umn.edu/agriculture/specialty-crops/commercial-fruit-production/strawberry-farming/irrigating-strawberries"
      ],
      [
        "FAO, evapotranspiración del cultivo",
        "https://www.fao.org/4/X0490E/x0490e0a.htm"
      ],
      [
        "Utah State University, fuentes orgánicas de nutrientes",
        "https://extension.usu.edu/vegetableguide/management/organic-nutrient-sources"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/frutales/fresa.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "mora",
    "name": "Mora de Castilla",
    "scientific": "Rubus glaucus",
    "cat": "Frutales",
    "eta": "Primera cosecha: escenario de 7–12 meses; producción escalonada después de establecimiento",
    "icon": "",
    "color": "orange",
    "intro": "Guía agroecológica ampliada: Mora de Castilla (Rubus glaucus), preferir laderas frescas andinas; manual técnico señala conveniencia por encima de 1.500 msnm. Validar humedad, lluvia, vientos, variedad con o sin espinas. Suelo profundo, aireado, sin saturación; pH piloto 5,5–6,5 a confirmar.",
    "yield": "Consultar módulo, supuestos y registros de rendimiento en documento técnico.",
    "layout": "Módulo de 20 plantas, ensayo a 2 × 2,5 m = 100 m² netos más accesos. Cuatro hileras de cinco plantas, espaldera anclada con postes y alambres resistentes, dimensionados por carga y viento. Goteo por hilera, franjas de cobertura y camino de cosecha; trazar a contorno si es apropiado al terreno.",
    "phases": [
      [
        "Antes de plantar",
        "Preparación del terreno",
        "Análisis de suelo, drenaje, trazado, instalación de espaldera."
      ],
      [
        "Día 0",
        "Trasplante",
        "Planta sana trazable, sin enterrar cuello, riego y registro."
      ],
      [
        "Meses 1–5, ensayo",
        "Tutorado y crecimiento",
        "Conducir tallos vigorosos y retirar ramas enfermas; medir longitud y número de tallos."
      ],
      [
        "Según madurez de ramas",
        "Floración",
        "Conservar ramas productivas, protección de polinizadores, revisar nutrición y humedad."
      ],
      [
        "Tras cuajado",
        "Fruto en desarrollo",
        "Registrar racimos y frutos; evitar exceso de follaje y humedad."
      ],
      [
        "Meses 7–12, supuesto",
        "Cosecha",
        "Recolectar por color y firmeza; podar ramas agotadas y enfriar frutos."
      ]
    ],
    "inputs": [
      "Módulo de 20 plantas, ensayo a 2 × 2,5 m = 100 m² netos más accesos. Cuatro hileras de cinco plantas, espaldera anclada con postes y alambres resistentes, dimensionados por carga y viento. Goteo por hilera, franjas de cobertura y camino de cosecha; trazar a contorno si es apropiado al terreno.",
      "Material de propagación sano, análisis de suelo y agua, compost maduro analizado, herramientas y registros."
    ],
    "routine": [
      "Controlar humedad bajo cobertura y en zona radicular, revisar cada mañana y después de lluvia; riego por goteo sin mojado de flores. Ejemplo supuesto: déficit neto 3 mm/día × 100 m² = 300 L/día; a 90 % de eficiencia, 333 L brutos. Ajustar a suelo, lluvia y ET local; suspender si saturado.",
      "AGROSAVIA estudia curvas de absorción de N, P, K y Ca por etapas. Traducir la demanda a aportes orgánicos disponibles, no copiar dosis de fertilizantes minerales. Vegetativo: N equilibrado para ramas, P para raíces según suelo. Reproductivo: revisar K y Ca y equilibrio de N. Tras poda y cosecha: reponer extracción calculada. Muestreo foliar por etapa con protocolo del laboratorio; evitar exceso de gallinaza por sales y fósforo."
    ],
    "risk": "Antracnosis, moho gris, mildeos, ácaros y otros artrópodos: inspección dos veces por semana y registro por planta, poda con herramientas higienizadas y ventilación; retirar material enfermo y diagnosticar. Consultar guía AGROSAVIA/ICA antes de elegir control biológico registrado compatible. No aplicar mezclas de vinagre o ají sin evidencia. Cosechar seco cuando sea posible, recipientes poco profundos y enfriamiento rápido.",
    "connections": [
      [
        "compost",
        "Compost maduro y humus analizados; cobertura vegetal sin competir con corona. Franjas biodiversas y polinizadores; rotar parcela después del ciclo plurianual con no hospedantes, no mover plantas cada trimestre. Podas sanas triturables para compost; enfermas segregadas."
      ],
      [
        "lombricultura",
        "Humus estabilizado y analizado según necesidad."
      ]
    ],
    "sources": [
      [
        "AGROSAVIA, manual de nutrición de mora",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/27"
      ],
      [
        "AGROSAVIA, tecnología para el cultivo de mora",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/46"
      ],
      [
        "AGROSAVIA/ICA, enfermedades y artrópodos plaga",
        "https://doi.org/10.21930/agrosavia.manual.7403251"
      ],
      [
        "AGROSAVIA, manual técnico de mora",
        "https://av.agrosavia.co/display/rete11115"
      ],
      [
        "FAO, evapotranspiración del cultivo",
        "https://www.fao.org/4/X0490E/x0490e0a.htm"
      ],
      [
        "Utah State University, fuentes orgánicas de nutrientes",
        "https://extension.usu.edu/vegetableguide/management/organic-nutrient-sources"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/frutales/mora.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "lulo",
    "name": "Lulo",
    "scientific": "Solanum quitoense",
    "cat": "Frutales",
    "eta": "Primera cosecha de planificación: 8–12 meses desde establecimiento en campo; comprobar variedad",
    "icon": "",
    "color": "orange",
    "intro": "Guía agroecológica ampliada: Una revisión colombiana describe cultivo frecuente a 1.900–2.200 msnm y 15–24 °C; suelo pH 5,5–6,5 y profundidad efectiva de 50–75 cm. No confundir rangos reportados con límites absolutos. Proteger de viento y evitar encharcamiento; evaluar variedad y sombra local.",
    "yield": "Consultar módulo, supuestos y registros de rendimiento en documento técnico.",
    "layout": "Módulo piloto de 12 plantas a 3 × 3 m, 108 m² netos más corredores; trazado ajustable a pendiente. Tres hileras de cuatro, goteo, tutores según carga, cobertura sin tocar tallo y espacio de poda.",
    "phases": [
      [
        "Semillero",
        "Semillero",
        "Semilla trazable, bandeja limpia, sustrato aireado y agua apta."
      ],
      [
        "Hasta planta robusta",
        "Plántula",
        "Control de humedad, endurecimiento gradual y selección sanitaria."
      ],
      [
        "Día 0 en campo",
        "Trasplante",
        "Plantar al nivel del cepellón, regar y tutorar."
      ],
      [
        "Según vigor",
        "Floración",
        "Evaluar polinización, nutrición y condición sanitaria."
      ],
      [
        "Después del cuajado",
        "Fruto verde",
        "Mantener humedad estable, vigilar perforadores y manchas; medir diámetro."
      ],
      [
        "Mes 8–12, ensayo",
        "Cosecha",
        "Recolectar según color y destino, proteger de golpes."
      ]
    ],
    "inputs": [
      "Módulo piloto de 12 plantas a 3 × 3 m, 108 m² netos más corredores; trazado ajustable a pendiente. Tres hileras de cuatro, goteo, tutores según carga, cobertura sin tocar tallo y espacio de poda.",
      "Material de propagación sano, análisis de suelo y agua, compost maduro analizado, herramientas y registros."
    ],
    "routine": [
      "Inspección diaria en establecimiento y llenado; goteo en raíz y cobertura, evitar fluctuaciones y saturación. Ejemplo de déficit 2,5 mm × 108 m² = 270 L netos/día; a eficiencia supuesta 90 % son 300 L brutos. Usar lluvia efectiva y balance de humedad, no una dosis fija.",
      "Análisis inicial de suelo, P y K disponibles, pH, materia orgánica y salinidad. Vegetativo: N y Mg para crecimiento, P según deficiencia; floración y cuajado: revisar P, B y Ca mediante diagnóstico; llenado: K, Ca y agua. No convertir automáticamente demanda de N en gallinaza sin analizar P y sales. Dividir aportes orgánicos disponibles conforme fenología y capacidad de mineralización."
    ],
    "risk": "Marchitez vascular, nematodos, antracnosis y perforadores: usar material sano, evitar suelo con historial de solanáceas enfermas, drenar, vigilar semanalmente y diagnosticar antes de intervención. Si hay marchitez sospechosa aislar planta, no mover suelo ni incorporar residuos enfermos a compost corriente. Control biológico compatible y registrado cuando corresponda.",
    "connections": [
      [
        "compost",
        "Rotar con gramíneas o leguminosas no hospedantes; no seguir tomate, papa, pimentón o lulo enfermos. Compost y humus estabilizados; cobertura de residuos vegetales sanos. Mantener franjas florales sin competencia y agua apta."
      ],
      [
        "lombricultura",
        "Humus estabilizado y analizado según necesidad."
      ]
    ],
    "sources": [
      [
        "UNAD, revisión de fisiología y cultivo del lulo",
        "https://hemeroteca.unad.edu.co/index.php/riaa/es/article/view/4641"
      ],
      [
        "Revisión, texto completo",
        "https://portal.amelica.org/ameli/journal/130/1302674009/html/"
      ],
      [
        "AGROSAVIA, protocolo con énfasis en producción ecológica",
        "https://www.bibliotecadigitaldebogota.gov.co/resources/3717987/"
      ],
      [
        "FAO/AGROSAVIA, manejo sostenible para el Valle del Cauca",
        "https://www.fao.org/family-farming/detail/es/c/1732525/"
      ],
      [
        "FAO, evapotranspiración del cultivo",
        "https://www.fao.org/4/X0490E/x0490e0a.htm"
      ],
      [
        "Utah State University, fuentes orgánicas de nutrientes",
        "https://extension.usu.edu/vegetableguide/management/organic-nutrient-sources"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/frutales/lulo.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "papa",
    "name": "Papa",
    "scientific": "Solanum tuberosum",
    "cat": "Raíces y tubérculos",
    "eta": "Ciclo piloto de 4–6 meses desde siembra, según cultivar y altitud",
    "icon": "",
    "color": "orange",
    "intro": "Guía agroecológica ampliada: Piso frío andino y cultivar adaptado. Suelo suelto y bien drenado; UMN reporta pH 6–6,5 como ideal y tolerancia a pH 5. Ajustar a suelo colombiano, presión de sarna y cultivar; no encalar por rutina.",
    "yield": "Consultar módulo, supuestos y registros de rendimiento en documento técnico.",
    "layout": "Módulo neto 100 m², surcos a 1 m, 0,30 m entre plantas (unos 330 sitios); profundidad de siembra piloto 8–10 cm según textura. Reservar pasillos, drenaje y material para aporque; semilla certificada o autorizada y sana. No usar papa de cocina con historial desconocido.",
    "phases": [
      [
        "Antes de siembra",
        "Preparación del suelo",
        "Análisis, descompactar sin destruir estructura, drenaje y trazado."
      ],
      [
        "Día 0",
        "Siembra de tubérculos",
        "Tubérculo semilla sano, separar lotes, cubrir y registrar."
      ],
      [
        "Semanas 2–4, ensayo",
        "Emergencia",
        "Contar brotes y reponer solo si conviene al calendario."
      ],
      [
        "Semanas 4–8, ensayo",
        "Desarrollo vegetativo",
        "Aporcar antes de exponer tubérculos, vigilar tizón y malezas."
      ],
      [
        "Según cultivar",
        "Tuberización",
        "Mantener humedad uniforme, revisar K y N sin estimular follaje excesivo."
      ],
      [
        "Meses 4–6, supuesto",
        "Cosecha",
        "Evaluar madurez, piel firme, levantar sin golpes; clasificar y almacenar oscuro."
      ]
    ],
    "inputs": [
      "Módulo neto 100 m², surcos a 1 m, 0,30 m entre plantas (unos 330 sitios); profundidad de siembra piloto 8–10 cm según textura. Reservar pasillos, drenaje y material para aporque; semilla certificada o autorizada y sana. No usar papa de cocina con historial desconocido.",
      "Material de propagación sano, análisis de suelo y agua, compost maduro analizado, herramientas y registros."
    ],
    "routine": [
      "Verificar humedad al menos diariamente durante tuberización; evitar déficit y exceso. Ejemplo de demanda neta 4 mm/día × 100 m² = 400 L; a 80 % de eficiencia supuesta = 500 L brutos. Ajustar por lluvia, suelo y etapa; reducir riego al acercarse madurez según suelo y cultivar.",
      "Antes de siembra: evaluar N, P, K, Mg y materia orgánica; compost maduro incorporado sin contacto concentrado con semilla. Vegetativo temprano: N disponible y P según análisis. Inicio y llenado de tubérculos: K y agua estables; evitar N tardío excesivo. No adoptar dosis minerales del manual convencional; calcular aporte orgánico disponible y límite por P. La papa extrae nutrientes y necesita reposición específica."
    ],
    "risk": "Tizón tardío, polilla guatemalteca, nematodos y enfermedades de semilla: material sano, rotación con no hospedantes durante varios ciclos según diagnóstico, retirar plantas voluntarias, aporque y vigilancia frecuente en tiempo húmedo. No confiar en preparados caseros contra tizón. Tubérculos verdes o muy brotados no destinados a consumo ni alimento animal sin evaluación por glicoalcaloides. Almacenar oscuro, ventilado y separado de semilla.",
    "connections": [
      [
        "compost",
        "Rotar con maíz o abonos verdes no hospedantes; nunca asumir que tomate o lulo son rotaciones válidas. Compost maduro analizado, cobertura sana y agua apta. No incorporar follaje enfermo al circuito de abonos sin tratamiento validado."
      ],
      [
        "lombricultura",
        "Humus estabilizado y analizado según necesidad."
      ]
    ],
    "sources": [
      [
        "AGROSAVIA, manual de papa para productores",
        "https://www.bibliotecadigitaldebogota.gov.co/resources/3719453/"
      ],
      [
        "AGROSAVIA, gestión del riesgo agroclimático",
        "https://editorial.agrosavia.co/index.php/publicaciones/catalog/book/400"
      ],
      [
        "UMN, cultivo de papa",
        "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-potatoes"
      ],
      [
        "FAO, evapotranspiración del cultivo",
        "https://www.fao.org/4/X0490E/x0490e0a.htm"
      ],
      [
        "Utah State University, fuentes orgánicas de nutrientes",
        "https://extension.usu.edu/vegetableguide/management/organic-nutrient-sources"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/raices/papa.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "batata",
    "name": "Batata",
    "scientific": "Ipomoea batatas",
    "cat": "Raíces y tubérculos",
    "eta": "Ciclo piloto 3–5 meses desde plantación, confirmar madurez por cultivar",
    "icon": "",
    "color": "orange",
    "intro": "Guía agroecológica ampliada: Clima cálido, suelo suelto, profundo y drenado; seleccionar cultivar y evitar anegamiento. La recomendación AGROSAVIA-AURORA fue desarrollada en Caribe colombiano, por lo que debe ensayarse antes de extrapolar al Valle.",
    "yield": "Consultar módulo, supuestos y registros de rendimiento en documento técnico.",
    "layout": "Módulo 100 m², 1 m entre surcos y 0,30 m entre esquejes: aproximadamente 330 plantas, más pasillos. AGROSAVIA reporta 33.000 plantas/ha para Aurora en Caribe. Preparar caballones cuando lo exija drenaje; controlar escorrentía y erosión.",
    "phases": [
      [
        "Antes de plantar",
        "Preparación del suelo",
        "Muestrear, preparar caballones y drenaje, aplicar enmienda analizada si procede."
      ],
      [
        "Día 0",
        "Siembra de esquejes",
        "Material sano; enterrar varios nudos dejando follaje expuesto, regar."
      ],
      [
        "Semanas 1–3, ensayo",
        "Cobertura inicial",
        "Revisar enraizamiento y faltantes; retirar arvenses manualmente."
      ],
      [
        "Semanas 3–7, ensayo",
        "Desarrollo de guías",
        "Controlar competencia y mantener cobertura, no dañar raíces."
      ],
      [
        "Desde semanas 6–7, ensayo",
        "Engrosamiento de raíces",
        "Evitar exceso de N; mantener humedad uniforme y evaluar raíces de muestra."
      ],
      [
        "Meses 3–5, supuesto",
        "Cosecha",
        "Confirmar tamaño y calidad; levantar raíces sin heridas y acondicionar."
      ]
    ],
    "inputs": [
      "Módulo 100 m², 1 m entre surcos y 0,30 m entre esquejes: aproximadamente 330 plantas, más pasillos. AGROSAVIA reporta 33.000 plantas/ha para Aurora en Caribe. Preparar caballones cuando lo exija drenaje; controlar escorrentía y erosión.",
      "Material de propagación sano, análisis de suelo y agua, compost maduro analizado, herramientas y registros."
    ],
    "routine": [
      "Control diario al establecer, luego ajustar según humedad a profundidad de raíces. Ejemplo supuesto: déficit 3 mm/día × 100 m² = 300 L netos; a 90 % = 333 L brutos. Evitar encharcamiento y estrés prolongado en llenado; ajustar antes de cosechar.",
      "Antes de plantar evaluar P, K, pH y materia orgánica. Enraizamiento: P disponible según diagnóstico; cobertura: N moderado; engrosamiento: K y humedad, evitar exceso de N que favorezca guías a costa de raíces. Calcular abonos maduros según N disponible y P y K; no usar estiércol fresco en caballones."
    ],
    "risk": "Picudos, pudriciones y virus: esquejes sanos, rotación con no hospedantes, cubrir grietas del suelo, retirar residuos infestados y no trasladar esquejes enfermos; diagnosticar antes de elegir control biológico. Curado y almacenamiento según protocolo varietal, separar raíces cortadas o podridas.",
    "connections": [
      [
        "compost",
        "Rotar con gramíneas y leguminosas no hospedantes. Guías sanas y descartes aptos podrían evaluarse como ingredientes animales previa formulación y control; no sustituir dieta completa. Compost y cobertura desde central de fertilidad."
      ],
      [
        "lombricultura",
        "Humus estabilizado y analizado según necesidad."
      ]
    ],
    "sources": [
      [
        "AGROSAVIA, densidad Aurora",
        "https://www.agrosavia.co/productos-y-servicios/oferta-tecnol%C3%B3gica/l%C3%ADnea-agr%C3%ADcola/ra%C3%ADces-y-tub%C3%A9rculos/recomendaciones-protocolos-y-metodolog%C3%ADas/401-recomendaci%C3%B3n-de-densidad-de-siembra-para-la-variedad-batata-agrosavia-aurora"
      ],
      [
        "AGROSAVIA, época de siembra Aurora",
        "https://www.agrosavia.co/productos-y-servicios/oferta-tecnol%C3%B3gica/l%C3%ADnea-agr%C3%ADcola/ra%C3%ADces-y-tub%C3%A9rculos/recomendaciones-protocolos-y-metodolog%C3%ADas/411-recomendaci%C3%B3n-para-%C3%A9pocas-de-siembra-de-la-variedad-de-batata-agrosavia-aurora"
      ],
      [
        "FAO, evapotranspiración del cultivo",
        "https://www.fao.org/4/X0490E/x0490e0a.htm"
      ],
      [
        "Utah State University, fuentes orgánicas de nutrientes",
        "https://extension.usu.edu/vegetableguide/management/organic-nutrient-sources"
      ],
      [
        "ICA, agricultura ecológica",
        "https://www.ica.gov.co/areas/agricola/inocuidad/programas/agricultura-ecologica-1"
      ]
    ],
    "doc": "guias/raices/batata.md",
    "status": "Ampliada · prefactibilidad"
  },
  {
    "id": "trucha",
    "name": "Trucha arcoíris",
    "scientific": "Oncorhynchus mykiss",
    "cat": "Piscicultura",
    "eta": "Ciclo según temperatura y talla inicial",
    "icon": "",
    "color": "blue",
    "intro": "Producción en aguas frías, circuito independiente, caudal permanente y calidad verificada.",
    "yield": "Dimensionar por biomasa, caudal, oxígeno y supervivencia.",
    "layout": "Canales de flujo continuo o tanques según capacidad hidráulica y demanda de oxígeno.",
    "phases": [
      [
        "Unidad especializada",
        "Reproductores y huevos",
        "Adquirir alevines trazables al iniciar."
      ],
      [
        "Según temperatura",
        "Incubación",
        "Bandejas Heath o canales; flujo uniforme."
      ],
      [
        "Alimentación exógena",
        "Alevinaje",
        "Microdieta completa por etapa."
      ],
      [
        "Según talla",
        "Levante",
        "Clasificar por tamaño y evaluar capacidad receptora."
      ],
      [
        "Según biomasa",
        "Engorde",
        "Medir temperatura, oxígeno y caudal."
      ],
      [
        "Peso objetivo",
        "Cosecha",
        "Manejo humanitario y cadena de frío."
      ]
    ],
    "inputs": [
      "Agua fría apta, autorizada y de caudal comprobado",
      "Canales, rejillas, drenajes, oxímetro, termómetro y caudalímetro",
      "Alimento completo por etapa y contingencia"
    ],
    "routine": [
      "Medir temperatura, oxígeno de entrada y salida y caudal; observar mortalidad mañana y tarde.",
      "Ajustar ración según biomasa, temperatura y ficha del alimento."
    ],
    "risk": "No introducir estiércol, compost o efluentes pecuarios. Evaluar permisos y prevenir escapes.",
    "connections": [
      [
        "compost",
        "Sólidos piscícolas tratados y analizados para uso agrícola, no retorno a peces."
      ]
    ],
    "sources": [
      [
        "FAO, ficha de especie",
        "https://www.fao.org/fishery/docs/DOCUMENT/aquaculture/CulturedSpecies/file/es/es_rainbowtrout.htm"
      ],
      [
        "INCODER, guía práctica de piscicultura",
        "https://www.aunap.gov.co/documentos/OGCI/Guia-Practica-de-Piscicultura-en-Colombia.pdf"
      ]
    ],
    "doc": "guias/piscicultura/trucha.md",
    "status": "Base técnica · ampliación pendiente"
  },
  {
    "id": "cerdos",
    "name": "Cerdos de levante y engorde",
    "scientific": "Sus scrofa domesticus",
    "cat": "Ganadería",
    "eta": "Compra de lechones destetados; ciclo según peso y ganancia",
    "icon": "🐖",
    "color": "green",
    "status": "Ficha de prefactibilidad · atlas disponible; validación técnica pendiente",
    "intro": "Módulo porcino de pequeña escala con alimento completo por fase, agua apta permanente, bienestar y recuperación separada de porcinaza.",
    "yield": "Ejemplo de presupuesto: 10 cerdos con 2 kg/día de alimento cada uno durante 30 días consumen 600 kg; no es una ración universal.",
    "layout": "Ensayo conceptual: 10 animales en dos grupos de cinco; dos corrales de 3 × 3 m, pasillo de servicio de 1,5 m, alojamiento de aislamiento independiente, drenajes separados y área de tratamiento. No es un plano definitivo ni mínimo normativo.",
    "phases": [
      [
        "Antes de comprar",
        "Construcción y alistamiento",
        "Verificar registro, bioseguridad, bienestar, agua, alimento y tratamiento de residuos."
      ],
      [
        "Ingreso",
        "Recepción de lechones",
        "Comprar animales destetados trazables; protocolo veterinario de aislamiento y adaptación."
      ],
      [
        "Según peso real",
        "Prelevante",
        "Alimento completo de fase y agua apta; controlar peso, heces y consumo."
      ],
      [
        "Según peso y dieta",
        "Levante",
        "Pesar muestras semanalmente, ajustar dieta y espacio según tamaño y clima."
      ],
      [
        "Hasta peso de mercado",
        "Engorde",
        "Registrar ganancia, conversión, agua, bienestar y consumo."
      ],
      [
        "Salida y vacío sanitario",
        "Comercialización y limpieza",
        "Movilización y sacrificio por canales autorizados; limpiar, tratar residuos y revisar resultados."
      ]
    ],
    "inputs": [
      "Material de construcción lavable, piso antideslizante, zona de descanso seca, sombra, ventilación, bebederos, comederos, báscula y depósito de alimento protegido.",
      "Alimento completo por fase con ingredientes trazables, agua apta, asistencia veterinaria, medicamentos cuando sean necesarios.",
      "Separación de aguas limpias, sólidos y líquidos pecuarios, almacenamiento impermeable y sistema de tratamiento dimensionado."
    ],
    "routine": [
      "Revisar agua y consumo, respiración, locomoción, lesiones, heces y temperatura ambiental al menos mañana y tarde.",
      "Pesar muestras y registrar consumo semanal; ajustar según alimento, genética, temperatura, estado sanitario y fase."
    ],
    "risk": "No suministrar excretas, aguas residuales, sobras de alimentación humana ni material contaminado. No descargar porcinaza en estanques o cuerpos de agua. Atención veterinaria oportuna y cumplimiento ICA.",
    "connections": [
      [
        "compost",
        "Sólidos tratados con carbono seco y verificación de madurez e inocuidad; líquidos separados, sin descarga directa a peces."
      ],
      [
        "maiz",
        "Ingrediente energético únicamente dentro de dieta completa formulada y con control de humedad y micotoxinas."
      ],
      [
        "forrajes",
        "No sustituir dieta de monogástricos por pasto; evaluar ingredientes aptos con nutricionista."
      ]
    ],
    "sources": [
      [
        "ICA: buenas prácticas ganaderas y autorización sanitaria",
        "https://www.ica.gov.co/areas/pecuaria/servicios/inocuidad-en-las-cadenas-agroalimentarias.aspx"
      ],
      [
        "FAO: alojamiento porcino de pequeña escala",
        "https://www.fao.org/4/s1250e/S1250E14.htm"
      ],
      [
        "Ontario: alimentación y agua de cerdos por fase",
        "https://www.ontario.ca/page/providing-feed-and-water-to-pigs"
      ],
      [
        "AHDB: alimentación de cerdos en crecimiento y engorde",
        "https://ahdb.org.uk/knowledge-library/feeding-growing-and-finishing-pigs"
      ],
      [
        "WOAH: bienestar en sistemas porcinos",
        "https://www.woah.org/fileadmin/Home/eng/Health_standards/tahc/2024/en_chapitre_aw_pigs.htm"
      ],
      [
        "UMN: formulación específica de dietas porcinas",
        "https://extension.umn.edu/agriculture/animals-and-livestock/swine/formulating-farm-specific-swine-diets"
      ]
    ],
    "doc": "guias/ganaderia/cerdos.md",
    "image": "assets/atlas/cerdos/vista.webp"
  },
  {
    "id": "bovinos-leche",
    "name": "Bovinos de leche",
    "scientific": "Bos taurus / Bos indicus y cruces",
    "cat": "Ganadería",
    "eta": "Según genética, peso y finalidad productiva",
    "icon": "🐄",
    "color": "green",
    "intro": "Holstein, Jersey y cruces adaptados al clima; seleccionar por resultados locales y tolerancia al calor. Solo las hembras lactantes producen leche. Ordeño higiénico, control de mastitis y enfriamiento; respetar retiros de medicamentos.",
    "status": "Esqueleto técnico · atlas disponible; curvas y dimensionamiento pendientes",
    "layout": "Establo ventilado, corral de terneros, paridera, ordeño separado de estiércol, sombra, agua, cercas y potreros.",
    "phases": [
      [
        "Nacimiento",
        "Ternera recién nacida",
        "Registrar peso y calostrado"
      ],
      [
        "Hasta destete",
        "Crianza",
        "Medir crecimiento y salud"
      ],
      [
        "Hasta aptitud reproductiva",
        "Novilla de levante",
        "Comparar peso con curva de raza"
      ],
      [
        "Antes del parto",
        "Gestación y preparto",
        "Preparar paridera y dieta de transición"
      ],
      [
        "Tras el parto",
        "Vaca en lactancia",
        "Registrar litros, ubre y calidad de leche"
      ],
      [
        "Antes del próximo parto",
        "Vaca seca",
        "Ajustar dieta y condición corporal"
      ]
    ],
    "inputs": [
      "Establo ventilado, corral de terneros, paridera, ordeño separado de estiércol, sombra, agua, cercas y potreros.",
      "Agua apta, forraje analizado, dieta formulada y asistencia veterinaria."
    ],
    "routine": [
      "Registrar peso, consumo, agua, condición corporal y salud; observar mañana y tarde."
    ],
    "risk": "Verificar capacidad forrajera, bioseguridad, bienestar, seguridad y permisos antes de instalar.",
    "yield": "Pendiente curva cuantitativa por genética y condiciones del predio.",
    "connections": [
      [
        "forrajes",
        "Dimensionar materia seca disponible."
      ],
      [
        "compost",
        "Tratar estiércol, separar líquidos; no descargar a peces."
      ]
    ],
    "sources": [
      [
        "ICA: bienestar e inocuidad",
        "https://www.ica.gov.co/areas/pecuaria/servicios/inocuidad-en-las-cadenas-agroalimentarias"
      ],
      [
        "FAO: lechería a pequeña escala",
        "https://www.fao.org/4/t1265e/t1265e.htm"
      ],
      [
        "FAO: nutrición bovina",
        "https://www.fao.org/4/t1265e/t1275e01.htm"
      ],
      [
        "FAO: alojamiento",
        "https://www.fao.org/4/t1265e/t1270e04.htm"
      ],
      [
        "FAO: reproducción",
        "https://www.fao.org/4/t1265e/t1280e01.htm"
      ]
    ],
    "doc": "guias/ganaderia/bovinos-leche.md"
  },
  {
    "id": "bovinos-carne",
    "name": "Bovinos de carne",
    "scientific": "Bos taurus / Bos indicus y cruces",
    "cat": "Ganadería",
    "eta": "Según genética, peso y finalidad productiva",
    "icon": "🐄",
    "color": "green",
    "intro": "Brahman, otros cebúes y cruces adaptados son opciones según predio. Diferenciar peso vivo de canal. Ejemplo matemático: pasar de 200 a 350 kg a ganancia observada de 0,5 kg/día tomaría 300 días, no una predicción.",
    "status": "Esqueleto técnico · atlas disponible; curvas y dimensionamiento pendientes",
    "layout": "Potreros, sombra, agua, manga, aislamiento y almacenamiento de forraje; separar caminos residenciales.",
    "phases": [
      [
        "Nacimiento",
        "Ternero",
        "Registrar peso, calostrado y salud"
      ],
      [
        "Hasta destete",
        "Cría al pie de la madre",
        "Medir crecimiento"
      ],
      [
        "Según desarrollo",
        "Destete",
        "Preparar transición y pesar"
      ],
      [
        "Según ganancia",
        "Levante",
        "Ajustar dieta y carga de pastoreo"
      ],
      [
        "Hasta peso objetivo",
        "Ceba",
        "Medir ganancia y bienestar"
      ],
      [
        "Mercado definido",
        "Salida comercial",
        "Verificar transporte y movilización autorizada"
      ]
    ],
    "inputs": [
      "Potreros, sombra, agua, manga, aislamiento y almacenamiento de forraje; separar caminos residenciales.",
      "Agua apta, forraje analizado, dieta formulada y asistencia veterinaria."
    ],
    "routine": [
      "Registrar peso, consumo, agua, condición corporal y salud; observar mañana y tarde."
    ],
    "risk": "Verificar capacidad forrajera, bioseguridad, bienestar, seguridad y permisos antes de instalar.",
    "yield": "Pendiente curva cuantitativa por genética y condiciones del predio.",
    "connections": [
      [
        "forrajes",
        "Dimensionar materia seca disponible."
      ],
      [
        "compost",
        "Tratar estiércol, separar líquidos; no descargar a peces."
      ]
    ],
    "sources": [
      [
        "ICA: bienestar e inocuidad",
        "https://www.ica.gov.co/areas/pecuaria/servicios/inocuidad-en-las-cadenas-agroalimentarias"
      ],
      [
        "FAO: lechería a pequeña escala",
        "https://www.fao.org/4/t1265e/t1265e.htm"
      ],
      [
        "FAO: nutrición bovina",
        "https://www.fao.org/4/t1265e/t1275e01.htm"
      ],
      [
        "FAO: alojamiento",
        "https://www.fao.org/4/t1265e/t1270e04.htm"
      ],
      [
        "FAO: reproducción",
        "https://www.fao.org/4/t1265e/t1280e01.htm"
      ]
    ],
    "doc": "guias/ganaderia/bovinos-carne.md"
  },
  {
    "id": "toro-reproductor",
    "name": "Toro reproductor y reproducción bovina",
    "scientific": "Bos taurus / Bos indicus y cruces",
    "cat": "Ganadería",
    "eta": "Según genética, peso y finalidad productiva",
    "icon": "🐄",
    "color": "green",
    "intro": "El toro puede aportar genética y reproducción, no leche. En una ecoaldea pequeña comparar inseminación artificial y servicio externo antes de mantener un macho adulto. No se justifica mantenerlo solo para estiércol o tracción. Evitar acceso comunitario y consanguinidad.",
    "status": "Esqueleto técnico · atlas disponible; curvas y dimensionamiento pendientes",
    "layout": "Si se justifica un toro residente, recinto exclusivo, cercas, portones y manga diseñados por profesional, manejo protegido, agua y sombra.",
    "phases": [
      [
        "Antes de adquirir",
        "Selección genética",
        "Definir objetivos y parentesco"
      ],
      [
        "Ingreso",
        "Adaptación",
        "Revisar origen y bioseguridad"
      ],
      [
        "Antes del servicio",
        "Evaluación reproductiva",
        "Examen veterinario de aptitud"
      ],
      [
        "Periodo planificado",
        "Servicio reproductivo",
        "Manejo exclusivo por personal entrenado"
      ],
      [
        "Después del servicio",
        "Seguimiento",
        "Diagnóstico de gestación y registros"
      ],
      [
        "Anual",
        "Evaluación anual",
        "Comparar costos, seguridad y alternativas"
      ]
    ],
    "inputs": [
      "Si se justifica un toro residente, recinto exclusivo, cercas, portones y manga diseñados por profesional, manejo protegido, agua y sombra.",
      "Agua apta, forraje analizado, dieta formulada y asistencia veterinaria."
    ],
    "routine": [
      "Registrar peso, consumo, agua, condición corporal y salud; observar mañana y tarde."
    ],
    "risk": "Verificar capacidad forrajera, bioseguridad, bienestar, seguridad y permisos antes de instalar.",
    "yield": "Pendiente curva cuantitativa por genética y condiciones del predio.",
    "connections": [
      [
        "forrajes",
        "Dimensionar materia seca disponible."
      ],
      [
        "compost",
        "Tratar estiércol, separar líquidos; no descargar a peces."
      ]
    ],
    "sources": [
      [
        "ICA: bienestar e inocuidad",
        "https://www.ica.gov.co/areas/pecuaria/servicios/inocuidad-en-las-cadenas-agroalimentarias"
      ],
      [
        "FAO: lechería a pequeña escala",
        "https://www.fao.org/4/t1265e/t1265e.htm"
      ],
      [
        "FAO: nutrición bovina",
        "https://www.fao.org/4/t1265e/t1275e01.htm"
      ],
      [
        "FAO: alojamiento",
        "https://www.fao.org/4/t1265e/t1270e04.htm"
      ],
      [
        "FAO: reproducción",
        "https://www.fao.org/4/t1265e/t1280e01.htm"
      ]
    ],
    "doc": "guias/ganaderia/toro-reproductor.md"
  }
];
