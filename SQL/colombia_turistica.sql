-- ============================================================
--  COLOMBIA EXPERIENCIA TURÍSTICA — Base de Datos Completa
--  Compatible con XAMPP / MySQL / MariaDB
--  Importar en phpMyAdmin: Importar > seleccionar este archivo
-- ============================================================

CREATE DATABASE IF NOT EXISTS colombia_turistica
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE colombia_turistica;

-- ============================================================
-- TABLA: ciudades
-- ============================================================
CREATE TABLE ciudades (
  id          VARCHAR(20)  PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,
  slogan      VARCHAR(200),
  descripcion TEXT,
  emoji       VARCHAR(10),
  color       VARCHAR(10),
  imagen_url  TEXT,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO ciudades (id, nombre, slogan, descripcion, emoji, color, imagen_url) VALUES
('barranquilla',
 'Barranquilla',
 'La Puerta de Oro de Colombia',
 'Barranquilla es una ciudad vibrante y llena de alegría ubicada a orillas del río Magdalena. Conocida mundialmente por su Carnaval, declarado Patrimonio de la Humanidad por la UNESCO, esta ciudad caribeña es el epicentro de la cultura costeña colombiana.',
 '🎭', '#FF6B35',
 'https://media.istockphoto.com/id/1235753205/es/foto/calle-110-av-circunvalar-en-barranquilla-cerca-de-la-ventana-al-monumento-al-mundo.jpg?s=612x612&w=0&k=20&c=fQnhK1be4H0BS_6731skwWiELpz5O5PcQ2Lmb02UbsE='),

('cartagena',
 'Cartagena de Indias',
 'La Joya del Caribe Colombiano',
 'Cartagena de Indias es una ciudad mágica donde la historia colonial se mezcla con la modernidad. Sus murallas centenarias, calles empedradas, balcones floridos y la brisa del mar Caribe crean una atmósfera romántica e inolvidable.',
 '🏰', '#0077B6',
 'https://blog.properati.com.co/wp-content/uploads/2021/02/GettyImages-1148861090-1024x681.jpg'),

('santa-marta',
 'Santa Marta',
 'La Perla de América',
 'Santa Marta es la ciudad más antigua de Colombia, fundada en 1525. Rodeada por la majestuosa Sierra Nevada, las playas del Parque Tayrona y la Ciudad Perdida, ofrece una combinación única de historia, naturaleza y cultura indígena.',
 '🏔️', '#2D6A4F',
 'https://media.istockphoto.com/id/1266305627/es/foto/playa-en-santa-marta-colombia.jpg?s=612x612&w=0&k=20&c=OgocAqEulDhMJW_R7YnHLAYUHmNUEml_lDFxJ4VP-OM='),

('medellin',
 'Medellín',
 'La Ciudad de la Eterna Primavera',
 'Medellín, la capital de Antioquia, es una de las ciudades más innovadoras del mundo. Enclavada en el Valle de Aburrá, rodeada de montañas verdes y con un clima primaveral todo el año, combina modernidad, cultura y gastronomía excepcional.',
 '🌸', '#9B2335',
 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Medellin_1.jpg/1280px-Medellin_1.jpg');


-- ============================================================
-- TABLA: festividades
-- ============================================================
CREATE TABLE festividades (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  ciudad_id   VARCHAR(20) NOT NULL,
  nombre      VARCHAR(200) NOT NULL,
  emoji       VARCHAR(10),
  fecha       VARCHAR(100),
  descripcion TEXT,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ciudad_id) REFERENCES ciudades(id) ON DELETE CASCADE
);

INSERT INTO festividades (ciudad_id, nombre, emoji, fecha, descripcion) VALUES
-- Barranquilla
('barranquilla', 'Carnaval de Barranquilla',     '🎭', 'Febrero - Marzo',
 'El Carnaval de Barranquilla es la fiesta folclórica más importante de Colombia y el segundo carnaval más grande del mundo. Declarado Patrimonio de la Humanidad por la UNESCO en 2003.'),
('barranquilla', 'Festival de Orquestas',         '🎺', 'Durante el Carnaval (Febrero)',
 'Grandes orquestas de salsa, cumbia y vallenato compiten en el estadio Romelio Martínez. Una noche mágica de música en vivo.'),
('barranquilla', 'Festival del Mango',            '🥭', 'Mayo',
 'Celebración gastronómica que rinde homenaje al mango. Incluye degustaciones, concursos de recetas y shows musicales.'),

-- Cartagena
('cartagena',    'Fiestas de la Independencia',  '🇨🇴', '11 de Noviembre',
 'Conmemoran el 11 de noviembre de 1811. Desfiles, reinados populares, casetas bailables y el famoso Bando.'),
('cartagena',    'Festival Internacional de Cine de Cartagena (FICCI)', '🎬', 'Marzo',
 'El festival de cine más antiguo de Latinoamérica, fundado en 1960. Proyecciones, talleres y alfombras rojas en el centro histórico.'),
('cartagena',    'Festival Internacional de Música de Cartagena', '🎵', 'Enero',
 'Uno de los festivales de música clásica más importantes de América Latina. Artistas de talla mundial en iglesias coloniales y plazas.'),

-- Santa Marta
('santa-marta',  'Fiesta del Mar',               '🌊', 'Julio - Agosto',
 'La celebración más importante de Santa Marta. Desfiles náuticos, competencias acuáticas, reinados y conciertos en la playa.'),
('santa-marta',  'Festival de la Cumbia',         '💃', 'Junio',
 'Homenaje al ritmo ancestral de la cumbia. Grupos de danza, comparsas y orquestas llenan las calles de tradición.'),
('santa-marta',  'Festival de la Sierra',         '⛰️', 'Octubre',
 'Celebra la riqueza cultural de la Sierra Nevada. Muestras artesanales, rituales indígenas y caminatas ecológicas.'),

-- Medellín
('medellin',     'Feria de las Flores',           '🌺', 'Agosto (primera semana)',
 'El evento cultural más emblemático de Medellín. El icónico Desfile de Silleteros, Patrimonio Cultural de la Nación. 10 días de festividades.'),
('medellin',     'Alumbrados Navideños',          '✨', 'Diciembre - Enero',
 'Espectacular exhibición de luces que transforma el río Medellín. Reconocida por National Geographic como uno de los mejores del mundo.'),
('medellin',     'Festival Internacional de Tango','🕺', 'Junio',
 'Medellín es la capital del tango fuera de Argentina. Milongas, conciertos, clases de baile y homenaje a Carlos Gardel.');


-- ============================================================
-- TABLA: habitaciones
-- ============================================================
CREATE TABLE habitaciones (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  ciudad_id   VARCHAR(20)  NOT NULL,
  tipo        VARCHAR(100) NOT NULL,
  precio      DECIMAL(10,2) NOT NULL,
  descripcion TEXT,
  imagen_url  TEXT,
  capacidad   INT DEFAULT 2,
  tamanio_m2  INT,
  rating      DECIMAL(2,1),
  resenas     INT DEFAULT 0,
  disponible  TINYINT(1) DEFAULT 1,
  badge       VARCHAR(50),
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ciudad_id) REFERENCES ciudades(id) ON DELETE CASCADE
);

