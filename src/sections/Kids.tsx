import { Photo } from "../ui/Photo.tsx";

export function Kids() {
  return (
    <section id="criancas" className="py-section">
      <div className="page split">
        <div>
          <h2 className="title-lg">Aqui o corte tem capa de herói</h2>
          <p className="mt-6 max-w-[34rem] text-lg text-pretty">
            Atendemos desde o primeiro corte, incluindo crianças atípicas. Se o seu filho precisa de
            algum cuidado especial, conte para a gente antes de vir. Até 5 anos, o corte custa
            R$ 45.
          </p>
        </div>
        <Photo name="infantil" sizes="(width >= 64rem) 40rem, 100vw" className="train-window" />
      </div>
    </section>
  );
}
