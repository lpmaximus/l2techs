/**
 * Conteúdo estático do site. Textos de escopo do portfólio vêm do documento
 * "Projetos Realizados"; imagens marcadas como ilustrativas não são fotos de obra.
 */

export const img = (n: number) => `/img/p${String(n).padStart(2, "0")}.webp`;

export type Servico = { titulo: string; texto: string; ref: string };

export const servicos: Servico[] = [
  { titulo: "Tubulação e bombeamento", texto: "Bombeamento de água e polpa, redes de água e utilidades, do dimensionamento ao modelo 3D.", ref: "Slurry · Água · Utilidades" },
  { titulo: "HVAC e climatização", texto: "Ambientes industriais, refeitórios e subestações, com memória de cálculo padronizada.", ref: "NBR 16401 · ASHRAE" },
  { titulo: "Estruturas e análise FEA", texto: "Galpões, torres e estruturas de proteção, com análise por elementos finitos.", ref: "NBR 8800 · ISO 3449" },
  { titulo: "Equipamentos mecânicos", texto: "Transportadores de correia, comportas e equipamentos de processo.", ref: "CEMA · Inventor" },
  { titulo: "Gases medicinais", texto: "Redes de gases medicinais para ambientes hospitalares.", ref: "Centrais · Redes" },
  { titulo: "Inspeção e verificação", texto: "Acompanhamento de testes em fábrica, laudos e verificação de projetos de terceiros.", ref: "Laudos · CQP" },
];

export const setores = ["Mineração", "Ferrovia", "Energia", "Utilidades", "Saúde e saneamento"];

export const dores = [
  { q: "Documentos voltam do cliente por erro de carimbo, revisão ou lista de documentos.", a: "O DataPulse confere carimbo, revisões e LD com uma camada de IA antes da emissão." },
  { q: "Comentários de verificação se perdem em PDFs, e-mails e folhas de papel entre uma rodada e outra.", a: "Cada marcação fica ancorada ao documento, com responsável, resposta e histórico por rodada." },
  { q: "Ninguém sabe ao certo quanto foi produzido nem quanto pode ser medido no mês.", a: "Medição em A1 equivalente, da lista de documentos até o boletim de medição." },
  { q: "Falta um engenheiro sênior para verificar sem parar a equipe de produção.", a: "O CQP Remoto coloca nossa verificação dentro do seu fluxo, por amostragem ou integral." },
  { q: "A aprovação do cliente demora e não fica registrado quem aprovou o quê.", a: "O contratante aprova dentro do DataPulse, sem custo de licença, com registro de cada decisão." },
  { q: "Projetos industriais com muitas interfaces entre processo, mecânica e estrutura.", a: "Engenharia com experiência de campo em mineração, ferrovia, energia e utilidades." },
];

export const passos = [
  { titulo: "Conceito e projeto básico", texto: "Definição de solução, dimensionamento e arranjo, com base técnica para orçamento e aprovação.", img: 12, legenda: "Projeto mecânico de transportador de correia (Inventor)" },
  { titulo: "Detalhamento e modelagem 3D", texto: "Modelos em Revit, Inventor e CYPE 3D, desenhos e listas para fabricação e montagem.", img: 8, legenda: "Climatização de refeitório de fábrica, rede de dutos (Revit)" },
  { titulo: "Análise, verificação e emissão", texto: "Análise estrutural e por elementos finitos, verificação independente e emissão rastreada no DataPulse.", img: 4, legenda: "Crash test ISO 3449, estrutura de proteção contra queda de objetos" },
];

export type Caso = { titulo: string; tag: string; setor: string; escopo: string; ferramentas: string; imagens: [number, string][] };

const I = " (imagem ilustrativa)";

