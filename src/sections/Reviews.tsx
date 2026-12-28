import { reviews, site } from "../data/site.ts";
import { Photo } from "../ui/Photo.tsx";

export function Reviews() {
  return (
    <section className="reviews">
      <Photo name="cadeira" sizes="(width >= 48rem) 75vw, 100vw" className="reviews-photo" />
      <div className="page reviews-copy">
        <h2 className="label-lg text-accent">
          Nota {site.rating.score} em {site.rating.count} avaliações no Google
        </h2>
        <blockquote className="title-lg mt-4 max-w-[15em]">“{reviews.featured}”</blockquote>
        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12 lg:max-w-[42rem]">
          {reviews.others.map(({ author, text }) => (
            <figure key={author}>
              <blockquote className="text-pretty">“{text}”</blockquote>
              <figcaption className="mt-2 font-semibold">{author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
