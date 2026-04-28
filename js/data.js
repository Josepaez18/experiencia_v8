/* ============================================
   DATA STORE - Colombia Experiencia Turística
   6 Ciudades: Barranquilla, Cartagena, Santa Marta, Medellín,
               Montería, San Antero
   ============================================ */

const DataStore = {
  // ── CIUDADES Y FESTIVIDADES ──
  cities: [
    {
      id: "barranquilla",
      name: "Barranquilla",
      slogan: "La Puerta de Oro de Colombia",
      description: "Barranquilla es una ciudad vibrante y llena de alegría ubicada a orillas del río Magdalena. Conocida mundialmente por su Carnaval, declarado Patrimonio de la Humanidad por la UNESCO, esta ciudad caribeña es el epicentro de la cultura costeña colombiana.",
      emoji: "",
      color: "#FF6B35",
      gradient: "linear-gradient(135deg, #FF6B35, #F7C948)",
      image: "https://media.istockphoto.com/id/1235753205/es/foto/calle-110-av-circunvalar-en-barranquilla-cerca-de-la-ventana-al-monumento-al-mundo.jpg?s=612x612&w=0&k=20&c=fQnhK1be4H0BS_6731skwWiELpz5O5PcQ2Lmb02UbsE=",
      landmarks: [
        { name: "Estadio Metropolitano Roberto Meléndez", emoji: "⚽", description: "Uno de los estadios más grandes de Colombia, sede de la Selección Colombia y del Atlético Junior.", image: "https://aotronivel.barranquilla.gov.co/wp-content/uploads/2024/07/E4054470-105C-417E-BF0A-A8159BA6E42E.jpeg" },
        { name: "Parque Cultural del Caribe", emoji: "🎨", description: "Centro cultural que celebra la historia y folclor del Caribe colombiano, con museo, biblioteca y espacios de danza.", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg0PNYRBfOyVcVwB-Tflc3mERVzkpIhA8D_rsQV6D5cDDKI2hDHL7-3nuet15rtszti-Jn12qmr_gAtUf81Vra-6TA6dIdLJADfY-o0ssOad-voifz7xsPhK07NtGYaLwnOQ8o7QhiOgdWn/s1600/DSC_4325-1.jpg" },
        { name: "Ventana al Mundo", emoji: "🌍", description: "Icónico monumento en la Calle 72 que simboliza la apertura de Barranquilla al mundo y es símbolo de la ciudad.", image: "https://i.pinimg.com/736x/33/cc/1f/33cc1f448d99b384d38f565b7d4c0867.jpg" },
        { name: "Gran Malecón del Río", emoji: "🌅", description: "Moderno paseo a orillas del río Magdalena en Barranquilla, ideal para caminar, disfrutar de la gastronomía local, actividades culturales y vistas panorámicas al atardecer.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Gran_Malecon_del_Rio_Barranquilla.jpg/1280px-Gran_Malecon_del_Rio_Barranquilla.jpg" },
        { name: "Catedral Metropolitana María Reina", emoji: "⛪", description: "Imponente templo católico en Barranquilla, reconocido por su arquitectura moderna y sus coloridos vitrales que representan escenas bíblicas, siendo un importante centro religioso y cultural de la ciudad.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Catedral_Metropolitana_Maria_Reina_Barranquilla.jpg/1280px-Catedral_Metropolitana_Maria_Reina_Barranquilla.jpg" },
        { name: "Ecoparque Ciénaga de Mallorquín", emoji: "🌿", description: "Espacio natural en Barranquilla ideal para el ecoturismo, donde puedes recorrer senderos, observar aves y disfrutar de la biodiversidad de la Ciénaga de Mallorquín en un entorno tranquilo y sostenible.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Cienaga_de_Mallorquin_Barranquilla.jpg/1280px-Cienaga_de_Mallorquin_Barranquilla.jpg" },
      ],
      festivals: [
        {
          name: "Carnaval de Barranquilla",
          emoji: "",
          date: "Febrero - Marzo",
          description: "El Carnaval de Barranquilla es la fiesta folclórica y cultural más importante de Colombia y el segundo carnaval más grande del mundo después del de Río de Janeiro. Declarado Obra Maestra del Patrimonio Oral e Intangible de la Humanidad por la UNESCO en 2003.",
          highlights: ["Batalla de Flores", "Gran Parada de Fantasía", "Festival de Orquestas", "Entierro de Joselito", "Desfile de la Calle 17"]
        },
        {
          name: "Festival de Orquestas",
          emoji: "🎺",
          date: "Durante el Carnaval (Febrero)",
          description: "Un evento musical extraordinario donde grandes orquestas de salsa, cumbia, vallenato y otros ritmos caribeños compiten en el estadio Romelio Martínez.",
          highlights: ["Competencia musical", "Salsa y cumbia en vivo", "Artistas nacionales e internacionales", "Noche de baile"]
        },
        {
          name: "Festival del Mango",
          emoji: "🥭",
          date: "Mayo",
          description: "Celebración gastronómica y cultural que rinde homenaje al mango, fruta emblemática de la región. Incluye degustaciones, concursos de recetas y shows musicales.",
          highlights: ["Degustación de variedades de mango", "Concurso gastronómico", "Shows culturales", "Mercado artesanal"]
        }
      ]
    },
    {
      id: "cartagena",
      name: "Cartagena de Indias",
      slogan: "La Joya del Caribe Colombiano",
      description: "Cartagena de Indias es una ciudad mágica donde la historia colonial se mezcla con la modernidad. Sus murallas centenarias, calles empedradas, balcones floridos y la brisa del mar Caribe crean una atmósfera romántica e inolvidable. Patrimonio de la Humanidad.",
      emoji: "",
      color: "#0077B6",
      gradient: "linear-gradient(135deg, #0077B6, #00B4D8)",
      image: "https://blog.properati.com.co/wp-content/uploads/2021/02/GettyImages-1148861090-1024x681.jpg",
      landmarks: [
        { name: "Castillo de San Felipe de Barajas", emoji: "🏰", description: "La fortaleza más imponente construida por los españoles en América. Un laberinto de túneles y baluartes que protegió a Cartagena de piratas y corsarios durante siglos.", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/8d/4a/60/castillo-de-san-felipe.jpg?w=900&h=500&s=1" },
        { name: "Las Murallas de Cartagena", emoji: "🧱", description: "11 kilómetros de murallas coloniales que rodean el centro histórico, declaradas Patrimonio de la Humanidad por la UNESCO. Al atardecer ofrecen vistas espectaculares al mar.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSziEGNerkz0vXj20bWi1oOyw9fii-m7QYA4w&s" },
        { name: "Plaza de Bolívar", emoji: "⛲", description: "El corazón del centro histórico, rodeada de edificios coloniales, la Catedral y el Palacio de la Inquisición. Punto de encuentro y símbolo de la identidad cartagenera.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIfZs0hxBU8ramifpf7L03QolZJQCURWf1Og&s" },
        { name: "Barrio Getsemaní", emoji: "🎨", description: "El barrio más vibrante y auténtico de Cartagena, famoso por sus murales callejeros, bares bohemios, plazas llenas de vida nocturna y arte urbano desbordante.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX4aXxD_DDqWEDm1LJQshTA3JeNKpW8ZXjmA&s" },
        { name: "Torre del Reloj (Puerta del Reloj)", emoji: "🕐", description: "La entrada principal a la ciudad amurallada, símbolo icónico de Cartagena. Antiguamente fue la puerta principal de acceso al recinto amurallado.", image: "https://mlqfmr3rpryd.i.optimole.com/cb:JBSP.a525/w:640/h:480/q:100/ig:avif/https://cartagena-tours.co/wp-content/uploads/2022/12/Torre-del-Reloj.jpg" },
        { name: "Museo del Oro Zenú", emoji: "🏺", description: "Museo en Montería dedicado a la cultura Zenú, donde se exhiben piezas de orfebrería, cerámica y objetos ancestrales que muestran la riqueza histórica y artística de esta civilización indígena.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Museo_del_Oro_Zenu_Monteria.jpg/1280px-Museo_del_Oro_Zenu_Monteria.jpg" },
      ],
      festivals: [
        {
          name: "Fiestas de la Independencia",
          emoji: "🇨🇴",
          date: "11 de Noviembre",
          description: "Las Fiestas de la Independencia de Cartagena conmemoran el 11 de noviembre de 1811. Es una celebración con desfiles, reinados populares, casetas bailables y el famoso Bando.",
          highlights: ["Desfile del Bando", "Reinado Popular", "Conciertos masivos", "Casetas bailables", "Desfile de la Independencia"]
        },
        {
          name: "Festival Internacional de Cine de Cartagena (FICCI)",
          emoji: "🎬",
          date: "Marzo",
          description: "El FICCI es el festival de cine más antiguo de Latinoamérica, fundado en 1960. Durante una semana, la ciudad se convierte en capital del séptimo arte.",
          highlights: ["Proyecciones al aire libre", "Competencia oficial", "Talleres y masterclasses", "Alfombra roja", "Cine en las murallas"]
        },
        {
          name: "Festival Internacional de Música de Cartagena",
          emoji: "🎵",
          date: "Enero",
          description: "Uno de los festivales de música clásica más importantes de América Latina. Artistas de talla mundial interpretan obras en escenarios coloniales únicos.",
          highlights: ["Conciertos en iglesias coloniales", "Artistas internacionales", "Música clásica y contemporánea", "Escenarios patrimonio"]
        }
      ]
    },
    {
      id: "santa-marta",
      name: "Santa Marta",
      slogan: "La Perla de América",
      description: "Santa Marta es la ciudad más antigua de Colombia, fundada en 1525. Rodeada por la majestuosa Sierra Nevada, las playas del Parque Tayrona y la Ciudad Perdida, ofrece una combinación única de historia, naturaleza y cultura indígena.",
      emoji: "",
      color: "#2D6A4F",
      gradient: "linear-gradient(135deg, #2D6A4F, #52B788)",
      image: "https://media.istockphoto.com/id/1266305627/es/foto/playa-en-santa-marta-colombia.jpg?s=612x612&w=0&k=20&c=OgocAqEulDhMJW_R7YnHLAYUHmNUEml_lDFxJ4VP-OM=",
      landmarks: [
        { name: "Parque Nacional Natural Tayrona", emoji: "🌿", description: "Uno de los parques naturales más hermosos del mundo: selva tropical que llega al mar Caribe, con playas vírgenes como Cabo San Juan y Arrecifes.", image: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHFVtkSEZ_dmHWHVO0y_A_em9wedBXLlB2ex6HtQgHBDOsGRJETaZGpf9Is-YSV9ohdnZKZjRCsv9SuXqyZY-khMpfZDR2JTL2gSN1EkM288ENnovaKoJaYf2W11Y6z9Vz8AIfw=s1360-w1360-h1020-rw" },
        { name: "Museo del Oro Tairona", emoji: "🏺", description: "Espacio cultural en Santa Marta que exhibe piezas arqueológicas de la cultura Tairona, incluyendo orfebrería, cerámica y objetos ancestrales que revelan la historia indígena de la región.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Museo_del_Oro_Tairona_Santa_Marta.jpg/1280px-Museo_del_Oro_Tairona_Santa_Marta.jpg" },
        { name: "Quinta de San Pedro Alejandrino", emoji: "🏡", description: "Hacienda histórica donde murió Simón Bolívar en 1830. Hoy es un museo y monumento nacional rodeado de jardines tropicales.", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/77/a0/a0/quinta-de-san-pedro-alejandrin.jpg?w=800&h=400&s=1" },
        { name: "Parque de los Novios", emoji: "🌳", description: "Espacio emblemático en el centro histórico de Santa Marta, rodeado de restaurantes, bares y cafés, ideal para disfrutar del ambiente nocturno, eventos culturales y la vida social de la ciudad.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Parque_de_los_Novios_Santa_Marta.jpg/1280px-Parque_de_los_Novios_Santa_Marta.jpg" },
        { name: "Bahía de Santa Marta", emoji: "🏖️", description: "Hermosa bahía en Santa Marta conocida por sus aguas tranquilas, vistas al mar Caribe y atardeceres espectaculares, siendo un lugar ideal para pasear, relajarse y disfrutar del paisaje costero.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Bahia_de_Santa_Marta_Colombia.jpg/1280px-Bahia_de_Santa_Marta_Colombia.jpg" },
        { name: "Plaza Bolívar", emoji: "🏛️", description: "Histórica plaza en el centro de Santa Marta, rodeada de arquitectura colonial y espacios culturales, donde se encuentra una estatua de Simón Bolívar y es punto clave de encuentro y eventos.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Plaza_Bolivar_Santa_Marta.jpg/1280px-Plaza_Bolivar_Santa_Marta.jpg" },
      ],
      festivals: [
        {
          name: "Fiesta del Mar",
          emoji: "🌊",
          date: "Julio - Agosto",
          description: "La Fiesta del Mar es la celebración más importante de Santa Marta, con desfiles náuticos, competencias acuáticas, reinados y gastronomía marina.",
          highlights: ["Desfile náutico", "Reinado del Mar", "Competencias acuáticas", "Gastronomía marina", "Conciertos en la playa"]
        },
        {
          name: "Festival de la Cumbia",
          emoji: "💃",
          date: "Junio",
          description: "La cumbia nació en la costa caribeña colombiana y Santa Marta rinde homenaje a este ritmo ancestral con los mejores exponentes nacionales.",
          highlights: ["Concurso de cumbia", "Grupos de danza tradicional", "Desfile de comparsas", "Orquestas en vivo"]
        },
        {
          name: "Festival de la Sierra",
          emoji: "⛰️",
          date: "Octubre",
          description: "Festival que celebra la riqueza cultural de la Sierra Nevada y sus pueblos indígenas: Kogui, Arhuacos, Wiwa y Kankuamos.",
          highlights: ["Cultura indígena", "Artesanías ancestrales", "Gastronomía tradicional", "Caminatas ecológicas", "Rituales simbólicos"]
        }
      ]
    },
    {
      id: "medellin",
      name: "Medellín",
      slogan: "La Ciudad de la Eterna Primavera",
      description: "Medellín, la capital de Antioquia, es una de las ciudades más innovadoras del mundo. Enclavada en el Valle de Aburrá, combina modernidad, cultura, gastronomía excepcional y la calidez característica de su gente paisa.",
      emoji: "",
      color: "#9B2335",
      gradient: "linear-gradient(135deg, #9B2335, #E85D75)",
      image: "https://t4.ftcdn.net/jpg/06/45/11/43/360_F_645114310_7oD7eWitOgAUJaq4fQJQGAkf35GAHuS4.jpg",
      landmarks: [
        { name: "Plaza Botero", emoji: "🗿", description: "Plaza al aire libre en el centro de Medellín con 23 esculturas monumentales donadas por el famoso artista Fernando Botero. La más visitada de la ciudad.", image: "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/0f/43/2c/1a.jpg" },
        { name: "Comuna 13", emoji: "🎨", description: "De ser uno de los barrios más peligrosos del mundo a convertirse en un referente mundial de arte urbano y transformación social. Sus escaleras eléctricas y murales son imperdibles.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Grafitis_en_la_comuna_13.jpg/1280px-Grafitis_en_la_comuna_13.jpg" },
        { name: "Jardín Botánico Joaquín Antonio Uribe", emoji: "🌸", description: "Un paraíso verde de 14 hectáreas en plena ciudad, hogar de más de 4.500 especies de plantas. El Orquideorama es su joya arquitectónica.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Jardin_Botanico_Medellin.jpg/1280px-Jardin_Botanico_Medellin.jpg" },
        { name: "Pueblo Paisa (Réplica)", emoji: "🏘️", description: "Réplica de un pueblo antioqueño tradicional ubicado en el Cerro Nutibara, con arquitectura colonial, iglesia, plaza y artesanías locales.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Pueblito_Paisa_Medell%C3%ADn.jpg/1280px-Pueblito_Paisa_Medell%C3%ADn.jpg" },
        { name: "Plaza de Berrío", emoji: "🏛️", description: "Histórica plaza en el centro de Medellín, rodeada de importantes edificios y obras de arte como la escultura de Fernando Botero, siendo un punto clave de encuentro y actividad cultural en la ciudad.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Plaza_de_Berrio_Medellin.jpg/1280px-Plaza_de_Berrio_Medellin.jpg" },
        { name: "El Poblado y Provenza", emoji: "🌃", description: "Zona exclusiva de Medellín famosa por su vida nocturna, restaurantes, cafés y ambiente moderno, especialmente en Provenza, donde se concentran bares y espacios ideales para disfrutar de la ciudad.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Provenza_Medellin.jpg/1280px-Provenza_Medellin.jpg" },

      ],
      festivals: [
        {
          name: "Feria de las Flores",
          emoji: "🌺",
          date: "Agosto (primera semana)",
          description: "La Feria de las Flores es el evento más emblemático de Medellín. Su icónico Desfile de Silleteros es Patrimonio Cultural de la Nación. Durante 10 días la ciudad se llena de flores, conciertos y alegría.",
          highlights: ["Desfile de Silleteros", "Cabalgata", "Exposición de Orquídeas", "Conciertos masivos", "Tablado de la Feria", "Festival de Trova"]
        },
        {
          name: "Alumbrados Navideños",
          emoji: "✨",
          date: "Diciembre - Enero",
          description: "Medellín es famosa mundialmente por sus Alumbrados Navideños, reconocidos por National Geographic como uno de los mejores espectáculos de luces del mundo.",
          highlights: ["Alumbrado del Río Medellín", "Parque Norte iluminado", "Recorridos nocturnos", "Shows de luces", "Música navideña en vivo"]
        },
        {
          name: "Festival Internacional de Tango",
          emoji: "🕺",
          date: "Junio",
          description: "Medellín es considerada la capital del tango fuera de Argentina. El festival rinde homenaje a Carlos Gardel con milongas, conciertos y clases de baile.",
          highlights: ["Milongas al aire libre", "Conciertos de tango", "Clases de baile", "Homenaje a Gardel", "Tango en Comuna 13"]
        }
      ]
    },
    {
      id: "monteria",
      name: "Montería",
      slogan: "La Capital Ganadera de Colombia",
      description: "Montería, capital del departamento de Córdoba, es una ciudad cálida y acogedora a orillas del río Sinú. Conocida como la 'Capital Ganadera de Colombia', combina una rica cultura vallenata y sinuana, una gastronomía deliciosa y el ritmo vibrante del porro y el fandango. Su rambla junto al río es uno de los paseos más hermosos del Caribe colombiano.",
      emoji: "",
      color: "#7B3F00",
      gradient: "linear-gradient(135deg, #7B3F00, #D4A762)",
      image: "https://images.trvl-media.com/place/2444/74d70b02-e0f2-41d5-932a-ed26d9ea4716.jpg",
      landmarks: [
        { name: "Rambla del Río Sinú", emoji: "🌊", description: "El paseo más emblemático de Montería, a orillas del majestuoso río Sinú. Ideal para caminar al atardecer, con restaurantes, bares y el sonido del río de fondo.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/R%C3%ADo_Sin%C3%BA_-_Monter%C3%ADa.jpg/1280px-R%C3%ADo_Sin%C3%BA_-_Monter%C3%ADa.jpg" },
        { name: "Parque Lineal La Ronda del Sinú", emoji: "🌿", description: "Hermoso parque lineal que recorre la orilla del río Sinú, con zonas verdes, ciclovía, monumentos y espacios para el descanso familiar.", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/e4/b3/9a/ronda-del-sinu.jpg?w=900&h=500&s=1" },
        { name: "Catedral San Jerónimo", emoji: "⛪", description: "La imponente catedral neogótica que domina el centro histórico de Montería, declarada monumento nacional. Su arquitectura es la más bella del departamento de Córdoba.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/CatedralSanJeronimoMonteria.jpg/800px-CatedralSanJeronimoMonteria.jpg" },
        { name: "Parque Central Simón Bolívar", emoji: "🏛️", description: "El corazón social y cultural de Montería, rodeado de edificios históricos, donde converge la vida cotidiana y se celebran los eventos más importantes de la ciudad.", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/45/a5/c4/parque-simon-bolivar.jpg?w=900&h=500&s=1" },
        { name: "Pueblito Cordobés", emoji: "🏘️", description: "Espacio cultural en Montería que recrea la arquitectura y tradiciones típicas del departamento de Córdoba, con muestras gastronómicas, artesanías y actividades que resaltan la identidad local.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Pueblito_Cordobes_Monteria.jpg/1280px-Pueblito_Cordobes_Monteria.jpg" },
        { name: "Monumento al Porro 'María Varilla'", emoji: "🎺", description: "Icónico monumento en Montería que rinde homenaje al porro, ritmo tradicional de la región, y a la legendaria bailadora María Varilla, símbolo cultural del folclor cordobés.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Monumento_Maria_Varilla_Monteria.jpg/1280px-Monumento_Maria_Varilla_Monteria.jpg" },
      ],
      festivals: [
        {
          name: "Festival Nacional del Porro",
          emoji: "🎺",
          date: "Junio (San Juan - San Pedro)",
          description: "El Festival Nacional del Porro en San Pelayo (municipio cercano) es la celebración musical más importante de la región cordobesa. El porro es un ritmo autóctono de la depresión momposina que mezcla influencias indígenas, africanas y europeas. Bandas de viento llenan las calles de música, color y tradición durante cuatro días de fiesta ininterrumpida.",
          highlights: ["Concurso de bandas de porro", "Desfile de comparsas", "Coronación de la reina", "Gastronomía típica cordobesa", "Baile de fandango"]
        },
        {
          name: "Festival Bienal de Acordeón",
          emoji: "🪗",
          date: "Agosto (años pares)",
          description: "Festival vallenato que reúne a los mejores acordeoneros de Colombia en una competencia llena de pasión y talento. El acordeón es el alma musical de Montería y su festival es un referente cultural del Caribe.",
          highlights: ["Competencia de acordeón", "Canción inédita vallenata", "Muestras folclóricas", "Artistas invitados"]
        },
        {
          name: "Fiestas de la Candelaria",
          emoji: "🕯️",
          date: "Febrero 2",
          description: "Celebración religiosa y popular en honor a la Virgen de la Candelaria, patrona de Montería. Las fiestas incluyen misas solemnes, procesiones, corridas de toros, cabalgatas y noches de fandango en las plazas de la ciudad.",
          highlights: ["Procesión religiosa", "Corridas de toros", "Cabalgata sinuana", "Noches de fandango", "Gastronomía tradicional"]
        }
      ]
    },
    {
      id: "san-antero",
      name: "San Antero",
      slogan: "El Paraíso del Golfo de Morrosquillo",
      description: "San Antero es un hermoso municipio costero del departamento de Córdoba, ubicado a orillas del Golfo de Morrosquillo en el mar Caribe. Conocido por sus playas tranquilas, manglares exuberantes y el famoso Festival del Burro Bonito, este destino paradisíaco combina naturaleza virgen, ecoturismo y la alegría característica del Caribe colombiano. Es el destino ideal para quienes buscan paz, naturaleza y autenticidad.",
      emoji: "",
      color: "#0096C7",
      gradient: "linear-gradient(135deg, #0096C7, #48CAE4)",
      image: "https://www.golfodemorrosquillo.com/files/blogs_fotos/foto_dos/109.jpg?s=206459",
      landmarks: [
        { name: "Volcán de Lodo El Tesoro", emoji: "🌋", description: "Atractivo natural en San Antero donde los visitantes pueden disfrutar de baños en lodo con propiedades minerales, en un entorno tranquilo cerca de la costa caribeña.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Volcan_de_Lodo_El_Tesoro_San_Antero.jpg/1280px-Volcan_de_Lodo_El_Tesoro_San_Antero.jpg" },
        { name: "Museo del Calabazo", emoji: "🎨", description: "Espacio cultural en San Antero dedicado a la artesanía tradicional elaborada con calabazo, donde se exhiben piezas únicas que reflejan la creatividad y la identidad cultural de la región.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Museo_del_Calabazo_San_Antero.jpg/1280px-Museo_del_Calabazo_San_Antero.jpg" },
        { name: "Casa Flotante en Punta Terraplén", emoji: "🏝️", description: "Atractiva casa sobre el agua en San Antero, ubicada en Punta Terraplén, ideal para disfrutar de vistas únicas, tranquilidad y una experiencia diferente en contacto con la naturaleza.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Casa_Flotante_Punta_Terraplen_San_Antero.jpg/1280px-Casa_Flotante_Punta_Terraplen_San_Antero.jpg" },
        { name: "Mirador de Santa Rosa del Bálsamo", emoji: "🌄", description: "Mirador natural en San Antero que ofrece vistas panorámicas de la región, ideal para disfrutar de paisajes, tomar fotografías y conectarse con la tranquilidad del entorno.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Mirador_Santa_Rosa_del_Balsamo_San_Antero.jpg/1280px-Mirador_Santa_Rosa_del_Balsamo_San_Antero.jpg" },
        { name: "Centro del Pueblo", emoji: "🏘️", description: "Corazón urbano de San Antero donde se concentran la vida cotidiana, comercios locales, gastronomía típica y espacios de encuentro que reflejan la cultura y tradiciones del municipio.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/San_Antero_Centro.jpg/1280px-San_Antero_Centro.jpg" },
        { name: "Manglares de la Bahía de Cispatá y el Túnel del Amor", emoji: "🌿", description: "Reserva natural en San Antero famosa por sus manglares y el romántico Túnel del Amor, donde se puede recorrer en lancha rodeado de vegetación, fauna y paisajes únicos del Caribe colombiano.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Manglares_Cispata_Tunel_del_Amor.jpg/1280px-Manglares_Cispata_Tunel_del_Amor.jpg" },


      ],
      festivals: [
        {
          name: "Festival del Burro Bonito",
          emoji: "🫏",
          date: "Semana Santa (Marzo - Abril)",
          description: "El Festival del Burro Bonito es el evento más singular y colorido del Caribe colombiano. Durante Semana Santa, los burros de San Antero se convierten en las estrellas del espectáculo: son disfrazados con los trajes más creativos e imaginativos posibles, compitiendo por el premio al burro más bello y original. El festival incluye desfiles, comparsas, música en vivo y una alegría desbordante que contrasta con la solemnidad religiosa de la semana.",
          highlights: ["Concurso del Burro más Bonito", "Desfile de burros disfrazados", "Reinado popular", "Música y baile", "Gastronomía típica", "Artesanías locales"]
        },
        {
          name: "Festival de la Canoa y el Manglar",
          emoji: "🛶",
          date: "Agosto",
          description: "Festival ecológico y cultural que celebra la relación entre la comunidad de San Antero y sus ecosistemas acuáticos. Incluye regatas de canoas artesanales, recorridos por manglares y exposiciones sobre conservación ambiental.",
          highlights: ["Regata de canoas", "Recorrido por manglares", "Avistamiento de aves", "Concurso de pesca", "Feria ambiental"]
        },
        {
          name: "Fiestas de San Antonio de Padua",
          emoji: "⛪",
          date: "Junio 13",
          description: "Celebración patronal en honor a San Antonio de Padua con misas, procesiones por las calles del pueblo, noches de cumbia y fandango, corralejas y toda la festividad tradicional del Caribe cordobés.",
          highlights: ["Procesión patronal", "Corralejas", "Noches de cumbia", "Gastronomía local", "Verbenas populares"]
        }
      ]
    }
  ],

  // ── HABITACIONES POR CIUDAD ──
  defaultRooms: [
    // BARRANQUILLA
    { id: 1, city: "barranquilla", type: "Suite Carnaval", price: 280, description: "Suite temática inspirada en el Carnaval de Barranquilla con decoración colorida, arte local y vista al río Magdalena. Incluye kit de bienvenida con dulces costeños.", image: "https://www.sitesbarranquilla.com/uploads/galeriahabitaciones/DSC_3038-HDR-Editar_1_VpG4njt.jpg", capacity: 4, size: 65, amenities: ["🎭 Decoración carnaval", "🌊 Vista al río", "📺 Smart TV 55\"", "🍷 Minibar", "☕ Cafetera", "📶 WiFi"], rating: 4.8, reviews: 156, available: true, badge: "Carnaval" },
    { id: 2, city: "barranquilla", type: "Habitación Costeña", price: 110, description: "Cómoda habitación con esencia caribeña, colores cálidos y todas las amenidades para disfrutar la brisa del Caribe colombiano.", image: "https://images.trvl-media.com/lodging/5000000/4250000/4245100/4245093/9d6248a8.jpg?impolicy=fcrop&w=1200&h=800&quality=medium", capacity: 2, size: 30, amenities: ["❄️ Aire acondicionado", "📶 WiFi gratis", "📺 TV 42\"", "☕ Cafetera"], rating: 4.5, reviews: 234, available: true, badge: "Popular" },
    // CARTAGENA
    { id: 3, city: "cartagena", type: "Suite Colonial Amurallada", price: 420, description: "Lujosa suite en una casona colonial restaurada dentro de la ciudad amurallada. Techos altos, balcón con vista a la plaza, muebles de época y piscina privada.", image: "https://a0.muscache.com/im/pictures/hosting/Hosting-799223070929158906/original/e737318b-98bb-46e5-83c6-9f7563ce56e1.jpeg", capacity: 3, size: 75, amenities: ["🏰 Centro histórico", "🌊 Vista a la plaza", "🏊 Piscina privada", "🍷 Minibar premium", "📺 Smart TV", "🧖 Spa"], rating: 4.9, reviews: 189, available: true, badge: "Premium" },
    { id: 4, city: "cartagena", type: "Habitación Bocagrande", price: 180, description: "Moderna habitación frente al mar en el sector de Bocagrande. Disfruta de la playa, la brisa marina y la vida nocturna de Cartagena.", image: "https://content.r9cdn.net/himg/18/27/60/expedia_group-2643971-89bb16-854110.jpg", capacity: 2, size: 35, amenities: ["🏖️ Frente al mar", "❄️ A/C", "📶 WiFi", "📺 Smart TV", "☕ Cafetera"], rating: 4.6, reviews: 312, available: true, badge: "Vista al mar" },
    // SANTA MARTA
    { id: 5, city: "santa-marta", type: "Eco-Lodge Sierra Nevada", price: 350, description: "Cabaña ecológica de lujo con vista a la Sierra Nevada de Santa Marta. Construida con materiales sostenibles y rodeada de naturaleza virgen.", image: "https://www.uniquecolombia.com/wp-content/uploads/2013/02/habitacion-caba%C3%B1as-lujosas-santa-marta.jpg", capacity: 4, size: 55, amenities: ["🌿 Eco-friendly", "🏔️ Vista Sierra Nevada", "🐦 Avistamiento de aves", "🍳 Cocina", "📶 WiFi", "🧘 Yoga deck"], rating: 4.8, reviews: 145, available: true, badge: "Eco" },
    { id: 6, city: "santa-marta", type: "Habitación Tayrona", price: 140, description: "Habitación acogedora con decoración inspirada en la cultura Tayrona. Cerca del Parque Nacional Tayrona y las mejores playas de Santa Marta.", image: "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTA4MDM2NDQyMzQ0NzMwOTA2Ng==/original/247419af-d793-4d9b-bc26-8bdb762c22f4.png", capacity: 2, size: 28, amenities: ["🏖️ Cerca a Tayrona", "❄️ A/C", "📶 WiFi", "📺 TV", "🚿 Agua caliente"], rating: 4.4, reviews: 278, available: true, badge: "Naturaleza" },
    // MEDELLÍN
    { id: 7, city: "medellin", type: "Suite Primaveral El Poblado", price: 300, description: "Espectacular suite en El Poblado con vista panorámica al valle de Medellín. Decoración moderna, terraza con jardín vertical y acceso a rooftop bar.", image: "https://b2809329.smushcdn.com/2809329/wp-content/uploads/2026/01/WhatsApp-Image-2024-12-12-at-14.54.15-2-400x250.jpeg?lossy=1&strip=1&webp=1", capacity: 3, size: 60, amenities: ["🌸 Jardín vertical", "🏙️ Vista al valle", "🍸 Rooftop bar", "📺 Smart TV 55\"", "☕ Cafetera premium", "📶 WiFi"], rating: 4.9, reviews: 201, available: true, badge: "Lujo" },
    { id: 8, city: "medellin", type: "Habitación Paisa", price: 95, description: "Acogedora habitación con encanto paisa, ubicada en el corazón de Medellín. Acceso fácil al Metro y a los principales atractivos de la ciudad.", image: "https://r-xx.bstatic.com/xdata/images/hotel/608x352/552157645.webp?k=168dc8c97089db5b869dbc897c176f4b4e27564590f4b32723a5cbfac3d516fd&o=", capacity: 2, size: 25, amenities: ["🚇 Cerca al Metro", "❄️ A/C", "📶 WiFi", "📺 TV", "☕ Café de bienvenida"], rating: 4.5, reviews: 356, available: true, badge: "Económica" },
    // MONTERÍA
    { id: 9, city: "monteria", type: "Suite Sinuana Río", price: 195, description: "Lujosa suite con vista al río Sinú, la joya de Montería. Decoración inspirada en la cultura cordobesa, balcón privado y servicio personalizado.", image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/536029737.jpg?k=66827d8bdfb61ab987097ecbd151f5056e4d2214dfdf5a98df9310e16749cac4&o=", capacity: 3, size: 50, amenities: ["🌊 Vista al Sinú", "❄️ A/C", "📶 WiFi", "📺 Smart TV", "🍷 Minibar", "🏊 Piscina"], rating: 4.7, reviews: 98, available: true, badge: "Vista al río" },
    { id: 10, city: "monteria", type: "Habitación Ganadera", price: 85, description: "Cómoda habitación en el corazón de Montería, decorada con motivos de la cultura ganadera cordobesa. Ideal para viajeros que quieren conocer la capital del Sinú.", image: "https://api.hotelsbyday.com/api/media/v1/es/image/hotel/59918/5f642c08-510c-4d17-b046-5096ac1f2c0f@1920x1080", capacity: 2, size: 28, amenities: ["❄️ A/C", "📶 WiFi", "📺 TV", "☕ Café costeño", "🅿️ Parqueadero"], rating: 4.3, reviews: 145, available: true, badge: "Económica" },

    // SAN ANTERO
    { id: 13, city: "san-antero", type: "Villa Caribeña Golfo", price: 160, description: "Hermosa villa frente al Golfo de Morrosquillo con acceso directo a la playa. Perfecta para familias que buscan tranquilidad, mar y naturaleza en el Caribe cordobés.", image: "https://lirp.cdn-website.com/d9192b75/dms3rep/multi/opt/hotel-aimarawa-bungalow-vista-mar-caribe-640w.webp", capacity: 6, size: 80, amenities: ["🏖️ Acceso directo a playa", "🌊 Vista al golfo", "🏊 Piscina privada", "❄️ A/C", "📶 WiFi", "🍹 Bar en terraza"], rating: 4.8, reviews: 112, available: true, badge: "Frente al mar" },
    { id: 14, city: "san-antero", type: "Eco-Posada del Manglar", price: 90, description: "Posada ecológica rodeada de manglares y naturaleza virgen. El alojamiento perfecto para ecoturistas que quieren estar en contacto con la fauna y flora del Golfo de Morrosquillo.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEev_aTPa6ooXHi_iXLu6vfJ5GVMJy_EdXuA&s", capacity: 3, size: 30, amenities: ["🌿 Entorno manglar", "🐦 Avistamiento de aves", "🛶 Canoa incluida", "☕ Desayuno típico", "📶 WiFi"], rating: 4.7, reviews: 78, available: true, badge: "Eco" }
  ],

  // ── TOURS POR CIUDAD ──
  defaultTours: [
    // BARRANQUILLA
    { id: 1, city: "barranquilla", name: "Experiencia Carnaval VIP", description: "Vive el Carnaval de Barranquilla como un local. Acceso VIP a la Batalla de Flores, palcos exclusivos, disfraces típicos incluidos y guía experto en cultura carnavalera.", price: 120, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRHVntUwt4H3nmj1Yp8c8bAmA_RRtYPyg5oA&s", duration: "8 horas", difficulty: "Fácil", category: "Cultural", maxPeople: 15, rating: 4.9, reviews: 189, includes: ["Palco VIP", "Disfraz típico", "Comida caribeña", "Guía experto", "Transporte", "Fotos profesionales"] },
    { id: 2, city: "barranquilla", name: "Ruta Gastronómica Costeña", description: "Descubre los sabores auténticos de Barranquilla: butifarra, arepa de huevo, jugo de corozo, ceviche y fritos costeños en los mejores puestos y restaurantes locales.", price: 55, image: "https://www.semana.com/resizer/J2QMSyL4_3JQHZzaQDk18x48o2Y=/arc-anglerfish-arc2-prod-semana/public/V5BBZUSJONDH7G5OKIVKHYS7MA.jpg", duration: "4 horas", difficulty: "Fácil", category: "Gastronómico", maxPeople: 12, rating: 4.7, reviews: 234, includes: ["Degustación de 8 platos", "Bebidas típicas", "Guía gastronómico", "Recetario digital"] },
    // CARTAGENA
    { id: 3, city: "cartagena", name: "Tour Ciudad Amurallada y Castillo San Felipe", description: "Camina por 500 años de historia. Visita el Castillo San Felipe, las murallas, la Torre del Reloj, las coloridas calles de Getsemaní y descubre las leyendas de la Cartagena colonial.", price: 65, image: "https://media-cdn.tripadvisor.com/media/photo-s/18/c8/34/06/city-tour-excursion-en.jpg", duration: "5 horas", difficulty: "Fácil", category: "Cultural", maxPeople: 20, rating: 4.8, reviews: 456, includes: ["Guía historiador", "Entrada al Castillo San Felipe", "Coctel de bienvenida", "Fotos", "Mapa histórico"] },
    { id: 4, city: "cartagena", name: "Islas del Rosario en Catamarán", description: "Navega en catamarán hasta las paradisíacas Islas del Rosario. Snorkeling en arrecifes de coral, almuerzo con mariscos frescos y relax en playas de arena blanca.", price: 95, image: "https://viajeserviexpress.com/wp-content/uploads/catamaran-en-cartagena-scaled.jpeg", duration: "8 horas", difficulty: "Fácil", category: "Acuático", maxPeople: 25, rating: 4.9, reviews: 378, includes: ["Catamarán privado", "Snorkeling", "Almuerzo de mariscos", "Barra libre", "Música en vivo"] },
    // SANTA MARTA
    { id: 5, city: "santa-marta", name: "Parque Tayrona Aventura", description: "Explora el Parque Nacional Tayrona, una de las áreas naturales más hermosas del mundo. Caminata por la selva hasta las playas vírgenes de Cabo San Juan con guía indígena.", price: 75, image: "https://luxuryatlantistour.com/wp-content/uploads/2021/03/naranjo8.jpg", duration: "10 horas", difficulty: "Moderada", category: "Aventura", maxPeople: 12, rating: 4.9, reviews: 523, includes: ["Guía indígena", "Entrada al parque", "Almuerzo", "Transporte", "Seguro"] },
    { id: 6, city: "santa-marta", name: "Ciudad Perdida Trek (4 días)", description: "La caminata más épica de Colombia. 4 días a través de la selva hasta la misteriosa Ciudad Perdida (Teyuna), una ciudad ancestral construida 650 años antes que Machu Picchu.", price: 350, image: "https://turcol.co/wp-content/uploads/2020/12/Lost-city-trek-6.png", duration: "4 días", difficulty: "Alta", category: "Aventura", maxPeople: 8, rating: 4.9, reviews: 312, includes: ["Guías certificados", "Comidas completas", "Hamacas/camping", "Permisos", "Seguro aventura"] },
    // MEDELLÍN
    { id: 7, city: "medellin", name: "Tour Silletero y Flores", description: "Visita la finca de un silletero en Santa Elena, aprende a armar una silleta tradicional, recorre los viveros de flores y degusta comida paisa auténtica.", price: 70, image: "https://medellinguru.com/wp-content/uploads/2024/08/Finca-El-Pensamiento-Photo-by-Finca-Silletera-El-Pensamiento.webp", duration: "6 horas", difficulty: "Fácil", category: "Cultural", maxPeople: 10, rating: 4.8, reviews: 267, includes: ["Finca silletera", "Taller de silleta", "Almuerzo paisa", "Transporte", "Flores para llevar"] },
    { id: 8, city: "medellin", name: "Comuna 13: Arte y Transformación", description: "Descubre la increíble transformación de la Comuna 13 a través de su arte urbano, escaleras eléctricas y la historia de resiliencia de sus habitantes.", price: 40, image: "https://media.tacdn.com/media/attractions-splice-spp-674x446/17/06/32/e8.jpg", duration: "3 horas", difficulty: "Fácil", category: "Cultural", maxPeople: 15, rating: 4.9, reviews: 489, includes: ["Guía local de la comuna", "Show de hip-hop", "Grafiti interactivo", "Snacks locales"] },
    // MONTERÍA
    { id: 9, city: "monteria", name: "Ruta del Porro y el Río Sinú", description: "Recorre la Rambla del Sinú al atardecer, visita la Catedral San Jerónimo, y disfruta de una noche de porro y fandango en vivo con músicos locales en el corazón de Montería.", price: 50, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/R%C3%ADo_Sin%C3%BA_-_Monter%C3%ADa.jpg/1280px-R%C3%ADo_Sin%C3%BA_-_Monter%C3%ADa.jpg", duration: "5 horas", difficulty: "Fácil", category: "Cultural", maxPeople: 20, rating: 4.7, reviews: 89, includes: ["Recorrido por la Rambla", "Visita Catedral", "Noche de porro en vivo", "Cena típica cordobesa", "Guía local"] },
    { id: 10, city: "monteria", name: "Gastronomía Cordobesa: Sabores del Sinú", description: "Un viaje culinario por los mejores sabores de Córdoba: mote de queso, suero costeño, bollo de yuca, chicharrón sinuano y jugos de frutas tropicales en los mercados y fondas locales.", price: 40, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/R%C3%ADo_Sin%C3%BA_-_Monter%C3%ADa.jpg/1280px-R%C3%ADo_Sin%C3%BA_-_Monter%C3%ADa.jpg", duration: "4 horas", difficulty: "Fácil", category: "Gastronómico", maxPeople: 12, rating: 4.6, reviews: 112, includes: ["Degustación de 7 platos típicos", "Visita al mercado", "Recetario cordobés", "Guía gastronómico"] },
    { id: 11, city: "monteria", name: "Festival del Porro: Experiencia VIP", description: "Durante el Festival del Porro, vive una experiencia única: acceso VIP a los conciertos de bandas, visita a San Pelayo, conoce a los músicos y aprende a bailar fandango con instructores locales.", price: 95, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/R%C3%ADo_Sin%C3%BA_-_Monter%C3%ADa.jpg/1280px-R%C3%ADo_Sin%C3%BA_-_Monter%C3%ADa.jpg", duration: "2 días", difficulty: "Fácil", category: "Cultural", maxPeople: 15, rating: 4.9, reviews: 56, includes: ["Acceso VIP Festival", "Clase de fandango", "Visita a San Pelayo", "Transporte", "Comida típica incluida"] },

    // SAN ANTERO
    { id: 14, city: "san-antero", name: "Festival del Burro Bonito: Experiencia Completa", description: "El tour más divertido del Caribe colombiano. Vive el singular Festival del Burro Bonito en Semana Santa: participa en el concurso, conoce a los dueños y sus creativos disfraces, y disfruta de la magia única de este festival.", price: 55, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Playa_San_Antero_C%C3%B3rdoba.jpg/1280px-Playa_San_Antero_C%C3%B3rdoba.jpg", duration: "1 día", difficulty: "Fácil", category: "Cultural", maxPeople: 25, rating: 4.9, reviews: 178, includes: ["Acceso al festival", "Guía local experto", "Almuerzo típico", "Foto con los burros", "Artesanías de recuerdo"] },
    { id: 15, city: "san-antero", name: "Ecoturismo: Manglares y Caimanes", description: "Una aventura ecológica única. Recorre en kayak los manglares de San Antero, avista caimanes en la Ciénaga de la Caimanera, y conoce el frágil ecosistema que protege el Golfo de Morrosquillo.", price: 70, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3fJ4aGHmRM_s1jM3-qgdC78IfTS3vyFN7xg&s", duration: "5 horas", difficulty: "Fácil", category: "Naturaleza", maxPeople: 10, rating: 4.8, reviews: 145, includes: ["Kayak o lancha", "Guía ecológico", "Avistamiento de caimanes", "Refrigerio", "Seguro de actividad"] },
    { id: 16, city: "san-antero", name: "Playa y Snorkeling en el Golfo", description: "Disfruta de las tranquilas aguas del Golfo de Morrosquillo. Snorkeling en arrecifes naturales, picnic en playa virgen, y regresa con el atardecer más hermoso del Caribe cordobés.", price: 60, image: "https://www.semana.com/resizer/v2/GEBE6ZF4CBB5LO4ZIGSRW36ZHM.jpg?auth=670f263b88e6ac1f73af623104e1450e066452425226eddc0aed7469db79bc53&smart=true&quality=75&width=768&height=432", duration: "7 horas", difficulty: "Fácil", category: "Acuático", maxPeople: 15, rating: 4.8, reviews: 98, includes: ["Transporte en lancha", "Equipo de snorkeling", "Picnic en playa", "Guía marino", "Bebidas incluidas"] }
  ],

  defaultTestimonials: [
    { name: "María González", location: "Ciudad de México", text: "El Carnaval de Barranquilla fue la experiencia más colorida de mi vida. El tour VIP nos dio acceso a todo, ¡increíble! La cultura costeña es pura alegría.", rating: 5, initials: "MG" },
    { name: "Carlos Rodríguez", location: "Buenos Aires", text: "Cartagena nos robó el corazón. El Castillo San Felipe al atardecer y dormir en la ciudad amurallada fue un sueño. La comida, la historia, todo perfecto.", rating: 5, initials: "CR" },
    { name: "Ana Martínez", location: "Madrid", text: "La Ciudad Perdida en Santa Marta superó a Machu Picchu. Y el Festival del Burro Bonito en San Antero fue lo más original y divertido que he visto en mi vida. ¡Colombia es increíble!", rating: 5, initials: "AM" },
    { name: "Luis Pérez", location: "Bogotá", text: "Montería y su Rambla del Sinú al atardecer son un espectáculo. La gastronomía cordobesa, el mote de queso y las noches de fandango te llegan al alma.", rating: 5, initials: "LP" }
  ],

  // ── CRUD Operations ──
  init() {
    const DATA_VERSION = '7.0';
    if (localStorage.getItem('hotel_data_version') !== DATA_VERSION) {
      localStorage.removeItem('hotel_rooms');
      localStorage.removeItem('hotel_tours');
      localStorage.setItem('hotel_data_version', DATA_VERSION);
    }
    if (!localStorage.getItem('hotel_rooms')) {
      localStorage.setItem('hotel_rooms', JSON.stringify(this.defaultRooms));
    }
    if (!localStorage.getItem('hotel_tours')) {
      localStorage.setItem('hotel_tours', JSON.stringify(this.defaultTours));
    }
    if (!localStorage.getItem('hotel_reservations')) {
      localStorage.setItem('hotel_reservations', JSON.stringify([]));
    }
    if (!localStorage.getItem('hotel_users')) {
      localStorage.setItem('hotel_users', JSON.stringify([
        { id: 1, name: "Administrador", email: "admin@hotel.com", password: "admin123", role: "admin" }
      ]));
    }
    if (!localStorage.getItem('hotel_current_user')) {
      localStorage.setItem('hotel_current_user', JSON.stringify(null));
    }
  },

  // Cities
  getCities() { return this.cities; },
  getCity(id) { return this.cities.find(c => c.id === id); },

  // Rooms
  getRooms() { return JSON.parse(localStorage.getItem('hotel_rooms')) || []; },
  getRoomsByCity(cityId) { return this.getRooms().filter(r => r.city === cityId); },
  getRoom(id) { return this.getRooms().find(r => r.id === parseInt(id)); },
  addRoom(room) { const rooms = this.getRooms(); room.id = rooms.length ? Math.max(...rooms.map(r => r.id)) + 1 : 1; rooms.push(room); localStorage.setItem('hotel_rooms', JSON.stringify(rooms)); return room; },
  updateRoom(id, data) { const rooms = this.getRooms(); const idx = rooms.findIndex(r => r.id === parseInt(id)); if (idx !== -1) { rooms[idx] = { ...rooms[idx], ...data }; localStorage.setItem('hotel_rooms', JSON.stringify(rooms)); } return rooms[idx]; },
  deleteRoom(id) { localStorage.setItem('hotel_rooms', JSON.stringify(this.getRooms().filter(r => r.id !== parseInt(id)))); },

  // Tours
  getTours() { return JSON.parse(localStorage.getItem('hotel_tours')) || []; },
  getToursByCity(cityId) { return this.getTours().filter(t => t.city === cityId); },
  getTour(id) { return this.getTours().find(t => t.id === parseInt(id)); },
  addTour(tour) { const tours = this.getTours(); tour.id = tours.length ? Math.max(...tours.map(t => t.id)) + 1 : 1; tours.push(tour); localStorage.setItem('hotel_tours', JSON.stringify(tours)); return tour; },
  updateTour(id, data) { const tours = this.getTours(); const idx = tours.findIndex(t => t.id === parseInt(id)); if (idx !== -1) { tours[idx] = { ...tours[idx], ...data }; localStorage.setItem('hotel_tours', JSON.stringify(tours)); } return tours[idx]; },
  deleteTour(id) { localStorage.setItem('hotel_tours', JSON.stringify(this.getTours().filter(t => t.id !== parseInt(id)))); },

  // Reservations
  getReservations() { return JSON.parse(localStorage.getItem('hotel_reservations')) || []; },
  getUserReservations(userId) { return this.getReservations().filter(r => r.userId === parseInt(userId)); },
  addReservation(reservation) { const reservations = this.getReservations(); reservation.id = reservations.length ? Math.max(...reservations.map(r => r.id)) + 1 : 1; reservation.createdAt = new Date().toISOString(); reservation.status = 'confirmed'; reservations.push(reservation); localStorage.setItem('hotel_reservations', JSON.stringify(reservations)); return reservation; },
  updateReservation(id, data) { const reservations = this.getReservations(); const idx = reservations.findIndex(r => r.id === parseInt(id)); if (idx !== -1) { reservations[idx] = { ...reservations[idx], ...data }; localStorage.setItem('hotel_reservations', JSON.stringify(reservations)); } return reservations[idx]; },
  cancelReservation(id) { return this.updateReservation(id, { status: 'cancelled' }); },

  // Users
  getUsers() { return JSON.parse(localStorage.getItem('hotel_users')) || []; },
  getUser(id) { return this.getUsers().find(u => u.id === parseInt(id)); },
  registerUser(name, email, password) { const users = this.getUsers(); if (users.find(u => u.email === email)) return { error: 'El correo ya está registrado' }; const user = { id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1, name, email, password, role: 'client' }; users.push(user); localStorage.setItem('hotel_users', JSON.stringify(users)); return user; },
  loginUser(email, password) { const user = this.getUsers().find(u => u.email === email && u.password === password); if (!user) return { error: 'Credenciales incorrectas' }; const { password: _, ...safeUser } = user; localStorage.setItem('hotel_current_user', JSON.stringify(safeUser)); return safeUser; },
  getCurrentUser() { return JSON.parse(localStorage.getItem('hotel_current_user')); },
  logout() { localStorage.setItem('hotel_current_user', JSON.stringify(null)); },
  isAdmin() { const user = this.getCurrentUser(); return user && user.role === 'admin'; },
  isLoggedIn() { return !!this.getCurrentUser(); },
  getTestimonials() { return this.defaultTestimonials; }
};

DataStore.init();
