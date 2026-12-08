"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { casos, img } from "@/src/lib/content";

export default function Portfolio() {
  const [sel, setSel] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (sel !== null && !d.open) d.showModal();
    if (sel === null && d.open) d.close();
  }, [sel]);

  const c = sel !== null ? casos[sel] : null;

  return (
    <section className="band" id="portfolio" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="center">
          <p className="eb">Portfólio</p>
          <h2>Experiência em projetos industriais</h2>
          <p className="sub">Projetos de bombeamento, HVAC, estruturas e equipamentos que sustentam a engenharia da L2techs.</p>
        </div>
        <div className="cards">
          {casos.map((k, i) => (
            <button key={k.titulo} className="card" aria-haspopup="dialog" onClick={() => setSel(i)}>
              <span className="ph">
                <Image src={img(k.imagens[0][0])} alt={k.imagens[0][1]} width={800} height={600} sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 380px" />
              </span>
              <span className="tag">{k.tag}</span>
              <span className="tx">
                <h3>{k.titulo}</h3>
                <p>{k.setor}</p>
                <span className="more">Ver projeto →</span>
              </span>
            </button>
          ))}
        </div>
        <p className="note center">Projetos desenvolvidos pelo responsável técnico da L2techs. Imagens marcadas como ilustrativas não são fotos de obra.</p>
      </div>

      <dialog ref={dlg} aria-labelledby="dlgT" onClose={() => setSel(null)} onClick={(e) => e.target === dlg.current && setSel(null)}>
        {c && (
          <div className="dl">
            <div className="dl-h">
              <h2 id="dlgT">{c.titulo}</h2>
              <button className="x" aria-label="Fechar" onClick={() => setSel(null)}>
                ×
              </button>
            </div>
            <div className="meta">
              <span>{c.setor}</span>
              <span>{c.tag}</span>
            </div>
            <div className="gal">
              {c.imagens.map(([n, cap]) => (
                <figure key={n}>
                  <Image src={img(n)} alt={cap} width={1400} height={1050} sizes="(max-width: 600px) 100vw, 440px" style={{ width: "100%", height: "auto" }} />
                  <figcaption>{cap}</figcaption>
                </figure>
              ))}
            </div>
            <section>
              <b>Escopo</b>
              <p>{c.escopo}</p>
            </section>
            <section>
              <b>Ferramentas</b>
              <p>{c.ferramentas}</p>
            </section>
          </div>
        )}
      </dialog>
    </section>
  );
}
