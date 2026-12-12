export interface ProcessStep {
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

export const PROCESS_SECTION_META = {
  eyebrow: 'SEZIONE 03 · IL METODO ARTIGIANALE',
  title: "L'ARTE DELLA TOSTATURA.",
  intro:
    'Cada etapa do nosso processo respeita o ritmo natural do grão. Do olhar atento na escolha à xícara final, o cuidado artesanal conduz o resultado.',
} as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'SELEZIONE',
    subtitle: 'Seleção criteriosa dos grãos',
    description:
      'Tudo começa na matéria-prima. Cada lote é avaliado com rigor visual e olfativo para preservar somente grãos íntegros e dignos do padrão italiano.',
    editorialNote: 'Cura nella scelta',
    image: {
      src: '/images/process-01-selezione.webp',
      width: 1152,
      height: 864,
      alt: 'Grãos de café selecionados dispostos sobre mesa de madeira escura com colher de latão artesanal',
    },
  },
  {
    number: '02',
    title: 'TOSTATURA',
    subtitle: 'Torra que valoriza cada característica',
    description:
      'O calor é conduzido com equilíbrio e sensibilidade para desenvolver o perfil aromático, a doçura natural e o corpo estruturado de cada café.',
    editorialNote: 'Calore e misura',
    image: {
      src: '/images/process-02-tostatura.webp',
      width: 1152,
      height: 864,
      alt: 'Grãos recém-torrados caindo na bandeja de resfriamento de um torrador tradicional italiano com vapor aromático',
    },
  },
  {
    number: '03',
    title: 'CONTROLLO',
    subtitle: 'Atenção à qualidade e consistência',
    description:
      'Após a torra, cada perfil passa por verificação constante de cor, aroma e degustação, garantindo fidelidade e harmonia lote após lote.',
    editorialNote: 'Rigore e costanza',
    image: {
      src: '/images/process-03-controllo.webp',
      width: 1152,
      height: 864,
      alt: 'Mesa de controle de qualidade com bandejas de latão, xícaras de degustação e balança tradicional',
    },
  },
  {
    number: '04',
    title: 'ESPERIENZA',
    subtitle: 'Um café com personalidade própria',
    description:
      'O encontro final na xícara traduz todo o percurso: crema persistente, aroma marcante e um paladar que honra o verdadeiro ritual italiano.',
    editorialNote: 'Il risultato in tazza',
    image: {
      src: '/images/process-04-esperienza.webp',
      width: 1152,
      height: 864,
      alt: 'Extração aveludada de espresso italiano diretamente do porta-filtro em xícara de porcelana aquecida',
    },
  },
];
