import type { PhotoName } from "./photos.ts";

type OpeningHours = {
  label: string;
  /** Dias no padrão schema.org. */
  days: string[];
  opens: string;
  closes: string;
};

export type Price = { name: string; price: number };

type Site = {
  name: string;
  phone: { display: string; e164: string };
  bookingUrl: string;
  whatsappUrl: string;
  address: { street: string; district: string; city: string; state: string; postalCode: string };
  mapsUrl: string;
  instagram: { handle: string; url: string };
  rating: { score: string; count: number };
  paymentMethods: string;
  openingHours: OpeningHours[];
  /** Dados do rodapé e da política. Aparecem quando preenchidos. */
  legal: { companyName?: string; cnpj?: string; email?: string };
};

const whatsapp = (text: string) =>
  `https://wa.me/5535991875291?text=${encodeURIComponent(text).replaceAll("'", "%27")}`;

export const site: Site = {
  name: "Barbearia do Matheus",
  phone: { display: "(35) 99187-5291", e164: "+5535991875291" },
  bookingUrl: "https://sites.appbarber.com.br/barbeariadomath-ml4v",
  whatsappUrl: whatsapp("Oi! Vi o site da barbearia e queria tirar uma dúvida."),
  address: {
    street: "Av. Silvestre Antônio Junqueira Ferraz, 1264",
    district: "Boa Vista",
    city: "Itajubá",
    state: "MG",
    postalCode: "37505-130",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Barbearia%20do%20Matheus%2C%20Itajub%C3%A1%20-%20MG",
  instagram: {
    handle: "@barbeariadomatheus123",
    url: "https://www.instagram.com/barbeariadomatheus123/",
  },
  /** Google, 28/12/2026. */
  rating: { score: "5,0", count: 335 },
  paymentMethods: "Pix, dinheiro e cartão",
  openingHours: [
    {
      label: "Segunda a sexta",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "18:30",
    },
    { label: "Sábado", days: ["Saturday"], opens: "08:00", closes: "16:00" },
  ],
  legal: {},
};

/** Preços do AppBarber em 28/12/2026. */
export const mainPrices: (Price & { photo: PhotoName })[] = [
  { name: "Corte", price: 40, photo: "corte" },
  { name: "Barba com toalha quente", price: 40, photo: "barba" },
  { name: "Corte + barba", price: 80, photo: "completo" },
];

export const priceGroups: { title: string; items: Price[] }[] = [
  {
    title: "Cabelo",
    items: [
      { name: "Corte navalhado", price: 45 },
      { name: "Corte infantil, até 5 anos", price: 45 },
      { name: "Luzes", price: 90 },
      { name: "Hidratação", price: 30 },
      { name: "Relaxamento", price: 30 },
      { name: "Pezinho", price: 10 },
      { name: "Desenho ou freestyle", price: 10 },
    ],
  },
  {
    title: "Rosto",
    items: [
      { name: "Limpeza de pele", price: 30 },
      { name: "Sobrancelha", price: 10 },
      { name: "Higienização de nariz", price: 10 },
      { name: "Higienização de orelhas", price: 10 },
    ],
  },
  {
    title: "Combinados",
    items: [
      { name: "Corte + sobrancelha", price: 50 },
      { name: "Barba + pezinho", price: 50 },
      { name: "Corte + hidratação", price: 70 },
      { name: "Corte + barba + sobrancelha", price: 90 },
      { name: "Corte + barba + limpeza de pele", price: 110 },
      { name: "Corte + luzes", price: 130 },
      { name: "Completo: cabelo, barba e rosto", price: 150 },
    ],
  },
];

/** Avaliações públicas do Google, copiadas sem alteração. */
export const reviews = {
  featured: "Atendimento excelente, corte sempre no talento e os caras são gente boa demais!",
  others: [
    {
      author: "Amanda",
      text: "Levei meus dois filhos para cortar o cabelo e foi muito bom. Atendimento ótimo e os cortes ficaram uma maravilha. Recomendo!",
    },
    {
      author: "Mateus",
      text: "Equipe show, ótimos profissionais! Barbeiro Davi e Matheus sempre entregando cortes de qualidade! Sempre um bom serviço e boa conversa! Recomendo!!!",
    },
  ],
};

export const team = [
  {
    name: "Matheus Marcelino",
    text: "Barbeiro, instrutor e professor. É ele quem assina o certificado do curso da barbearia.",
  },
  {
    name: "Pedro Jóia",
    text: "Chegou como aluno, está na equipe há 6 anos e hoje também é instrutor.",
  },
  {
    name: "Davi Martins",
    text: "Também fez o curso aqui. Há 3 anos atende na mesma barbearia onde aprendeu.",
  },
];

export const course = {
  whatsappUrl: whatsapp("Olá, Matheus! Quero saber mais sobre o curso de barbeiro."),
  manualUrl:
    "https://hotmart.com/pt-br/marketplace/produtos/manual-definitivo-do-barbeiro-do-basico-ao-profissional/B101514198J",
};