INSERT INTO habitaciones (ciudad_id, tipo, precio, descripcion, imagen_url, capacidad, tamanio_m2, rating, resenas, disponible, badge) VALUES
('barranquilla', 'Suite Carnaval', 280.00,
 'Suite temática inspirada en el Carnaval de Barranquilla con decoración colorida, arte local y vista al río Magdalena. Incluye kit de bienvenida con dulces costeños.',
 'https://www.sitesbarranquilla.com/uploads/galeriahabitaciones/DSC_3038-HDR-Editar_1_VpG4njt.jpg',
 4, 65, 4.8, 156, 1, 'Carnaval'),

('barranquilla', 'Habitación Costeña', 110.00,
 'Cómoda habitación con esencia caribeña, colores cálidos y todas las amenidades para disfrutar la brisa del Caribe colombiano.',
 'https://images.trvl-media.com/lodging/5000000/4250000/4245100/4245093/9d6248a8.jpg?impolicy=fcrop&w=1200&h=800&quality=medium',
 2, 30, 4.5, 234, 1, 'Popular'),

('cartagena', 'Suite Colonial Amurallada', 420.00,
 'Lujosa suite en una casona colonial restaurada dentro de la ciudad amurallada. Techos altos, balcón con vista a la plaza, muebles de época y piscina privada.',
 'https://a0.muscache.com/im/pictures/hosting/Hosting-799223070929158906/original/e737318b-98bb-46e5-83c6-9f7563ce56e1.jpeg',
 3, 75, 4.9, 189, 1, 'Premium'),

