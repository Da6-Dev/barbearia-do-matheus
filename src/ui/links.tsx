import type { ReactNode } from "react";
import { site } from "../data/site.ts";

type LinkProps = {
  href: string;
  event: string;
  placement: string;
  className?: string;
  children: ReactNode;
};

/** Link externo com aviso de nova aba e gancho de medição. */
export function ExternalLink({
  href,
  event,
  placement,
  className = "text-link",
  children,
}: LinkProps) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener"
      data-event={event}
      data-placement={placement}
    >
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}

/** Ação principal do site. */
export function BookButton({ placement, compact }: { placement: string; compact?: boolean }) {
  return (
    <ExternalLink
      href={site.bookingUrl}
      event="agendar_click"
      placement={placement}
      className={`button button-book ${compact ? "button-compact" : ""}`}
    >
      Agendar horário
    </ExternalLink>
  );
}

export function WhatsAppButton({ placement }: { placement: string }) {
  return (
    <ExternalLink
      href={site.whatsappUrl}
      event="whatsapp_click"
      placement={placement}
      className="button button-outline"
    >
      <span>
        <span className="max-md:sr-only">Chamar no </span>WhatsApp
      </span>
    </ExternalLink>
  );
}

export function PhoneLink({ placement }: { placement: string }) {
  return (
    <a
      className="text-link"
      href={`tel:${site.phone.e164}`}
      data-event="ligar_click"
      data-placement={placement}
    >
      {site.phone.display}
    </a>
  );
}
