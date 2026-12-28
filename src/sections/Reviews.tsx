import { reviews, site } from "../data/site.ts";
import { Photo } from "../ui/Photo.tsx";

export function Reviews() {
  return (
    <section className="reviews">
      <Photo name="poste" sizes="(width >= 48rem) 40vw, 30vw" className="reviews-photo" />
      <div className="reviews-copy">
        <div className="reviews-head">
          <h2 className="reviews-score">
            <span className="sign-number">{site.rating.score}</span>
            <span className="title-sm">
              no Google, em <br />
              {site.rating.count} avaliações
            </span>
          </h2>
          <blockquote className="title-md mt-6 md:mt-10">“{reviews.featured}”</blockquote>
        </div>
        <div className="reviews-others">
          {reviews.others.map(({ author, text }) => (
            <figure key={author} className="border-t-2 border-ink pt-5">
              <blockquote className="text-pretty">“{text}”</blockquote>
              <figcaption className="mt-3 font-semibold">{author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
