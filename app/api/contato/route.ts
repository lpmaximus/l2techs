import { NextResponse } from "next/server";
import { mailerConfigured, sendMail } from "@/src/lib/mailer";
import { tiposDemanda } from "@/src/lib/content";

export const runtime = "nodejs";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requisição inválida." }, { status: 400 });
  }

  const str = (k: string, max: number) => String(body[k] ?? "").trim().slice(0, max);
  const nome = str("nome", 120);
  const empresa = str("empresa", 160);
  const email = str("email", 200);
  const tipo = tiposDemanda.includes(str("tipo", 60)) ? str("tipo", 60) : "Outro";
  const mensagem = str("mensagem", 5000);

  // Campo invisível: robôs costumam preenchê-lo. Respondemos OK sem enviar.
  if (str("site", 200)) return NextResponse.json({ ok: true });

  if (!nome || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Informe nome e um e-mail válido." }, { status: 400 });
  }
  if (!mailerConfigured()) {
    return NextResponse.json({ error: "Envio de e-mail não configurado. Escreva para contato@l2techs.com." }, { status: 503 });
  }

  const linhas: [string, string][] = [
    ["Nome", nome],
    ["Empresa", empresa || "—"],
    ["E-mail", email],
    ["Demanda", tipo],
    ["Mensagem", mensagem || "—"],
  ];
  const text = linhas.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<h2 style="font-family:sans-serif">Novo contato pelo site</h2><table style="font-family:sans-serif;font-size:14px">${linhas
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555;vertical-align:top"><b>${k}</b></td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>`;

  try {
    await sendMail({
      to: process.env.CONTACT_TO || "contato@l2techs.com",
      replyTo: email,
      subject: `[Site L2techs] ${tipo} — ${nome}`,
      text,
      html,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("contato: falha no envio", e);
    return NextResponse.json({ error: "Não foi possível enviar agora. Escreva para contato@l2techs.com." }, { status: 502 });
  }
}
