export type AdventCategory = 'amor' | 'personaje' | 'recuerdo' | 'video';

export interface AdventDay {
  day: number;
  title: string;
  subtitle: string;
  message: string;
  closingNote: string;
  category: AdventCategory;
  characterName?: string;
  mediaType: 'image' | 'video';
  mediaSrc: string;
  posterSrc?: string;
  secondaryImage?: string;
  interactivePrompt: string;
  themeAccent: 'cranberry' | 'pine' | 'gold' | 'crimson';
  featured?: boolean;
}

export interface IntroScene {
  id: string;
  eyebrow: string;
  headline: string;
  caption: string;
  durationMs: number;
  mediaType: 'image' | 'video';
  mediaSrc: string;
  objectPosition?: string;
  motion: 'zoom-in' | 'zoom-out';
  accent: string;
}

export interface VideoMemory {
  id: string;
  title: string;
  note: string;
  src: string;
  durationLabel: string;
  tag: string;
}

// Verified high-resolution local assets
export const ASSETS = {
  // Custom comic illustrations of Joel & Geovanna
  comicSiempre: '/assets/aistudio/B3CB8672-8320-41F9-8FE0-481F179D49FC_781ceed6.png',
  comicConexion: '/assets/aistudio/F802C503-4B4E-4528-A5BD-BE473546FB8A_ed92e4d6.png',

  // Christmas Marvel & Spider-Man characters
  spideyDrawingSanta: '/assets/aistudio/IMG_1084_21a3aab1.jpeg',
  spideySantaGifts: '/assets/aistudio/IMG_1085_53d29e59.jpeg',
  spideyWinkSanta: '/assets/aistudio/IMG_1086_44c812ca.jpeg',
  spideyElevator: '/assets/aistudio/IMG_1087_37ecc151.jpeg',
  spideyComicSanta: '/assets/aistudio/IMG_1088_fc59538e.jpeg',
  spideyUpsideDown: '/assets/aistudio/IMG_1089_909dfe6f.jpeg',
  spideyCameraSnow: '/assets/aistudio/IMG_1090_48a19f1f.jpeg',
  deadpoolChristmas: '/assets/aistudio/IMG_1091_b3d31e30.jpeg',
  legoSpideySanta: '/assets/aistudio/IMG_1092_7ad5d60f.jpeg',
  drStrangeChristmas: '/assets/aistudio/IMG_1093_05deffcf.jpeg',
  drDoomCat: '/assets/aistudio/IMG_1094_0152c697.jpeg',
  milesAndGwen: '/assets/aistudio/IMG_0739_19784a51.jpeg',
  spideyRedHood: '/assets/aistudio/IMG_0740_1306b566.jpeg',
  spideyAesthetic: '/assets/aistudio/IMG_0743_5f654aa2.jpeg',

  // Joel photos
  joelSpiderBoy: '/assets/aistudio/192322f9-6f89-4cd6-99dd-2bdb183389fc_6da5c316.jpeg',
  joelMaskPhoto: '/assets/aistudio/ea604bc5-e64c-41bc-b4fe-69c302718ae4_7a99b4be.jpeg',
  joelRedLight: '/assets/aistudio/304f68d3-192b-49f2-b0c0-da23ca99dc80_634fcc4c.jpeg',
  joelNightBlue: '/assets/aistudio/d46490a7-97ef-4a79-905d-474e842fd808_a11709a3.jpeg',
  joelNightSmile: '/assets/aistudio/874b9be7-9257-49b2-ae91-96714ba7263e_effc5c77.jpeg',
  joelGoofyCloseup: '/assets/aistudio/058163e9-ec8a-4ffc-88e8-05bcb554aaad_8c3cbc01.jpeg',
  joelThumbsUp: '/assets/aistudio/4f807ee6-48c8-4b27-831f-296e43aadbab_8549d46b.jpeg',
  joelSpainMirror: '/assets/aistudio/9efd9c5f-a1ba-4e14-92fd-250471daeffd_865d6704.jpeg',
  joelSpainSmile: '/assets/aistudio/cd7a6988-c999-43f4-b00b-1438639ddba7_b83b1a50.jpeg',
  joelEcuadorMirror: '/assets/aistudio/f31307ad-d5c2-408d-9265-c64d97eef0cd_f9f99af3.jpeg',
  joelHeavenlyMirror: '/assets/aistudio/8eb79308-0712-4c92-952e-aead9b6437c8_0449e89f.jpeg',

  // Joel videos (all H.264)
  vidHeart: '/assets/aistudio/12d716ad-766d-4e73-abe5-be58530a146b_16ECF4F4-0348-45C3-9A27-3988CF608589_remux_2cb32fdb.mp4',
  vidKiss: '/assets/aistudio/8445be4d-65a9-4170-9c44-cc79f98550e9_370a01fd.mov',
  vidMorirAmor: '/assets/aistudio/e2411012-d66a-412c-8e8a-971d7f66ae01_c85aa443.mov',
  vidWorkshop: '/assets/aistudio/4641cae6-ea75-4698-9ea2-cf41b009a066_a66c1504.mov',
  vidMirrorSalute: '/assets/aistudio/053e4f93-39e3-4ee6-ba15-dedbc0157ee9_66f801f5.mov',
  vidDarkSmile: '/assets/aistudio/3e8063aa-e877-40ce-bcd2-8e1df580d94d_b5500f7f.mov',
  vidSpideyMask: '/assets/aistudio/659f8fd0-521d-4898-b6b5-6aae96e2830b_ce180220.mov',
  vidBaldFilter: '/assets/aistudio/a870084c-8345-4473-a551-906a4bfcd8ab_8bd814bf.mov',
  vidBlueShirt: '/assets/aistudio/c97c0166-63cd-4165-8d0e-60866a5ae28b_04313400.mov',
  vidGrandpaFilter: '/assets/aistudio/7ff45ce8-a13f-4f6f-a168-f4aeff469e78_fa96022b.mov',
  vidNightChelsea: '/assets/aistudio/6bfdaac0-69e7-42c1-bf4f-f9c71b782084_01876c1f.mov',
};

