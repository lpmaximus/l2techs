import Image from "next/image";
import Header from "./components/Header";
import HowWeWork from "./components/HowWeWork";
import Portfolio from "./components/Portfolio";
import ContactForm from "./components/ContactForm";
import { dores, empresa, faq, niveis, servicos, setores } from "@/src/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Abertura */}
        <section className="band" id="inicio">
          <div className="wrap hero">
            <div>
              <p className="eb">Engenharia industrial e software</p>
              <h1>Projetos que chegam ao cliente verificados e sem retrabalho</h1>
              <p className="sub">
                Projetamos sistemas mecânicos industriais e desenvolvemos o DataPulse, a plataforma que controla, verifica e mede cada entrega de engenharia.
              </p>
              <div className="acts">
                <a className="btn p" href="#contato">Falar com a L2techs</a>
                <a className="btn o" href="#datapulse">Ver o DataPulse</a>
              </div>
            </div>
            <div className="panel grid-bg stack" aria-hidden="true">
              <div className="fc fc1">
                <div className="t">Portfólio · HVAC industrial<span className="pill b">Revit</span></div>
                <Image src="/img/p08.webp" alt="" width={700} height={394} sizes="340px" priority />
                <div className="m" style={{ marginTop: 8 }}>Climatização de refeitório de fábrica</div>
              </div>
              <div className="fc fc2">
                <div className="t">DataPulse · Rodada V2<span className="pill r">Bloqueante</span></div>
                <b>#01 Corrigir</b>
                <div className="m">Linha 6&quot;-P-1023 consta como 8&quot; na lista de linhas.</div>
                <div className="bar" style={{ width: "90%" }} />
                <div className="bar" style={{ width: "62%" }} />
                <div className="act">Marcar atendido</div>
              </div>
              <div className="fc fc3">
                <div className="t">DataPulse · Medição do mês<span className="pill g">Aprovado</span></div>
                <div className="m">Boletim de medição · exemplo</div>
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
                <p className="eb">Quem somos</p>
                <h2>Uma empresa de engenharia que constrói o próprio software</h2>
              </div>
              <p className="sub" style={{ marginTop: 0 }}>
                A L2techs nasceu em Belo Horizonte unindo engenharia mecânica industrial e desenvolvimento de software. Atendemos indústrias, mineradoras, operadoras ferroviárias e empresas de engenharia que precisam de projetos confiáveis e de controle real sobre o que produzem e entregam.
              </p>
            </div>
            <div className="tri">
              <div><h3>Engenharia de projetos</h3><p>Tubulação, bombeamento, HVAC, estruturas, equipamentos mecânicos e gases medicinais, do conceito ao detalhamento.</p></div>
              <div><h3>Software para engenharia</h3><p>DataPulse: controle de produção, verificação por canetas com camada de IA, aprovação do contratante e medição de projetos.</p></div>
              <div><h3>Verificação independente</h3><p>CQP Remoto: escritórios de projeto contratam nossa verificação técnica e emitem com cópia verificada.</p></div>
            </div>
          </div>
        </section>

        {/* Dores */}
        <section className="band" id="dores" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="center">
              <p className="eb">O que resolvemos</p>
              <h2>Problemas que todo projeto de engenharia conhece</h2>
              <p className="sub">Retrabalho, comentários perdidos e medições difíceis custam prazo e margem. É nisso que trabalhamos.</p>
            </div>
            <div className="pains">
              {dores.map((d) => (
                <div key={d.q}>
                  <p className="pq">{d.q}</p>
                  <p className="pa">{d.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowWeWork />

        {/* Serviços */}
        <section className="band" id="servicos" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <p className="eb">Serviços</p>
            <h2>O que projetamos</h2>
            <div className="svc">
              {servicos.map((s) => (
                <div key={s.titulo}>
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                  <small>{s.ref}</small>
                </div>
              ))}
            </div>
            <div className="sectors" aria-label="Setores">
              {setores.map((s) => <div key={s}>{s}</div>)}
            </div>
          </div>
        </section>

        <Portfolio />

        {/* DataPulse */}
        <section className="band" id="datapulse" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="row" style={{ marginBottom: 40 }}>
              <div className="txt">
                <p className="eb">DataPulse</p>
                <h2>A verificação em papel, agora com rastreabilidade digital</h2>
              </div>
              <div>
                <p className="sub" style={{ marginTop: 0 }}>
                  Lista de documentos, verificação por canetas com camada de IA, aprovação do contratante e medição em A1 equivalente até o boletim de medição. O documento só sai para o cliente quando nada bloqueante fica aberto.
                </p>
                <div className="acts" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 22 }}>
                  <a className="btn p" href="#contato">Agendar demonstração</a>
                  <a className="btn o" href={empresa.datapulseUrl} target="_blank" rel="noopener">Entrar no DataPulse ↗</a>
                </div>
              </div>
            </div>
            <div className="panel grid-bg dpwrap">
              <Image className="dpimg" src="/img/dp-ui.webp" alt="Tela do DataPulse com desenho de conjunto, marcações numeradas, lista de pendências e selo com QR Code" width={2000} height={1125} sizes="(max-width: 1240px) 100vw, 1100px" />
            </div>
            <p className="note">Interface do DataPulse com documento fictício.</p>
          </div>
        </section>

        {/* CQP Remoto */}
        <section className="band" id="cqp" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="center">
              <p className="eb">DataPulse · CQP Remoto</p>
              <h2>Verificação independente para escritórios de projeto</h2>
              <p className="sub">Quem elabora dificilmente enxerga o próprio erro. Contrate a L2techs como verificador externo dentro do DataPulse e emita ao cliente com cópia verificada e selo QR.</p>
            </div>
            <div className="lv">
              {niveis.map((n) => (
                <div key={n.n} className={`lvc${n.rec ? " rec" : ""}`}>
                  <span className="lvn">{n.n}</span>
                  <h3>{n.t}</h3>
                  <p>{n.p}</p>
                  <ul>{n.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                  <a className={`btn${n.rec ? "" : " o"}`} href="#contato">{n.cta}</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="band" style={{ paddingTop: 0 }}>
          <div className="wrap faq">
            <div>
              <p className="eb">Perguntas frequentes</p>
              <h2>Antes de começar</h2>
            </div>
            <dl>
              {faq.map((f) => (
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
              <h2>Vamos conversar sobre o seu projeto</h2>
              <p className="sub">Projetos novos, verificação de documentos, apoio a equipes de engenharia ou uma demonstração do DataPulse.</p>
              <div className="cinfo">
                <div><b>E-mail</b><a href={`mailto:${empresa.email}`}>{empresa.email}</a></div>
                <div><b>Telefone</b>{empresa.telefone}</div>
                <div><b>Endereço</b>{empresa.endereco}</div>
              </div>
            </div>
            <ContactForm />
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
              <p style={{ marginTop: 12 }}>Engenharia &amp; Inteligência<br />Engineering and technology for everyone</p>
            </div>
            <div>
              <h4>Engenharia</h4>
              <ul><li><a href="#servicos">Serviços</a></li><li><a href="#portfolio">Portfólio</a></li><li><a href="#contato">Contato</a></li></ul>
            </div>
            <div>
              <h4>Plataforma</h4>
              <ul><li><a href={empresa.datapulseUrl} target="_blank" rel="noopener">DataPulse ↗</a></li><li><a href="#cqp">CQP Remoto</a></li><li><a href="#contato">Agendar demonstração</a></li></ul>
            </div>
            <div>
              <h4>Contato</h4>
              <ul><li>{empresa.email}</li><li>{empresa.telefone}</li><li>Belo Horizonte, MG</li></ul>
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
