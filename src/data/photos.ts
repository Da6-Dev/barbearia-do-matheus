/**
 * Fotos ILUSTRATIVAS (Unsplash), só para apresentar o site ao cliente.
 * Nenhuma mostra a barbearia, a equipe ou clientes reais. Ao trocar pelas fotos
 * verdadeiras, mude para false. Enquanto for true, o site sai com noindex.
 */
export const photosAreDemo = true;

/** Arquivos em public/img/<nome>-<largura>.webp. width/height são os do maior. */
export const photos = {
  hero: {
    widths: [800, 1400],
    height: 1700,
    alt: "Barbeiro de bigode dá uma gargalhada enquanto atende um cliente",
  },
  corte: { widths: [600, 900], height: 1125, alt: "Corte degradê sendo acabado com o pente" },
  barba: {
    widths: [600, 900],
    height: 1125,
    alt: "Homem de bigode com o rosto coberto de espuma de barbear",
  },
  completo: {
    widths: [600, 900],
    height: 1125,
    alt: "Cliente deitado na cadeira com toalha quente no rosto",
  },
  cadeira: {
    widths: [900, 1600],
    height: 1107,
    alt: "Cadeira de barbeiro vermelha em uma sala antiga com quadros na parede",
  },
  infantil: {
    widths: [700, 1200],
    height: 1802,
    alt: "Menino de capa vermelha na cadeira, com o barbeiro ao fundo",
  },
  equipe: {
    widths: [700, 1200],
    height: 1800,
    alt: "Barbeiro de avental de couro com tesouras no bolso",
  },
  curso: {
    widths: [700, 1200],
    height: 960,
    alt: "Barbeiro de boina corta o cabelo de um cliente diante do espelho",
  },
  salao: {
    widths: [700, 1200],
    height: 960,
    alt: "Três cadeiras de barbeiro diante de uma parede de tijolos",
  },
} satisfies Record<string, { widths: [number, number]; height: number; alt: string }>;

export type PhotoName = keyof typeof photos;