export const INTRO_SCENES: IntroScene[] = [
  {
    id: 'scene-1',
    eyebrow: 'Una vela encendida por ti',
    headline: 'Para mi persona favorita, Joel',
    caption: 'Entre luces de Navidad, música suave y todos los universos posibles... te encontré a ti.',
    durationMs: 5500,
    mediaType: 'image',
    mediaSrc: ASSETS.spideyRedHood,
    objectPosition: 'center center',
    motion: 'zoom-in',
    accent: '#C81D3A',
  },
  {
    id: 'scene-2',
    eyebrow: 'Dos universos, una conexión',
    headline: 'A veces, la vida nos sorprende bonito',
    caption: 'Desde que llegaste, mis días tienen otro color, otra risa y mil motivos más para agradecerte.',
    durationMs: 6000,
    mediaType: 'image',
    mediaSrc: ASSETS.comicConexion,
    objectPosition: 'center top',
    motion: 'zoom-out',
    accent: '#E6BE73',
  },
  {
    id: 'scene-3',
    eyebrow: 'Mi corazón en tus manos',
    headline: 'Te quiero más de lo que imaginas',
    caption: 'Me encanta tu forma de ser, lo tierno que eres conmigo y cada gesto tuyo que me enamora más.',
    durationMs: 6500,
    mediaType: 'video',
    mediaSrc: ASSETS.vidHeart,
    objectPosition: 'center 25%',
    motion: 'zoom-in',
    accent: '#C81D3A',
  },
  {
    id: 'scene-4',
    eyebrow: 'Mi notificación favorita',
    headline: 'Tu saludo me alegra el alma',
    caption: 'No importa la hora ni lo largo del día, verte aparecer me devuelve la calma y la sonrisa al instante.',
    durationMs: 5200,
    mediaType: 'video',
    mediaSrc: ASSETS.vidMirrorSalute,
    objectPosition: 'center center',
    motion: 'zoom-out',
    accent: '#E6BE73',
  },
  {
    id: 'scene-5',
    eyebrow: 'Mi superhéroe favorito',
    headline: 'Amo tus locuras y tu esencia',
    caption: 'Aunque te pongas la máscara, te reconozco al segundo: eres el chico más lindo de todo mi universo.',
    durationMs: 4800,
    mediaType: 'video',
    mediaSrc: ASSETS.vidSpideyMask,
    objectPosition: 'center center',
    motion: 'zoom-in',
    accent: '#C81D3A',
  },
  {
    id: 'scene-6',
    eyebrow: 'Morir de amor contigo',
    headline: 'Me tienes completamente enamorada',
    caption: 'Tus risas, tus caras serias y tu vibra bonita hacen que cada instante contigo se sienta mágico.',
    durationMs: 5500,
    mediaType: 'video',
    mediaSrc: ASSETS.vidMorirAmor,
    objectPosition: 'center 25%',
    motion: 'zoom-out',
    accent: '#E6BE73',
  },
  {
    id: 'scene-7',
    eyebrow: 'Bajo las luces de la noche',
    headline: 'Tus ojos son mi lugar seguro',
    caption: 'Me quedaría mirándote en silencio horas enteras, agradeciendo tener a alguien tan noble junto a mí.',
    durationMs: 5500,
    mediaType: 'video',
    mediaSrc: ASSETS.vidNightChelsea,
    objectPosition: 'center 25%',
    motion: 'zoom-in',
    accent: '#C81D3A',
  },
  {
    id: 'scene-8',
    eyebrow: 'Un besito para siempre',
    headline: 'Eres mi regalo más bonito',
    caption: 'No necesito nada bajo el árbol si tengo tu cariño. Gracias por existir y por hacerme tan feliz.',
    durationMs: 5000,
    mediaType: 'video',
    mediaSrc: ASSETS.vidKiss,
    objectPosition: 'center 30%',
    motion: 'zoom-out',
    accent: '#E6BE73',
  },
  {
    id: 'scene-9',
    eyebrow: 'Con todo mi corazón',
    headline: 'Te amo demasiado, Joel',
    caption: 'Feliz Navidad, mi vida. Preparé 24 sorpresas llenas de amor, risas y recuerdos solo para ti. — Geovanna',
    durationMs: 7500,
    mediaType: 'image',
    mediaSrc: ASSETS.comicSiempre,
    objectPosition: 'center center',
    motion: 'zoom-in',
    accent: '#E6BE73',
  },
];

