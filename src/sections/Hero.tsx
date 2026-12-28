import { site } from "../data/site.ts";
import { BookButton, WhatsAppButton } from "../ui/links.tsx";
import { Photo } from "../ui/Photo.tsx";

export function Hero() {
  return (
    <section className="hero">
      <Photo name="hero" sizes="(width >= 48rem) 56vw, 100vw" className="hero-photo" eager />
      <div className="page hero-copy">
        <h1 className="title-hero">
          Barba, <br />
          cabelo <br />
          <span className="text-accent">e amigos</span>
        </h1>
        <p className="mt-5 text-lg text-pretty">
          Barbearia raiz no Boa Vista, em Itajubá, para adultos e crianças. Nota {site.rating.score}{" "}
          no Google.
        </p>
        <div className="actions mt-6" data-hero-actions>
          <BookButton placement="hero" />
          <WhatsAppButton placement="hero" />
        </div>
      </div>
    </section>
  );
}
