import { NextResponse, type NextRequest } from "next/server";
import { hasLocale, localeForCountry, LOCALE_COOKIE } from "@/src/i18n/config";

/**
 * Escolhe o idioma de quem chega sem /pt, /en ou /es no endereço:
 * 1) idioma escolhido antes pelo visitante (cookie);
 * 2) país detectado pela Vercel: Brasil → pt, outros → en;
 * 3) sem país (ambiente local): idioma do navegador, pt se começar com "pt", senão en.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  if (hasLocale(first)) return;

  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  let lang = cookie && hasLocale(cookie) ? cookie : null;
  if (!lang) {
    const country = request.headers.get("x-vercel-ip-country");
    if (country) lang = localeForCountry(country);
    else lang = (request.headers.get("accept-language") ?? "").toLowerCase().startsWith("pt") ? "pt" : "en";
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Ignora API, arquivos internos do Next, imagens e qualquer arquivo com extensão.
  matcher: ["/((?!api|_next|img|.*\\..*).*)"],
};