export const casos: Caso[] = [
  { titulo: "Bombeamento industrial", tag: "Projeto", setor: "Mineração e saneamento", escopo: "Dimensionamento de sistemas de bombeamento de água e lama (slurry), incluindo bombeamento em bacia de rejeitos e elevação de pressão em rede de água fria.", ferramentas: "AutoCAD, Revit", imagens: [[21, "Estação de bombeamento industrial" + I], [1, "Projeto de bombeamento em bacia de rejeitos (AutoCAD)"], [2, "Elevação de pressão em rede de água fria (Revit)"]] },
  { titulo: "Estruturas metálicas", tag: "Projeto estrutural", setor: "Industrial e infraestrutura", escopo: "Análise e dimensionamento de galpão metálico e projeto estrutural de torre de iluminação.", ferramentas: "CYPE 3D, Inventor", imagens: [[3, "Análise estrutural de galpão metálico (CYPE 3D)"], [6, "Projeto estrutural de torre de iluminação"]] },
  { titulo: "Análise por elementos finitos", tag: "FEA", setor: "Mineração", escopo: "Simulação de estrutura de proteção contra queda de objetos (FOPS) conforme ISO 3449 e análise de tensões em olhal de içamento.", ferramentas: "NASTRAN / Inventor", imagens: [[22, "Análise de tensões em carcaça de bomba" + I], [4, "Crash test ISO 3449, estrutura de proteção contra queda de objetos"], [5, "Análise de tensões de von Mises em olhal de içamento"]] },
  { titulo: "HVAC industrial", tag: "Projeto", setor: "Industrial e utilidades", escopo: "Projetos de climatização para refeitório de fábrica e para subestação elétrica, com modelagem completa de dutos e equipamentos.", ferramentas: "Revit", imagens: [[16, "Central de HVAC em cobertura" + I], [7, "Climatização de refeitório de fábrica (Revit)"], [8, "Climatização de refeitório de fábrica, rede de dutos (Revit)"], [9, "Climatização de subestação (Revit)"]] },
  { titulo: "Equipamentos", tag: "Projeto mecânico", setor: "Mineração", escopo: "Projeto mecânico de transportador de correia e chute de transferência, com modelagem 3D para fabricação.", ferramentas: "Autodesk Inventor", imagens: [[17, "Transportador de correia e silo" + I], [12, "Projeto mecânico de transportador de correia (Inventor)"]] },
  { titulo: "Comportas de efluentes", tag: "Mecânico e processo", setor: "Saneamento e efluentes", escopo: "Projeto mecânico e de processo de comportas para controle de efluentes.", ferramentas: "Revit", imagens: [[13, "Comportas de efluentes (Revit)"]] },
  { titulo: "Gases medicinais", tag: "Projeto", setor: "Saúde", escopo: "Projeto de rede de gases medicinais hospitalares, com central de cilindros, distribuição e detalhes de instalação.", ferramentas: "AutoCAD", imagens: [[18, "Central de cilindros de gases medicinais" + I], [15, "Central de gases medicinais" + I], [11, "Projeto de gases medicinais hospitalar"]] },
  { titulo: "Inspeção e testes", tag: "Laudo", setor: "Industrial", escopo: "Visitas técnicas, acompanhamento de testes em fábrica e emissão de laudos, como nos testes de válvulas hidráulicas.", ferramentas: "Instrumentação de medição", imagens: [[19, "Inspeção por ultrassom" + I], [10, "Acompanhamento de testes de válvulas hidráulicas em fábrica"]] },
  { titulo: "Terminais e ferrovia", tag: "Projeto Básico", setor: "Ferrovia", escopo: "Coordenação da disciplina mecânica/metálica em terminal de grãos de 400.000 t/ano (fase Básica, do conceito à verificação dos entregáveis) e verificação de projetos de pontes e viadutos ferroviários.", ferramentas: "Coordenação, verificação, BIM", imagens: [[20, "Terminal ferroviário de grãos" + I], [14, "Terminal de granéis" + I]] },
];

export const niveis = [
  { n: "Nível 1 · Automatizado", t: "Camada IA", p: "Checagens de consistência em todos os documentos antes da emissão.", itens: ["Carimbo × lista de documentos", "Quadro de revisões e campos obrigatórios", "Referências cruzadas e unidades"], cta: "Solicitar tabela", rec: false },
  { n: "Nível 2 · Recomendado", t: "IA + engenheiro sênior por amostragem", p: "Triagem automática no lote e revisão humana nos entregáveis de maior impacto.", itens: ["Tudo do nível 1", "Revisão de P&IDs, memoriais e isométricos", "Selo com verificação independente"], cta: "Cotar pacote", rec: true },
  { n: "Nível 3 · Integral", t: "Verificação humana integral", p: "Revisão folha a folha para projetos críticos de mineração, ferrovia e energia.", itens: ["Conferência técnica por disciplina", "Folha de resolução de comentários", "Autoria e ART mantidas com a projetista"], cta: "Falar com engenheiro", rec: false },
];

export const faq = [
  { q: "A L2techs atende outras empresas de engenharia?", a: "Sim. Atuamos como parceira técnica de escritórios e consultorias, em projeto, apoio a equipes ou verificação independente." },
  { q: "Quem assina os projetos?", a: "Os projetos são assinados pelo responsável técnico da L2techs, engenheiro mecânico habilitado." },
  { q: "O DataPulse substitui o ambiente de documentos do cliente?", a: "Não. Ele organiza a produção, a verificação e a medição da projetista, e convive com o ambiente adotado pelo contratante." },
  { q: "O selo de cópia verificada substitui a ART?", a: "Não. O selo comprova a rastreabilidade do controle de qualidade; a ART continua com o profissional habilitado." },
  { q: "Vocês trabalham remotamente?", a: "Sim. Nossa base é em Belo Horizonte e o trabalho é conduzido de forma remota sempre que o projeto permite." },
];

export const tiposDemanda = ["Projeto novo", "Verificação de projeto", "Apoio a equipe de engenharia", "Demonstração do DataPulse", "CQP Remoto", "Outro"];

export const empresa = {
  email: "contato@l2techs.com",
  telefone: "(31) 9853-6281",
  endereco: "Rua Rio de Janeiro, 243, sala 802, Centro, Belo Horizonte, MG, 30160-040",
  cnpj: "70.399.357/0001-70",
  datapulseUrl: "http://datapulse.l2techs.com/",
};
