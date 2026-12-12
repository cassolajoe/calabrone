export interface NavItem {
  label: string;
  href: string;
}

export const BRAND = {
  name: 'Torrefazione Calabrone',
  shortName: 'Calabrone',
  concept: 'Il carattere del caffè italiano.',
  closingMotto: 'IL VERO CAFFÈ NON SI BEVE SOLTANTO. SI VIVE.',
  footerSignature: 'Torrefazione Calabrone — Il carattere del caffè italiano.',
  logo: {
    src: '/images/logo-calabrone.webp',
    fallbackSrc: '/images/logo-calabrone.png',
    width: 744,
    height: 609,
    alt: 'Emblema oficial da Torrefazione Calabrone — abelha geométrica em tons de verde',
  },
} as const;

export const NAVIGATION: NavItem[] = [
  { label: 'La Storia', href: '#storia' },
  { label: 'Il Processo', href: '#processo' },
  { label: 'I Nostri Caffè', href: '#prodotti' },
  { label: 'Il Rituale', href: '#cultura' },
  { label: 'Atmosfera', href: '#galleria' },
];

export const HERO_CONTENT = {
  editorialBadges: [
    'TORREFAZIONE ARTIGIANALE',
    'TRADIZIONE ITALIANA',
    'QUALITÀ SENZA COMPROMESSI',
  ],
  headlineLines: ['IL VERO CAFFÈ', 'HA UNA STORIA.'],
  subtitle:
    "Tradizione italiana, selezione accurata e tostatura che esalta l'anima di ogni chicco.",
  ptTranslation:
    'Tradição italiana, seleção criteriosa e torra artesanal que revela a alma de cada grão.',
  primaryCta: {
    label: 'SCOPRI I NOSTRI CAFFÈ',
    href: '#prodotti',
  },
  secondaryCta: {
    label: 'LA NOSTRA STORIA',
    href: '#storia',
  },
  image: {
    src: '/images/hero-espresso.webp',
    width: 1344,
    height: 756,
    alt: 'Espresso italiano com crema aveludada servido em xícara de porcelana sobre pedra escura ao lado de grãos recém-torrados',
  },
} as const;

export const STORY_CONTENT = {
  eyebrow: 'SEZIONE 02 · LA NOSTRA FILOSOFIA',
  title: 'UNA PASSIONE CHE SI TRAMANDA.',
  manifestoIt:
    "Il caffè è molto più di una bevanda. È un rituale, un incontro, una tradizione che attraversa generazioni. Torrefazione Calabrone nasce dall'amore per il vero caffè italiano e dalla ricerca continua dell'equilibrio perfetto tra aroma, corpo e intensità.",
  manifestoPt:
    'Mais do que uma bebida, o café é um gesto de hospitalidade, pausa e cultura. Inspirada na essência das torrefações artesanais do sul da Itália, a Torrefazione Calabrone dedica cada etapa do seu ofício à autenticidade na xícara.',
  pillars: [
    {
      label: 'Aroma',
      detail: 'Perfume envolvente que desperta os sentidos antes mesmo do primeiro gole.',
    },
    {
      label: 'Corpo',
      detail: 'Estrutura aveludada e crema densa, fiel à escola clássica do espresso italiano.',
    },
    {
      label: 'Intensità',
      detail: 'Caráter marcante, equilibrado e memorável em cada extração.',
    },
  ],
  image: {
    src: '/images/story-roastery.webp',
    width: 864,
    height: 1152,
    alt: 'Mãos artesanais inspecionando grãos recém-torrados em bandeja de latão diante de um torrador tradicional italiano',
  },
} as const;

export const ESPRESSO_CULTURE = {
  eyebrow: 'SEZIONE 05 · CULTURA DELL’ESPRESSO',
  title: 'UN PICCOLO RITUALE. UN GRANDE PIACERE.',
  lead:
    'Na Itália, o espresso não conhece pressa — conhece precisão. Em poucos segundos, a água quente encontra o café torrado com maestria para dar vida a um momento de pausa, conversa e prazer genuíno.',
  phrases: [
    {
      italian: 'La crema racconta il mestiere.',
      portuguese: 'A crema revela o domínio da torra e da extração.',
    },
    {
      italian: 'Una tazzina calda, un gesto quotidiano.',
      portuguese: 'A xícara aquecida prepara o encontro entre aroma e paladar.',
    },
    {
      italian: 'Il tempo si ferma al bancone.',
      portuguese: 'Um breve instante que transforma a rotina em celebração.',
    },
  ],
  image: {
    src: '/images/culture-espresso.webp',
    width: 1344,
    height: 756,
    alt: 'Ritual italiano do espresso: xícara de porcelana com crema e copo de água sobre balcão de mármore escuro sob luz matinal',
  },
} as const;

export const FINAL_CTA_CONTENT = {
  eyebrow: 'TORREFAZIONE CALABRONE',
  title: 'IL PIACERE DEL VERO CAFFÈ ITALIANO.',
  text: 'Scopri il mondo Torrefazione Calabrone.',
  subtext: 'Tradição, caráter e sofisticação em cada xícara.',
  buttonLabel: 'ENTRA NEL NOSTRO MONDO',
} as const;