export const ADVENT_DAYS: AdventDay[] = [
  {
    day: 1,
    title: 'Dos universos, una conexión',
    subtitle: 'El inicio de todo lo bonito',
    message:
      'Si existieran un millón de universos como en las pelis de Spider-Man, estoy segura de que en cada uno te volvería a elegir a ti, Joel. No es casualidad haber coincidido; eres la parte más bonita de mi historia.',
    closingNote: 'Con todo mi corazón, Geovanna.',
    category: 'amor',
    characterName: 'Miles & Gwen',
    mediaType: 'image',
    mediaSrc: ASSETS.comicConexion,
    interactivePrompt: 'Guardarte en mi universo',
    themeAccent: 'cranberry',
    featured: true,
  },
  {
    day: 2,
    title: 'Mi corazón hecho gesto',
    subtitle: 'Ese video que nunca me canso de ver',
    message:
      'Cada vez que veo este video tuyo haciendo un corazón, me derrito de nuevo. Tienes una forma tan linda y genuina de querer que me haces sentir la persona más afortunada del mundo.',
    closingNote: 'Guarda este beso de vuelta.',
    category: 'video',
    mediaType: 'video',
    mediaSrc: ASSETS.vidHeart,
    posterSrc: ASSETS.joelEcuadorMirror,
    interactivePrompt: 'Devolver el corazón',
    themeAccent: 'gold',
  },
  {
    day: 3,
    title: 'Tu Spidey navideño',
    subtitle: 'Cuidándote desde las alturas',
    message:
      'Nuestro amigable vecino Spider-Man te trae hoy un recordatorio: nunca dudes de lo valioso, fuerte y especial que eres. Cuando el mundo se sienta pesado, aquí estoy yo para sostenerte siempre.',
    closingNote: 'Un abrazo gigante para ti.',
    category: 'personaje',
    characterName: 'Spider-Man Navideño',
    mediaType: 'image',
    mediaSrc: ASSETS.spideySantaGifts,
    interactivePrompt: 'Recibir tu regalo',
    themeAccent: 'pine',
  },
  {
    day: 4,
    title: 'El más guapo del espejo',
    subtitle: 'Confesión número 4',
    message:
      'Te confieso algo: a veces me quedo mirando tus fotos más tiempo del que debería porque simplemente no supero lo lindo que eres. Y encima tienes esa vibra que me encanta.',
    closingNote: 'Eres puro encanto, amor.',
    category: 'recuerdo',
    mediaType: 'image',
    mediaSrc: ASSETS.joelSpainSmile,
    interactivePrompt: 'Mandarte un piropo',
    themeAccent: 'cranberry',
  },
  {
    day: 5,
    title: 'Hechizo de Navidad',
    subtitle: 'Hasta Doctor Strange lo confirma',
    message:
      'Doctor Strange miró 14 millones de futuros posibles esta Navidad y en todos nosotros terminamos riendo juntos, abrazándonos fuerte y celebrando la suerte de tenernos.',
    closingNote: 'Magia pura contigo.',
    category: 'personaje',
    characterName: 'Doctor Strange',
    mediaType: 'image',
    mediaSrc: ASSETS.drStrangeChristmas,
    interactivePrompt: 'Abrir portal de abrazos',
    themeAccent: 'pine',
  },
  {
    day: 6,
    title: 'Un besito de buenas noches',
    subtitle: 'Para dormir feliz',
    message:
      'No importa lo largo o cansado que haya sido el día, un video tuyo así me reinicia el alma por completo. Gracias por sacarme una sonrisa incluso cuando estoy muriendo de sueño.',
    closingNote: 'Descansa lindo, mi amor.',
    category: 'video',
    mediaType: 'video',
    mediaSrc: ASSETS.vidKiss,
    posterSrc: ASSETS.joelGoofyCloseup,
    interactivePrompt: 'Atrapar el beso',
    themeAccent: 'gold',
  },
  {
    day: 7,
    title: 'Noche de pelis contigo',
    subtitle: 'Mi plan favorito del mundo',
    message:
      'Mi plan perfecto de Navidad siempre es sencillo: películas de Marvel o lo que tú quieras, comida rica, abrazos infinitos y cero interrupciones. Contigo hasta el plan más simple se vuelve inolvidable.',
    closingNote: 'Siempre quiero compartir mi tiempo contigo.',
    category: 'amor',
    mediaType: 'image',
    mediaSrc: ASSETS.spideyElevator,
    characterName: 'Spider-Man',
    interactivePrompt: 'Mandar un abrazo grande',
    themeAccent: 'cranberry',
  },
  {
    day: 8,
    title: 'La definición de raro y bonito',
    subtitle: 'Aesthetic arácnido',
    message:
      'Me encanta que compartamos gustos, locuras y hasta los detalles más pequeños. Eres exactamente ese tipo de persona que aparece una sola vez en la vida y te cambia todo para mejor.',
    closingNote: 'Te quiero demasiado.',
    category: 'personaje',
    characterName: 'Collage Spider-Man',
    mediaType: 'image',
    mediaSrc: ASSETS.spideyAesthetic,
    interactivePrompt: 'Conectar nuestra red',
    themeAccent: 'gold',
  },
  {
    day: 9,
    title: 'Tu faceta de superhéroe',
    subtitle: 'Identidad secreta descubierta',
    message:
      'Aunque te pongas la máscara, yo siempre te reconozco al instante: por tus ojos, tu manera de moverte y ese cariño tan tuyo que nadie más tiene.',
    closingNote: 'Mi Peter Parker favorito.',
    category: 'video',
    mediaType: 'video',
    mediaSrc: ASSETS.vidSpideyMask,
    posterSrc: ASSETS.joelMaskPhoto,
    interactivePrompt: 'Aplaudir al héroe',
    themeAccent: 'cranberry',
  },
  {
    day: 10,
    title: 'Caos navideño con Deadpool',
    subtitle: 'Porque también nos reímos de todo',
    message:
      'Si nuestra relación fuera una escena de Navidad, tendría un poco de ternura de película y un mucho de risa absurda estilo Deadpool. ¡Gracias por hacerme reír tanto hasta que me duele la barriga!',
    closingNote: 'Hasta Wolverine sabe que somos el mejor equipo.',
    category: 'personaje',
    characterName: 'Deadpool & Wolverine',
    mediaType: 'image',
    mediaSrc: ASSETS.deadpoolChristmas,
    interactivePrompt: 'Soltar una carcajada',
    themeAccent: 'pine',
  },
  {
    day: 11,
    title: 'Promesa en el tiempo',
    subtitle: 'Hasta cuando estemos viejitos',
    message:
      'Vi este video con el filtro de viejito y solo pensé una cosa: ojalá la vida nos permita seguir riéndonos juntos exactamente así cuando ya tengamos canas de verdad y muchos recuerdos más.',
    closingNote: 'Contigo hasta viejitos.',
    category: 'video',
    mediaType: 'video',
    mediaSrc: ASSETS.vidGrandpaFilter,
    posterSrc: ASSETS.joelThumbsUp,
    interactivePrompt: 'Firmar esta promesa',
    themeAccent: 'gold',
  },
  {
    day: 12,
    title: 'Mitad del camino',
    subtitle: 'Ya somos la mitad de diciembre',
    message:
      'Hoy quiero darte las gracias en voz alta: gracias por escucharme, por entenderme, por tenerme paciencia y por quererme tan bonito. Contigo los días difíciles se hacen ligeros.',
    closingNote: 'Eres mi paz, Joel.',
    category: 'recuerdo',
    mediaType: 'image',
    mediaSrc: ASSETS.joelSpiderBoy,
    interactivePrompt: 'Mandar abrazo fuerte',
    themeAccent: 'cranberry',
  },
  {
    day: 13,
    title: 'Un guiño para ti',
    subtitle: 'Alerta de corazón acelerado',
    message:
      'Si fuera Spider-Man y sintiera mi sentido arácnido cada vez que pienso en ti... literalmente viviría vibrando las 24 horas del día.',
    closingNote: 'Me encantas muchísimo.',
    category: 'personaje',
    characterName: 'Spider-Man',
    mediaType: 'image',
    mediaSrc: ASSETS.spideyWinkSanta,
    interactivePrompt: 'Activar sentido arácnido',
    themeAccent: 'gold',
  },
  {
    day: 14,
    title: 'Morir de amor contigo',
    subtitle: 'Mood oficial de diciembre',
    message:
      'Tu cara seria queriendo hacerte el interesante me da demasiada risa y ternura a la vez. Así mismito me tienes: completamente enamorada de tus ocurrencias.',
    closingNote: 'Mi canción favorita eres tú.',
    category: 'video',
    mediaType: 'video',
    mediaSrc: ASSETS.vidMorirAmor,
    posterSrc: ASSETS.joelEcuadorMirror,
    interactivePrompt: 'Subirle al volumen',
    themeAccent: 'pine',
  },
  {
    day: 15,
    title: 'Gatito Doom te desea suerte',
    subtitle: 'El villano más tierno',
    message:
      'Incluso el Doctor Doom en versión gatito se rindió ante la Navidad para venir a desearte un día espectacular. Que todo lo bonito que sueñas se te cumpla muy pronto, mi vida.',
    closingNote: 'Yo siempre te voy a apoyar.',
    category: 'personaje',
    characterName: 'Gatito Dr. Doom',
    mediaType: 'image',
    mediaSrc: ASSETS.drDoomCat,
    interactivePrompt: 'Acariciar al gatito',
    themeAccent: 'pine',
  },
  {
    day: 16,
    title: 'Pelón pero te amo igual',
    subtitle: 'La prueba máxima de amor',
    message:
      'Para que veas que lo mío por ti es amor verdadero del puro: aunque te quedaras calvito como en este filtro, te seguiría mirando igual de enamorada y diciéndote que eres hermoso.',
    closingNote: 'Te amo con o sin pelo.',
    category: 'video',
    mediaType: 'video',
    mediaSrc: ASSETS.vidBaldFilter,
    posterSrc: ASSETS.joelSpainMirror,
    interactivePrompt: 'Reírme contigo',
    themeAccent: 'gold',
  },
  {
    day: 17,
    title: 'Un recuerdo en cada foto',
    subtitle: 'Capturando tu sonrisa',
    message:
      'Me encanta guardar nuestras fotos, nuestros chistes internos y tus videos porque algún día los vamos a ver juntos y vamos a sonreír recordando lo bonito que se sentía todo esto.',
    closingNote: 'Clic para la eternidad.',
    category: 'personaje',
    characterName: 'Spider-Man Fotógrafo',
    mediaType: 'image',
    mediaSrc: ASSETS.spideyCameraSnow,
    interactivePrompt: 'Tomar nuestra foto',
    themeAccent: 'cranberry',
  },
  {
    day: 18,
    title: 'Saludo desde tu cuarto',
    subtitle: 'Espejito, espejito...',
    message:
      'No importa el lugar, la hora ni la camisa que lleves puesta: siempre logras que mi día sea diez veces mejor cuando me apareces con un saludo o un mensaje tuyo.',
    closingNote: 'Eres mi notificación favorita.',
    category: 'video',
    mediaType: 'video',
    mediaSrc: ASSETS.vidMirrorSalute,
    posterSrc: ASSETS.joelHeavenlyMirror,
    interactivePrompt: 'Devolver el saludo',
    themeAccent: 'gold',
  },
  {
    day: 19,
    title: 'De cabeza por ti',
    subtitle: 'Colgado en espíritu navideño',
    message:
      'Así me dejaste: mirando el mundo totalmente al revés pero feliz. Con ese suéter navideño te traigo el aviso de que te pienso más veces de las que te imaginas.',
    closingNote: 'Un beso estilo escena de película.',
    category: 'personaje',
    characterName: 'Spidey Navideño',
    mediaType: 'image',
    mediaSrc: ASSETS.spideyUpsideDown,
    interactivePrompt: 'Dar beso al revés',
    themeAccent: 'pine',
  },
  {
    day: 20,
    title: 'Besos sin fin para ti',
    subtitle: 'De mi corazón al tuyo',
    message:
      'Porque un solo día nunca es suficiente para decirte cuánto te quiero, hoy te mando todos los besos en la frente, abrazos largos y cariños infinitos que te mereces por ser tan especial.',
    closingNote: 'Te adoro demasiado, Joel.',
    category: 'amor',
    mediaType: 'image',
    mediaSrc: ASSETS.milesAndGwen,
    characterName: 'Miles & Gwen',
    interactivePrompt: 'Recibir muchos besitos',
    themeAccent: 'cranberry',
  },
  {
    day: 21,
    title: 'Esos ojos que me hipnotizan',
    subtitle: 'Bajo las luces de la noche',
    message:
      'A veces me quedo pensando en lo bien que se siente saber que estás ahí. Gracias por ser tan tú: sincero, divertido, noble y con esa mirada que dice tanto sin hablar.',
    closingNote: 'Me tienes loquita, Joel.',
    category: 'video',
    mediaType: 'video',
    mediaSrc: ASSETS.vidNightChelsea,
    posterSrc: ASSETS.joelNightSmile,
    interactivePrompt: 'Mirarte y sonreír',
    themeAccent: 'gold',
  },
  {
    day: 22,
    title: 'Balanceándome hacia ti',
    subtitle: '¡Ya casi es Navidad!',
    message:
      'Si me pidieras un deseo navideño ahora mismo, sería cruzar la ciudad entera como LEGO Spider-Man solo para llegar a darte un abrazo enorme y quedarme un buen rato contigo.',
    closingNote: 'Cada kilómetro vale la pena.',
    category: 'personaje',
    characterName: 'LEGO Spider-Man',
    mediaType: 'image',
    mediaSrc: ASSETS.legoSpideySanta,
    interactivePrompt: 'Mandar un deseo',
    themeAccent: 'cranberry',
  },
  {
    day: 23,
    title: 'Tu sonrisa tranquila',
    subtitle: 'La víspera del gran día',
    message:
      'No sé qué hice para merecer a alguien tan especial, pero de algo estoy completamente segura: cuidar de tu corazón y verte feliz es una de mis cosas favoritas en esta vida.',
    closingNote: 'Mañana llega la sorpresa final.',
    category: 'video',
    mediaType: 'video',
    mediaSrc: ASSETS.vidDarkSmile,
    posterSrc: ASSETS.joelRedLight,
    interactivePrompt: 'Guardar este momento',
    themeAccent: 'pine',
  },
  {
    day: 24,
    title: 'Tú y yo, siempre',
    subtitle: 'Feliz Navidad, mi amor',
    message:
      'Llegamos al día 24 y quiero que te quedes con esto en el pecho: te amo demasiado, Joel. Gracias por iluminar mi año entero, por ser mi compañero de risas, mi persona favorita y el mejor regalo que la vida me pudo dar. Ojalá esta Navidad sea solo una de muchísimas más que celebremos juntos. Siempre tú y yo.',
    closingNote: 'Te amo, Joel. Con mucho cariño, Geovanna.',
    category: 'amor',
    characterName: 'Nuestra Historia',
    mediaType: 'image',
    mediaSrc: ASSETS.comicSiempre,
    interactivePrompt: 'Celebrar nuestro amor',
    themeAccent: 'gold',
    featured: true,
  },
];

