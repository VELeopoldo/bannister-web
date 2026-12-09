/*
  CATÁLOGO DE PRODUCTOS BANNISTER
  ------------------------------------------------------------
  Para agregar un equipo: copie un bloque { ... } y cambie los datos.
  Para retirar un equipo: borre su bloque.
  - img: ruta de la foto. Las fotos nuevas van en assets/img/productos/
         (ej: "assets/img/productos/rotalign-elite.jpg").
         Si está vacío "", se muestra un recuadro "Foto próximamente".
  - docs: catálogos y manuales en PDF. Los nuevos van en assets/docs/
  - destacado: true para mostrarlo en la portada.
  - Opcionales: galeria (más fotos), caracteristicas (lista), specs (tabla [dato, valor]),
    paquetes (lista de { nombre, items }), caracTitulo (título de la lista de características), texto (párrafos extra),
    nuevo: true (etiqueta "Nuevo"), alias (direcciones antiguas que llevan a este equipo).
*/
var SITIO_ACTUAL = "https://www.bannister.cl/wp-content/uploads/";

var CATEGORIAS = [
  { id: "alineamiento-laser", logo: "assets/img/marca/fluke-reliability.png", nombre: "Alineamiento láser", marca: "Pruftechnik", resumen: "Alineación de ejes, geometría y poleas con precisión láser.", subsecciones: [{ id: "accesorios", nombre: "Accesorios y lainas" }] },
  { id: "ultrasonido", logo: "assets/img/marca/ue-systems.png", nombre: "Ultrasonido pasivo", marca: "UE Systems", resumen: "Detección de fugas, inspección eléctrica, rodamientos y lubricación." },
  { id: "amplificacion", logo: "assets/img/marca/rdi-technologies.png", nombre: "Amplificación de movimiento", marca: "RDI Technologies", resumen: "Vea el movimiento invisible de sus máquinas con video." },
  { id: "monitoreo", logo: "assets/img/marca/fluke-reliability.png", nombre: "Análisis de vibración", marca: "Pruftechnik", resumen: "Análisis de vibraciones portátil, en línea y protección de máquinas." },
  { id: "termografia", logo: "assets/img/marca/hikmicro.png", nombre: "Termografía", marca: "HIKMICRO", resumen: "Cámaras térmicas para inspección eléctrica y mecánica.", subsecciones: [{ id: "nivel-eco", nombre: "Nivel Eco" }, { id: "nivel-semi", nombre: "Nivel Semi" }, { id: "nivel-pro", nombre: "Nivel Pro" }] },
  { id: "camaras-acusticas", logo: "assets/img/marca/hikmicro.png", nombre: "Cámaras acústicas", marca: "HIKMICRO", resumen: "Cámaras acústicas para detectar fugas de aire y gas, y descargas parciales." },
  { id: "balanceadoras", logo: "assets/img/marca/schenck.png", nombre: "Máquinas balanceadoras", marca: "Schenck", resumen: "Balanceadoras horizontales, verticales, estáticas y de cardanes." },
  { id: "calentadores", logo: "assets/img/marca/fluke-reliability.png", nombre: "Calentadores por inducción", marca: "Pruftechnik", resumen: "Montaje seguro de rodamientos por calentamiento inductivo." },
  { id: "radar", logo: "assets/img/marca/symeo.png", nombre: "Posicionamiento por radar", marca: "SYMEO", resumen: "Medición de distancia y anticolisión para grúas y equipos móviles." }
];

