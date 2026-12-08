import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "../components/Header";
import HowWeWork from "../components/HowWeWork";
import Portfolio from "../components/Portfolio";
import ContactForm from "../components/ContactForm";
import { empresa } from "@/src/lib/content";
import { hasLocale } from "@/src/i18n/config";
import { getDictionary } from "@/src/i18n/dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const tel = lang === "pt" ? empresa.telefone : empresa.telefoneIntl;

  return (
    <>
      <Header lang={lang} t={t.nav} />
      <main>
        {/* Abertura */}
        <section className="band" id="inicio">
          <div className="wrap hero">
            <div>
              <p className="eb">{t.hero.eb}</p>
              <h1>{t.hero.titulo}</h1>
              <p className="sub">{t.hero.sub}</p>
              <div className="acts">
                <a className="btn p" href="#contato">{t.hero.cta1}</a>
                <a className="btn o" href="#datapulse">{t.hero.cta2}</a>
              </div>
            </div>
            <div className="panel grid-bg stack" aria-hidden="true">
              <div className="fc fc1">
                <div className="t">{t.hero.card1Titulo}<span className="pill b">Revit</span></div>
                <Image src="/img/p08.webp" alt="" width={700} height={394} sizes="340px" priority />
                <div className="m" style={{ marginTop: 8 }}>{t.hero.card1Legenda}</div>
              </div>
              <div className="fc fc2">
                <div className="t">{t.hero.card2Titulo}<span className="pill r">{t.hero.card2Pill}</span></div>
                <b>{t.hero.card2Item}</b>
                <div className="m">{t.hero.card2Texto}</div>
                <div className="bar" style={{ width: "90%" }} />
                <div className="bar" style={{ width: "62%" }} />
                <div className="act">{t.hero.card2Acao}</div>
              </div>
              <div className="fc fc3">
                <div className="t">{t.hero.card3Titulo}<span className="pill g">{t.hero.card3Pill}</span></div>
                <div className="m">{t.hero.card3Legenda}</div>
                <div className="big">86 A1 eq.</div>
                <div className="bar" style={{ width: "74%" }} />
              </div>
            </div>
          </div>
        </section>

        {/* Quem somos */}
        <section className="band" id="quem" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="row">
              <div className="txt">
                <p className="eb">{t.quem.eb}</p>
                <h2>{t.quem.titulo}</h2>
              </div>
              <p className="sub" style={{ marginTop: 0 }}>{t.quem.texto}</p>
            </div>
            <div className="tri">
              {t.quem.frentes.map((f) => (
                <div key={f.titulo}><h3>{f.titulo}</h3><p>{f.texto}</p></div>
              ))}
            </div>
          </div>
        </section>

        {/* Dores do cliente */}
        <section className="band" id="dores" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="center">
              <p className="eb">{t.dores.eb}</p>
              <h2>{t.dores.titulo}</h2>
              <p className="sub">{t.dores.sub}</p>
            </div>
            <div className="pains">
              {t.dores.itens.map((d) => (
                <div key={d.q}>
                  <p className="pq">{d.q}</p>
                  <p className="pa">{d.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowWeWork t={t.como} />

        {/* Serviços */}
        <section className="band" id="servicos" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <p className="eb">{t.servicos.eb}</p>
            <h2>{t.servicos.titulo}</h2>
            <div className="svc">
              {t.servicos.itens.map((s) => (
                <div key={s.titulo}>
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                  <small>{s.ref}</small>
                </div>
              ))}
            </div>
            <div className="sectors" aria-label={t.servicos.setoresLabel}>
              {t.servicos.setores.map((s) => <div key={s}>{s}</div>)}
            </div>
          </div>
        </section>

        <Portfolio t={t.portfolio} />

        {/* DataPulse */}
        <section className="band" id="datapulse" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="row" style={{ marginBottom: 40 }}>
              <div className="txt">
                <p className="eb">{t.datapulse.eb}</p>
                <h2>{t.datapulse.titulo}</h2>
              </div>
              <div>
                <p className="sub" style={{ marginTop: 0 }}>{t.datapulse.texto}</p>
                <div className="acts" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 22 }}>
                  <a className="btn p" href="#contato">{t.datapulse.cta}</a>
                  <a className="btn o" href={empresa.datapulseUrl} target="_blank" rel="noopener">{t.datapulse.entrar} ↗</a>
                </div>
              </div>
            </div>
            <div className="panel grid-bg dpwrap">
              <Image className="dpimg" src="/img/dp-ui.webp" alt={t.datapulse.alt} width={2000} height={1125} sizes="(max-width: 1240px) 100vw, 1100px" />
            </div>
            <p className="note">{t.datapulse.nota}</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="band" style={{ paddingTop: 0 }}>
          <div className="wrap faq">
            <div>
              <p className="eb">{t.faq.eb}</p>
              <h2>{t.faq.titulo}</h2>
            </div>
            <dl>
              {t.faq.itens.map((f) => (
                <div key={f.q}>
                  <dt>{f.q}</dt>
                  <dd>{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Contato */}
        <section className="band cta" id="contato">
          <div className="wrap ct">
            <div>
              <h2>{t.contato.titulo}</h2>
              <p className="sub">{t.contato.sub}</p>
              <div className="cinfo">
                <div><b>{t.contato.email}</b><a href={`mailto:${empresa.email}`}>{empresa.email}</a></div>
                <div><b>{t.contato.telefone}</b><a href="tel:+5531998536281">{tel}</a></div>
                <div><b>{t.contato.endereco}</b>{empresa.endereco}</div>
              </div>
            </div>
            <ContactForm lang={lang} t={t.contato} />
          </div>
        </section>
      </main>

      <footer className="band">
        <div className="wrap">
          <div className="fcols">
            <div>
              <div className="brand" style={{ color: "#fff" }}>
                <Image className="logo" src="/logo.png" width={34} height={34} alt="" />
                L2techs
              </div>
              <p style={{ marginTop: 12 }}>{t.footer.tagline}<br />Engineering and technology for everyone</p>
            </div>
            <div>
              <h4>{t.footer.engenharia}</h4>
              <ul><li><a href="#servicos">{t.footer.servicos}</a></li><li><a href="#portfolio">{t.footer.portfolio}</a></li><li><a href="#contato">{t.footer.contato}</a></li></ul>
            </div>
            <div>
              <h4>{t.footer.plataforma}</h4>
              <ul><li><a href={empresa.datapulseUrl} target="_blank" rel="noopener">DataPulse ↗</a></li><li><a href="#contato">{t.footer.demo}</a></li></ul>
            </div>
            <div>
              <h4>{t.footer.contato}</h4>
              <ul><li>{empresa.email}</li><li>{tel}</li><li>{t.footer.cidade}</li></ul>
            </div>
          </div>
          <div className="legal">
            <span>L2techs · CNPJ {empresa.cnpj}</span>
            <span>© {new Date().getFullYear()} L2techs</span>
          </div>
        </div>
      </footer>
    </>
  );
}
