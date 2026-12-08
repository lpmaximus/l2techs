"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { capaPosicao, casoImagens, img } from "@/src/lib/content";
import type { Dict } from "@/src/i18n/dictionaries";

export default function Portfolio({ t }: { t: Dict["portfolio"] }) {
  const [sel, setSel] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (sel !== null && !d.open) d.showModal();
    if (sel === null && d.open) d.close();
  }, [sel]);

  const c = sel !== null ? t.casos[sel] : null;
  const imgs = sel !== null ? casoImagens[sel] : [];

  return (
    <section className="band" id="portfolio" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="center">
          <p className="eb">{t.eb}</p>
          <h2>{t.titulo}</h2>
          <p className="sub">{t.sub}</p>
        </div>
        <div className="cards">
          {t.casos.map((k, i) => (
            <button key={k.titulo} className="card" aria-haspopup="dialog" onClick={() => setSel(i)}>
              <span className="ph">
                <Image src={img(casoImagens[i][0])} alt={k.legendas[0]} width={800} height={600} sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 380px" style={{ objectPosition: capaPosicao[casoImagens[i][0]] ?? "center" }} />
              </span>
              <span className="tag">{k.tag}</span>
              <span className="tx">
                <h3>{k.titulo}</h3>
                <p>{k.setor}</p>
                <span className="more">{t.verProjeto}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="note center">{t.nota}</p>
      </div>

      <dialog ref={dlg} aria-labelledby="dlgT" onClose={() => setSel(null)} onClick={(e) => e.target === dlg.current && setSel(null)}>
        {c && (
          <div className="dl">
            <div className="dl-h">
              <h2 id="dlgT">{c.titulo}</h2>
              <button className="x" aria-label={t.fechar} onClick={() => setSel(null)}>
                ×
              </button>
            </div>
            <div className="meta">
              <span>{c.setor}</span>
              <span>{c.tag}</span>
            </div>
            <div className="gal">
              {imgs.map((n, j) => (
                <figure key={n}>
                  <Image src={img(n)} alt={c.legendas[j]} width={1400} height={1050} sizes="(max-width: 600px) 100vw, 440px" style={{ width: "100%", height: "auto" }} />
                  <figcaption>{c.legendas[j]}</figcaption>
                </figure>
              ))}
            </div>
            <section>
              <b>{t.escopo}</b>
              <p>{c.escopo}</p>
            </section>
            <section>
              <b>{t.ferramentas}</b>
              <p>{c.ferramentas}</p>
            </section>
          </div>
        )}
      </dialog>
    </section>
  );
}
