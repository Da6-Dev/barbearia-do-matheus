import { Awning } from "../ui/Awning.tsx";
import { BookButton, WhatsAppButton } from "../ui/links.tsx";
import { Photo } from "../ui/Photo.tsx";

export function Hero() {
  return (
    <section className="hero">
      <Awning />
      <div className="hero-wall">
        <div className="hero-copy">
          <h1 className="title-hero">
            Barba, <br />
            cabelo <br />e amigos.
          </h1>
          <p className="mt-6 max-w-[27rem] text-lg text-pretty">
            Barbearia raiz no Boa Vista, em Itajubá, para adultos e crianças.
          </p>
          <div className="mt-7 flex flex-wrap gap-3" data-hero-actions>
            <BookButton placement="hero" />
            <WhatsAppButton placement="hero" />
          </div>
        </div>
        <Photo name="corte" sizes="(width >= 64rem) 50vw, 100vw" className="hero-photo" eager />
      </div>
    </section>
  );
}
