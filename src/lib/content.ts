/**
 * Dados que não mudam com o idioma: imagens, contatos e a ordem dos casos do portfólio.
 * Os textos ficam em src/i18n/dictionaries.ts.
 */

export const img = (n: number) => `/img/p${String(n).padStart(2, "0")}.webp`;

/** Imagens de cada caso do portfólio, na mesma ordem de `portfolio.casos` nos dicionários. A primeira é a capa. */
export const casoImagens: number[][] = [
  [21, 1, 2], // Bombeamento industrial
  [6, 3], // Estruturas metálicas — torre de iluminação em destaque
  [22, 4, 5], // Análise por elementos finitos
  [16, 7, 8, 9], // HVAC industrial
  [17, 12], // Equipamentos
  [13], // Comportas de efluentes
  [18, 15, 11], // Gases medicinais
  [19, 10], // Inspeção e testes
  [20, 14], // Terminais e ferrovia
];

/** Enquadramento da capa no card (CSS object-position), por número de imagem. Padrão: centro. */
export const capaPosicao: Partial<Record<number, string>> = {
  6: "center bottom", // torre de iluminação: mostrar a plataforma e o técnico
};

/** Imagens usadas na seção "Como trabalhamos", na ordem dos passos. */
export const passoImagens = [12, 8, 4];

export const empresa = {
  email: "contato@l2techs.com",
  telefone: "(31) 99853-6281",
  telefoneIntl: "+55 31 99853-6281",
  endereco: "Rua Rio de Janeiro, 243, sala 802, Centro, Belo Horizonte, MG, 30160-040",
  cnpj: "70.399.357/0001-70",
  datapulseUrl: "http://datapulse.l2techs.com/",
};
