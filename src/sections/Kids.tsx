import { Logo } from "../ui/Logo.tsx";
import { Photo } from "../ui/Photo.tsx";

export function Kids() {
  return (
    <section id="criancas" className="half kids">
      <Photo name="infantil" sizes="(width >= 48rem) 45vw, 100vw" className="half-photo" />
      <div className="half-copy">
        <Logo className="kids-logo" />
        <h2 className="title-lg">Do primeiro corte em diante</h2>
        <p className="mt-4 max-w-[32rem] text-lg text-pretty">
          Atendemos crianças, incluindo crianças atípicas. Se o seu filho precisa de algum cuidado
          especial, conte para a gente antes de vir. Até 5 anos, o corte custa R$ 45.
        </p>
      </div>
    </section>
  );
}
