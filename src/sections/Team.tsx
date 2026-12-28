import { team } from "../data/site.ts";
import { Photo } from "../ui/Photo.tsx";

export function Team() {
  return (
    <section id="equipe" className="half half-reverse team">
      <Photo name="equipe" sizes="(width >= 48rem) 45vw, 100vw" className="half-photo" />
      <div className="half-copy">
        <h2 className="title-lg">Quem vai te atender</h2>
        <ul className="mt-6 grid gap-6">
          {team.map(({ name, text }) => (
            <li key={name}>
              <h3 className="label-lg">{name}</h3>
              <p className="mt-1 max-w-[32rem] text-pretty">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