('cartagena', 'Habitación Bocagrande', 180.00,
 'Moderna habitación frente al mar en el sector de Bocagrande. Disfruta de la playa, la brisa marina y la vida nocturna desde tu ventana.',
 'https://content.r9cdn.net/himg/18/27/60/expedia_group-2643971-89bb16-854110.jpg',
 2, 35, 4.6, 312, 1, 'Vista al mar'),

('santa-marta', 'Eco-Lodge Sierra Nevada', 350.00,
 'Cabaña ecológica de lujo con vista a la Sierra Nevada. Construida con materiales sostenibles y rodeada de naturaleza virgen.',
 'https://www.uniquecolombia.com/wp-content/uploads/2013/02/habitacion-caba%C3%B1as-lujosas-santa-marta.jpg',
 4, 55, 4.8, 145, 1, 'Eco'),

('santa-marta', 'Habitación Tayrona', 140.00,
 'Habitación acogedora con decoración inspirada en la cultura Tayrona. Cerca del Parque Nacional Tayrona y las mejores playas de Santa Marta.',
 'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTA4MDM2NDQyMzQ0NzMwOTA2Ng==/original/247419af-d793-4d9b-bc26-8bdb762c22f4.png',
 2, 28, 4.4, 278, 1, 'Naturaleza'),

('medellin', 'Suite Primaveral El Poblado', 300.00,
 'Espectacular suite en El Poblado con vista panorámica al valle de Medellín. Decoración moderna, terraza con jardín vertical y acceso a rooftop bar.',
 'https://b2809329.smushcdn.com/2809329/wp-content/uploads/2026/01/WhatsApp-Image-2024-12-12-at-14.54.15-2-400x250.jpeg?lossy=1&strip=1&webp=1',
 3, 60, 4.9, 201, 1, 'Lujo'),

('medellin', 'Habitación Paisa', 95.00,
 'Acogedora habitación con encanto paisa, ubicada en el corazón de Medellín. Acceso fácil al Metro y a los principales atractivos de la ciudad.',
 'https://r-xx.bstatic.com/xdata/images/hotel/608x352/552157645.webp?k=168dc8c97089db5b869dbc897c176f4b4e27564590f4b32723a5cbfac3d516fd&o=',
 2, 25, 4.5, 356, 1, 'Económica');


-- ============================================================
-- TABLA: amenidades_habitacion
-- ============================================================
CREATE TABLE amenidades_habitacion (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  habitacion_id   INT NOT NULL,
  amenidad        VARCHAR(100) NOT NULL,
  FOREIGN KEY (habitacion_id) REFERENCES habitaciones(id) ON DELETE CASCADE
);

