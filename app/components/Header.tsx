"use client";

import Image from "next/image";
import { useState } from "react";
import { empresa } from "@/src/lib/content";

const links = [
  ["#servicos", "Serviços"],
  ["#portfolio", "Portfólio"],
  ["#datapulse", "DataPulse"],
  ["#quem", "Quem somos"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <nav className="nav" aria-label="Principal">
        <a className="brand" href="#inicio">
          <Image className="logo" src="/logo.png" width={34} height={34} alt="" priority />
          L2techs
        </a>
        <button className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen((o) => !o)}>
          Menu
        </button>
        <div className={`links${open ? " open" : ""}`} id="links" onClick={() => setOpen(false)}>
          {links.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
        <a className="btn o" href={empresa.datapulseUrl} target="_blank" rel="noopener">
          Entrar no DataPulse ↗
        </a>
        <a className="btn d" href="#contato">
          Fale com um engenheiro
        </a>
      </nav>
    </header>
  );
}
