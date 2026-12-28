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
            Barba, <br className="hidden md:block" />
            cabelo <br />e amigos.
          </h1>
          <p className="mt-3 max-w-[27rem] text-lg md:mt-6 text-pretty">
            Barbearia raiz no Boa Vista, em Itajubá, para adultos e crianças.
          </p>
          <div className="actions mt-5 md:mt-7" data-hero-actions>
            <BookButton placement="hero" />
            <WhatsAppButton placement="hero" />
          </div>
        </div>
        <Photo name="corte" sizes="(width >= 48rem) 50vw, 100vw" className="hero-photo" eager />
      </div>
    </section>
  );
}
