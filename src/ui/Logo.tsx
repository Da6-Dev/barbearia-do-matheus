import { site } from "../data/site.ts";

export function Logo({ className }: { className: string }) {
  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}img/logo.webp`}
      width={560}
      height={440}
      alt={site.name}
    />
  );
}
