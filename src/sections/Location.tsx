import { site } from "../data/site.ts";
import { BookButton, ExternalLink, PhoneLink, WhatsAppButton } from "../ui/links.tsx";
import { Photo } from "../ui/Photo.tsx";

export function Location() {
  const { address, openingHours, paymentMethods } = site;
  return (
    <section id="onde-fica" className="py-section">
      <div className="page split split-top">
        <div>
          <h2 className="title-lg">Procure o toldo listrado</h2>
          <address className="mt-4 text-lg md:text-xl not-italic">
            {address.street}
            <br />
            {address.district}, {address.city} - {address.state}
          </address>
          <p className="flex flex-wrap gap-x-8">
            <ExternalLink href={site.mapsUrl} event="rota_click" placement="onde_fica">
              Abrir no mapa
            </ExternalLink>
            <PhoneLink placement="onde_fica" />
          </p>
          <table className="timetable">
            <caption className="sr-only">Horário de funcionamento</caption>
            <tbody>
              {openingHours.map(({ label, opens, closes }) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>
                    {opens} às {closes}
                  </td>
                </tr>
              ))}
              <tr>
                <th scope="row">Domingo</th>
                <td>Fechado</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-6 max-w-[30rem] text-pretty">
            Aceitamos {paymentMethods}. Tem estacionamento, Wi-Fi, café e entrada acessível.
          </p>
          <div className="actions mt-6 md:mt-8">
            <BookButton placement="onde_fica" />
            <WhatsAppButton placement="onde_fica" />
          </div>
        </div>
        <Photo
          name="salao"
          sizes="(width >= 48rem) 50vw, 100vw"
          className="train-window salon-photo"
        />
      </div>
    </section>
  );
}