INSERT INTO amenidades_habitacion (habitacion_id, amenidad) VALUES
(1, '🎭 Decoración carnaval'), (1, '🌊 Vista al río'),     (1, '📺 Smart TV 55"'),
(1, '🍷 Minibar'),             (1, '☕ Cafetera'),          (1, '📶 WiFi'),
(2, '❄️ Aire acondicionado'),  (2, '📶 WiFi gratis'),       (2, '📺 TV 42"'),         (2, '☕ Cafetera'),
(3, '🏰 Centro histórico'),    (3, '🌊 Vista a la plaza'),  (3, '🏊 Piscina privada'),
(3, '🍷 Minibar premium'),     (3, '📺 Smart TV'),          (3, '🧖 Spa'),
(4, '🏖️ Frente al mar'),       (4, '❄️ A/C'),               (4, '📶 WiFi'),           (4, '📺 Smart TV'), (4, '☕ Cafetera'),
(5, '🌿 Eco-friendly'),        (5, '🏔️ Vista Sierra Nevada'),(5, '🐦 Avistamiento de aves'),
(5, '🍳 Cocina'),              (5, '📶 WiFi'),              (5, '🧘 Yoga deck'),
(6, '🏖️ Cerca a Tayrona'),     (6, '❄️ A/C'),               (6, '📶 WiFi'),           (6, '📺 TV'), (6, '🚿 Agua caliente'),
(7, '🌸 Jardín vertical'),     (7, '🏙️ Vista al valle'),    (7, '🍸 Rooftop bar'),
(7, '📺 Smart TV 55"'),        (7, '☕ Cafetera premium'),   (7, '📶 WiFi'),
(8, '🚇 Cerca al Metro'),      (8, '❄️ A/C'),               (8, '📶 WiFi'),           (8, '📺 TV'), (8, '☕ Café de bienvenida');


-- ============================================================
-- TABLA: tours
-- ============================================================
CREATE TABLE tours (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  ciudad_id   VARCHAR(20)  NOT NULL,
  nombre      VARCHAR(200) NOT NULL,
  descripcion TEXT,
  precio      DECIMAL(10,2) NOT NULL,
  imagen_url  TEXT,
  duracion    VARCHAR(50),
  dificultad  ENUM('Fácil','Moderada','Alta') DEFAULT 'Fácil',
  categoria   VARCHAR(50),
  max_personas INT DEFAULT 15,
  rating      DECIMAL(2,1),
  resenas     INT DEFAULT 0,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ciudad_id) REFERENCES ciudades(id) ON DELETE CASCADE
);

INSERT INTO tours (ciudad_id, nombre, descripcion, precio, imagen_url, duracion, dificultad, categoria, max_personas, rating, resenas) VALUES
('barranquilla', 'Experiencia Carnaval VIP',
 'Vive el Carnaval de Barranquilla como un local. Acceso VIP a la Batalla de Flores, palcos exclusivos, disfraces típicos incluidos y guía experto en cultura carnavalera.',
 120.00, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRHVntUwt4H3nmj1Yp8c8bAmA_RRtYPyg5oA&s',
 '8 horas', 'Fácil', 'Cultural', 15, 4.9, 189),

('barranquilla', 'Ruta Gastronómica Costeña',
 'Descubre los sabores auténticos de Barranquilla: butifarra, arepa de huevo, jugo de corozo, ceviche y fritos costeños en los mejores puestos y restaurantes locales.',
 55.00, 'https://www.semana.com/resizer/J2QMSyL4_3JQHZzaQDk18x48o2Y=/arc-anglerfish-arc2-prod-semana/public/V5BBZUSJONDH7G5OKIVKHYS7MA.jpg',
 '4 horas', 'Fácil', 'Gastronómico', 12, 4.7, 234),

('cartagena', 'Tour Ciudad Amurallada',
 'Camina por 500 años de historia. Visita el Castillo San Felipe, las murallas, la Torre del Reloj, las coloridas calles de Getsemaní y descubre las leyendas de la Cartagena colonial.',
 65.00, 'https://media-cdn.tripadvisor.com/media/photo-s/18/c8/34/06/city-tour-excursion-en.jpg',
 '5 horas', 'Fácil', 'Cultural', 20, 4.8, 456),

