import { Course } from "../sections/Course.tsx";
import { Hero } from "../sections/Hero.tsx";
import { Kids } from "../sections/Kids.tsx";
import { Location } from "../sections/Location.tsx";
import { Prices } from "../sections/Prices.tsx";
import { Reviews } from "../sections/Reviews.tsx";
import { Team } from "../sections/Team.tsx";
import { Layout } from "../ui/Layout.tsx";
import { BookButton } from "../ui/links.tsx";

export function Home() {
  return (
    <Layout>
      <Hero />
      <div className="pole" aria-hidden="true" />
      <Prices />
      <Reviews />
      <Kids />
      <Team />
      <Course />
      <Location />
      <div className="book-bar" data-book-bar>
        <BookButton placement="barra_celular" />
      </div>
    </Layout>
  );
}
