/* ==========================================================================
   TOMO I — EL IMPERIO DE NAMTAR (BLOQUE SUROCCIDENTAL DE NERGAL)
   Estado: CANON OFICIAL APROBADO · 5 REINOS · 5 GRANDES CASAS REALES
   ========================================================================== */

window.CODEX_VOLUMES = window.CODEX_VOLUMES || {};

window.CODEX_VOLUMES['namtar'] = {
  id: 'namtar',
  order: 1,
  numeral: 'Tomo I',
  shortTitle: 'Imperio de Namtar',
  title: 'El Imperio de Namtar',
  regionTag: 'Bloque Suroccidental · 5 Reinos Confederados',
  status: 'Canon Oficial Aprobado',
  accentLabel: 'Vampiros · Licántropos · Gótico Vivo',
  heroImage: './images/namtar_vivo_paisaje_llano_1797901571058.jpg',
  heroAlt: 'Panorama vivo del Llano de los Sauces de Hierro y fortaleza namtariana bajo Plasmatoris y Hevelis',
  heroCaption:
    'Lámina I.0 — El Llano de los Sauces de Hierro tras el chubasco: luz solar rasgando la tormenta sobre catedrales góticas, Uros de Fango, Grajos de Plomo y las lunas Plasmatoris y Hevelis.',
  summary:
    'Cinco reinos hermanos nacidos de la sangre del Hijo de los Kadmon. Tierras templado-húmedas de turberas, cordilleras góticas estilo Castlevania y Notre-Dame, y el humanoide más poderoso de Nergel en promedio: anclas de realidad licántropas y vampíricas regidas por la Ley del Don Único.',
  kpis: [
    { label: 'Confederación', value: '5 Reinos', note: '1 por cada Gran Casa Real' },
    { label: 'Talla Base', value: '≥ 1.90 m', note: 'Límite físico de contención' },
    { label: 'Nomtilus Locales', value: '5 Especies', note: 'Evolución de un solo Don' },
    { label: 'Botánica y Hongos', value: '8 Especies', note: 'Ecosistema de turbera y gruta' }
  ],
  prologue: {
    epigraph: {
      quote:
        '«Oh mi luna, mi bella luna de sangre, tú que me das fuerza y con la sangre de los opresores me baño. ¿Acaso podré observarte sin preocuparme de no volverte a ver?»',
      source: 'Cántico nocturno de la frontera norte, recogido en los archivos de Casa Kormac'
    },
    paragraphs: [
      'A ojos de los mercaderes de Archeronia o de los heraldos solares de Corleontis, el suroeste de Nergel es una tierra maldita de aguaceros interminables y sombras colmilludas. Quien cruza sus pasos tras el aguacero descubre, sin embargo, un reino majestuoso y vivo: valles de turba esmeralda atravesados por cascadas, bosques de Sauces de Hierro cuyas raíces conducen el rayo hacia el subsuelo, y catedrales-fortaleza de pizarra y cobre alzadas sobre los riscos bajo la vigilia plateada de Plasmatoris y Hevelis.',
      'En esta tierra habita la estirpe humanoide físicamente más formidable del continente. Heredera directa del Hijo de los Kadmon, la nación namtariana se articula en cinco reinos confederados —uno por cada Gran Casa Real— que sostienen una guerra en dos frentes: batalla abierta al norte contra Aurum Cruor y Celestis, e infiltración nocturna al oriente a través del Archipiélago de Queer hacia Custodia y Archeronia.'
    ],
    marginalia: {
      title: 'Nota de Archivo · Coherencia Ecológica',
      body:
        'Ningún Astro de Dios cayó sobre territorio namtariano. Su fauna no presenta aberraciones cósmicas: las cinco subespecies de Nomtilus locales derivan de un puñado de fundadores primordiales aislados desde Libitina, moldeados por el electromagnetismo de Zohariel y la gravedad húmeda de Kavadiel.'
    }
  },

  // CAPÍTULO I: ECOSISTEMA, ARQUITECTURA Y ESTACIONES
  architecture: {
    epigraph: {
      quote:
        '«No levantamos agujas para desafiar al cielo, sino para domesticar su rayo y ofrecer posadero a las sierpes que guardan nuestros tejados.»',
      source: 'Maestro de Obras Velkan Dravik, Tratado de los Arbotantes'
    },
    plate: {
      id: 'nam-I-1',
      src: './images/namtar_castillo_gotico_1797916686561.jpg',
      code: 'Lámina I.1',
      title: 'Ciudadela-Catedral de Namtar (Arquitectura Gótica Viva)',
      caption:
        'Catedral-fortaleza estilo Castlevania y Notre-Dame engastada en desfiladeros verdes con cascadas: doble arbotante, pararrayos de cobre, rosetones ámbar y puentes-posadero bajo Plasmatoris y Hevelis.'
    },
    pillars: [
      {
        kicker: 'Ingeniería Estructural',
        title: 'Arbotantes y Pararrayos de Cobre',
        body:
          'Inspiradas en Notre-Dame y los castillos de Castlevania, pero con realismo constructivo: dobles arbotantes y contrafuertes escalonados disipan el vendaval austral y sostienen tejados empinados de pizarra. Sus agujas rematan en varillas de cobre enlazadas a cimientos ferrosos, imitando al Sauce de Hierro.'
      },
      {
        kicker: 'Atmósfera y Luz',
        title: 'Vitrales Lunares y Resina Ámbar',
        body:
          'Rosetones ojivales de vidrio ahumado filtran la luz de Plasmatoris y Hevelis en haces plateados. Gárgolas funcionales esculpidas como murciélagos, sierpes y galápagos canalizan los aguaceros hacia cisternas subterráneas, mientras faroles de Yesca de Tormenta tiñen la piedra húmeda de ámbar.'
      },
      {
        kicker: 'Simbiosis Arquitectónica',
        title: 'Puentes-Posadero y Bóvedas',
        body:
          'Pasarelas arqueadas suspenden las fortalezas sobre cañones de niebla y bosques húmedos. No son mero ornamento onírico: funcionan como pistas de aterrizaje elevadas para las Sierpes de Cierzo y refugios nocturnos para las colonias mensajeras de Murciélagos de Bóveda.'
      }
    ],
    seasonsTitle: 'Ciclo de las Cuatro Estaciones Primas en Namtar',
    seasonsSub: 'Selecciona cada trimestre orbital para consultar su efecto en el clima, la fauna y la estrategia imperial.',
    seasons: [
      {
        id: 'zohariel',
        label: 'Zohariel · Tormenta',
        color: '#5a95d1',
        sky: 'Nubarrones eléctricos diarios; los pararrayos de cobre de las catedrales chisporrotean al anochecer.',
        fauna: 'Los Galernos marcan kilómetros de territorio con descargas; los Grajos de Plomo crepitan antes de cada rayo.',
        culture: 'Temporada de cosecha de madera de Sauce de Hierro y expediciones del Clan Hálkar por placas anti-energía.'
      },
      {
        id: 'naphariel',
        label: 'Naphariel · Bruma Ácida',
        color: '#57a47f',
        sky: 'Llovizna persistente y niebla densa sobre turberas y valles bajos; visibilidad mínima para exploradores foráneos.',
        fauna: 'Las Carcomas de Herrumbre amplían galerías calizas; el Helecho de Velo alcanza su máximo verdor.',
        culture: 'Meses predilectos de Casa Dravik para curar ebanyx bruto y de Casa Kormac para destilaciones alquímicas.'
      },
      {
        id: 'chazaquiel',
        label: 'Chazaquiel · Ventisca Densa',
        color: '#c8a45c',
        sky: 'Viento frío de alta presión en las cordilleras; claros solares intensos entre borrascas.',
        fauna: 'Los Sabuesos de Dureza petrifican su pelaje al cazar en jauría; las Sierpes de Cierzo anidan en lo alto.',
        culture: 'Temporada de adiestramiento de jinetes de Casa Vargaz y torneos de capas rígidas en las cortes de Casa Syrak.'
      },
      {
        id: 'kavadiel',
        label: 'Kavadiel · Noche Lunar',
        color: '#a57bd4',
        sky: 'Cielos despejados con máxima influencia de Plasmatoris y Hevelis; las mareas y corrientes se acentúan.',
        fauna: 'El Musgo Quietud suelta esporas en caída lenta; los Galápagos de Sima se congregan en pozos sagrados.',
        culture: 'Peligro extremo de transformación lunar forzada; se lanzan las mayores campañas nocturnas de infiltración.'
      }
    ]
  },

  // CAPÍTULO II: LA LEY DEL DON ÚNICO
  dons: {
    epigraph: {
      quote:
        '«Solo el Hijo de los Kadmon sostuvo las tres llaves a la vez. Quien pretenda haber heredado dos bendiciones miente o ha pactado con algo que no pertenece a nuestra sangre.»',
      source: 'Códice de Linajes, Folio IX, Biblioteca de las Agujas'
    },
    intro:
      'Regla biológica e inquebrantable de Namtar: todo individuo y linaje controla un único Don. Las ramas marciales definen la guerra; las variantes de menor potencia en combate sostienen los oficios cotidianos que hacen habitable un imperio de tormentas.',
    branches: [
      {
        key: 'corrosion',
        title: 'Corrosión',
        star: 'Naphariel · Fuerza Nuclear Débil',
        motto: 'Libertad Absoluta — Romper toda cadena',
        combat: [
          {
            name: 'Corrosión Gaseosa (Casa Dravik)',
            desc: 'Exhala y proyecta nubes ácidas que degradan acero, piedra y pulmones en áreas amplias. Dravik entrena Sierpes de Cierzo para dirigir las corrientes de gas sobre frentes o canteras.'
          },
          {
            name: 'Corrosión Líquida (Casa Kormac)',
            desc: 'Secreciones ácidas controladas con precisión quirúrgica para disolver escudos, cerraduras o armaduras en duelos de corte, además de aplicaciones médicas y alquímicas.'
          },
          {
            name: 'Corrosión Sólida (Rama de Forja Dravik)',
            desc: 'Costra cristalina y óxido instantáneo que vuelve quebradizos grilletes, murallas y hojas metálicas al contacto directo.'
          }
        ],
        craft: [
          'Carpintería y talla orgánica: debilita vetas de madera y curte pieles sin dañar la estructura.',
          'Grabado mineral y escoria: talla relieves góticos en piedra caliza y separa impurezas de menas.',
          'Oficio textil y tintorería: separa fibras de Caña de Turba y prepara tintes oscuros permanentes.'
        ]
      },
      {
        key: 'dureza',
        title: 'Endurecimiento',
        star: 'Chazaquiel · Fuerza Nuclear Fuerte',
        motto: 'Protección Mutua — Sostener el peso de los nuestros',
        combat: [
          {
            name: 'Dureza Corporal (Casa Vargaz)',
            desc: 'Endurece piel, tendones, garras y pelaje bestial hasta igualar placas forjadas, permitiendo combatir con ropajes ligeros y máxima agilidad.'
          },
          {
            name: 'Dureza de Área / Objetos (Casa Syrak)',
            desc: 'Endurece cualquier materia externa tocada o dentro de un radio corto: convierte capas de seda en planchas de acero, cuerdas en lanzas o el barro en roca firme.'
          },
          {
            name: 'Dureza Laminar (Clan Roka)',
            desc: 'Placas delgadas superpuestas en hombros y antebrazos que desvían proyectiles sin restar velocidad de carrera.'
          }
        ],
        craft: [
          'Templa de fragua: endurece cinceles, barrenas y herramientas de hierro durante turnos completos.',
          'Albañilería catedralicia: consolida morteros húmedos, arcos y contrafuertes bajo aguacero.'
        ]
      },
      {
        key: 'dilatacion',
        title: 'Dilatación Temporal',
        star: 'Kavadiel · Gravedad',
        motto: 'Destino Propio — Elegir el instante exacto',
        combat: [
          {
            name: 'Pausa de Sima (Casa Mórval)',
            desc: 'Burbuja externa que frena proyectiles y reflejos enemigos. Los antiguos escudos de caparazón de Galápago permiten ampliar su radio de acción.'
          },
          {
            name: 'Pulso Acelerado',
            desc: 'Acelera los reflejos y zancadas propias durante unos pocos latidos; al cesar impone un agotamiento calórico severo.'
          },
          {
            name: 'Eco de Reposo',
            desc: 'Ralentiza latido, respiración y hemorragia durante horas, permitiendo apnea submarina prolongada y acecho absolutamente inmóvil.'
          }
        ],
        craft: [
          'Conserva y boticaria: detiene la descomposición de raciones de campaña, sueros y hierbas.',
          'Relojería y astronomía: calibra astrolabios lunares y mecanismos de precisión en catedrales.'
        ]
      },
      {
        key: 'frontera',
        title: 'Clanes Fronterizos',
        star: 'Zohariel · Electromagnetismo',
        motto: 'Sangre absorbida en la unificación de los Cinco Reinos',
        combat: [
          {
            name: 'Fuego (Clan Brasa · Vasallos de Vargaz)',
            desc: 'Nómadas de las lomas secas frente a Aurum Cruor. Únicos domadores de Sabuesos de Pizarra de Fuego y vanguardia en las incursiones del norte.'
          },
          {
            name: 'Electricidad (Clan Hálkar · Vasallos de Syrak)',
            desc: 'Cazadores de las ciénagas tormentosas templados por generaciones bajo rayos continuos. Especialistas en abatir Galernos y forjar escudos absorbedores.'
          }
        ],
        craft: [
          'Crianza térmica y herrería de campaña en las fronteras áridas del norte (Clan Brasa).',
          'Instalación de pararrayos de cobre y calibración de placas anti-energía contra Exitium Phylax y Solaris (Clan Hálkar).'
        ]
      }
    ]
  },

  // CAPÍTULO III: LOS NAMTARIANOS + SIMULADOR
  people: {
    epigraph: {
      quote:
        '«Nunca sabes si el viajero alto y silencioso que cruza el camino al caer la noche es un ermitaño o un Namtar dispuesto a derrumbar tus muros por la supervivencia de sus hijos.»',
      source: 'Manual de Guardia Nocturna de Archeronia'
    },
    title: 'Los Namtarianos: Licántropos y Vampiros de Nergel',
    intro:
      'En promedio, el humanoide más poderoso de todo el continente. Su herencia Kadmon-Lilitu encierra el Astra Primarium directamente en sus tejidos de piel gris ceniza: carecen de Avatar Noctis, actúan como Anclas de Realidad inmunes al control psíquico del Imperio Corleontis y encarnan la estética clásica de licántropos y vampiros aristocráticos —bestiales, jamás demoníacos—.',
    plate: {
      id: 'nam-I-2',
      src: './images/namtar_formas_v2_1797916689708.jpg',
      code: 'Lámina I.2',
      title: 'Estudio Anatómico Namtariano: Forma Base y Tres Formas Bestiales',
      caption:
        'De izquierda a derecha: Forma humanoide (≥1.90 m, abrigo flexible y yelmo cerrado de murciélago) · Forma I Carrera (lobo huargo ≥1.90 m) · Forma II Combate licántropo (2.8 m, vapor corrosivo en venas) · Forma III Especialización alada (Casa Kormac).'
    },
    rules: [
      {
        title: 'Piso Mínimo de Escala (≥ 1.90 m)',
        body: 'Al cambiar de forma, un Namtariano crece hacia los 2.4–3.0 m; jamás puede encogerse por debajo de 1.90 m sin que su masa celular colapse al comprimir el Astra Primarium.'
      },
      {
        title: 'La Purga Energética (Riesgo en Infiltración)',
        body: 'Al regresar de su forma de guerra (~3 m) a 1.90 m, el cuerpo expulsa el excedente energético en un estallido involuntario de su Don (vapor ácido, petrificación radial o pulso temporal) que puede delatar al infiltrado.'
      },
      {
        title: 'Transformación Lunar Forzada',
        body: 'Cuando Plasmatoris y Hevelis se alzan despejadas, la mayoría pierde el control sobre la forma humanoide y muda por la fuerza a su aspecto bestial; solo veteranos y monarcas mantienen lucidez plena.'
      },
      {
        title: 'Ropa Flexible y Yelmos Zoomorfos',
        body: 'Tanto soldados como reyes usan poca armadura rígida: prefieren abrigos abiertos, vendas elásticas, correas modulares y cascos con silueta de sierpe, tortuga o murciélago que revelan al instante su reino.'
      }
    ],
    simulatorType: 'namtar-shift',
    forms: [
      {
        id: 'human',
        label: 'Base Humanoide',
        height: '1.90 m',
        pct: 63,
        desc: 'Porte aristocrático de piel ceniza. Abrigos góticos abiertos, pocas piezas de placa y yelmo zoomorfo modular de su Casa.'
      },
      {
        id: 'run',
        label: 'Forma I · Huida',
        height: '2.00 m',
        pct: 68,
        desc: 'Paso de Ceniza: gran lobo huargo o depredador cuadrúpedo de al menos 1.90 m. Velocidad descomunal para perseguir, huir o llevar partes de guerra.'
      },
      {
        id: 'combat',
        label: 'Forma II · Combate',
        height: '2.85 m',
        pct: 95,
        desc: 'Aspecto Licántropo/Bestial: coloso predador con garras largas y expresión visible del Don directamente en su piel, pelaje o venas.'
      },
      {
        id: 'clan',
        label: 'Forma III · Clan',
        height: '2.25 m',
        pct: 77,
        desc: 'Marca de Estirpe estrictamente anatómica (nunca un segundo Don): alas membranosas vampíricas (Kormac), equilibrio de jinete (Vargaz) o branquias costeras (Syrak).'
      }
    ]
  },

  // CAPÍTULO IV: MAPA DE LOS 5 REINOS + 5 CASAS REALES
  politics: {
    epigraph: {
      quote:
        '«Tres coronas llevan la Sierpe silenciosa, una guarda la pausa del Galápago y la quinta escucha desde las agujas del Murciélago. Cinco tronos de sangre, una sola frontera ante el mundo.»',
      source: 'Pacto de las Cinco Coronas, Archivo Imperial de Namtar'
    },
    title: 'Los Cinco Reinos y las Cinco Grandes Casas Reales',
    intro:
      'El Imperio de Namtar se compone de cinco reinos confederados —uno por cada Monarca y Gran Casa Real—, repartiendo entre ellos las tres bendiciones del Hijo de los Kadmon (2 Dureza · 2 Corrosión · 1 Dilatación). Las tres Casas de la Sierpe concentran la mayor extensión, población y poderío militar.',
    plate: {
      id: 'nam-I-3',
      src: './images/namtar_vivo_casas_y_bestias_1797901572837.jpg',
      code: 'Lámina I.3',
      title: 'Heráldica Viva y Simbiosis Animal en las Terrazas de Namtar',
      caption:
        'Convivencia diaria entre nobles namtarianos y sus especies emblemáticas: Grajo de Plomo vigía, Murciélago de Bóveda en los aleros y Sabueso de Pizarra en el patio de armas.'
    },
    mapType: 'namtar-5-kingdoms',
    kingdoms: {
      vargaz: {
        num: 'Reino I de V',
        title: 'Reino del Norte (Frente de Guerra)',
        houseId: 'vargaz',
        houseName: 'Casa Vargaz',
        emblem: 'Sierpe de Cierzo',
        don: 'Endurecimiento Corporal',
        biome: 'Cordilleras ventosas, lomas de pizarra y bordes secos hacia el desierto de Aurum Cruor.',
        strategic:
          'El mayor baluarte militar del imperio. Sostiene el Frente Norte contra Aurum Cruor (Dinastía Ra-Sefir) y el Imperio Celestis, integrando a los clanes vasallos Brasa y Roka.'
      },
      kormac: {
        num: 'Reino II de V',
        title: 'Reino de las Agujas Occidentales',
        houseId: 'kormac',
        houseName: 'Casa Kormac',
        emblem: 'Murciélago de Bóveda',
        don: 'Corrosión Líquida',
        biome: 'Acantilados brumosos, bosques cerrados de Sauce de Hierro y catedrales-biblioteca.',
        strategic:
          'Eje intelectual, médico y diplomático del imperio. Coordina la red nocturna de mensajeros y tratados, además de alquimia y espionaje cortés.'
      },
      dravik: {
        num: 'Reino III de V',
        title: 'Reino de la Cordillera Central',
        houseId: 'dravik',
        houseName: 'Casa Dravik',
        emblem: 'Sierpe de Cierzo',
        don: 'Corrosión Gaseosa y Sólida',
        biome: 'Picos ricos en hierro, canteras profundas y túneles excavados por Carcomas de Herrumbre.',
        strategic:
          'Corazón industrial y armero. Controla el curado y verificación de autenticidad del ebanyx bruto y negocia suministros bélicos entre sus poderosas vecinas.'
      },
      morval: {
        num: 'Reino IV de V',
        title: 'Reino de Grutas y Riscos',
        houseId: 'morval',
        houseName: 'Casa Mórval',
        emblem: 'Galápago de Sima',
        don: 'Dilatación Temporal',
        biome: 'Simas abisales, ríos subterráneos y bóvedas tapizadas de Musgo Quietud y Trufa de Cenicero.',
        strategic:
          'Santuario impenetrable de los Galápagos de Sima. Sus fortalezas verticales se consideran inexpugnables gracias a las burbujas temporales amplificadas por escudos reliquia.'
      },
      syrak: {
        num: 'Reino V de V',
        title: 'Reino Austral y de la Costa',
        houseId: 'syrak',
        houseName: 'Casa Syrak',
        emblem: 'Sierpe de Cierzo',
        don: 'Endurecimiento de Área / Objetos',
        biome: 'Estuarios tormentosos, ciénagas de Caña de Turba y puertos góticos hacia el mar austral.',
        strategic:
          'Potencia cultural, comercial y marítima. Gobierna la ruta diplomática y de infiltración nocturna hacia el Archipiélago de Queer, Custodia y Archeronia; acoge al Clan Hálkar.'
      }
    },
    houses: [
      {
        id: 'vargaz',
        name: 'Casa Vargaz',
        tag: 'Sierpe #1 · Guerra',
        kingdom: 'Reino I — Norte y Frontera Árida',
        don: 'Endurecimiento Corporal',
        animal: 'Sierpe de Cierzo (Montura de Guerra)',
        role: 'La estirpe guerrera más temida y numerosa junto con Syrak. Incuban y montan sus propias Sierpes de Cierzo desde el huevo bajo la ley estricta del alfa: la bestia solo obedece a quien demuestre fuerza absoluta.',
        armor: 'Yelmos aerodinámicos con crestas de sierpe, capas de escama silenciosa y mínima placa rígida porque endurecen su propia piel y pelaje bestial.',
        politics: 'Lideran el esfuerzo bélico del Frente Norte contra Aurum Cruor y Celestis; comandan a los clanes vasallos Brasa (Fuego) y Roka (Dureza Laminar).',
        crest: '<path d="M10 34 C12 16, 28 10, 36 16 C28 19, 25 25, 34 32 C24 38, 14 38, 10 34 Z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M29 14 L38 10 M30 18 L40 16" stroke="currentColor" stroke-width="1.6"/>'
      },
      {
        id: 'syrak',
        name: 'Casa Syrak',
        tag: 'Sierpe #2 · Arte y Juegos',
        kingdom: 'Reino V — Costa Austral y Puertos',
        don: 'Endurecimiento de Área / Objetos',
        animal: 'Sierpe de Cierzo (Vínculo Sagrado)',
        role: 'Casa noble de arte, torneos y juegos teatrales. Veneran a la Sierpe como vínculo sagrado y estético más que como máquina de asedio brutal.',
        armor: 'Vestiduras aristocráticas de seda y mantos negros amplios que, al canalizar su Don, se vuelven duros como planchas de acero o escudos instantáneos en duelo.',
        politics: 'Controlan los puertos del sur, el tránsito hacia Queer (puerta hacia Custodia y Archeronia) y el comercio clandestino; integran al Clan Hálkar.',
        crest: '<path d="M12 36 Q24 8 36 36" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="24" cy="22" r="6" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M16 14 L24 8 L32 14" stroke="currentColor" stroke-width="1.5" fill="none"/>'
      },
      {
        id: 'dravik',
        name: 'Casa Dravik',
        tag: 'Sierpe #3 · Gas y Forja',
        kingdom: 'Reino III — Cordillera Central',
        don: 'Corrosión Gaseosa y Sólida',
        animal: 'Sierpe de Cierzo (Redirección de Gas)',
        role: 'Neutra pero intensamente ambiciosa. Compensa su menor ejército frente a Vargaz y Syrak con ingenio industrial: usa sus Sierpes para dirigir nubes corrosivas sobre canteras o campos de batalla.',
        armor: 'Máscaras filtrantes de latón, delantales flexibles tratados contra ácidos y herramientas de madera curada y piedra para trabajar junto a Carcomas.',
        politics: 'Monopoliza el curado y la verificación de autenticidad del ebanyx bruto con ácido de Carcoma, vendiendo pruebas y armamento a las cinco cortes.',
        crest: '<path d="M10 32 Q18 18 24 24 T38 14" stroke="currentColor" stroke-width="2.2" fill="none"/><path d="M14 36 C18 30, 30 30, 34 36" stroke="currentColor" stroke-width="1.6" fill="none"/><circle cx="24" cy="14" r="3" fill="currentColor"/>'
      },
      {
        id: 'morval',
        name: 'Casa Mórval',
        tag: 'Galápago · Arrogancia',
        kingdom: 'Reino IV — Grutas y Riscos',
        don: 'Dilatación Temporal',
        animal: 'Galápago de Sima (Sagrado)',
        role: 'La casa más arrogante del imperio: se juzgan intocables porque casi ningún atacante logra alcanzarlos antes de quedar frenado en su burbuja temporal.',
        armor: 'Yelmos esculpidos en forma de cabeza de tortuga y escudos o corazas ancestrales tallados de caparazones de Galápago muerto por vejez, que amplían el radio de su Don.',
        politics: 'Custodian los pozos del Galápago bajo pena de muerte y desdeñan las disputas cotidianas salvo cuando alguien amenaza su supremacía ceremonial.',
        crest: '<path d="M10 30 Q24 8 38 30 Z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M18 18 L24 30 L30 18 M15 24 H33" stroke="currentColor" stroke-width="1.4" fill="none"/>'
      },
      {
        id: 'kormac',
        name: 'Casa Kormac',
        tag: 'Murciélago · Diplomacia',
        kingdom: 'Reino II — Agujas Occidentales',
        don: 'Corrosión Líquida',
        animal: 'Murciélago de Bóveda',
        role: 'La casa más avanzada intelectualmente y eje de la diplomacia namtariana. Catedrales-biblioteca estilo Notre-Dame, estética vampírica clásica, tratados y medicina.',
        armor: 'Cascos cerrados con forma de cráneo de murciélago, guanteletes ligeros y capas holgadas pensadas para desplegar su Forma III alada y silenciosa.',
        politics: 'Dirige emisarios, archivos históricos y redes de espionaje cortés; aplica la Corrosión Líquida en alquimia, cirugía, grabados y duelos precisos.',
        crest: '<path d="M6 22 Q14 10 24 20 Q34 10 42 22 Q34 24 30 34 L24 26 L18 34 Q14 24 6 22 Z" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linejoin="round"/>'
      }
    ],
    vassalsNote:
      'Clanes vasallos absorbidos en la unificación de los Cinco Reinos: Clan Brasa (Fuego · norte bajo Vargaz, domadores de Sabuesos de Fuego) · Clan Hálkar (Electricidad · ciénagas bajo Syrak, cazadores de Galernos) · Clan Roka (Dureza Laminar · bajo Vargaz) · Clan Torgal (Corrosión de Oficio · pastores de Uros de Fango que abastecen a las cinco cortes).'
  },

  // CAPÍTULO V: ORIGEN DESDE LIBITINA (CLADOGRAMA)
  phylogeny: {
    epigraph: {
      quote:
        '«Cuando la tierra se partió bajo los pasos del Hijo de los Kadmon, las bestias de veinte metros que quedaron varadas en nuestra orilla tuvieron que elegir qué fuego conservar para no morir de hambre.»',
      source: 'Bestiario Comparado de Libitina, Maestro Orlan Kormac'
    },
    title: 'Origen Evolutivo: El Cisma de Libitina',
    intro:
      'Entre siete y ocho Nomtilus Primordiales (15–20 m, doble don) quedaron aislados en el suroeste continental al separarse Libitina o migraron cruzando el estrecho. Al reducirse su escala (2–7 m) por presión ecológica, el cuello de botella energético de su Saco Astral les obligó a sacrificar uno de los dos dones ancestrales para hiperespecializar el restante.',
    branches: [
      {
        kicker: '2 Parejas Terrestres (4 individuos)',
        title: 'Electricidad + Dureza / Fuego',
        desc: 'Divididas entre las ciénagas eléctricas del interior y los bordes cálidos del norte.',
        children: [
          'El Galerno (Nomtilus fulminans) — Retuvo solo Electricidad.',
          'Sabueso de Pizarra (Nomtilus schistos) — 1 don gestacional: Dureza o Fuego.'
        ]
      },
      {
        kicker: '1 Pareja Subterránea (2 individuos)',
        title: 'Dilatación Temporal + Corrosión',
        desc: 'Atrapada en la red de cavernas bajo las cordilleras centrales tras la fractura tectónica.',
        children: [
          'Galápago de Sima (Nomtilus caverneus) — Retuvo solo Dilatación Temporal.',
          'Carcoma de Herrumbre (Nomtilus erodens) — Retuvo solo Corrosión.'
        ]
      },
      {
        kicker: '1 Pareja Estratosférica (2 migrantes)',
        title: 'Viento / Vacío + Altitud',
        desc: 'Llegó planeando sobre los vientos australes y anidó en las agujas de roca y castillos.',
        children: [
          'Sierpe de Cierzo (Nomtilus ventus) — Retuvo solo Viento / Vacío silencioso.'
        ]
      }
    ]
  },

  // CAPÍTULO VI: BESTIARIO DUAL (NATURALISTA + FICHA DE MESA)
  bestiary: {
    epigraph: {
      quote:
        '«Un novato pregunta cómo matar a un Galerno. Un cazador del Clan Hálkar pregunta cuántas estacas de cobre y cuántos compañeros de Rango 4 te respaldan antes de que el cielo se ponga negro.»',
      source: 'Aforismos de la Ciénaga de Hierro'
    },
    title: 'Bestiario Ilustrado de Namtar',
    intro:
      'Consulta cada especie en modo Crónica Naturalista o cambia a Ficha de Mesa (Rol) para obtener rangos recomendados, tácticas, botín y ganchos de aventura listos para campaña.',
    specialWidget: 'galapago-bubble',
    creatures: [
      {
        id: 'galerno',
        cat: 'nomtilus',
        name: 'El Galerno',
        latin: 'Nomtilus fulminans',
        don: 'Electricidad',
        scale: '4–5 m · Depredador Ápice',
        danger: 'Rango 3+ solo · Rango 4+ pareja',
        img: './images/namtar_galerno_cristal_1797916679440.jpg',
        plateCode: 'Lámina I.4',
        body: 'La criatura más peligrosa de Namtar. Posee garras translúcidas de cristal de electricidad pura y placas dorsales de cuarzo ahumado que absorben energía (con máxima afinidad eléctrica). Controla kilómetros de territorio; las crónicas debaten si persigue las tormentas o si las tormentas siguen al Galerno allá donde va.',
        diet: 'Uros de Fango adultos, Sabuesos solitarios y cazadores imprudentes.',
        rpg: {
          rank: 'Rango 3 (Meridies) en solitario · Rango 4 (Occasus) frente a pareja monógama.',
          habitat: 'Riscos húmedos, ciénagas y arboledas de Sauce de Hierro durante tormentas.',
          ability: 'Absorción Energética Dorsal: reduce ataques eléctricos, ígneos o lumínicos y recarga sus zarpazos de cristal eléctrico.',
          weakness: 'Estacas de cobre clavadas a tierra, picas de madera de Sauce de Hierro y agotamiento en días despejados.',
          loot: 'Placas absorbedoras (escudos de élite contra Exitium Phylax y Solaris), garras de cristal y piel aceitosa aislante.',
          hook: 'Una pareja de Galernos ha bloqueado el único paso de suministros de Casa Dravik justo antes de un envío de ebanyx.'
        }
      },
      {
        id: 'sabueso',
        cat: 'nomtilus',
        name: 'Sabueso de Pizarra',
        latin: 'Nomtilus schistos',
        don: 'Dureza o Fuego (1 por individuo)',
        scale: '2–2.5 m · Jauría (4–8)',
        danger: 'Media solo · Alta en jauría',
        img: './images/namtar_sabuesos_v2_1797916692798.jpg',
        plateCode: 'Lámina I.5',
        body: 'Único Nomtilus namtariano de jauría. Su Don único se define en la gestación: en las lomas húmedas endurece su propio pelaje gris hasta formar una coraza rígida que desvía flechas (Clan Roka / Casa Vargaz); en la frontera seca hacia Aurum Cruor carece de coraza y luce pelaje vivo en llamas (domado por el Clan Brasa).',
        diet: 'Rumiantes de loma, crías de Uro de Fango y carroña abandonada por Galernos.',
        crossLink: { tome: 'aurum', chapter: 'bestiario', label: 'Ver su frontera en Tomo II: Aurum Cruor →' },
        rpg: {
          rank: 'Rango 1–2 individual · Rango 2–3 en jauría coordinada.',
          habitat: 'Lomas pedregosas de Namtar (Dureza) y fronteras áridas hacia Aurum Cruor (Fuego).',
          ability: 'Dimorfismo Táctico: flanqueo coordinado con coraza de pelaje endurecido o embestidas incendiarias sin peso.',
          weakness: 'El de Dureza pierde velocidad si mantiene el pelaje petrificado; el de Fuego sufre en terrenos anegados o barro profundo.',
          loot: 'Pelaje templado para forros ligeros y glándulas térmicas fronterizas.',
          hook: 'Una jauría mixta huida de un choque entre el Clan Brasa y la Dinastía Ra-Sefir acecha las caravanas de ámbar.'
        }
      },
      {
        id: 'galapago-carcoma',
        cat: 'nomtilus',
        name: 'Galápago de Sima y Carcoma de Herrumbre',
        latin: 'N. caverneus · N. erodens',
        don: 'Dilatación · Corrosión',
        scale: '2.5–4 m · Subterráneos',
        danger: 'Sagrada (Galápago) · Alta (Carcoma)',
        img: './images/namtar_aaa_galapago_carcoma_1797900422468.jpg',
        plateCode: 'Lámina I.6',
        body: 'Dos subespecies nacidas del mismo linaje subterráneo. El Galápago de Sima (sagrado, caza penada con muerte por Casa Mórval) obedece la ley inversa radio/pausa: cuanto menor es su burbuja, más larga la pausa temporal. La Carcoma secreta el ácido indispensable en todo Nergel para curar el ebanyx bruto, quitar impurezas y verificar su autenticidad.',
        diet: 'Galápago: Trufas de Cenicero, Musgo Quietud y peces ciegos. Carcoma: menas ferrosas y piedra caliza.',
        rpg: {
          rank: 'Galápago: Rango 3+ (defensivo) · Carcoma: Rango 2–3 (destructor de equipo).',
          habitat: 'Grutas profundas de Casa Mórval y minas de Casa Dravik.',
          ability: 'Burbuja Inversa (Galápago) / Secreción Verifica-Ebanyx que funde acero común al instante (Carcoma).',
          weakness: 'Contra la Carcoma solo sirven armas de madera curada, piedra o auténtico ebanyx.',
          loot: 'Caparazones antiguos por muerte natural (escudos amplificadores de Mórval) y frascos de ácido probador de ebanyx.',
          hook: 'Un lote de armas vendidas a Kaelum resulta ser ebanyx falsificado; solo una prueba con ácido de Carcoma en Dravik lo demostrará.'
        }
      },
      {
        id: 'sierpe',
        cat: 'nomtilus',
        name: 'Sierpe de Cierzo',
        latin: 'Nomtilus ventus',
        don: 'Viento / Vacío Silencioso',
        scale: '5–7 m · Emblema Real',
        danger: 'Alta · Solo impronta desde huevo',
        img: './images/namtar_aaa_sierpe_cierzo_1797900455346.jpg',
        plateCode: 'Lámina I.7',
        body: 'Emblema de las tres Casas Reales mayores (Vargaz, Syrak y Dravik). Sus escamas anulan por completo el sonido del aire —fuente de capas de camuflaje acústico absoluto—. Jamás se ha domesticado un ejemplar adulto: se crían desde el huevo bajo jerarquía de alfa y sirven únicamente a su jinete mientras demuestre ser el más fuerte.',
        diet: 'Grajos de Plomo, Murciélagos de Bóveda, cabras de risco y crías aisladas de Uro.',
        rpg: {
          rank: 'Rango 3 (Meridies) salvaje o sin jinete.',
          habitat: 'Agujas góticas, cañones de viento y puentes-posadero de Vargaz, Syrak y Dravik.',
          ability: 'Vuelo Inaudible (ventaja total en sigilo) y ráfagas de vacío capaces de despeñar centinelas o dirigir nubes de gas corrosivo.',
          weakness: 'Arpones lastrados con piedra desde torres; si su jinete cae herido o duda, la Sierpe rompe obediencia.',
          loot: 'Escamas de muda silenciosa (camuflaje de élite) y filamentos sensoriales (barómetros de cordillera).',
          hook: 'Un huevo robado de Sierpe de Cierzo aparece en el mercado negro de Archeronia y tres casas namtarianas envían asesinos.'
        }
      },
      {
        id: 'murcielago',
        cat: 'menor',
        name: 'Murciélago de Bóveda',
        latin: 'Fauna de caverna (No-Nomtilus)',
        don: 'Sin don astral',
        scale: '2.5–3 m envergadura',
        danger: 'Baja–Media (colonial)',
        img: './images/namtar_aaa_murcielago_boveda_1797900475053.jpg',
        plateCode: 'Lámina I.8',
        body: 'Emblema de la intelectual Casa Kormac. Su pelaje oscuro absorbe el reflejo lunar de Plasmatoris y Hevelis. Criado en campanarios y bóvedas como mensajero de largo alcance, vigía silencioso y fuente de guano rico en salitre para alquimia y cultivos de gruta.',
        diet: 'Insectos de turbera, polillas de Amapola de Luto, frutas ácidas y carroña menor.',
        rpg: {
          rank: 'Rango 0–1 (enjambres de caverna pueden desorientar a grupos sin luz).',
          habitat: 'Bóvedas catedralicias de Casa Kormac y grutas templadas.',
          ability: 'Ecolocalización de largo alcance en niebla cerrada y vuelo indetectable a la vista bajo la luna.',
          weakness: 'Sonidos metálicos agudos y fuego repentino de Yesca de Tormenta.',
          loot: 'Membranas impermeables, salitre de guano y mensajeros entrenados.',
          hook: 'Un Murciélago mensajero de Casa Kormac llega herido con un tratado cifrado antes de que la nieve cierre los pasos.'
        }
      },
      {
        id: 'uro-grajo',
        cat: 'menor',
        name: 'Uro de Fango y Grajo de Plomo',
        latin: 'Megafauna y ave de llanura',
        don: 'Sin don astral',
        scale: 'Ganadería / Ave centinela',
        danger: 'Baja (pilares económicos)',
        img: './images/namtar_aaa_ecosistema_flora_1797900450877.jpg',
        plateCode: 'Lámina I.9',
        body: 'El Uro de Fango (pastoreado por el Clan Torgal) aporta carne, grasa densa y cuero impermeable indispensables para sostener el enorme gasto calórico de las transformaciones namtarianas. El Grajo de Plomo acumula hierro en sus plumas y crepita al elevarse la carga eléctrica, actuando como alarma natural contra tormentas y Galernos.',
        diet: 'Uro: Avena Negra de Turba y Helecho de Velo. Grajo: carroña de ciénaga, lombrices e insectos.',
        rpg: {
          rank: 'Rango 0 (una estampida de Uros en turbera resulta mortal para infantería ligera).',
          habitat: 'Llanuras húmedas, terrazas de pasto y murallas de Namtar.',
          ability: 'Alerta Eléctrica del Grajo: avisa con varios minutos de antelación la cercanía de un Galerno o de usuarios de Zohariel.',
          weakness: 'Vulnerables a depredadores ápice cuando se alejan de los cercados pararrayos.',
          loot: 'Raciones ahumadas de campaña nocturna, cuero graso y plumas metálicas.',
          hook: 'Los Grajos de un puesto fronterizo llevan tres noches crepitando sin que haya nubes en el cielo.'
        }
      }
    ]
  },

  // CAPÍTULO VII: FLORA, MICOLOGÍA Y CADENA TRÓFICA
  flora: {
    epigraph: {
      quote:
        '«En Namtar hasta la maleza trabaja para la guerra: el sauce desvía el rayo, la yesca arde bajo el aguacero y la trufa sostiene un asedio entero bajo tierra.»',
      source: 'Herbario del Claustro de Kormac'
    },
    title: 'Flora, Micología y Cadena Trófica de Namtar',
    plate: {
      id: 'nam-I-10',
      src: './images/namtar_aaa_flora_macro_1797900476329.jpg',
      code: 'Lámina I.10',
      title: 'Estudio Botánico y Micológico de Turbera y Gruta',
      caption:
        'Yesca de Tormenta bioluminiscente, Amapolas de Luto bajo rocío nocturno, Helecho de Velo, Musgo Quietud colgante, espigas de Avena Negra y Trufas de Cenicero partidas.'
    },
    species: [
      { name: 'Sauce de Hierro', tag: 'Árbol pararrayos', desc: 'Raíces con nódulos ferrosos descargan rayos al subsuelo. Percha del Galerno y madera para picas anti-rayo y vigas góticas.' },
      { name: 'Yesca de Tormenta', tag: 'Hongo luminoso', desc: 'Resina oleosa ámbar que arde incluso empapada bajo aguacero con humo mínimo; ilumina murallas y campamentos.' },
      { name: 'Amapola de Luto', tag: 'Flor lunar', desc: 'Solo abre bajo Plasmatoris y Hevelis; sustenta polillas nocturnas (base de los Murciélagos), símbolo funerario y estimulante suave.' },
      { name: 'Helecho de Velo', tag: 'Sotobosque', desc: 'Frondas aterciopeladas que condensan neblina; forraje secundario del Uro y té caliente respiratorio.' },
      { name: 'Musgo Quietud', tag: 'Caverna', desc: 'Tapiza las grutas de Mórval; alimento del Galápago de Sima y emplasto astringente antihemorrágico.' },
      { name: 'Avena Negra de Turba', tag: 'Cultivo base', desc: 'Grano resistente al anegamiento y falta de sol; pan negro denso, cerveza espesa y pienso.' },
      { name: 'Caña de Turba', tag: 'Ciénaga defensiva', desc: 'Junco negro de borde silíceo cortante; fosos defensivos y forro impermeable para ropas adaptables al cambio de forma.' },
      { name: 'Trufa de Cenicero', tag: 'Hongo subterráneo', desc: 'Simbionte del Sauce de Hierro; altísimo aporte calórico para raciones de asedio y dieta del Galápago.' }
    ],
    trophic: [
      { level: 'Productores (Base)', species: 'Sauce de Hierro, Avena Negra, Helecho de Velo, Musgo Quietud y Trufa de Cenicero', flow: 'Transforman lluvia, niebla y minerales ferrosos en biomasa densa y calorías de asedio.' },
      { level: 'Consumidores Primarios', species: 'Uro de Fango, polillas de Amapola, peces ciegos, Galápago de Sima y Carcoma (litófaga)', flow: 'Convierten pastos, hongos y menas en carne, grasa, salitre y ácido verificador de ebanyx.' },
      { level: 'Depredadores Intermedios', species: 'Murciélago de Bóveda, Grajo de Plomo y jaurías de Sabueso de Pizarra', flow: 'Regulan plagas y presas pequeñas; actúan como centinelas, mensajeros y vanguardia militar.' },
      { level: 'Depredadores Ápice', species: 'El Galerno, la Sierpe de Cierzo y los Cinco Reinos Namtarianos', flow: 'Domina el cielo silencioso y las tormentas; sus escamas y placas nutren la armería imperial.' }
    ]
  },

  // CAPÍTULO VIII: GALERÍA Y TALLER VISUAL KLING AI
  studio: {
    title: 'Galería Completa y Taller Visual (Kling AI)',
    intro:
      'Todas las láminas oficiales del Tomo I están integradas y navegables en pantalla completa. Abajo se conserva el prompt listo para generar en Kling AI (kling-image-v4_0) la lámina adicional del jinete de Casa Vargaz en cuanto dispongas de créditos.',
    prompts: [
      {
        title: 'Lámina Extra Namtar — Jinete de Casa Vargaz montando una Sierpe de Cierzo',
        prompt:
          'Breathtaking AAA fantasy key art, sunlit twilight above misty emerald mountain valleys and gothic cathedral spires. An ash-grey-skinned royal warrior wearing light flexible dark leather garments, minimal modular shoulder guards and a sleek serpent-crested helm rides atop a majestic 6-meter wingless serpentine silver-scaled storm drake gliding silently through mist ribbons with a sweeping white sensory filament mane. Epic heroic composition, luminous living atmosphere, Monster Hunter meets Castlevania grandeur, no text, no watermark. --ar 16:9'
      }
    ]
  }
};
