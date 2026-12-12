export interface Product {
  id: string;
  slug: string;
  name: string;
  editionTag: string;
  sensoryDescription: string;
  extendedStory: string;
  intensity: number; // 1 to 10 editorial scale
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

export const PRODUCTS_SECTION_META = {
  eyebrow: 'SEZIONE 04 · LA COLLEZIONE',
  title: 'IL NOSTRO CAFFÈ.',
  subtitle:
    'Quatro expressões pensadas para revelar diferentes nuances do caráter italiano — do espresso encorpado e marcante ao perfil aveludado e equilibrado.',
  demonstrativeNotice:
    'Coleção demonstrativa concebida como vitrine editorial, estruturada para integração futura com o catálogo comercial oficial.',
} as const;

export const PRODUCTS: Product[] = [
  {
    id: 'calabrone-espresso',
    slug: 'calabrone-espresso',
    name: 'Calabrone Espresso',
    editionTag: 'Linea Espresso',
    sensoryDescription:
      'Estrutura clássica de bar italiano, com crema densa e persistente, corpo aveludado e finalização limpa e prolongada.',
    extendedStory:
      'Pensado para exaltar a extração em máquina de espresso tradicional, oferece equilíbrio firme entre presença aromática e maciez no paladar.',
    intensity: 8,
    intensityLabel: 'Equilibrata e Strutturata',
    aromaticNotes: ['Cacau amargo', 'Avelã tostada', 'Toque especiado'],
    formats: ['Grani (Em grãos)', 'Macinato per Espresso'],
    weights: ['250g', '500g', '1kg'],
    formatSummary: 'Grani / Macinato · 250g · 1kg',
    servingSuggestion: 'Ideal para Espresso tradicional e Moka italiana.',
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
    editionTag: 'Carattere Forte',
    sensoryDescription:
      'Perfil profundo e vigoroso, inspirado na preferência do sul da Itália por uma xícara encorpada, vibrante e inesquecível.',
    extendedStory:
      'Desenvolvido para quem aprecia personalidade intensa desde o primeiro aroma, com crema espessa e retrogosto persistente de chocolate escuro.',
    intensity: 10,
    intensityLabel: 'Decisa e Persistente',
    aromaticNotes: ['Chocolate amargo', 'Madeira nobre', 'Tostado profundo'],
    formats: ['Grani (Em grãos)', 'Macinato per Espresso'],
    weights: ['250g', '500g', '1kg'],
    formatSummary: 'Lata / Grani · 250g · 1kg',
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
    editionTag: 'Tradizione Quotidiana',
    sensoryDescription:
      'Harmonia atemporal entre doçura sutil, corpo médio-pleno e aroma acolhedor — o companheiro diário do ritual italiano.',
    extendedStory:
      'Uma leitura versátil da torrefação tradicional, equilibrada para acompanhar desde a primeira xícara da manhã até a pausa após o almoço.',
    intensity: 7,
    intensityLabel: 'Armonica e Rotonda',
    aromaticNotes: ['Amêndoa doce', 'Caramelo suave', 'Pão tostado'],
    formats: ['Grani (Em grãos)', 'Macinato per Moka', 'Macinato per Espresso'],
    weights: ['250g', '500g', '1kg'],
    formatSummary: 'Grani / Moka · 250g · 500g',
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
    editionTag: 'Eleganza Vellutata',
    sensoryDescription:
      'Delicado, aromático e naturalmente adocicado, revelando textura sedosa e finalização elegante sem amargor excessivo.',
    extendedStory:
      'Para momentos de contemplação e paladares que buscam delicadeza, perfume refinado e doçura equilibrada em cada gole.',
    intensity: 5,
    intensityLabel: 'Morbida e Aromatica',
    aromaticNotes: ['Mel silvestre', 'Flor de laranjeira', 'Biscoito amanteigado'],
    formats: ['Grani (Em grãos)', 'Macinato'],
    weights: ['250g', '500g'],
    formatSummary: 'Grani / Macinato · 250g · 500g',
    servingSuggestion: 'Ideal para Espresso lungo, Moka delicada e métodos filtrados.',
    isDemonstrative: true,
    image: {
      src: '/images/product-dolce.webp',
      width: 864,
      height: 1152,
      alt: 'Embalagem em papel marfim claro do café Calabrone Dolce com faixa vertical verde-oliva e moldura dourada',
    },
  },
];
