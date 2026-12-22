/* ==========================================================================
   TOMO II — EL REINO DE AURUM CRUOR (OESTE MEDIO DE NERGAL)
   Estado: BORRADOR ILUSTRADO INTEGRADO (LISTO PARA PULIDO ITERATIVO)
   ========================================================================== */

window.CODEX_VOLUMES = window.CODEX_VOLUMES || {};

window.CODEX_VOLUMES['aurum'] = {
  id: 'aurum',
  order: 2,
  numeral: 'Tomo II',
  shortTitle: 'Aurum Cruor',
  title: 'El Reino de Aurum Cruor',
  regionTag: 'Oeste Medio · 4 Dinastías de Oasis',
  status: 'Edición Ilustrada · En Revisión',
  accentLabel: 'Oro Vivo · Cataratas Celestes · Mar de Sombra',
  heroImage: './images/aurum_oasis_cataratas_1797916626826.jpg',
  heroAlt: 'Valle de las Esclusas Áureas en Aurum Cruor con cataratas cayendo desde las islas flotantes de Celestis',
  heroCaption:
    'Lámina II.0 — El Valle de las Esclusas Áureas: terrazas monumentales de arenisca blanca, oro y lapislázuli irrigadas al norte por las colosales cataratas de deshielo que se precipitan desde las islas flotantes de Celestis.',
  summary:
    'Desierto monumental de inspiración egipcia y potencia mercantil atrapada entre las incursiones nocturnas de Namtar al sur y la sombra perpetua de las islas flotantes de Celestis al norte. Tierra de Humanos Eclipsados con tatuajes de oro vivo, Avatares Noctis faraónicos, joyas de ámbar y bestias acorazadas de duna y penumbra.',
  kpis: [
    { label: 'Monarquía', value: '4 Dinastías', note: 'Bajo el Trono del Crisol' },
    { label: 'Estirpe', value: 'Eclipsados', note: 'Oro Vivo y Avatar Noctis (3+)' },
    { label: 'Nomtilus Locales', value: '3 Endémicos', note: 'Más frontera del Sabueso de Fuego' },
    { label: 'Botánica Clave', value: '6 Especies', note: 'Ámbar, Loto de Sombra y Oasis' }
  ],
  prologue: {
    epigraph: {
      quote:
        '«Compren sus hermosas joyas traídas desde Aurum Cruor —collares y oro adornados con piedras de ámbar que guardan el sol del oeste.»',
      source: 'Pregón de mercaderes en el camino al coliseo de Kaelum (El alce de trueno)'
    },
    paragraphs: [
      'A primera vista, Aurum Cruor parece una imposibilidad geográfica: un mar de dunas incandescentes donde apenas cae lluvia porque las cordilleras septentrionales de Namtar interceptan las nubes del océano. Y sin embargo, sus valles interiores rebosan palmerales, canales de agua turquesa y templos de arenisca blanca que comercian oro y ámbar hasta los confines nevados de Exitium Phylax.',
      'El secreto pende sobre su horizonte septentrional. Desde las islas y cumbres suspendidas del Imperio Celestis se desploman cortinas colosales de agua de deshielo que riegan el desierto y arrastran polvo de oro aluvial hasta las esclusas reales. Esa misma mole celeste proyecta en la frontera norte una franja de crepúsculo eterno: El Mar de Sombra, hogar de flora nocturna sin la cual ningún noble podría inscribir oro vivo en su piel.'
    ],
    marginalia: {
      title: 'Contraste con el Tomo I · Humanos frente a Namtarianos',
      body:
        'A diferencia de los Namtarianos —que transforman su cuerpo y carecen de Noctis—, los eclipsados de Aurum Cruor conservan talla humana (1.68–1.84 m), manipulan la densidad del oro incrustado en su epidermis y, a partir de Grado 3 (Meridies), despliegan Avatares Noctis bajo Plasmatoris y Hevelis para resistir las emboscadas nocturnas del sur.',
      crossLink: { tome: 'namtar', chapter: 'pueblo', label: 'Comparar con los Namtarianos (Tomo I) →' }
    }
  },

  // CAPÍTULO I: GEOGRAFÍA, ARQUITECTURA E HIDROLOGÍA
  architecture: {
    epigraph: {
      quote:
        '«El cielo nos arroja su nieve derretida y su sombra fría; nosotros devolvemos canales de lapislázuli, espejos de ámbar y oro tan pesado como una montaña.»',
      source: 'Inscripción en la Primera Esclusa de Sahu-Khem'
    },
    plate: {
      id: 'aur-II-1',
      src: './images/aurum_dinastias_fauna_1797916631852.jpg',
      code: 'Lámina II.1',
      title: 'Ingeniería Fluvial, Comercio de Ámbar y Vida Cotidiana de Oasis',
      caption:
        'Terraza fluvial de un templo-mercado en Aurum Cruor: un orfebre con tatuajes de oro vivo criba pepitas junto a su Escarabajo Orfebre, caravanas de Camellos de Alabastro cargan ámbar y un Gavial de Oasis vigila las esclusas.'
    },
    pillars: [
      {
        kicker: 'Ingeniería Hidráulica',
        title: 'Esclusas Escalonadas y Obeliscos-Medidor',
        body:
          'Ciudades-oasis vivas de inspiración egipcia monumental. Represas de arenisca blanca y granito rosa amortiguan el golpe del deshielo caído desde Celestis, mientras obeliscos graduados miden el caudal diario y las venas de polvo aurífero.'
      },
      {
        kicker: 'Defensa Lumínica',
        title: 'Torres-Heliostato de Ámbar y Oro',
        body:
          'Para contrarrestar la ventaja nocturna de los incursores de Namtar, pilonos y murallas sostienen espejos de oro bruñido y lentes talladas en ámbar de palmera que redirigen el último sol crepuscular hacia calzadas, fosos y garitas.'
      },
      {
        kicker: 'Bioma Dual',
        title: 'Dunas de Zohariel vs. El Mar de Sombra',
        body:
          'Mientras el centro y sur arden bajo el sol directo de Zohariel, la franja septentrional permanece sumida en penumbra fría perpetua bajo la masa flotante de Oculus Dei: un desierto gris y neblinoso con flora y fauna ciegas únicas.'
      }
    ],
    seasonsTitle: 'Ciclo Hidrológico y Estaciones del Desierto',
    seasonsSub: 'Observa cómo cada Estrella Prima altera las cataratas de Celestis, el Mar de Sombra y los frentes de guerra.',
    seasons: [
      {
        id: 'zohariel',
        label: 'Zohariel · Sol Cenital',
        color: '#dfa844',
        sky: 'Radiación máxima sobre las dunas; los espejos urbanos resplandecen y la arena del sur quema el cuero.',
        fauna: 'Los Áspides de Ámbar alcanzan su pico térmico; las Palmeras de Ámbar cristalizan resina a mayor velocidad.',
        culture: 'Temporada de mayor deshielo en Celestis (crecidas auríferas en las esclusas) y ventaja defensiva de Dinastía Ra-Sefir.'
      },
      {
        id: 'chazaquiel',
        label: 'Chazaquiel · Crecida Densa',
        color: '#b88635',
        sky: 'Aire pesado y calmo sobre los valles; las cascadas caen con fuerza brutal arrastrando grava rica en oro.',
        fauna: 'Los Varanos Reales defienden los uadis con osteodermos áureos; los Alacranes de Umbría multiplican sus pulsos sísmicos.',
        culture: 'Época predilecta para tatuar oro vivo, forjar en frío y despachar las grandes caravanas de Camellos hacia Kaelum.'
      },
      {
        id: 'kavadiel',
        label: 'Kavadiel · Noches Largas',
        color: '#3f7bb8',
        sky: 'Mareas fluviales alteradas y noches muy claras bajo Plasmatoris y Hevelis; el Mar de Sombra se enfría aún más.',
        fauna: 'El Loto de Sombra abre sus flores negro-índigo; los Gaviales de Oasis permanecen hiperactivos en los fosos.',
        culture: 'Alerta máxima en el Frente Sur: los Eclipsados de Grado 3+ montan guardia con sus Avatares Noctis contra Namtar.'
      },
      {
        id: 'naphariel',
        label: 'Naphariel · Viento de Bruma',
        color: '#6b9c86',
        sky: 'Corrientes frescas rozan las dunas occidentales arrastrando neblina del Mar de Sombra hacia los palmerales.',
        fauna: 'Los Escarabajos Orfebres mudan sus élitros irisados; los Ibis de Espejo anidan en los arcos de acueducto.',
        culture: 'Cosecha de Lino de Sol, cebada dorada y recolección sagrada de tinta de Loto de Sombra por Dinastía Seth-Umbra.'
      }
    ]
  },

  // CAPÍTULO II: LA LEY DEL DON ÚNICO EN AURUM CRUOR
  dons: {
    epigraph: {
      quote:
        '«El oro común dobla su filo al primer golpe de un acero pesado. El oro de un hijo de Chazaquiel pesa como una pluma al desenvainarse y golpea como un obelisco al caer.»',
      source: 'Manual de Armas del Trono del Crisol'
    },
    intro:
      'Cada Humano Eclipsado de Aurum Cruor domina un único Don vinculado a su Estrella Prima (salvo rarísimos casos de codominancia genética). Predomina Chazaquiel (Densidad y Masa), secundado en las arenas meridionales por Zohariel (Termia y Refracción).',
    branches: [
      {
        key: 'oro-vivo',
        title: 'Densidad Áurea Corporal',
        star: 'Chazaquiel · Fuerza Nuclear Fuerte',
        motto: 'Tatuajes de Oro Vivo — El metal responde a la sangre',
        combat: [
          {
            name: 'Tatuaje de Oro Vivo (Dinastía Khem-Aur)',
            desc: 'El oro incrustado con tinta de Loto de Sombra pesa gramos en reposo, pero al canalizar Astra Vitalis se densifica hasta superar al acero o emerge en brazales, escudos laminares, látigos y khopesh articulados.'
          },
          {
            name: 'Malla Tensada',
            desc: 'Endurecimiento reflejo de las mallas metálicas áureas tejidas sobre el lino blanco en el instante exacto de un tajo o zarpazo.'
          }
        ],
        craft: [
          'Orfebrería de Tacto (en frío): moldea filigrana y engasta piedras de ámbar con los dedos sin fragua.',
          'Contraste y Acuñación Real: verifica pureza y peso de lingotes y monedas de platinum y oro al instante.'
        ]
      },
      {
        key: 'cinetica',
        title: 'Densidad Cinética',
        star: 'Chazaquiel · Dinastía Nebet-Ámbar',
        motto: 'Pluma en el aire, basalto en el impacto',
        combat: [
          {
            name: 'Lastre en Vuelo',
            desc: 'Arroja jabalinas, flechas o discos (chakrams) con hilos de oro casi sin peso para lograr alcance extremo y multiplica su masa diez o veinte veces un palmo antes de golpear.'
          },
          {
            name: 'Escudo de Inercia',
            desc: 'Aligera un escudo metálico para interceptar golpes rápidos y lo densifica al contacto para detener cargas pesadas.'
          }
        ],
        craft: [
          'Ingeniería de Esclusas: densifica compuertas y bloques de arenisca contra las avenidas de deshielo de Celestis.',
          'Transporte de Caravana: aligera temporalmente fardos de ámbar y piedra en los pasos escarpados.'
        ]
      },
      {
        key: 'sismica',
        title: 'Densidad Sísmica',
        star: 'Chazaquiel · Dinastía Seth-Umbra',
        motto: 'Paso de Plomo — El suelo obedece en la penumbra',
        combat: [
          {
            name: 'Paso de Plomo (Mar de Sombra)',
            desc: 'Multiplica súbitamente el peso del pie o del escudo clavado en la arena, generando un pulso que licúa las dunas en arenas movedizas o desentierra emboscadores.'
          },
          {
            name: 'Ancla de Quitina',
            desc: 'Asienta la postura del guerrero para resistir embestidas de bestias grandes o ráfagas de viento de Sierpes.'
          }
        ],
        craft: [
          'Sondeo de Aluvión: detecta vetas de grava aurífera y bolsas subterráneas de agua por eco sísmico.',
          'Cimentación de Pilonos: compacta arena profunda antes de levantar templos y murallas.'
        ]
      },
      {
        key: 'termia',
        title: 'Termia y Refracción',
        star: 'Zohariel · Dinastía Ra-Sefir',
        motto: 'Llama del Mediodía contra la Noche del Sur',
        combat: [
          {
            name: 'Filo Helíaco',
            desc: 'Calienta hojas de bronce-oro al rojo vivo en combate cerrado, cauterizando o fundiendo protecciones ligeras.'
          },
          {
            name: 'Destello de Ámbar',
            desc: 'Refracta luz solar almacenada en gemas de ámbar tallado para cegar patrullas nocturnas de Namtar en los crepúsculos.'
          }
        ],
        craft: [
          'Vidriería y Lentes Solares: funde arena limpia en espejos urbanos, lentes de heliostato y frascos sin gastar madera escasa.',
          'Curtido Térmico: sella cueros escamosos de Áspid de Ámbar y Varano Real para cotas ignífugas.'
        ]
      }
    ]
  },

  // CAPÍTULO III: HUMANOS ECLIPSADOS, ORO VIVO Y AVATAR NOCTIS
  people: {
    epigraph: {
      quote:
        '«Cortar un tatuaje de oro vivo en el brazo de un noble no solo lo desangra: quiebra el circuito de su don hasta que el templo vuelva a unir la línea con loto negro.»',
      source: 'Informe de Inteligencia de Casa Kormac sobre el Frente Norte'
    },
    title: 'Humanos Eclipsados: Tatuajes de Oro Vivo y el Avatar Noctis',
    intro:
      'Humanos de piel oscura adaptada al sol implacable de Zohariel y estatura ágil (1.68–1.84 m). A diferencia de los colosos namtarianos, compensan su menor masa corporal con disciplina en formación, circuitos epidérmicos de oro densificable y, a partir de Grado 3 (Meridies), la manifestación de imponentes Avatares Noctis bajo las Lunas Primas.',
    plate: {
      id: 'aur-II-2',
      src: './images/aurum_eclipsados_oro_1797916630370.jpg',
      code: 'Lámina II.2',
      title: 'Estudio de Eclipsados de Aurum Cruor y Avatar Noctis Faraónico',
      caption:
        'Izquierda: Campeón Khem-Aur desplegando tatuajes de oro vivo en peto laminar y khopesh (yelmo de Varano). Centro: Arquero Ra-Sefir con malla áurea y ámbar (tocado de cobra). Derecha: Noble de Grado 3+ manifestando su Avatar Noctis de esfinge-halcón.'
    },
    rules: [
      {
        title: 'Alquimia del Oro Vivo (Oro + Loto de Sombra)',
        body: 'El cuerpo humano rechaza el metal puro bajo la piel. Los maestros tatuadores mezclan polvo de oro aluvial de las cataratas con pigmento alcaloide negro del Loto de Sombra para crear circuitos biocompatibles que obedecen al Astra Vitalis.'
      },
      {
        title: 'Indumentaria Abierta de Lino de Sol',
        body: 'Faldellines plisados y túnicas abiertas en hombros, antebrazos y espalda dejan paso libre al oro vivo al emerger, combinados con mallas metálicas áureas, cuero de reptil desértico y yelmos totémicos de Dinastía.'
      },
      {
        title: 'Despertar del Avatar Noctis (Grado 3 Meridies+)',
        body: 'Bajo Plasmatoris y Hevelis —justo cuando Namtar ataca con más fuerza—, los Eclipsados de Rango 3 o superior exteriorizan su Noctis: esfinges acorazadas, guardianes de cabeza de halcón o chacal y balanzas de juicio.'
      },
      {
        title: 'Vulnerabilidad de Circuito y Rango',
        body: 'Un corte profundo que interrumpa un cartucho de tatuaje reduce la eficacia del oro en esa extremidad. Además, de noche los Eclipsados dependen de su reserva diurna y del consumo de su Noctis.'
      }
    ],
    simulatorType: 'aurum-gold-noctis',
    ranks: [
      {
        grade: 1,
        name: 'Grado 1 · Latentis',
        mult: '2× densidad',
        khopeshKg: '2.8 kg',
        noctis: 'Inactivo (solo chispas o sueños geométricos leves).',
        tattoo: 'Trazos finos en muñecas; sirve para oficios de orfebrería en frío y malla tensada básica.',
        noctisVisible: false
      },
      {
        grade: 2,
        name: 'Grado 2 · Luminaris',
        mult: '6× densidad',
        khopeshKg: '8.4 kg',
        noctis: 'Vestigios borrosos de luz dorada en noches despejadas; aún no materializable.',
        tattoo: 'Cartuchos completos en antebrazos y hombros; permite desplegar brazales laminares y lastre en vuelo.',
        noctisVisible: false
      },
      {
        grade: 3,
        name: 'Grado 3 · Meridies',
        mult: '14× densidad',
        khopeshKg: '19.6 kg',
        noctis: '¡Noctis Desbloqueado! Materializa una Esfinge o Guardián Halcón dorado independiente en combate.',
        tattoo: 'Red completa en torso y clavículas; el oro vivo emerge en khopesh y petos que detienen zarpazos pesados.',
        noctisVisible: true
      },
      {
        grade: 4,
        name: 'Grado 4 · Occasus',
        mult: '22× densidad',
        khopeshKg: '30.8 kg',
        noctis: 'Noctis fortalecido por absorción lunar directa; capaz de sostener duelos contra Namtarianos veteranos.',
        tattoo: 'Jeroglíficos áureos integrales; cambia de forma fluida entre látigo, escudo y lanza hiperdensa.',
        noctisVisible: true
      },
      {
        grade: 5,
        name: 'Grado 5 · Vesperis',
        mult: '35× densidad',
        khopeshKg: '49.0 kg',
        noctis: 'Dominio absoluto del Avatar Noctis a voluntad; sincroniza su peso con golpes a distancia.',
        tattoo: 'Armadura completa de oro vivo sin perder agilidad humana hasta el milisegundo del choque.',
        noctisVisible: true
      },
      {
        grade: 6,
        name: 'Grado 6 · Erebus (Faraón)',
        mult: '60× densidad',
        khopeshKg: '84.0 kg',
        noctis: 'Rango Monarca: Esfinge Colosal capaz de defender toda una esclusa real y trascender en Umbra Noctis.',
        tattoo: 'Corona y cartuchos faraónicos que pueden hundir una muralla de asedio en un único impacto.',
        noctisVisible: true
      }
    ]
  },

  // CAPÍTULO IV: MAPA DE LAS 4 DINASTÍAS DE OASIS
  politics: {
    epigraph: {
      quote:
        '«Cuatro dinastías sostienen el Trono del Crisol: el Varano guarda el agua, el Escarabajo multiplica el oro, el Alacrán vigila la sombra y el Áspid quema la frontera del sur.»',
      source: 'Estela de la Concordia, Templo de Sahu-Khem'
    },
    title: 'Las Cuatro Dinastías de Oasis y su Heráldica',
    intro:
      'Aurum Cruor funciona como una monarquía faraónica confederada en cuatro grandes Dinastías de Oasis. Cada una domina un bioma vital —cataratas, palmerales, penumbra y frontera roja— y adopta la criatura emblemática de su tierra en escudos, yelmos y economía.',
    mapType: 'aurum-4-dynasties',
    kingdoms: {
      seth: {
        num: 'Dinastía I · Norte',
        title: 'El Mar de Sombra (Frontera Celeste)',
        houseId: 'seth',
        houseName: 'Dinastía Seth-Umbra',
        emblem: 'Alacrán de Umbría',
        don: 'Densidad Sísmica (Paso de Plomo)',
        biome: 'Dunas grises en penumbra perpetua bajo las islas flotantes de Celestis, cañones brumosos y lagunas frías.',
        strategic:
          'Vigila la frontera con el Imperio Celestis y monopoliza la cosecha del Loto de Sombra, indispensable para tatuar oro vivo en las cuatro dinastías.'
      },
      khem: {
        num: 'Dinastía II · Centro',
        title: 'Valle de las Cataratas (Sahu-Khem)',
        houseId: 'khem',
        houseName: 'Dinastía Khem-Aur',
        emblem: 'Varano Real',
        don: 'Densidad de Tatuaje Vivo',
        biome: 'Grandes represas turquesas, terrazas de arenisca blanca y uadis auríferos alimentados por el deshielo celeste.',
        strategic:
          'Sede del Faraón del Crisol y del tesoro imperial. Regula el reparto del agua de deshielo y lidera los ejércitos reales.'
      },
      nebet: {
        num: 'Dinastía III · Oeste',
        title: 'Palmerales de Ámbar y Puertos',
        houseId: 'nebet',
        houseName: 'Dinastía Nebet-Ámbar',
        emblem: 'Escarabajo Orfebre',
        don: 'Densidad Cinética y Orfebrería',
        biome: 'Bosques extensos de Palmeras de Ámbar, canales de regadío y puertos occidentales de comercio.',
        strategic:
          'Corazón financiero y diplomático: controla las exportaciones de joyería de oro y ámbar hacia Kaelum, Queer y Archeronia.'
      },
      ra: {
        num: 'Dinastía IV · Sur',
        title: 'Dunas Rojas y Costa Meridional',
        houseId: 'ra',
        houseName: 'Dinastía Ra-Sefir',
        emblem: 'Áspid de Ámbar',
        don: 'Termia y Refracción Solar',
        biome: 'Dunas ocres ardientes, acantilados costeros y pasos fronterizos frente al Imperio de Namtar.',
        strategic:
          'Escudo ardiente del reino: sostiene los combates costeros y desérticos contra Casa Vargaz y el Clan Brasa namtariano.'
      }
    },
    houses: [
      {
        id: 'khem',
        name: 'Dinastía Khem-Aur',
        tag: 'Varano · Trono Real',
        kingdom: 'Valle Central de las Cataratas (Sahu-Khem)',
        don: 'Densidad de Tatuaje Vivo (Chazaquiel)',
        animal: 'El Varano Real',
        role: 'La Casa Faraónica regente y custodia de las grandes esclusas que doman las cataratas de Celestis. Jueces del peso de la ley y señores del tesoro real.',
        armor: 'Lino de Sol blanco e índigo, yelmos dorados con cresta de Varano Real, petos de osteodermos áureos y los tatuajes de oro vivo más densos del reino.',
        politics: 'Arbitra el caudal fluvial entre las demás dinastías y coordina la defensa del reino ante Celestis y Namtar.',
        crest: '<path d="M8 32 Q16 14 26 16 L38 12 L34 22 Q26 24 22 34 Z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M16 20 L20 14 M22 18 L26 12" stroke="currentColor" stroke-width="1.5"/>'
      },
      {
        id: 'nebet',
        name: 'Dinastía Nebet-Ámbar',
        tag: 'Escarabajo · Comercio',
        kingdom: 'Palmerales de Ámbar y Puertos Occidentales',
        don: 'Densidad Cinética y Orfebrería (Chazaquiel)',
        animal: 'El Escarabajo Orfebre',
        role: 'Banqueros, joyeros y diplomáticos del Oeste Medio. Dueños de los bosques de Palmera de Ámbar y las grandes caravanas de Camellos de Alabastro que llegan hasta Kaelum.',
        armor: 'Pectorales curvos irisados inspirados en élitros de escarabajo, mallas de oro ligero y discos arrojadizos (chakrams) de Lastre en Vuelo.',
        politics: 'Sostiene los tratados comerciales con Exitium Phylax (Kaelum) y el Archipiélago de Queer; cría Escarabajos Orfebres en estanques sagrados.',
        crest: '<ellipse cx="24" cy="25" rx="11" ry="13" stroke="currentColor" stroke-width="2" fill="none"/><path d="M24 12 V38 M13 21 H35 M17 11 L13 7 M31 11 L35 7" stroke="currentColor" stroke-width="1.6"/>'
      },
      {
        id: 'seth',
        name: 'Dinastía Seth-Umbra',
        tag: 'Alacrán · Mar de Sombra',
        kingdom: 'Frontera Norte · El Mar de Sombra',
        don: 'Densidad Sísmica / Paso de Plomo (Chazaquiel)',
        animal: 'El Alacrán de Umbría',
        role: 'Custodios silenciosos de la penumbra eterna proyectada por las islas de Celestis. Impiden descensos no autorizados y monopolizan el Loto de Sombra.',
        armor: 'Cascos cerrados con cimera articulada de cola de escorpión, rodelas de quitina marfil-obsidiana y patines anchos de arena para marchar en sigilo.',
        politics: 'Pese a su austeridad, ninguna dinastía osa enfrentarlos: sin su cosecha de Loto de Sombra es imposible tatuar o reparar circuitos de oro vivo.',
        crest: '<path d="M12 28 C10 18, 16 14, 18 18 M36 28 C38 18, 32 14, 30 18" stroke="currentColor" stroke-width="2" fill="none"/><path d="M24 38 V18 Q24 9 32 11" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="24" cy="26" r="4" stroke="currentColor" stroke-width="1.5" fill="none"/>'
      },
      {
        id: 'ra',
        name: 'Dinastía Ra-Sefir',
        tag: 'Áspid · Frente Sur',
        kingdom: 'Dunas Rojas y Costa frente a Namtar',
        don: 'Termia y Refracción Solar (Zohariel)',
        animal: 'El Áspid de Ámbar',
        role: 'La espada ardiente del sur. Sostiene la guerra fronteriza constante contra los jinetes namtarianos de Casa Vargaz y las jaurías ígneas del Clan Brasa.',
        armor: 'Tocados y yelmos en capucha de cobra desplegada, cotas ignífugas de cuero de Áspid de Ámbar y lanzas engastadas con lentes de ámbar solar.',
        politics: 'Reclama mayores cuotas de agua y refuerzos de Rango 3+ para vigilar las costas durante las noches de luna llena.',
        crest: '<path d="M24 38 C16 32, 14 22, 18 14 Q24 8 30 14 C34 22, 32 32, 24 38 Z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M24 14 V32 M20 20 H28" stroke="currentColor" stroke-width="1.5"/>'
      }
    ],
    vassalsNote:
      'Gremios y pueblos aliados: las tribus nómadas Bedu-Silar (guías de duna profunda y rastreadores de Cepas de Aljibe) y los Buzos de Salto (recolectores de aluvión aurífero en las pozas al pie de las cataratas de Celestis).'
  },

  // CAPÍTULO V: ORIGEN EVOLUTIVO DE LOS NOMTILUS DEL DESIERTO
  phylogeny: {
    epigraph: {
      quote:
        '«No todos los hijos de Libitina eligieron la lluvia. Un puñado remontó la costa seca y aprendió a beber fuego del sol, metal de los ríos y silencio de la sombra celeste.»',
      source: 'Crónica Natural de los Uadis, Escriba Meren-Nebet'
    },
    title: 'Origen Evolutivo: La Rama Occidental desde Libitina',
    intro:
      'Cinco a seis Nomtilus Primordiales (linajes Terrestre y Subterráneo) migraron hacia el norte tras el Cisma de Libitina bordeando las costas áridas. La sequía, los sedimentos de oro aluvial y la penumbra norteña fijaron tres subespecies endémicas de un solo Don, más el corredor fronterizo compartido con Namtar.',
    branches: [
      {
        kicker: 'Rama Terrestre de Uadi (Chazaquiel)',
        title: 'Metabolismo Aurífero → Varano Real',
        desc: 'Al ingerir grava rica en oro de las cataratas, retuvo únicamente Endurecimiento Metálico Áureo.',
        children: ['El Varano Real (Nomtilus auratus · 4.5–5.5 m) — Osteodermos de oro densificado.']
      },
      {
        kicker: 'Rama Terrestre de Duna (Zohariel)',
        title: 'Almacenamiento Solar → Áspid de Ámbar',
        desc: 'Adaptada a dunas abiertas sin refugio; sacrificó la coraza pesada por escamas colectoras de calor.',
        children: ['El Áspid de Ámbar (Nomtilus ignis · 3.5–4.5 m) — Combustión Térmica que vitrifica arena.']
      },
      {
        kicker: 'Rama Subterránea Norte (Mar de Sombra)',
        title: 'Vida sin Sol → Alacrán de Umbría',
        desc: 'Aislada en la sombra perpetua de las islas de Celestis; perdió pigmento y vista, perfeccionando la densidad sísmica.',
        children: ['El Alacrán de Umbría (Nomtilus umbrae · 2.5–3.2 m) — Pulsos de Densidad Sísmica.']
      }
    ]
  },

  // CAPÍTULO VI: BESTIARIO DUAL DE AURUM CRUOR
  bestiary: {
    epigraph: {
      quote:
        '«En el sur te quema la arena hecha vidrio; en el norte la arena te traga entera sin ruido. Aprende a leer el color del cielo antes de bajar del camello.»',
      source: 'Regla Primera de los Guías Bedu-Silar'
    },
    title: 'Bestiario Ilustrado de Aurum Cruor',
    intro:
      'Alterna entre la Crónica Naturalista y la Ficha de Mesa (Rol) para consultar peligrosidad, debilidades tácticas, botín artesanal y semillas de aventura.',
    specialWidget: 'aurum-ballast',
    creatures: [
      {
        id: 'varano-real',
        cat: 'nomtilus',
        name: 'El Varano Real',
        latin: 'Nomtilus auratus',
        don: 'Endurecimiento Metálico Áureo',
        scale: '4.5–5.5 m · Depredador Ápice',
        danger: 'Rango 3+ (Meridies)',
        img: './images/aurum_varano_aspid_1797916631676.jpg',
        plateCode: 'Lámina II.3',
        body: 'La gran Bestia de Arena de los uadis rocosos y emblema faraónico de Dinastía Khem-Aur. Traga grava aurífera arrastrada por las cataratas de Celestis; su Saco Astral funde y precipita el metal en osteodermos de queratina y oro hiperdenso que desvían flechas, lanzas y ácidos débiles.',
        diet: 'Camellos de Alabastro, Gaviales jóvenes, Escarabajos Orfebres salvajes y antílopes de cañón.',
        rpg: {
          rank: 'Rango 3 (Meridies) o escuadra coordinada con redes de lastre.',
          habitat: 'Uadis rocosos, riberas auríferas y pasos de agua del Valle Central.',
          ability: 'Piel de Lingote: resistencia extrema a daño cortante/perforante en el dorso; coletazo demoledor.',
          weakness: 'Atraerlo a dunas blandas profundas donde su propia densidad lo hunde, exponiendo su vientre blando.',
          loot: 'Osteodermos de oro natural (corazas ceremoniales de Khem-Aur) y cuero refractario.',
          hook: 'Un Varano Real colosal bloquea una compuerta vital en plena crecida de Chazaquiel y amenaza con inundar Sahu-Khem.'
        }
      },
      {
        id: 'aspid-ambar',
        cat: 'nomtilus',
        name: 'El Áspid de Ámbar',
        latin: 'Nomtilus ignis',
        don: 'Combustión Térmica',
        scale: '3.5–4.5 m · Serpiente de Duna',
        danger: 'Rango 2–3 · Letal al mediodía',
        img: './images/aurum_varano_aspid_1797916631676.jpg',
        plateCode: 'Lámina II.3',
        body: 'Cobra gigante de las dunas abiertas y emblema de la marcial Dinastía Ra-Sefir. Sus escamas traslúcidas ambarinas absorben la radiación de Zohariel; al desplegar su capucha incandescente vitrifica la arena en tubos de cristal fundido y escupe veneno pirofórico.',
        diet: 'Gacelas del desierto, aves nidificantes, roedores de duna y monturas rezagadas.',
        rpg: {
          rank: 'Rango 2 (Luminaris) al alba · Rango 3 (Meridies) bajo sol cenital.',
          habitat: 'Dunas rojas meridionales y rutas costeras frente a Namtar.',
          ability: 'Vitrificación y Veneno Pirofórico: convierte el terreno en vidrio ardiente y carboniza tejido al impacto.',
          weakness: 'Al amanecer su reserva térmica está casi agotada; pértigas de madera húmeda neutralizan su agarre.',
          loot: 'Piel curtida ignífuga (cotas contra el Clan Brasa) y glándulas para proyectiles incendiarios.',
          hook: 'Espías namtarianos intentan robar glándulas frescas de Áspid para sabotear los arsenales costeros de Ra-Sefir.'
        }
      },
      {
        id: 'alacran-umbria',
        cat: 'nomtilus',
        name: 'El Alacrán de Umbría',
        latin: 'Nomtilus umbrae',
        don: 'Densidad Sísmica',
        scale: '2.5–3.2 m · Mar de Sombra',
        danger: 'Rango 3 (en penumbra)',
        img: './images/aurum_alacran_umbria_1797916649437.jpg',
        plateCode: 'Lámina II.4',
        body: 'Endémico de la penumbra perpetua proyectada por Celestis y emblema de Dinastía Seth-Umbra. Ciego y despigmentado (quitina marfil y obsidiana mate), canaliza Chazaquiel para multiplicar su peso de golpe al golpear la arena, desatando ondas sísmicas que licúan el suelo en arenas movedizas.',
        diet: 'Fauna ciega del Mar de Sombra, anfibios de laguna fría, camellos extraviados y contrabandistas.',
        rpg: {
          rank: 'Rango 3 (Meridies) en su hábitat de penumbra brumosa.',
          habitat: 'Cañones fríos y dunas grises del Mar de Sombra (frontera norte).',
          ability: 'Embudo Sísmico: inmoviliza objetivos en un radio de 6 m hundiéndolos en arena licuada.',
          weakness: 'Caza solo por vibración rítmica; marchar en silencio irregular sobre patines de palma y usar redes lastradas lo anula.',
          loot: 'Quitina densificable (escudos y cascos articulados de Seth-Umbra).',
          hook: 'Una expedición recolectora de Loto de Sombra ha quedado atrapada sobre un islote de roca rodeada por tres Alacranes.'
        }
      },
      {
        id: 'escarabajo-camello',
        cat: 'menor',
        name: 'Escarabajo Orfebre, Camello de Alabastro y Gavial',
        latin: 'Fauna de Oasis y Caravana (No-Nomtilus)',
        don: 'Sin don astral (afinidad mineral)',
        scale: '0.6 m · 2.3 m · 3.5 m',
        danger: 'Baja–Media (pilares del reino)',
        img: './images/aurum_dinastias_fauna_1797916631852.jpg',
        plateCode: 'Lámina II.1',
        body: 'El Escarabajo Orfebre (emblema de Nebet-Ámbar) ingiere limo fluvial de las cataratas y separa pepitas limpias de oro sin destruir los ríos. El Camello de Alabastro (tercer párpado cristalino, 12 días sin beber) sostiene el comercio hasta Kaelum. El Gavial de Oasis patrulla los fosos reales contra infiltrados a nado, alertado por el Ibis de Espejo.',
        diet: 'Escarabajo: limo y resina fermentada. Camello: Cepa de Aljibe y dátiles. Gavial: peces caídos de Celestis.',
        crossLink: { tome: 'namtar', chapter: 'bestiario', label: 'Ver frontera sur: Sabueso de Fuego (Tomo I) →' },
        rpg: {
          rank: 'Gavial de Oasis: Rango 1 en agua cerrada; Escarabajo y Camello: recursos de valor incalculable.',
          habitat: 'Canales de esclusa, templos-banco y rutas de caravana.',
          ability: 'Escarabajo: rastrea oro oculto o tatuajes falsos. Ibis de Espejo: alarma acústica ante infiltrados.',
          weakness: 'El robo de un Escarabajo sagrado o la intoxicación de una esclusa desata represalias inmediatas de las cuatro dinastías.',
          loot: 'Élitros de muda natural (joyería real), monturas de desierto y vigilancia fluvial.',
          hook: 'Un mercader de Kaelum ofrece una fortuna por una pareja viva de Escarabajos Orfebres, pero sacarlos del reino se paga con la vida.'
        }
      }
    ]
  },

  // CAPÍTULO VII: FLORA Y CADENA TRÓFICA
  flora: {
    epigraph: {
      quote:
        '«La palmera nos da el ámbar que compra el mundo; el loto de la sombra nos da la tinta negra que permite a nuestra sangre llevar el oro sin morir.»',
      source: 'Tratado de Botánica Real de Nebet-Ámbar'
    },
    title: 'Flora de Oasis, Dunas y el Mar de Sombra',
    plate: {
      id: 'aur-II-5',
      src: './images/aurum_flora_ambar_1797916633460.jpg',
      code: 'Lámina II.5',
      title: 'Estudio Botánico Macro de Aurum Cruor',
      caption:
        'Corteza de Palmera de Ámbar exudando resina que cristaliza en gemas, Loto de Sombra negro-índigo sobre agua fría neblinosa, Cardo Espejo de hojas plateadas y bulbo abierto de Cepa de Aljibe.'
    },
    species: [
      { name: 'Palmera de Ámbar', tag: 'Árbol de Oasis · Canon', desc: 'Sus raíces filtran los silicatos del agua caída de Celestis; su corteza exuda resina dorada que cristaliza en las piedras de ámbar exportadas hasta Kaelum.' },
      { name: 'Loto de Sombra', tag: 'Mar de Sombra · Ritual', desc: 'Florece en penumbra eterna con pétalos negro-índigo. De sus semillas se destila el pigmento alcaloide indispensable para fijar los tatuajes de oro vivo.' },
      { name: 'Lino de Sol', tag: 'Textil de Oasis', desc: 'Fibra blanca fresca y altamente reflectante usada en túnicas abiertas que permiten desplegar el oro vivo y coser mallas metálicas áureas.' },
      { name: 'Cardo Espejo', tag: 'Mesetas Áridas', desc: 'Pencas cubiertas de cera silícea pulida como plata para rechazar la radiación solar; sus espinas condensan rocío bebible al alba.' },
      { name: 'Cepa de Aljibe', tag: 'Dunas Profundas', desc: 'Melón rastrero de raíz subterránea esférica que almacena 8–12 litros de agua dulce filtrada; sustento de Camellos de Alabastro y guías Bedu-Silar.' },
      { name: 'Cebada Dorada y Naranjo de Sangre', tag: 'Agricultura · Canon', desc: 'Cultivos intensivos de regadío: pan plano especiado, cerveza ligera de oasis y cítricos vitales para largas caravanas mercantiles.' }
    ],
    trophic: [
      { level: 'Productores (Base)', species: 'Palmera de Ámbar, Loto de Sombra, Lino de Sol, Cepa de Aljibe y Cebada Dorada', flow: 'Aprovechan el agua glaciar rica en minerales caída desde Celestis para generar dátiles, ámbar, agua y tinta ritual.' },
      { level: 'Consumidores Primarios', species: 'Escarabajo Orfebre, Camello de Alabastro, gacelas de uadi y peces arrastrados por cataratas', flow: 'Separan oro aluvial, sostienen las caravanas continentales y proveen proteína fluvial.' },
      { level: 'Depredadores Intermedios', species: 'Gavial de Oasis, Ibis de Espejo y Sabuesos de Fuego en la frontera sur', flow: 'Controlan canales, plagas de oasis y disputan los pasos áridos hacia Namtar.' },
      { level: 'Depredadores Ápice', species: 'Varano Real, Áspid de Ámbar, Alacrán de Umbría y las Cuatro Dinastías Eclipsadas', flow: 'Rigen uadis, dunas solares y el Mar de Sombra; sus osteodermos, pieles y quitina arman al reino.' }
    ]
  },

  // CAPÍTULO VIII: GALERÍA Y TALLER VISUAL KLING AI
  studio: {
    title: 'Galería Completa y Taller Visual (Kling AI)',
    intro:
      'Explora las 6 láminas originales del Tomo II en alta resolución y conserva listos estos prompts adicionales para Kling AI (kling-image-v4_0) cuando quieras expandir aún más el arte de Aurum Cruor.',
    prompts: [
      {
        title: 'Lámina Extra Aurum I — El Mar de Sombra al pie de las Cataratas de Celestis',
        prompt:
          'Breathtaking AAA fantasy environment concept art, atmospheric twilight desert canyon in perpetual cool shadow beneath colossal waterfalls plunging from floating mountain islands high in the clouds. Ancient Egyptian watchtowers carved from pale sandstone and dark basalt, glowing amber beacon braziers along narrow cliff paths, misty pools blooming with black-indigo shadow lotuses, patrols in scorpion-crested helms gliding on wide palm-wood sand-skis. Painterly hyper-detailed living world, no text, no watermark. --ar 16:9'
      },
      {
        title: 'Lámina Extra Aurum II — Choque en la Frontera Sur (Ra-Sefir vs. Clan Brasa)',
        prompt:
          'Epic AAA fantasy battle concept art at golden dusk where red desert dunes meet misty slate hills. Dark-skinned Egyptian-inspired desert warriors of Dynasty Ra-Sefir wearing cobra-crested helms and glowing golden mesh armor unleash blinding amber-lens solar flares and heavy gold khopesh arcs against ash-skinned lycanthropic Namtarian raiders and blazing flame-furred hounds advancing from storm clouds behind. Dramatic lighting contrast, Monster Hunter meets Warhammer artbook quality, no text. --ar 16:9'
      }
    ]
  }
};
