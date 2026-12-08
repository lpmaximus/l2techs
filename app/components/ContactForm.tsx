"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/src/i18n/config";
import type { Dict } from "@/src/i18n/dictionaries";

type Estado = { tipo: "idle" | "enviando" | "ok" | "erro"; msg?: string };

export default function ContactForm({ lang, t }: { lang: Locale; t: Dict["contato"] }) {
  const [estado, setEstado] = useState<Estado>({ tipo: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const dados = { ...Object.fromEntries(new FormData(form).entries()), lang };
    setEstado({ tipo: "enviando" });
    try {
      const r = await fetch("/api/contato", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dados) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || t.erro);
      form.reset();
      setEstado({ tipo: "ok", msg: t.ok });
    } catch (err) {
      setEstado({ tipo: "erro", msg: err instanceof Error ? err.message : t.erro });
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="two">
        <label htmlFor="nome">
          {t.nome}
          <input id="nome" name="nome" required autoComplete="name" maxLength={120} />
        </label>
        <label htmlFor="empresa">
          {t.empresa}
          <input id="empresa" name="empresa" autoComplete="organization" maxLength={160} />
        </label>
      </div>
      <label htmlFor="email">
        {t.email}
        <input id="email" name="email" type="email" required autoComplete="email" maxLength={200} />
      </label>
      <label htmlFor="tipo">
        {t.tipo}
        <select id="tipo" name="tipo" defaultValue={t.tipos[0]}>
          {t.tipos.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label htmlFor="mensagem">
        {t.mensagem}
        <textarea id="mensagem" name="mensagem" maxLength={5000} />
      </label>
      <label className="hp" aria-hidden="true">
        Site
        <input name="site" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="btn p" type="submit" disabled={estado.tipo === "enviando"}>
        {estado.tipo === "enviando" ? t.enviando : t.enviar}
      </button>
      <p className={`ok${estado.tipo === "erro" ? " err" : ""}`} aria-live="polite">
        {estado.msg}
      </p>
    </form>
  );
}
