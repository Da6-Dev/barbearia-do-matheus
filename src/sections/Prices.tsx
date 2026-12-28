import { mainPrices, priceGroups } from "../data/site.ts";
import { BookButton } from "../ui/links.tsx";

export function Prices() {
  return (
    <section id="precos" className="prices">
      <div className="page">
        <h2 className="title-lg">Quanto custa</h2>
        <ul className="main-prices">
          {mainPrices.map(({ name, price }) => (
            <li key={name}>
              <span className="sign-number">
                <small>R$</small> {price}
              </span>
              <span className="title-sm">{name}</span>
            </li>
          ))}
        </ul>
        <div className="price-board">
          {priceGroups.map(({ title, items }) => (
            <div key={title}>
              <h3 className="title-md">{title}</h3>
              <ul className="mt-3">
                {items.map(({ name, price }) => (
                  <li key={name} className="price-row">
                    <span>{name}</span>
                    <span className="price-value">R$ {price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <BookButton placement="precos" />
        </div>
      </div>
    </section>
  );
}
