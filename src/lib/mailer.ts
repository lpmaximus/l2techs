/**
 * Envio de e-mail via SMTP autenticado do Zoho (mesmo padrão do Backing Track Store).
 * As mensagens do formulário saem de contato@l2techs.com e chegam em CONTACT_TO.
 *
 * Runtime: Node (nodemailer abre socket TLS). Rotas que importam este arquivo
 * precisam de `export const runtime = "nodejs"`.
 *
 * Variáveis de ambiente (ver .env.example):
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, MAIL_FROM_NAME, MAIL_FROM, CONTACT_TO
 */
import { createTransport, type Transporter } from "nodemailer";

let cached: Transporter | null = null;

export function mailerConfigured(): boolean {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASSWORD);
}

function transporter(): Transporter {
  if (cached) return cached;
  const port = Number(process.env.SMTP_PORT || 465);
  cached = createTransport({
    host: process.env.SMTP_HOST || "smtp.zoho.com",
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER!, pass: process.env.SMTP_PASSWORD! },
  });
  return cached;
}

export async function sendMail(input: { to: string; replyTo?: string; subject: string; text: string; html: string }) {
  const from = process.env.MAIL_FROM || process.env.SMTP_USER!;
  const name = process.env.MAIL_FROM_NAME || "Site L2techs";
  const info = await transporter().sendMail({
    from: `"${name}" <${from}>`,
    to: input.to,
    replyTo: input.replyTo,
    subject: input.subject,
    text: input.text,
    html: input.html,
  });
  return info.messageId;
}
