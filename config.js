// ============================================================================
// CONFIGURACIÓN DE TU TARJETA ELECTRÓNICA
// Edita solo este archivo para personalizar nombres, fechas, fotos y textos.
// ============================================================================

const TARJETA_CONFIG = {
  // 1. Nombres y fecha de inicio (YYYY-MM-DD)
  para: "Sofía",
  de: "Fede",
  pareja: "Sofía y Fede",
  fechaInicio: "2021-12-15",
  fechaTexto: "15 DE DICIEMBRE DE 2021",
  ciudadInicio: "Montevideo",

  // 2. Pantalla de bienvenida (Corazón)
  bienvenida: {
    frase: "Mi amor, en este día tengo un regalo único, diferente, para vos hecho con el corazón y todo mi amor",
    toquesNecesarios: 5,
  },

  // 3. Foto principal (Hero) y video/foto de cierre
  fotoPrincipal: "assets/1.gif",
  fotoCierre: "",
  videoCierre: "assets/cierre.mp4",

  // 4. Nuestra Canción
  cancion: {
    titulo: "De etapa en etapa",
    artista: "Por cada etapa de nuestro amor❤️",
    portada: "assets/0.jpeg",
    // Puedes poner un enlace a un .mp3/.mp4 local (ej: "assets/cancion.mp3") o URL
    audioUrl: "assets/Deetapaenetapa.mp3",
    spotifyUrl: "https://open.spotify.com/",
  },

  // 5. Galería de fotos (Carrusel)
  galeria: [
    {
      imagen: "assets/2.jpeg",
     // pie: "Nuestro lugar favorito",
    },
    {
      imagen: "assets/3.jpeg",
    // pie: "Momentos inolvidables",
    },
    {
      imagen: "assets/4.jpeg",
     // pie: "Noche especial",
    },
    {
      imagen: "assets/5.jpeg",
     // pie: "Abrazos que lo curan todo",
    },
    {
      imagen: "assets/6.jpeg",
     // pie: "Risas juntos",
    },
    { imagen: "assets/7.jpeg", pie: "Domingo juntos" },
    { imagen: "assets/8.jpeg", pie: "Viernes en el parque" },
    { imagen: "assets/9.jpeg", pie: "Mate, tortas y ella" },
    { imagen: "assets/10.jpeg", pie: "Mate, pizza y maratón" },
    { imagen: "assets/11.jpeg", pie: "Domingo de facturas" },
    { imagen: "assets/12.jpeg", pie: "Buenos días con tu compañía" },
    { imagen: "assets/13.jpeg", pie: "Atardecer en la playa" },
    { imagen: "assets/14.jpeg", pie: "Sonrisas juntos" },
    { imagen: "assets/15.jpeg", pie: "Nuestra magia" },
    { imagen: "assets/16.jpeg", pie: "Abrazo en el arco" },
    { imagen: "assets/17.jpeg", pie: "Beso en el Barrio Chino" },
    { imagen: "assets/18.jpeg", pie: "Selfie juntos" },
    { imagen: "assets/19.jpeg", pie: "Noche en el puente" },
    { imagen: "assets/20.jpeg", pie: "Jardín Japonés" },
    { imagen: "assets/21.jpeg", pie: "Paseo inolvidable" },
    { imagen: "assets/22.jpeg", pie: "Tarde al aire libre" },
    { imagen: "assets/23.jpeg", pie: "Brillos y risas" },
    { imagen: "assets/24.jpeg", pie: "Noche de fiesta" },
    { imagen: "assets/25.jpeg", pie: "Listos para salir" },
    { imagen: "assets/26.jpeg", pie: "Viaje y snacks" },
    { imagen: "assets/27.jpeg", pie: "Entre árboles" },
    { imagen: "assets/28.jpeg", pie: "Aventura en la cueva" },
    { imagen: "assets/29.jpeg", pie: "Calorcito junto al fuego" },
    { imagen: "assets/30.jpeg", pie: "Atardecer en las rocas" },
    { imagen: "assets/31.jpeg", pie: "Abrazados frente al mar" },
    { imagen: "assets/32.jpeg", pie: "Risas en el bosque" },
    { imagen: "assets/33.jpeg", pie: "Paseo en la naturaleza" },
    { imagen: "assets/34.jpeg", pie: "Momentos en el parque" },
    { imagen: "assets/35.jpeg", pie: "Sosteniéndote en mi man❤️o" },
    { imagen: "assets/36.jpeg", pie: "En el puente" },
  ],

  // 6. Carta de amor (cada elemento del arreglo es un párrafo)
  carta: [
    "Hola, mi amor.",
    "Si estás leyendo estas líneas, es porque hoy —en nuestros cinco años— quería darte algo que no se envuelve en papel ni se guarda en un cajón, sino un pedacito vivo de todo lo que somos.",
    "A veces me detengo a pensar en aquellos días de trabajo, entre bromas y esa picardía que sin darnos cuenta nos fue acercando. Quién me iba a decir que de cruzarnos cada día y animarnos a aquella primera cita iba a nacer la historia más importante de mi vida.",
    "En estos cinco años me regalaste mucho más que momentos lindos: me diste risas en los días grises, calma cuando todo apretaba y un hogar que no depende de cuatro paredes, porque mi casa siempre está donde estés vos. Compartimos mates, playas, viajes en barquito, escapadas entre sierras y también momentos que nos enseñaron a agarrarnos todavía más fuerte de la mano.",
    "Gracias por ser mi compañera, por creer en nosotros incluso cuando el camino se ponía cuesta arriba, por compartir tu ternura y tu familia conmigo, y por hacer que cualquier rincón se vuelva mi lugar favorito si estás ahí.",
    "No sé cuántas aventuras más nos esperan adelante, pero sí tengo una certeza que no cambia: quiero seguir coleccionando recuerdos, mates, viajes y sonrisas con vos, etapa tras etapa, toda la vida.",
    "Te amo muchísimo, Sofía. Ojalá dentro de muchos años volvamos a abrir esta tarjeta y sonriamos al ver lo lejos que llegamos sin soltarnos jamás.",
    "Siempre tuyo, con todo mi amor,\nFede ❤️",
  ],

  // 7. Línea del tiempo (Recuerdos)
  lineaTiempo: [
    {
      fecha: "SETIEMBRE – OCTUBRE DE 2021",
      titulo: "Donde nació la chispa y nuestras primeras citas",
      descripcion: "Entre turnos de limpieza y mantenimiento nos cruzábamos cada día, sin saber que ahí estaba naciendo el amor de mi vida. Entre broma y broma creció esa picardía que me tenía atrapado; nos pasamos los números y el 26 de octubre tuvimos nuestra primera cita en aquel apartamento prestado 🤫. Desde entonces, cada plaza y cada playa se volvieron nuestro refugio favorito.",
      imagen: "assets/8.jpeg",
    },
    {
      fecha: "15 DE DICIEMBRE DE 2021",
      titulo: "El día en que elegí caminar contigo",
      descripcion: "Ese día dejé de mirarte solo en el trabajo para elegirte como mi compañera de vida. Empezamos oficialmente esta historia sin imaginar lo inmenso que sería todo lo que construiríamos; hoy, cinco años después, te vuelvo a elegir con las mismas ganas del primer día.",
      imagen: "assets/13.jpeg",
    },
    {
      fecha: "FEBRERO DE 2024",
      titulo: "Nuestro primer viaje a Argentina",
      descripcion: "Cruzar el río en barquito contigo para nuestro primer viaje fuera del país fue pura magia. Verte brillar en aquel casamiento soñado vestidos de Harry Potter y caminar de tu mano por el Jardín Japonés me confirmó que, a tu lado, cualquier destino se vuelve inolvidable.",
      imagen: "assets/20.jpeg",
    },
    {
      fecha: "DICIEMBRE DE 2025",
      titulo: "Villa Serrana — Nuestro cuarto aniversario",
      descripcion: "Escaparnos a una cabaña entre las sierras para celebrar nuestros cuatro años fue un sueño hecho realidad. Entre la naturaleza, las miradas cómplices y nuestras noches resolviendo casos criminales juntos, me enamoré todavía más de tu risa y nuestra conexión.",
      imagen: "assets/29.jpeg",
    },
    {
      fecha: "FEBRERO DE 2026",
      titulo: "Otra vez en barquito, nuestro refugio en cabañas",
      descripcion: "Volvimos a cruzar en barquito rumbo a Argentina, esta vez con amigos y en unas vacaciones más extensas en cabañas. Aun rodeados de gente, encontrábamos la forma de aislarnos del resto, desconectar del mundo y sentirnos más unidos que nunca.",
      imagen: "assets/28.jpeg",
    },
    {
      fecha: "SETIEMBRE DE 2026",
      titulo: "Vacaciones en Rocha en familia",
      descripcion: "Qué hermoso fue compartir Rocha sumando a tu pequeña y a tu sobrino. Atravesar miedos juntos en aquel puente colgante y verte disfrutar esos días soleados sobre la arena me llenó el pecho de ternura por lo lindo que construimos.",
      imagen: "assets/33.jpeg",
    },
    {
      fecha: "DICIEMBRE DE 2026",
      titulo: "Sol, playa y calma en Piriápolis",
      descripcion: "Otro fin de semana perfecto para desconectarnos de todo y entregarnos al sol, la playa y la familia. Cada atardecer contigo me recuerda que mi lugar favorito siempre es donde estés tú.",
      imagen: "assets/31.jpeg",
    },
    {
      fecha: "15 DE DICIEMBRE DE 2026 — ACTUALIDAD",
      titulo: "Hoy celebramos cinco años juntos",
      descripcion: "Hoy te voy a robar la sonrisa más linda con esta sorpresa, trayendo nuestros recuerdos al presente y plasmando los muchísimos años que todavía nos quedan por vivir juntos. Felices cinco años, mi amor.",
      imagen: "assets/1.gif",
    },
  ],

  // 8. Mensaje de voz (desactivado y comentado; descomentar si se quiere usar)
  /*
  mensajeVoz: {
    audioUrl: "",
    duracionTexto: "0:02",
    subtitulo: "Te amo, mi amor. Gracias por todo.",
  },
  */

  // 9. Mapa de Nuestros Lugares
  lugares: [
    {
      numero: 1,
      titulo: "Montevideo — Donde empezó nuestra historia",
      fecha: "Octubre – Diciembre 2021",
      descripcion: "Entre nuestras charlas en el trabajo, nuestra primera cita del 26 de octubre en aquel apartamento prestado 🤫, y todas las plazas y playas donde me fui enamorando de ti.",
      ubicacion: "Montevideo, Uruguay",
      lat: -34.9011,
      lng: -56.1645,
    },
    {
      numero: 2,
      titulo: "Nuestra casita",
      fecha: "Feb 2023",
      descripcion: "Nuestro primer hogar juntos, donde cada rincón guarda un pedacito de nosotros.",
      ubicacion: "Capra, Montevideo",
      lat: -34.802734,
      lng: -56.118065,
    },
    {
      numero: 3,
      titulo: "Buenos Aires, Argentina",
      fecha: "Febrero de 2024",
      descripcion: "Nuestro primer viaje juntos a otro país: el barquito, el casamiento mágico de Harry Potter y caminar de tu mano por el Jardín Japonés.",
      ubicacion: "Jardín Japonés, Buenos Aires",
      lat: -34.5755,
      lng: -58.4093,
    },
    {
      numero: 4,
      titulo: "Villa Serrana",
      fecha: "Diciembre de 2025",
      descripcion: "Nuestro cuarto aniversario en cabaña, rodeados de naturaleza, abrazos y noches resolviendo casos criminales juntos.",
      ubicacion: "Villa Serrana, Lavalleja",
      lat: -34.3333,
      lng: -54.9833,
    },
    {
      numero: 5,
      titulo: "Argentina — Cabañas con amigos",
      fecha: "Febrero de 2026",
      descripcion: "Otra vez cruzando en barquito para unas vacaciones más largas en cabañas, desconectando del mundo contigo.",
      ubicacion: "Argentina",
      lat: -34.4251,
      lng: -58.5797,
    },
    {
      numero: 6,
      titulo: "Rocha",
      fecha: "Setiembre de 2026",
      descripcion: "Vacaciones inolvidables con tu pequeña y tu sobrino, superando miedos en el puente colgante y disfrutando el sol en la arena.",
      ubicacion: "Rocha, Uruguay",
      lat: -34.6580,
      lng: -54.1640,
    },
    {
      numero: 7,
      titulo: "Piriápolis",
      fecha: "Diciembre de 2026",
      descripcion: "Un fin de semana para desconectar del resto, rodeados de sol, playa, familia y tu sonrisa.",
      ubicacion: "Piriápolis, Maldonado",
      lat: -34.8629,
      lng: -55.2747,
    },
  ],

  // 10. Quiz Sorpresa (4 preguntas)
  quiz: [
    {
      pregunta: "¿Dónde fue nuestro primer beso?",
      opciones: [
        "En el trabajo 🪏🌿",
        "En un parque 🌲🌳",
        "En apartamento prestado 🏢🤫",
      ],
      correcta: 2,
    },
    {
      pregunta: "¿Dónde te propuse noviazgo?",
      opciones: [
        "Plaza 🌳",
        "Playa ⛱️",
        "Restaurante 🍽️",
      ],
      correcta: 0,
    },
    {
      pregunta: "¿Cuáles fueron regalos especiales?",
      opciones: [
        "Collar de astronautas 👩‍🚀👨‍🚀",
        "Pulseras de ancla y timón ⚓⛴️",
        "Anillos de corona 👑💍👑",
        "Todas las mencionadas ✨",
      ],
      correcta: 3,
    },
    {
      pregunta: "¿Cuál fue el momento en que supimos que esto iba en serio?",
      opciones: [
        "Desde el primer nalgazo 😈",
        "Cuando nos conocimos 🤝",
      ],
      correcta: 0,
    },
  ],

  // 11. Vale Especial Final
  vale: {
    titulo: "REGALO ESPECIAL",
    texto: "❤️ ¡Vale por una cena juntos, en el restaurante que tú elijas mi amor!.❤️",
  },
};