('cartagena', 'Islas del Rosario en Catamarán',
 'Navega en catamarán hasta las paradisíacas Islas del Rosario. Snorkeling en arrecifes de coral, almuerzo con mariscos frescos y relax en playas de arena blanca.',
 95.00, 'https://viajeserviexpress.com/wp-content/uploads/catamaran-en-cartagena-scaled.jpeg',
 '8 horas', 'Fácil', 'Acuático', 25, 4.9, 378),

('santa-marta', 'Parque Tayrona Aventura',
 'Explora el Parque Nacional Tayrona. Caminata por la selva hasta las playas vírgenes de Cabo San Juan con guía indígena.',
 75.00, 'https://luxuryatlantistour.com/wp-content/uploads/2021/03/naranjo8.jpg',
 '10 horas', 'Moderada', 'Aventura', 12, 4.9, 523),

('santa-marta', 'Ciudad Perdida Trek (4 días)',
 'La caminata más épica de Colombia. 4 días a través de la selva hasta la misteriosa Ciudad Perdida (Teyuna), construida 650 años antes que Machu Picchu.',
 350.00, 'https://turcol.co/wp-content/uploads/2020/12/Lost-city-trek-6.png',
 '4 días', 'Alta', 'Aventura', 8, 4.9, 312),

('medellin', 'Tour Silletero y Flores',
 'Visita la finca de un silletero en Santa Elena, aprende a armar una silleta tradicional, recorre los viveros de flores y degusta comida paisa auténtica.',
 70.00, 'https://medellinguru.com/wp-content/uploads/2024/08/Finca-El-Pensamiento-Photo-by-Finca-Silletera-El-Pensamiento.webp',
 '6 horas', 'Fácil', 'Cultural', 10, 4.8, 267),

('medellin', 'Comuna 13: Arte y Transformación',
 'Descubre la increíble transformación de la Comuna 13 a través de su arte urbano, escaleras eléctricas y la historia de resiliencia de sus habitantes.',
 40.00, 'https://media.tacdn.com/media/attractions-splice-spp-674x446/17/06/32/e8.jpg',
 '3 horas', 'Fácil', 'Cultural', 15, 4.9, 489);


-- ============================================================
-- TABLA: incluye_tour
-- ============================================================
CREATE TABLE incluye_tour (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  tour_id  INT NOT NULL,
  item     VARCHAR(150) NOT NULL,
  FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE CASCADE
);

INSERT INTO incluye_tour (tour_id, item) VALUES
(1,'Palco VIP'),(1,'Disfraz típico'),(1,'Comida caribeña'),(1,'Guía experto'),(1,'Transporte'),(1,'Fotos profesionales'),
(2,'Degustación de 8 platos'),(2,'Bebidas típicas'),(2,'Guía gastronómico'),(2,'Recetario digital'),
(3,'Guía historiador'),(3,'Entrada al Castillo'),(3,'Coctel de bienvenida'),(3,'Fotos'),(3,'Mapa histórico'),
(4,'Catamarán privado'),(4,'Snorkeling'),(4,'Almuerzo de mariscos'),(4,'Barra libre'),(4,'Música en vivo'),
(5,'Guía indígena'),(5,'Entrada al parque'),(5,'Almuerzo'),(5,'Transporte'),(5,'Seguro'),
(6,'Guías certificados'),(6,'Comidas completas'),(6,'Hamacas/camping'),(6,'Permisos'),(6,'Seguro aventura'),
(7,'Finca silletera'),(7,'Taller de silleta'),(7,'Almuerzo paisa'),(7,'Transporte'),(7,'Flores para llevar'),
(8,'Guía local de la comuna'),(8,'Show de hip-hop'),(8,'Grafiti interactivo'),(8,'Snacks locales');


