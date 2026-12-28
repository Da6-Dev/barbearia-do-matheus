import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { photosPendingApproval } from "./data/photos.ts";
import { Home } from "./pages/Home.tsx";
import { NotFound } from "./pages/NotFound.tsx";
import { Privacy } from "./pages/Privacy.tsx";
import { Seo, type SeoProps } from "./Seo.tsx";

export type PageId = "home" | "privacy" | "notFound";

const pages: Record<PageId, { body: ReactElement; seo: Omit<SeoProps, "siteUrl"> }> = {
  home: {
    body: <Home />,
    seo: {
      path: "/",
      title: "Barbearia em Itajubá, Boa Vista | Barbearia do Matheus",
      description:
        "Corte, barba e atendimento infantil no Boa Vista, em Itajubá. Nota 5,0 no Google com mais de 300 avaliações. Agende seu horário on-line.",
      // Sem autorização das fotos, o site não deve aparecer no Google.
      indexable: !photosPendingApproval,
    },
  },
  privacy: {
    body: <Privacy />,
    seo: {
      path: "/privacidade/",
      title: "Política de Privacidade | Barbearia do Matheus",
      description:
        "O site da Barbearia do Matheus não usa cookies nem formulários. Veja o que acontece com seus dados aqui e nos links externos.",
      indexable: false,
    },
  },
  notFound: {
    body: <NotFound />,
    seo: {
      title: "Página não encontrada | Barbearia do Matheus",
      description: "Esta página não existe. Volte ao início ou agende seu horário.",
      indexable: false,
    },
  },
};

export function render(page: PageId, siteUrl: string | undefined) {
  const { body, seo } = pages[page];
  return {
    head: renderToStaticMarkup(<Seo {...seo} siteUrl={siteUrl} />),
    body: renderToStaticMarkup(body),
  };
}
