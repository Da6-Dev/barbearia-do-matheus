import type { ReactNode } from "react";
import { photosPendingApproval } from "../data/photos.ts";
import { site } from "../data/site.ts";
import { BookButton, ExternalLink, PhoneLink } from "./links.tsx";

const home = import.meta.env.BASE_URL;

const sections = [
  { href: `${home}#precos`, label: "Preços", onPhone: true },
  { href: `${home}#equipe`, label: "Equipe" },
  { href: `${home}#curso`, label: "Curso" },
  { href: `${home}#onde-fica`, label: "Onde fica", onPhone: true },
];

function Logo({ className }: { className: string }) {
  return (
    <img
      className={className}
      src={`${home}img/logo.webp`}
      width={560}
      height={440}
      alt={site.name}
    />
  );
}

function Header() {
  return (
    <header className="topbar">
      <div className="page flex h-14 lg:h-16 items-center justify-between gap-4">
        <a href={home} className="flex min-h-11 items-center">
          <Logo className="h-11 w-auto lg:h-12" />
        </a>
        <nav aria-label="Seções" className="ml-auto">
          <ul className="flex gap-1">
            {sections.map(({ href, label, onPhone }) => (
              <li key={href} className={onPhone ? undefined : "hidden lg:block"}>
                <a href={href} className="nav-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <BookButton placement="topo" compact />
      </div>
    </header>
  );
}

function Footer() {
  const { address, legal, instagram } = site;
  return (
    <footer className="footer" data-unapproved-photos={photosPendingApproval || undefined}>
      <div className="page grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-4 py-10 md:grid-cols-[auto_1fr_auto] md:gap-16 md:py-16">
        <Logo className="h-auto w-24 md:w-44" />
        <div>
          <p className="font-semibold">{legal.companyName ?? site.name}</p>
          {legal.cnpj && <p>CNPJ {legal.cnpj}</p>}
          <p>{address.street}</p>
          <p>
            {address.district}, {address.city} - {address.state},{" "}
            <span className="whitespace-nowrap">{address.postalCode}</span>
          </p>
          <p>
            <PhoneLink placement="rodape" />
          </p>
        </div>
        <ul className="col-span-2 flex flex-wrap gap-x-6 md:col-span-1 md:block">
          <li>
            <ExternalLink href={instagram.url} event="instagram_click" placement="rodape">
              Instagram
            </ExternalLink>
          </li>
          <li>
            <a className="text-link" href={`${home}privacidade/`}>
              Política de Privacidade
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