-- ============================================================
-- TABLA: usuarios
-- ============================================================
CREATE TABLE usuarios (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  nombre        VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  rol           ENUM('admin','cliente') DEFAULT 'cliente',
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contraseña admin123 (en producción usar password_hash de PHP)
INSERT INTO usuarios (nombre, email, password_hash, rol) VALUES
('Administrador', 'admin@colombiaturistica.co', MD5('admin123'), 'admin');


-- ============================================================
-- TABLA: reservas
-- ============================================================
CREATE TABLE reservas (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id      INT NOT NULL,
  tipo            ENUM('habitacion','tour') NOT NULL,
  habitacion_id   INT DEFAULT NULL,
  tour_id         INT DEFAULT NULL,
  fecha_inicio    DATE NOT NULL,
  fecha_fin       DATE DEFAULT NULL,
  personas        INT DEFAULT 1,
  total           DECIMAL(10,2) NOT NULL,
  estado          ENUM('pendiente','confirmada','cancelada','completada') DEFAULT 'pendiente',
  notas           TEXT,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id)    REFERENCES usuarios(id),
  FOREIGN KEY (habitacion_id) REFERENCES habitaciones(id),
  FOREIGN KEY (tour_id)       REFERENCES tours(id)
);


-- ============================================================
-- TABLA: testimonios
-- ============================================================
CREATE TABLE testimonios (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,
  ubicacion   VARCHAR(100),
  texto       TEXT NOT NULL,
  rating      INT DEFAULT 5,
  iniciales   VARCHAR(5),
  activo      TINYINT(1) DEFAULT 1,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO testimonios (nombre, ubicacion, texto, rating, iniciales) VALUES
('María González', 'Ciudad de México',
 'El Carnaval de Barranquilla fue la experiencia más colorida de mi vida. El tour VIP nos dio acceso a todo, ¡increíble! La cultura costeña es pura alegría.',
 5, 'MG'),
('Carlos Rodríguez', 'Buenos Aires',
 'Cartagena nos robó el corazón. Dormir en la ciudad amurallada y navegar a las Islas del Rosario fue un sueño. La comida, la historia, todo perfecto.',
 5, 'CR'),
('Ana Martínez', 'Madrid',
 'La Ciudad Perdida en Santa Marta superó a Machu Picchu. 4 días de Trek intenso pero la recompensa es indescriptible. Y la Feria de las Flores en Medellín, ¡espectacular!',
 5, 'AM');


-- ============================================================
-- VISTAS ÚTILES
-- ============================================================

-- Vista: tours con nombre de ciudad
CREATE VIEW vista_tours AS
SELECT t.id, c.nombre AS ciudad, t.nombre, t.precio, t.duracion,
       t.dificultad, t.categoria, t.rating, t.resenas, t.imagen_url
FROM tours t
JOIN ciudades c ON t.ciudad_id = c.id;

-- Vista: habitaciones con nombre de ciudad
CREATE VIEW vista_habitaciones AS
SELECT h.id, c.nombre AS ciudad, h.tipo, h.precio, h.capacidad,
       h.tamanio_m2, h.rating, h.resenas, h.disponible, h.badge, h.imagen_url
FROM habitaciones h
JOIN ciudades c ON h.ciudad_id = c.id;

-- Vista: reservas completas
CREATE VIEW vista_reservas AS
SELECT r.id, u.nombre AS usuario, u.email,
       r.tipo, r.fecha_inicio, r.fecha_fin,
       r.personas, r.total, r.estado,
       h.tipo AS habitacion,
       t.nombre AS tour
FROM reservas r
JOIN usuarios u ON r.usuario_id = u.id
LEFT JOIN habitaciones h ON r.habitacion_id = h.id
LEFT JOIN tours t ON r.tour_id = t.id;


-- ============================================================
-- FIN DEL SCRIPT
-- ============================================================