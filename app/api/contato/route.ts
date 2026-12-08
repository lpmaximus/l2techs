import { NextResponse } from "next/server";
import { mailerConfigured, sendMail } from "@/src/lib/mailer";

export const runtime = "nodejs";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const MSG = {
  pt: { invalida: "Requisição inválida.", campos: "Informe nome e um e-mail válido.", config: "Envio de e-mail não configurado. Escreva para contato@l2techs.com.", falha: "Não foi possível enviar agora. Escreva para contato@l2techs.com." },
  en: { invalida: "Invalid request.", campos: "Please enter your name and a valid e-mail.", config: "E-mail sending is not configured. Please write to contato@l2techs.com.", falha: "We could not send it right now. Please write to contato@l2techs.com." },
  es: { invalida: "Solicitud inválida.", campos: "Indique su nombre y un correo válido.", config: "El envío de correo no está configurado. Escriba a contato@l2techs.com.", falha: "No fue posible enviarlo ahora. Escriba a contato@l2techs.com." },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: MSG.pt.invalida }, { status: 400 });
  }

  const str = (k: string, max: number) => String(body[k] ?? "").trim().slice(0, max);
  const nome = str("nome", 120);
  const empresa = str("empresa", 160);
  const email = str("email", 200);
  const tipo = str("tipo", 60) || "—";
  const lang = (["pt", "en", "es"] as const).find((l) => l === body.lang) ?? "pt";
  const m = MSG[lang];
  const mensagem = str("mensagem", 5000);

  // Campo invisível: robôs costumam preenchê-lo. Respondemos OK sem enviar.
  if (str("site", 200)) return NextResponse.json({ ok: true });

  if (!nome || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: m.campos }, { status: 400 });
  }
  if (!mailerConfigured()) {
    return NextResponse.json({ error: m.config }, { status: 503 });
  }

  const linhas: [string, string][] = [
    ["Nome", nome],
    ["Empresa", empresa || "—"],
    ["E-mail", email],
    ["Demanda", tipo],
    ["Idioma do site", lang.toUpperCase()],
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
    return NextResponse.json({ error: m.falha }, { status: 502 });
  }
}
