import { course } from "../data/site.ts";
import { ExternalLink } from "../ui/links.tsx";
import { Photo } from "../ui/Photo.tsx";

export function Course() {
  return (
    <section id="curso" className="course">
      <div className="page split">
        <Photo
          name="portas"
          sizes="(width >= 48rem) 50vw, 100vw"
          className="train-window course-photo"
        />
        <div>
          <h2 className="title-lg">Aprenda a profissão com quem vive dela</h2>
          <p className="mt-4 max-w-[34rem] text-lg text-pretty">
            O Curso Profissional de Barbearia é 100% prático, com aulas individuais e o instrutor do
            seu lado. No fim, você recebe o certificado assinado pelo Matheus.
          </p>
          <p className="mt-4 max-w-[34rem] text-lg text-pretty">
            Pedro e Davi começaram assim e hoje fazem parte da equipe.
          </p>
          <div className="actions mt-6 md:mt-8">
            <ExternalLink
              href={course.whatsappUrl}
              event="curso_click"
              placement="curso"
              className="button button-light"
            >
              Quero fazer o curso
            </ExternalLink>
          </div>
          <p className="mt-6 max-w-[34rem] text-pretty">
            Quer começar lendo? O Manual Definitivo do Barbeiro custa R$ 79,90.{" "}
            <ExternalLink href={course.manualUrl} event="manual_click" placement="curso">
              Ver o manual na Hotmart
            </ExternalLink>
          </p>
        </div>
      </div>
    </section>
  );
}
