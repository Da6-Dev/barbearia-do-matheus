/**
 * Fotos do Instagram da barbearia (@barbeariadomatheus123), em baixa resolução.
 * Só mude para false com a autorização da barbearia e de quem aparece nelas.
 * Enquanto for true, o site sai com noindex.
 */
export const photosPendingApproval = true;

/** Arquivos em public/img/<nome>-<largura>.webp. width/height são os do maior. */
export const photos = {
  corte: {
    widths: [420, 685],
    height: 920,
    alt: "Matheus sorri enquanto corta o cabelo de um cliente coberto pela capa listrada, com uma guitarra na parede de tijolos",
  },
  poste: {
    widths: [420, 641],
    height: 857,
    alt: "Poste de barbeiro aceso, com listras azuis, brancas e vermelhas, na parede de tijolos",
  },
  infantil: {
    widths: [420, 685],
    height: 610,
    alt: "Criança sentada na cadeira da barbearia, coberta por uma capa do Homem de Ferro",
  },
  matheus: {
    widths: [420, 641],
    height: 857,
    alt: "Matheus na porta da barbearia, de camiseta azul da equipe, fazendo sinal de positivo",
  },
  portas: {
    widths: [420, 685],
    height: 857,
    alt: "Dois homens apertam as mãos diante das portas de vagão da barbearia",
  },
  salao: {
    widths: [420, 641],
    height: 857,
    alt: "Salão com cadeiras de couro caramelo, luminária amarela, cadeiras de cinema antigas e uma cabine telefônica vermelha",
  },
} satisfies Record<string, { widths: [number, number]; height: number; alt: string }>;

export type PhotoName = keyof typeof photos;
