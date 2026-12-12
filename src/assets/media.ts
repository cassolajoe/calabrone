export interface MediaAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const MEDIA_ASSETS = {
  logo: {
    src: '/images/logo-calabrone.webp',
    fallbackSrc: '/images/logo-calabrone.png',
    originalSrc: '/images/logo-calabrone-original.jpg',
    width: 744,
    height: 609,
  },
  hero: '/images/hero-espresso.webp',
  story: '/images/story-roastery.webp',
  process: {
    selezione: '/images/process-01-selezione.webp',
    tostatura: '/images/process-02-tostatura.webp',
    controllo: '/images/process-03-controllo.webp',
    esperienza: '/images/process-04-esperienza.webp',
  },
  products: {
    espresso: '/images/product-espresso.webp',
    intenso: '/images/product-intenso.webp',
    classico: '/images/product-classico.webp',
    dolce: '/images/product-dolce.webp',
  },
  culture: '/images/culture-espresso.webp',
  gallery: {
    calabria: '/images/gallery-calabria.webp',
    cups: '/images/gallery-cups.webp',
    beans: '/images/gallery-beans.webp',
    packaging: '/images/gallery-packaging.webp',
    sacks: '/images/gallery-sacks.webp',
    roaster: '/images/gallery-roaster.webp',
  },
} as const;