export const VIDEO_MEMORIES: VideoMemory[] = [
  {
    id: 'mem-1',
    title: 'Corazón para mí',
    note: 'El clip que siempre me alegra el día en segundos.',
    src: ASSETS.vidHeart,
    durationLabel: '0:14',
    tag: 'Ternura',
  },
  {
    id: 'mem-2',
    title: 'Besito directo a la cámara',
    note: 'Mi forma favorita de recibir buenas noches.',
    src: ASSETS.vidKiss,
    durationLabel: '0:04',
    tag: 'Amor',
  },
  {
    id: 'mem-3',
    title: 'Modo Spider-Man activado',
    note: 'Defendiendo la ciudad y robándome el corazón.',
    src: ASSETS.vidSpideyMask,
    durationLabel: '0:04',
    tag: 'Héroe',
  },
  {
    id: 'mem-4',
    title: 'Viejitos pero juntos',
    note: 'Así nos quiero imaginar en muchos años más.',
    src: ASSETS.vidGrandpaFilter,
    durationLabel: '0:07',
    tag: 'Risas',
  },
  {
    id: 'mem-5',
    title: 'Morir de amor',
    note: 'Pura vibra linda cuando estás inspirado.',
    src: ASSETS.vidMorirAmor,
    durationLabel: '0:09',
    tag: 'Mood',
  },
  {
    id: 'mem-6',
    title: 'Mi saludo favorito',
    note: 'Ese saludito frente al espejo vale oro.',
    src: ASSETS.vidMirrorSalute,
    durationLabel: '0:11',
    tag: 'Recuerdo',
  },
  {
    id: 'mem-7',
    title: 'Prueba de amor verdadero',
    note: 'Confirmado: te amo hasta con filtro calvito.',
    src: ASSETS.vidBaldFilter,
    durationLabel: '0:05',
    tag: 'Risas',
  },
  {
    id: 'mem-8',
    title: 'En la noche contigo',
    note: 'Tu sonrisa bajo las luces tranquilas.',
    src: ASSETS.vidNightChelsea,
    durationLabel: '0:07',
    tag: 'Favorito',
  },
  {
    id: 'mem-9',
    title: 'Trabajando y brillando',
    note: 'Siempre admirándote por todo lo que haces.',
    src: ASSETS.vidWorkshop,
    durationLabel: '0:04',
    tag: 'Orgullo',
  },
  {
    id: 'mem-10',
    title: 'Mirada bonita',
    note: 'Simplemente tú siendo la persona más linda.',
    src: ASSETS.vidBlueShirt,
    durationLabel: '0:03',
    tag: 'Amor',
  },
];

export const PHOTO_MOSAIC = [
  { src: ASSETS.spideyComicSanta, caption: 'Spider-Man Navideño' },
  { src: ASSETS.joelRedLight, caption: 'Mi persona favorita' },
  { src: ASSETS.spideyDrawingSanta, caption: 'Arte arácnido' },
  { src: ASSETS.joelThumbsUp, caption: 'Siempre brillando' },
  { src: ASSETS.joelNightBlue, caption: 'Noches tranquilas' },
  { src: ASSETS.joelMaskPhoto, caption: 'Mi superhéroe' },
];
