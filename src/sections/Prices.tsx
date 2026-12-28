import { mainPrices, priceGroups } from "../data/site.ts";
import { BookButton } from "../ui/links.tsx";
import { Photo } from "../ui/Photo.tsx";

export function Prices() {
  return (
    <section id="precos" className="prices">
      <div className="page">
        <h2 className="title-lg">Quanto custa</h2>
        <ul className="main-prices">
          {mainPrices.map(({ name, price, photo }) => (
            <li key={name}>
              <Photo name={photo} sizes="(width >= 48rem) 30vw, 40vw" className="price-photo" />
              <div className="price-caption">
                <h3 className="title-md">{name}</h3>
                <p className="price-big">R$ {price}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="price-board">
          {priceGroups.map(({ title, items }) => (
            <details key={title} className="price-group" data-price-group open>
              <summary>
                <h3 className="label-lg">{title}</h3>
              </summary>
              <ul>
                {items.map(({ name, price }) => (
                  <li key={name} className="price-row">
                    <span>{name}</span>
                    <span className="price-value">R$ {price}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <div className="actions mt-8 md:mt-12">
          <BookButton placement="precos" />
        </div>
      </div>
    </section>
  );
}
