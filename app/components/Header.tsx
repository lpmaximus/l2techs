"use client";

import Image from "next/image";
import { useState } from "react";
import { empresa } from "@/src/lib/content";
import { LOCALE_COOKIE, localeLabels, locales, type Locale } from "@/src/i18n/config";
import type { Dict } from "@/src/i18n/dictionaries";

// Guarda a escolha do visitante por 1 ano; o proxy passa a respeitá-la.
function remember(l: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
}

export default function Header({ lang, t }: { lang: Locale; t: Dict["nav"] }) {
  const [open, setOpen] = useState(false);
  const links: [string, string][] = [
    ["#servicos", t.servicos],
    ["#portfolio", t.portfolio],
    ["#datapulse", t.datapulse],
    ["#quem", t.quem],
  ];

  return (
    <header>
      <nav className="nav" aria-label="Principal">
        <a className="brand" href="#inicio">
          <Image className="logo" src="/logo.png" width={34} height={34} alt="" priority />
          L2techs
        </a>
        <button className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen((o) => !o)}>
          {t.menu}
        </button>
        <div className={`links${open ? " open" : ""}`} id="links" onClick={() => setOpen(false)}>
          {links.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
        <div className="langs" role="group" aria-label={t.idioma}>
          {locales.map((l) => (
            <a
              key={l}
              href={`/${l}`}
              hrefLang={localeLabels[l].html}
              lang={localeLabels[l].html}
              title={localeLabels[l].name}
              aria-current={l === lang ? "true" : undefined}
              className={l === lang ? "on" : undefined}
              onClick={() => remember(l)}
            >
              {localeLabels[l].short}
            </a>
          ))}
        </div>
        <a className="btn o" href={empresa.datapulseUrl} target="_blank" rel="noopener">
          {t.entrarDatapulse} ↗
        </a>
        <a className="btn d" href="#contato">
          {t.fale}
        </a>
      </nav>
    </header>
  );
}
