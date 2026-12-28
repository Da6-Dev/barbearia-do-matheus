import { team } from "../data/site.ts";
import { Photo } from "../ui/Photo.tsx";

export function Team() {
  return (
    <section id="equipe" className="team">
      <Photo name="matheus" sizes="(width >= 48rem) 50vw, 100vw" className="team-photo" />
      <div className="team-copy">
        <h2 className="title-lg">Quem vai te atender</h2>
        <ul className="mt-5 md:mt-8">
          {team.map(({ name, text }) => (
            <li key={name} className="border-t-2 border-ink py-4 md:py-6">
              <h3 className="title-md">{name}</h3>
              <p className="mt-1 max-w-[34rem] text-pretty">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
