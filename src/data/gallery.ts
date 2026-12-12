export interface GalleryItem {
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

export const GALLERY_SECTION_META = {
  eyebrow: 'SEZIONE 06 · ATMOSFERA & DETTAGLI',
  title: 'IL MONDO CALABRONE.',
  subtitle:
    'Fragmentos de matéria, luz e silêncio que constroem o universo sensorial da nossa torrefação.',
} as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'calabria-atmosphere',
    tag: 'Atmosfera Italiana',
    title: 'Pietra, Ulivo e Luce',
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
    tag: 'Il Bar Tradizionale',
    title: 'Porcellana e Ottone',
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
    tag: 'I Chicchi',
    title: 'Tostatura Viva',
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
    tag: 'Dettagli',
    title: 'Carta e Carattere',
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
    tag: 'La Materia Prima',
    title: 'Sacchi di Juta',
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
    tag: 'Il Mestiere',
    title: 'Ferro e Ottone',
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
];
