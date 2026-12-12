import type { Locale } from '../hooks/useLanguage';

export interface LocalizedNavItem {
  label: string;
  href: string;
}

export interface LocalizedProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  editorialNote: string;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
}

export interface LocalizedProduct {
  id: string;
  slug: string;
  name: string;
  editionTag: string;
  sensoryDescription: string;
  extendedStory: string;
  intensity: number;
  intensityLabel: string;
  aromaticNotes: string[];
  formats: string[];
  weights: string[];
  formatSummary: string;
  servingSuggestion: string;
  isDemonstrative: boolean;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
}

export interface LocalizedGalleryItem {
  id: string;
  tag: string;
  title: string;
  caption: string;
  spanClass: string;
  aspectClass: string;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
}

export interface SiteDictionary {
  a11y: {
    skipToContent: string;
    homeAria: string;
    backToTopAria: string;
    mainNavAria: string;
    mobileNavAria: string;
    openMenu: string;
    closeMenu: string;
    languageSwitcherAria: string;
    closeProductModal: string;
    closeContactModal: string;
    closeLightbox: string;
    closePrivacyModal: string;
    viewProductPrefix: string;
    expandPhotoPrefix: string;
    intensityAria: (value: number) => string;
  };
  header: {
    contactCta: string;
    mobileCta: string;
  };
  navigation: LocalizedNavItem[];
  hero: {
    sectionAria: string;
    concept: string;
    headlineLines: [string, string];
    subtitle: string;
    companionLine: string;
    primaryCta: string;
    secondaryCta: string;
    sealEyebrow: string;
    sealText: string;
    editorialBadges: [string, string, string];
    scrollCue: string;
    imageAlt: string;
  };
  story: {
    eyebrow: string;
    title: string;
    manifestoPrimary: string;
    manifestoSecondary: string;
    pillars: { label: string; detail: string }[];
    frameTag: string;
    frameQuote: string;
    sealLabel: string;
    imageAlt: string;
  };
  process: {
    eyebrow: string;
    title: string;
    intro: string;
    sideLabel: string;
    sideQuote: string;
    steps: LocalizedProcessStep[];
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    collectionBadge: string;
    intensityTitle: string;
    aromaticNotesTitle: string;
    ctaLabel: string;
    demonstrativeNotice: string;
    modalEyebrow: string;
    formatLabel: string;
    weightLabel: string;
    servingLabel: string;
    interestButton: string;
    ecommerceNote: string;
    items: LocalizedProduct[];
  };
  culture: {
    sectionAria: string;
    eyebrow: string;
    title: string;
    lead: string;
    motto: string;
    badge: string;
    phraseTag: string;
    phrases: { lead: string; sub: string }[];
    imageAlt: string;
  };
  gallery: {
    sectionAria: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    archiveTag: string;
    items: LocalizedGalleryItem[];
  };
  finalCta: {
    sectionAria: string;
    eyebrow: string;
    title: string;
    text: string;
    subtext: string;
    buttonLabel: string;
  };
  footer: {
    concept: string;
    description: string;
    socialLabels: {
      social: string;
      email: string;
      web: string;
    };
    columns: {
      navigation: string;
      products: string;
      institutional: string;
    };
    institutionalLinks: {
      story: string;
      contact: string;
      privacy: string;
    };
    signature: string;
    originLine: string;
  };
  contactModal: {
    eyebrow: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    interestLabel: string;
    profiles: { id: 'appassionato' | 'horeca' | 'partner'; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    prefilledMessage: (subject: string) => string;
    submitButton: string;
    successTitle: string;
    successBody: string;
    successButton: string;
  };
  privacyModal: {
    eyebrow: string;
    title: string;
    paragraphs: [string, string, string];
  };
}

export const TRANSLATIONS: Record<Locale, SiteDictionary> = {
  pt: {
    a11y: {
      skipToContent: 'Ir para o conteúdo principal',
      homeAria: 'Torrefazione Calabrone — Início',
      backToTopAria: 'Torrefazione Calabrone — Voltar ao topo',
      mainNavAria: 'Navegação principal',
      mobileNavAria: 'Menu mobile',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu',
      languageSwitcherAria: 'Selecionar idioma',
      closeProductModal: 'Fechar detalhes do produto',
      closeContactModal: 'Fechar janela de contato',
      closeLightbox: 'Fechar imagem ampliada',
      closePrivacyModal: 'Fechar política de privacidade',
      viewProductPrefix: 'Ver detalhes de',
      expandPhotoPrefix: 'Ampliar fotografia:',
      intensityAria: (v) => `Intensidade ${v} de 10`,
    },
    header: {
      contactCta: 'Contato',
      mobileCta: 'Entre no Nosso Mundo',
    },
    navigation: [
      { label: 'Nossa História', href: '#storia' },
      { label: 'Nosso Processo', href: '#processo' },
      { label: 'Nossos Cafés', href: '#prodotti' },
      { label: 'O Ritual', href: '#cultura' },
      { label: 'Atmosfera', href: '#galleria' },
    ],
    hero: {
      sectionAria: 'Torrefazione Calabrone — Apresentação',
      concept: 'O caráter do café italiano · Il carattere del caffè italiano.',
      headlineLines: ['O VERDADEIRO CAFÉ', 'TEM UMA HISTÓRIA.'],
      subtitle:
        'Tradição italiana, seleção criteriosa e torra que exalta a alma de cada grão.',
      companionLine:
        "Tradizione italiana, selezione accurata e tostatura che esalta l'anima di ogni chicco.",
      primaryCta: 'CONHEÇA NOSSOS CAFÉS',
      secondaryCta: 'NOSSA HISTÓRIA',
      sealEyebrow: 'Espresso Italiano',
      sealText: 'Aroma, corpo e caráter.',
      editorialBadges: [
        'TORREFAÇÃO ARTESANAL',
        'TRADIÇÃO ITALIANA',
        'QUALIDADE SEM CONCESSÕES',
      ],
      scrollCue: 'Explorar',
      imageAlt:
        'Espresso italiano com crema aveludada servido em xícara de porcelana sobre pedra escura ao lado de grãos recém-torrados',
    },
    story: {
      eyebrow: 'SEÇÃO 02 · NOSSA FILOSOFIA',
      title: 'UMA PAIXÃO QUE SE TRANSMITE.',
      manifestoPrimary:
        'O café é muito mais do que uma bebida. É um ritual, um encontro, uma tradição que atravessa gerações. A Torrefazione Calabrone nasce do amor pelo verdadeiro café italiano e da busca contínua pelo equilíbrio perfeito entre aroma, corpo e intensidade.',
      manifestoSecondary:
        "“Il caffè è molto più di una bevanda. È un rituale, un incontro, una tradizione che attraversa generazioni.” — Inspirada na sobriedade artesanal das torrefações italianas, cada etapa do nosso ofício honra a autenticidade na xícara.",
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
          label: 'Intensidade',
          detail: 'Caráter marcante, equilibrado e memorável em cada extração.',
        },
      ],
      frameTag: 'Torrefação Artesanal',
      frameQuote: 'Il carattere del caffè italiano.',
      sealLabel: 'Emblema Oficial',
      imageAlt:
        'Mãos artesanais inspecionando grãos recém-torrados em bandeja de latão diante de um torrador tradicional italiano',
    },
    process: {
      eyebrow: 'SEÇÃO 03 · MÉTODO ARTESANAL',
      title: 'A ARTE DA TORRA.',
      intro:
        'Cada etapa do nosso processo respeita o ritmo natural do grão. Do olhar atento na escolha à xícara final, o cuidado artesanal conduz o resultado.',
      sideLabel: 'Quatro Etapas',
      sideQuote: 'Do grão cru à xícara.',
      steps: [
        {
          number: '01',
          title: 'SELEÇÃO',
          subtitle: 'Selezione · Escolha criteriosa dos grãos',
          description:
            'Tudo começa na matéria-prima. Cada lote é avaliado com rigor visual e olfativo para preservar somente grãos íntegros e dignos do padrão italiano.',
          editorialNote: 'Cuidado na escolha',
          image: {
            src: '/images/process-01-selezione.webp',
            width: 1152,
            height: 864,
            alt: 'Grãos de café selecionados dispostos sobre mesa de madeira escura com colher de latão artesanal',
          },
        },
        {
          number: '02',
          title: 'TORRA',
          subtitle: 'Tostatura · Calor conduzido com precisão',
          description:
            'O processo de torra é desenvolvido para valorizar as características naturais do café, revelando aroma, doçura equilibrada e corpo estruturado.',
          editorialNote: 'Calor e medida',
          image: {
            src: '/images/process-02-tostatura.webp',
            width: 1152,
            height: 864,
            alt: 'Grãos recém-torrados caindo na bandeja de resfriamento de um torrador tradicional italiano com vapor aromático',
          },
        },
        {
          number: '03',
          title: 'CONTROLE',
          subtitle: 'Controllo · Qualidade e consistência',
          description:
            'Após a torra, cada perfil passa por verificação constante de cor, aroma e degustação, garantindo fidelidade e harmonia lote após lote.',
          editorialNote: 'Rigor e constância',
          image: {
            src: '/images/process-03-controllo.webp',
            width: 1152,
            height: 864,
            alt: 'Mesa de controle de qualidade com bandejas de latão, xícaras de degustação e balança tradicional',
          },
        },
        {
          number: '04',
          title: 'EXPERIÊNCIA',
          subtitle: 'Esperienza · Um café com personalidade',
          description:
            'O encontro final na xícara traduz todo o percurso: crema persistente, aroma marcante e um paladar que honra o verdadeiro ritual italiano.',
          editorialNote: 'O resultado na xícara',
          image: {
            src: '/images/process-04-esperienza.webp',
            width: 1152,
            height: 864,
            alt: 'Extração aveludada de espresso italiano diretamente do porta-filtro em xícara de porcelana aquecida',
          },
        },
      ],
    },
    products: {
      eyebrow: 'SEÇÃO 04 · A COLEÇÃO',
      title: 'NOSSO CAFÉ.',
      subtitle:
        'Quatro expressões concebidas para revelar diferentes nuances do caráter italiano — do espresso encorpado e marcante ao perfil aveludado e equilibrado.',
      collectionBadge: 'Seleção Demonstrativa · 4 Cafés',
      intensityTitle: 'Intensidade',
      aromaticNotesTitle: 'Notas Aromáticas',
      ctaLabel: 'CONHEÇA O PRODUTO',
      demonstrativeNotice:
        'Coleção demonstrativa concebida como vitrine editorial, estruturada para integração futura com o catálogo comercial oficial.',
      modalEyebrow: 'Torrefazione Calabrone · Vitrine Demonstrativa',
      formatLabel: 'Formato',
      weightLabel: 'Peso',
      servingLabel: 'Preparo sugerido:',
      interestButton: 'Manifestar Interesse',
      ecommerceNote: 'Catálogo demonstrativo · pronto para e-commerce',
      items: [
        {
          id: 'calabrone-espresso',
          slug: 'calabrone-espresso',
          name: 'Calabrone Espresso',
          editionTag: 'Linha Espresso',
          sensoryDescription:
            'Estrutura clássica de bar italiano, com crema densa e persistente, corpo aveludado e finalização limpa e prolongada.',
          extendedStory:
            'Pensado para exaltar a extração em máquina de espresso tradicional, oferece equilíbrio firme entre presença aromática e maciez no paladar.',
          intensity: 8,
          intensityLabel: 'Equilibrada e Estruturada',
          aromaticNotes: ['Cacau amargo', 'Avelã tostada', 'Toque especiado'],
          formats: ['Em Grãos', 'Moído para Espresso'],
          weights: ['250g', '500g', '1kg'],
          formatSummary: 'Em Grãos / Moído · 250g · 1kg',
          servingSuggestion: 'Ideal para Espresso tradicional e cafeteira Moka italiana.',
          isDemonstrative: true,
          image: {
            src: '/images/product-espresso.webp',
            width: 864,
            height: 1152,
            alt: 'Embalagem preta fosca do café Calabrone Espresso com rótulo em papel marfim e filete dourado',
          },
        },
        {
          id: 'calabrone-intenso',
          slug: 'calabrone-intenso',
          name: 'Calabrone Intenso',
          editionTag: 'Caráter Forte',
          sensoryDescription:
            'Perfil profundo e vigoroso, inspirado na preferência do sul da Itália por uma xícara encorpada, vibrante e inesquecível.',
          extendedStory:
            'Desenvolvido para quem aprecia personalidade intensa desde o primeiro aroma, com crema espessa e retrogosto persistente de chocolate escuro.',
          intensity: 10,
          intensityLabel: 'Intensa e Persistente',
          aromaticNotes: ['Chocolate amargo', 'Madeira nobre', 'Tostado profundo'],
          formats: ['Em Grãos', 'Moído para Espresso'],
          weights: ['250g', '500g', '1kg'],
          formatSummary: 'Lata / Grãos · 250g · 1kg',
          servingSuggestion: 'Ideal para Ristretto, Espresso curto e Cappuccino encorpado.',
          isDemonstrative: true,
          image: {
            src: '/images/product-intenso.webp',
            width: 864,
            height: 1152,
            alt: 'Lata fosca verde-oliva escuro do café Calabrone Intenso com rótulo carvão e moldura dourada envelhecida',
          },
        },
        {
          id: 'calabrone-classico',
          slug: 'calabrone-classico',
          name: 'Calabrone Classico',
          editionTag: 'Tradição Diária',
          sensoryDescription:
            'Harmonia atemporal entre doçura sutil, corpo médio-pleno e aroma acolhedor — o companheiro diário do ritual italiano.',
          extendedStory:
            'Uma leitura versátil da torrefação tradicional, equilibrada para acompanhar desde a primeira xícara da manhã até a pausa após o almoço.',
          intensity: 7,
          intensityLabel: 'Harmônica e Redonda',
          aromaticNotes: ['Amêndoa doce', 'Caramelo suave', 'Pão tostado'],
          formats: ['Em Grãos', 'Moído para Moka', 'Moído para Espresso'],
          weights: ['250g', '500g', '1kg'],
          formatSummary: 'Em Grãos / Moka · 250g · 500g',
          servingSuggestion: 'Versátil para Moka italiana, Espresso e preparo cotidiano.',
          isDemonstrative: true,
          image: {
            src: '/images/product-classico.webp',
            width: 864,
            height: 1152,
            alt: 'Embalagem verde-oliva fosca do café Calabrone Classico com faixa em papel algodão marfim e detalhes dourados',
          },
        },
        {
          id: 'calabrone-dolce',
          slug: 'calabrone-dolce',
          name: 'Calabrone Dolce',
          editionTag: 'Elegância Aveludada',
          sensoryDescription:
            'Delicado, aromático e naturalmente adocicado, revelando textura sedosa e finalização elegante sem amargor excessivo.',
          extendedStory:
            'Para momentos de contemplação e paladares que buscam delicadeza, perfume refinado e doçura equilibrada em cada gole.',
          intensity: 5,
          intensityLabel: 'Suave e Aromática',
          aromaticNotes: ['Mel silvestre', 'Flor de laranjeira', 'Biscoito amanteigado'],
          formats: ['Em Grãos', 'Moído'],
          weights: ['250g', '500g'],
          formatSummary: 'Em Grãos / Moído · 250g · 500g',
          servingSuggestion: 'Ideal para Espresso lungo, Moka delicada e métodos filtrados.',
          isDemonstrative: true,
          image: {
            src: '/images/product-dolce.webp',
            width: 864,
            height: 1152,
            alt: 'Embalagem em papel marfim claro do café Calabrone Dolce com faixa vertical verde-oliva e moldura dourada',
          },
        },
      ],
    },
    culture: {
      sectionAria: 'A Cultura do Espresso Italiano',
      eyebrow: 'SEÇÃO 05 · CULTURA DO ESPRESSO',
      title: 'UM PEQUENO RITUAL. UM GRANDE PRAZER.',
      lead: 'Na Itália, o espresso não conhece pressa — conhece precisão. Em poucos segundos, a água quente encontra o café torrado com maestria para dar vida a um momento de pausa, conversa e prazer genuíno.',
      motto: 'O VERDADEIRO CAFÉ NÃO SE BEBE APENAS. SE VIVE.',
      badge: 'Ritual Italiano',
      phraseTag: 'Cultura',
      phrases: [
        {
          lead: 'A crema revela o domínio do ofício.',
          sub: 'La crema racconta il mestiere.',
        },
        {
          lead: 'Uma xícara aquecida, um gesto cotidiano.',
          sub: 'Una tazzina calda, un gesto quotidiano.',
        },
        {
          lead: 'O tempo desacelera ao balcão.',
          sub: 'Il tempo si ferma al bancone.',
        },
      ],
      imageAlt:
        'Ritual italiano do espresso: xícara de porcelana com crema e copo de água sobre balcão de mármore escuro sob luz matinal',
    },
    gallery: {
      sectionAria: 'Galeria e Atmosfera da Torrefazione Calabrone',
      eyebrow: 'SEÇÃO 06 · ATMOSFERA & DETALHES',
      title: 'O UNIVERSO CALABRONE.',
      subtitle:
        'Fragmentos de matéria, luz e silêncio que constroem o universo sensorial da nossa torrefação.',
      archiveTag: 'Arquivo Visual · 06 Quadros',
      items: [
        {
          id: 'calabria-atmosphere',
          tag: 'Atmosfera Italiana',
          title: 'Pedra, Oliveira e Luz',
          caption: 'A sobriedade da pedra antiga e das oliveiras sob a luz dourada do sul da Itália.',
          spanClass: 'md:col-span-5 md:row-span-2',
          aspectClass: 'aspect-[3/4] md:aspect-auto md:h-full',
          image: {
            src: '/images/gallery-calabria.webp',
            width: 864,
            height: 1152,
            alt: 'Arco tradicional de pedra calcária e ramos de oliveira sob luz dourada do fim de tarde na Calábria',
          },
        },
        {
          id: 'espresso-cups',
          tag: 'Bar Tradicional',
          title: 'Porcelana e Latão',
          caption: 'Xícaras de porcelana espessa aquecidas sobre a máquina de alavanca tradicional.',
          spanClass: 'md:col-span-7',
          aspectClass: 'aspect-[4/3] md:aspect-[16/10]',
          image: {
            src: '/images/gallery-cups.webp',
            width: 1152,
            height: 864,
            alt: 'Fileira de xícaras italianas de porcelana marfim aquecendo sobre máquina clássica de espresso em latão',
          },
        },
        {
          id: 'roasted-beans',
          tag: 'Os Grãos',
          title: 'Torra Viva',
          caption: 'Grãos recém-torrados em repouso na bandeja perfurada de resfriamento.',
          spanClass: 'md:col-span-4',
          aspectClass: 'aspect-[4/3]',
          image: {
            src: '/images/gallery-beans.webp',
            width: 645,
            height: 380,
            alt: 'Detalhe aproximado de grãos de café recém-torrados girando sob o braço de latão do resfriador',
          },
        },
        {
          id: 'packaging-craft',
          tag: 'Detalhes',
          title: 'Papel e Caráter',
          caption: 'Textura tátil, tipografia clássica e acabamentos inspirados nas antigas torrefações.',
          spanClass: 'md:col-span-3',
          aspectClass: 'aspect-[4/3] md:aspect-square',
          image: {
            src: '/images/gallery-packaging.webp',
            width: 674,
            height: 645,
            alt: 'Detalhe de embalagem verde-oliva e rótulo em papel algodão marfim com filetes em ouro envelhecido',
          },
        },
        {
          id: 'jute-sacks',
          tag: 'Matéria-Prima',
          title: 'Sacas de Juta',
          caption: 'Sacas naturais de juta repousando na penumbra silenciosa da torrefação.',
          spanClass: 'md:col-span-7',
          aspectClass: 'aspect-[4/3] md:aspect-auto md:h-[380px]',
          image: {
            src: '/images/gallery-sacks.webp',
            width: 1152,
            height: 864,
            alt: 'Sacas de juta empilhadas sobre madeira escura iluminadas por feixe de luz natural na torrefação',
          },
        },
        {
          id: 'roaster-machine',
          tag: 'O Ofício',
          title: 'Ferro e Latão',
          caption: 'Engrenagens, manômetros e ferro fundido a serviço da precisão artesanal.',
          spanClass: 'md:col-span-5',
          aspectClass: 'aspect-[4/5] md:aspect-auto md:h-[380px]',
          image: {
            src: '/images/gallery-roaster.webp',
            width: 484,
            height: 576,
            alt: 'Detalhe arquitetônico de tambor de ferro fundido e manômetros em latão de torrador tradicional italiano',
          },
        },
      ],
    },
    finalCta: {
      sectionAria: 'Torrefazione Calabrone — Convite Final',
      eyebrow: 'TORREFAZIONE CALABRONE',
      title: 'O PRAZER DO VERDADEIRO CAFÉ ITALIANO.',
      text: 'Descubra o universo Torrefazione Calabrone.',
      subtext: 'Tradição, caráter e sofisticação em cada xícara.',
      buttonLabel: 'ENTRE NO NOSSO MUNDO',
    },
    footer: {
      concept: 'Il carattere del caffè italiano.',
      description:
        'Torrefação artesanal de café italiano dedicada ao equilíbrio entre aroma, corpo e intensidade.',
      socialLabels: {
        social: 'Redes sociais oficiais (em preparação)',
        email: 'Contato institucional',
        web: 'Presença digital',
      },
      columns: {
        navigation: 'Navegação',
        products: 'Nossos Cafés',
        institutional: 'Institucional',
      },
      institutionalLinks: {
        story: 'Nossa História',
        contact: 'Contato Institucional',
        privacy: 'Política de Privacidade',
      },
      signature: 'Torrefazione Calabrone — Il carattere del caffè italiano.',
      originLine: 'Torrefação Artesanal · Tradição Italiana',
    },
    contactModal: {
      eyebrow: 'Contato Institucional',
      title: 'Entre no Nosso Mundo.',
      subtitle:
        'Deixe seu contato para receber novidades, catálogo oficial ou conversar sobre parcerias gastronômicas.',
      nameLabel: 'Nome',
      namePlaceholder: 'Seu nome completo',
      emailLabel: 'E-mail',
      emailPlaceholder: 'nome@dominio.com',
      interestLabel: 'Interesse',
      profiles: [
        { id: 'appassionato', label: 'Apreciador' },
        { id: 'horeca', label: 'Gastronomia' },
        { id: 'partner', label: 'Distribuição' },
      ],
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Conte-nos como podemos acompanhar sua experiência com café italiano...',
      prefilledMessage: (subject) => `Tenho interesse em receber mais detalhes sobre ${subject}.`,
      submitButton: 'Enviar Registro',
      successTitle: 'Obrigado pela sua mensagem.',
      successBody:
        'Seu registro de interesse foi preparado nesta interface demonstrativa. Quando os canais comerciais oficiais da Torrefazione Calabrone forem integrados, mensagens como esta serão encaminhadas diretamente à equipe da torrefação.',
      successButton: 'Voltar à Experiência',
    },
    privacyModal: {
      eyebrow: 'Informativo Institucional',
      title: 'Política de Privacidade',
      paragraphs: [
        'A Torrefazione Calabrone valoriza a transparência e a proteção dos dados pessoais dos visitantes desta experiência digital.',
        'Nesta versão institucional de apresentação, nenhum dado preenchido nos formulários de interesse é armazenado em servidores externos ou compartilhado com terceiros.',
        'Ao integrar os canais comerciais e o catálogo oficial de e-commerce, esta política será atualizada com as diretrizes completas de tratamento de dados, cookies e direitos do titular conforme a legislação vigente (LGPD / GDPR).',
      ],
    },
  },

  it: {
    a11y: {
      skipToContent: 'Vai al contenuto principale',
      homeAria: 'Torrefazione Calabrone — Home',
      backToTopAria: 'Torrefazione Calabrone — Torna in cima',
      mainNavAria: 'Navigazione principale',
      mobileNavAria: 'Menu mobile',
      openMenu: 'Apri menu di navigazione',
      closeMenu: 'Chiudi menu',
      languageSwitcherAria: 'Seleziona lingua',
      closeProductModal: 'Chiudi dettagli prodotto',
      closeContactModal: 'Chiudi finestra di contatto',
      closeLightbox: 'Chiudi immagine ingrandita',
      closePrivacyModal: 'Chiudi informativa sulla privacy',
      viewProductPrefix: 'Scopri i dettagli di',
      expandPhotoPrefix: 'Ingrandisci fotografia:',
      intensityAria: (v) => `Intensità ${v} su 10`,
    },
    header: {
      contactCta: 'Contatto',
      mobileCta: 'Entra nel Nostro Mondo',
    },
    navigation: [
      { label: 'La Storia', href: '#storia' },
      { label: 'Il Processo', href: '#processo' },
      { label: 'I Nostri Caffè', href: '#prodotti' },
      { label: 'Il Rituale', href: '#cultura' },
      { label: 'Atmosfera', href: '#galleria' },
    ],
    hero: {
      sectionAria: 'Torrefazione Calabrone — Presentazione',
      concept: 'Il carattere del caffè italiano.',
      headlineLines: ['IL VERO CAFFÈ', 'HA UNA STORIA.'],
      subtitle:
        "Tradizione italiana, selezione accurata e tostatura che esalta l'anima di ogni chicco.",
      companionLine:
        'Tradição italiana, seleção criteriosa e torra que exalta a alma de cada grão.',
      primaryCta: 'SCOPRI I NOSTRI CAFFÈ',
      secondaryCta: 'LA NOSTRA STORIA',
      sealEyebrow: 'Espresso Italiano',
      sealText: 'Aroma, corpo e carattere.',
      editorialBadges: [
        'TORREFAZIONE ARTIGIANALE',
        'TRADIZIONE ITALIANA',
        'QUALITÀ SENZA COMPROMESSI',
      ],
      scrollCue: 'Scopri',
      imageAlt:
        'Espresso italiano con crema vellutata servito in tazzina di porcellana su pietra scura accanto a chicchi appena tostati',
    },
    story: {
      eyebrow: 'SEZIONE 02 · LA NOSTRA FILOSOFIA',
      title: 'UNA PASSIONE CHE SI TRAMANDA.',
      manifestoPrimary:
        "Il caffè è molto più di una bevanda. È un rituale, un incontro, una tradizione che attraversa generazioni. Torrefazione Calabrone nasce dall'amore per il vero caffè italiano e dalla ricerca continua dell'equilibrio perfetto tra aroma, corpo e intensità.",
      manifestoSecondary:
        "Ispirata alla sobrietà artigianale delle torrefazioni del Sud Italia, Torrefazione Calabrone dedica ogni fase del proprio mestiere all'autenticità in tazzina.",
      pillars: [
        {
          label: 'Aroma',
          detail: 'Profumo avvolgente che risveglia i sensi ancor prima del primo sorso.',
        },
        {
          label: 'Corpo',
          detail: "Struttura vellutata e crema densa, fedele alla scuola classica dell'espresso italiano.",
        },
        {
          label: 'Intensità',
          detail: 'Carattere deciso, equilibrato e memorabile in ogni estrazione.',
        },
      ],
      frameTag: 'Torrefazione Artigianale',
      frameQuote: 'Il carattere del caffè italiano.',
      sealLabel: 'Emblema Ufficiale',
      imageAlt:
        'Mani artigiane che esaminano chicchi appena tostati su un vassoio di ottone davanti a una tostatrice tradizionale italiana',
    },
    process: {
      eyebrow: 'SEZIONE 03 · IL METODO ARTIGIANALE',
      title: "L'ARTE DELLA TOSTATURA.",
      intro:
        'Ogni fase del nostro processo rispetta il ritmo naturale del chicco. Dallo sguardo attento nella scelta fino alla tazzina, la cura artigianale guida il risultato.',
      sideLabel: 'Quattro Fasi',
      sideQuote: 'Dal chicco crudo alla tazzina.',
      steps: [
        {
          number: '01',
          title: 'SELEZIONE',
          subtitle: 'Scelta rigorosa dei chicchi',
          description:
            'Tutto nasce dalla materia prima. Ogni lotto viene valutato con attenzione visiva e olfattiva per preservare solo chicchi integri e degni dello standard italiano.',
          editorialNote: 'Cura nella scelta',
          image: {
            src: '/images/process-01-selezione.webp',
            width: 1152,
            height: 864,
            alt: 'Chicchi di caffè selezionati disposti su tavolo di legno scuro con paletta artigianale in ottone',
          },
        },
        {
          number: '02',
          title: 'TOSTATURA',
          subtitle: 'Calore guidato con misura',
          description:
            'Un processo di tostatura sviluppato per valorizzare le caratteristiche naturali del caffè, sviluppando aroma, dolcezza equilibrata e corpo strutturato.',
          editorialNote: 'Calore e misura',
          image: {
            src: '/images/process-02-tostatura.webp',
            width: 1152,
            height: 864,
            alt: 'Chicchi appena tostati che scendono nella vasca di raffreddamento di una tostatrice tradizionale italiana',
          },
        },
        {
          number: '03',
          title: 'CONTROLLO',
          subtitle: 'Attenzione a qualità e costanza',
          description:
            'Dopo la tostatura, ogni profilo viene verificato con rigore per colore, aroma e assaggio, garantendo fedeltà e armonia lotto dopo lotto.',
          editorialNote: 'Rigore e costanza',
          image: {
            src: '/images/process-03-controllo.webp',
            width: 1152,
            height: 864,
            alt: 'Tavolo di controllo qualità con vassoi in ottone, tazze da degustazione e bilancia tradizionale',
          },
        },
        {
          number: '04',
          title: 'ESPERIENZA',
          subtitle: 'Un caffè dalla personalità unica',
          description:
            "L'incontro finale in tazzina racchiude l'intero percorso: crema persistente, aroma intenso e un gusto che onora il vero rituale italiano.",
          editorialNote: 'Il risultato in tazza',
          image: {
            src: '/images/process-04-esperienza.webp',
            width: 1152,
            height: 864,
            alt: 'Estrazione vellutata di espresso italiano dal portafiltro in una tazzina di porcellana calda',
          },
        },
      ],
    },
    products: {
      eyebrow: 'SEZIONE 04 · LA COLLEZIONE',
      title: 'IL NOSTRO CAFFÈ.',
      subtitle:
        "Quattro espressioni pensate per rivelare diverse sfumature del carattere italiano — dall'espresso corposo e deciso al profilo morbido ed equilibrato.",
      collectionBadge: 'Selezione Dimostrativa · 4 Miscele',
      intensityTitle: 'Intensità',
      aromaticNotesTitle: 'Note Aromatiche',
      ctaLabel: 'SCOPRI IL PRODOTTO',
      demonstrativeNotice:
        'Collezione dimostrativa concepita come vetrina editoriale, predisposta per futura integrazione con il catalogo e-commerce ufficiale.',
      modalEyebrow: 'Torrefazione Calabrone · Vetrina Dimostrativa',
      formatLabel: 'Formato',
      weightLabel: 'Peso',
      servingLabel: 'Preparazione consigliata:',
      interestButton: 'Richiedi Informazioni',
      ecommerceNote: 'Catalogo dimostrativo · pronto per e-commerce',
      items: [
        {
          id: 'calabrone-espresso',
          slug: 'calabrone-espresso',
          name: 'Calabrone Espresso',
          editionTag: 'Linea Espresso',
          sensoryDescription:
            'Struttura classica da bar italiano, con crema densa e persistente, corpo vellutato e finale pulito e prolungato.',
          extendedStory:
            "Pensato per esaltare l'estrazione con macchina espresso tradizionale, offre un equilibrio sicuro tra presenza aromatica e morbidezza al palato.",
          intensity: 8,
          intensityLabel: 'Equilibrata e Strutturata',
          aromaticNotes: ['Cacao amaro', 'Nocciola tostata', 'Nota speziata'],
          formats: ['In Grani', 'Macinato per Espresso'],
          weights: ['250g', '500g', '1kg'],
          formatSummary: 'In Grani / Macinato · 250g · 1kg',
          servingSuggestion: 'Ideale per Espresso tradizionale e Moka italiana.',
          isDemonstrative: true,
          image: {
            src: '/images/product-espresso.webp',
            width: 864,
            height: 1152,
            alt: 'Confezione nera opaca Calabrone Espresso con etichetta avorio e cornice dorata',
          },
        },
        {
          id: 'calabrone-intenso',
          slug: 'calabrone-intenso',
          name: 'Calabrone Intenso',
          editionTag: 'Carattere Forte',
          sensoryDescription:
            'Profilo profondo e vigoroso, ispirato al gusto del Sud Italia per una tazzina corposa, decisa e indimenticabile.',
          extendedStory:
            'Sviluppato per chi ama una personalità intensa fin dal primo aroma, con crema spessa e retrogusto persistente di cioccolato fondente.',
          intensity: 10,
          intensityLabel: 'Decisa e Persistente',
          aromaticNotes: ['Cioccolato fondente', 'Legno nobile', 'Tostatura profonda'],
          formats: ['In Grani', 'Macinato per Espresso'],
          weights: ['250g', '500g', '1kg'],
          formatSummary: 'Latta / Grani · 250g · 1kg',
          servingSuggestion: 'Ideale per Ristretto, Espresso corto e Cappuccino corposo.',
          isDemonstrative: true,
          image: {
            src: '/images/product-intenso.webp',
            width: 864,
            height: 1152,
            alt: 'Latta verde oliva scuro opaco Calabrone Intenso con etichetta carbone e cornice oro antico',
          },
        },
        {
          id: 'calabrone-classico',
          slug: 'calabrone-classico',
          name: 'Calabrone Classico',
          editionTag: 'Tradizione Quotidiana',
          sensoryDescription:
            'Armonia senza tempo tra dolcezza sottile, corpo pieno e aroma accogliente — il compagno quotidiano del rituale italiano.',
          extendedStory:
            'Una lettura versatile della torrefazione tradizionale, equilibrata per accompagnare dal primo caffè del mattino alla pausa del pomeriggio.',
          intensity: 7,
          intensityLabel: 'Armonica e Rotonda',
          aromaticNotes: ['Mandorla dolce', 'Caramello morbido', 'Pane tostato'],
          formats: ['In Grani', 'Macinato per Moka', 'Macinato per Espresso'],
          weights: ['250g', '500g', '1kg'],
          formatSummary: 'In Grani / Moka · 250g · 500g',
          servingSuggestion: 'Versatile per Moka italiana, Espresso e preparazione quotidiana.',
          isDemonstrative: true,
          image: {
            src: '/images/product-classico.webp',
            width: 864,
            height: 1152,
            alt: 'Confezione verde oliva opaco Calabrone Classico con fascia in carta cotone avorio',
          },
        },
        {
          id: 'calabrone-dolce',
          slug: 'calabrone-dolce',
          name: 'Calabrone Dolce',
          editionTag: 'Eleganza Vellutata',
          sensoryDescription:
            'Delicato, aromatico e naturalmente morbido, rivela una trama setosa e un finale elegante privo di amarezza eccessiva.',
          extendedStory:
            'Per momenti di calma e palati che ricercano finezza, profumo raffinato e dolcezza armoniosa in ogni sorso.',
          intensity: 5,
          intensityLabel: 'Morbida e Aromatica',
          aromaticNotes: ['Miele millefiori', "Fiori d'arancio", 'Biscotto al burro'],
          formats: ['In Grani', 'Macinato'],
          weights: ['250g', '500g'],
          formatSummary: 'In Grani / Macinato · 250g · 500g',
          servingSuggestion: 'Ideale per Espresso lungo, Moka delicata ed estrazioni filtro.',
          isDemonstrative: true,
          image: {
            src: '/images/product-dolce.webp',
            width: 864,
            height: 1152,
            alt: 'Confezione in carta avorio Calabrone Dolce con fascia verticale verde oliva e dettagli oro',
          },
        },
      ],
    },
    culture: {
      sectionAria: "La Cultura dell'Espresso Italiano",
      eyebrow: "SEZIONE 05 · CULTURA DELL'ESPRESSO",
      title: 'UN PICCOLO RITUALE. UN GRANDE PIACERE.',
      lead: "In Italia l'espresso non conosce fretta — conosce misura. In pochi istanti l'acqua calda incontra il caffè tostato con maestria per dare vita a un momento di pausa, dialogo e piacere autentico.",
      motto: 'IL VERO CAFFÈ NON SI BEVE SOLTANTO. SI VIVE.',
      badge: 'Rituale Italiano',
      phraseTag: 'Cultura',
      phrases: [
        {
          lead: 'La crema racconta il mestiere.',
          sub: 'Equilibrio tra tostatura, pressione e calore.',
        },
        {
          lead: 'Una tazzina calda, un gesto quotidiano.',
          sub: 'La porcellana custodisce profumo e intensità.',
        },
        {
          lead: 'Il tempo si ferma al bancone.',
          sub: 'Un breve istante che trasforma la giornata.',
        },
      ],
      imageAlt:
        "Rituale italiano dell'espresso: tazzina di porcellana con crema e bicchiere d'acqua su bancone di marmo scuro alla luce del mattino",
    },
    gallery: {
      sectionAria: 'Galleria e Atmosfera di Torrefazione Calabrone',
      eyebrow: 'SEZIONE 06 · ATMOSFERA & DETTAGLI',
      title: 'IL MONDO CALABRONE.',
      subtitle:
        'Frammenti di materia, luce e silenzio che compongono il mondo sensoriale della nostra torrefazione.',
      archiveTag: 'Archivio Visivo · 06 Tavole',
      items: [
        {
          id: 'calabria-atmosphere',
          tag: 'Atmosfera Italiana',
          title: 'Pietra, Ulivo e Luce',
          caption: 'La sobrietà della pietra antica e degli ulivi nella luce dorata del Sud Italia.',
          spanClass: 'md:col-span-5 md:row-span-2',
          aspectClass: 'aspect-[3/4] md:aspect-auto md:h-full',
          image: {
            src: '/images/gallery-calabria.webp',
            width: 864,
            height: 1152,
            alt: 'Arco tradizionale in pietra calcarea e rami di ulivo nella luce calda della Calabria',
          },
        },
        {
          id: 'espresso-cups',
          tag: 'Il Bar Tradizionale',
          title: 'Porcellana e Ottone',
          caption: 'Tazzine in porcellana spessa scaldate sulla macchina a leva tradizionale.',
          spanClass: 'md:col-span-7',
          aspectClass: 'aspect-[4/3] md:aspect-[16/10]',
          image: {
            src: '/images/gallery-cups.webp',
            width: 1152,
            height: 864,
            alt: 'Fila di tazzine italiane in porcellana avorio scaldate su macchina espresso classica in ottone',
          },
        },
        {
          id: 'roasted-beans',
          tag: 'I Chicchi',
          title: 'Tostatura Viva',
          caption: 'Chicchi appena tostati a riposo nella vasca forata di raffreddamento.',
          spanClass: 'md:col-span-4',
          aspectClass: 'aspect-[4/3]',
          image: {
            src: '/images/gallery-beans.webp',
            width: 645,
            height: 380,
            alt: 'Dettaglio ravvicinato di chicchi di caffè appena tostati nella vasca di raffreddamento in ottone',
          },
        },
        {
          id: 'packaging-craft',
          tag: 'Dettagli',
          title: 'Carta e Carattere',
          caption: 'Carta tattile, tipografia classica e finiture ispirate alle storiche torrefazioni.',
          spanClass: 'md:col-span-3',
          aspectClass: 'aspect-[4/3] md:aspect-square',
          image: {
            src: '/images/gallery-packaging.webp',
            width: 674,
            height: 645,
            alt: 'Dettaglio di confezione verde oliva ed etichetta in carta cotone avorio con filetti dorati',
          },
        },
        {
          id: 'jute-sacks',
          tag: 'La Materia Prima',
          title: 'Sacchi di Juta',
          caption: 'Sacchi naturali di juta a riposo nella penombra silenziosa della torrefazione.',
          spanClass: 'md:col-span-7',
          aspectClass: 'aspect-[4/3] md:aspect-auto md:h-[380px]',
          image: {
            src: '/images/gallery-sacks.webp',
            width: 1152,
            height: 864,
            alt: 'Sacchi di juta impilati su legno scuro illuminati da un raggio di luce naturale',
          },
        },
        {
          id: 'roaster-machine',
          tag: 'Il Mestiere',
          title: 'Ferro e Ottone',
          caption: 'Ingranaggi, manometri e ghisa al servizio della precisione artigianale.',
          spanClass: 'md:col-span-5',
          aspectClass: 'aspect-[4/5] md:aspect-auto md:h-[380px]',
          image: {
            src: '/images/gallery-roaster.webp',
            width: 484,
            height: 576,
            alt: 'Dettaglio del tamburo in ghisa e dei manometri in ottone di una tostatrice tradizionale italiana',
          },
        },
      ],
    },
    finalCta: {
      sectionAria: 'Torrefazione Calabrone — Invito Finale',
      eyebrow: 'TORREFAZIONE CALABRONE',
      title: 'IL PIACERE DEL VERO CAFFÈ ITALIANO.',
      text: 'Scopri il mondo Torrefazione Calabrone.',
      subtext: 'Tradizione, carattere e raffinatezza in ogni tazzina.',
      buttonLabel: 'ENTRA NEL NOSTRO MONDO',
    },
    footer: {
      concept: 'Il carattere del caffè italiano.',
      description:
        "Torrefazione artigianale di caffè italiano dedicata all'equilibrio tra aroma, corpo e intensità.",
      socialLabels: {
        social: 'Canali social ufficiali (in preparazione)',
        email: 'Contatto istituzionale',
        web: 'Presenza digitale',
      },
      columns: {
        navigation: 'Navigazione',
        products: 'I Nostri Caffè',
        institutional: 'Istituzionale',
      },
      institutionalLinks: {
        story: 'La Nostra Storia',
        contact: 'Contatto Istituzionale',
        privacy: 'Politica sulla Privacy',
      },
      signature: 'Torrefazione Calabrone — Il carattere del caffè italiano.',
      originLine: 'Torrefazione Artigianale · Italia',
    },
    contactModal: {
      eyebrow: 'Contatto Istituzionale',
      title: 'Entra nel Nostro Mondo.',
      subtitle:
        'Lascia il tuo recapito per ricevere novità, il catalogo ufficiale o parlare di collaborazioni gastronomiche.',
      nameLabel: 'Nome',
      namePlaceholder: 'Il tuo nome completo',
      emailLabel: 'E-mail',
      emailPlaceholder: 'nome@dominio.it',
      interestLabel: 'Interesse',
      profiles: [
        { id: 'appassionato', label: 'Appassionato' },
        { id: 'horeca', label: 'Gastronomia' },
        { id: 'partner', label: 'Distribuzione' },
      ],
      messageLabel: 'Messaggio',
      messagePlaceholder: 'Raccontaci come possiamo accompagnare la tua esperienza con il caffè italiano...',
      prefilledMessage: (subject) => `Desidero ricevere maggiori dettagli su ${subject}.`,
      submitButton: 'Invia Richiesta',
      successTitle: 'Grazie per il tuo messaggio.',
      successBody:
        'La tua richiesta dimostrativa è stata registrata in questa interfaccia. Al momento dell’integrazione dei canali commerciali ufficiali di Torrefazione Calabrone, messaggi come questo verranno inoltrati direttamente alla torrefazione.',
      successButton: "Torna all'Esperienza",
    },
    privacyModal: {
      eyebrow: 'Informativa Istituzionale',
      title: 'Politica sulla Privacy',
      paragraphs: [
        'Torrefazione Calabrone tutela la trasparenza e la riservatezza dei dati personali dei visitatori di questa esperienza digitale.',
        'In questa versione istituzionale dimostrativa, nessun dato inserito nei moduli di contatto viene memorizzato su server esterni o condiviso con terze parti.',
        "Con l'integrazione dei canali commerciali e del catalogo e-commerce ufficiale, la presente informativa sarà aggiornata in conformità alle normative vigenti (GDPR / LGPD).",
      ],
    },
  },
};