var PRODUCTOS = [
  // ---------- Alineamiento láser ----------
  { slug: "rotalign-elite", alias: ["rotalign-touch"], nombre: "ROTALIGN Elite", cat: "alineamiento-laser", nuevo: true,
    desc: "El sucesor del ROTALIGN touch. Alineación láser de ejes adaptativa con tecnología de láser único y dos detectores, que entrega resultados precisos incluso con desalineaciones extremas, en máquinas horizontales, verticales y con ejes cardán.",
    img: "assets/img/productos/rotalign-elite.jpg",
    galeria: ["assets/img/productos/rotalign-elite-terreno.jpg", "assets/img/productos/rotalign-elite-tableta.jpg", "assets/img/productos/rotalign-elite-tecnico.jpg", "assets/img/productos/rotalign-elite-acoplamiento.jpg", "assets/img/productos/rotalign-elite-kit.jpg"],
    caracteristicas: [
      "Láser único con dos detectores de alta definición: un solo sensor, montaje más simple y rápido.",
      "Medición «Freeze-Frame» que mantiene la precisión a largas distancias y con desalineación extrema.",
      "Movimiento en vivo simultáneo en los planos vertical y horizontal.",
      "Active Situational Intelligence (ASI): guía al usuario y filtra errores por vibración o giro irregular.",
      "Hasta 14 trenes de máquina, múltiples acoplamientos y alineación de ejes cardánicos instalados.",
      "Diagnóstico de pata coja, simulador de movimiento, medición de vibraciones y tendencias en vivo.",
      "Informes personalizables, envío directo por correo y calculadora de retorno de la inversión.",
      "Barrido continuo, multipunto y modo de pasada: mantiene la precisión aun con rotación limitada del eje.",
      "Factor de calidad y desviación estándar que confirman la estabilidad de cada medición.",
      "Posprocesamiento por edición de puntos y reproducción en video de las mediciones.",
      "Conexión a la nube con el software ARC 4.0.",
      "Cuatro paquetes de funciones, ampliables en terreno."
    ],
    paquetes: [
      { nombre: "Starter", items: ["Corrección de pata coja", "Reloj activo de 8 puntos", "Modo estático y con varios apoyos", "Acoplamientos Short-Flex y espaciador", "Tolerancias, factor de calidad y desviación estándar", "Crecimiento térmico y objetivos de acoplamiento", "Alineación vertical", "Barrido continuo y multipunto", "Modo de pasada y eje cardán"] },
      { nombre: "Starter Plus", items: ["Todo lo de Starter", "Live Move horizontal y vertical", "Simulador de movimiento", "Vertical avanzado con VertiSweep", "Diagnóstico de pata coja"] },
      { nombre: "Advanced", items: ["Todo lo de Starter Plus", "Medición in situ de ejes cardán", "Modos Intelli", "Medición de vibraciones"] },
      { nombre: "Expert", items: ["Todo lo de Advanced", "Trenes de hasta 14 máquinas", "Alineación de acoplamiento múltiple", "Tendencias en tiempo real (Live Trend)"] }
    ],
    specs: [
      ["Tableta", "8\" WXGA 1280×800, Gorilla Glass, procesador de 8 núcleos, 4 GB RAM / 64 GB"],
      ["Autonomía", "Hasta 11 horas (batería de 6.100 mAh, carga USB-C)"],
      ["Conectividad", "Wi-Fi 6, Bluetooth 5.1, RFID integrado"],
      ["Protección", "IP65, prueba de caída de 1,2 m"],
      ["Temperatura de operación", "-20 °C a 50 °C"],
      ["Cámara", "13 MP con flash LED (trasera) y 5 MP (frontal)"],
      ["Peso de la tableta", "930 g"]
    ],
    docs: [
      { nombre: "Catálogo ROTALIGN Elite", url: "assets/docs/rotalign-elite/rotalign-elite-catalogo.pdf" },
      { nombre: "Datos técnicos", url: "assets/docs/rotalign-elite/rotalign-elite-datos-tecnicos-es.pdf" },
      { nombre: "Folleto ROTALIGN Core y Elite", url: "assets/docs/rotalign-elite/rotalign-core-elite-folleto-es.pdf" },
      { nombre: "Especificaciones de la tableta", url: "assets/docs/rotalign-elite/rotalign-elite-tableta-especificaciones-es.pdf" },
      { nombre: "Guía rápida", url: "assets/docs/rotalign-elite/rotalign-elite-guia-rapida-en.pdf" }
    ], destacado: true },
  { slug: "rotalign-touch-ex", nombre: "ROTALIGN touch EX", cat: "alineamiento-laser", desc: "Alineación láser de ejes certificada para atmósferas potencialmente explosivas.", img: "assets/img/productos/rotalign-touch-ex.jpg",
    caracTitulo: "Especificaciones técnicas",
    caracteristicas: [
      "Dispositivo certificado para Zona 1 conforme a las directrices ATEX e IECEx y provisto de una tablet muy robusta con grado de protección IP68",
      "sensALIGN 5 con tecnología de láser único y modos SWEEP y PASS para ejes desacoplados",
      "Live Move simultáneo horizontal y vertical y simulador Move",
      "Crecimiento y objetivos térmicos",
      "Alineación de acoplamientos espaciadores y de ejes cardán in situ con un soporte para brazo giratorio",
      "Asistente de pie cojo para diagnosticar problemas de pie cojo",
      "Alineación de trenes de seis máquinas",
      "Alineación avanzada de máquinas verticales con el modo de medición continua vertiSWEEP",
      "Software para PC ALIGNMENT RELIABILITY CENTER 4.0, que incluye activación automática e informes en PDF",
      "Conectividad móvil con Wi-Fi, Bluetooth, RFID y cámara integrados"
    ],
    docs: [{ nombre: "Catálogo ROTALIGN touch EX", url: "assets/docs/rotalign-touch-ex/rotalign-touch-ex-catalogo.pdf" }, { nombre: "Manual de usuario", url: "assets/docs/rotalign-touch-ex/rotalign-touch-ex-manual-usuario.pdf" }] },
  { slug: "rotalign-core", alias: ["shaftalign-touch"], nombre: "ROTALIGN Core", cat: "alineamiento-laser", nuevo: true,
    desc: "Alineación láser de ejes para maquinaria estándar y tareas diarias, con la tecnología de láser único y doble detector de la serie ROTALIGN. Se maneja en tres pasos: dimensiones, medición y resultados.",
    img: "assets/img/productos/rotalign-core.jpg",
    galeria: ["assets/img/productos/rotalign-core-kit.jpg", "assets/img/productos/rotalign-core-sensor-rojo.jpg", "assets/img/productos/rotalign-core-sensor-amarillo.jpg", "assets/img/productos/rotalign-core-terreno.jpg", "assets/img/productos/rotalign-core-uso.jpg"],
    caracteristicas: [
      "Láser único con dos detectores de alta definición: un solo sensor, montaje más simple y rápido.",
      "Medición «Freeze-Frame» que entrega resultados precisos incluso con desalineaciones extremas.",
      "Movimiento en vivo simultáneo en los planos vertical y horizontal.",
      "Modos de medición de barrido continuo y multipunto, para ejes acoplados y desacoplados.",
      "Medición de trenes de hasta 3 máquinas en un solo proceso.",
      "Pata coja, crecimiento térmico, tolerancias y alineación vertical.",
      "Reloj activo de 8 puntos y alertas automáticas cuando una medición está fuera de rango.",
      "Factor de calidad y desviación estándar para verificar cada resultado al instante.",
      "Informes personalizables y calculadora de retorno de la inversión.",
      "Conexión a la nube con el software ARC 4.0.",
      "Plataforma preparada para futuras actualizaciones: tres paquetes de funciones ampliables en terreno."
    ],
    paquetes: [
      { nombre: "Starter", items: ["Live Move horizontal y vertical", "Corrección de pata coja", "Reloj activo de 8 puntos", "Factor de calidad y desviación estándar", "Modo estático y con varios apoyos"] },
      { nombre: "Advanced", items: ["Todo lo de Starter", "Acoplamiento espaciador", "Crecimiento térmico y objetivos de acoplamiento", "Alineación vertical"] },
      { nombre: "Expert", items: ["Todo lo de Advanced", "Trenes de 3 máquinas", "Barrido continuo y multipunto", "Posprocesamiento por edición de puntos", "Reproducción en video de las mediciones"] }
    ],
    specs: [
      ["Tableta", "8\" WXGA 1280×800, Gorilla Glass, procesador de 8 núcleos, 4 GB RAM / 64 GB"],
      ["Autonomía", "Hasta 11 horas (batería de 6.100 mAh, carga USB-C)"],
      ["Conectividad", "Wi-Fi 6, Bluetooth 5.1, RFID integrado"],
      ["Protección", "IP65, prueba de caída de 1,2 m"],
      ["Temperatura de operación", "-20 °C a 50 °C"],
      ["Peso de la tableta", "930 g"]
    ],
    docs: [
      { nombre: "Datos técnicos ROTALIGN Core", url: "assets/docs/rotalign-core/rotalign-core-datos-tecnicos-es.pdf" },
      { nombre: "Folleto ROTALIGN Core y Elite", url: "assets/docs/rotalign-elite/rotalign-core-elite-folleto-es.pdf" },
      { nombre: "Especificaciones de la tableta", url: "assets/docs/rotalign-core/rotalign-core-tableta-especificaciones-es.pdf" },
      { nombre: "Guía rápida", url: "assets/docs/rotalign-core/rotalign-core-guia-rapida.pdf" }
    ], destacado: true },
  { slug: "alignment-reliability-center", nombre: "ALIGNMENT RELIABILITY CENTER 4.0", cat: "alineamiento-laser", desc: "Software para gestionar los datos de las mediciones de alineación.", img: "assets/img/productos/alignment-reliability-center.jpg",
    galeria: ["assets/img/productos/alignment-reliability-center-2.jpg"],
    caracTitulo: "Especificaciones técnicas",
    caracteristicas: [
      "Compatible con todos los sistemas actuales de alineación ROTALIGN y OPTALIGN, así como con SHAFTALIGN",
      "Monitorización precisa del estado de alineación a lo largo del tiempo",
      "Creación, distribución y administración centralizada de los trabajos de alineación",
      "Plantillas para tolerancias, instalaciones, cojinetes, modos de medición e informes",
      "Base de datos SQLite al servicio de una capacidad de almacenamiento extraordinariamente alta",
      "Potentes funciones de análisis e informes",
      "Intercambio de datos sencillo por USB, WiFi, Bluetooth y la nube (en función del sistema de medición)",
      "Introducción y computación del tipo de cojinete al seleccionar el modo de medición"
    ],
    docs: [{ nombre: "Catálogo ALIGNMENT RELIABILITY CENTER 4.0", url: "assets/docs/alignment-reliability-center/arc-4-catalogo.pdf" }] },
  { slug: "pullalign", nombre: "PULLALIGN", cat: "alineamiento-laser", desc: "Alineación de poleas rápida, sencilla y eficiente.",
    img: "assets/img/productos/pullalign.jpg",
    galeria: ["assets/img/productos/pullalign-2.jpg", "assets/img/productos/pullalign-3.jpg"],
    texto: [
      "PULLALIGN es un sistema de alineación láser fácil de usar para alinear poleas de forma simple y eficiente. Una buena alineación de poleas reduce el desgaste de poleas y correas, aumenta la eficiencia de la máquina, extiende los intervalos de mantenimiento planificado y, en definitiva, genera ahorro de costos y de energía.",
      "Como todos los sistemas de alineación Pruftechnik, PULLALIGN usa tecnología de láser único. Cuando la línea láser llega a los objetivos, el usuario lee directamente la condición de alineación. La alineación óptima se logra cuando el haz láser coincide con la línea de referencia del objetivo."
    ],
    caracteristicas: [
      "Alineación de poleas rápida, sencilla y eficiente",
      "Muestra al mismo tiempo la desalineación horizontal, vertical y angular",
      "El láser y los objetivos se montan fácilmente en la polea con imanes",
      "Tecnología de láser único para la máxima eficiencia de medición",
      "Bolso práctico para transporte y almacenamiento"
    ],
    specs: [
      ["Láser: precisión", "0,2°"],
      ["Láser: longitud de onda", "650 nm"],
      ["Láser: potencia de salida", "< 1 mW"],
      ["Láser: clasificación", "Clase 2M"],
      ["Láser: distancia de medición", "10 m entre unidades"],
      ["Láser: longitud de la línea láser", "7 m a 5 m de distancia"],
      ["Láser: mandos", "Interruptor de encendido y apagado"],
      ["Láser: baterías", "4 pilas alcalinas AAA"],
      ["Láser: autonomía", "25 horas"],
      ["Láser: temperatura de funcionamiento", "-5 °C a 40 °C"],
      ["Láser: temperatura de almacenamiento", "-10 °C a 70 °C"],
      ["Láser: montaje", "Imanes de gran potencia"],
      ["Láser: peso", "0,26 kg (0,3 kg con pilas)"],
      ["Láser: dimensiones", "37 x 40 x 170 mm"],
      ["Láser: carcasa", "Aluminio con pintura en polvo"],
      ["Reflector: precisión", "0,2°"],
      ["Reflector: tamaño", "21 x 32 mm"],
      ["Reflector: montaje", "Imanes de gran potencia"],
      ["Reflector: peso", "0,27 kg"],
      ["Reflector: dimensiones", "37 x 40 x 170 mm"],
      ["Reflector: carcasa", "Aluminio con pintura en polvo"],
      ["Maletín: material", "Polietileno negro de alta densidad"],
      ["Maletín: dimensiones", "355 x 300 x 85 mm"],
      ["Maletín: interior", "Espuma recortada"],
      ["Peso del conjunto", "1,35 kg"]
    ],
    docs: [{ nombre: "Catálogo PULLALIGN", url: "assets/docs/pullalign/pullalign-catalogo.pdf" }] },
  { slug: "geocenter", nombre: "GEOCENTER", cat: "alineamiento-laser", desc: "Sistema de centrado de orificio, planitud, rectitud y nivelación.",
    img: "assets/img/productos/geocenter.jpg",
    texto: [
      "En el diseño, todas las líneas y niveles de una máquina o de su cimentación son perfectamente rectos y planos. En la realidad, el calor, el frío, la humedad y las fuerzas mecánicas generan desviaciones geométricas entre superficies, raíles y cimientos.",
      "Con el software GEO CENTER estas desviaciones se miden y visualizan de forma clara, rápida y sencilla. Los datos de los equipos láser Pruftechnik se transfieren por Bluetooth directamente a un computador con GEO CENTER instalado."
    ],
    caracTitulo: "Aplicaciones de medición",
    caracteristicas: [
      "Rectitud de cualquier superficie, raíl, guía o agujero de la máquina",
      "Planitud de cualquier superficie, mesa o cimiento de máquina",
      "Nivelación de las mitades de la máquina",
      "Verticalidad de ejes verticales o superficies de máquina",
      "Paralelismo de superficies o raíles de máquina",
      "Perpendicularidad de cualquier par de superficies o componentes de máquina",
      "Plantillas de medición individuales y niveles de medición definidos libremente",
      "Resultados en modelos 2D y 3D a color e informes PDF personalizables",
      "Versión de prueba gratuita para medición y visualización"
    ],
    specs: [
      ["Versión de software", "GEO CENTER 1.0"],
      ["Transferencia de datos", "Bluetooth, desde los sistemas láser Pruftechnik"],
      ["Equipo requerido", "Computador portátil o PC con GEO CENTER instalado"],
      ["Visualización", "Modelos 2D y 3D a color"],
      ["Informes", "PDF personalizables"],
      ["Versión demo", "Abrir mediciones, configurar y medir con todos los métodos, ver resultados 2D y 3D"],
      ["Versión completa", "Agrega guardado y exportación de mediciones e informes para cada usuario"]
    ],
    docs: [ { nombre: "Datos técnicos GEOCENTER", url: "assets/docs/geocenter/geocenter-datos-tecnicos.pdf" } ] },
  { slug: "levalign-expert", nombre: "LEVALIGN expert", cat: "alineamiento-laser", desc: "Mida geometrías de máquinas con un simple giro.",
    img: "assets/img/productos/levalign-expert.jpg",
    galeria: ["assets/img/productos/levalign-expert-2.jpg", "assets/img/productos/levalign-expert-3.jpg", "assets/img/productos/levalign-expert-4.jpg", "assets/img/productos/levalign-expert-5.jpg", "assets/img/productos/levalign-expert-6.jpg"],
    texto: [
      "LEVALIGN expert es un láser de precisión de alta potencia con un alcance de hasta 100 metros sin desviación. Se nivela automáticamente, puede controlarse a distancia mediante una aplicación y entrega resultados de máxima precisión en todas las tareas de alineación geométrica.",
      "Puede instalarse en posición horizontal o vertical. Su cabezal láser giratorio es ideal para medir pisos de naves o bases de bancos de prueba, y para comprobar la planitud y el paralelismo de planos en prensas de gran tamaño.",
      "Además de generar informes profesionales, el software permite analizar las mediciones, por ejemplo comparar dos superficies de una prensa o ampliar el rango de medición para superficies más grandes. Es la herramienta láser ideal para fabricantes de equipos y empresas de servicios de mantenimiento que buscan mejorar la disponibilidad de las máquinas y la calidad de sus productos."
    ],
    caracteristicas: [
      "Amplia gama de tareas de medición geométrica",
      "Mide planitud, rectitud, paralelismo, perpendicularidad y nivel de bridas y bases",
      "Manejo sencillo por una sola persona gracias al láser giratorio autonivelante",
      "Láser potente con 100 metros de alcance, combinado con un sensor de 70 mm de rango",
      "Comunicación inalámbrica integrada",
      "Software GEO CENTER para PC, para análisis de mediciones e informes profesionales",
      "Compatible también con el sensor sensALIGN 7"
    ],
    specs: [
      ["Láser: longitud de onda", "635 nm (rojo)"],
      ["Láser: clase", "II (< 1 mW)"],
      ["Láser: alcance", "100 m (diámetro 200 m)"],
      ["Láser: nivelación", "Vertical u horizontal (desactivable)"],
      ["Láser: rango de autonivelación", "±5 %"],
      ["Láser: ajuste de dirección", "±5 %"],
      ["Láser: velocidad de giro", "Máx. 800 rpm"],
      ["Láser: error total", "< ±25 µm + ±24 µm/m (incluye error cónico, de escalón y de nivelación)"],
      ["Láser: alimentación", "Batería recargable interna o fuente externa"],
      ["Láser: autonomía", "16 horas"],
      ["Láser: dimensiones", "Ø 130 mm x 270 mm"],
      ["Láser: peso", "3,4 kg"],
      ["Cargador", "Entrada 100 a 240 VCA, 50 a 60 Hz. Salida 12 VCC, 1200 mA"],
      ["Sensor: resolución", "0,01 mm"],
      ["Sensor: precisión", "±0,02 mm"],
      ["Sensor: rango de medición", "70 mm"],
      ["Sensor: ajuste de punto cero", "70 mm"],
      ["Sensor: memoria interna", "2600 puntos"],
      ["Sensor: comunicación", "Bluetooth"],
      ["Sensor: alimentación", "2 pilas AA"],
      ["Sensor: dimensiones", "214 x 70 x 40 mm"],
      ["Sensor: peso", "0,62 kg"]
    ],
    docs: [ { nombre: "Catálogo LEVALIGN expert", url: "assets/docs/levalign-expert/levalign-expert-catalogo.pdf" } ] },
  { slug: "abrazaderas-cadena", alias: ["ali-2-891set"], sub: "accesorios", nombre: "Abrazaderas tipo cadena", cat: "alineamiento-laser", desc: "Las abrazaderas de cadenas se utilizan para fijar sensores o emisores láser con alta precisión en maquinaria rotativa, ejes y agujeros o soportes de cojinete durante trabajos de alineación industrial.", img: "assets/img/productos/abrazaderas-cadena.jpg",
    galeria: ["assets/img/productos/abrazaderas-cadena-2.jpg"],
    texto: [
      "Son las abrazaderas estándar para la alineación de ejes. Se usan de forma universal y aseguran un montaje firme y estable de los componentes de medición sobre el eje o la brida del acoplamiento.",
      "El set ALI 2.891 incluye todo lo necesario para un montaje rápido y rígido: se adapta a casi cualquier eje o acoplamiento de 15 a 500 mm de diámetro y se instala en menos de un minuto."
    ],
    caracteristicas: [
      "Montaje rápido y sencillo, en menos de un minuto",
      "Diseño robusto y de alta calidad",
      "Perforaciones exactas",
      "Cuerpo resistente a la torsión",
      "Compatibles con OPTALIGN y ROTALIGN",
      "Repuestos disponibles"
    ],
    specs: [
      ["ALI 2.891set", "Abrazadera de cadena compacta: 2 cuerpos con llave hexagonal, 2 cadenas de 300 mm, 2 cadenas de 600 mm, 4 postes de 115, 150, 200, 250 y 300 mm, y bolso de almacenamiento"],
      ["ALI 2.118", "Abrazadera de cadena compacta: cuerpo, cadena de 600 mm, 2 postes de 200 mm y llave Allen de 4 mm"],
      ["ALI 2.113 SET", "Set de 2 abrazaderas compactas con cadenas de 300 y 600 mm, postes de 115 a 300 mm y estuche enrollable"],
      ["ALI 24.118", "Abrazadera de cadena para ejes de hasta 200 mm"],
      ["ALI 2.461", "Abrazadera de cadena para ejes de gran diámetro, cadena de 1500 mm"],
      ["ALI 2.451", "Abrazadera de cadena con brazo giratorio para ejes cardán"],
      ["Cadena de 300 mm", "Diámetro de 20 a 100 mm"],
      ["Cadena de 600 mm", "Diámetro de 20 a 200 mm"],
      ["Cadena de 1500 mm", "Diámetro de 50 a 500 mm (20 a 400 mm con abrazadera compacta)"],
      ["Poste máximo en abrazadera compacta", "300 mm. Sobre 200 mm se requiere puente antitorsión"]
    ],
    docs: [
      { nombre: "Catálogo abrazaderas tipo cadena", url: "assets/docs/abrazaderas-cadena/abrazaderas-tipo-cadena-catalogo.pdf" },
      { nombre: "Abrazadera de cadena compacta ALI 2.891set", url: "assets/docs/abrazaderas-cadena/ali-2-891set-abrazadera-compacta.pdf" }
    ] },
  { slug: "ali-2-109set", sub: "accesorios", nombre: "Abrazaderas extra finas", cat: "alineamiento-laser", desc: "Abrazadera fina para condiciones de espacio muy reducidas.", img: "assets/img/productos/abrazaderas-extrafinas.jpg",
    galeria: ["assets/img/productos/abrazaderas-extrafinas-2.jpg", "assets/img/productos/abrazaderas-extrafinas-3.jpg"],
    texto: [
      "Esta abrazadera tiene un grosor de solo 8 mm (5/16″) y es la solución ideal para los casos en los que el espacio entre acoplamiento y carcasa de máquina es especialmente escaso. Se suministra un juego completo para ambos lados del eje o acoplamiento, con diferentes barras roscadas y tuercas de racor para el montaje rápido. Para ejes con un diámetro de hasta 160 mm / 6 5/16″."
    ],
    caracteristicas: [
      "Requiere poco espacio: solo 8 mm / 5/16″",
      "Rápido montaje gracias al principio de la tuerca de racor",
      "Apta para diámetros de hasta 160 mm / 6 5/16″"
    ],
    specs: [
      ["Dimensiones", "280 x 190 x 8 mm"],
      ["Peso con maletín", "Aprox. 5,1 kg"],
      ["Diámetro de eje", "Hasta 160 mm"],
      ["Dimensiones", "163 x 127 x 8 mm"],
      ["Peso con maletín", "1,5 kg"],
      ["Diámetro de eje", "Hasta 100 mm"]
    ],
    docs: [{ nombre: "Catálogo abrazaderas extra finas ALI 2.109set", url: "assets/docs/abrazaderas-extrafinas/ali-2-109set-abrazaderas-extrafinas.pdf" }] },
  { slug: "ali-2-112set", sub: "accesorios", nombre: "Abrazadera magnética compacta", cat: "alineamiento-laser", desc: "Abrazadera magnética compacta para un montaje rápido.", img: "assets/img/productos/abrazadera-magnetica-compacta.jpg",
    galeria: ["assets/img/productos/abrazadera-magnetica-compacta-2.jpg"],
    texto: [
      "Montaje rápido de productos para la alineación de ejes. Para el montaje rápido sobre superficies ferromagnéticas.",
      "Fijación rápida sobre cualquier superficie ferromagnética: colocar simplemente la abrazadera magnética compacta sobre las bridas de acoplamiento o los frentes de los ejes y medir. Cuatro imanes potentes sujetan los sensores de forma fija y segura para la medición, incluso sobre bridas de acoplamiento finas, permitiendo no obstante un ajuste muy fácil y flexible."
    ],
    caracTitulo: "Especificaciones técnicas",
    caracteristicas: [
      "Montaje superrápido",
      "Para cualquier superficie ferromagnética",
      "Muy estable, no obstante fácil de ajustar"
    ],
    specs: [
      ["Contenido del set", "2 abrazaderas con barras de soporte de 115 mm y llave hexagonal"],
      ["Dimensiones", "45 x 85 x 20 mm"],
      ["Peso con maletín", "1,3 kg"],
      ["Pedido individual sin maletín", "ALI 2.112"]
    ],
    docs: [{ nombre: "Catálogo abrazadera magnética compacta ALI 2.112set", url: "assets/docs/abrazadera-magnetica/ali-2-112set-abrazadera-magnetica-compacta.pdf" }] },
  { slug: "ali-2-230", sub: "accesorios", nombre: "Abrazadera magnética deslizante", cat: "alineamiento-laser", desc: "Perfecto para la alineación de ejes que no giran.", img: "assets/img/productos/abrazadera-magnetica-deslizante.jpg",
    galeria: ["assets/img/productos/abrazadera-magnetica-deslizante-2.jpg", "assets/img/productos/abrazadera-magnetica-deslizante-3.jpg", "assets/img/productos/abrazadera-magnetica-deslizante-4.jpg"],
    texto: [
      "La abrazadera para los casos en que no pueden girarse uno o ambos ejes.",
      "Esta abrazadera permite la alineación de ejes en los casos en que uno o ambos ejes no pueden girarse. Colocar el dispositivo deslizante magnético en la parte trasera del acoplamiento o en la esquina delantera del eje no acoplado y deslizarlo desde una posición de medición a la siguiente. Apto para diámetros de eje/acoplamiento a partir de aprox. 80 mm (3 1/8″)."
    ],
    caracteristicas: [
      "Se desliza alrededor de la brida de acoplamiento o los extremos del eje",
      "Para diámetros a partir de 80 mm / 3 1/8″",
      "Uso en uno o ambos lados de los acoplamientos"
    ],
    specs: [
      ["Dimensiones (alto x ancho x profundidad)", "Aprox. 70 x 162 x 29 mm"],
      ["Peso con maletín", "Aprox. 1,4 kg"],
      ["Diámetro de eje o acoplamiento", "Desde aprox. 80 mm"],
      ["Venta", "Por unidad. Si ninguno de los ejes puede girar, se requieren 2 piezas"]
    ],
    docs: [{ nombre: "Catálogo abrazadera magnética deslizante ALI 2.230", url: "assets/docs/abrazadera-deslizante/ali-2-230-abrazadera-magnetica-deslizante.pdf" }] },
  { slug: "ali-2-451-461", sub: "accesorios", nombre: "Abrazaderas cardánicas", cat: "alineamiento-laser", desc: "Dispositivos de sujeción universales para ejes cardán.", img: "assets/img/productos/abrazaderas-cardanicas.jpg",
    galeria: ["assets/img/productos/abrazaderas-cardanicas-2.jpg", "assets/img/productos/abrazaderas-cardanicas-3.jpg"],
    texto: [
      "Dispositivos de sujeción universales compactos para la fijación rápida y estable de componentes de medición.",
      "Este dispositivo de sujeción universal contiene todo lo que se necesita para la fijación rápida y estable de los componentes de medición. Es adecuado para todos los ejes y acoplamientos con un diámetro de entre aprox. 15 mm y 200 mm / 5/8″ y 7 7/8″. Los dispositivos de sujeción se suministran y se transportan premontados, por lo que pueden emplearse rápidamente en cualquier momento."
    ],
    caracteristicas: [
      "Previamente montado para el uso inmediato",
      "Fijación en el árbol de máquina en menos de un minuto",
      "La cadena estándar es adecuada para diámetros de ejes y de acoplamientos de entre aprox. 15 mm y 200 mm / 5/8″ y 7 7/8″",
      "Piezas de recambio inmediatamente disponibles"
    ],
    specs: [
      ["Medición", "Con el eje cardán instalado o desmontado"],
      ["Desplazamiento entre ejes", "Hasta 900 mm"],
      ["Ángulo de giro", "Ideal cuando el giro es limitado con el eje instalado"],
      ["Compatibilidad", "Todos los sensores Pruftechnik"],
      ["ALI 2.450", "Set de abrazadera de cadena para eje cardán con brazo giratorio"],
      ["ALI 2.460", "Set de abrazadera de cadena para gran diámetro"],
      ["ALI 2.893 SETIS", "Set de abrazadera para eje cardán"],
      ["ALI 2.874 SETIS", "Set de abrazadera para eje cardán Lite"]
    ],
    docs: [
      { nombre: "Alineación de ejes cardánicos", url: "assets/docs/abrazaderas-cardanicas/alineacion-ejes-cardanicos.pdf" },
      { nombre: "Catálogo abrazaderas cardánicas", url: "assets/docs/abrazaderas-cardanicas/abrazaderas-cardanicas-catalogo.pdf" }
    ] },
  { slug: "ali-2-761set", sub: "accesorios", nombre: "Abrazadera magnética para orificios", cat: "alineamiento-laser", desc: "Abrazadera magnética para acoplamientos muy grandes.", img: "assets/img/productos/abrazadera-magnetica-orificios.jpg",
    galeria: ["assets/img/productos/abrazadera-magnetica-orificios-2.jpg", "assets/img/productos/abrazadera-magnetica-orificios-3.jpg"],
    texto: [
      "Esta abrazadera sustituye el dispositivo de sujeción de cadena compacto en acoplamientos grandes con agujeros roscados grandes. Es especialmente útil cuando el espacio libre radial alrededor del borde del acoplamiento está limitado. Con esta abrazadera, el láser se irradia a través de una perforación del acoplamiento, quedando montados el láser y el sensor debajo del borde."
    ],
    caracTitulo: "Para acoplamientos muy grandes con agujeros roscados grandes",
    caracteristicas: [
      "No requiere espacio libre radial",
      "Para cualquier superficie ferromagnética",
      "Muy estable, no obstante fácil de ajustar"
    ],
    specs: [
      ["Contenido", "Juego de dos piezas con varillas de soporte de 115 mm y llave hexagonal"],
      ["Dimensiones", "63 x 163 x 63 mm"],
      ["Peso con maletín", "1,7 kg"],
      ["Venta individual sin maletín", "ALI 2.106"]
    ],
    docs: [{ nombre: "Catálogo abrazadera magnética para orificios ALI 2.106", url: "assets/docs/abrazadera-orificios/ali-2-106-abrazadera-magnetica-orificios.pdf" }] },
  { slug: "lamibloc", sub: "accesorios", nombre: "LAMIBLOC", cat: "alineamiento-laser", desc: "Lainas laminadas de acero inoxidable para alineación de máquinas.",
    img: "assets/img/productos/lamibloc.jpg",
    galeria: ["assets/img/productos/lamibloc-2.jpg", "assets/img/productos/lamibloc-3.jpg", "assets/img/productos/lamibloc-4.jpg"],
    texto: [
      "Las lainas LAMIBLOC son lainas laminadas para la alineación de máquinas. Cada laina de 1 mm está formada por 20 capas de 0,05 mm de espesor cada una, que se separan fácilmente hasta lograr el espesor requerido.",
      "Son ideales cuando no es práctico llevar a terreno el surtido completo de lainas de un solo espesor. Basta un puñado de lainas LAMIBLOC para ajustar perfectamente la alineación vertical en una fracción del tiempo habitual."
    ],
    caracteristicas: [
      "Distintos tamaños que se adaptan a todas las patas de máquina",
      "Acero inoxidable resistente a la corrosión",
      "Perfectamente planas para evitar vibraciones y pata coja, incluso apiladas varios milímetros",
      "1 mm de espesor, fáciles de separar en capas hasta 0,05 mm",
      "10 piezas en un empaque práctico"
    ],
    docs: [{ nombre: "Catálogo LAMIBLOC y PERMABLOC", url: "assets/docs/lainas/catalogo-lamibloc-permabloc.pdf" }] },
  { slug: "permabloc", sub: "accesorios", nombre: "PERMABLOC", cat: "alineamiento-laser", desc: "Lainas precortadas de acero inoxidable, en cajas de surtido o tamaños individuales.",
    img: "assets/img/productos/permabloc.jpg",
    galeria: ["assets/img/productos/permabloc-2.jpg", "assets/img/productos/permabloc-3.jpg", "assets/img/productos/permabloc-4.jpg", "assets/img/productos/permabloc-5.jpg"],
    texto: [
      "Las lainas PERMABLOC están disponibles en cajas de surtido con distintas configuraciones o en tamaños individuales para reposición.",
      "Las cajas PERMABLOC completas son fáciles de transportar y ofrecen almacenamiento seguro y un orden claro de todas las lainas, con el tamaño y espesor siempre a mano.",
      "Las lainas precortadas reducen los costos de mano de obra en instalaciones y reparaciones, facilitan el control de inventario y evitan el riesgo de cortes al fabricar e instalar lainas de bordes filosos."
    ],
    caracteristicas: [
      "Cajas de surtido livianas (IP67) en seis configuraciones",
      "Cinco tamaños de pata de máquina y nueve espesores",
      "Acero inoxidable de alta calidad resistente a la corrosión",
      "Perfectamente planas para un apoyo de máquina estable",
      "Lengüeta perforada para facilitar su colocación y retiro"
    ],
    caracTitulo: "Características principales",
    specs: [
      ["Cantidad por tamaño y espesor", "20 piezas de 0,025 a 1,0 mm. 10 piezas de 2 mm. 8 piezas de 3 mm"],
      ["ALI 2.861-KP", "Tamaños A y B, 316 lainas, 8 kg, caja de 41,1 x 32,3 x 16,8 cm"],
      ["ALI 2.862-KP", "Tamaño C, 158 lainas, 7 kg, caja de 41,1 x 32,3 x 16,8 cm"],
      ["ALI 2.863-KP", "Tamaño D, 158 lainas, 10 kg, caja de 41,1 x 32,3 x 16,8 cm"],
      ["ALI 2.864-KP", "Tamaños C y D, 316 lainas, 17 kg, caja de 55,1 x 35,8 x 22,6 cm"],
      ["ALI 2.866-KP", "Tamaño E, 138 lainas, 24 kg, caja de 55,1 x 35,8 x 22,6 cm"],
      ["ALI 2.860-KP", "Tamaños A, B, C y D, 632 lainas, 22 kg, caja de 55,1 x 35,8 x 22,6 cm"]
    ],
    docs: [{ nombre: "Catálogo LAMIBLOC y PERMABLOC", url: "assets/docs/lainas/catalogo-lamibloc-permabloc.pdf" }, { nombre: "Cajas de surtido PERMABLOC", url: "assets/docs/permabloc/permabloc-cajas-surtido.pdf" }] },

  // ---------- Ultrasonido pasivo ----------
  { slug: "ultraprobe-15000", nombre: "ULTRAPROBE 15000", cat: "ultrasonido", destacado: true,
    desc: "Sistema de supervisión todo en uno: analiza todas las condiciones de su planta con ultrasonido.",
    img: "assets/img/productos/ultraprobe-15000.jpg",
    galeria: ["assets/img/productos/ultraprobe-15000-2.jpg", "assets/img/productos/ultraprobe-15000-3.jpg", "assets/img/productos/ultraprobe-15000-4.jpg", "assets/img/productos/ultraprobe-15000-5.jpg"],
    texto: [
      "El Ultraprobe 15000 utiliza ultrasonido para analizar desde rodamientos y sistemas eléctricos hasta purgadores de vapor y fugas. Gracias a su intuitiva pantalla táctil integrada, esta herramienta portátil permite inspeccionar fácilmente toda la maquinaria de una planta y elaborar informes.",
      "Es el instrumento de recopilación, inspección y análisis de datos por ultrasonido más completo y eficaz disponible en la actualidad: un laboratorio de supervisión completo en la palma de la mano."
    ],
    caracteristicas: [
      "Los datos recolectados se sincronizan por WiFi con el software Ultratrend DMS",
      "Lecturas de temperatura instantáneas con termómetro infrarrojo",
      "Puntero láser para localizar ubicaciones precisas",
      "Analizador de espectro integrado",
      "Consulta de datos históricos e identificación de tendencias",
      "Cámara integrada de 5 megapíxeles y compatibilidad con auriculares Bluetooth",
      "Aplicaciones: lubricación, estado de rodamientos, fugas de aire comprimido, purgadores de vapor y diagnóstico de efecto corona, arcos eléctricos o descargas parciales"
    ],
    specs: [
      ["Construcción", "Plástico ABS / Poly Blend"],
      ["Circuitería", "Circuitos analógicos de estado sólido y digitales SMD con compensación de temperatura y conversión a RMS verdadero"],
      ["Rango de frecuencias", "20 kHz a 100 kHz, ajustable en pasos de 1 kHz"],
      ["Tiempo de respuesta", "< 10 ms"],
      ["Pantalla", "Táctil QVGA con termómetro infrarrojo, puntero láser, cámara y visualizador de espectros"],
      ["Grabación de sonido", "Archivos WAV"],
      ["Rango de temperatura del sensor infrarrojo", "-20 °C a 500 °C"],
      ["Cámara", "5,0 megapíxeles"],
      ["Láser", "Salida < 1 mW, longitud de onda 640 nm, clase II"],
      ["Memoria", "32 GB"],
      ["Batería", "Ion de litio recargable"],
      ["Temperatura de operación", "-18 °C a 50 °C"],
      ["Salidas", "Salida demodulada calibrada, dB, frecuencia, tarjeta SD y WiFi 2,4 GHz (n, b, g)"],
      ["Bluetooth", "Versión 4.2, perfil A2DP"],
      ["Módulos", "Escáner trisónico, estetoscopio, largo alcance e imantado"],
      ["Sensibilidad", "Detecta fugas de 0,127 mm de diámetro a 0,34 bar a 15,24 m de distancia"],
      ["Dimensiones del kit", "Maletín de aluminio de 55 x 47 x 20 cm"],
      ["Peso", "Instrumento 1,1 kg; kit completo con maletín 8,6 kg"],
      ["Garantía", "1 año en piezas y mano de obra"],
      ["Norma", "Cumple y excede ASTM E1002-2011 para detección de fugas"]
    ],
    docs: [{ nombre: "Catálogo ULTRAPROBE 15000", url: "assets/docs/ultraprobe/ultraprobe-15000-brochure.pdf" }] },
  { slug: "ultraprobe-10000", nombre: "ULTRAPROBE 10000", cat: "ultrasonido",
    desc: "Sistema completo de gestión de activos por ultrasonido para el monitoreo de condición.",
    img: "assets/img/productos/ultraprobe-10000.jpg",
    galeria: ["assets/img/productos/ultraprobe-10000-2.jpg", "assets/img/productos/ultraprobe-10000-3.jpg", "assets/img/productos/ultraprobe-10000-4.jpg", "assets/img/productos/ultraprobe-10000-5.jpg"],
    texto: [
      "El Ultraprobe 10000 es un instrumento ultrasónico avanzado que se puede utilizar en todas las aplicaciones de ultrasonido. Es ideal para el monitoreo de condición de rodamientos y las inspecciones eléctricas.",
      "Lleva la tecnología de ultrasonido a otro nivel, ya que permite a los inspectores grabar y analizar muestras de sonido, además de almacenar y gestionar los datos en un solo instrumento."
    ],
    caracteristicas: [
      "Inspecciones eléctricas y de rodamientos",
      "Detección de fugas e inspección de purgadores de vapor",
      "Seis aplicaciones especializadas: genérica, fugas, válvulas, rodamientos, eléctrica y vapor",
      "Grabación de sonido integrada con la tecnología Spin & Click",
      "Recopilación y almacenamiento avanzado de datos en tarjeta SD",
      "Opciones flexibles para la elaboración de informes",
      "Incluye los software Ultratrend DMS y UE Spectralyzer"
    ],
    specs: [
      ["Construcción", "Tipo pistola portátil en aluminio revestido y plástico ABS"],
      ["Circuitos", "Analógicos de estado sólido y digitales SMD con compensación de temperatura y conversión RMS verdadero"],
      ["Frecuencia", "20 kHz a 100 kHz, ajustable en pasos de 1 kHz"],
      ["Tiempo de respuesta", "< 10 ms"],
      ["Pantalla", "LCD 64 x 128 con luz de fondo LED"],
      ["Memoria", "Tarjeta SD de 4 GB"],
      ["Batería", "Ion de litio recargable"],
      ["Temperatura de operación", "0 °C a 50 °C"],
      ["Salidas", "Salida heterodina calibrada, dB, frecuencia y tarjeta SD"],
      ["Módulos", "Escaneo trisónico, estetoscopio, largo alcance y RAS/RAM"],
      ["Sensibilidad", "Detecta fugas de 0,127 mm de diámetro a 0,34 bar a 15,24 m de distancia"],
      ["Umbral", "1 x 10⁻² a 1 x 10⁻³ std. cc/s"],
      ["Dimensiones del kit", "Maletín de aluminio de 55 x 47 x 20 cm"],
      ["Peso", "Pistola 1,1 kg; kit completo con maletín 8,6 kg"],
      ["Modos de operación", "Tiempo real, instantáneo, lectura pico, almacenamiento y pantallas de aplicación específicas"],
      ["Norma", "Cumple y excede ASTM E1002-2005 para detección de fugas"]
    ],
    docs: [{ nombre: "Catálogo ULTRAPROBE 10000", url: "assets/docs/ultraprobe/ultraprobe-10000-brochure.pdf" }] },
  { slug: "ultraprobe-9000", nombre: "ULTRAPROBE 9000", cat: "ultrasonido", destacado: true,
    desc: "Amplíe su capacidad de inspección con la tecnología de ultrasonido digital.",
    img: "assets/img/productos/ultraprobe-9000.jpg",
    galeria: ["assets/img/productos/ultraprobe-9000-2.jpg", "assets/img/productos/ultraprobe-9000-3.jpg", "assets/img/productos/ultraprobe-9000-4.jpg", "assets/img/productos/ultraprobe-9000-5.jpg", "assets/img/productos/ultraprobe-9000-6.jpg"],
    texto: [
      "El Ultraprobe 9000 es un instrumento ultrasónico digital para el monitoreo de condición de rodamientos, fugas de aire comprimido, purgadores de vapor y válvulas. Escanea con la misma rapidez que los instrumentos analógicos, pero utiliza la información digital para almacenar datos y definir tendencias con solo pulsar un botón, combinando lo mejor de ambos mundos.",
      "Es un instrumento totalmente seguro, con la opción de un modelo ATEX para su uso en zonas clasificadas."
    ],
    caracteristicas: [
      "Fácil de usar: la mayoría de los usuarios aprende a utilizarlo en menos de 15 minutos",
      "Frecuencia ajustable entre 20 kHz y 100 kHz",
      "Datos digitales precisos y reproducibles, con escala en decibeles trazable al NIST",
      "Registro de datos integrado, compatible con el software Ultratrend DMS",
      "Carga y descarga de datos y rutas",
      "Tecnología Spin & Click: todo se controla con solo girar y pulsar"
    ],
    specs: [
      ["Construcción", "Tipo pistola portátil en aluminio recubierto y plástico ABS"],
      ["Circuitos", "Digitales de estado sólido SMD con compensación de temperatura"],
      ["Frecuencia", "20 kHz a 100 kHz, ajustable en pasos de 1 kHz"],
      ["Tiempo de respuesta", "< 10 ms"],
      ["Pantalla", "LCD 16 x 2 con luz de fondo LED"],
      ["Memoria", "400 registros"],
      ["Batería", "NiMH recargable"],
      ["Temperatura de operación", "0 °C a 50 °C"],
      ["Salidas", "Salida heterodina calibrada, frecuencia, dB y datos por USB"],
      ["Módulos", "Escaneo trisónico y estetoscopio"],
      ["Indicadores", "dB, frecuencia, carga de batería y gráfico de barras de 16 segmentos"],
      ["Sensibilidad", "Detecta fugas de 0,127 mm de diámetro a 0,34 bar a 15,24 m de distancia"],
      ["Umbral", "1 x 10⁻² a 1 x 10⁻³ std. cc/s"],
      ["Dimensiones del kit", "Maletín de aluminio de 47 x 37 x 17 cm"],
      ["Peso", "Pistola 0,9 kg; kit completo con maletín 6,4 kg"],
      ["Modos de operación", "Tiempo real, instantáneo, lectura pico y almacenamiento"],
      ["Norma", "Cumple y excede ASTM E1002-2005 para detección de fugas"]
    ],
    docs: [{ nombre: "Catálogo ULTRAPROBE 9000", url: "assets/docs/ultraprobe/ultraprobe-9000-brochure.pdf" }] },
  { slug: "ultraprobe-3000", nombre: "ULTRAPROBE 3000", cat: "ultrasonido",
    desc: "La solución digital Ultraprobe para ahorrar energía.",
    img: "assets/img/productos/ultraprobe-3000.jpg",
    galeria: ["assets/img/productos/ultraprobe-3000-2.jpg", "assets/img/productos/ultraprobe-3000-3.jpg", "assets/img/productos/ultraprobe-3000-4.jpg", "assets/img/productos/ultraprobe-3000-5.jpg", "assets/img/productos/ultraprobe-3000-6.jpg"],
    texto: [
      "El Ultraprobe 3000 es un avanzado detector digital de fugas por ultrasonido, especializado en aire comprimido, detección de fugas y purgadores de vapor. Este instrumento versátil ofrece funciones de elaboración de informes, como el registro de datos a bordo.",
      "Con el software Ultratrend DMS puede generar informes, descargar los datos de fugas, añadir comentarios e imágenes y exportarlos a Excel. Además, funciona perfectamente con la aplicación de inspección de fugas SideKick."
    ],
    caracteristicas: [
      "Datos digitales precisos y reproducibles con 400 puntos de almacenamiento",
      "Ideal para la resolución de problemas y los programas de ahorro de energía",
      "Rango de sensibilidad amplio y dinámico",
      "Operación Spin & Click para personalizar modos de inspección, almacenar y ver datos",
      "Pantalla con lectura calibrada en decibeles y gráfico de barras de 16 segmentos",
      "Descarga, gestión y exportación de datos de fugas mediante conexión USB",
      "Compatible con el software Ultratrend DMS y la aplicación SideKick"
    ],
    specs: [
      ["Construcción", "Tipo pistola de mano en plástico ABS"],
      ["Circuitos", "Analógicos de estado sólido y digitales con compensación de temperatura"],
      ["Respuesta de frecuencia", "35 a 45 kHz"],
      ["Tiempo de respuesta", "< 10 ms"],
      ["Pantalla", "Gráfica 128 x 64 con luz de fondo LED"],
      ["Memoria", "400 registros"],
      ["Batería", "Polímero de litio recargable"],
      ["Temperatura de operación", "0 °C a 50 °C"],
      ["Salidas", "Salida heterodina calibrada, dB, frecuencia y USB"],
      ["Módulos disponibles", "Escaneo, estetoscopio (contacto), largo alcance y RAS-MT"],
      ["Auriculares", "Atenuadores de ruido de más de 23 dB, cumplen normas ANSI y OSHA"],
      ["Indicadores", "dB, batería, gráfico de barras de 16 segmentos, sensibilidad y número de registro"],
      ["Umbral", "1 x 10⁻² a 1 x 10⁻³ std. cc/s"],
      ["Dimensiones del kit", "Maletín de aluminio de 38,1 x 55,9 x 11,4 cm"],
      ["Peso", "Pistola 0,45 kg; maletín completo 4,99 kg"],
      ["Norma", "Cumple y excede ASTM E1002-2005 para detección de fugas"]
    ],
    docs: [{ nombre: "Catálogo ULTRAPROBE 3000", url: "assets/docs/ultraprobe/ultraprobe-3000-brochure.pdf" }] },
  { slug: "ultraprobe-2000", nombre: "ULTRAPROBE 2000", cat: "ultrasonido",
    desc: "Detector analógico por ultrasonido, duradero, para una inspección rápida y precisa.",
    img: "assets/img/productos/ultraprobe-2000.jpg",
    galeria: ["assets/img/productos/ultraprobe-2000-2.jpg"],
    texto: [
      "El Ultraprobe 2000 ATEX proporciona una escucha única y precisa que permite identificar y localizar fugas de aire comprimido y purgadores de vapor averiados. El ultrasonido es muy direccional y localizado, por lo que este instrumento permite ajustar fácilmente la frecuencia para una inspección más rápida y precisa.",
      "Es un instrumento intrínsecamente seguro, con clasificación FM, CSA y ATEX, que inspecciona desde fugas hasta equipos mecánicos e instalaciones eléctricas."
    ],
    caracteristicas: [
      "Fácil de utilizar: solo requiere una formación mínima",
      "Rápido, preciso e ideal para la resolución de problemas",
      "Frecuencia ajustable entre 20 kHz y 100 kHz",
      "Medidor bimodal: escala logarítmica para respuesta en tiempo real y lineal para lecturas estabilizadas",
      "Selector de sensibilidad de 10 posiciones calibrado numéricamente",
      "Módulo de escaneo Trisónico patentado",
      "Intrínsecamente seguro: FM, CSA y ATEX"
    ],
    specs: [
      ["Construcción", "Tipo pistola de mano con recubrimiento de aluminio y plástico ABS"],
      ["Circuitos", "Receptor heterodino de estado sólido con compensación de temperatura"],
      ["Respuesta de frecuencia", "20 kHz a 100 kHz, variable continua"],
      ["Módulos", "Escáner Trisónico y estetoscopio con punta de acero inoxidable de 11,4 cm; kit de extensión hasta 76,2 cm"],
      ["Transmisión", "Generador de tonos patentado"],
      ["Auriculares", "Atenuadores de ruido de más de 23 dB, cumplen normas ANSI y OSHA"],
      ["Indicadores", "Medidor balístico con escala lineal 0 a 100, precisión 1 %, y LED de batería baja"],
      ["Batería", "NiMH recargable"],
      ["Dimensiones del kit", "Maletín de aluminio de 47 x 37 x 17 cm"],
      ["Peso", "Pistola 0,9 kg; maletín completo 6,4 kg"],
      ["Sensibilidad", "Detecta fugas de 0,127 mm de diámetro a 0,34 bar a 15,24 m de distancia"],
      ["Umbral", "1 x 10⁻² a 1 x 10⁻³ std. cc/s"],
      ["Garantía", "1 año; 5 años con registro de garantía"]
    ],
    docs: [{ nombre: "Catálogo ULTRAPROBE 2000", url: "assets/docs/ultraprobe/ultraprobe-2000-brochure.pdf" }] },
  { slug: "ultraprobe-100", nombre: "ULTRAPROBE 100", cat: "ultrasonido",
    desc: "Una herramienta práctica para la detección de fugas.",
    img: "assets/img/productos/ultraprobe-100.jpg",
    galeria: ["assets/img/productos/ultraprobe-100-2.jpg", "assets/img/productos/ultraprobe-100-3.jpg", "assets/img/productos/ultraprobe-100-4.jpg", "assets/img/productos/ultraprobe-100-5.jpg"],
    texto: [
      "El Ultraprobe 100 es un instrumento de ultrasonido confiable y rentable. Es un detector de fugas por ultrasonido fácil de utilizar para fugas de aire comprimido, que también sirve para comprobar purgadores de vapor y válvulas, con lo que ahorrará tiempo, energía y dinero en sus instalaciones.",
      "Como requiere una formación mínima, es la herramienta de introducción perfecta para cualquier inspector que comience a implementar un programa de ultrasonido en su planta."
    ],
    caracteristicas: [
      "Solo requiere una formación mínima",
      "Ideal para la resolución de problemas",
      "Instrumento ultrasónico compacto",
      "Instrumento asequible que permite ahorrar tiempo, energía y dinero",
      "Para fugas de aire o gas comprimido, purgadores de vapor y válvulas",
      "Selector de sensibilidad de 8 posiciones, cada una de 3 dB"
    ],
    specs: [
      ["Construcción", "Tipo pistola portátil en plástico ABS, carcasas de los módulos en acero inoxidable"],
      ["Circuitos", "Receptor heterodino híbrido de estado sólido / SMD"],
      ["Frecuencia", "Respuesta pico de 36 a 44 kHz"],
      ["Indicador", "Gráfico de barras LED rojo de 10 segmentos"],
      ["Selector de sensibilidad", "Atenuación de precisión de 8 posiciones"],
      ["Alimentación", "Batería alcalina de 9 V, con indicador LED de batería baja"],
      ["Auriculares", "Aislantes de ruido, más de 23 dB de atenuación, cumplen normas ANSI y OSHA, aptos para casco"],
      ["Módulos", "Módulo de escaneo SCM-1 y módulo estetoscopio STM-1 con guía de ondas de 14 cm en acero inoxidable"],
      ["Tiempo de respuesta", "300 ms"],
      ["Temperatura de operación", "0 °C a 50 °C"],
      ["Humedad relativa", "10 a 95 % sin condensación hasta 30 °C"],
      ["Dimensiones", "13,3 x 5 x 20,3 cm"],
      ["Peso", "0,3 kg"],
      ["Estuche", "Estuche blando de nylon tipo Cordura"],
      ["Garantía", "1 año; 5 años con registro de garantía"]
    ],
    docs: [{ nombre: "Catálogo ULTRAPROBE 100", url: "assets/docs/ultraprobe/ultraprobe-100-brochure.pdf" }] },
  { slug: "ultraprobe-401", nombre: "ULTRAPROBE 401 Grease Caddy", cat: "ultrasonido",
    desc: "Consiga el equilibrio perfecto: una lubricación más sencilla.",
    img: "assets/img/productos/ultraprobe-401.jpg",
    galeria: ["assets/img/productos/ultraprobe-401-2.jpg", "assets/img/productos/ultraprobe-401-3.jpg", "assets/img/productos/ultraprobe-401-4.jpg"],
    texto: [
      "El engrasador digital Ultraprobe 401 elimina las suposiciones en la lubricación, ya que le permite controlar la fricción de los rodamientos y asegurarse de aplicar la cantidad correcta de lubricante.",
      "Al pasar de la lubricación por tiempo a la lubricación basada en la condición, su programa de mantenimiento será más confiable y eficaz. También puede almacenar los niveles de decibeles y establecer tendencias para conocer en todo momento la salud de sus rodamientos."
    ],
    caracteristicas: [
      "Indica si los rodamientos presentan fricción y la cantidad de grasa necesaria",
      "Muestra los niveles de dB antes y después de aplicar la grasa",
      "Tendencia del estado de los rodamientos",
      "Registra todos los datos de lubricación: niveles de dB, lecturas de referencia, grasa aplicada y más",
      "Creación de rutas de lubricación y análisis de costos",
      "Se adapta a la mayoría de las pistolas de engrase convencionales"
    ],
    specs: [
      ["Carcasa", "Se adapta directamente a la pistola de engrase, con indicación visual y audible para una lubricación adecuada"],
      ["Construcción", "PC y plástico ABS"],
      ["Dimensiones", "17,8 x 8,1 x 7,6 cm"],
      ["Temperatura de operación", "0 °C a 50 °C"],
      ["Circuitos", "Analógicos de estado sólido y digitales SMD con compensación de temperatura y conversión RMS verdadero"],
      ["Transductor", "Piezoeléctrico de montaje magnético"],
      ["Respuesta de frecuencia", "Pico centrado en 30 kHz; rango de 20 a 100 kHz"],
      ["Memoria", "400 registros"],
      ["Salidas", "Salida heterodina calibrada y dB"],
      ["Tiempo de respuesta", "< 10 ms"],
      ["Pantalla", "LCD 128 x 64 con luz de fondo LED"],
      ["Batería", "Polímero de litio recargable"],
      ["Auriculares", "Aislantes de ruido, más de 23 dB de atenuación, aptos para casco"],
      ["Adaptador", "Universal, para la mayoría de las pistolas de engrase convencionales"],
      ["Peso", "0,57 kg"],
      ["Garantía", "5 años"]
    ],
    docs: [{ nombre: "Catálogo ULTRAPROBE 401", url: "assets/docs/ultraprobe/ultraprobe-401-brochure.pdf" }] },
  { slug: "ultraprobe-201", nombre: "ULTRAPROBE 201 Grease Caddy", cat: "ultrasonido",
    desc: "Evite las fallas prematuras de los rodamientos: se acabó lubricar a ciegas.",
    img: "assets/img/productos/ultraprobe-201.jpg",
    galeria: ["assets/img/productos/ultraprobe-201-2.jpg", "assets/img/productos/ultraprobe-201-3.jpg", "assets/img/productos/ultraprobe-201-4.jpg", "assets/img/productos/ultraprobe-201-5.jpg"],
    texto: [
      "El Ultraprobe 201 Grease Caddy fue diseñado para mejorar la lubricación por tiempo. Permite al operador lubricar y, al mismo tiempo, controlar los niveles de ultrasonido en los rodamientos, evitando que se lubriquen en exceso.",
      "Gracias a la lubricación basada en la condición, prolonga la vida útil de sus rodamientos y equipos."
    ],
    caracteristicas: [
      "Identifica problemas en los rodamientos",
      "Evita el exceso de lubricación",
      "Supervisa los rodamientos mientras se lubrican",
      "Prolonga la vida de sus equipos",
      "Reduce las horas de trabajo y los costos operativos",
      "Mejora la eficacia del mantenimiento"
    ],
    specs: [
      ["Montaje", "Se adapta directamente a la pistola de engrase, con indicación visual y audible para una lubricación adecuada"],
      ["Construcción", "Carcasa de aluminio"],
      ["Dimensiones", "13,3 x 6,7 x 4,5 cm"],
      ["Temperatura de operación", "0 °C a 60 °C"],
      ["Humedad relativa", "10 a 95 % sin condensación sobre 30 °C"],
      ["Circuito", "SMD, receptor heterodino de estado sólido"],
      ["Transductor", "Piezoeléctrico magnético"],
      ["Respuesta de frecuencia", "Pico centrado en 38 kHz"],
      ["Indicador", "Gráfico de barras LED rojo de 10 segmentos y LED blanco para iluminar el área de inspección"],
      ["Selección de sensibilidad", "Atenuación de precisión de 8 posiciones"],
      ["Batería", "Níquel metal hidruro recargable, con apagado automático a los 5 minutos"],
      ["Auriculares", "Atenuadores de ruido de más de 23 dB, cumplen normas ANSI y OSHA, aptos para casco"],
      ["Adaptador", "Universal, para las graseras convencionales más comunes"],
      ["Peso", "0,45 kg"],
      ["Garantía", "1 año; 5 años con registro de garantía"]
    ],
    docs: [{ nombre: "Catálogo ULTRAPROBE 201", url: "assets/docs/ultraprobe/ultraprobe-201-brochure.pdf" }] },
  { slug: "ultratrak-850s", alias: ["ultra-track-750"], nombre: "ULTRATRAK 850S", cat: "ultrasonido",
    desc: "Sensor analógico inteligente: incorpore el ultrasonido a sus sistemas de medición y automatización.",
    img: "assets/img/productos/ultratrak-850s.jpg",
    galeria: ["assets/img/productos/ultratrak-850s-2.jpg", "assets/img/productos/ultratrak-850s-3.jpg"],
    texto: [
      "El sensor analógico inteligente UltraTrak 850S es un moderno sensor y transmisor de ultrasonido diseñado para detectar fallas en fase inicial en equipos industriales.",
      "Funciona en conjunto con la automatización existente de la planta y se puede utilizar en una gran variedad de aplicaciones, como la lubricación basada en la condición, la detección de fallas en rodamientos, las fugas en válvulas y los problemas en purgadores de vapor."
    ],
    caracteristicas: [
      "Se instala y conecta a PLC, SCADA, DCS u otro sistema de planta en 10 minutos",
      "Ajuste automático de sensibilidad patentado: supervisa continuamente fricción, impactos y turbulencia",
      "Puede emitir alertas automáticas ante fallas de rodamientos o de lubricación",
      "Para lubricación basada en la condición, fallas en rodamientos, fugas en válvulas y purgadores de vapor",
      "Apto para todo tipo de rodamientos a cualquier velocidad, incluso desde 1 RPM",
      "Carcasa de acero inoxidable con protección IP67 y NEMA 6P"
    ],
    specs: [
      ["Tensión de alimentación", "23 a 26 VCC"],
      ["Consumo de corriente", "30 mA CC máximo, típico"],
      ["Corriente de salida", "mA CC, demodulada / heterodinada"],
      ["Respuesta de la salida", "Lineal, de 0 a 100 dB, proporcional a la señal ultrasónica"],
      ["Rango de corriente de salida", "0,500 a 16,280 mA CC; 0,158 mA/dB típico"],
      ["Precisión de la señal", "Inferior a 1 dB de lectura, típico"],
      ["Temperatura ambiente de operación", "-20 °C a 60 °C; rango ampliado -30 °C a 80 °C con cable de alta temperatura"],
      ["Ajuste de sensibilidad", "Automático, a través del rango dinámico de 0 a 100 dB"],
      ["Cable de conexión", "3 hilos con blindaje, conector CBL; varias longitudes disponibles"],
      ["Conector", "CBL para ambientes severos, IP67 y NEMA 6P"],
      ["Carcasa", "Acero inoxidable, resistente al agua y al polvo, IP67 y NEMA 6P"],
      ["Transductor", "Piezoeléctrico"],
      ["Fijación", "Hembra 10/32 en el sensor; incluye macho correspondiente en kit de montaje adhesivo"],
      ["Firmware", "Actualizable"]
    ],
    docs: [{ nombre: "Catálogo ULTRATRAK 850S", url: "assets/docs/ultraprobe/ultratrak-850s-brochure.pdf" }] },
  { slug: "4cast", nombre: "4CAST", cat: "ultrasonido",
    desc: "Sistema fijo de alerta inteligente que monitorea sus rodamientos las 24 horas.",
    img: "assets/img/productos/4cast.jpg",
    galeria: ["assets/img/productos/4cast-2.jpg", "assets/img/productos/4cast-3.jpg"],
    texto: [
      "Ahorre tiempo, proteja sus rodamientos y mejore la fiabilidad de su maquinaria.",
      "4CAST es un sistema fijo de alerta inteligente que monitorea los rodamientos las 24 horas del día, los 7 días de la semana, registrando datos y sonidos. Es ideal para equipos críticos, de difícil acceso y rodamientos de baja velocidad.",
      "Dispone de alarmas de nivel bajo y alto, y envía los datos y las muestras de sonido al software Ultratrend DMS para su análisis."
    ],
    caracteristicas: [
      "Transductores instalados de forma permanente para monitoreo 24/7",
      "Alarmas de nivel bajo y alto",
      "Envía datos y muestras de sonido al software Ultratrend DMS",
      "Muestreo programable en minutos, horas o días",
      "Niveles de alarma personalizables",
      "Informes e intervalos de registro personalizados",
      "Monitorea hasta 4 rodamientos por unidad"
    ],
    specs: [
      ["Carcasa", "Acero inoxidable; 22,8 x 15,24 x 7,62 cm"],
      ["Peso", "2,1 kg"],
      ["Alimentación", "24 V, 1 A"],
      ["Circuito", "Analógico de estado sólido y digital SMD, con compensación de temperatura y verdadero valor RMS"],
      ["Respuesta de frecuencia", "20 a 100 kHz, centrada en 30 kHz"],
      ["Tiempo de respuesta", "Menor a 10 ms"],
      ["Temperatura de operación", "0 °C a 50 °C"],
      ["Transductor", "Piezoeléctrico RAS de acero inoxidable"],
      ["Cable", "BNC a BNC, 7,62 m; hasta 30,48 m a pedido"],
      ["Montaje del transductor", "Rosca hembra 10/32"],
      ["Software", "Ultratrend DMS 6.0 o superior"]
    ],
    docs: [{ nombre: "Catálogo 4CAST", url: "assets/docs/ultraprobe/4cast-catalogo.pdf" }] },
  { slug: "4site", nombre: "4SITE", cat: "ultrasonido",
    desc: "Monitoreo en línea por ultrasonido para equipos eléctricos críticos.",
    img: "assets/img/productos/4site.jpg",
    galeria: ["assets/img/productos/4site-2.jpg"],
    texto: [
      "4SITE es una solución de monitoreo en línea para equipos críticos de transmisión y distribución eléctrica.",
      "Reduce la sobrecarga de datos transmitiendo solo la información optimizada. Escucha de forma continua las primeras señales de arco eléctrico, descarga parcial y efecto corona, que luego se analizan con software espectral."
    ],
    caracteristicas: [
      "Monitoreo en línea 24/7",
      "Inspección más segura y sencilla",
      "Transmite solo los datos que pueden ser indicios tempranos de falla",
      "No invasivo: utiliza ultrasonido transmitido por el aire",
      "Monitorea hasta 4 gabinetes",
      "Detecta efecto corona, descarga parcial, arco eléctrico y vibración mecánica en transformadores"
    ],
    specs: [
      ["Carcasa", "Acero inoxidable; 22,8 x 15,24 x 7,62 cm"],
      ["Peso", "2,1 kg"],
      ["Alimentación", "24 V, 1 A"],
      ["Circuito", "Analógico de estado sólido y digital SMD, con compensación de temperatura y verdadero valor RMS"],
      ["Respuesta de frecuencia", "20 a 100 kHz, centrada en 40 kHz"],
      ["Tiempo de respuesta", "Menor a 10 ms"],
      ["Temperatura de operación", "0 °C a 50 °C"],
      ["Transductor", "Piezoeléctrico RAS de acero inoxidable"],
      ["Cable", "BNC a BNC, 7,62 m; hasta 30,48 m a pedido"],
      ["Montaje del transductor", "Rosca hembra 10/32"],
      ["Software", "Ultratrend DMS 6.0 o superior"]
    ],
    docs: [{ nombre: "Catálogo 4SITE", url: "assets/docs/ultraprobe/4site-catalogo.pdf" }] },
  { slug: "ultratrend-dms", nombre: "Ultratrend DMS", cat: "ultrasonido",
    desc: "Software para registros, informes y alarmas.",
    img: "assets/img/productos/ultratrend-dms.jpg",
    galeria: ["assets/img/productos/ultratrend-dms-2.jpg"],
    texto: [
      "Ultratrend DMS es un software de organización de datos para la creación y mantenimiento de bases de datos que se aplican a todas las aplicaciones básicas realizadas por los modelos Ultraprobe 401, 3000, 9000, 10.000 y 15.000. Los usuarios pueden seleccionar controles genéricos, rodamientos, fugas, válvulas, vapor y aplicaciones eléctricas.",
      "El sistema de administración de datos permite almacenar y organizar los registros, proveer informes, alarmas y gráficos. Los usuarios serán capaces de transmitir datos desde el Ultraprobe a una computadora y viceversa a través de una conexión USB, por tarjeta Compact Flash (Ultraprobe 10.000) o mediante una tarjeta SD (Ultraprobe 401, 10000SD y 15.000).",
      "Licencia y actualización de software gratuita para su Ultraprobe: con su equipo Ultraprobe 3000, 9000, 10000 o 15000 incluimos las licencias y los paquetes de actualización del software de manera gratuita. UE Systems actualiza regularmente su software para ofrecer a nuestros usuarios nuevas características, especialmente en términos de eficiencia de reportes y operación."
    ],
    sinCatalogo: true, sinCotizacion: true, docs: [] },
  { slug: "ue-spectralyzer", nombre: "UE SPECTRALYZER", cat: "ultrasonido",
    desc: "Software analizador de espectro: crea una imagen visual del sonido.",
    img: "assets/img/productos/ue-spectralyzer.jpg",
    galeria: ["assets/img/productos/ue-spectralyzer-2.jpg"],
    texto: [
      "Un analizador de espectro crea una imagen visual de sonido. Este muestra las componentes de amplitud y de frecuencia de un sonido grabado en una pantalla que se parece a la de un osciloscopio (un osciloscopio muestra el tiempo y amplitud).",
      "El límite de frecuencia se ajusta a los parámetros de la tarjeta de sonido del computador. Esto está relacionado con la capacidad de la tasa de muestreo de la tarjeta de sonido. La tasa de muestreo establece cuántas veces por segundo la señal de entrada analógica es muestreada por la tarjeta de sonido.",
      "Licencia y actualización de software gratuita para su Ultraprobe: con su equipo Ultraprobe 3000, 9000, 10000 o 15000 incluimos las licencias y los paquetes de actualización del software de manera gratuita. UE Systems actualiza regularmente su software para ofrecer a nuestros usuarios nuevas características, especialmente en términos de eficiencia de reportes y operación."
    ],
    sinCatalogo: true, sinCotizacion: true, docs: [] },

  // ---------- Análisis de vibración ----------
  { slug: "vibxpert-ii", nombre: "VIBXPERT II", cat: "monitoreo",
    desc: "Recolección de datos, análisis de vibraciones y balanceo en terreno.",
    img: "assets/img/productos/vibxpert-ii.jpg",
    galeria: ["assets/img/productos/vibxpert-ii-4.jpg", "assets/img/productos/vibxpert-ii-5.jpg", "assets/img/productos/vibxpert-ii-6.jpg", "assets/img/productos/vibxpert-ii-2.jpg", "assets/img/productos/vibxpert-ii-3.jpg"],
    texto: [
      "La solución móvil para el monitoreo de la condición de la maquinaria. El VIBXPERT II de PRUFTECHNIK es el paquete móvil para registrar y analizar de forma rápida y confiable los datos de condición de las máquinas. Tras un tiempo de medición muy breve, el estado actual de la máquina se muestra en la pantalla a color y el especialista de mantenimiento puede analizar los datos en terreno. A partir de los datos registrados se pueden leer todos los valores de los distintos modos de valores característicos que son importantes para un análisis exacto de la condición de la máquina.",
      "El equipo se utiliza directamente en terreno junto a la máquina: desde la sala de máquinas hasta el generador diésel de un petrolero, o desde una excavadora de cangilones hasta una turbina hidroeléctrica. Su diseño robusto permite intervenciones tanto rápidas como complejas, ya sea en instalaciones limpias o en ambientes industriales exigentes. VIBXPERT II marca el estándar en el monitoreo móvil de la condición de máquinas e instalaciones.",
      "Además de un análisis de datos confiable, rápido y muy eficaz, el VIBXPERT II también se puede utilizar para el balanceo en operación. Esto lo convierte en el equipo más potente y eficaz del monitoreo de condición móvil. Es compatible con el software de análisis OMNITREND Center de PRUFTECHNIK, lo que permite obtener resultados de análisis muy eficientes y precisos.",
      "Switchbox automático: la solución de alta confiabilidad para rutas. Los datos de calidad son clave para el éxito de un programa de mantenimiento basado en la confiabilidad. Las lecturas de vibración de una ruta deben tomarse siempre exactamente en el mismo lugar, de forma rápida y, a veces, por personal sin experiencia. A diferencia de un switchbox estándar, en el que el operador puede confundir los canales al girar la perilla manualmente, el switchbox automático de PRUFTECHNIK para VIBXPERT II descarta los errores humanos y permite incorporar al programa los puntos de medición de difícil acceso sin exponer al personal a riesgos.",
      "El concepto de PRUFTECHNIK garantiza máxima confiabilidad de los datos de vibración, máxima eficiencia en la recolección rutinaria de datos, máxima seguridad para los operadores y máxima cobertura, con longitud de cable ilimitada gracias a su concepto único de sensores."
    ],
    caracteristicas: [
      "Balanceo en terreno en uno y dos planos",
      "Recolección de datos por rutas",
      "Análisis de vibraciones",
      "Mediciones de aceptación con plantillas de máquinas",
      "Diagnóstico de fallas",
      "Multímetro",
      "Registro de datos",
      "Inspección visual"
    ],
    specs: [
      ["Entradas analógicas de vibración", "2 canales: tensión, corriente, acelerómetro IEPE o CLD"],
      ["Rango de frecuencias", "CC a 51,2 kHz (aceleración desde 0,5 Hz)"],
      ["Rango dinámico", "96 dB (medición) / 136 dB (total)"],
      ["Frecuencia de muestreo", "Hasta 131 kHz por canal"],
      ["Entrada de temperatura", "Termopar tipo K, -50 a +1000 °C"],
      ["Entrada digital", "Pulso / tacómetro: RPM, disparador, keyphasor"],
      ["Pulso de choque", "-10 a 80 dBsv / ±3 dBsv"],
      ["RPM", "10 a 200.000 rpm"],
      ["Norma", "Respuesta en frecuencia según ISO 2954"],
      ["Pantalla", "TFT-LCD retroiluminada, VGA 640 x 480, 262.144 colores"],
      ["Batería", "Ion de litio recargable, 7,2 V / 4,8 Ah (34 Wh); carga en menos de 5 horas"],
      ["Procesador", "ARM de 800 MHz"],
      ["Memoria", "128 MB de RAM; tarjeta CF integrada de 4 GB (2,7 GB para datos del usuario)"],
      ["Interfaces", "USB 2.0, Ethernet, RS 232"],
      ["Dimensiones", "186 x 162 x 52 mm"],
      ["Peso", "Aprox. 1,1 kg"],
      ["Temperatura de operación", "-10 °C a +60 °C"]
    ],
    docs: [{ nombre: "Catálogo VIBXPERT II", url: "assets/docs/vibxpert/vibxpert-ii-catalogo.pdf" }, { nombre: "Datos técnicos VIBXPERT II", url: "assets/docs/vibxpert/vibxpert-ii-datos-tecnicos.pdf" }] },
  { slug: "vibscanner-2", nombre: "VIBSCANNER 2", cat: "monitoreo",
    desc: "Recolector de datos de vibración de alta velocidad, triaxial, con lector RFID y 12 horas de batería.",
    img: "assets/img/productos/vibscanner-2.jpg",
    galeria: ["assets/img/productos/vibscanner-2-4.jpg", "assets/img/productos/vibscanner-2-5.jpg", "assets/img/productos/vibscanner-2-6.jpg", "assets/img/productos/vibscanner-2-2.jpg", "assets/img/productos/vibscanner-2-3.jpg"],
    texto: [
      "Un equipo portátil único con el que incluso personal sin experiencia puede medir de forma fácil y eficaz la vibración de máquinas rotativas. Gracias a su innovador principio de medición y a la adquisición de datos en tres ejes con el sensor triaxial, toda la información relevante del estado de la máquina se registra con solo presionar un botón, a una velocidad de medición que abre dimensiones completamente nuevas.",
      "La interfaz gráfica intuitiva guía al operador durante la ruta para obtener mediciones repetibles y sin errores. El equipo le entrega información exacta sobre el estado de cada punto de medición y el avance de la ruta. Las etiquetas RFID instaladas en los activos permiten ubicar rápidamente la máquina y el punto de medición correctos.",
      "Al terminar la ruta, el paquete de datos se descarga al PC y se puede enviar por correo electrónico al especialista de mantenimiento, quien lo analiza con el software OMNITREND Center. En resumen: medición de vibraciones a alta velocidad sin pérdida de datos ni de calidad, ahorrando mucho tiempo tanto al operador en terreno como al especialista."
    ],
    caracteristicas: [
      "Recolección de datos rápida y completa, hasta cuatro veces más rápida que el estándar de la industria",
      "Mínima capacitación requerida gracias a su interfaz gráfica intuitiva",
      "Mínimo tiempo en la máquina gracias al procesamiento digital de datos en paralelo",
      "Adquisición de datos triaxial real: un solo punto de medición en lugar de tres",
      "Buscador de RPM: determina la velocidad de giro exacta a partir de la señal medida",
      "Pantalla táctil resistente a golpes, de alto contraste y compatible con guantes",
      "Lector RFID para ubicar fácilmente cada punto de medición",
      "Estroboscopio integrado para determinar la velocidad de rotación"
    ],
    specs: [
      ["Canales de medición", "3 canales analógicos sincrónicos (X/Y/Z)"],
      ["Canal Z (0 a 50 kHz)", "-20 a +20 V, impedancia de entrada 78 kOhm; IEPE; Current Linedrive"],
      ["Canales X/Y (0 a 10 kHz)", "-20 a +20 V, impedancia de entrada 78 kOhm; IEPE"],
      ["Rango dinámico", "109,5 dB (total)"],
      ["Frecuencia de muestreo", "Hasta 131 kHz por canal"],
      ["Procesamiento de señal", "3 convertidores A/D de 24 bits"],
      ["Rango de medición / precisión", "Aceleración de vibración: según el sensor utilizado; pulso de choque: -10 dBsv a 80 dBsv ± 2 dBsv"],
      ["Norma", "DIN ISO 2954:2012"],
      ["Pantalla", "Táctil capacitiva de 10,9 cm, 16 millones de colores, multitáctil y compatible con guantes"],
      ["Batería", "Ion de litio recargable, 7,2 V, 72 Wh"],
      ["Tiempo de carga típico", "5,0 h (0 a 100 %); 3,5 h (0 a 80 %) a 25 °C"],
      ["Autonomía típica", "12 h de operación continua (batería al 100 %)"],
      ["Procesador", "ARM A9 de cuatro núcleos, 1 GHz"],
      ["Memoria", "Tarjeta microSD de 32 GB para datos de medición; 2 GB de RAM"],
      ["Conectividad", "USB 2.0; WiFi IEEE 802.11a/b/g/n/ac con seguridad WPA2"],
      ["RFID", "Lector para transponder PRÜFTECHNIK ALI 50.628-25; ISO 14443a e ISO 15693; distancia de lectura 2 a 3 cm"],
      ["Estroboscopio", "0,1 a 1000 Hz; resolución 0,06 1/min"],
      ["Dimensiones", "203 x 143 x 76 mm"],
      ["Peso", "Aprox. 1,0 kg"],
      ["Grado de protección", "IP55"],
      ["Temperatura", "Operación: -10 °C a +50 °C; almacenamiento: -20 °C a +60 °C"],
      ["Humedad del aire", "0 a 90 %, sin condensación"],
      ["Certificaciones", "CE, RoHS, FCC, FCC/IC"]
    ],
    docs: [{ nombre: "Catálogo VIBSCANNER 2", url: "assets/docs/vibscanner/vibscanner-2-catalogo.pdf" }], destacado: true },
  { slug: "vibscanner-2-ex", nombre: "VIBSCANNER 2 EX", cat: "monitoreo",
    desc: "El colector de datos inteligente diseñado para trabajos de mantenimiento basados en rutas dentro de atmósferas potencialmente explosivas.",
    img: "assets/img/productos/vibscanner-2-ex.jpg",
    galeria: ["assets/img/productos/vibscanner-2-ex-2.jpg", "assets/img/productos/vibscanner-2-ex-3.jpg", "assets/img/productos/vibscanner-2-ex-4.jpg", "assets/img/productos/vibscanner-2-ex-5.jpg"],
    texto: [
      "VIBSCANNER 2 EX realiza de forma segura el registro de datos de vibraciones en atmósferas potencialmente explosivas."
    ],
    caracteristicas: [
      "Certificado: II 3G Ex ec [ic] IIC T4 Gc y II 3D Ex tc [ic] IIIB T135°C Dc. Autorizado para zona 2 y 22 de ATEX",
      "Recopilación rápida y exhaustiva de datos",
      "No se requiere capacitación, gracias a una interfaz gráfica de usuario intuitiva",
      "Mínimo tiempo de permanencia en la máquina, debido al procesamiento paralelo de datos digitales",
      "Adquisición de datos triaxiales reales",
      "El buscador de RPM genera una rápida determinación de RPM basada en la señal",
      "Pantalla táctil: a prueba de golpes, de alto contraste, habilitada para guantes"
    ],
    docs: [{ nombre: "Catálogo VIBSCANNER 2 EX", url: "assets/docs/vibscanner/vibscanner-2-ex-catalogo.pdf" }] },
  { slug: "vibxpert-3-balancer", alias: ["vibxpert-ii-balancer"], nombre: "VIBXPERT 3 Balancer", cat: "monitoreo",
    desc: "Herramienta inteligente de balanceo en terreno de última generación.",
    img: "assets/img/productos/vibxpert-3-balancer.jpg",
    galeria: ["assets/img/productos/vibxpert-3-balancer-2.jpg", "assets/img/productos/vibxpert-3-balancer-3.jpg", "assets/img/productos/vibxpert-3-balancer-4.jpg", "assets/img/productos/vibxpert-3-balancer-5.jpg"],
    texto: [
      "La solución móvil para el monitoreo de la condición de la maquinaria. El VIBXPERT 3 Balancer es una herramienta inteligente y avanzada de balanceo en terreno y monitoreo de condición, que permite corregir fallas de desbalanceo de forma rápida y eficaz.",
      "El resultado es un mayor tiempo de operación de los activos en su máximo rendimiento, un uso más eficaz de los recursos y un mayor valor para el negocio.",
      "La solución de balanceo en terreno de nueva generación. El desbalanceo, producto de una distribución desigual de la masa alrededor de un eje de rotación, es la principal causa de paradas imprevistas y daños costosos. Hoy las máquinas operan a velocidades variables, a veces cerca de su capacidad de diseño, lo que aumenta el riesgo de vibración resonante. Las máquinas balanceadas reducen ese riesgo. El VIBXPERT 3 Balancer ofrece una experiencia muy eficiente y centrada en el usuario, resultados de balanceo más rápidos con mejor información y una detección de fallas mejorada en los activos rotativos.",
      "Plantillas de máquinas: cuenta con una interfaz interactiva con plantillas de máquinas preconfiguradas y personalizables, que reducen la complejidad del proceso de balanceo.",
      "Procesamiento moderno de datos: sus cálculos optimizados por software a partir de los datos brutos del sensor permiten mediciones más rápidas e información completa durante el balanceo, incluidos niveles globales de vibración, espectros FFT, fase y forma de onda en el tiempo.",
      "Medición en 6 canales: mejora la detección de fallas mediante la medición sincrónica de 6 canales, lo que permite minimizar los niveles globales de vibración simultáneamente en todos los puntos de medición de la máquina.",
      "Informes de balanceo mejorados: incluyen toda la información necesaria, como niveles globales de vibración, gráficos espectrales, diagramas polares y detalles de la máquina, entre otros."
    ],
    caracTitulo: "Con el VIBXPERT 3 Balancer usted puede",
    caracteristicas: [
      "Aumentar la confiabilidad de su maquinaria reduciendo los niveles excesivos de vibración",
      "Mejorar la seguridad reduciendo los posibles riesgos de los equipos",
      "Aumentar la disponibilidad identificando y corrigiendo el desbalanceo a tiempo",
      "Ayudar a cumplir las normas de la industria y los requisitos regulatorios",
      "Mejorar la eficiencia energética de la maquinaria rotativa, con el consiguiente ahorro de costos",
      "Maximizar la eficiencia, calidad y precisión de los trabajos de balanceo en terreno",
      "Trabajar todo el día: batería para una jornada completa de 8 horas",
      "Operar en ambientes exigentes: diseño resistente a golpes y caídas, pantalla resistente a rayones y protección IP65"
    ],
    specs: [
      ["Canales de medición", "6 canales analógicos sincrónicos y 2 entradas de disparo"],
      ["Canales 1 a 6 (0 a 50 kHz)", "-20 a +20 V, impedancia de entrada 78 kOhm; IEPE; Linedrive"],
      ["Rango dinámico", "108 dB (total)"],
      ["Frecuencia de muestreo", "Hasta 131 kHz por canal"],
      ["Procesamiento de señal", "6 convertidores A/D de 24 bits"],
      ["Rango de medición / precisión", "Aceleración de vibración: según el sensor utilizado; pulso de choque: -10 dBsv a 80 dBsv ± 2 dBsv"],
      ["RPM", "10 a 120.000 rpm"],
      ["Norma", "DIN ISO 2954:2012"],
      ["Pantalla", "Táctil capacitiva de 256 mm, 1280 x 800 píxeles, multitáctil y compatible con guantes"],
      ["Batería", "Ion de litio recargable, 7,2 V, 72 Wh"],
      ["Autonomía típica", "8 horas"],
      ["Procesador", "ARM 4 x Cortex-A53, 1,6 GHz"],
      ["Memoria", "Tarjeta microSD de 256 GB para datos de medición; 4 GB instalados de forma permanente"],
      ["Conectividad", "USB tipo C; WiFi IEEE 802.11a/b/g/n/ac; Bluetooth"],
      ["RFID", "Lector para transponder PRÜFTECHNIK ALI 50.628-25; ISO 14443a e ISO 15693"],
      ["Estroboscopio", "0,1 a 1000 Hz; resolución 0,06 1/min"],
      ["Cámara", "13 MP con autoenfoque"],
      ["Dimensiones", "326 x 210 x 56 mm"],
      ["Peso", "2,2 kg"],
      ["Grado de protección", "IP65"],
      ["Temperatura", "Operación: -10 °C a +50 °C; almacenamiento: -20 °C a +60 °C"],
      ["Certificaciones", "CE, RoHS, FCC, FCC/IC, UKCA"]
    ],
    docs: [{ nombre: "Datos técnicos VIBXPERT 3 Balancer", url: "assets/docs/vibxpert/vibxpert-3-balancer-datos-tecnicos.pdf" }] },
  { slug: "vibguard-iiot", nombre: "VIBGUARD IIoT", cat: "monitoreo",
    desc: "Monitoreo y diagnóstico de condición en línea, con exploración rápida sincronizada de 20 canales.",
    img: "assets/img/productos/vibguard-iiot.jpg",
    galeria: ["assets/img/productos/vibguard-iiot-2.jpg", "assets/img/productos/vibguard-iiot-3.jpg"],
    texto: [
      "VIBGUARD IIoT está disponible con 16 o 20 canales de medición, los cuales se muestrean en paralelo o de manera sincrónica; ello permite que incluso los equipos más complejos puedan monitorizarse de manera continua y protegerse frente a paradas no planificadas.",
      "VIBGUARD IIoT funciona de manera autónoma y realiza tareas de medición automáticamente. Los datos de medición, como la señal de tiempo, valor característico, espectro FFT, trayectoria cinética de ondas (órbitas) o el par motor se procesan en paralelo y prácticamente en tiempo real; asimismo, dichos datos pueden correlacionarse con el proceso de producción en curso. La rapidez con que procesa los datos convierte a VIBGUARD IIoT en el equipo perfecto de monitorización y diagnóstico para sistemas con ciclos cortos de funcionamiento, como grúas, máquinas-herramientas o prensas, o para máquinas con procesos muy dinámicos, aerogeneradores o transportadores de cadena.",
      "VIBGUARD IIoT también puede monitorizar cualquier tipo de ventilador o bomba críticos de una manera sencilla, pero eficaz.",
      "VIBGUARD IIoT mide señales de tiempo, valores globales, espectros FFT, impulso de choque, órbitas y muchos otros parámetros en 16 o 20 canales paralelos para prácticamente todo tipo de entradas de señal. La vibración, tacómetro/pulso, temperatura y cualquier otro dato relevante de diagnóstico, como el par motor, se procesan y pueden correlacionarse con el proceso de fabricación en curso."
    ],
    caracTitulo: "Exploración rápida sincronizada de 20 canales",
    caracteristicas: [
      "Considera hasta 6 estados de funcionamiento",
      "Monitoreo continuo para instalaciones con muchos parámetros de influencia y comportamiento de movimiento altamente dinámico",
      "Diferentes variantes de canal para ICP, Linedrive y voltaje",
      "Distintas variantes de montaje: carcasa protectora IP 65 o montaje en armario de distribución",
      "Reducción de datos inteligente",
      "Solución compatible con Wi-Fi",
      "Con protocolo MQTT para una supervisión a distancia del estado de las instalaciones desde cualquier lugar del mundo",
      "Totalmente compatible con el Internet industrial de las cosas"
    ],
    docs: [{ nombre: "Catálogo VIBGUARD", url: "assets/docs/vibguard/vibguard-catalogo.pdf" }, { nombre: "Datos técnicos VIBGUARD IIoT", url: "assets/docs/vibguard/vibguard-iiot-datos-tecnicos.pdf" }], destacado: true },
  { slug: "vibguard-compact", nombre: "VIBGUARD compact", cat: "monitoreo",
    desc: "Monitoreo en línea para grupos de máquinas individuales.",
    img: "assets/img/productos/vibguard-compact.jpg",
    galeria: ["assets/img/productos/vibguard-compact-2.jpg", "assets/img/productos/vibguard-compact-3.jpg", "assets/img/productos/vibguard-compact-4.jpg"],
    texto: [
      "VIBGUARD compact ofrece seis canales de medición para monitoreo continuo y es ideal para equipos rápidos y altamente dinámicos. En particular, satisface los requisitos de activos críticos caracterizados por alta disponibilidad, alto valor agregado, accionamientos complejos y condiciones de operación cambiantes.",
      "Ya sea preinstalado en una carcasa compacta IP65 o como módulo para armario eléctrico, VIBGUARD compact es perfecto para el monitoreo diagnóstico de la condición de extrusoras individuales, grandes ventiladores, bombas multifásicas o de vacío, turbocompresores, husillos de fresado o centrífugas.",
      "Los seis canales de medición son entradas analógicas altamente dinámicas y pueden equiparse con sensores de vibración ICP estándar o con señales de tensión para variables de proceso. Entregan datos de diagnóstico en profundidad, como señales de tiempo o de envolvente, y hasta 6 valores característicos, como la vibración o la condición del rodamiento.",
      "El registrador inteligente de eventos almacena los resultados relevantes de forma continua y completamente automática, y proporciona la base para un diagnóstico completo de la máquina. Su protocolo MQTT permite una integración fluida en cualquier entorno de fabricación IIoT, con paquetes de datos livianos y una transferencia de datos altamente segura."
    ],
    caracteristicas: [
      "Monitoreo de la condición de activos críticos altamente dinámicos",
      "Ideal para extrusoras, centrífugas, turbocompresores, bombas de vacío y más",
      "Solución IIoT inteligente y sencilla para mantenimiento predictivo",
      "Hub Wi-Fi disponible",
      "Almacenamiento de tendencias de valores característicos con reducción de datos ajustable y registro inteligente de eventos",
      "Soluciones de instalación individuales, incluidas carcasas IP65",
      "Actualizaciones de software gratuitas"
    ],
    specs: [
      ["Módulo de sistema", "VIB 7.900"],
      ["Entrada analógica", "6 canales sincrónicos, U/IEPE seleccionable"],
      ["Tipos de sensores", "Sensores de tensión / sensores IEPE"],
      ["Entrada de tacómetro / pulso", "Entrada de frecuencia ±30 V; umbral ±30 V CC (2,5 V por defecto)"],
      ["Entrada digital", "Optoacoplada, -3 V a +30 V; DIN EN 61131-2, 24 V CC Tipo I y II"],
      ["Salida digital", "Cierre de relé 30 V CC / 30 V CA / 2 A"],
      ["Salida de sistema OK", "Apertura de relé 30 V CC / 30 V CA / 2 A"],
      ["Ethernet", "100 Mbit, half duplex"],
      ["Puerto serie", "RS232, 115.200 baudios"],
      ["Protocolos", "Modbus TCP"],
      ["Rango dinámico", "110 dB a 24 bit"],
      ["Velocidad de muestreo", "131 kHz / 50 kHz de ancho de banda"],
      ["Líneas FFT", "6.400 (estándar), 102.400 (análisis)"],
      ["Rango de medición", "±24 V"],
      ["Temperatura ambiente", "-20 °C a +70 °C (operación); -40 °C a +80 °C (almacenamiento)"],
      ["Humedad relativa", "Máx. 95 % a 25 °C, sin condensación"],
      ["Alimentación", "24 ±6 V CC / 0,25 A"]
    ],
    docs: [{ nombre: "Catálogo VIBGUARD compact", url: "assets/docs/vibguard/vibguard-compact-catalogo.pdf" }, { nombre: "Datos técnicos VIBGUARD compact", url: "assets/docs/vibguard/vibguard-compact-datos-tecnicos.pdf" }] },
  { slug: "vibrex", nombre: "VIBREX", cat: "monitoreo",
    desc: "Eficaz, sencillo, económico: monitoreo de protección de máquinas para uno o dos puntos de medición.",
    img: "assets/img/productos/vibrex.jpg",
    galeria: ["assets/img/productos/vibrex-2.jpg", "assets/img/productos/vibrex-3.jpg", "assets/img/productos/vibrex-4.jpg"],
    texto: [
      "Esta unidad de monitoreo autónoma y flexible para uno o dos puntos de medición garantiza una alta disponibilidad de la instalación y una producción segura.",
      "VIBREX muestra que un monitoreo en línea personalizado no tiene que ser caro. Su estructura modular permite una adaptación óptima a casi cualquier aplicación en terreno. Para una evaluación confiable del estado de la máquina se pueden medir las señales de rodamientos y de vibraciones de máquina a través de uno o dos canales.",
      "VIBREX es modular y puede instalarse en todas las máquinas convencionales, como bombas, motores, aireadores, agitadores y refinadores.",
      "Los relés con retardo de conexión ajustable convierten a VIBREX en un sistema versátil de protección de máquinas. La conexión al control de la máquina (PLC) puede realizarse fácilmente mediante las salidas de 4-20 mA, y las salidas de tensión permiten realizar análisis de señales con un equipo de medición portátil, como el VIBXPERT."
    ],
    caracteristicas: [
      "Monitoreo de protección de máquinas autónomo",
      "Fácil instalación",
      "Supervisión combinada del estado de vibraciones y de rodamientos",
      "Monitoreo de vibraciones conforme a la norma ISO",
      "Ideal para bombas",
      "Salidas de relé sin potencial",
      "Versiones ATEX opcionales"
    ],
    specs: [
      ["Ranuras", "1 o 2 módulos"],
      ["Entradas", "2 acelerómetros CLD"],
      ["Salidas por módulo", "1 relé de alarma; 1 relé OK de autodiagnóstico / advertencia; 1 salida analógica 4-20 mA; 1 salida de tensión (mV) para análisis de señal"],
      ["Capacidad de conmutación", "Máximo 3 A a 250 V CA"],
      ["Modos de operación", "Estado de rodamientos y vibración combinados (1 o 2 canales); solo rodamientos o solo vibración (1 o 2 canales)"],
      ["Alimentación", "CA: 115 / 230 V, 6 VA, 50/60 Hz; CC: 24 V, menos de 300 mA"],
      ["Protección contra sobrecarga", "Fusible térmico en el transformador y fusible de resistencia (160 mA, acción lenta)"],
      ["Salida de señal (mV)", "Señal directa del sensor (con buffer, 100 Ohm)"],
      ["Temperatura de operación", "-10 °C a 60 °C"],
      ["Grado de protección", "IP 65"],
      ["Límite de vibración", "Menor a 50 m/s² (frecuencia central 60 Hz, ancho de banda 100 Hz)"],
      ["Carcasa", "Policarbonato (Makrolon) con tapa transparente, clase de protección II"],
      ["Dimensiones", "200 x 120 x 77 mm"]
    ],
    docs: [{ nombre: "Catálogo VIBREX", url: "assets/docs/vibrex/vibrex-catalogo.pdf" }, { nombre: "Datos técnicos VIBREX", url: "assets/docs/vibrex/vibrex-datos-tecnicos.pdf" }] },
  { slug: "vibrotector", nombre: "VIBROTECTOR", cat: "monitoreo",
    desc: "Transmisores de vibración para una protección eficiente de la máquina.",
    img: "assets/img/productos/vibrotector-4.jpg",
    galeria: ["assets/img/productos/vibrotector.jpg", "assets/img/productos/vibrotector-2.jpg", "assets/img/productos/vibrotector-3.jpg", "assets/img/productos/vibrotector-5.jpg"],
    texto: [
      "VIBROTECTOR es un transmisor de vibraciones robusto y de fácil instalación con el cual puede optimizar la disponibilidad de sus máquinas.",
      "Saber exactamente cuándo debe desconectarse una máquina puede evitar averías inesperadas, ahorrando así tiempo y dinero. VIBROTECTOR es el transmisor ideal para el monitoreo de vibraciones en máquinas que funcionan bajo condiciones de servicio más o menos constantes, tales como aireadores, ventiladores, bombas o motores eléctricos.",
      "VIBROTECTOR detecta las vibraciones de las máquinas por banda ancha y transfiere el valor total resultante como nivel de corriente (4-20 mA) al control de proceso conectado. En caso de sobrepasar el valor límite, se activa una alarma para el personal de mantenimiento y, en caso necesario, se desconecta la máquina antes de que se produzcan daños.",
      "VIBROTECTOR tiene una carcasa robusta de acero inoxidable y está disponible también para atmósferas potencialmente explosivas."
    ],
    caracteristicas: [
      "Monitoreo de vibraciones continuo",
      "No requiere hardware adicional",
      "Costos de instalación bajos",
      "Integración fácil en sistemas de control",
      "Estructura robusta y compacta",
      "Salida 4-20 mA",
      "Cumple con ISO 10816-3 e ISO 10816-7",
      "Certificación ATEX e IECEx para Zona 1/21 (opcional)"
    ],
    specs: [
      ["Referencia", "VIB 5.721 (N° 6002355)"],
      ["Señal de salida", "Nivel de corriente 4-20 mA"],
      ["Rango de medición (RMS)", "Hasta 20 mm/s"],
      ["Precisión", "±5 %, nominal 80 Hz a 22 °C"],
      ["Rango de frecuencia", "10 Hz a 1 kHz"],
      ["Rango de temperatura", "-25 °C a 120 °C"],
      ["Alimentación", "24 V CC (±5 %), a través del lazo de corriente"],
      ["Resistencia del lazo", "90 a 600 Ohm"],
      ["Aislamiento de la carcasa", "Mayor a 10⁶ Ohm a 500 V"],
      ["Material de la carcasa", "Acero inoxidable 1.4404"],
      ["Grado de protección", "IP68"],
      ["Montaje", "Tuerca hexagonal M8 para montaje roscado"],
      ["Conexión", "Cable de 2 pines (Cannon, MIL-C5015)"],
      ["Límite de impacto", "Menor a 50 km/s²"],
      ["Peso", "100 g"],
      ["Dimensiones", "Alto 57 mm, diámetro 22 mm, entre caras 22 mm"],
      ["Certificaciones", "CE, RoHS, REACH, UKCA"]
    ],
    docs: [{ nombre: "Datos técnicos VIBROTECTOR", url: "assets/docs/vibrex/vibrotector-datos-tecnicos.pdf" }] },
  { slug: "omnitrend-center", nombre: "OMNITREND Center", cat: "monitoreo",
    desc: "Software principal para los instrumentos portátiles de vibración.",
    img: "assets/img/productos/omnitrend-center-2.jpg",
    galeria: ["assets/img/productos/omnitrend-center.jpg", "assets/img/productos/omnitrend-center-3.jpg", "assets/img/productos/omnitrend-center-4.jpg", "assets/img/productos/omnitrend-center-5.jpg"],
    texto: [
      "OMNITREND Center es el software principal de los instrumentos portátiles de medición de vibraciones y de los sistemas de monitoreo de condición en línea de PRUFTECHNIK. Configuración sencilla de las mediciones, gestión centralizada de los datos, archivo estructurado, potentes herramientas de análisis y generación de informes: todas las funciones que usted necesita, agrupadas en una sola plataforma de software intuitiva y tan fácil de usar que la curva de aprendizaje se reduce drásticamente.",
      "OMNITREND Center está disponible para entornos monousuario o multiusuario. Con su estructura en árbol para la gestión de instalaciones, usted puede orientarse rápidamente entre las mediciones. Su interfaz resultará muy cómoda para los analistas de vibraciones gracias a herramientas de diagnóstico avanzado fáciles de usar; además, los marcadores de frecuencia se configuran automáticamente, lo que permite analizar en profundidad el estado de las máquinas con mayor rapidez. El sistema dinámico de alarmas por banda de valores globales, los diagramas en cascada de FFT, los algoritmos estadísticos para el pronóstico de tendencias y el suavizado de tendencias son solo algunas de sus características destacadas.",
      "Su avanzada herramienta interactiva de generación de informes es la forma perfecta de compartir hallazgos con los departamentos correspondientes, y permite el posprocesamiento por terceros o la integración con software CMMS."
    ],
    caracTitulo: "La herramienta de software perfecta para los analistas de vibraciones",
    caracteristicas: [
      "Sencillo ajuste gráfico inicial de las máquinas",
      "Numerosas plantillas de máquinas estándar",
      "Configuración centralizada de las tareas y las rutas",
      "Vista general clara y visualización del estado de las instalaciones monitoreadas",
      "Herramientas prácticas de análisis",
      "Informes interactivos en formato HTML",
      "Compatibilidad avanzada con Modbus para una comunicación perfecta con los PLC"
    ],
    docs: [{ nombre: "Catálogo OMNITREND Center", url: "assets/docs/omnitrend/omnitrend-center-catalogo.pdf" }, { nombre: "Requisitos del sistema OMNITREND Center", url: "assets/docs/omnitrend/omnitrend-center-requisitos.pdf" }] },

  // ---------- Termografía ----------
  {"slug": "serie-eco", "alias": ["serie-e"], "sub": "nivel-eco", "nombre": "Serie Eco", "cat": "termografia", "desc": "Cámara termográfica de entrada, sorprendentemente asequible: SuperIR 240 × 240, de -20 °C a 550 °C y hasta 11 horas de batería.", "img": "assets/img/productos/hikmicro-serie-eco.jpg", "galeria": ["assets/img/productos/hikmicro-serie-eco-2.jpg", "assets/img/productos/hikmicro-serie-eco-3.jpg", "assets/img/productos/hikmicro-serie-eco-4.jpg", "assets/img/productos/hikmicro-serie-eco-5.jpg", "assets/img/productos/hikmicro-serie-eco-6.jpg", "assets/img/productos/hikmicro-serie-eco-resistente.jpg", "assets/img/productos/hikmicro-serie-eco-medicion.jpg"], "texto": ["Las HIKMICRO Eco y Eco-V llevan la termografía a un precio accesible. Gracias a la tecnología SuperIR, la resolución térmica de 96 × 96 (9.216 píxeles) se mejora a 240 × 240 (57.600 píxeles) en la visualización en directo y en las fotografías, con una frecuencia de imagen de 25 Hz.", "Su objetivo gran angular de 50° permite explorar grandes áreas rápidamente para encontrar infiltraciones de aire, fugas de agua y problemas de aislamiento. Mide temperaturas de -20 °C a 550 °C con una precisión de ±2 °C o ±2 % de la lectura, y sigue automáticamente los puntos máximo, mínimo y central.", "La Eco-V suma una cámara visual para alternar entre los modos térmico, visual y fusión, y guarda la imagen térmica y la visual con un solo clic. Ambas tienen protección IP54, resisten caídas de 2 m y cuentan con 3 años de garantía."], "caracTitulo": "Características de la Serie Eco", "caracteristicas": ["SuperIR: mejora la imagen de 96 × 96 a 240 × 240 en vivo y en las fotos capturadas.", "Cámara dual en la Eco-V: modos térmico, visual y fusión con cámara visual de 0,3 MP.", "Objetivo gran angular de 50° para inspeccionar grandes superficies.", "Medición de -20 °C a 550 °C con precisión de ±2 °C o ±2 %.", "Seguimiento automático de los puntos máximo, mínimo y central en pantalla completa.", "Modos SuperScene: fugas de agua, aislamiento, calefacción por suelo radiante, fallas eléctricas y paneles solares.", "Batería de iones de litio de 3350 mAh: hasta 11 horas (Eco) u 8 horas (Eco-V) de uso continuo.", "Puntero láser que muestra el punto central en el objeto real.", "7 paletas de colores, incluida la paleta de alarma.", "IP54, resistente a caídas de 2 m y 3 años de garantía."], "specsColumnas": ["Eco", "Eco-V"], "specs": [["Resolución infrarroja", "96 × 96 (9.216 píxeles)", "96 × 96 (9.216 píxeles)"], ["SuperIR", "240 × 240, en imágenes capturadas y en vivo", "240 × 240, en imágenes capturadas y en vivo"], ["Sensibilidad térmica (NETD)", "< 50 mK (a 25 °C, F#1.0)", "< 50 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "25 Hz", "25 Hz"], ["Tamaño de píxel", "12 μm", "12 μm"], ["Rango espectral", "7,5 a 14 μm", "7,5 a 14 μm"], ["Distancia focal", "1,35 mm, F1.0", "1,35 mm, F1.0"], ["Campo de visión", "50° × 50°", "50° × 50°"], ["Resolución espacial (IFOV)", "8,89 mrad", "8,89 mrad"], ["Enfoque", "Fijo (sin enfoque)", "Fijo (sin enfoque)"], ["Relación distancia:punto (D:S)", "112:1", "112:1"], ["Distancia mínima de enfoque", "0,1 m", "0,1 m"], ["Cámara visual", "No", "640 × 480 (0,3 MP)"], ["Pantalla", "LCD de 2,4\", 240 × 320", "LCD de 2,4\", 240 × 320"], ["Modos de imagen", "Térmico", "Térmico, visual y fusión"], ["Paletas", "Blanco caliente, negro caliente, arcoíris, hierro, rojo caliente, fusión y azul-amarillo", "Blanco caliente, negro caliente, arcoíris, hierro, rojo caliente, fusión y azul-amarillo"], ["Rango de temperatura", "-20 a 150 °C y 100 a 550 °C", "-20 a 150 °C y 100 a 550 °C"], ["Precisión", "Máx. ±2 °C o ±2 % (ambiente de 25 °C, objeto sobre 0 °C)", "Máx. ±2 °C o ±2 % (ambiente de 25 °C, objeto sobre 0 °C)"], ["Nivel y ganancia", "Automático y manual", "Automático y manual"], ["Medición", "Modo termómetro; punto central, máximo y mínimo", "Modo termómetro; punto central, máximo y mínimo"], ["Alarmas", "Sobre y bajo umbral", "Sobre y bajo umbral"], ["Almacenamiento", "Memoria interna de 4 GB", "Memoria interna de 4 GB"], ["Capacidad", "Hasta 17.000 imágenes; video MP4 aprox. 11 h", "Hasta 17.000 imágenes; video MP4 aprox. 11 h"], ["Conectividad", "USB tipo C (transmisión por UVC)", "USB tipo C (transmisión por UVC)"], ["Batería", "Iones de litio recargable, aprox. 11 horas", "Iones de litio recargable, aprox. 8 horas"], ["Tiempo de carga", "Aprox. 3 horas", "Aprox. 3 horas"], ["Puntero láser", "Sí, clase II", "Sí, clase II"], ["Protección", "IP54, resistente a caídas de 2 m", "IP54, resistente a caídas de 2 m"], ["Temperatura de operación", "-10 °C a 50 °C", "-10 °C a 50 °C"], ["Peso", "Aprox. 290 g", "Aprox. 290 g"], ["Dimensiones", "196 × 117 × 59 mm", "196 × 117 × 59 mm"], ["Montaje para trípode", "UNC 1/4\"-20", "UNC 1/4\"-20"], ["Garantía", "3 años", "3 años"]], "incluye": ["Cámara termográfica", "Cable USB-A/C a USB-C dos en uno", "Correa de muñeca", "Certificado de calibración", "Guía de inicio rápido impresa"], "docs": [{"nombre": "Hoja de datos Eco", "url": "assets/docs/hikmicro/hikmicro-eco-hoja-de-datos.pdf"}, {"nombre": "Hoja de datos Eco-V", "url": "assets/docs/hikmicro/hikmicro-eco-v-hoja-de-datos.pdf"}, {"nombre": "Flyer Serie Eco", "url": "assets/docs/hikmicro/hikmicro-serie-eco-flyer.pdf"}]},
  {"slug": "serie-pocket", "sub": "nivel-eco", "nombre": "Serie Pocket", "cat": "termografia", "desc": "Cámara termográfica de bolsillo de altas prestaciones para profesionales: 256 × 192, de -20 °C a 400 °C y solo 218 g.", "img": "", "texto": ["La HIKMICRO Pocket2 está diseñada con un detector VOx altamente sensible (NETD < 40 mK) y una resolución de 256 × 192 (49.152 píxeles). Con una frecuencia de imagen de 25 Hz y los algoritmos de mejora de imagen en tiempo real SuperIR, entrega una visión térmica clara y detallada.", "Es una herramienta esencial para localizar averías rápidamente en climatización, electricidad y mecánica. Identifica las temperaturas central, máxima y mínima, y alerta al instante cuando se superan los umbrales definidos, mejorando la seguridad y reduciendo el tiempo de inactividad.", "Su tamaño compacto y forma ergonómica la hacen perfecta para llevar en el bolsillo o la mochila. Con protección IP54, resistencia a caídas de 2 m y linterna LED incorporada, trabaja sin preocupaciones en entornos difíciles."], "caracTitulo": "Características de la Serie Pocket", "caracteristicas": ["Detector VOx de 256 × 192 con NETD < 40 mK, 25 Hz y SuperIR en imágenes capturadas y en vivo.", "Cámara visual de 8 MP y 5 modos de imagen: térmico, visual, PIP, fusión y blending; guarda la imagen térmica y la visual con un solo clic.", "Pantalla táctil LCD de 3,5\" (640 × 480) con autorrotación y nivel y ganancia en 1 toque.", "Rango de -20 °C a 400 °C con precisión de ±2 °C o ±2 % de la lectura.", "Ajuste de emisividad, distancia y rango de temperatura para mediciones más precisas.", "Alarmas de temperatura con aviso visual y sonoro.", "Modos SuperScene: fugas de agua, aislamiento, condensación, calefacción por suelo radiante, fallas eléctricas, macro y paneles solares.", "Campo de visión amplio de 50° × 37,2° y zoom digital continuo de 1x a 4x.", "Modo macro con lente de clip adicional y soporte de sobremesa: detalles de hasta 100 micras en placas y componentes.", "Memoria interna de 64 GB: aprox. 80.000 imágenes y 310 horas de video MP4.", "Notas de texto, escaneo de códigos QR y captura automática a intervalos.", "App HIKMICRO Viewer vía Wi-Fi y software HIKMICRO Analyzer para PC gratuitos.", "IP54, resistente a caídas de 2 m y linterna LED incorporada."], "specs": [["Modelo", "Pocket2"], ["Resolución infrarroja", "256 × 192 (49.152 píxeles)"], ["Sensibilidad térmica (NETD)", "< 40 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "25 Hz"], ["Tamaño de píxel", "12 μm"], ["Rango espectral", "7,5 a 14 μm"], ["Distancia focal", "3,5 mm, F1.1"], ["Campo de visión", "50° × 37,2°"], ["Resolución espacial (IFOV)", "3,43 mrad"], ["Enfoque", "Fijo (sin enfoque)"], ["Relación distancia:punto (D:S)", "45:1"], ["Distancia mínima de enfoque", "0,3 m"], ["SuperIR", "Sí, en imágenes capturadas y en vivo"], ["Cámara visual", "8 MP (3264 × 2448)"], ["Pantalla", "Táctil LCD de 3,5\", 640 × 480, con autorrotación"], ["Zoom digital", "1x a 4x continuo"], ["Modos de imagen", "Térmico, visual, fusión, PIP y blending"], ["Paletas", "Blanco caliente, negro caliente, arcoíris, hierro, rojo caliente, fusión, lluvia y azul-rojo"], ["Rango de temperatura", "-20 a 150 °C y 100 a 400 °C"], ["Precisión", "Máx. ±2 °C o ±2 % (ambiente de 15 a 35 °C, objeto sobre 0 °C)"], ["Nivel y ganancia", "Automático, manual y 1 toque en pantalla táctil"], ["Medición", "Punto central, punto máximo y punto mínimo"], ["Alarmas", "Sobre y bajo umbral, con aviso visual y sonoro"], ["Almacenamiento", "Memoria interna de 64 GB"], ["Capacidad", "Aprox. 80.000 imágenes; video MP4 aprox. 310 h, radiométrico aprox. 90 h"], ["Anotaciones", "Nota de texto de hasta 255 caracteres"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, USB tipo C"], ["Batería", "Iones de litio recargable, aprox. 4 horas"], ["Tiempo de carga", "Aprox. 3 horas"], ["Linterna LED", "Sí"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de operación", "-10 °C a 50 °C"], ["Peso", "Aprox. 218 g"], ["Dimensiones", "138,5 × 85,2 × 23,6 mm"], ["Montaje para trípode", "UNC 1/4\"-20"]], "incluye": ["Cámara termográfica", "Bolsa de transporte blanda", "Cable USB-A/C a USB-C dos en uno", "Correa de muñeca", "Certificado de calibración", "Guía de inicio rápido impresa"], "docs": []},
  { slug: "serie-b", sub: "nivel-eco", nombre: "Serie B", cat: "termografia", desc: "Cámara térmica portátil y fácil de usar para el trabajo diario.", img: "assets/img/productos/hikmicro-serie-b.jpg", galeria: ["assets/img/productos/hikmicro-serie-b-2.jpg"], sinCatalogo: true, texto: ["Las cámaras termográficas de la serie B brindan una imagen a 25 Hz con pantalla completa (total 19 200 píxeles) de medición para verificar todas las áreas de manera rápida. La visualización térmica se puede configurar para diferentes objetivos en función de varios rangos de temperatura. El resaltado del rango de temperatura establecido contribuye a más detalles.", "Soporta conexión WIFI para compartir la pantalla con móviles, es conveniente para que varios inspectores verifiquen juntos. Además tiene Alarma de Audio & Luz de Advertencia, si la temperatura excede el umbral, activará la alarma de audio y la luz de advertencia para llamar su atención."], docs: [] },
  {"slug": "hikmicro-serie-b20s", "serie": "serie-b", "nombre": "Serie B20S", "cat": "termografia", "sub": "nivel-eco", "desc": "Cámara termográfica compacta y fácil de usar para el trabajo diario.", "img": "assets/img/productos/hikmicro-b20s.jpg", "docs": [{"nombre": "Folleto B20S", "url": "assets/docs/hikmicro/hikmicro-b20s-folleto.pdf"}], "texto": ["La HIKMICRO B20S está equipada con un detector VOx de alta sensibilidad (NETD < 40 mK) con resolución térmica de 256 × 192 y algoritmos optimizados de mejora de imagen. Su pantalla LCD de 3,2\" con resolución de 640 × 480 muestra cada detalle.", "La tecnología SuperIR de HIKMICRO eleva la resolución de las imágenes térmicas a 640 × 480 (307.200 píxeles), con una frecuencia de imagen fluida de 25 Hz para la visualización en vivo y la captura de imágenes. SuperIR en tiempo real está disponible solo en el modo térmico."], "caracTitulo": "Características principales", "caracteristicas": ["Detector VOx de 256 × 192 con NETD < 40 mK y SuperIR hasta 640 × 480.", "Pantalla LCD de 3,2\" de alta resolución (640 × 480) con vista previa en alta definición.", "4 modos de imagen: térmico, fusión, imagen en imagen (PIP) y visual.", "Medición radiométrica a pantalla completa con seguimiento automático de los puntos máximo, mínimo y central.", "Rango de -20 °C a 550 °C con precisión de ±2 °C o ±2 % de la lectura.", "Wi-Fi integrado para compartir imágenes con la aplicación HIKMICRO Viewer.", "Modo macro opcional con lente de clip: detalles de hasta 500 micrones, ideal para placas de circuito impreso.", "Alarma de alta temperatura con altavoz y luz de advertencia.", "Frecuencia de 25 Hz para video y mediciones fluidos en movimiento.", "Software HIKMICRO Analyzer incluido para analizar imágenes y generar informes."], "specs": [["Resolución infrarroja", "256 × 192 (49.152 píxeles)"], ["Sensibilidad térmica (NETD)", "< 40 mK (a 25 °C, F#1.0)"], ["SuperIR", "640 × 480"], ["Frecuencia de imagen", "25 Hz"], ["Tamaño de píxel", "12 μm"], ["Rango espectral", "7,5 a 14 μm"], ["Longitud focal", "3,6 mm, F1.0"], ["Campo de visión", "50° × 37,2°"], ["Resolución espacial (IFOV)", "3,3 mrad"], ["Enfoque", "Libre (sin necesidad de enfocar)"], ["Rango de temperatura", "-20 °C a 550 °C"], ["Precisión", "±2 °C o ±2 % de la lectura"], ["Pantalla", "LCD de 3,2\", 640 × 480"], ["Conectividad", "Wi-Fi"]], "incluye": ["Cámara termográfica", "Correa de muñeca", "Cable USB", "Certificado de calibración", "Guía de inicio rápido impresa"], "galeria": ["assets/img/productos/hikmicro-b20s-2.jpg", "assets/img/productos/hikmicro-b20s-3.jpg", "assets/img/productos/hikmicro-b20s-4.jpg", "assets/img/productos/hikmicro-b20s-5.jpg", "assets/img/productos/hikmicro-b20s-6.jpg", "assets/img/productos/hikmicro-b20s-7.jpg", "assets/img/productos/hikmicro-b20s-8.jpg"]},
  {"slug": "hikmicro-serie-bx20", "serie": "serie-b", "nombre": "Serie BX20", "cat": "termografia", "sub": "nivel-eco", "desc": "Cámara termográfica compacta intrínsecamente segura para zonas peligrosas, con certificación ATEX e IECEx.", "img": "assets/img/productos/hikmicro-bx20.jpg", "docs": [{"nombre": "Hoja de datos BX20", "url": "assets/docs/hikmicro/hikmicro-bx20-hoja-de-datos.pdf"}, {"nombre": "Folleto BX20", "url": "assets/docs/hikmicro/hikmicro-bx20-folleto.pdf"}], "texto": ["No solo la cámara HIKMICRO BX20 cuenta con certificación ATEX e IECEx: HIKMICRO también es un fabricante auditado de equipos para zonas peligrosas, con notificación de garantía de calidad ATEX (QAN) e informe de garantía de calidad IECEx (QAR).", "Su detector VOx de 256 × 192 píxeles y alta sensibilidad (NETD < 40 mK), junto con los algoritmos SuperIR de HIKMICRO, entrega imágenes térmicas muy claras. SuperIR eleva la resolución de las imágenes capturadas a 320 × 240 (76.800 píxeles)."], "caracTitulo": "Características principales", "caracteristicas": ["Intrínsecamente segura para zonas peligrosas, con certificación ATEX e IECEx.", "Detector VOx de 256 × 192 con NETD < 40 mK y SuperIR hasta 320 × 240 en las imágenes capturadas.", "Frecuencia de imagen de 25 Hz para video fluido en movimiento.", "Medición radiométrica a pantalla completa con seguimiento automático de los puntos máximo, mínimo y central.", "Rango de -20 °C a 550 °C con precisión de ±2 °C o ±2 % de la lectura.", "Batería de ion de litio de 3.350 mAh con apagado automático configurable: hasta 6 horas de uso continuo.", "Cámara térmica y cámara visual integradas, con modos térmico, fusión, imagen en imagen (PIP) y visual."], "specs": [["Resolución infrarroja", "256 × 192 (49.152 píxeles)"], ["Sensibilidad térmica (NETD)", "< 40 mK (a 25 °C, F#1.0)"], ["SuperIR", "320 × 240 (imágenes capturadas)"], ["Frecuencia de imagen", "25 Hz"], ["Tamaño de píxel", "12 μm"], ["Rango espectral", "7,5 a 14 μm"], ["Longitud focal", "3,6 mm, F1.0"], ["Campo de visión", "50° × 37,2°"], ["Resolución espacial (IFOV)", "3,3 mrad"], ["Enfoque", "Libre (sin necesidad de enfocar)"], ["Rango de temperatura", "-20 °C a 550 °C"], ["Precisión", "±2 °C o ±2 % de la lectura"], ["Batería", "Ion de litio de 3.350 mAh, hasta 6 horas; carga completa en aprox. 3 horas"], ["Cámara visible", "1600 × 1200 (2 MP)"], ["Pantalla", "LCD de 3,2\", 240 × 320"], ["Modos de imagen", "Térmico, visual, fusión e imagen en imagen (PIP)"], ["Almacenamiento", "Memoria interna de 16 GB (aprox. 90.000 imágenes)"], ["Clasificación ATEX", "II 3 G Ex ic IIC T6 Gc, II 3 D Ex ic IIIC T85 °C Dc"], ["Clasificación IECEx", "Ex ic IIC T6 Gc, Ex ic IIIC T85 °C Dc"], ["Protección", "IP64, resistente a caídas de 2 m"], ["Peso", "Aprox. 380 g"], ["Dimensiones", "221,7 × 73,5 × 123,8 mm"]], "incluye": ["Cámara térmica", "Adaptador de alimentación", "5 enchufes internacionales (US/UK/EU/AU/CN)", "Cable USB-C a USB-C/A dos en uno", "Correa de muñeca", "Certificado de calibración", "Guía de inicio rápido impresa"], "galeria": ["assets/img/productos/hikmicro-bx20-2.jpg", "assets/img/productos/hikmicro-bx20-3.jpg", "assets/img/productos/hikmicro-bx20-4.jpg"]},
  { slug: "serie-m", sub: "nivel-semi", nombre: "Serie M", cat: "termografia", desc: "Cámara termográfica avanzada con análisis completo de funciones: 7 modelos de 192 × 144 a 640 × 480, pantalla táctil de 3,5\" y hasta 12 horas con 2 baterías.", img: "assets/img/productos/hikmicro-serie-m.jpg", galeria: ["assets/img/productos/hikmicro-serie-m-2.jpg", "assets/img/productos/hikmicro-serie-m-3.jpg", "assets/img/productos/hikmicro-serie-m-uso.jpg", "assets/img/productos/hikmicro-serie-m-caja.jpg"], texto: ["Las cámaras de la serie M tienen una excelente calidad de imagen con una resolución de hasta 384 x 288 (110.592 píxeles) con potente ajuste de enfoque para garantizar la clara imagen térmica y las precisas mediciones de temperatura. El video tiene la frecuencia de imagen completa de 25 Hz.", "Su pantalla táctil de 3.5 pulgadas garantiza la visibilidad y el contraste bajo la luz solar directa, que brinda una mejor experiencia de usuario. La perilla de enfoque permite cambiar el enfoque de forma manual para ver claramente los objetos a diferentes distancias. Además incluye varias formas flexibles de medición (Punto Central, Punto Caliente, Punto Frío, Cerrado, Preset de 10 Puntos, Presets de 1 Línea, Presets de 3 Cajas). Hay cuatro modos de isoterma disponibles, que incluyen Alarma Superior, Alarma Inferior, Alarma de Intervalo y Alarma de Aislamiento.", "Las cámaras vienen con dos baterías y una base de carga para que siempre tenga un plan de respaldo para seguir funcionando incluso durante las inspecciones más largas. Además las cámaras tienen su maleta robusta para evitar las colisiones o daños."], caracTitulo: "Características de la Serie M", caracteristicas: ["Modelos MxxW (M11W y M20W) con enfoque fijo y campo de visión más amplio: ideales para escanear paredes, suelos y fachadas, fugas de agua, problemas de aislamiento e infiltración de aire.", "Modelos con enfoque manual (M11, M20, M31 y M60): ideales para sistemas eléctricos, de climatización y mecánicos con componentes pequeños, en espacios reducidos o zonas peligrosas. Enfocan desde 0,1 m.", "M31T: diseñada específicamente para medir la temperatura de superficies cutáneas, con algoritmos de calibración avanzados.", "SuperIR: mejora los detalles 4 veces en las imágenes radiométricas, en directo o grabadas.", "2 baterías de iones de litio intercambiables y cargador de doble bahía: hasta 12 horas de funcionamiento.", "Anotaciones de voz, texto, códigos QR, notas de imagen y etiquetas.", "Nivel y ganancia en 3 modos (manual, automático y 1 toque en la pantalla táctil) para destacar problemas al instante.", "5 modos de imagen: térmico, visual, fusión, PIP y blending.", "Soporte de microscopio opcional que, junto con el objetivo macro, la transforma en un microscopio térmico.", "Diseño resistente: IP54 y protección contra caídas de 2 m.", "Puntero láser que muestra la posición del punto central en el objeto real.", "App HIKMICRO Viewer vía Wi-Fi y software HIKMICRO Analyzer para PC con licencia gratuita, para analizar imágenes y generar informes."], specsColumnas: ["M11", "M11W", "M20", "M20W", "M31", "M31T", "M60"], specs: [["Resolución infrarroja", "192 × 144 (27.648 píxeles)", "192 × 144 (27.648 píxeles)", "256 × 192 (49.152 píxeles)", "256 × 192 (49.152 píxeles)", "384 × 288 (110.592 píxeles)", "384 × 288 (110.592 píxeles)", "640 × 480 (307.200 píxeles)"], ["Sensibilidad térmica (NETD)", "< 40 mK (a 25 °C, F#1.0)", "< 40 mK (a 25 °C, F#1.0)", "< 40 mK (a 25 °C, F#1.0)", "< 40 mK (a 25 °C, F#1.0)", "< 35 mK (a 25 °C, F#1.0)", "< 35 mK (a 25 °C, F#1.0)", "< 35 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "25 Hz", "25 Hz", "25 Hz", "25 Hz", "30 Hz", "30 Hz", "30 Hz"], ["Tamaño de píxel", "12 μm", "12 μm", "12 μm", "12 μm", "12 μm", "12 μm", "17 μm"], ["Rango espectral", "7,5 a 14 μm", "7,5 a 14 μm", "7,5 a 14 μm", "7,5 a 14 μm", "7,5 a 14 μm", "7,5 a 14 μm", "7,5 a 14 μm"], ["Distancia focal", "6,9 mm, F1.0", "3,6 mm, F1.0", "6,9 mm, F1.0", "3,6 mm, F1.0", "6,4 mm, F1.0", "6,4 mm, F1.0", "15 mm, F1.0"], ["Campo de visión", "18,8° × 14,1°", "37,2° × 27,8°", "25° × 18,8°", "50° × 37,2°", "41,1° × 30,5°", "41,1° × 30,5°", "41,9° × 33,3°"], ["Resolución espacial (IFOV)", "1,74 mrad", "3,33 mrad", "1,74 mrad", "3,33 mrad", "1,87 mrad", "1,87 mrad", "1,13 mrad"], ["Enfoque", "Manual", "Fijo (sin enfoque)", "Manual", "Fijo (sin enfoque)", "Manual", "Manual", "Manual"], ["Distancia mínima de enfoque", "0,1 m", "0,3 m", "0,1 m", "0,3 m", "0,1 m", "0,1 m", "0,3 m"], ["SuperIR", "Sí, en imágenes capturadas y en vivo", "Sí, en imágenes capturadas y en vivo", "Sí, en imágenes capturadas y en vivo", "Sí, en imágenes capturadas y en vivo", "Sí, en imágenes capturadas", "Sí, en imágenes capturadas", "Sí, en imágenes capturadas"], ["Rango de temperatura", "-20 a 150 °C y 100 a 650 °C", "-20 a 150 °C y 100 a 650 °C", "-20 a 150 °C y 100 a 650 °C", "-20 a 150 °C y 100 a 650 °C", "-20 a 150 °C y 0 a 650 °C", "5 a 40 °C", "-20 a 150 °C y 0 a 650 °C"], ["Precisión", "Máx. ±2 °C de 0 a 100 °C, ±2 % de 100 a 600 °C y ±4 % de 600 a 650 °C", "Máx. ±2 °C de 0 a 100 °C, ±2 % de 100 a 600 °C y ±4 % de 600 a 650 °C", "Máx. ±2 °C de 0 a 100 °C, ±2 % de 100 a 600 °C y ±4 % de 600 a 650 °C", "Máx. ±2 °C de 0 a 100 °C, ±2 % de 100 a 600 °C y ±4 % de 600 a 650 °C", "Máx. ±2 °C o ±2 % (ambiente de 15 a 35 °C, objeto sobre 0 °C)", "Máx. ±0,5 °C (ambiente de 15 a 35 °C)", "Máx. ±2 °C o ±2 % (ambiente de 15 a 35 °C, objeto sobre 0 °C)"], ["Cámara visual", "8 MP (3264 × 2448)", "8 MP (3264 × 2448)", "8 MP (3264 × 2448)", "8 MP (3264 × 2448)", "8 MP (3264 × 2448)", "8 MP (3264 × 2448)", "8 MP (3264 × 2448)"], ["Pantalla", "Táctil LCD de 3,5\", 640 × 480", "Táctil LCD de 3,5\", 640 × 480", "Táctil LCD de 3,5\", 640 × 480", "Táctil LCD de 3,5\", 640 × 480", "Táctil LCD de 3,5\", 640 × 480", "Táctil LCD de 3,5\", 640 × 480", "Táctil LCD de 3,5\", 640 × 480"], ["Zoom digital", "1x a 8x continuo", "1x a 8x continuo", "1x a 8x continuo", "1x a 8x continuo", "1x a 8x continuo", "1x a 8x continuo", "1x a 8x continuo"], ["Modos de imagen", "Térmico, visual, fusión, PIP y blending", "Térmico, visual, fusión, PIP y blending", "Térmico, visual, fusión, PIP y blending", "Térmico, visual, fusión, PIP y blending", "Térmico, visual, fusión, PIP y blending", "Térmico, visual, fusión, PIP y blending", "Térmico, visual, fusión, PIP y blending"], ["Nivel y ganancia", "Automático, manual y 1 toque en pantalla táctil", "Automático, manual y 1 toque en pantalla táctil", "Automático, manual y 1 toque en pantalla táctil", "Automático, manual y 1 toque en pantalla táctil", "Automático, manual y 1 toque en pantalla táctil", "Automático, manual y 1 toque en pantalla táctil", "Automático, manual y 1 toque en pantalla táctil"], ["Capacidad de imágenes", "Aprox. 60.000 (8 MP)", "Aprox. 60.000 (8 MP)", "Aprox. 60.000 (8 MP)", "Aprox. 60.000 (8 MP)", "Aprox. 100.000 (8 MP)", "Aprox. 100.000 (8 MP)", "Aprox. 69.000 (8 MP)"], ["Video", "MP4 máx. 140 h; radiométrico máx. 85 h", "MP4 máx. 180 h; radiométrico máx. 85 h", "MP4 máx. 160 h; radiométrico máx. 50 h", "MP4 máx. 150 h; radiométrico máx. 50 h", "MP4 máx. 400 h; radiométrico máx. 50 h", "MP4 máx. 400 h; radiométrico máx. 50 h", "MP4 máx. 420 h; radiométrico máx. 19 h"], ["Almacenamiento", "Tarjeta microSD de 32 GB", "Tarjeta microSD de 32 GB", "Tarjeta microSD de 32 GB", "Tarjeta microSD de 32 GB", "Tarjeta microSD de 64 GB", "Tarjeta microSD de 64 GB", "Tarjeta microSD de 64 GB"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, USB tipo C", "Wi-Fi 2,4 y 5 GHz, USB tipo C", "Wi-Fi 2,4 y 5 GHz, USB tipo C", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB tipo C", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB tipo C", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB tipo C", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB tipo C"], ["Batería", "Iones de litio, intercambiable; aprox. 6 horas por batería (2 incluidas)", "Iones de litio, intercambiable; aprox. 6 horas por batería (2 incluidas)", "Iones de litio, intercambiable; aprox. 6 horas por batería (2 incluidas)", "Iones de litio, intercambiable; aprox. 6 horas por batería (2 incluidas)", "Iones de litio, intercambiable; aprox. 4 horas por batería (2 incluidas)", "Iones de litio, intercambiable; aprox. 4 horas por batería (2 incluidas)", "Iones de litio, intercambiable; aprox. 4 horas por batería (2 incluidas)"], ["Tiempo de carga", "Aprox. 4 horas", "Aprox. 4 horas", "Aprox. 4 horas", "Aprox. 4 horas", "Aprox. 4 horas", "Aprox. 4 horas", "Aprox. 4 horas"], ["Puntero láser", "Sí, clase II, 635 nm", "Sí, clase II, 635 nm", "Sí, clase II, 635 nm", "Sí, clase II, 635 nm", "Sí, clase II, 635 nm", "Sí, clase II, 635 nm", "Sí, clase II, 650 nm"], ["Linterna LED", "Sí", "Sí", "Sí", "Sí", "Sí", "Sí", "Sí"], ["Protección", "IP54, resistente a caídas de 2 m", "IP54, resistente a caídas de 2 m", "IP54, resistente a caídas de 2 m", "IP54, resistente a caídas de 2 m", "IP54, resistente a caídas de 2 m", "IP54, resistente a caídas de 2 m", "IP54, resistente a caídas de 2 m"], ["Temperatura de operación", "-20 °C a 50 °C", "-20 °C a 50 °C", "-20 °C a 50 °C", "-20 °C a 50 °C", "-20 °C a 50 °C", "5 °C a 40 °C", "-20 °C a 50 °C"], ["Peso", "Aprox. 660 g", "Aprox. 660 g", "Aprox. 660 g", "Aprox. 660 g", "Aprox. 720 g", "Aprox. 720 g", "Aprox. 686 g"], ["Dimensiones", "244 × 100 × 104 mm", "244 × 100 × 104 mm", "244 × 100 × 104 mm", "244 × 100 × 104 mm", "244 × 100 × 104 mm", "244 × 100 × 104 mm", "244 × 100 × 104 mm"], ["Garantía", "3 años el equipo, 10 años el detector y 2 años la batería", "3 años el equipo, 10 años el detector y 2 años la batería", "3 años el equipo, 10 años el detector y 2 años la batería", "3 años el equipo, 10 años el detector y 2 años la batería", "3 años el equipo, 10 años el detector y 2 años la batería", "3 años el equipo, 10 años el detector y 2 años la batería", "3 años el equipo, 10 años el detector y 2 años la batería"]], incluye: ["Cámara termográfica", "2 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD (32 GB en M11, M11W, M20 y M20W; 64 GB en M31, M31T y M60)", "Caja de transporte resistente", "Correa de muñeca", "Cable USB-C a USB-C/A dos en uno", "Certificado de calibración", "Guía de inicio rápido impresa"], docs: [{"nombre": "Flyer Serie M", "url": "assets/docs/hikmicro/hikmicro-serie-m-flyer.pdf"}], destacado: true },
  {"slug": "hikmicro-m11", "serie": "serie-m", "nombre": "HIKMICRO M11", "cat": "termografia", "sub": "nivel-semi", "desc": "Cámara termográfica de 192 × 144 con enfoque manual, para inspecciones eléctricas y mecánicas.", "img": "assets/img/productos/hikmicro-m11.jpg", "galeria": ["assets/img/productos/hikmicro-m11-2.jpg", "assets/img/productos/hikmicro-m11-3.jpg", "assets/img/productos/hikmicro-m11-4.jpg"], "texto": ["La HIKMICRO M11 ofrece resolución infrarroja de 192 × 144 (27.648 píxeles) con NETD < 40 mK. El enfoque manual es ideal para sistemas eléctricos, de climatización y mecánicos con componentes pequeños, en espacios reducidos o en zonas peligrosas.", "Su lente de 6,9 mm enfoca desde 0,1 m, mide de -20 °C a 650 °C y entrega hasta 6 horas por batería."], "caracteristicas": ["Resolución infrarroja de 192 × 144 y NETD < 40 mK.", "Enfoque manual desde 0,1 m.", "SuperIR en imágenes capturadas y en vivo.", "SuperIR: mejora los detalles 4 veces en las imágenes radiométricas.", "Cámara visual de 8 MP y 5 modos de imagen: térmico, visual, fusión, PIP y blending.", "Pantalla táctil LCD de 3,5\" con nivel y ganancia en 1 toque.", "Anotaciones de voz, texto, códigos QR, foto y etiquetas.", "Puntero láser y linterna LED.", "IP54 y resistencia a caídas de 2 m.", "Conexión con HIKMICRO Viewer (Wi-Fi) y software HIKMICRO Analyzer gratuito.", "Hasta 6 horas por batería."], "specs": [["Resolución infrarroja", "192 × 144 (27.648 píxeles)"], ["Sensibilidad térmica (NETD)", "< 40 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "25 Hz"], ["Tamaño de píxel", "12 μm"], ["Rango espectral", "7,5 a 14 μm"], ["Distancia focal", "6,9 mm, F1.0"], ["Campo de visión", "18,8° × 14,1°"], ["Resolución espacial (IFOV)", "1,74 mrad"], ["Enfoque", "Manual"], ["Distancia mínima de enfoque", "0,1 m"], ["SuperIR", "Sí, en imágenes capturadas y en vivo"], ["Rango de temperatura", "-20 a 150 °C y 100 a 650 °C"], ["Precisión", "Máx. ±2 °C de 0 a 100 °C, ±2 % de 100 a 600 °C y ±4 % de 600 a 650 °C"], ["Cámara visual", "8 MP (3264 × 2448)"], ["Pantalla", "Táctil LCD de 3,5\", 640 × 480"], ["Zoom digital", "1x a 8x continuo"], ["Modos de imagen", "Térmico, visual, fusión, PIP y blending"], ["Nivel y ganancia", "Automático, manual y 1 toque en pantalla táctil"], ["Capacidad de imágenes", "Aprox. 60.000 (8 MP)"], ["Video", "MP4 máx. 140 h; radiométrico máx. 85 h"], ["Anotaciones", "Voz (60 s), texto, código QR, foto, etiqueta y boceto"], ["Almacenamiento", "Tarjeta microSD de 32 GB"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, USB tipo C"], ["Batería", "Iones de litio, intercambiable; aprox. 6 horas por batería (2 incluidas)"], ["Tiempo de carga", "Aprox. 4 horas"], ["Puntero láser", "Sí, clase II, 635 nm"], ["Linterna LED", "Sí"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de operación", "-20 °C a 50 °C"], ["Peso", "Aprox. 660 g"], ["Dimensiones", "244 × 100 × 104 mm"], ["Montaje para trípode", "UNC 1/4\"-20"], ["Garantía", "3 años el equipo, 10 años el detector y 2 años la batería"]], "incluye": ["Cámara termográfica", "2 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 32 GB", "Caja de transporte resistente", "Correa de muñeca", "Cable USB-C a USB-C/A dos en uno", "Certificado de calibración", "Guía de inicio rápido impresa"], "docs": [{"nombre": "Hoja de datos M11", "url": "assets/docs/hikmicro/hikmicro-m11-hoja-de-datos.pdf"}, {"nombre": "Flyer Serie M", "url": "assets/docs/hikmicro/hikmicro-serie-m-flyer.pdf"}]},
  {"slug": "hikmicro-m11w", "serie": "serie-m", "nombre": "HIKMICRO M11W", "cat": "termografia", "sub": "nivel-semi", "desc": "Cámara termográfica de 192 × 144 con enfoque fijo y gran angular, ideal para edificios e instalaciones.", "img": "assets/img/productos/hikmicro-m11w.jpg", "galeria": ["assets/img/productos/hikmicro-m11w-2.jpg", "assets/img/productos/hikmicro-m11w-3.jpg", "assets/img/productos/hikmicro-m11w-4.jpg", "assets/img/productos/hikmicro-m11w-5.jpg"], "texto": ["La HIKMICRO M11W ofrece resolución infrarroja de 192 × 144 (27.648 píxeles) con NETD < 40 mK. Enfoque fijo con un campo de visión más amplio, ideal para escanear paredes, suelos y fachadas: fugas de agua, problemas de aislamiento e infiltración de aire.", "Mide de -20 °C a 650 °C y entrega hasta 6 horas por batería; con las 2 baterías incluidas suma hasta 12 horas de trabajo."], "caracteristicas": ["Resolución infrarroja de 192 × 144 y NETD < 40 mK.", "Lente gran angular de enfoque fijo: 37,2° × 27,8°.", "SuperIR en imágenes capturadas y en vivo.", "SuperIR: mejora los detalles 4 veces en las imágenes radiométricas.", "Cámara visual de 8 MP y 5 modos de imagen: térmico, visual, fusión, PIP y blending.", "Pantalla táctil LCD de 3,5\" con nivel y ganancia en 1 toque.", "Anotaciones de voz, texto, códigos QR, foto y etiquetas.", "Puntero láser y linterna LED.", "IP54 y resistencia a caídas de 2 m.", "Conexión con HIKMICRO Viewer (Wi-Fi) y software HIKMICRO Analyzer gratuito.", "Hasta 6 horas por batería."], "specs": [["Resolución infrarroja", "192 × 144 (27.648 píxeles)"], ["Sensibilidad térmica (NETD)", "< 40 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "25 Hz"], ["Tamaño de píxel", "12 μm"], ["Rango espectral", "7,5 a 14 μm"], ["Distancia focal", "3,6 mm, F1.0"], ["Campo de visión", "37,2° × 27,8°"], ["Resolución espacial (IFOV)", "3,33 mrad"], ["Enfoque", "Fijo (sin enfoque)"], ["Distancia mínima de enfoque", "0,3 m"], ["SuperIR", "Sí, en imágenes capturadas y en vivo"], ["Rango de temperatura", "-20 a 150 °C y 100 a 650 °C"], ["Precisión", "Máx. ±2 °C de 0 a 100 °C, ±2 % de 100 a 600 °C y ±4 % de 600 a 650 °C"], ["Cámara visual", "8 MP (3264 × 2448)"], ["Pantalla", "Táctil LCD de 3,5\", 640 × 480"], ["Zoom digital", "1x a 8x continuo"], ["Modos de imagen", "Térmico, visual, fusión, PIP y blending"], ["Nivel y ganancia", "Automático, manual y 1 toque en pantalla táctil"], ["Capacidad de imágenes", "Aprox. 60.000 (8 MP)"], ["Video", "MP4 máx. 180 h; radiométrico máx. 85 h"], ["Anotaciones", "Voz (60 s), texto, código QR, foto, etiqueta y boceto"], ["Almacenamiento", "Tarjeta microSD de 32 GB"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, USB tipo C"], ["Batería", "Iones de litio, intercambiable; aprox. 6 horas por batería (2 incluidas)"], ["Tiempo de carga", "Aprox. 4 horas"], ["Puntero láser", "Sí, clase II, 635 nm"], ["Linterna LED", "Sí"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de operación", "-20 °C a 50 °C"], ["Peso", "Aprox. 660 g"], ["Dimensiones", "244 × 100 × 104 mm"], ["Montaje para trípode", "UNC 1/4\"-20"], ["Garantía", "3 años el equipo, 10 años el detector y 2 años la batería"]], "incluye": ["Cámara termográfica", "2 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 32 GB", "Caja de transporte resistente", "Correa de muñeca", "Cable USB-C a USB-C/A dos en uno", "Certificado de calibración", "Guía de inicio rápido impresa"], "docs": [{"nombre": "Hoja de datos M11W", "url": "assets/docs/hikmicro/hikmicro-m11w-hoja-de-datos.pdf"}, {"nombre": "Flyer Serie M", "url": "assets/docs/hikmicro/hikmicro-serie-m-flyer.pdf"}]},
  {"slug": "hikmicro-m20", "serie": "serie-m", "nombre": "HIKMICRO M20", "cat": "termografia", "sub": "nivel-semi", "desc": "Cámara termográfica de 256 × 192 con enfoque manual, para inspecciones eléctricas y mecánicas.", "img": "assets/img/productos/hikmicro-m20.jpg", "galeria": ["assets/img/productos/hikmicro-m20-2.jpg", "assets/img/productos/hikmicro-m20-3.jpg", "assets/img/productos/hikmicro-m20-4.jpg"], "texto": ["La HIKMICRO M20 ofrece resolución infrarroja de 256 × 192 (49.152 píxeles) con NETD < 40 mK. El enfoque manual es ideal para sistemas eléctricos, de climatización y mecánicos con componentes pequeños, en espacios reducidos o en zonas peligrosas.", "Su lente de 6,9 mm enfoca desde 0,1 m, mide de -20 °C a 650 °C y entrega hasta 6 horas por batería."], "caracteristicas": ["Resolución infrarroja de 256 × 192 y NETD < 40 mK.", "Enfoque manual desde 0,1 m.", "SuperIR en imágenes capturadas y en vivo.", "SuperIR: mejora los detalles 4 veces en las imágenes radiométricas.", "Cámara visual de 8 MP y 5 modos de imagen: térmico, visual, fusión, PIP y blending.", "Pantalla táctil LCD de 3,5\" con nivel y ganancia en 1 toque.", "Anotaciones de voz, texto, códigos QR, foto y etiquetas.", "Puntero láser y linterna LED.", "IP54 y resistencia a caídas de 2 m.", "Conexión con HIKMICRO Viewer (Wi-Fi) y software HIKMICRO Analyzer gratuito.", "Hasta 6 horas por batería."], "specs": [["Resolución infrarroja", "256 × 192 (49.152 píxeles)"], ["Sensibilidad térmica (NETD)", "< 40 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "25 Hz"], ["Tamaño de píxel", "12 μm"], ["Rango espectral", "7,5 a 14 μm"], ["Distancia focal", "6,9 mm, F1.0"], ["Campo de visión", "25° × 18,8°"], ["Resolución espacial (IFOV)", "1,74 mrad"], ["Enfoque", "Manual"], ["Distancia mínima de enfoque", "0,1 m"], ["SuperIR", "Sí, en imágenes capturadas y en vivo"], ["Rango de temperatura", "-20 a 150 °C y 100 a 650 °C"], ["Precisión", "Máx. ±2 °C de 0 a 100 °C, ±2 % de 100 a 600 °C y ±4 % de 600 a 650 °C"], ["Cámara visual", "8 MP (3264 × 2448)"], ["Pantalla", "Táctil LCD de 3,5\", 640 × 480"], ["Zoom digital", "1x a 8x continuo"], ["Modos de imagen", "Térmico, visual, fusión, PIP y blending"], ["Nivel y ganancia", "Automático, manual y 1 toque en pantalla táctil"], ["Capacidad de imágenes", "Aprox. 60.000 (8 MP)"], ["Video", "MP4 máx. 160 h; radiométrico máx. 50 h"], ["Anotaciones", "Voz (60 s), texto, código QR, foto, etiqueta y boceto"], ["Almacenamiento", "Tarjeta microSD de 32 GB"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, USB tipo C"], ["Batería", "Iones de litio, intercambiable; aprox. 6 horas por batería (2 incluidas)"], ["Tiempo de carga", "Aprox. 4 horas"], ["Puntero láser", "Sí, clase II, 635 nm"], ["Linterna LED", "Sí"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de operación", "-20 °C a 50 °C"], ["Peso", "Aprox. 660 g"], ["Dimensiones", "244 × 100 × 104 mm"], ["Montaje para trípode", "UNC 1/4\"-20"], ["Garantía", "3 años el equipo, 10 años el detector y 2 años la batería"]], "incluye": ["Cámara termográfica", "2 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 32 GB", "Caja de transporte resistente", "Correa de muñeca", "Cable USB-C a USB-C/A dos en uno", "Certificado de calibración", "Guía de inicio rápido impresa"], "docs": [{"nombre": "Hoja de datos M20", "url": "assets/docs/hikmicro/hikmicro-m20-hoja-de-datos.pdf"}, {"nombre": "Flyer Serie M", "url": "assets/docs/hikmicro/hikmicro-serie-m-flyer.pdf"}]},
  {"slug": "hikmicro-m20w", "serie": "serie-m", "nombre": "HIKMICRO M20W", "cat": "termografia", "sub": "nivel-semi", "desc": "Cámara termográfica de 256 × 192 con enfoque fijo y gran angular de 50°, ideal para edificios.", "img": "assets/img/productos/hikmicro-m20w.jpg", "galeria": ["assets/img/productos/hikmicro-m20w-2.jpg", "assets/img/productos/hikmicro-m20w-3.jpg", "assets/img/productos/hikmicro-m20w-4.jpg"], "texto": ["La HIKMICRO M20W ofrece resolución infrarroja de 256 × 192 (49.152 píxeles) con NETD < 40 mK. Enfoque fijo con un campo de visión más amplio, ideal para escanear paredes, suelos y fachadas: fugas de agua, problemas de aislamiento e infiltración de aire.", "Su campo de visión de 50° × 37,2° permite cubrir grandes superficies, mide de -20 °C a 650 °C y entrega hasta 6 horas por batería."], "caracteristicas": ["Resolución infrarroja de 256 × 192 y NETD < 40 mK.", "Lente gran angular de enfoque fijo: 50° × 37,2°.", "SuperIR en imágenes capturadas y en vivo.", "Bluetooth 4.2.", "SuperIR: mejora los detalles 4 veces en las imágenes radiométricas.", "Cámara visual de 8 MP y 5 modos de imagen: térmico, visual, fusión, PIP y blending.", "Pantalla táctil LCD de 3,5\" con nivel y ganancia en 1 toque.", "Anotaciones de voz, texto, códigos QR, foto y etiquetas.", "Puntero láser y linterna LED.", "IP54 y resistencia a caídas de 2 m.", "Conexión con HIKMICRO Viewer (Wi-Fi) y software HIKMICRO Analyzer gratuito.", "Hasta 6 horas por batería."], "specs": [["Resolución infrarroja", "256 × 192 (49.152 píxeles)"], ["Sensibilidad térmica (NETD)", "< 40 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "25 Hz"], ["Tamaño de píxel", "12 μm"], ["Rango espectral", "7,5 a 14 μm"], ["Distancia focal", "3,6 mm, F1.0"], ["Campo de visión", "50° × 37,2°"], ["Resolución espacial (IFOV)", "3,33 mrad"], ["Enfoque", "Fijo (sin enfoque)"], ["Distancia mínima de enfoque", "0,3 m"], ["SuperIR", "Sí, en imágenes capturadas y en vivo"], ["Rango de temperatura", "-20 a 150 °C y 100 a 650 °C"], ["Precisión", "Máx. ±2 °C de 0 a 100 °C, ±2 % de 100 a 600 °C y ±4 % de 600 a 650 °C"], ["Cámara visual", "8 MP (3264 × 2448)"], ["Pantalla", "Táctil LCD de 3,5\", 640 × 480"], ["Zoom digital", "1x a 8x continuo"], ["Modos de imagen", "Térmico, visual, fusión, PIP y blending"], ["Nivel y ganancia", "Automático, manual y 1 toque en pantalla táctil"], ["Capacidad de imágenes", "Aprox. 60.000 (8 MP)"], ["Video", "MP4 máx. 150 h; radiométrico máx. 50 h"], ["Anotaciones", "Voz (60 s), texto, código QR, foto, etiqueta y boceto"], ["Almacenamiento", "Tarjeta microSD de 32 GB"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB tipo C"], ["Batería", "Iones de litio, intercambiable; aprox. 6 horas por batería (2 incluidas)"], ["Tiempo de carga", "Aprox. 4 horas"], ["Puntero láser", "Sí, clase II, 635 nm"], ["Linterna LED", "Sí"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de operación", "-20 °C a 50 °C"], ["Peso", "Aprox. 660 g"], ["Dimensiones", "244 × 100 × 104 mm"], ["Montaje para trípode", "UNC 1/4\"-20"], ["Garantía", "3 años el equipo, 10 años el detector y 2 años la batería"]], "incluye": ["Cámara termográfica", "2 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 32 GB", "Caja de transporte resistente", "Correa de muñeca", "Cable USB-C a USB-C/A dos en uno", "Certificado de calibración", "Guía de inicio rápido impresa"], "docs": [{"nombre": "Hoja de datos M20W", "url": "assets/docs/hikmicro/hikmicro-m20w-hoja-de-datos.pdf"}, {"nombre": "Flyer Serie M", "url": "assets/docs/hikmicro/hikmicro-serie-m-flyer.pdf"}]},
  {"slug": "hikmicro-m31", "serie": "serie-m", "nombre": "HIKMICRO M31", "cat": "termografia", "sub": "nivel-semi", "desc": "Cámara termográfica de 384 × 288 con enfoque manual desde 0,1 m y rango hasta 650 °C.", "img": "assets/img/productos/hikmicro-m31.jpg", "galeria": ["assets/img/productos/hikmicro-m31-2.jpg", "assets/img/productos/hikmicro-m31-3.jpg"], "texto": ["La HIKMICRO M31 ofrece resolución infrarroja de 384 × 288 (110.592 píxeles) con NETD < 35 mK y 30 Hz. El enfoque manual es ideal para sistemas eléctricos, de climatización y mecánicos con componentes pequeños, en espacios reducidos o en zonas peligrosas.", "Mide de -20 °C a 650 °C con precisión de ±2 °C o ±2 %, y guarda hasta 100.000 imágenes."], "caracteristicas": ["Resolución infrarroja de 384 × 288, NETD < 35 mK y 30 Hz.", "Enfoque manual desde 0,1 m.", "Rango de -20 °C a 650 °C con precisión de ±2 °C o ±2 %.", "Bluetooth 4.2.", "SuperIR: mejora los detalles 4 veces en las imágenes radiométricas.", "Cámara visual de 8 MP y 5 modos de imagen: térmico, visual, fusión, PIP y blending.", "Pantalla táctil LCD de 3,5\" con nivel y ganancia en 1 toque.", "Anotaciones de voz, texto, códigos QR, foto y etiquetas.", "Puntero láser y linterna LED.", "IP54 y resistencia a caídas de 2 m.", "Conexión con HIKMICRO Viewer (Wi-Fi) y software HIKMICRO Analyzer gratuito.", "Hasta 4 horas por batería."], "specs": [["Resolución infrarroja", "384 × 288 (110.592 píxeles)"], ["Sensibilidad térmica (NETD)", "< 35 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "30 Hz"], ["Tamaño de píxel", "12 μm"], ["Rango espectral", "7,5 a 14 μm"], ["Distancia focal", "6,4 mm, F1.0"], ["Campo de visión", "41,1° × 30,5°"], ["Resolución espacial (IFOV)", "1,87 mrad"], ["Enfoque", "Manual"], ["Distancia mínima de enfoque", "0,1 m"], ["SuperIR", "Sí, en imágenes capturadas"], ["Rango de temperatura", "-20 a 150 °C y 0 a 650 °C"], ["Precisión", "Máx. ±2 °C o ±2 % (ambiente de 15 a 35 °C, objeto sobre 0 °C)"], ["Cámara visual", "8 MP (3264 × 2448)"], ["Pantalla", "Táctil LCD de 3,5\", 640 × 480"], ["Zoom digital", "1x a 8x continuo"], ["Modos de imagen", "Térmico, visual, fusión, PIP y blending"], ["Nivel y ganancia", "Automático, manual y 1 toque en pantalla táctil"], ["Capacidad de imágenes", "Aprox. 100.000 (8 MP)"], ["Video", "MP4 máx. 400 h; radiométrico máx. 50 h"], ["Anotaciones", "Voz (60 s), texto, código QR, foto, etiqueta y boceto"], ["Almacenamiento", "Tarjeta microSD de 64 GB"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB tipo C"], ["Batería", "Iones de litio, intercambiable; aprox. 4 horas por batería (2 incluidas)"], ["Tiempo de carga", "Aprox. 4 horas"], ["Puntero láser", "Sí, clase II, 635 nm"], ["Linterna LED", "Sí"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de operación", "-20 °C a 50 °C"], ["Peso", "Aprox. 720 g"], ["Dimensiones", "244 × 100 × 104 mm"], ["Montaje para trípode", "UNC 1/4\"-20"], ["Garantía", "3 años el equipo, 10 años el detector y 2 años la batería"]], "incluye": ["Cámara termográfica", "2 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 64 GB", "Caja de transporte resistente", "Correa de muñeca", "Cable USB-C a USB-C/A dos en uno", "Certificado de calibración", "Guía de inicio rápido impresa"], "docs": [{"nombre": "Hoja de datos M31", "url": "assets/docs/hikmicro/hikmicro-m31-hoja-de-datos.pdf"}, {"nombre": "Flyer Serie M", "url": "assets/docs/hikmicro/hikmicro-serie-m-flyer.pdf"}]},
  {"slug": "hikmicro-m31t", "serie": "serie-m", "nombre": "HIKMICRO M31T", "cat": "termografia", "sub": "nivel-semi", "desc": "Cámara termográfica de 384 × 288 diseñada para medir la temperatura de la piel con precisión de ±0,5 °C.", "img": "assets/img/productos/hikmicro-m31t.jpg", "galeria": ["assets/img/productos/hikmicro-m31t-2.jpg", "assets/img/productos/hikmicro-m31t-3.jpg"], "texto": ["La HIKMICRO M31T está diseñada específicamente para medir la temperatura de superficies cutáneas. Con resolución de 384 × 288 y algoritmos de calibración avanzados, identifica rápidamente anomalías de temperatura en entornos dinámicos.", "Mide de 5 °C a 40 °C con precisión de ±0,5 °C."], "caracteristicas": ["Resolución infrarroja de 384 × 288, NETD < 35 mK y 30 Hz.", "Rango de 5 °C a 40 °C con precisión de ±0,5 °C.", "Algoritmos de calibración avanzados para temperatura cutánea.", "Enfoque manual desde 0,1 m.", "Bluetooth 4.2.", "SuperIR: mejora los detalles 4 veces en las imágenes radiométricas.", "Cámara visual de 8 MP y 5 modos de imagen: térmico, visual, fusión, PIP y blending.", "Pantalla táctil LCD de 3,5\" con nivel y ganancia en 1 toque.", "Anotaciones de voz, texto, códigos QR, foto y etiquetas.", "Puntero láser y linterna LED.", "IP54 y resistencia a caídas de 2 m.", "Conexión con HIKMICRO Viewer (Wi-Fi) y software HIKMICRO Analyzer gratuito.", "Hasta 4 horas por batería."], "specs": [["Resolución infrarroja", "384 × 288 (110.592 píxeles)"], ["Sensibilidad térmica (NETD)", "< 35 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "30 Hz"], ["Tamaño de píxel", "12 μm"], ["Rango espectral", "7,5 a 14 μm"], ["Distancia focal", "6,4 mm, F1.0"], ["Campo de visión", "41,1° × 30,5°"], ["Resolución espacial (IFOV)", "1,87 mrad"], ["Enfoque", "Manual"], ["Distancia mínima de enfoque", "0,1 m"], ["SuperIR", "Sí, en imágenes capturadas"], ["Rango de temperatura", "5 a 40 °C"], ["Precisión", "Máx. ±0,5 °C (ambiente de 15 a 35 °C)"], ["Cámara visual", "8 MP (3264 × 2448)"], ["Pantalla", "Táctil LCD de 3,5\", 640 × 480"], ["Zoom digital", "1x a 8x continuo"], ["Modos de imagen", "Térmico, visual, fusión, PIP y blending"], ["Nivel y ganancia", "Automático, manual y 1 toque en pantalla táctil"], ["Capacidad de imágenes", "Aprox. 100.000 (8 MP)"], ["Video", "MP4 máx. 400 h; radiométrico máx. 50 h"], ["Anotaciones", "Voz (60 s), texto, código QR, foto, etiqueta y boceto"], ["Almacenamiento", "Tarjeta microSD de 64 GB"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB tipo C"], ["Batería", "Iones de litio, intercambiable; aprox. 4 horas por batería (2 incluidas)"], ["Tiempo de carga", "Aprox. 4 horas"], ["Puntero láser", "Sí, clase II, 635 nm"], ["Linterna LED", "Sí"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de operación", "5 °C a 40 °C"], ["Peso", "Aprox. 720 g"], ["Dimensiones", "244 × 100 × 104 mm"], ["Montaje para trípode", "UNC 1/4\"-20"], ["Garantía", "3 años el equipo, 10 años el detector y 2 años la batería"]], "incluye": ["Cámara termográfica", "2 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 64 GB", "Caja de transporte resistente", "Correa de muñeca", "Cable USB-C a USB-C/A dos en uno", "Certificado de calibración", "Guía de inicio rápido impresa"], "docs": [{"nombre": "Hoja de datos M31T", "url": "assets/docs/hikmicro/hikmicro-m31t-hoja-de-datos.pdf"}, {"nombre": "Flyer Serie M", "url": "assets/docs/hikmicro/hikmicro-serie-m-flyer.pdf"}]},
  {"slug": "hikmicro-m60", "serie": "serie-m", "nombre": "HIKMICRO M60", "cat": "termografia", "sub": "nivel-semi", "desc": "La cámara de mayor resolución de la Serie M: 640 × 480 con enfoque manual y rango hasta 650 °C.", "img": "assets/img/productos/hikmicro-m60.jpg", "galeria": [], "texto": ["La HIKMICRO M60 es el modelo de mayor resolución de la Serie M: 640 × 480 (307.200 píxeles) con NETD < 35 mK y 30 Hz. El enfoque manual es ideal para sistemas eléctricos, de climatización y mecánicos con componentes pequeños, en espacios reducidos o en zonas peligrosas.", "Mide de -20 °C a 650 °C con precisión de ±2 °C o ±2 %."], "caracteristicas": ["Resolución infrarroja de 640 × 480, NETD < 35 mK y 30 Hz.", "Enfoque manual desde 0,3 m.", "Rango de -20 °C a 650 °C con precisión de ±2 °C o ±2 %.", "Bluetooth 4.2.", "SuperIR: mejora los detalles 4 veces en las imágenes radiométricas.", "Cámara visual de 8 MP y 5 modos de imagen: térmico, visual, fusión, PIP y blending.", "Pantalla táctil LCD de 3,5\" con nivel y ganancia en 1 toque.", "Anotaciones de voz, texto, códigos QR, foto y etiquetas.", "Puntero láser y linterna LED.", "IP54 y resistencia a caídas de 2 m.", "Conexión con HIKMICRO Viewer (Wi-Fi) y software HIKMICRO Analyzer gratuito.", "Hasta 4 horas por batería."], "specs": [["Resolución infrarroja", "640 × 480 (307.200 píxeles)"], ["Sensibilidad térmica (NETD)", "< 35 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "30 Hz"], ["Tamaño de píxel", "17 μm"], ["Rango espectral", "7,5 a 14 μm"], ["Distancia focal", "15 mm, F1.0"], ["Campo de visión", "41,9° × 33,3°"], ["Resolución espacial (IFOV)", "1,13 mrad"], ["Enfoque", "Manual"], ["Distancia mínima de enfoque", "0,3 m"], ["SuperIR", "Sí, en imágenes capturadas"], ["Rango de temperatura", "-20 a 150 °C y 0 a 650 °C"], ["Precisión", "Máx. ±2 °C o ±2 % (ambiente de 15 a 35 °C, objeto sobre 0 °C)"], ["Cámara visual", "8 MP (3264 × 2448)"], ["Pantalla", "Táctil LCD de 3,5\", 640 × 480"], ["Zoom digital", "1x a 8x continuo"], ["Modos de imagen", "Térmico, visual, fusión, PIP y blending"], ["Nivel y ganancia", "Automático, manual y 1 toque en pantalla táctil"], ["Capacidad de imágenes", "Aprox. 69.000 (8 MP)"], ["Video", "MP4 máx. 420 h; radiométrico máx. 19 h"], ["Anotaciones", "Voz (60 s), texto, código QR, foto, etiqueta y boceto"], ["Almacenamiento", "Tarjeta microSD de 64 GB"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB tipo C"], ["Batería", "Iones de litio, intercambiable; aprox. 4 horas por batería (2 incluidas)"], ["Tiempo de carga", "Aprox. 4 horas"], ["Puntero láser", "Sí, clase II, 650 nm"], ["Linterna LED", "Sí"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de operación", "-20 °C a 50 °C"], ["Peso", "Aprox. 686 g"], ["Dimensiones", "244 × 100 × 104 mm"], ["Montaje para trípode", "UNC 1/4\"-20"], ["Garantía", "3 años el equipo, 10 años el detector y 2 años la batería"]], "incluye": ["Cámara termográfica", "2 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 64 GB", "Caja de transporte resistente", "Correa de muñeca", "Cable USB-C a USB-C/A dos en uno", "Certificado de calibración", "Guía de inicio rápido impresa"], "docs": [{"nombre": "Hoja de datos M60", "url": "assets/docs/hikmicro/hikmicro-m60-hoja-de-datos.pdf"}, {"nombre": "Flyer Serie M", "url": "assets/docs/hikmicro/hikmicro-serie-m-flyer.pdf"}]},
  { slug: "serie-g", sub: "nivel-semi", nombre: "Serie G", cat: "termografia", desc: "Cámara termográfica profesional con imagen de alta calidad y análisis completo.", img: "assets/img/productos/hikmicro-serie-g.jpg", galeria: ["assets/img/productos/hikmicro-serie-g-2.jpg", "assets/img/productos/hikmicro-serie-g-lateral.jpg", "assets/img/productos/hikmicro-serie-g-trasera.jpg", "assets/img/productos/hikmicro-serie-g-uso-subestacion.jpg", "assets/img/productos/hikmicro-serie-g-uso-tablero.jpg"], caracTitulo: "Características de la Serie G", caracteristicas: ["Detector VOx de alta sensibilidad de hasta 640 × 480 (307.200 píxeles) con NETD < 35 mK.", "5 modos de enfoque (asistido por láser, continuo, automático, manual y táctil) con enfoque rápido de 2 segundos.", "3 lentes adicionales: gran angular 0,5X y teleobjetivos 2X y 3,3X, para distintos campos de visión.", "Rango de temperatura de hasta 2.000 °C para hornos industriales, refractarios y fundición de metales (solo G41H y G61H).", "Telémetro láser integrado que mide distancia y área a largas distancias, facilitando la configuración y los informes.", "5 modos de imagen: térmico, visual, fusión, imagen en imagen (PIP) y mezcla.", "Anotaciones de voz, notas de texto y lectura de códigos QR; el GPS y la brújula agregan la ubicación y la dirección a cada imagen.", "3 baterías de ion de litio intercambiables y cargador de doble bahía: hasta 12 horas de trabajo.", "Grabación de video radiométrico en la tarjeta SD, con análisis avanzado en el software HIKMICRO Analyzer."], incluye: ["Cámara termográfica", "3 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 64 GB", "Estuche de transporte resistente", "Tapa de la lente", "Correas y soportes de muñeca izquierdo y derecho, con tornillos y destornillador Torx", "Cable mini HDMI a HDMI y cable USB", "Diagrama de apertura (solo G41H y G61H)", "Certificado de calibración", "Guía de inicio rápido impresa"], texto: ["Cámaras portátiles especialmente diseñadas para la medición de la temperatura con imagen de alto rendimiento y análisis completo. Están equipadas con un detector térmico HIKMICRO de 640 x 512 (327.680) resolución y una resolución óptica de 8MP. Disponen de teleconvertidores de 0,5X, 2X y 3,3X que proporcionan diferentes campos de visión, ofreciendo más opciones cuando se enfrentan a diferentes escenarios. El dispositivo se aplica principalmente a diversas industrias, como subestaciones, plantas petroquímicas y fábricas de mecanizado, etc.", "La resolución IR de hasta 640 x 512 (327680 píxeles) le permite obtener una imagen térmica en HD. Además, con el medidor de distancia de láser puede hacer el cálculo del tamaño del punto. Con la distancia y el IFOV puede crear muy simple el tamaño del punto. Distancia (m) x IFOV = tamaño mínimo del punto (mm)", "Admiten 4 tipos de modo de enfoque (enfoque automático continuo, enfoque automático, enfoque asistido por láser y enfoque manual) para alcanzar imágenes más claras y lograr una temperatura más precisa. Lentes intercambiables de 0.5X, 2X, 3.3X están disponibles para elegir. Diferentes teleconvertidores brindan diferentes campos de visión, lo que brinda más opciones cuando se enfrentan diferentes escenarios. Su frecuencia de imagen ultra alta (50 Hz) ofrece videos y mediciones fluidos mientras se desplaza por escenas o ve objetivos en movimiento."], docs: [{"nombre": "Catálogo Serie G", "url": "assets/docs/hikmicro/hikmicro-serie-g-catalogo.pdf"}] },
  {"slug": "hikmicro-g31", "serie": "serie-g", "nombre": "HIKMICRO G31", "cat": "termografia", "sub": "nivel-semi", "desc": "Cámara termográfica de la Serie G con resolución infrarroja de 384 × 288 píxeles y rango de -20 °C a 650 °C.", "img": "assets/img/productos/hikmicro-g31.jpg", "galeria": ["assets/img/productos/hikmicro-g31-2.jpg", "assets/img/productos/hikmicro-g31-3.jpg", "assets/img/productos/hikmicro-g31-4.jpg", "assets/img/productos/hikmicro-serie-g-lateral.jpg", "assets/img/productos/hikmicro-serie-g-trasera.jpg", "assets/img/productos/hikmicro-g31-uso-1.jpg", "assets/img/productos/hikmicro-serie-g-uso-tablero.jpg", "assets/img/productos/hikmicro-serie-g-uso-subestacion.jpg"], "specs": [["Resolución infrarroja", "384 × 288 (110.592 píxeles)"], ["SuperIR", "768 × 576"], ["Sensibilidad térmica (NETD)", "< 35 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "50 Hz"], ["Rango espectral", "7,5 a 14 μm"], ["Longitud focal", "15 mm, F1.0"], ["Campo de visión", "25° × 19°"], ["Resolución espacial (IFOV)", "1,13 mrad"], ["Distancia mínima de enfoque", "0,2 m"], ["Enfoque", "AF asistido por láser, AF continuo, AF, manual y AF táctil; aprox. 2 segundos"], ["Rango de temperatura", "-20 °C a 650 °C"], ["Precisión", "±2 °C o ±2 %"], ["Cámara visible", "3264 × 2448 (8 MP)"], ["Pantalla", "LCD táctil de 4,3\", 800 × 480"], ["Zoom digital", "1x a 8x continuo"], ["Lentes opcionales", "Gran angular 0,5X, teleobjetivo 2X y 3,3X"], ["Telémetro láser", "50 m en interior, 10 m en exterior"], ["Almacenamiento", "Tarjeta microSD de 64 GB (aprox. 60.000 imágenes)"], ["Formatos", "JPEG, MP4 y video radiométrico"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB-C, HDMI, GPS y brújula"], ["Baterías", "3 baterías de ion de litio intercambiables, aprox. 4 horas cada una"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de trabajo", "-20 °C a 50 °C"], ["Peso", "Aprox. 1.058 g"], ["Dimensiones", "284,7 × 120,6 × 124,5 mm"]], "docs": [{"nombre": "Hoja de datos G31", "url": "assets/docs/hikmicro/hikmicro-g31-hoja-de-datos.pdf"}, {"nombre": "Catálogo Serie G", "url": "assets/docs/hikmicro/hikmicro-serie-g-catalogo.pdf"}], "caracteristicas": ["Módulo térmico de alta sensibilidad con resolución de 384 × 288; SuperIR hasta 768 × 576.", "Cámara visual de 8 MP, fusión de imágenes de doble espectro e imagen en imagen.", "Amplio rango de medición de temperatura: -20 °C a 650 °C.", "Alta precisión de medición: máx. ±2 °C o ±2 %.", "Pantalla táctil LCD de 4,3\" con resolución de 800 × 480.", "Telémetro láser y puntero láser de larga distancia.", "Luz LED que convierte al equipo en linterna cuando se necesita.", "Zoom digital continuo de 1x a 8x y múltiples paletas de color."], "incluye": ["Cámara termográfica", "3 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 64 GB", "Estuche de transporte resistente", "Tapa de la lente", "Correas y soportes de muñeca izquierdo y derecho, con tornillos y destornillador Torx", "Cable mini HDMI a HDMI y cable USB", "Certificado de calibración", "Guía de inicio rápido impresa"]},
  {"slug": "hikmicro-g41", "serie": "serie-g", "nombre": "HIKMICRO G41", "cat": "termografia", "sub": "nivel-semi", "desc": "Cámara termográfica de la Serie G con resolución infrarroja de 480 × 360 píxeles y rango de -20 °C a 650 °C.", "img": "assets/img/productos/hikmicro-g41.jpg", "galeria": ["assets/img/productos/hikmicro-g41-2.jpg", "assets/img/productos/hikmicro-g41-3.jpg", "assets/img/productos/hikmicro-g41-4.jpg", "assets/img/productos/hikmicro-serie-g-lateral.jpg", "assets/img/productos/hikmicro-serie-g-trasera.jpg", "assets/img/productos/hikmicro-g41-uso-1.jpg", "assets/img/productos/hikmicro-serie-g-uso-tablero.jpg", "assets/img/productos/hikmicro-serie-g-uso-subestacion.jpg"], "specs": [["Resolución infrarroja", "480 × 360 (172.800 píxeles)"], ["SuperIR", "960 × 720"], ["Sensibilidad térmica (NETD)", "< 35 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "50 Hz"], ["Rango espectral", "7,5 a 14 μm"], ["Longitud focal", "25 mm, F1.0"], ["Campo de visión", "18,7° × 14°"], ["Resolución espacial (IFOV)", "0,68 mrad"], ["Distancia mínima de enfoque", "0,3 m"], ["Enfoque", "AF asistido por láser, AF continuo, AF, manual y AF táctil; aprox. 2 segundos"], ["Rango de temperatura", "-20 °C a 650 °C"], ["Precisión", "±2 °C o ±2 %"], ["Cámara visible", "3264 × 2448 (8 MP)"], ["Pantalla", "LCD táctil de 4,3\", 800 × 480"], ["Zoom digital", "1x a 8x continuo"], ["Lentes opcionales", "Gran angular 0,5X, teleobjetivo 2X y 3,3X"], ["Telémetro láser", "50 m en interior, 10 m en exterior"], ["Almacenamiento", "Tarjeta microSD de 64 GB (aprox. 60.000 imágenes)"], ["Formatos", "JPEG, MP4 y video radiométrico"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB-C, HDMI, GPS y brújula"], ["Baterías", "3 baterías de ion de litio intercambiables, aprox. 4 horas cada una"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de trabajo", "-20 °C a 50 °C"], ["Peso", "Aprox. 1.058 g"], ["Dimensiones", "284,7 × 120,6 × 124,5 mm"]], "docs": [{"nombre": "Hoja de datos G41", "url": "assets/docs/hikmicro/hikmicro-g41-hoja-de-datos.pdf"}, {"nombre": "Catálogo Serie G", "url": "assets/docs/hikmicro/hikmicro-serie-g-catalogo.pdf"}], "caracteristicas": ["Módulo térmico de alta sensibilidad con resolución de 480 × 360; SuperIR hasta 960 × 720.", "Cámara visual de 8 MP, fusión de imágenes de doble espectro e imagen en imagen.", "Amplio rango de medición de temperatura: -20 °C a 650 °C.", "Alta precisión de medición: máx. ±2 °C o ±2 %.", "Pantalla táctil LCD de 4,3\" con resolución de 800 × 480.", "Telémetro láser y puntero láser de larga distancia.", "Luz LED que convierte al equipo en linterna cuando se necesita.", "Zoom digital continuo de 1x a 8x y múltiples paletas de color."], "incluye": ["Cámara termográfica", "3 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 64 GB", "Estuche de transporte resistente", "Tapa de la lente", "Correas y soportes de muñeca izquierdo y derecho, con tornillos y destornillador Torx", "Cable mini HDMI a HDMI y cable USB", "Certificado de calibración", "Guía de inicio rápido impresa"]},
  {"slug": "hikmicro-g41h", "serie": "serie-g", "nombre": "HIKMICRO G41H", "cat": "termografia", "sub": "nivel-semi", "desc": "Versión de alta temperatura del G41: resolución infrarroja de 480 × 360 píxeles y rango de -20 °C a 2.000 °C.", "img": "assets/img/productos/hikmicro-g41h.jpg", "galeria": ["assets/img/productos/hikmicro-g41h-2.jpg", "assets/img/productos/hikmicro-g41h-3.jpg", "assets/img/productos/hikmicro-serie-g-lateral.jpg", "assets/img/productos/hikmicro-serie-g-trasera.jpg", "assets/img/productos/hikmicro-g41h-g61h-apertura.jpg", "assets/img/productos/hikmicro-serie-g-uso-tablero.jpg", "assets/img/productos/hikmicro-serie-g-uso-subestacion.jpg"], "specs": [["Resolución infrarroja", "480 × 360 (172.800 píxeles)"], ["SuperIR", "960 × 720"], ["Sensibilidad térmica (NETD)", "< 35 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "50 Hz"], ["Rango espectral", "7,5 a 14 μm"], ["Longitud focal", "25 mm, F1.0"], ["Campo de visión", "18,7° × 14°"], ["Resolución espacial (IFOV)", "0,68 mrad"], ["Distancia mínima de enfoque", "0,3 m"], ["Enfoque", "AF asistido por láser, AF continuo, AF, manual y AF táctil; aprox. 2 segundos"], ["Rango de temperatura", "-20 °C a 2.000 °C"], ["Precisión", "±2 °C o ±2 %"], ["Cámara visible", "3264 × 2448 (8 MP)"], ["Pantalla", "LCD táctil de 4,3\", 800 × 480"], ["Zoom digital", "1x a 8x continuo"], ["Lentes opcionales", "Gran angular 0,5X, teleobjetivo 2X y 3,3X"], ["Telémetro láser", "50 m en interior, 10 m en exterior"], ["Almacenamiento", "Tarjeta microSD de 64 GB (aprox. 60.000 imágenes)"], ["Formatos", "JPEG, MP4 y video radiométrico"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB-C, HDMI, GPS y brújula"], ["Baterías", "3 baterías de ion de litio intercambiables, aprox. 4 horas cada una"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de trabajo", "-20 °C a 50 °C"], ["Peso", "Aprox. 1.058 g"], ["Dimensiones", "284,7 × 120,6 × 124,5 mm"]], "docs": [{"nombre": "Hoja de datos G41H", "url": "assets/docs/hikmicro/hikmicro-g41h-hoja-de-datos.pdf"}, {"nombre": "Catálogo Serie G", "url": "assets/docs/hikmicro/hikmicro-serie-g-catalogo.pdf"}], "caracteristicas": ["Módulo térmico de alta sensibilidad con resolución de 480 × 360; SuperIR hasta 960 × 720.", "Cámara visual de 8 MP, fusión de imágenes de doble espectro e imagen en imagen.", "Amplio rango de medición de temperatura: -20 °C a 2.000 °C.", "Alta precisión de medición: máx. ±2 °C o ±2 %.", "Pantalla táctil LCD de 4,3\" con resolución de 800 × 480.", "Telémetro láser y puntero láser de larga distancia.", "Luz LED que convierte al equipo en linterna cuando se necesita.", "Zoom digital continuo de 1x a 8x y múltiples paletas de color."], "incluye": ["Cámara termográfica", "3 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 64 GB", "Estuche de transporte resistente", "Tapa de la lente", "Correas y soportes de muñeca izquierdo y derecho, con tornillos y destornillador Torx", "Cable mini HDMI a HDMI y cable USB", "Diagrama de apertura", "Certificado de calibración", "Guía de inicio rápido impresa"]},
  {"slug": "hikmicro-g61", "serie": "serie-g", "nombre": "HIKMICRO G61", "cat": "termografia", "sub": "nivel-semi", "desc": "Cámara termográfica de la Serie G con resolución infrarroja de 640 × 480 píxeles y rango de -20 °C a 650 °C.", "img": "assets/img/productos/hikmicro-g61.jpg", "galeria": ["assets/img/productos/hikmicro-g61-2.jpg", "assets/img/productos/hikmicro-g61-3.jpg", "assets/img/productos/hikmicro-g61-4.jpg", "assets/img/productos/hikmicro-serie-g-lateral.jpg", "assets/img/productos/hikmicro-serie-g-trasera.jpg", "assets/img/productos/hikmicro-g61-uso-1.jpg", "assets/img/productos/hikmicro-g61-uso-2.jpg", "assets/img/productos/hikmicro-serie-g-uso-tablero.jpg", "assets/img/productos/hikmicro-serie-g-uso-subestacion.jpg"], "specs": [["Resolución infrarroja", "640 × 480 (307.200 píxeles)"], ["SuperIR", "1280 × 960"], ["Sensibilidad térmica (NETD)", "< 35 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "50 Hz"], ["Rango espectral", "7,5 a 14 μm"], ["Longitud focal", "25 mm, F1.0"], ["Campo de visión", "25° × 19°"], ["Resolución espacial (IFOV)", "0,68 mrad"], ["Distancia mínima de enfoque", "0,3 m"], ["Enfoque", "AF asistido por láser, AF continuo, AF, manual y AF táctil; aprox. 2 segundos"], ["Rango de temperatura", "-20 °C a 650 °C"], ["Precisión", "±2 °C o ±2 %"], ["Cámara visible", "3264 × 2448 (8 MP)"], ["Pantalla", "LCD táctil de 4,3\", 800 × 480"], ["Zoom digital", "1x a 8x continuo"], ["Lentes opcionales", "Gran angular 0,5X, teleobjetivo 2X y 3,3X"], ["Telémetro láser", "50 m en interior, 10 m en exterior"], ["Almacenamiento", "Tarjeta microSD de 64 GB (aprox. 60.000 imágenes)"], ["Formatos", "JPEG, MP4 y video radiométrico"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB-C, HDMI, GPS y brújula"], ["Baterías", "3 baterías de ion de litio intercambiables, aprox. 4 horas cada una"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de trabajo", "-20 °C a 50 °C"], ["Peso", "Aprox. 1.058 g"], ["Dimensiones", "284,7 × 120,6 × 124,5 mm"]], "docs": [{"nombre": "Hoja de datos G61", "url": "assets/docs/hikmicro/hikmicro-g61-hoja-de-datos.pdf"}, {"nombre": "Catálogo Serie G", "url": "assets/docs/hikmicro/hikmicro-serie-g-catalogo.pdf"}], "caracteristicas": ["Módulo térmico de alta sensibilidad con resolución de 640 × 480; SuperIR hasta 1280 × 960.", "Cámara visual de 8 MP, fusión de imágenes de doble espectro e imagen en imagen.", "Amplio rango de medición de temperatura: -20 °C a 650 °C.", "Alta precisión de medición: máx. ±2 °C o ±2 %.", "Pantalla táctil LCD de 4,3\" con resolución de 800 × 480.", "Telémetro láser y puntero láser de larga distancia.", "Luz LED que convierte al equipo en linterna cuando se necesita.", "Zoom digital continuo de 1x a 8x y múltiples paletas de color."], "incluye": ["Cámara termográfica", "3 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 64 GB", "Estuche de transporte resistente", "Tapa de la lente", "Correas y soportes de muñeca izquierdo y derecho, con tornillos y destornillador Torx", "Cable mini HDMI a HDMI y cable USB", "Certificado de calibración", "Guía de inicio rápido impresa"]},
  {"slug": "hikmicro-g61h", "serie": "serie-g", "nombre": "HIKMICRO G61H", "cat": "termografia", "sub": "nivel-semi", "desc": "Versión de alta temperatura del G61: resolución infrarroja de 640 × 480 píxeles y rango de -20 °C a 2.000 °C.", "img": "assets/img/productos/hikmicro-g61h.jpg", "galeria": ["assets/img/productos/hikmicro-g61h-2.jpg", "assets/img/productos/hikmicro-g61h-3.jpg", "assets/img/productos/hikmicro-serie-g-lateral.jpg", "assets/img/productos/hikmicro-serie-g-trasera.jpg", "assets/img/productos/hikmicro-g41h-g61h-apertura.jpg", "assets/img/productos/hikmicro-g61h-uso-1.jpg", "assets/img/productos/hikmicro-serie-g-uso-tablero.jpg", "assets/img/productos/hikmicro-serie-g-uso-subestacion.jpg"], "specs": [["Resolución infrarroja", "640 × 480 (307.200 píxeles)"], ["SuperIR", "1280 × 960"], ["Sensibilidad térmica (NETD)", "< 30 mK (a 25 °C, F#1.0)"], ["Frecuencia de imagen", "50 Hz"], ["Rango espectral", "7,5 a 14 μm"], ["Longitud focal", "25 mm, F1.0"], ["Campo de visión", "25° × 19°"], ["Resolución espacial (IFOV)", "0,68 mrad"], ["Distancia mínima de enfoque", "0,3 m"], ["Enfoque", "AF asistido por láser, AF continuo, AF, manual y AF táctil; aprox. 2 segundos"], ["Rango de temperatura", "-20 °C a 2.000 °C"], ["Precisión", "±2 °C o ±2 %"], ["Cámara visible", "3264 × 2448 (8 MP)"], ["Pantalla", "LCD táctil de 4,3\", 800 × 480"], ["Zoom digital", "1x a 8x continuo"], ["Lentes opcionales", "Gran angular 0,5X, teleobjetivo 2X y 3,3X"], ["Telémetro láser", "50 m en interior, 10 m en exterior"], ["Almacenamiento", "Tarjeta microSD de 64 GB (aprox. 60.000 imágenes)"], ["Formatos", "JPEG, MP4 y video radiométrico"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, Bluetooth 4.2, USB-C, HDMI, GPS y brújula"], ["Baterías", "3 baterías de ion de litio intercambiables, aprox. 4 horas cada una"], ["Protección", "IP54, resistente a caídas de 2 m"], ["Temperatura de trabajo", "-20 °C a 50 °C"], ["Peso", "Aprox. 1.058 g"], ["Dimensiones", "284,7 × 120,6 × 124,5 mm"]], "docs": [{"nombre": "Hoja de datos G61H", "url": "assets/docs/hikmicro/hikmicro-g61h-hoja-de-datos.pdf"}, {"nombre": "Catálogo Serie G", "url": "assets/docs/hikmicro/hikmicro-serie-g-catalogo.pdf"}], "caracteristicas": ["Módulo térmico de alta sensibilidad con resolución de 640 × 480; SuperIR hasta 1280 × 960.", "Cámara visual de 8 MP, fusión de imágenes de doble espectro e imagen en imagen.", "Amplio rango de medición de temperatura: -20 °C a 2.000 °C.", "Alta precisión de medición: máx. ±2 °C o ±2 %.", "Pantalla táctil LCD de 4,3\" con resolución de 800 × 480.", "Telémetro láser y puntero láser de larga distancia.", "Luz LED que convierte al equipo en linterna cuando se necesita.", "Zoom digital continuo de 1x a 8x y múltiples paletas de color."], "incluye": ["Cámara termográfica", "3 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 64 GB", "Estuche de transporte resistente", "Tapa de la lente", "Correas y soportes de muñeca izquierdo y derecho, con tornillos y destornillador Torx", "Cable mini HDMI a HDMI y cable USB", "Diagrama de apertura", "Certificado de calibración", "Guía de inicio rápido impresa"]},
  { slug: "serie-sp", sub: "nivel-pro", nombre: "Serie SP", cat: "termografia", desc: "Cámara térmica de alto rendimiento para expertos.", img: "assets/img/productos/hikmicro-serie-sp.jpg", galeria: ["assets/img/productos/hikmicro-serie-sp-2.jpg", "assets/img/productos/hikmicro-serie-sp-3.jpg", "assets/img/productos/hikmicro-serie-sp-4.jpg", "assets/img/productos/hikmicro-serie-sp-5.jpg", "assets/img/productos/hikmicro-serie-sp-visor.jpg", "assets/img/productos/hikmicro-serie-sp-uso.jpg"], texto: ["Las cámaras termográficas portátil de alto rendimiento HIKMICRO SP son ideales para inspecciones industriales, predictivas, de petróleo y gas y de mantenimiento de servicios públicos. HIKMICRO Serie SP tiene un detector HIKMICRO VOx de alta sensibilidad (NETD < 30 mK) y alta resolución (640 × 480), y la calibración de temperatura es de hasta 650 °C en los modelos SP40 y SP60, y de hasta 2200 °C en los modelos SP40H, SP60H, SP100H y SP120H. Estas cámaras termográficas flexibles y ergonómicas proporcionan un visor electrónico y una lente giratoria de 180°, lo que facilita las inspecciones al aire libre durante un día prolongado. Las características avanzadas ayudan a los profesionales de la termografía a inspeccionar fácilmente los equipos y encontrar signos de mal funcionamiento, como anotaciones de GPS y brújula, zoom digital continuo y nivel y 1-Tap level and span.", "Conectar la aplicación HIKMICRO Viewer o el software HIKMICRO Analyzer para transferir, analizar y compartir imágenes y generar informes de forma gratuita.", "Conectar (vía Wi-Fi o Hotspot) a la HIKMICRO Viewer App para transmitir imágenes de la cámara a un teléfono móvil. Analizar, compartir las imágenes y generar informes en tiempo real, in situ."], caracTitulo: "Características de la Serie SP", caracteristicas: ["Tecnología SuperIR: amplía la imagen 4 veces para obtener imágenes radiométricas, en directo y grabadas, con el máximo nivel de detalle.", "Enfoque rápido en 1 segundo con 5 modos: AF asistido por láser, AF continuo, AF, enfoque manual y AF táctil.", "Pantalla que gira 90° y lente que gira 180°, para inspeccionar por encima o por debajo del objeto manteniendo la distancia de seguridad.", "Diseñada para exteriores: protección IP54 y resistencia a caídas de 1 m.", "Visor electrónico OLED de 1024 × 768 (SP60, SP60H, SP100H y SP120H). El SP100H y el SP120H suman una pantalla táctil OLED de 5,1\" Full HD con brillo automático.", "Nivel y ganancia en 1 toque, además de los modos manual y automático, para destacar problemas al instante.", "Rango de medición de hasta 2200 °C en los modelos H, para hornos industriales, refractarios y fundición.", "Alta precisión en SP100H y SP120H: NETD < 20 mK y píxel de 12 μm.", "Lentes intercambiables con distintos campos de visión para cada aplicación.", "Telémetro láser integrado para medir distancias y áreas.", "5 modos de imagen: térmico, visual, fusión, PIP y blending.", "Anotaciones de voz, texto, códigos QR, GPS y brújula en las imágenes.", "Zoom digital continuo de 1x a 12x.", "Soporte de microscopio opcional con lente macro para observar detalles minúsculos (SP40, SP40H, SP60 y SP60H).", "2 baterías intercambiables y cargador de doble bahía: hasta 8 horas de funcionamiento.", "Software HIKMICRO Analyzer para PC con licencia gratuita y app HIKMICRO Viewer vía Wi-Fi para compartir imágenes e informes."], specsColumnas: ["SP40", "SP40H", "SP60", "SP60H", "SP100H", "SP120H"], specs: [["Resolución IR", "480 × 360", "480 × 360", "640 × 480", "640 × 480", "1040 × 832", "1280 × 1024"], ["Sensibilidad térmica (NETD)", "< 30 mK", "< 30 mK", "< 30 mK", "< 30 mK", "< 20 mK", "< 20 mK"], ["Tamaño de píxel", "17 μm", "17 μm", "17 μm", "17 μm", "12 μm", "12 μm"], ["Frecuencia de imagen", "30 Hz", "30 Hz", "30 Hz", "30 Hz", "30 Hz", "30 Hz"], ["Rango espectral", "7,5 a 14 μm", "7,5 a 14 μm", "7,5 a 14 μm", "7,5 a 14 μm", "7,5 a 14 μm", "7,5 a 14 μm"], ["Lentes", "L6, L9, L19, L37", "L6, L9, L19, L37", "L8, L12, L25, L50", "L8, L12, L25, L50", "L8, L12, L25, L50", "L8, L12, L25, L50"], ["Campo de visión (lente estándar)", "L19: 18,7° × 14°", "L19: 18,7° × 14°", "L25: 24,8° × 18,7°", "L25: 24,8° × 18,7°", "L25: 25° × 20°", "L25: 25° × 20°"], ["Resolución espacial (IFOV, lente estándar)", "0,66 mrad", "0,66 mrad", "0,66 mrad", "0,66 mrad", "0,42 mrad", "0,34 mrad"], ["Modos de enfoque", "AF asistido por láser, AF continuo, AF, manual y táctil", "AF asistido por láser, AF continuo, AF, manual y táctil", "AF asistido por láser, AF continuo, AF, manual y táctil", "AF asistido por láser, AF continuo, AF, manual y táctil", "AF asistido por láser, AF continuo, AF, manual y táctil", "AF asistido por láser, AF continuo, AF, manual y táctil"], ["SuperIR", "Sí, en imágenes capturadas", "Sí, en imágenes capturadas", "Sí, en imágenes capturadas", "Sí, en imágenes capturadas", "Sí, en imágenes capturadas", "Sí, en imágenes capturadas"], ["Rango de temperatura", "-20 a 650 °C", "-40 a 2200 °C", "-20 a 650 °C", "-40 a 2200 °C", "-40 a 2200 °C", "-40 a 2200 °C"], ["Precisión", "±1 °C a ±2 °C o ±1 % a ±2 % según rango", "±1 °C a ±2 °C o ±1 % a ±2 % según rango", "±1 °C a ±2 °C o ±1 % a ±2 % según rango", "±1 °C a ±2 °C o ±1 % a ±2 % según rango", "±1 °C a ±2 °C o ±1 % a ±2 % según rango", "±1 °C a ±2 °C o ±1 % a ±2 % según rango"], ["Cámara visual", "8 MP", "8 MP", "8 MP", "8 MP", "13 MP", "13 MP"], ["Pantalla", "Táctil LCD 5\", 1280 × 720", "Táctil LCD 5\", 1280 × 720", "Táctil LCD 5\", 1280 × 720", "Táctil LCD 5\", 1280 × 720", "Táctil OLED 5,1\", 1920 × 1080", "Táctil OLED 5,1\", 1920 × 1080"], ["Visor", "No", "No", "OLED 1024 × 768", "OLED 1024 × 768", "OLED 1024 × 768", "OLED 1024 × 768"], ["Zoom digital", "1x a 12x continuo", "1x a 12x continuo", "1x a 12x continuo", "1x a 12x continuo", "1x a 12x continuo", "1x a 12x continuo"], ["Modos de imagen", "Térmico, visual, fusión, PIP y blending", "Térmico, visual, fusión, PIP y blending", "Térmico, visual, fusión, PIP y blending", "Térmico, visual, fusión, PIP y blending", "Térmico, visual, fusión, PIP y blending", "Térmico, visual, fusión, PIP y blending"], ["Paletas", "Blanco caliente, negro caliente, arcoíris, hierro, rojo caliente, fusión, lluvia, azul-rojo", "Blanco caliente, negro caliente, arcoíris, hierro, rojo caliente, fusión, lluvia, azul-rojo", "Blanco caliente, negro caliente, arcoíris, hierro, rojo caliente, fusión, lluvia, azul-rojo", "Blanco caliente, negro caliente, arcoíris, hierro, rojo caliente, fusión, lluvia, azul-rojo", "Blanco caliente, negro caliente, arcoíris, hierro, rojo caliente, fusión, lluvia, azul-rojo", "Blanco caliente, negro caliente, arcoíris, hierro, rojo caliente, fusión, lluvia, azul-rojo"], ["Herramientas de medición", "Punto central, caliente y frío; Delta T, 10 puntos, 1 línea, 5 rectángulos, 5 círculos", "Punto central, caliente y frío; Delta T, 10 puntos, 1 línea, 5 rectángulos, 5 círculos", "Punto central, caliente y frío; Delta T, 10 puntos, 1 línea, 5 rectángulos, 5 círculos", "Punto central, caliente y frío; Delta T, 10 puntos, 1 línea, 5 rectángulos, 5 círculos", "Punto central, caliente y frío; Delta T, 10 puntos, 1 línea, 5 rectángulos, 5 círculos", "Punto central, caliente y frío; Delta T, 10 puntos, 1 línea, 5 rectángulos, 5 círculos"], ["Capacidad de imágenes", "Aprox. 130.000", "Aprox. 130.000", "Aprox. 130.000", "Aprox. 130.000", "Aprox. 50.000", "Aprox. 45.000"], ["Video", "MP4 420 h; radiométrico 72 h", "MP4 420 h; radiométrico 72 h", "MP4 500 h; radiométrico 38 h", "MP4 500 h; radiométrico 38 h", "MP4 100 h; radiométrico 13 h", "MP4 100 h; radiométrico 9 h"], ["Anotaciones", "Voz (60 s), texto, código QR, foto, etiqueta y boceto", "Voz (60 s), texto, código QR, foto, etiqueta y boceto", "Voz (60 s), texto, código QR, foto, etiqueta y boceto", "Voz (60 s), texto, código QR, foto, etiqueta y boceto", "Voz (60 s), texto, código QR, foto, etiqueta y boceto", "Voz (60 s), texto, código QR, foto, etiqueta y boceto"], ["Almacenamiento", "Tarjeta SD de 128 GB", "Tarjeta SD de 128 GB", "Tarjeta SD de 128 GB", "Tarjeta SD de 128 GB", "Tarjeta SD de 128 GB", "Tarjeta SD de 128 GB"], ["Wi-Fi / Bluetooth", "2,4 y 5 GHz / Bluetooth 4.2", "2,4 y 5 GHz / Bluetooth 4.2", "2,4 y 5 GHz / Bluetooth 4.2", "2,4 y 5 GHz / Bluetooth 4.2", "2,4 y 5 GHz / Bluetooth 4.2", "2,4 y 5 GHz / Bluetooth 4.2"], ["Interfaces", "USB tipo C y HDMI", "USB tipo C y HDMI", "USB tipo C y HDMI", "USB tipo C y HDMI", "USB tipo C y HDMI", "USB tipo C y HDMI"], ["Telémetro láser", "Interior 50 m; exterior 10 m", "Interior 50 m; exterior 10 m", "Interior 50 m; exterior 10 m", "Interior 50 m; exterior 10 m", "Interior 50 m; exterior 15 m", "Interior 50 m; exterior 15 m"], ["GPS y brújula", "Sí", "Sí", "Sí", "Sí", "Sí", "Sí"], ["Batería", "Iones de litio, intercambiable; aprox. 4 h", "Iones de litio, intercambiable; aprox. 4 h", "Iones de litio, intercambiable; aprox. 4 h", "Iones de litio, intercambiable; aprox. 4 h", "Iones de litio, intercambiable; aprox. 4 h", "Iones de litio, intercambiable; aprox. 4 h"], ["Tiempo de carga", "Aprox. 2,5 h", "Aprox. 2,5 h", "Aprox. 2,5 h", "Aprox. 2,5 h", "Aprox. 2,5 h", "Aprox. 2,5 h"], ["Protección", "IP54; caída de 1 m", "IP54; caída de 1 m", "IP54; caída de 1 m", "IP54; caída de 1 m", "IP54; caída de 1 m", "IP54; caída de 1 m"], ["Temperatura de operación", "-20 °C a 50 °C", "-20 °C a 50 °C", "-20 °C a 50 °C", "-20 °C a 50 °C", "-20 °C a 50 °C", "-20 °C a 50 °C"], ["Peso", "Aprox. 1451 g", "Aprox. 1451 g", "Aprox. 1481 g", "Aprox. 1481 g", "Aprox. 1550 g sin lente", "Aprox. 1550 g sin lente"], ["Dimensiones", "210,1 × 141,0 × 87,8 mm", "210,1 × 141,0 × 87,8 mm", "204,7 × 153,6 × 87,8 mm", "210,1 × 151,9 × 87,8 mm", "220,5 × 151,9 × 88,1 mm", "220,5 × 151,9 × 88,1 mm"], ["Garantía", "3 años equipo, 10 años detector, 2 años batería", "3 años equipo, 10 años detector, 2 años batería", "3 años equipo, 10 años detector, 2 años batería", "3 años equipo, 10 años detector, 2 años batería", "3 años equipo, 10 años detector, 2 años batería", "3 años equipo, 10 años detector, 2 años batería"]], incluye: ["Cámara termográfica", "2 baterías intercambiables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta SD de 128 GB", "Caja de transporte resistente", "Tapas de objetivo", "Pulseras y correa de cuello", "Cable USB-C a USB-C/A dos en uno", "Cable mini HDMI a HDMI", "Paño antipolvo", "Certificado de calibración", "Guía de inicio rápido impresa"], docs: [{"nombre": "Hoja de datos SP40", "url": "assets/docs/hikmicro/hikmicro-sp40-hoja-de-datos.pdf"}, {"nombre": "Hoja de datos SP40H", "url": "assets/docs/hikmicro/hikmicro-sp40h-hoja-de-datos.pdf"}, {"nombre": "Hoja de datos SP60", "url": "assets/docs/hikmicro/hikmicro-sp60-hoja-de-datos.pdf"}, {"nombre": "Hoja de datos SP60H", "url": "assets/docs/hikmicro/hikmicro-sp60h-hoja-de-datos.pdf"}, {"nombre": "Hoja de datos SP100H", "url": "assets/docs/hikmicro/hikmicro-sp100h-hoja-de-datos.pdf"}, {"nombre": "Hoja de datos SP120H", "url": "assets/docs/hikmicro/hikmicro-sp120h-hoja-de-datos.pdf"}, {"nombre": "Folleto Serie SP", "url": "https://webassets.hikmicrotech.com/global/asset/353e341761ea4a228881a817b0a28cd6.pdf"}] },
  // ---------- Cámaras acústicas ----------
  {"slug": "hikmicro-ai56", "nombre": "HIKMICRO AI56", "cat": "camaras-acusticas", "desc": "Cámara acústica compacta con 64 micrófonos MEMS para detectar fugas de gas e identificar descargas parciales.", "texto": ["La matriz de 64 micrófonos MEMS permite una eficaz detección de fugas de gases e identificación de descargas parciales. Su diseño compacto mejora la portabilidad para la resolución diaria de problemas en espacios reducidos."], "caracteristicas": ["Micrófonos MEMS de bajo ruido con ancho de banda ajustable de 0 a 96 kHz: localiza al instante fugas de gas y descargas parciales en sistemas de alta tensión.", "Visualización en tiempo real de las fugas, con estimación de la tasa de fuga y de su costo durante la inspección.", "Filtra el ruido para «ver» el sonido en una pantalla táctil LCD de 4,3\", incluso en entornos ruidosos.", "Detección inteligente de descargas parciales: identifica descargas corona, flotantes, superficiales o internas en sistemas de alta tensión, y las guarda para documentación e informes.", "Software Analyzer Acoustic para PC incluido sin costo ni cuotas: cuantifique problemas, analice imágenes y genere informes para reparaciones, auditorías o programas de ahorro energético.", "Anotaciones de voz y notas de texto en la imagen para una inspección más eficiente.", "Incluye 3 baterías de ion de litio recargables y un cargador de doble bahía.", "Hasta 10 horas de funcionamiento."], "specs": [["Número de micrófonos", "64 micrófonos MEMS"], ["Ancho de banda", "0 a 96 kHz, ajustable; muestreo MEMS de 192 kHz"], ["Distancia de detección", "0,3 a 150 m"], ["Campo de visión de la cámara", "50,2° × 35,4°"], ["Resolución de imagen acústica", "800 × 480"], ["Frecuencia de imagen acústica", "25 fps"], ["Detección de fugas", "> 0,008 l/min a 6 bar desde 0,5 m; > 0,013 l/min a 5 bar desde 1 m"], ["Rango dinámico", "Límite inferior < -15 dB; límite superior > 120 dB"], ["Paletas", "Blanco-negro, negro-blanco, arcoíris, fusión, hierro, rojo-negro, lluvia y azul-rojo"], ["Pantalla", "Táctil LCD de 4,3\""], ["Autonomía", "Hasta 10 horas con las 3 baterías incluidas"], ["Cámara visual", "2688 × 1944 (5 MP)"], ["Zoom digital", "1x a 8x continuo"], ["Almacenamiento", "Tarjeta SD de 64 GB, hasta 128 GB"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz, USB-C y HDMI"], ["Protección", "IP40, resistente a caídas de 1,2 m"], ["Garantía del fabricante", "3 años para el equipo y 2 años para la batería"]], "img": "assets/img/productos/hikmicro-ai56.jpg", "incluye": ["Cámara acústica", "3 baterías recargables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 64 GB", "Estuche de transporte resistente", "Soportes de muñeca izquierdo y derecho, tornillo y destornillador Torx", "Correa de cuello y correas de muñeca", "Adaptador de trípode", "Tapa protectora del micrófono", "Cable USB-C a USB-C/A dos en uno", "Cable mini HDMI a HDMI", "Certificado de calibración", "Guía de inicio rápido impresa"], "docs": [{"nombre": "Ficha técnica AI56", "url": "assets/docs/hikmicro/hikmicro-ai56-ficha-tecnica.pdf"}, {"nombre": "Folleto Serie AI", "url": "assets/docs/hikmicro/hikmicro-serie-ai-folleto.pdf"}], "galeria": ["assets/img/productos/hikmicro-ai56-2.jpg", "assets/img/productos/hikmicro-ai56-3.jpg", "assets/img/productos/hikmicro-ai56-4.jpg", "assets/img/productos/hikmicro-ai56-5.jpg", "assets/img/productos/hikmicro-ai56-6.jpg"]},
  {"slug": "hikmicro-ai56l", "nombre": "HIKMICRO AI56L", "cat": "camaras-acusticas", "desc": "Cámara acústica con 64 micrófonos MEMS y algoritmos especializados en la detección de fugas de gases industriales.", "texto": ["Sus algoritmos especializados y su matriz de 64 micrófonos MEMS detectan fugas de gases industriales con gran precisión. Está optimizada para la seguridad de la planta y el cumplimiento de la normativa ambiental."], "caracteristicas": ["Micrófonos MEMS de bajo ruido con ancho de banda ajustable de 0 a 96 kHz: localiza al instante fugas de gas y descargas parciales en sistemas de alta tensión.", "Visualización en tiempo real de las fugas, con estimación de la tasa de fuga y de su costo durante la inspección.", "Filtra el ruido para «ver» el sonido en una pantalla táctil LCD de 4,3\", incluso en entornos ruidosos.", "Software Analyzer Acoustic para PC incluido sin costo ni cuotas: cuantifique problemas, analice imágenes y genere informes para reparaciones, auditorías o programas de ahorro energético.", "Anotaciones de voz y notas de texto en la imagen para una inspección más eficiente.", "Incluye 3 baterías de ion de litio recargables y un cargador de doble bahía."], "specs": [["Número de micrófonos", "64 micrófonos MEMS"], ["Ancho de banda", "0 a 96 kHz, ajustable; muestreo MEMS de 192 kHz"], ["Distancia de detección", "0,3 a 150 m"], ["Campo de visión de la cámara", "50,2° × 35,4°"], ["Resolución de imagen acústica", "800 × 480"], ["Frecuencia de imagen acústica", "25 fps"], ["Detección de fugas", "> 0,008 l/min a 6 bar desde 0,5 m; > 0,013 l/min a 5 bar desde 1 m"], ["Rango dinámico", "Límite inferior < -15 dB; límite superior > 120 dB"], ["Paletas", "Blanco-negro, negro-blanco, arcoíris, fusión, hierro, rojo-negro, lluvia y azul-rojo"], ["Pantalla", "Táctil LCD de 4,3\""], ["Cámara visual", "2688 × 1944 (5 MP)"], ["Zoom digital", "1x a 16x continuo"], ["Almacenamiento", "Aprox. 20.000 imágenes o 60 horas de video"], ["Conectividad", "Wi-Fi 2,4 y 5 GHz"], ["Protección", "IP54, resistente a caídas de 1,2 m"], ["Peso", "Aprox. 940 g"], ["Dimensiones", "292,2 × 127 × 110,7 mm"], ["Autonomía", "Aprox. 3,5 horas por batería; 10,5 horas con las 3 baterías incluidas"]], "img": "assets/img/productos/hikmicro-ai56l.jpg", "incluye": ["Cámara acústica", "3 baterías recargables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 64 GB", "Estuche de transporte resistente", "Soportes de muñeca izquierdo y derecho, tornillo y destornillador Torx", "Correa de cuello y correas de muñeca", "Adaptador de trípode", "Tapa protectora del micrófono", "Cable USB-C a USB-C/A dos en uno", "Cable mini HDMI a HDMI", "Certificado de calibración", "Guía de inicio rápido impresa"], "docs": [{"nombre": "Hoja de datos AI56L", "url": "assets/docs/hikmicro/hikmicro-ai56l-hoja-de-datos.pdf"}, {"nombre": "Folleto Serie AI", "url": "assets/docs/hikmicro/hikmicro-serie-ai-folleto.pdf"}], "galeria": ["assets/img/productos/hikmicro-ai56l-2.jpg", "assets/img/productos/hikmicro-ai56l-3.jpg", "assets/img/productos/hikmicro-ai56l-4.jpg", "assets/img/productos/hikmicro-ai56l-uso-1.jpg", "assets/img/productos/hikmicro-ai56l-uso-2.jpg"]},
  {"slug": "hikmicro-ai76", "nombre": "HIKMICRO AI76", "cat": "camaras-acusticas", "desc": "Cámara acústica con 136 micrófonos MEMS para una sensibilidad superior en la detección de descargas parciales y fugas de gases.", "texto": ["Presenta 136 micrófonos MEMS para una sensibilidad superior en la detección de descargas parciales y fugas de gases. Está diseñada para ser fiable en tareas críticas de mantenimiento industrial y de servicios públicos.", "Puede combinarse con el módulo térmico opcional Mini3R: detección precisa de descargas parciales y análisis térmico en un solo dispositivo, ideal para inspecciones eléctricas exhaustivas."], "caracteristicas": ["Micrófonos MEMS de bajo ruido con ancho de banda ajustable de 0 a 96 kHz: localiza al instante fugas de gas y descargas parciales en sistemas de alta tensión.", "Visualización en tiempo real de las fugas, con estimación de la tasa de fuga y de su costo durante la inspección.", "Filtra el ruido para «ver» el sonido en una pantalla táctil LCD de 4,3\", incluso en entornos ruidosos.", "Detección inteligente de descargas parciales: identifica descargas corona, flotantes, superficiales o internas en sistemas de alta tensión, y las guarda para documentación e informes.", "Software Analyzer Acoustic para PC incluido sin costo ni cuotas: cuantifique problemas, analice imágenes y genere informes para reparaciones, auditorías o programas de ahorro energético.", "Anotaciones de voz y notas de texto en la imagen para una inspección más eficiente.", "Incluye 3 baterías de ion de litio recargables y un cargador de doble bahía.", "Hasta 6 horas de funcionamiento.", "Módulo térmico Mini3R opcional."], "specs": [["Cantidad de micrófonos", "136"], ["Resolución de imagen acústica", "800 × 480"], ["Ancho de banda", "0 a 96 kHz, rango ajustable; frecuencia de muestreo MEMS: 192 kHz"], ["Distancia", "0,3 a 150 m"], ["Paletas acústicas", "Blanco-negro, negro-blanco, arcoíris, fusión, hierro, rojo-negro, lluvia, azul-rojo"], ["Campo de visión de la cámara", "50,2° × 35,4°"], ["Visualización de intensidad sonora", "Punto de máxima intensidad"], ["Frecuencia de imagen", "25 fps"], ["Rango dinámico", "Límite inferior: < -15 dB; límite superior: > 120 dB"], ["Caudal de fuga detectable", "> 0,0047 l/min a 6 bar desde 0,5 m; > 0,0073 l/min a 5 bar desde 1 m"], ["Detección de descargas", "Detección automática a 50/60 Hz"], ["Tipos de descarga", "Corona, partículas, flotante y superficial"], ["Pantalla", "LCD táctil de 4,3 pulgadas, 800 × 480"], ["Brillo", "Manual / automático"], ["Zoom digital", "Continuo, de 1,0× a 16,0×"], ["Medio de almacenamiento", "Tarjeta SD extraíble de 64 GB"], ["Capacidad de almacenamiento de imágenes", "18.000 imágenes"], ["Anotaciones", "Nota de voz: máximo 60 segundos; nota de texto: máximo 255 caracteres"], ["Capacidad de video", "60 horas"], ["Formato de video", "MP4"], ["Wi-Fi", "802.11 b/g/n (2,4 GHz y 5 GHz)"], ["Bluetooth", "Bluetooth 4.1"], ["Interfaz HDMI", "HDMI-D"], ["Interfaz USB", "USB tipo C"], ["Autonomía de batería", "Aproximadamente 2 horas"], ["Tipo de batería", "Iones de litio, extraíble y recargable"], ["Tiempo de carga", "5 horas hasta carga completa"], ["Grado de protección", "IP54"], ["Alimentación", "5 V CC / 2 A (carga por USB)"], ["Altura de prueba de caída", "1,2 m"], ["Seguridad", "IEC 61010-1"], ["Compatibilidad electromagnética", "EN 301 489-1; EN 301 489-17; EN IEC 61000-6-2; EN IEC 61000-6-3; EN 61326-1"], ["Temperatura de operación", "-20 °C a 50 °C (-4 °F a 122 °F)"], ["Temperatura de almacenamiento", "-20 °C a 60 °C (-4 °F a 140 °F)"], ["Humedad relativa", "< 95 %, sin condensación"], ["Peso", "Aproximadamente 1.200 g"], ["Dimensiones", "310,4 × 165 × 117 mm (12,22 × 6,49 × 4,61 pulgadas)"], ["Montaje para trípode", "UNC 1/4\"-20"], ["Vibración", "2 g, IEC 60068-2-6"], ["Impacto", "25 g, IEC 60068-2-27"], ["Modelo disponible", "HM-AP5DN-W/W-AI76"]], "img": "assets/img/productos/hikmicro-ai76.jpg", "incluye": ["Cámara acústica", "3 baterías recargables", "Base de carga con adaptador y enchufes (US/UE/UK/AU)", "Tarjeta microSD de 64 GB", "Estuche de transporte resistente", "Soportes de muñeca izquierdo y derecho, tornillo y destornillador Torx", "Correa de cuello y correas de muñeca", "Adaptador de trípode", "Tapa protectora del micrófono", "Cable USB-C a USB-C/A dos en uno", "Cable mini HDMI a HDMI", "Certificado de calibración", "Guía de inicio rápido impresa"], "docs": [{"nombre": "Ficha técnica AI76", "url": "assets/docs/hikmicro/hikmicro-ai76-ficha-tecnica.pdf"}, {"nombre": "Folleto Serie AI", "url": "assets/docs/hikmicro/hikmicro-serie-ai-folleto.pdf"}], "galeria": ["assets/img/productos/hikmicro-ai76-2.jpg", "assets/img/productos/hikmicro-ai76-3.jpg", "assets/img/productos/hikmicro-ai76-4.jpg", "assets/img/productos/hikmicro-ai76-5.jpg", "assets/img/productos/hikmicro-ai76-6.jpg", "assets/img/productos/hikmicro-ai76-con-mini3r.jpg", "assets/img/productos/hikmicro-ai76-mini3r.jpg", "assets/img/productos/hikmicro-ai56l-uso-1.jpg", "assets/img/productos/hikmicro-ai56l-uso-2.jpg"]},

  // ---------- Amplificación de movimiento ----------
  {"slug": "iris-aione", "nombre": "IRIS aiONE", "cat": "amplificacion", "nuevo": true, "destacado": true, "desc": "Ecosistema todo en uno para medir, visualizar y comprender el movimiento con una claridad y rapidez sin precedentes. De datos complejos a decisiones claras, al instante.", "img": "assets/img/productos/iris-aione.jpg", "galeria": ["assets/img/productos/iris-aione-2.jpg", "assets/img/productos/iris-aione-3.jpg", "assets/img/productos/iris-aione-truesight.jpg", "assets/img/productos/iris-ma-manilla.jpg"], "texto": ["El futuro del análisis de movimiento basado en visión. IRIS aiONE™ es un ecosistema completo y todo en uno, diseñado para entregar la visión más completa de la salud de sus activos. Combina nuestra cámara IRIS MA™, la más avanzada y robusta, con el motor de análisis TrueSight™, desarrollado con técnicas de visión por computador e inteligencia artificial para maquinaria rotativa, bombas industriales y tuberías críticas. Así, la plataforma IRIS aiONE™ entrega respuestas accionables con claridad y rapidez.", "TrueSight™ identifica automáticamente los activos, los compara con las normas de la industria y permite integrar acelerómetros tradicionales para puntos inaccesibles o para el análisis de la condición de rodamientos. Esta solución todo en uno entrega la imagen completa del movimiento y permite a su equipo resolver problemas complejos y tomar decisiones críticas con total confianza, casi al instante.", "TrueSight™: la clave para sacar las conclusiones correctas. Los algoritmos patentados de RDI aprovechan cada píxel de la cámara como un sensor individual. Esto permite que el software TrueSight™ mida el movimiento real y calcule los valores reales de cada componente visible en la imagen, eliminando los puntos ciegos y las suposiciones propias de las mediciones tradicionales de un solo punto. Además de la visualización, TrueSight™ es una plataforma de análisis completa: conecta los datos de acelerómetros tradicionales con el video y es el motor de todas las funciones avanzadas, desde el análisis modal hasta el diagnóstico rotacional, en una sola interfaz intuitiva. Al transformar esta gran cantidad de datos de campo completo y de sensores en un informe único y claro sobre la salud de su activo, TrueSight™ entrega mucho más que datos: entrega la confianza que nace de un conocimiento real."], "caracTitulo": "Tres tecnologías revolucionarias. Una sola plataforma", "caracteristicas": ["Motion Amplification®, hacer visible lo invisible: nuestra tecnología patentada convierte cada píxel del sensor de la cámara en una medición precisa de desplazamiento, y permite visualizar los datos tanto en el dominio del tiempo como en el de la frecuencia.", "IRIS MA™, información inmediata en terreno: la cámara robusta, diseñada especialmente para dar vida a Motion Amplification®. Por primera vez es posible ejecutar Motion Amplification® en vivo directamente en la cámara, con resultados inmediatos en terreno.", "TrueSight™, véalo todo y no se pierda nada: mucho más que visualización, es una plataforma de análisis completa que conecta los datos de acelerómetros tradicionales con nuestro video en una potente solución todo en uno."], "videosTitulo": "Módulos TrueSight™ en acción", "videos": [{"titulo": "Motion Amplification®", "texto": "Amplificación de movimiento de una base fisurada: el movimiento invisible a simple vista se vuelve evidente.", "src": "assets/video/iris-aione/amplificacion-movimiento.mp4", "poster": "assets/video/iris-aione/amplificacion-movimiento.jpg", "bucle": true}, {"titulo": "TrueSight ID", "texto": "Identifique y analice al instante cada activo en su campo de visión. Con un solo clic, TrueSight ID usa reconocimiento inteligente para encontrar automáticamente todos los componentes del video y crear puntos de medición en ellos. Así se elimina la definición manual de las regiones de interés y se pasa de la configuración inicial a un conjunto completo de mediciones espectrales en segundos.", "src": "assets/video/iris-aione/truesight-id.mp4", "poster": "assets/video/iris-aione/truesight-id.jpg"}, {"titulo": "TrueSight Limit", "texto": "Valide al instante la salud de sus activos según las normas de la industria. TrueSight Limit compara los niveles de vibración medidos con una biblioteca integrada de normas o con sus propios umbrales, y entrega un resultado inmediato de aprobado o rechazado con imágenes codificadas por color que señalan las zonas de riesgo.", "src": "assets/video/iris-aione/truesight-limit.mp4", "poster": "assets/video/iris-aione/truesight-limit.jpg"}, {"titulo": "TrueSight Accel", "texto": "Lo mejor de dos mundos: video y acelerómetros. TrueSight Accel integra los datos de nuestro acelerómetro inalámbrico con el video de campo completo de la cámara. Así puede capturar datos precisos de alta frecuencia en rodamientos y otros puntos ocultos, sin perder de vista el movimiento general del activo.", "src": "assets/video/iris-aione/truesight-accel.mp4", "poster": "assets/video/iris-aione/truesight-accel.jpg"}, {"titulo": "TrueSight Rotate", "texto": "Deje de adivinar la causa raíz de la vibración en su maquinaria rotativa. TrueSight Rotate transforma datos complejos de vibración rotacional en una vista animada e intuitiva de la deformada operacional real del activo, para diagnosticar con confianza problemas como desbalanceo, desalineación y flexión del eje con evidencia visual clara.", "src": "assets/video/iris-aione/truesight-rotate.mp4", "poster": "assets/video/iris-aione/truesight-rotate.jpg"}, {"titulo": "TrueSight Highspeed", "texto": "No se pierda el momento crítico del impacto. TrueSight Highspeed le permite capturar, ralentizar y analizar con gran detalle los eventos transitorios más rápidos y otros fenómenos de alta frecuencia. Es la herramienta esencial para validar diseños, analizar fallas y comprender cualquier evento que ocurre en un abrir y cerrar de ojos.", "src": "assets/video/iris-aione/truesight-highspeed.mp4", "poster": "assets/video/iris-aione/truesight-highspeed.jpg"}, {"titulo": "TrueSight Modal", "texto": "Reduzca drásticamente el tiempo y la complejidad de las pruebas modales. TrueSight Modal usa los datos de video de campo completo para realizar análisis de deformada operacional (ODS) y análisis modal de forma más rápida e intuitiva que nunca, convirtiendo días de pruebas en cuestión de minutos."}], "docs": [{"nombre": "Información técnica IRIS aiONE", "url": "assets/docs/rdi/iris-aione-informacion-tecnica.pdf"}, {"nombre": "Ficha técnica IRIS MA aiONE", "url": "assets/docs/rdi/iris-ma-aione-ficha-tecnica.pdf"}, {"nombre": "Ficha técnica TrueSight Accel", "url": "assets/docs/rdi/truesight-accel-ficha-tecnica.pdf"}, {"nombre": "Ficha técnica TrueSight Rotate", "url": "assets/docs/rdi/truesight-rotate-ficha-tecnica.pdf"}, {"nombre": "Ficha técnica TrueSight ID", "url": "assets/docs/rdi/truesight-id-ficha-tecnica.pdf"}, {"nombre": "Ficha técnica TrueSight Limit", "url": "assets/docs/rdi/truesight-limit-ficha-tecnica.pdf"}]},
  {"slug": "iris-ma", "nombre": "IRIS MA", "cat": "amplificacion", "nuevo": true, "desc": "La primera cámara industrial del mundo con Motion Amplification® en vivo: le permite ver, medir y resolver sus problemas más difíciles en el mismo lugar.", "img": "assets/img/productos/iris-ma.jpg", "galeria": ["assets/img/productos/iris-aione.jpg", "assets/img/productos/iris-ma-3.jpg", "assets/img/productos/iris-aione-truesight.jpg", "assets/img/productos/iris-ma-manilla.jpg"], "texto": ["La potencia del laboratorio, en terreno, para un conocimiento real. Obtener datos limpios y confiables en ambientes industriales exigentes siempre ha sido un desafío, y la IRIS MA™ fue diseñada para resolverlo. No es una cámara de consumo dentro de una caja robusta: es un instrumento de adquisición de datos diseñado desde cero para uso industrial. Su sensor y su óptica avanzados capturan datos de movimiento de la más alta fidelidad y los transmiten directamente a un PC o pantalla conectada con el motor de análisis TrueSight™. Así puede ver Motion Amplification® en vivo y en tiempo real, con la confianza de que lo que observa se basa en los datos más precisos y confiables posibles, sean cuales sean las condiciones.", "Invertir en nueva tecnología siempre trae el riesgo de que quede obsoleta. Diseñamos IRIS aiONE™ y la cámara IRIS MA™ para minimizar ese riesgo: es una plataforma de hardware única y potente que sirve como base de largo plazo para su programa de análisis de movimiento. La cámara que compra hoy ya está preparada para las aplicaciones más exigentes del mañana. Funciones avanzadas, como la adquisición de datos a alta velocidad, se habilitan mediante los módulos de software TrueSight™. Su sistema crece con sus necesidades mediante simples actualizaciones de software y accesorios de hardware, lo que protege su inversión inicial.", "Motion Amplification®: vea en tiempo casi real movimientos invisibles a simple vista. Hasta 1.400 fps en resolución Full HD y hasta 29.000 fps con resolución reducida, con mediciones de desplazamiento."], "caracTitulo": "Funciones clave del software IRIS aiONE™", "caracteristicas": ["Motion Amplification® en vivo: aplique la amplificación antes de grabar y recorra los activos para ver el movimiento en tiempo real.", "Formas de onda, espectros y órbitas: dibuje en el video un número ilimitado de regiones para medir el desplazamiento, todas en forma simultánea.", "Estabilización de imagen de todo el cuadro o por región.", "Exportación de datos: forma de onda, espectros, órbitas y trayectorias de objetos a archivo .csv.", "Filtrado por frecuencia: pasa banda, rechaza banda, pasa bajos y pasa altos, sobre la forma de onda y el video.", "Mapas de movimiento: superposiciones de color de frecuencias individuales o del movimiento global.", "Filtrado de frecuencias principales: determina automáticamente las frecuencias de interés y crea varios conjuntos de datos filtrados con un solo clic.", "Inspección de ejes: inspeccione visualmente ejes en rotación y mida su desplazamiento durante la operación.", "Motion Amplification® transitoria: vea amplificados los movimientos pequeños de un objeto mientras se desplaza por la escena.", "Trayectoria transitoria: muestra el recorrido de un objeto en el video y en el gráfico.", "Anotaciones de video: agregue textos, formas, anotaciones y el logo de su empresa, y expórtelos en el video.", "Video lado a lado: reproducción simultánea del video original y del video con Motion Amplification®."], "specs": [["Lentes", "50 mm f/0,95, 25 mm f/0,95 y 10,5 mm f/0,95, montura Micro Cuatro Tercios"], ["Factor de Motion Amplification®", "1 a 500x"], ["Largo del cable Thunderbolt", "3 m"], ["Velocidad de muestreo", "1.400 fps en HD, hasta 29.000 fps con resolución reducida"], ["Rango de frecuencia", "Hasta 5.400 CPM a 180 fps; máximo 39.000 CPM a 1.300 fps con resolución reducida"], ["Rango de frecuencia con TrueSight™ Highspeed", "Hasta 42.000 CPM a 1.400 fps; máximo 870.000 CPM a 29.000 fps con resolución reducida"], ["Velocidad de reproducción y exportación", "Desde 4 veces la velocidad original hasta 1 fps"], ["Sistema de adquisición", "Procesador i7, 32 GB de RAM, SSD de 1 TB, dos baterías, liviano, protección contra caídas MIL-STD-810G y 1 año de protección contra daños accidentales"], ["Kit de accesorios opcional", "Luz LED de 23.000 lux a 1 m, batería de litio para la luz, soporte de luz, almohadillas antivibración adicionales y soporte para el computador"]], "videosTitulo": "Software y videos", "videos": [{"titulo": "Adquisición Motion Amplification®", "texto": "La interfaz del software de adquisición es tan simple como apuntar y hacer clic. Le permite visualizar y medir al instante el movimiento en 2,3 millones de puntos de medición basados en video.", "src": "assets/video/iris-ma/adquisicion.mp4", "poster": "assets/video/iris-ma/adquisicion.jpg"}, {"titulo": "Análisis Motion Amplification®", "texto": "El software de análisis hace que el análisis complejo de activos sea tan simple como apuntar y grabar. Cada video tomado en el software de adquisición se puede usar para extraer formas de onda, espectros y órbitas, o para procesos complejos como el filtrado por frecuencia, la inspección de ejes y mucho más.", "src": "assets/video/iris-ma/analisis.mp4", "poster": "assets/video/iris-ma/analisis.jpg"}, {"titulo": "Motion Studio™", "texto": "Permite crear videos más potentes con el software Motion Amplification®: agregue espectros y formas de onda a sus videos, muestre varias vistas en una sola pantalla y edite los videos directamente desde el editor. Motion Studio le entrega todas las herramientas para sus informes.", "src": "assets/video/iris-ma/motion-studio.mp4", "poster": "assets/video/iris-ma/motion-studio.jpg"}, {"titulo": "Motion Explorer™", "texto": "Todos estos datos necesitan un lugar ordenado y de fácil acceso. Motion Explorer es una herramienta completa de gestión de archivos que mantiene sus datos organizados, accesibles y listos para nuevos análisis en cualquier momento.", "src": "assets/video/iris-ma/motion-explorer.mp4", "poster": "assets/video/iris-ma/motion-explorer.jpg"}, {"titulo": "Xilófono", "texto": "Ejemplo de Motion Amplification® en las teclas de un xilófono.", "src": "assets/video/iris-ma/xilofono.mp4", "poster": "assets/video/iris-ma/xilofono.jpg"}, {"titulo": "Soplador", "texto": "Ejemplo de Motion Amplification® en un soplador de una planta de tratamiento de aguas.", "src": "assets/video/iris-ma/soplador.mp4", "poster": "assets/video/iris-ma/soplador.jpg"}, {"titulo": "Prueba de automóvil", "texto": "Ejemplo de Motion Amplification® en la parte trasera de un auto de carreras.", "src": "assets/video/iris-ma/prueba-automovil.mp4", "poster": "assets/video/iris-ma/prueba-automovil.jpg"}], "docs": [{"nombre": "Información técnica IRIS aiONE", "url": "assets/docs/rdi/iris-aione-informacion-tecnica.pdf"}, {"nombre": "Ficha técnica IRIS MA aiONE", "url": "assets/docs/rdi/iris-ma-aione-ficha-tecnica.pdf"}, {"nombre": "Ficha técnica TrueSight Accel", "url": "assets/docs/rdi/truesight-accel-ficha-tecnica.pdf"}, {"nombre": "Ficha técnica TrueSight Rotate", "url": "assets/docs/rdi/truesight-rotate-ficha-tecnica.pdf"}, {"nombre": "Ficha técnica TrueSight ID", "url": "assets/docs/rdi/truesight-id-ficha-tecnica.pdf"}, {"nombre": "Ficha técnica TrueSight Limit", "url": "assets/docs/rdi/truesight-limit-ficha-tecnica.pdf"}]},
  {"slug": "iris-m", "nombre": "IRIS M", "cat": "amplificacion", "destacado": true, "desc": "El primer producto de su tipo: IRIS M™ usa el software patentado Motion Amplification® de RDI Technologies para detectar movimientos sutiles y amplificarlos hasta hacerlos visibles a simple vista.", "img": SITIO_ACTUAL + "2020/04/Iris-M-820x1024.png", "galeria": ["assets/img/productos/iris-m-4.jpg", "assets/img/productos/iris-m-5.jpg", "assets/img/productos/iris-m-2.jpg", "assets/img/productos/iris-m-3.jpg"], "texto": ["IRIS M™ revolucionó la forma en que las empresas monitorean maquinaria de planta, líneas de proceso, estructuras y procesos de diseño de ingeniería. Al convertir cada píxel de la cámara en un sensor de desplazamiento, IRIS M™ toma millones de mediciones en una fracción de segundo, sin ningún contacto físico con su maquinaria o equipo.", "Por primera vez podrá ver, analizar y comunicar al instante lo que es invisible a simple vista, y pasar a la acción y a la solución de la causa raíz. Al visualizar todo el movimiento presente en la escena, puede ver dónde medir y tomar esas mediciones al instante con un simple clic en la pantalla. IRIS M™ ofrece diagnóstico general y análisis en profundidad en una sola herramienta fácil de usar.", "Paquete de software completo: Motion Amplification® en vivo, mediciones de desplazamiento calibradas, filtrado por frecuencia y diagnóstico avanzado (inspección de ejes, mapas de color por frecuencia, filtrado de frecuencias principales y mucho más)."], "caracTitulo": "Funciones clave del software IRIS M", "caracteristicas": ["Motion Amplification® en vivo: aplique la amplificación antes de grabar y recorra los activos para ver el movimiento en tiempo real.", "Formas de onda, espectros y órbitas: dibuje en el video un número ilimitado de regiones para medir el desplazamiento, todas en forma simultánea.", "Estabilización de imagen de todo el cuadro o por región.", "Exportación de datos: forma de onda, espectros, órbitas y trayectorias de objetos a archivo .csv.", "Filtrado por frecuencia: pasa banda, rechaza banda, pasa bajos y pasa altos, sobre la forma de onda y el video.", "Mapas de movimiento: superposiciones de color de frecuencias individuales o del movimiento global.", "Filtrado de frecuencias principales: determina automáticamente las frecuencias de interés y crea varios conjuntos de datos filtrados con un solo clic.", "Inspección de ejes: inspeccione visualmente ejes en rotación y mida su desplazamiento durante la operación.", "Motion Amplification® transitoria: vea amplificados los movimientos pequeños de un objeto mientras se desplaza por la escena.", "Trayectoria transitoria: muestra el recorrido de un objeto en el video y en el gráfico.", "Anotaciones de video: agregue textos, formas, anotaciones y el logo de su empresa, y expórtelos en el video.", "Video lado a lado: reproducción simultánea del video original y del video con Motion Amplification®."], "specs": [["Lentes", "6 mm, 12 mm, 25 mm, 50 mm y 100 mm"], ["Factor de Motion Amplification®", "1 a 500x"], ["Largo del cable USB3", "3 m"], ["Velocidad de muestreo", "180 fps en HD, hasta 1.300 fps con resolución reducida"], ["Rango de frecuencia", "Hasta 5.400 CPM a 180 fps; máximo 39.000 CPM a 1.300 fps con resolución reducida"], ["Velocidad de reproducción y exportación", "Desde 4 veces la velocidad original hasta 1 fps"], ["Sistema de adquisición", "Procesador i7, 32 GB de RAM, SSD de 1 TB, dos baterías, liviano"], ["Kit de accesorios opcional", "Luz LED de 23.000 lux a 1 m, batería de litio para la luz, soporte de luz, almohadillas antivibración adicionales y soporte para el computador"]], "videosTitulo": "Software y videos", "videos": [{"titulo": "Adquisición Motion Amplification®", "texto": "La interfaz del software de adquisición es tan simple como apuntar y hacer clic. Le permite visualizar y medir al instante el movimiento en 2,3 millones de puntos de medición basados en video.", "src": "assets/video/iris-ma/adquisicion.mp4", "poster": "assets/video/iris-ma/adquisicion.jpg"}, {"titulo": "Análisis Motion Amplification®", "texto": "El software de análisis hace que el análisis complejo de activos sea tan simple como apuntar y grabar. Cada video tomado en el software de adquisición se puede usar para extraer formas de onda, espectros y órbitas, o para procesos complejos como el filtrado por frecuencia, la inspección de ejes y mucho más.", "src": "assets/video/iris-ma/analisis.mp4", "poster": "assets/video/iris-ma/analisis.jpg"}, {"titulo": "Motion Studio™", "texto": "Permite crear videos más potentes con el software Motion Amplification®: agregue espectros y formas de onda a sus videos, muestre varias vistas en una sola pantalla y edite los videos directamente desde el editor. Motion Studio le entrega todas las herramientas para sus informes.", "src": "assets/video/iris-ma/motion-studio.mp4", "poster": "assets/video/iris-ma/motion-studio.jpg"}, {"titulo": "Motion Explorer™", "texto": "Todos estos datos necesitan un lugar ordenado y de fácil acceso. Motion Explorer es una herramienta completa de gestión de archivos que mantiene sus datos organizados, accesibles y listos para nuevos análisis en cualquier momento.", "src": "assets/video/iris-ma/motion-explorer.mp4", "poster": "assets/video/iris-ma/motion-explorer.jpg"}, {"titulo": "Caso de estudio: desalineación de motor", "texto": "Motion Amplification® muestra el movimiento de un motor desalineado y de su base.", "src": "assets/video/iris-m/desalineacion-motor.mp4", "poster": "assets/video/iris-m/desalineacion-motor.jpg"}, {"titulo": "Grandes estructuras", "texto": "Motion Amplification® aplicado a grandes activos estructurales.", "src": "assets/video/iris-m/estructuras.mp4", "poster": "assets/video/iris-m/estructuras.jpg", "bucle": true}, {"titulo": "Fisura en base de hormigón", "texto": "Motion Amplification® revela el movimiento de una base de hormigón fisurada.", "src": "assets/video/iris-m/base-hormigon.mp4", "poster": "assets/video/iris-m/base-hormigon.jpg"}, {"titulo": "Extrusora", "texto": "Motion Amplification® aplicado a una extrusora en operación.", "src": "assets/video/iris-m/extrusora.mp4", "poster": "assets/video/iris-m/extrusora.jpg"}], "docs": [{ nombre: "Catálogo IRIS M", url: SITIO_ACTUAL + "2020/04/Iris-M-Brochure.pdf" }, {"nombre": "Hoja de producto IRIS M", "url": "assets/docs/rdi/iris-m-hoja-de-producto.pdf"}, {"nombre": "Catálogo RDI Technologies", "url": "assets/docs/rdi/catalogo-rdi.pdf"}, {"nombre": "Amplificación de movimiento en programas de confiabilidad", "url": "assets/docs/rdi/amplificacion-movimiento-confiabilidad.pdf"}]},
  {"slug": "iris-m-traveler", "alias": ["iris-m-traveller"], "nombre": "IRIS M TRAVELER", "cat": "amplificacion", "desc": "Sistema de análisis de vibraciones portátil, compacto y liviano que le permite usar Motion Amplification® más rápido que nunca y capturar millones de datos en terreno.", "img": "assets/img/productos/iris-m-traveler.jpg", "galeria": ["assets/img/productos/iris-m-traveler-2.jpg", "assets/img/productos/iris-m-traveler-3.jpg", "assets/img/productos/iris-m-traveler-4.jpg"], "texto": ["IRIS M™ Traveler está diseñado para moverse con usted. Con un tiempo mínimo de armado y desarme, puede equiparse con facilidad y adquirir datos críticos en espacios reducidos y en entornos de difícil acceso, ampliando la capacidad y el alcance de su programa de confiabilidad.", "Preparada para cualquier situación, la configuración Traveler de IRIS M™ incluye un único lente zoom con varios campos de visión, una luz de batería de alta potencia, un trípode profesional liviano y la versatilidad de una tableta táctil de \"manos libres\" que se lleva cómodamente colgada al cuello, para mayor flexibilidad y maniobrabilidad en lugares de difícil acceso.", "La interfaz en modo tableta incorpora nuevos gestos de toque y deslizamiento para una navegación simple y fácil, y una experiencia intuitiva y fluida con el software de adquisición de RDI y Motion Amplification®. Ya sea usuario actual de IRIS M o nuevo en Motion Amplification®, IRIS M Traveler le ayuda a aprovechar al máximo cada dato, prácticamente en cualquier lugar."], "caracTitulo": "Funciones", "caracteristicas": ["Motion Amplification® en vivo: aplique la amplificación antes de grabar y recorra los activos para ver el movimiento en tiempo real.", "Mediciones de desplazamiento calibradas: dibuje en el video un número ilimitado de regiones para medir el desplazamiento, todas en forma simultánea.", "Formas de onda, espectros y órbitas.", "Estabilización de imagen de todo el cuadro o por región.", "Exportación de datos: forma de onda, espectros, órbitas y trayectorias de objetos a archivo .csv.", "Filtrado por frecuencia: pasa banda, rechaza banda, pasa bajos y pasa altos, sobre la forma de onda y el video.", "Mapas de movimiento: superposiciones de color de frecuencias individuales o del movimiento global.", "Diagnóstico avanzado: inspección de ejes, mapas de color por frecuencia, filtrado de frecuencias principales y mucho más."], "specs": [["Lente", "Un lente zoom de 12 mm a 75 mm"], ["Factor de Motion Amplification®", "1 a 500x"], ["Largo del cable USB3", "3 m"], ["Velocidad de muestreo", "180 fps en HD, hasta 1.300 fps con resolución reducida"], ["Rango de frecuencia", "Hasta 5.400 CPM a 180 fps; máximo 39.000 CPM a 1.300 fps con resolución reducida"], ["Velocidad de reproducción y exportación", "Desde 4 veces la velocidad original hasta 1 fps"], ["Sistema de adquisición", "Procesador i7, 16 GB de RAM, SSD de 1 TB, dos baterías, liviano, protección contra caídas MIL-STD-810G y 1 año de protección contra daños accidentales"], ["Kit de iluminación", "Luz LED de 4.500 lúmenes con batería de litio, unas 2 horas de autonomía"]], "videosTitulo": "Software y videos", "videos": [{"titulo": "Adquisición Motion Amplification®", "texto": "La interfaz del software de adquisición es tan simple como apuntar y hacer clic. Le permite visualizar y medir al instante el movimiento en 2,3 millones de puntos de medición basados en video.", "src": "assets/video/iris-ma/adquisicion.mp4", "poster": "assets/video/iris-ma/adquisicion.jpg"}, {"titulo": "Análisis Motion Amplification®", "texto": "El software de análisis hace que el análisis complejo de activos sea tan simple como apuntar y grabar. Cada video tomado en el software de adquisición se puede usar para extraer formas de onda, espectros y órbitas, o para procesos complejos como el filtrado por frecuencia, la inspección de ejes y mucho más.", "src": "assets/video/iris-ma/analisis.mp4", "poster": "assets/video/iris-ma/analisis.jpg"}, {"titulo": "Motion Studio™", "texto": "Permite crear videos más potentes con el software Motion Amplification®: agregue espectros y formas de onda a sus videos, muestre varias vistas en una sola pantalla y edite los videos directamente desde el editor. Motion Studio le entrega todas las herramientas para sus informes.", "src": "assets/video/iris-ma/motion-studio.mp4", "poster": "assets/video/iris-ma/motion-studio.jpg"}, {"titulo": "Motion Explorer™", "texto": "Todos estos datos necesitan un lugar ordenado y de fácil acceso. Motion Explorer es una herramienta completa de gestión de archivos que mantiene sus datos organizados, accesibles y listos para nuevos análisis en cualquier momento.", "src": "assets/video/iris-ma/motion-explorer.mp4", "poster": "assets/video/iris-ma/motion-explorer.jpg"}, {"titulo": "Caso de estudio: desalineación de motor", "texto": "Motion Amplification® muestra el movimiento de un motor desalineado y de su base.", "src": "assets/video/iris-m/desalineacion-motor.mp4", "poster": "assets/video/iris-m/desalineacion-motor.jpg"}, {"titulo": "Grandes estructuras", "texto": "Motion Amplification® aplicado a grandes activos estructurales.", "src": "assets/video/iris-m/estructuras.mp4", "poster": "assets/video/iris-m/estructuras.jpg", "bucle": true}, {"titulo": "Fisura en base de hormigón", "texto": "Motion Amplification® revela el movimiento de una base de hormigón fisurada.", "src": "assets/video/iris-m/base-hormigon.mp4", "poster": "assets/video/iris-m/base-hormigon.jpg"}, {"titulo": "Extrusora", "texto": "Motion Amplification® aplicado a una extrusora en operación.", "src": "assets/video/iris-m/extrusora.mp4", "poster": "assets/video/iris-m/extrusora.jpg"}], "docs": [{"nombre": "Ficha técnica IRIS M Traveler", "url": "assets/docs/rdi/iris-m-traveler-ficha-tecnica-es.pdf"}, {"nombre": "Catálogo RDI Technologies", "url": "assets/docs/rdi/catalogo-rdi.pdf"}, {"nombre": "Amplificación de movimiento en programas de confiabilidad", "url": "assets/docs/rdi/amplificacion-movimiento-confiabilidad.pdf"}]},
  {"slug": "laser-tach", "nombre": "LASER TACH", "cat": "amplificacion", "nuevo": true, "desc": "Accesorio de hardware para IRIS M™ que permite \"congelar\" el eje o las aspas y visualizar el movimiento no sincrónico.", "img": "assets/img/productos/laser-tach.jpg", "galeria": ["assets/img/productos/laser-tach-2.jpg", "assets/img/productos/laser-tach-3.jpg"], "texto": ["Mejore su capacidad para resolver problemas reales con el Laser Tach, un accesorio de hardware para IRIS M™. Al sincronizar la cámara con la velocidad de giro, el eje o las aspas aparecen detenidos en el video, lo que permite visualizar con claridad el movimiento no sincrónico con Motion Amplification®."], "specs": [["Rango", "Óptico: 5 a 200.000 RPM"], ["Resolución", "0,001 a 10 RPM (según el rango)"], ["Alimentación", "2 pilas AA de 1,5 VCC (30 horas)"], ["Precisión", "Óptica: ±0,01 % de la lectura; por contacto: ±0,05 % de la lectura (RPM)"], ["Totalizador", "1 a 999.990"], ["Rango de sincronización con la cámara", "5 a 7.500 RPM en cuadro completo"], ["Memoria", "Lecturas máxima, mínima y última"]], "videosTitulo": "Video", "videos": [{"titulo": "Laser Tach con Motion Amplification®", "texto": "El Laser Tach sincroniza la cámara con la rotación para mostrar el eje detenido y revelar el movimiento no sincrónico.", "src": "assets/video/laser-tach/laser-tach.mp4", "poster": "assets/video/laser-tach/laser-tach.jpg"}], "docs": [{"nombre": "Hoja de datos Laser Tach y cámara a color", "url": "assets/docs/rdi/laser-tach-hoja-de-datos.pdf"}]},
  {"slug": "iris-m-stereo-vision", "alias": ["iris-m-vision-stereo"], "nombre": "IRIS M + STEREO VISION", "cat": "amplificacion", "desc": "Sistema Motion Amplification® de dos cámaras que permite tomar mediciones de vibración de campo completo en forma simultánea en todas las direcciones (3 ejes).", "img": "assets/img/productos/iris-m-stereo-vision.jpg", "galeria": ["assets/img/productos/iris-m-stereo-vision-2.jpg"], "texto": ["IRIS M™ + Stereo Vision le permite, de forma única, adquirir datos sincronizados de forma de onda y espectro en 3 dimensiones para prácticamente cualquier región de interés, en cualquier parte del activo, en una sola captura.", "Esta medición multidimensional está diseñada para funcionar como un solo sistema, lo que ayuda a evitar problemas de exceso o falta de pruebas propios de los ensayos de vibración en un solo eje. IRIS M + Stereo Vision aumenta la visibilidad y la eficiencia, y ayuda a ver patrones, tendencias y relaciones poco evidentes en una sola prueba."], "caracTitulo": "Funciones", "caracteristicas": ["Motion Amplification® en vivo: aplique la amplificación antes de grabar y recorra los activos para ver el movimiento en tiempo real.", "Formas de onda, espectros y órbitas: dibuje en el video un número ilimitado de regiones para medir el desplazamiento, todas en forma simultánea.", "Medición 3D: las mediciones de forma de onda y espectro se pueden mostrar en las tres dimensiones (X, Y y Z).", "Estabilización de imagen de todo el cuadro o por región.", "Exportación de datos: forma de onda, espectros, órbitas y trayectorias de objetos a archivo .csv.", "Filtrado por frecuencia: pasa banda, rechaza banda, pasa bajos y pasa altos, sobre la forma de onda y el video.", "Mapas de movimiento: superposiciones de color de frecuencias individuales o del movimiento global.", "Filtrado de frecuencias principales: determina automáticamente las frecuencias de interés y crea varios conjuntos de datos filtrados con un solo clic.", "Motion Amplification® transitoria: vea amplificados los movimientos pequeños de un objeto mientras se desplaza por la escena.", "Trayectoria transitoria: muestra el recorrido de un objeto en el video y en el gráfico.", "Anotaciones de video: agregue textos, formas, anotaciones y el logo de su empresa, y expórtelos en el video.", "Video lado a lado: reproducción simultánea del video original y del video con Motion Amplification®."], "specs": [["Lentes", "2 juegos de 12,5 mm, 25 mm y 50 mm, calibrados para cada cámara"], ["Factor de amplificación", "1 a 500x"], ["Velocidad de muestreo", "180 fps en HD, hasta 1.300 fps con resolución reducida"], ["Velocidad de reproducción y exportación", "Desde 4 veces la velocidad original hasta 1 fps"], ["Largo del cable USB3", "2 cables USB 3.0 de 3 m"], ["Rango de frecuencia", "Hasta 5.400 CPM a 180 fps; máximo 39.000 CPM a 1.300 fps con resolución reducida"]], "videosTitulo": "Video", "videos": [{"titulo": "Presentación de IRIS M + Stereo Vision", "texto": "Conozca el sistema de dos cámaras que mide la vibración en los tres ejes en una sola captura.", "src": "assets/video/iris-m-stereo-vision/presentacion.mp4", "poster": "assets/video/iris-m-stereo-vision/presentacion.jpg"}], "docs": [{"nombre": "Ficha técnica IRIS M + Stereo Vision", "url": "assets/docs/rdi/iris-m-stereo-vision-ficha-tecnica.pdf"}]},
  {"slug": "iris-cm", "nombre": "IRIS CM", "cat": "amplificacion", "desc": "La última innovación en monitoreo de condición basado en video: Motion Amplification® como solución flexible y escalable que monitorea sus equipos en forma continua, incluso cuando usted no está.", "img": "assets/img/productos/iris-cm.jpg", "galeria": ["assets/img/productos/iris-cm-2.jpg", "assets/img/productos/iris-cm-3.jpg", "assets/img/productos/iris-cm-4.jpg"], "texto": ["IRIS CM conecta las entradas de vibración tradicionales con las mediciones de vibración basadas en video patentadas por RDI, para que no se le escape nada en su planta. Se pueden conectar en red numerosas cámaras para capturar datos simultáneos y ofrecer varias vistas de un proceso, una prueba o una máquina.", "Con un potente equipo de adquisición de 6 TB, IRIS CM adquiere y almacena datos HD de cada cámara conectada, junto con datos de sensores externos como acelerómetros, tacómetros y cualquier entrada de 4-20 mA. Puede disparar grabaciones de video y datos a partir de entradas externas, regiones de interés virtuales basadas en la cámara y umbrales de movimiento.", "IRIS CM incluye Motion Amplification® en vivo y permite cuantificar vibración, amplitud, fase y frecuencia de cualquier elemento visible en el video. Es único para diagnosticar eventos transitorios y visualizar sus activos durante períodos prolongados. No necesita montaje permanente ni tocar sus equipos: con IRIS CM puede ver lo que ocurre en sus equipos 24/7, incluso cuando no está.", "Beneficios de IRIS CM: Motion Amplification® en vivo; disparo por eventos y umbrales, con grabación de video antes y después de cada evento a partir de entradas físicas o sensores virtuales basados en la cámara; monitoreo continuo 24/7 con todo el análisis del software Motion Amplification®; y una solución escalable que puede conectar en red varias cámaras para cubrir varios activos a la vez."], "caracTitulo": "Funciones clave del software IRIS CM", "caracteristicas": ["Motion Amplification® en vivo: aplique la amplificación antes de grabar y recorra los activos para ver el movimiento en tiempo real.", "Formas de onda, espectros y órbitas: dibuje en el video un número ilimitado de regiones para medir el desplazamiento, todas en forma simultánea.", "Estabilización de imagen de todo el cuadro o por región.", "Exportación de datos: forma de onda, espectros, órbitas y trayectorias de objetos a archivo .csv.", "Mapas de movimiento: superposiciones de color de frecuencias individuales o del movimiento global.", "Filtrado de frecuencias principales: determina automáticamente las frecuencias de interés y crea varios conjuntos de datos filtrados con un solo clic.", "Almacenamiento: 90 minutos de video HD guardados por cámara; puede extraer video de cualquier momento de los últimos 90 minutos.", "Motion Amplification® transitoria: vea amplificados los movimientos pequeños de un objeto mientras se desplaza por la escena.", "Trayectoria transitoria: muestra el recorrido de un objeto en el video y en el gráfico.", "Anotaciones de video: agregue textos, formas, anotaciones y el logo de su empresa, y expórtelos en el video.", "Disparo por eventos: sensores virtuales basados en la cámara, 4-20 mA, acelerómetros, IEPE (por ejemplo, martillo de impacto o sensor de presión), tacómetro, disparadores por tiempo y manuales."], "specs": [["Cámara de grado industrial", "USB 3.1, sensor CMOS de alta resolución, alta definición"], ["Rango de frecuencia", "0 CPM (0 Hz) a 5.400 CPM (90 Hz) a 180 fps; máximo 39.000 CPM (650 Hz) a 1.300 fps con resolución reducida"], ["Velocidad de muestreo", "180 fps en HD, hasta 1.300 fps con resolución reducida"], ["Trípodes y montajes", "Trípodes profesionales con empuñadura de pistola, montajes de abrazadera y montajes magnéticos"], ["Sistema de adquisición", "Procesador Intel Xeon, SSD Samsung de 6 TB para almacenamiento persistente, 16 GB de RAM"], ["Equipo de análisis", "Procesador Intel i7, 32 GB de RAM, SSD de 1 TB, dos baterías, liviano, protección contra caídas MIL-STD-810G y 1 año de protección contra daños accidentales"], ["Factor de Motion Amplification®", "1 a 500x"], ["Lentes", "6 mm, 12 mm, 25 mm, 50 mm y 100 mm"], ["Largo del cable USB 3.1", "3 m y 20 m"], ["Kit de iluminación (opcional)", "Luz LED de 23.000 lux a 1 m, batería de litio y soporte de luz"]], "videosTitulo": "Software y videos", "videos": [{"titulo": "Motion Monitor", "texto": "Exclusivo de IRIS CM, Motion Monitor le permite configurar disparadores virtuales basados en video, disparadores por tiempo y disparadores a partir de dispositivos conectados. Monitorea en forma continua y captura los eventos según las preferencias que usted defina.", "src": "assets/video/iris-cm/motion-monitor.mp4", "poster": "assets/video/iris-cm/motion-monitor.jpg"}, {"titulo": "Análisis Motion Amplification®", "texto": "El software de análisis hace que el análisis complejo de activos sea tan simple como apuntar y grabar. Cada video tomado se puede usar para extraer formas de onda, espectros y órbitas, o para procesos complejos como el filtrado por frecuencia, la inspección de ejes y mucho más.", "src": "assets/video/iris-ma/analisis.mp4", "poster": "assets/video/iris-ma/analisis.jpg"}, {"titulo": "Motion Studio™", "texto": "Permite crear videos potentes con el software Motion Amplification®: agregue espectros y formas de onda a sus videos, muestre varias vistas en una sola pantalla y edite los videos directamente desde el editor. Motion Studio le entrega todas las herramientas para sus informes.", "src": "assets/video/iris-ma/motion-studio.mp4", "poster": "assets/video/iris-ma/motion-studio.jpg"}, {"titulo": "Motion Explorer™", "texto": "Todos estos datos necesitan un lugar ordenado y de fácil acceso. Motion Explorer es una herramienta completa de gestión de archivos que mantiene sus datos organizados, accesibles y listos para nuevos análisis en cualquier momento.", "src": "assets/video/iris-ma/motion-explorer.mp4", "poster": "assets/video/iris-ma/motion-explorer.jpg"}, {"titulo": "IRIS CM™: Enhancing Vision", "texto": "Presentación de IRIS CM.", "src": "assets/video/iris-cm/enhancing-vision.mp4", "poster": "assets/video/iris-cm/enhancing-vision.jpg"}, {"titulo": "El sistema IRIS M™ de RDI Technologies", "texto": "Cómo la tecnología IRIS está cambiando la forma en que las empresas monitorean la maquinaria de planta, las líneas de proceso, las estructuras y otros activos.", "src": "assets/video/iris-cm/sistema-iris-m.mp4", "poster": "assets/video/iris-cm/sistema-iris-m.jpg"}, {"titulo": "Monitoreo remoto", "texto": "IRIS CM monitorea sus equipos en forma continua, aunque usted no esté en la planta.", "src": "assets/video/iris-cm/monitoreo-remoto.mp4", "poster": "assets/video/iris-cm/monitoreo-remoto.jpg"}, {"titulo": "Disparadores complejos", "texto": "Configure disparadores ópticos basados en regiones de interés para iniciar grabaciones directamente desde la cámara.", "src": "assets/video/iris-cm/disparadores.mp4", "poster": "assets/video/iris-cm/disparadores.jpg"}], "docs": [{"nombre": "Ficha técnica IRIS CM", "url": "assets/docs/rdi/iris-cm-ficha-tecnica.pdf"}]},
  {"slug": "iris-cm-areas-explosivas", "nombre": "IRIS CM para áreas explosivas", "cat": "amplificacion", "nuevo": true, "desc": "Monitoreo continuo de vibraciones basado en video para áreas clasificadas. Con certificación C1D2, es la primera solución de su tipo para la industria del petróleo y gas.", "img": "assets/img/productos/iris-cm-oil-gas.jpg", "galeria": ["assets/img/productos/iris-cm-4.jpg", "assets/img/productos/iris-cm-3.jpg"], "texto": ["Detectar a tiempo los problemas potenciales es clave para evitar fallas mayores, reducir las detenciones no programadas y minimizar los costos de reparación. El sistema IRIS CM™ Oil & Gas lo hace posible mediante el monitoreo continuo de vibraciones basado en video en áreas peligrosas. Permite operaciones más seguras y eficientes y extiende la vida útil de los equipos críticos.", "Con certificación C1D2, es la primera solución de su tipo y está diseñada específicamente para entornos upstream, midstream y downstream, donde la seguridad, la precisión y la continuidad operacional son esenciales.", "Ya sea que opere en una plataforma costa afuera, un oleoducto o una refinería, el sistema IRIS CM Oil & Gas le entrega tranquilidad. Con certificación C1D2, una carcasa intrínsecamente segura y monitoreo continuo con Motion Amplification®, su equipo puede detectar problemas a tiempo, minimizar las detenciones y optimizar el desempeño, sin comprometer la seguridad.", "Beneficios de IRIS CM: Motion Amplification® en vivo; disparo por eventos y umbrales, con grabación de video antes y después de cada evento a partir de entradas físicas o sensores virtuales basados en la cámara; monitoreo continuo 24/7 con todo el análisis del software Motion Amplification®; y una solución escalable que puede conectar en red varias cámaras para cubrir varios activos a la vez."], "caracTitulo": "Características principales", "caracteristicas": ["Certificación C1D2: seguro para áreas peligrosas donde puede haber gases o vapores explosivos.", "Tecnología Motion Amplification®: visualiza hasta las vibraciones más pequeñas con una claridad inigualable.", "Sincronización de varios sistemas: conecte varias unidades con disparo automático para una vista unificada desde distintos ángulos.", "Monitoreo 24/7: detecte en tiempo real los problemas esquivos, sin esperar la próxima inspección.", "Escalable y conectado: amplíe fácilmente la cobertura a activos como plataformas costa afuera, oleoductos y refinerías.", "Software: filtrado por frecuencia (pasa banda, HDR, rechaza banda, pasa bajos y pasa altos), mapas de movimiento, filtrado de frecuencias principales, formas de onda, espectros y órbitas, estabilización, exportación a .csv y anotaciones de video.", "Notificaciones por correo electrónico a partir de disparadores, con videos Motion Amplification® visibles desde la nube.", "Almacenamiento: 90 minutos de video HD por cámara; puede extraer video de cualquier momento de los últimos 90 minutos.", "Disparadores: sensores virtuales basados en la cámara, acelerómetros, IEPE (por ejemplo, martillo de impacto o sensor de presión) y manuales."], "specs": [["Cámara de grado industrial", "Sensor CMOS de alta resolución 5 GigE, alta definición"], ["Carcasa de cámara C1D2", "Más de 13 kg, instalación permanente"], ["Rango de frecuencia", "2 cámaras: 0 CPM (0 Hz) a 5.400 CPM (90 Hz) a 180 fps; máximo 39.000 CPM (650 Hz) a 1.300 fps con resolución reducida"], ["Velocidad de muestreo", "180 fps en HD, hasta 1.300 fps con resolución reducida"], ["Servidor", "Procesador Intel Xeon, SSD Samsung de 6 TB para almacenamiento persistente, 16 GB de RAM"], ["Sistema de adquisición", "Intel Core i9, SSD Samsung de 4 TB para almacenamiento persistente, 32 GB de RAM"], ["Factor de Motion Amplification®", "1 a 500x"], ["Equipo de análisis", "Procesador Intel i7, 32 GB de RAM, SSD de 1 TB, dos baterías, liviano, protección contra caídas MIL-STD-810G y 1 año de protección contra daños accidentales"], ["Lentes", "9-50 mm o 16-96 mm"], ["Largo del cable Ethernet", "Máximo recomendado de 100 m"], ["Kit de iluminación (opcional)", "Luz LED de 23.000 lux a 1 m, batería de litio y soporte de luz"]], "videosTitulo": "Software y videos", "videos": [{"titulo": "Motion Monitor", "texto": "Exclusivo de IRIS CM, Motion Monitor le permite configurar disparadores virtuales basados en video, disparadores por tiempo y disparadores a partir de dispositivos conectados. Monitorea en forma continua y captura los eventos según las preferencias que usted defina.", "src": "assets/video/iris-cm/motion-monitor.mp4", "poster": "assets/video/iris-cm/motion-monitor.jpg"}, {"titulo": "Análisis Motion Amplification®", "texto": "El software de análisis hace que el análisis complejo de activos sea tan simple como apuntar y grabar. Cada video tomado se puede usar para extraer formas de onda, espectros y órbitas, o para procesos complejos como el filtrado por frecuencia, la inspección de ejes y mucho más.", "src": "assets/video/iris-ma/analisis.mp4", "poster": "assets/video/iris-ma/analisis.jpg"}, {"titulo": "Motion Studio™", "texto": "Permite crear videos potentes con el software Motion Amplification®: agregue espectros y formas de onda a sus videos, muestre varias vistas en una sola pantalla y edite los videos directamente desde el editor. Motion Studio le entrega todas las herramientas para sus informes.", "src": "assets/video/iris-ma/motion-studio.mp4", "poster": "assets/video/iris-ma/motion-studio.jpg"}, {"titulo": "Motion Explorer™", "texto": "Todos estos datos necesitan un lugar ordenado y de fácil acceso. Motion Explorer es una herramienta completa de gestión de archivos que mantiene sus datos organizados, accesibles y listos para nuevos análisis en cualquier momento.", "src": "assets/video/iris-ma/motion-explorer.mp4", "poster": "assets/video/iris-ma/motion-explorer.jpg"}, {"titulo": "Monitoreo remoto", "texto": "IRIS CM monitorea sus equipos en forma continua, aunque usted no esté en la planta.", "src": "assets/video/iris-cm/monitoreo-remoto.mp4", "poster": "assets/video/iris-cm/monitoreo-remoto.jpg"}, {"titulo": "Disparadores complejos", "texto": "Configure disparadores ópticos basados en regiones de interés para iniciar grabaciones directamente desde la cámara.", "src": "assets/video/iris-cm/disparadores.mp4", "poster": "assets/video/iris-cm/disparadores.jpg"}], "docs": [{"nombre": "Ficha técnica IRIS CM para áreas explosivas", "url": "assets/docs/rdi/iris-cm-oil-gas-ficha-tecnica.pdf"}]},
  {"slug": "iris-edge", "nombre": "IRIS EDGE", "cat": "amplificacion", "nuevo": true, "desc": "Herramienta de análisis de vibraciones basada en cámara que recopila datos a gran escala y los transmite sin interrupciones a su plataforma IoT.", "img": "assets/img/productos/iris-edge.jpg", "texto": ["IRIS Edge™ combina alimentación PoE, un soporte pan-tilt y enfoque automático para que instalar cámaras de monitoreo de vibraciones sea más fácil que nunca, con todos los beneficios de Motion Amplification®. Con IRIS Edge™ puede monitorear, analizar tendencias, generar alertas, diagnosticar y resolver problemas en un campo de visión aún mayor, con el método de instalación más flexible, escalable y sencillo para monitorear sus activos. No necesita tocar sus activos ni detenerlos durante la instalación: basta con instalar una cámara y monitorear todo lo que ve.", "Instalación simplificada: un solo cable PoE para datos y energía. Haga cambios rápidamente con acceso remoto, enfoque automático y una conexión celular opcional. Recopile datos con la frecuencia que necesite, con puntos de vibración ilimitados y sin contacto, y amplíe su sistema agregando más equipos IRIS Edge™ e IRIS CM™ con el tiempo.", "Libertad para mover sus datos: ahorre tiempo exportando automáticamente los datos a sus sistemas actuales mediante publicación MQTT. Envíe sus datos a programas de IA/ML, sistemas SCADA, historiadores o data lakes con un solo protocolo, y visualícelos en un panel para monitoreo y tendencias.", "Motion Amplification®: visualice los movimientos de maquinaria y estructuras, mida con precisión el desplazamiento a partir de millones de píxeles de la cámara y resuelva los problemas de fondo."], "caracTitulo": "Principales beneficios de IRIS Edge™", "caracteristicas": ["Instalación fácil y flexible gracias a PoE, pan-tilt y enfoque automático.", "Incorpore todo el poder de Motion Amplification® a su estrategia IoT.", "Integre los datos de vibración a sus sistemas de datos mediante MQTT.", "Monitoree varios activos con una sola cámara, con vistas pan/tilt definidas por el usuario y puntos de medición prácticamente ilimitados.", "Analice tendencias, guarde el historial y visualice los datos en paneles fáciles de usar.", "Software: vista de estado con paneles, monitoreo pan/tilt, disparadores por región de interés (pico a pico de forma de onda, valor global digital del espectro y banda de frecuencia), disparadores ópticos con sensores virtuales basados en la cámara y notificaciones por correo electrónico con videos Motion Amplification® visibles desde la nube."], "specs": [["Cámara de grado industrial", "Sensor CMOS de alta resolución, alta definición con enfoque automático, protección IP51"], ["Velocidad de muestreo", "170 fps en alta definición, hasta 1.300 fps con resolución reducida"], ["Factor de Motion Amplification®", "1 a 500x"], ["Adaptador PoE de la cámara", "IEEE 802.3bt, PoE++ tipo 4; potencia mínima de salida del divisor 19 V, 60 W, integrado"], ["Adaptador CA de la cámara", "Entrada 100-240 V, 50-60 Hz, 2 A máx. a 100 V; salida 19 V, 120 W"], ["Pan/tilt", "Inclinación ±40° y giro ±90° desde el centro; espacio requerido 36 × 36 × 30 cm; alimentación incluida"], ["Adaptador PoE del pan/tilt", "IEEE 802.3bt, PoE++ tipo 3; potencia mínima de salida del divisor 12 V, 40 W, integrado"], ["Adaptador CA del pan/tilt", "Entrada 100-240 V, 50-60 Hz, 1 A máx. a 100 V; salida 12 V, 60 W"], ["Transmisión de datos IoT", "Por MQTT"], ["Rango de frecuencia", "0 CPM (0 Hz) a 5.100 CPM (85 Hz) a 170 fps; máximo 39.000 CPM (650 Hz) a 1.300 fps con resolución reducida"]], "videosTitulo": "Software y videos", "videos": [{"titulo": "Motion Monitor™", "texto": "Motion Monitor™ para IRIS Edge™ le permite configurar fácilmente sus cámaras IRIS Edge™ con una interfaz intuitiva. Acceda a todas sus cámaras por la red desde una sola pantalla, configure disparadores, publique datos por MQTT, controle los puntos de medición y los parámetros pan/tilt, y configure el control automático de iluminación.", "src": "assets/video/iris-edge/motion-monitor.mp4", "poster": "assets/video/iris-edge/motion-monitor.jpg"}, {"titulo": "Análisis Motion Amplification®", "texto": "El software de análisis hace que el análisis complejo de activos sea tan simple como apuntar y grabar. Cada video tomado se puede usar para extraer formas de onda, espectros y órbitas, o para procesos complejos como el filtrado por frecuencia, la inspección de ejes y mucho más.", "src": "assets/video/iris-ma/analisis.mp4", "poster": "assets/video/iris-ma/analisis.jpg"}, {"titulo": "Motion Studio™", "texto": "Permite crear videos potentes con el software Motion Amplification®: agregue espectros y formas de onda a sus videos, muestre varias vistas en una sola pantalla y edite los videos directamente desde el editor. Motion Studio le entrega todas las herramientas para sus informes.", "src": "assets/video/iris-ma/motion-studio.mp4", "poster": "assets/video/iris-ma/motion-studio.jpg"}, {"titulo": "Motion Explorer™", "texto": "Todos estos datos necesitan un lugar ordenado y de fácil acceso. Motion Explorer es una herramienta completa de gestión de archivos que mantiene sus datos organizados, accesibles y listos para nuevos análisis en cualquier momento.", "src": "assets/video/iris-ma/motion-explorer.mp4", "poster": "assets/video/iris-ma/motion-explorer.jpg"}], "docs": [{"nombre": "Hoja de datos IRIS EDGE", "url": "assets/docs/rdi/iris-edge-hoja-de-datos.pdf"}]},
  {"slug": "modal-amplified", "nombre": "MODAL AMPLIFIED", "cat": "amplificacion", "desc": "Solución de prueba y análisis modal basada en cámara: pase del lento mapeo, ubicación y fijación de sensores a la captura, visualización y análisis instantáneos sobre estructuras reales.", "img": "assets/img/productos/modal-amplified.jpg", "galeria": ["assets/img/productos/modal-amplified-2.jpg", "assets/img/productos/modal-amplified-3.jpg", "assets/img/productos/modal-amplified-4.jpg", "assets/img/productos/modal-amplified-5.jpg", "assets/img/productos/modal-amplified-6.jpg", "assets/img/productos/modal-amplified-7.jpg"], "texto": ["Convierta horas y días en minutos. Modal Amplified mide en forma simultánea la fuerza de entrada y la respuesta captada directamente por la cámara. Además de visualizar de inmediato las formas modales resultantes, puede ubicar un número ilimitado de sensores en la estructura mediante regiones de interés virtuales. Así obtiene resultados modales en minutos, desde la captura hasta la visualización de las formas modales, con decenas o incluso cientos de sensores medidos en la estructura.", "En lugar de pasar horas o días preparando un sitio de prueba para determinar cómo podría verse y reaccionar teóricamente una estructura, Modal Amplified se instala en minutos, se puede mover a cualquier lugar para obtener varias vistas y visualiza al instante la estructura real, mejorando notablemente la captura de datos, el flujo de trabajo y los costos.", "Pruebas en componentes grandes o pequeños: capture datos de objetos demasiado pequeños o fuera del alcance de sensores físicos. Evite repetir capturas: el video elimina las grabaciones innecesarias o con muy pocos puntos. Filtrado automático por frecuencia: capture 2,5 millones de puntos en toda la estructura y amplifique y filtre el video a las frecuencias de interés. Sin contacto: el objeto de prueba nunca se altera ni se daña, y no requiere preparar la superficie."], "caracTitulo": "Funciones", "caracteristicas": ["Estabilidad: gráficos que muestran dónde las formas modales son estables en frecuencia y amortiguamiento.", "Exportación de datos: forma de onda, espectro, coherencia, FRF y fase a archivo UFF.", "Mapa de coherencia: superposiciones de color de los datos de coherencia.", "Anotaciones de video: agregue textos, formas, anotaciones y el logo de su empresa, y expórtelos en el video.", "Filtrado automático por frecuencia: determina las frecuencias de interés a partir de las formas modales calculadas.", "Tipos de medición: los sensores virtuales miden forma de onda, espectro, coherencia, FRF, fase y fuerza de entrada."], "specs": [["Velocidad de reproducción y exportación", "Desde 4 veces la velocidad original hasta 1 fps"], ["Rango de frecuencia", "Hasta 5.400 CPM a 180 fps; máximo 39.000 CPM a 1.300 fps con resolución reducida"], ["Factor de Motion Amplification®", "1 a 500x"], ["Sistema de adquisición de datos", "Módulo de sonido y vibración: acoplamiento CA/CC, 3 canales de entrada, 24 bits, ±30 V, 12,8 kS/s, BNC IEPE. Módulo de E/S digital: 4 E/S, 50 ns, LV TTL, BNC. Módulo de salida de voltaje serie C, 51,2 kS/s, 24 bits, 2 salidas, BNC (opcional)"], ["Velocidad de muestreo", "180 fps en HD, hasta 1.300 fps con resolución reducida; o 1.400 fps en HD, hasta 3.200 fps con resolución reducida"]], "docs": [{"nombre": "Ficha técnica MODAL AMPLIFIED", "url": "assets/docs/rdi/modal-amplified-ficha-tecnica.pdf"}, {"nombre": "Amplificación de movimiento en programas de confiabilidad", "url": "assets/docs/rdi/amplificacion-movimiento-confiabilidad.pdf"}]},

  // ---------- Balanceadoras ----------
  { slug: "pasio-50-sc", nombre: "PASIO 50 SC", cat: "balanceadoras", desc: "Balanceadora horizontal para rotores de hasta 50 kg, 600 mm de diámetro y 1.100 mm de largo.", img: SITIO_ACTUAL + "2023/06/Pasio-50.png", docs: [{ nombre: "Ficha PASIO 50 SC", url: SITIO_ACTUAL + "2019/08/Flyer-Pasio-50_SC.pdf" }], destacado: true },
  { slug: "cab-820-smarttouch", nombre: "CAB 820 SmartTouch", cat: "balanceadoras", desc: "Unidad de medición de balanceo en dos planos con pantalla táctil, según ISO 1940.", img: SITIO_ACTUAL + "2023/06/CAB820.jpg", docs: [{ nombre: "Catálogo CAB 820", url: SITIO_ACTUAL + "2023/06/CAB820_RC1057es_c.pdf" }] },
  { slug: "cab-920-smarttouch", nombre: "CAB 920 SmartTouch", cat: "balanceadoras", desc: "Unidad de medición de balanceo de gama alta.", img: "", docs: [] },
  { slug: "cardano", nombre: "CARDANO", cat: "balanceadoras", desc: "Balanceadora para ejes cardán de hasta 150 kg.", img: "", docs: [] },
  { slug: "esa-esf", nombre: "ESA / ESF", cat: "balanceadoras", desc: "Balanceadora estática para rotores de disco de hasta 20 kg.", img: "", docs: [] },
  { slug: "hm-20-hm-30", nombre: "HM 20 – HM 30", cat: "balanceadoras", desc: "Balanceadora universal para rotores de hasta 700 kg.", img: "", docs: [] },
  { slug: "hm-4-hm-50", nombre: "HM 4 – HM 50", cat: "balanceadoras", desc: "Balanceadora universal para rotores de hasta 8.000 kg.", img: "", docs: [] },
  { slug: "hm-6-hm-80", nombre: "HM 6 – HM 80", cat: "balanceadoras", desc: "Balanceadora universal para rotores de hasta 8.000 kg.", img: "", docs: [] },
  { slug: "smartbalancer", nombre: "SMARTBALANCER", cat: "balanceadoras", desc: "Instrumento de balanceo en terreno.", img: "", docs: [] },
  { slug: "taro", nombre: "TARO", cat: "balanceadoras", desc: "Balanceadora estática para rotores de disco de hasta 3.600 kg.", img: "", docs: [] },
  { slug: "pasio-15", nombre: "PASIO 15", cat: "balanceadoras", desc: "Balanceadora para rotores de hasta 15 kg y 350 mm de diámetro.", img: "", docs: [] },
  { slug: "pasio-5", nombre: "PASIO 5 / 05 / 005", cat: "balanceadoras", desc: "Balanceadoras para rotores de 50 g a 5 kg.", img: "", docs: [] },
  { slug: "150-vm-a550-svm", nombre: "150 VM a 550 SVM", cat: "balanceadoras", desc: "Balanceadora vertical automática para rotores de 5 a 100 kg.", img: "", docs: [] },
  { slug: "distec", nombre: "DISTEC", cat: "balanceadoras", desc: "Balanceadora económica para rotores de disco de hasta 30 kg.", img: "", docs: [] },
  { slug: "virio", nombre: "VIRIO", cat: "balanceadoras", desc: "Balanceadora vertical para rotores de 5 a 300 kg, en uno o dos planos.", img: "", docs: [] },
  { slug: "virio-05", nombre: "VIRIO 05", cat: "balanceadoras", desc: "Balanceadora vertical para rotores de 50 g a 500 g.", img: "", docs: [] },

  // ---------- Calentadores ----------
  { slug: "eddytherm-2x", nombre: "EDDYTHERM 2X", cat: "calentadores", desc: "Sistema de calentamiento por inducción para rodamientos y piezas pequeñas y medianas, de hasta 80 kg.",
    img: "assets/img/productos/eddytherm-2x.jpg",
    galeria: ["assets/img/productos/eddytherm-2x-2.jpg", "assets/img/productos/eddytherm-2x-3.jpg"],
    texto: [
      "EDDYTHERM 2x calienta por inducción piezas de trabajo y rodamientos de hasta 80 kg, hasta una temperatura de 240 °C. Está disponible en versiones de 200 a 575 V, 50/60 Hz.",
      "En pocos minutos, el rodamiento se precalienta de forma segura, se expande y se desliza sin esfuerzo sobre el eje. Al enfriarse recupera su tamaño original, logrando el ajuste preciso deseado. Las tolerancias y propiedades del material se conservan, sin pasos de trabajo adicionales.",
      "EDDYTHERM solo calienta la pieza de trabajo, no la herramienta. El calentamiento por inducción aporta seguridad, eficiencia y ahorro de energía."
    ],
    caracteristicas: [
      "Calentamiento por inducción de rodamientos pequeños y medianos",
      "Para piezas y rodamientos de hasta 80 kg",
      "Sin sobrecalentamiento gracias al sensor de temperatura magnético, con un máximo de 240 °C (sin recocido)",
      "Solo calienta la pieza, no la herramienta",
      "Versiones disponibles de 200 a 575 V, 50/60 Hz"
    ],
    specs: [
      ["Voltaje", "110 a 575 V, 50/60 Hz"],
      ["Consumo de potencia", "Máx. 4,6 kVA"],
      ["Peso de la pieza", "Menos de 80 kg"],
      ["Ancho de la pieza", "Diámetro interior mayor a 20 mm, exterior menor a 400 mm"],
      ["Protección contra sobrecarga térmica", "Sí"],
      ["Temperatura", "Menos de 250 °C"],
      ["Precisión de temperatura", "±3 °C"],
      ["Ajuste de tiempo", "0 a 60 min"],
      ["Magnetismo residual después del calentamiento", "Menos de 2 A/cm"],
      ["Reducción de potencia", "Sí"],
      ["Indicación de errores", "Sí"],
      ["Dimensiones", "420 x 280 x 420 mm"],
      ["Distancia entre columnas", "120 mm"],
      ["Peso (versión estándar)", "38 kg"]
    ],
    docs: [{ nombre: "Catálogo EDDYTHERM", url: SITIO_ACTUAL + "2019/06/EDDYTHERM-Brochure.pdf" }, { nombre: "Datos técnicos EDDYTHERM", url: "assets/docs/eddytherm/eddytherm-datos-tecnicos.pdf" }], destacado: true },
  { slug: "eddytherm-portable", nombre: "EDDYTHERM Portable", cat: "calentadores", desc: "Calentador por inducción portátil para rodamientos pequeños, de hasta 10 kg.", img: "assets/img/productos/eddytherm-portable.jpg",
    galeria: ["assets/img/productos/eddytherm-portable-2.jpg", "assets/img/productos/eddytherm-portable-3.jpg", "assets/img/productos/eddytherm-portable-4.jpg"],
    texto: [
      "Pruftechnik no solo suministra sistemas de alineación de primer nivel, sino también las herramientas adecuadas de calentamiento por inducción para montar rodamientos en ejes. El calentamiento por inducción aporta seguridad, eficiencia y ahorro de energía.",
      "EDDYTHERM Portable sirve para todos los rodamientos y piezas con un diámetro interior mínimo de 20 mm y un peso de hasta 10 kg. La temperatura máxima de 180 °C protege los rodamientos contra el sobrecalentamiento y los daños. La pieza se coloca sobre la superficie calefactora en forma de cono, y la regulación integrada de tiempo y temperatura asegura un calentamiento uniforme.",
      "En pocos minutos, el rodamiento se precalienta, se expande y se desliza sin esfuerzo sobre el eje. Al enfriarse recupera su tamaño original, logrando el ajuste preciso deseado. Las tolerancias y propiedades del material se conservan, y solo se calienta la pieza de trabajo, no la herramienta."
    ],
    caracteristicas: [
      "Calentador por inducción portátil para rodamientos pequeños",
      "Se puede llevar a donde se necesite",
      "Para diámetros interiores desde 20 mm",
      "Peso máximo de la pieza: 10 kg",
      "Calienta los rodamientos hasta un máximo de 180 °C, sin recocido",
      "Solo calienta la pieza de trabajo, no la herramienta"
    ],
    specs: [
      ["Voltaje", "100 a 230 V, 50/60 Hz"],
      ["Consumo de potencia", "Máx. 1,5 kVA"],
      ["Peso de la pieza", "Menos de 10 kg"],
      ["Ancho de la pieza", "Diámetro interior mayor a 20 mm, exterior menor a 160 mm"],
      ["Protección contra sobrecarga térmica", "Sí"],
      ["Temperatura", "Menos de 180 °C"],
      ["Precisión de temperatura", "±3 °C"],
      ["Ajuste de tiempo", "0 a 10 min"],
      ["Magnetismo residual después del calentamiento", "Menos de 2 A/cm"],
      ["Reducción de potencia", "Sí"],
      ["Indicación de errores", "Sí"],
      ["Dimensiones", "340 x 250 x 121 mm"],
      ["Peso (versión estándar)", "3,5 kg"]
    ],
    docs: [{ nombre: "Catálogo EDDYTHERM", url: SITIO_ACTUAL + "2019/06/EDDYTHERM-Brochure.pdf" }, { nombre: "Datos técnicos EDDYTHERM", url: "assets/docs/eddytherm/eddytherm-datos-tecnicos.pdf" }] },

  // ---------- Radar ----------
  { slug: "lpr-1d24", nombre: "LPR-1D24", cat: "radar", desc: "Sensor de distancia por radar de 8 canales.", img: "", docs: [] },
  { slug: "lpr-1dhp-291", nombre: "LPR-1DHP-291", cat: "radar", desc: "Sensor de distancia por radar robusto en banda milimétrica.", img: "", docs: [] },
  { slug: "lpr-1dhp-350", nombre: "LPR-1DHP-350", cat: "radar", desc: "Sensor de distancia por radar robusto, compacto y preciso.", img: "", docs: [] },
  { slug: "symeo-collision-control", nombre: "SYMEO Collision Control Center", cat: "radar", desc: "Sistema anticolisión para grúas y objetos en movimiento.", img: "", docs: [] },
];
