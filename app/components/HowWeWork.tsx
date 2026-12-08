"use client";

import Image from "next/image";
import { useState } from "react";
import { img, passos } from "@/src/lib/content";

export default function HowWeWork() {
  const [ativo, setAtivo] = useState(0);
  const p = passos[ativo];
  return (
    <section className="band" style={{ paddingTop: 0 }}>
      <div className="wrap how">
        <div>
          <p className="eb">Como trabalhamos</p>
          <h2>Conceber, detalhar e verificar</h2>
          <div className="steps">
            {passos.map((s, i) => (
              <button key={s.titulo} className={`step${i === ativo ? " on" : ""}`} onClick={() => setAtivo(i)} aria-expanded={i === ativo}>
                <span className="h">
                  <span>{s.titulo}</span>
                  <span>→</span>
                </span>
                <p>{s.texto}</p>
              </button>
            ))}
          </div>
        </div>
        <div className="dpanel">
          <figure>
            <Image src={img(p.img)} alt={p.legenda} width={1400} height={1050} sizes="(max-width: 960px) 100vw, 600px" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <figcaption>{p.legenda}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
