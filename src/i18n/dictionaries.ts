import type { Locale } from "./config";

export type Dict = {
  meta: { title: string; description: string; ogTitle: string; ogDescription: string };
  nav: { servicos: string; portfolio: string; datapulse: string; quem: string; menu: string; entrarDatapulse: string; fale: string; idioma: string };
  hero: { eb: string; titulo: string; sub: string; cta1: string; cta2: string; card1Titulo: string; card1Legenda: string; card2Titulo: string; card2Pill: string; card2Item: string; card2Texto: string; card2Acao: string; card3Titulo: string; card3Pill: string; card3Legenda: string };
  quem: { eb: string; titulo: string; texto: string; frentes: { titulo: string; texto: string }[] };
  dores: { eb: string; titulo: string; sub: string; itens: { q: string; a: string }[] };
  como: { eb: string; titulo: string; passos: { titulo: string; texto: string; legenda: string }[] };
  servicos: { eb: string; titulo: string; itens: { titulo: string; texto: string; ref: string }[]; setores: string[]; setoresLabel: string };
  portfolio: {
    eb: string; titulo: string; sub: string; nota: string; verProjeto: string; fechar: string; escopo: string; ferramentas: string; ilustrativa: string;
    casos: { titulo: string; tag: string; setor: string; escopo: string; ferramentas: string; legendas: string[] }[];
  };
  datapulse: { eb: string; titulo: string; texto: string; cta: string; entrar: string; alt: string; nota: string };
  faq: { eb: string; titulo: string; itens: { q: string; a: string }[] };
  contato: {
    titulo: string; sub: string; email: string; telefone: string; endereco: string;
    nome: string; empresa: string; tipo: string; mensagem: string; enviar: string; enviando: string; ok: string; erro: string;
    tipos: string[];
  };
  footer: { tagline: string; engenharia: string; plataforma: string; contato: string; servicos: string; portfolio: string; demo: string; cidade: string };
};

const I_PT = "imagem ilustrativa";

const pt: Dict = {
  meta: {
    title: "L2techs — Engenharia industrial e software para projetos",
    description: "Projetos mecânicos industriais (tubulação, bombeamento, HVAC, estruturas e equipamentos) e o DataPulse, plataforma de controle, verificação e medição de projetos de engenharia.",
    ogTitle: "L2techs — Engenharia industrial e software",
    ogDescription: "Projetos que chegam ao cliente verificados e sem retrabalho.",
  },
  nav: { servicos: "Serviços", portfolio: "Portfólio", datapulse: "DataPulse", quem: "Quem somos", menu: "Menu", entrarDatapulse: "Entrar no DataPulse", fale: "Fale com um engenheiro", idioma: "Idioma" },
  hero: {
    eb: "Engenharia industrial e software",
    titulo: "Projetos que chegam ao cliente verificados e sem retrabalho",
    sub: "Projetamos sistemas mecânicos industriais e desenvolvemos o DataPulse, a plataforma que controla, verifica e mede cada entrega de engenharia.",
    cta1: "Falar com a L2techs", cta2: "Ver o DataPulse",
    card1Titulo: "Portfólio · HVAC industrial", card1Legenda: "Climatização de refeitório de fábrica",
    card2Titulo: "DataPulse · Rodada V2", card2Pill: "Bloqueante", card2Item: "#01 Corrigir", card2Texto: "Linha 6\"-P-1023 consta como 8\" na lista de linhas.", card2Acao: "Marcar atendido",
    card3Titulo: "DataPulse · Medição do mês", card3Pill: "Aprovado", card3Legenda: "Boletim de medição · exemplo",
  },
  quem: {
    eb: "Quem somos",
    titulo: "Uma empresa de engenharia que constrói o próprio software",
    texto: "A L2techs nasceu em Belo Horizonte unindo engenharia mecânica industrial e desenvolvimento de software. Atendemos indústrias, mineradoras, operadoras ferroviárias e empresas de engenharia que precisam de projetos confiáveis e de controle real sobre o que produzem e entregam.",
    frentes: [
      { titulo: "Engenharia de projetos", texto: "Tubulação, bombeamento, HVAC, estruturas, equipamentos mecânicos e gases medicinais, do conceito ao detalhamento." },
      { titulo: "Software para engenharia", texto: "DataPulse: controle de produção, verificação por canetas com camada de IA, aprovação do contratante e medição de projetos." },
      { titulo: "Inspeção e verificação", texto: "Acompanhamento de testes em fábrica, laudos técnicos e verificação de projetos de terceiros." },
    ],
  },
  dores: {
    eb: "O que resolvemos",
    titulo: "Problemas que todo projeto de engenharia conhece",
    sub: "Retrabalho, comentários perdidos e medições difíceis custam prazo e margem. É nisso que trabalhamos.",
    itens: [
      { q: "Documentos voltam do cliente por erro de carimbo, revisão ou lista de documentos.", a: "O DataPulse confere carimbo, revisões e LD com uma camada de IA antes da emissão." },
      { q: "Comentários de verificação se perdem em PDFs, e-mails e folhas de papel entre uma rodada e outra.", a: "Cada marcação fica ancorada ao documento, com responsável, resposta e histórico por rodada." },
      { q: "Ninguém sabe ao certo quanto foi produzido nem quanto pode ser medido no mês.", a: "Medição em A1 equivalente, da lista de documentos até o boletim de medição." },
      { q: "Falta um engenheiro sênior para verificar sem parar a equipe de produção.", a: "Fazemos a verificação técnica dos seus projetos por disciplina, sem tirar sua equipe da produção." },
      { q: "A aprovação do cliente demora e não fica registrado quem aprovou o quê.", a: "O contratante aprova dentro do DataPulse, sem custo de licença, com registro de cada decisão." },
      { q: "Projetos industriais com muitas interfaces entre processo, mecânica e estrutura.", a: "Engenharia com experiência de campo em mineração, ferrovia, energia e utilidades." },
    ],
  },
  como: {
    eb: "Como trabalhamos",
    titulo: "Conceber, detalhar e verificar",
    passos: [
      { titulo: "Conceito e projeto básico", texto: "Definição de solução, dimensionamento e arranjo, com base técnica para orçamento e aprovação.", legenda: "Projeto mecânico de transportador de correia (Inventor)" },
      { titulo: "Detalhamento e modelagem 3D", texto: "Modelos em Revit, Inventor e CYPE 3D, desenhos e listas para fabricação e montagem.", legenda: "Climatização de refeitório de fábrica, rede de dutos (Revit)" },
      { titulo: "Análise, verificação e emissão", texto: "Análise estrutural e por elementos finitos, verificação técnica e emissão rastreada no DataPulse.", legenda: "Crash test ISO 3449, estrutura de proteção contra queda de objetos" },
    ],
  },
  servicos: {
    eb: "Serviços",
    titulo: "O que projetamos",
    itens: [
      { titulo: "Tubulação e bombeamento", texto: "Bombeamento de água e polpa, redes de água e utilidades, do dimensionamento ao modelo 3D.", ref: "Slurry · Água · Utilidades" },
      { titulo: "HVAC e climatização", texto: "Ambientes industriais, refeitórios e subestações, com memória de cálculo padronizada.", ref: "NBR 16401 · ASHRAE" },
      { titulo: "Estruturas e análise FEA", texto: "Torres, galpões e estruturas de proteção, com análise por elementos finitos.", ref: "NBR 8800 · ISO 3449" },
      { titulo: "Equipamentos mecânicos", texto: "Transportadores de correia, comportas e equipamentos de processo.", ref: "CEMA · Inventor" },
      { titulo: "Gases medicinais", texto: "Redes de gases medicinais para ambientes hospitalares.", ref: "Centrais · Redes" },
      { titulo: "Inspeção e verificação", texto: "Acompanhamento de testes em fábrica, laudos e verificação de projetos de terceiros.", ref: "Laudos · Checagem" },
    ],
    setores: ["Mineração", "Ferrovia", "Energia", "Utilidades", "Saúde e saneamento"],
    setoresLabel: "Setores",
  },
  portfolio: {
    eb: "Portfólio",
    titulo: "Experiência em projetos industriais",
    sub: "Projetos de bombeamento, HVAC, estruturas e equipamentos que sustentam a engenharia da L2techs.",
    nota: "Projetos desenvolvidos pelo responsável técnico da L2techs. Imagens marcadas como ilustrativas não são fotos de obra.",
    verProjeto: "Ver projeto →", fechar: "Fechar", escopo: "Escopo", ferramentas: "Ferramentas", ilustrativa: I_PT,
    casos: [
      { titulo: "Bombeamento industrial", tag: "Projeto", setor: "Mineração e saneamento", escopo: "Dimensionamento de sistemas de bombeamento de água e lama (slurry), incluindo bombeamento em bacia de rejeitos e elevação de pressão em rede de água fria.", ferramentas: "AutoCAD, Revit", legendas: [`Estação de bombeamento industrial (${I_PT})`, "Projeto de bombeamento em bacia de rejeitos (AutoCAD)", "Elevação de pressão em rede de água fria (Revit)"] },
      { titulo: "Estruturas metálicas", tag: "Projeto estrutural", setor: "Industrial e infraestrutura", escopo: "Projeto estrutural de torre de iluminação e análise e dimensionamento de galpão metálico.", ferramentas: "Inventor, CYPE 3D", legendas: ["Projeto estrutural de torre de iluminação", "Análise estrutural de galpão metálico (CYPE 3D)"] },
      { titulo: "Análise por elementos finitos", tag: "FEA", setor: "Mineração", escopo: "Simulação de estrutura de proteção contra queda de objetos (FOPS) conforme ISO 3449 e análise de tensões em olhal de içamento.", ferramentas: "NASTRAN / Inventor", legendas: [`Análise de tensões em carcaça de bomba (${I_PT})`, "Crash test ISO 3449, estrutura de proteção contra queda de objetos", "Análise de tensões de von Mises em olhal de içamento"] },
      { titulo: "HVAC industrial", tag: "Projeto", setor: "Industrial e utilidades", escopo: "Projetos de climatização para refeitório de fábrica e para subestação elétrica, com modelagem completa de dutos e equipamentos.", ferramentas: "Revit", legendas: [`Central de HVAC em cobertura (${I_PT})`, "Climatização de refeitório de fábrica (Revit)", "Climatização de refeitório de fábrica, rede de dutos (Revit)", "Climatização de subestação (Revit)"] },
      { titulo: "Equipamentos", tag: "Projeto mecânico", setor: "Mineração", escopo: "Projeto mecânico de transportador de correia e chute de transferência, com modelagem 3D para fabricação.", ferramentas: "Autodesk Inventor", legendas: [`Transportador de correia e silo (${I_PT})`, "Projeto mecânico de transportador de correia (Inventor)"] },
      { titulo: "Comportas de efluentes", tag: "Mecânico e processo", setor: "Saneamento e efluentes", escopo: "Projeto mecânico e de processo de comportas para controle de efluentes.", ferramentas: "Revit", legendas: ["Comportas de efluentes (Revit)"] },
      { titulo: "Gases medicinais", tag: "Projeto", setor: "Saúde", escopo: "Projeto de rede de gases medicinais hospitalares, com central de cilindros, distribuição e detalhes de instalação.", ferramentas: "AutoCAD", legendas: [`Central de cilindros de gases medicinais (${I_PT})`, `Central de gases medicinais (${I_PT})`, "Projeto de gases medicinais hospitalar"] },
      { titulo: "Inspeção e testes", tag: "Laudo", setor: "Industrial", escopo: "Visitas técnicas, acompanhamento de testes em fábrica e emissão de laudos, como nos testes de válvulas hidráulicas.", ferramentas: "Instrumentação de medição", legendas: [`Inspeção por ultrassom (${I_PT})`, "Acompanhamento de testes de válvulas hidráulicas em fábrica"] },
      { titulo: "Terminais e ferrovia", tag: "Projeto Básico", setor: "Ferrovia", escopo: "Coordenação da disciplina mecânica/metálica em terminal de grãos de 400.000 t/ano (fase Básica, do conceito à verificação dos entregáveis) e verificação de projetos de pontes e viadutos ferroviários.", ferramentas: "Coordenação, verificação, BIM", legendas: [`Terminal ferroviário de grãos (${I_PT})`, `Terminal de granéis (${I_PT})`] },
    ],
  },
  datapulse: {
    eb: "DataPulse",
    titulo: "A verificação em papel, agora com rastreabilidade digital",
    texto: "Lista de documentos, verificação por canetas com camada de IA, aprovação do contratante e medição em A1 equivalente até o boletim de medição. O documento só sai para o cliente quando nada bloqueante fica aberto.",
    cta: "Agendar demonstração", entrar: "Entrar no DataPulse",
    alt: "Tela do DataPulse com desenho de conjunto, marcações numeradas, lista de pendências e selo com QR Code",
    nota: "Interface do DataPulse com documento fictício.",
  },
  faq: {
    eb: "Perguntas frequentes",
    titulo: "Antes de começar",
    itens: [
      { q: "A L2techs atende outras empresas de engenharia?", a: "Sim. Atuamos como parceira técnica de escritórios e consultorias, em projeto, apoio a equipes ou verificação de projetos." },
      { q: "Quem assina os projetos?", a: "Os projetos são assinados pelo responsável técnico da L2techs, engenheiro mecânico habilitado." },
      { q: "O DataPulse substitui o ambiente de documentos do cliente?", a: "Não. Ele organiza a produção, a verificação e a medição da projetista, e convive com o ambiente adotado pelo contratante." },
      { q: "O selo de cópia verificada substitui a ART?", a: "Não. O selo comprova a rastreabilidade do controle de qualidade; a ART continua com o profissional habilitado." },
      { q: "Vocês trabalham remotamente?", a: "Sim. Nossa base é em Belo Horizonte e o trabalho é conduzido de forma remota sempre que o projeto permite." },
    ],
  },
  contato: {
    titulo: "Vamos conversar sobre o seu projeto",
    sub: "Projetos novos, verificação de documentos, apoio a equipes de engenharia ou uma demonstração do DataPulse.",
    email: "E-mail", telefone: "Telefone", endereco: "Endereço",
    nome: "Nome", empresa: "Empresa", tipo: "Tipo de demanda", mensagem: "Mensagem",
    enviar: "Enviar mensagem", enviando: "Enviando…", ok: "Mensagem enviada. Respondemos em breve.", erro: "Não foi possível enviar agora. Escreva para contato@l2techs.com.",
    tipos: ["Projeto novo", "Verificação de projeto", "Apoio a equipe de engenharia", "Demonstração do DataPulse", "Outro"],
  },
  footer: { tagline: "Engenharia & Inteligência", engenharia: "Engenharia", plataforma: "Plataforma", contato: "Contato", servicos: "Serviços", portfolio: "Portfólio", demo: "Agendar demonstração", cidade: "Belo Horizonte, MG, Brasil" },
};

const I_EN = "illustrative image";

const en: Dict = {
  meta: {
    title: "L2techs — Industrial engineering and software for projects",
    description: "Industrial mechanical engineering (piping, pumping, HVAC, structures and equipment) and DataPulse, a platform to control, check and measure engineering deliverables.",
    ogTitle: "L2techs — Industrial engineering and software",
    ogDescription: "Engineering deliverables that reach the client checked and free of rework.",
  },
  nav: { servicos: "Services", portfolio: "Portfolio", datapulse: "DataPulse", quem: "About us", menu: "Menu", entrarDatapulse: "Sign in to DataPulse", fale: "Talk to an engineer", idioma: "Language" },
  hero: {
    eb: "Industrial engineering and software",
    titulo: "Engineering that reaches your client checked and free of rework",
    sub: "We design industrial mechanical systems and build DataPulse, the platform that controls, checks and measures every engineering deliverable.",
    cta1: "Talk to L2techs", cta2: "See DataPulse",
    card1Titulo: "Portfolio · Industrial HVAC", card1Legenda: "Factory cafeteria air conditioning",
    card2Titulo: "DataPulse · Round V2", card2Pill: "Blocking", card2Item: "#01 Fix", card2Texto: "Line 6\"-P-1023 is listed as 8\" in the line list.", card2Acao: "Mark as resolved",
    card3Titulo: "DataPulse · Monthly measurement", card3Pill: "Approved", card3Legenda: "Progress measurement · sample",
  },
  quem: {
    eb: "About us",
    titulo: "An engineering company that builds its own software",
    texto: "L2techs was founded in Belo Horizonte, Brazil, bringing together industrial mechanical engineering and software development. We serve industrial plants, mining companies, railway operators and engineering firms that need reliable designs and real control over what they produce and deliver.",
    frentes: [
      { titulo: "Engineering design", texto: "Piping, pumping, HVAC, structures, mechanical equipment and medical gases, from concept to detailed design." },
      { titulo: "Software for engineering", texto: "DataPulse: production control, pen-based document checking with an AI layer, client approval and progress measurement." },
      { titulo: "Inspection and checking", texto: "Factory acceptance tests, technical reports and independent checking of third-party designs." },
    ],
  },
  dores: {
    eb: "What we solve",
    titulo: "Problems every engineering project knows",
    sub: "Rework, lost comments and hard-to-justify progress measurements cost schedule and margin. That is what we work on.",
    itens: [
      { q: "Documents come back from the client because of title block, revision or document list errors.", a: "DataPulse checks title blocks, revisions and the document list with an AI layer before issue." },
      { q: "Checking comments get lost across PDFs, e-mails and paper between review rounds.", a: "Every markup is anchored to the document, with an owner, a response and a history for each round." },
      { q: "No one knows for sure how much was produced or how much can be billed this month.", a: "Progress measured in A1-equivalent sheets, from the document list to the measurement report." },
      { q: "There is no senior engineer available to check designs without stopping production.", a: "We check your designs discipline by discipline, without pulling your team off production." },
      { q: "Client approval takes too long and there is no record of who approved what.", a: "The client approves inside DataPulse at no license cost, with every decision on record." },
      { q: "Industrial projects with many interfaces between process, mechanical and structural work.", a: "Engineering backed by field experience in mining, railways, energy and utilities." },
    ],
  },
  como: {
    eb: "How we work",
    titulo: "Conceive, detail and check",
    passos: [
      { titulo: "Concept and basic design", texto: "Solution definition, sizing and layout, giving a technical basis for budgeting and approval.", legenda: "Belt conveyor mechanical design (Inventor)" },
      { titulo: "Detailed design and 3D modeling", texto: "Revit, Inventor and CYPE 3D models, drawings and lists for fabrication and installation.", legenda: "Factory cafeteria air conditioning, ductwork (Revit)" },
      { titulo: "Analysis, checking and issue", texto: "Structural and finite element analysis, technical checking and traceable issue in DataPulse.", legenda: "ISO 3449 crash test, falling-object protective structure" },
    ],
  },
  servicos: {
    eb: "Services",
    titulo: "What we design",
    itens: [
      { titulo: "Piping and pumping", texto: "Water and slurry pumping, water and utility networks, from sizing to the 3D model.", ref: "Slurry · Water · Utilities" },
      { titulo: "HVAC and air conditioning", texto: "Industrial areas, cafeterias and substations, with standardized calculation reports.", ref: "ASHRAE · NBR 16401" },
      { titulo: "Structures and FEA", texto: "Towers, industrial buildings and protective structures, with finite element analysis.", ref: "AISC · ISO 3449" },
      { titulo: "Mechanical equipment", texto: "Belt conveyors, gates and process equipment.", ref: "CEMA · Inventor" },
      { titulo: "Medical gases", texto: "Medical gas networks for hospital facilities.", ref: "Manifolds · Networks" },
      { titulo: "Inspection and checking", texto: "Factory acceptance tests, technical reports and checking of third-party designs.", ref: "Reports · Checking" },
    ],
    setores: ["Mining", "Railways", "Energy", "Utilities", "Healthcare and sanitation"],
    setoresLabel: "Sectors",
  },
  portfolio: {
    eb: "Portfolio",
    titulo: "Industrial project experience",
    sub: "Pumping, HVAC, structural and equipment projects behind L2techs engineering.",
    nota: "Projects developed by the L2techs engineer of record. Images marked as illustrative are not site photos.",
    verProjeto: "View project →", fechar: "Close", escopo: "Scope", ferramentas: "Tools", ilustrativa: I_EN,
    casos: [
      { titulo: "Industrial pumping", tag: "Design", setor: "Mining and sanitation", escopo: "Sizing of water and slurry pumping systems, including pumping from a tailings pond and pressure boosting in a cold-water network.", ferramentas: "AutoCAD, Revit", legendas: [`Industrial pumping station (${I_EN})`, "Tailings pond pumping design (AutoCAD)", "Cold-water network pressure boosting (Revit)"] },
      { titulo: "Steel structures", tag: "Structural design", setor: "Industrial and infrastructure", escopo: "Structural design of a lighting tower and analysis and sizing of a steel industrial building.", ferramentas: "Inventor, CYPE 3D", legendas: ["Lighting tower structural design", "Steel building structural analysis (CYPE 3D)"] },
      { titulo: "Finite element analysis", tag: "FEA", setor: "Mining", escopo: "Simulation of a falling-object protective structure (FOPS) per ISO 3449 and stress analysis of a lifting lug.", ferramentas: "NASTRAN / Inventor", legendas: [`Stress analysis of a pump casing (${I_EN})`, "ISO 3449 crash test, falling-object protective structure", "Von Mises stress analysis of a lifting lug"] },
      { titulo: "Industrial HVAC", tag: "Design", setor: "Industrial and utilities", escopo: "Air conditioning designs for a factory cafeteria and an electrical substation, with full ductwork and equipment modeling.", ferramentas: "Revit", legendas: [`Rooftop HVAC plant (${I_EN})`, "Factory cafeteria air conditioning (Revit)", "Factory cafeteria air conditioning, ductwork (Revit)", "Substation air conditioning (Revit)"] },
      { titulo: "Equipment", tag: "Mechanical design", setor: "Mining", escopo: "Mechanical design of a belt conveyor and transfer chute, with 3D modeling for fabrication.", ferramentas: "Autodesk Inventor", legendas: [`Belt conveyor and silo (${I_EN})`, "Belt conveyor mechanical design (Inventor)"] },
      { titulo: "Effluent gates", tag: "Mechanical and process", setor: "Sanitation and effluents", escopo: "Mechanical and process design of gates for effluent control.", ferramentas: "Revit", legendas: ["Effluent gates (Revit)"] },
      { titulo: "Medical gases", tag: "Design", setor: "Healthcare", escopo: "Hospital medical gas network design, with cylinder manifold, distribution and installation details.", ferramentas: "AutoCAD", legendas: [`Medical gas cylinder manifold room (${I_EN})`, `Medical gas plant (${I_EN})`, "Hospital medical gas design"] },
      { titulo: "Inspection and testing", tag: "Report", setor: "Industrial", escopo: "Technical visits, factory acceptance tests and technical reports, such as hydraulic valve testing.", ferramentas: "Measurement instrumentation", legendas: [`Ultrasonic inspection (${I_EN})`, "Factory testing of hydraulic valves"] },
      { titulo: "Terminals and railways", tag: "Basic design", setor: "Railways", escopo: "Coordination of the mechanical/steel discipline for a 400,000 t/year grain terminal (basic design, from concept to deliverable checking) and checking of railway bridge and viaduct designs.", ferramentas: "Coordination, checking, BIM", legendas: [`Rail grain terminal (${I_EN})`, `Bulk terminal (${I_EN})`] },
    ],
  },
  datapulse: {
    eb: "DataPulse",
    titulo: "Paper-based document checking, now with digital traceability",
    texto: "Document list, pen-based checking with an AI layer, client approval and A1-equivalent progress measurement up to the measurement report. A document only goes to the client when nothing blocking is left open.",
    cta: "Book a demo", entrar: "Sign in to DataPulse",
    alt: "DataPulse screen with an assembly drawing, numbered markups, an open-items list and a QR code seal",
    nota: "DataPulse interface with a fictitious document.",
  },
  faq: {
    eb: "FAQ",
    titulo: "Before we start",
    itens: [
      { q: "Does L2techs work with other engineering firms?", a: "Yes. We act as a technical partner to design offices and consultancies, in design, team support or design checking." },
      { q: "Who signs the designs?", a: "Designs are signed by the L2techs engineer of record, a licensed mechanical engineer in Brazil." },
      { q: "Does DataPulse replace the client's document environment?", a: "No. It organizes the designer's production, checking and measurement, and works alongside the environment the client uses." },
      { q: "Do you work remotely?", a: "Yes. We are based in Belo Horizonte, Brazil, and work remotely whenever the project allows, including for clients abroad." },
    ],
  },
  contato: {
    titulo: "Let's talk about your project",
    sub: "New designs, document checking, support for engineering teams or a DataPulse demo.",
    email: "E-mail", telefone: "Phone", endereco: "Address",
    nome: "Name", empresa: "Company", tipo: "Request type", mensagem: "Message",
    enviar: "Send message", enviando: "Sending…", ok: "Message sent. We will reply soon.", erro: "We could not send it right now. Please write to contato@l2techs.com.",
    tipos: ["New design", "Design checking", "Engineering team support", "DataPulse demo", "Other"],
  },
  footer: { tagline: "Engineering & Intelligence", engenharia: "Engineering", plataforma: "Platform", contato: "Contact", servicos: "Services", portfolio: "Portfolio", demo: "Book a demo", cidade: "Belo Horizonte, Brazil" },
};

const I_ES = "imagen ilustrativa";

const es: Dict = {
  meta: {
    title: "L2techs — Ingeniería industrial y software para proyectos",
    description: "Proyectos mecánicos industriales (tuberías, bombeo, HVAC, estructuras y equipos) y DataPulse, plataforma de control, verificación y medición de proyectos de ingeniería.",
    ogTitle: "L2techs — Ingeniería industrial y software",
    ogDescription: "Proyectos que llegan al cliente verificados y sin retrabajo.",
  },
  nav: { servicos: "Servicios", portfolio: "Portafolio", datapulse: "DataPulse", quem: "Quiénes somos", menu: "Menú", entrarDatapulse: "Entrar a DataPulse", fale: "Hable con un ingeniero", idioma: "Idioma" },
  hero: {
    eb: "Ingeniería industrial y software",
    titulo: "Proyectos que llegan al cliente verificados y sin retrabajo",
    sub: "Diseñamos sistemas mecánicos industriales y desarrollamos DataPulse, la plataforma que controla, verifica y mide cada entregable de ingeniería.",
    cta1: "Hablar con L2techs", cta2: "Ver DataPulse",
    card1Titulo: "Portafolio · HVAC industrial", card1Legenda: "Climatización de comedor de fábrica",
    card2Titulo: "DataPulse · Ronda V2", card2Pill: "Bloqueante", card2Item: "#01 Corregir", card2Texto: "La línea 6\"-P-1023 figura como 8\" en la lista de líneas.", card2Acao: "Marcar como atendido",
    card3Titulo: "DataPulse · Medición del mes", card3Pill: "Aprobado", card3Legenda: "Informe de medición · ejemplo",
  },
  quem: {
    eb: "Quiénes somos",
    titulo: "Una empresa de ingeniería que construye su propio software",
    texto: "L2techs nació en Belo Horizonte, Brasil, uniendo ingeniería mecánica industrial y desarrollo de software. Atendemos a industrias, mineras, operadores ferroviarios y empresas de ingeniería que necesitan proyectos confiables y control real sobre lo que producen y entregan.",
    frentes: [
      { titulo: "Ingeniería de proyectos", texto: "Tuberías, bombeo, HVAC, estructuras, equipos mecánicos y gases medicinales, del concepto al detalle." },
      { titulo: "Software para ingeniería", texto: "DataPulse: control de producción, verificación por colores con capa de IA, aprobación del cliente y medición de proyectos." },
      { titulo: "Inspección y verificación", texto: "Seguimiento de pruebas en fábrica, informes técnicos y verificación de proyectos de terceros." },
    ],
  },
  dores: {
    eb: "Lo que resolvemos",
    titulo: "Problemas que todo proyecto de ingeniería conoce",
    sub: "El retrabajo, los comentarios perdidos y las mediciones difíciles cuestan plazo y margen. En eso trabajamos.",
    itens: [
      { q: "Los documentos vuelven del cliente por errores de rótulo, revisión o lista de documentos.", a: "DataPulse revisa rótulos, revisiones y la lista de documentos con una capa de IA antes de la emisión." },
      { q: "Los comentarios de verificación se pierden entre PDFs, correos y papel de una ronda a otra.", a: "Cada marca queda anclada al documento, con responsable, respuesta e historial por ronda." },
      { q: "Nadie sabe con certeza cuánto se produjo ni cuánto se puede medir en el mes.", a: "Medición en A1 equivalente, desde la lista de documentos hasta el informe de medición." },
      { q: "Falta un ingeniero sénior para verificar sin detener al equipo de producción.", a: "Verificamos sus proyectos por disciplina, sin sacar a su equipo de la producción." },
      { q: "La aprobación del cliente tarda y no queda registro de quién aprobó qué.", a: "El cliente aprueba dentro de DataPulse, sin costo de licencia, con registro de cada decisión." },
      { q: "Proyectos industriales con muchas interfaces entre proceso, mecánica y estructura.", a: "Ingeniería con experiencia de campo en minería, ferrocarril, energía y servicios industriales." },
    ],
  },
  como: {
    eb: "Cómo trabajamos",
    titulo: "Concebir, detallar y verificar",
    passos: [
      { titulo: "Concepto e ingeniería básica", texto: "Definición de la solución, dimensionamiento y disposición, con base técnica para presupuesto y aprobación.", legenda: "Diseño mecánico de transportador de banda (Inventor)" },
      { titulo: "Ingeniería de detalle y modelado 3D", texto: "Modelos en Revit, Inventor y CYPE 3D, planos y listas para fabricación y montaje.", legenda: "Climatización de comedor de fábrica, red de ductos (Revit)" },
      { titulo: "Análisis, verificación y emisión", texto: "Análisis estructural y por elementos finitos, verificación técnica y emisión trazable en DataPulse.", legenda: "Crash test ISO 3449, estructura de protección contra caída de objetos" },
    ],
  },
  servicos: {
    eb: "Servicios",
    titulo: "Lo que diseñamos",
    itens: [
      { titulo: "Tuberías y bombeo", texto: "Bombeo de agua y pulpa, redes de agua y servicios, del dimensionamiento al modelo 3D.", ref: "Pulpa · Agua · Servicios" },
      { titulo: "HVAC y climatización", texto: "Ambientes industriales, comedores y subestaciones, con memoria de cálculo estandarizada.", ref: "ASHRAE · NBR 16401" },
      { titulo: "Estructuras y análisis FEA", texto: "Torres, naves industriales y estructuras de protección, con análisis por elementos finitos.", ref: "AISC · ISO 3449" },
      { titulo: "Equipos mecánicos", texto: "Transportadores de banda, compuertas y equipos de proceso.", ref: "CEMA · Inventor" },
      { titulo: "Gases medicinales", texto: "Redes de gases medicinales para ambientes hospitalarios.", ref: "Centrales · Redes" },
      { titulo: "Inspección y verificación", texto: "Pruebas en fábrica, informes técnicos y verificación de proyectos de terceros.", ref: "Informes · Revisión" },
    ],
    setores: ["Minería", "Ferrocarril", "Energía", "Servicios industriales", "Salud y saneamiento"],
    setoresLabel: "Sectores",
  },
  portfolio: {
    eb: "Portafolio",
    titulo: "Experiencia en proyectos industriales",
    sub: "Proyectos de bombeo, HVAC, estructuras y equipos que respaldan la ingeniería de L2techs.",
    nota: "Proyectos desarrollados por el responsable técnico de L2techs. Las imágenes marcadas como ilustrativas no son fotos de obra.",
    verProjeto: "Ver proyecto →", fechar: "Cerrar", escopo: "Alcance", ferramentas: "Herramientas", ilustrativa: I_ES,
    casos: [
      { titulo: "Bombeo industrial", tag: "Proyecto", setor: "Minería y saneamiento", escopo: "Dimensionamiento de sistemas de bombeo de agua y lodo (pulpa), incluido el bombeo desde un depósito de relaves y la presurización de una red de agua fría.", ferramentas: "AutoCAD, Revit", legendas: [`Estación de bombeo industrial (${I_ES})`, "Proyecto de bombeo en depósito de relaves (AutoCAD)", "Presurización de red de agua fría (Revit)"] },
      { titulo: "Estructuras metálicas", tag: "Proyecto estructural", setor: "Industria e infraestructura", escopo: "Proyecto estructural de torre de iluminación y análisis y dimensionamiento de nave metálica.", ferramentas: "Inventor, CYPE 3D", legendas: ["Proyecto estructural de torre de iluminación", "Análisis estructural de nave metálica (CYPE 3D)"] },
      { titulo: "Análisis por elementos finitos", tag: "FEA", setor: "Minería", escopo: "Simulación de estructura de protección contra caída de objetos (FOPS) según ISO 3449 y análisis de tensiones en orejeta de izaje.", ferramentas: "NASTRAN / Inventor", legendas: [`Análisis de tensiones en carcasa de bomba (${I_ES})`, "Crash test ISO 3449, estructura de protección contra caída de objetos", "Análisis de tensiones de von Mises en orejeta de izaje"] },
      { titulo: "HVAC industrial", tag: "Proyecto", setor: "Industria y servicios", escopo: "Proyectos de climatización para comedor de fábrica y subestación eléctrica, con modelado completo de ductos y equipos.", ferramentas: "Revit", legendas: [`Central de HVAC en azotea (${I_ES})`, "Climatización de comedor de fábrica (Revit)", "Climatización de comedor de fábrica, red de ductos (Revit)", "Climatización de subestación (Revit)"] },
      { titulo: "Equipos", tag: "Proyecto mecánico", setor: "Minería", escopo: "Proyecto mecánico de transportador de banda y chute de transferencia, con modelado 3D para fabricación.", ferramentas: "Autodesk Inventor", legendas: [`Transportador de banda y silo (${I_ES})`, "Proyecto mecánico de transportador de banda (Inventor)"] },
      { titulo: "Compuertas de efluentes", tag: "Mecánico y proceso", setor: "Saneamiento y efluentes", escopo: "Proyecto mecánico y de proceso de compuertas para control de efluentes.", ferramentas: "Revit", legendas: ["Compuertas de efluentes (Revit)"] },
      { titulo: "Gases medicinales", tag: "Proyecto", setor: "Salud", escopo: "Proyecto de red de gases medicinales hospitalarios, con central de cilindros, distribución y detalles de instalación.", ferramentas: "AutoCAD", legendas: [`Central de cilindros de gases medicinales (${I_ES})`, `Central de gases medicinales (${I_ES})`, "Proyecto hospitalario de gases medicinales"] },
      { titulo: "Inspección y pruebas", tag: "Informe", setor: "Industria", escopo: "Visitas técnicas, seguimiento de pruebas en fábrica y emisión de informes, como en las pruebas de válvulas hidráulicas.", ferramentas: "Instrumentación de medición", legendas: [`Inspección por ultrasonido (${I_ES})`, "Seguimiento de pruebas de válvulas hidráulicas en fábrica"] },
      { titulo: "Terminales y ferrocarril", tag: "Ingeniería básica", setor: "Ferrocarril", escopo: "Coordinación de la disciplina mecánica/metálica en una terminal de granos de 400.000 t/año (ingeniería básica, del concepto a la verificación de entregables) y verificación de proyectos de puentes y viaductos ferroviarios.", ferramentas: "Coordinación, verificación, BIM", legendas: [`Terminal ferroviaria de granos (${I_ES})`, `Terminal de graneles (${I_ES})`] },
    ],
  },
  datapulse: {
    eb: "DataPulse",
    titulo: "La verificación en papel, ahora con trazabilidad digital",
    texto: "Lista de documentos, verificación por colores con capa de IA, aprobación del cliente y medición en A1 equivalente hasta el informe de medición. El documento solo sale al cliente cuando no queda nada bloqueante abierto.",
    cta: "Agendar demostración", entrar: "Entrar a DataPulse",
    alt: "Pantalla de DataPulse con plano de conjunto, marcas numeradas, lista de pendientes y sello con código QR",
    nota: "Interfaz de DataPulse con documento ficticio.",
  },
  faq: {
    eb: "Preguntas frecuentes",
    titulo: "Antes de empezar",
    itens: [
      { q: "¿L2techs trabaja con otras empresas de ingeniería?", a: "Sí. Actuamos como socio técnico de oficinas y consultoras, en proyecto, apoyo a equipos o verificación de proyectos." },
      { q: "¿Quién firma los proyectos?", a: "Los proyectos los firma el responsable técnico de L2techs, ingeniero mecánico habilitado en Brasil." },
      { q: "¿DataPulse reemplaza el entorno documental del cliente?", a: "No. Organiza la producción, la verificación y la medición del proyectista, y convive con el entorno que usa el cliente." },
      { q: "¿Trabajan de forma remota?", a: "Sí. Nuestra base está en Belo Horizonte, Brasil, y trabajamos de forma remota siempre que el proyecto lo permite, también para clientes en el exterior." },
    ],
  },
  contato: {
    titulo: "Conversemos sobre su proyecto",
    sub: "Proyectos nuevos, verificación de documentos, apoyo a equipos de ingeniería o una demostración de DataPulse.",
    email: "Correo", telefone: "Teléfono", endereco: "Dirección",
    nome: "Nombre", empresa: "Empresa", tipo: "Tipo de solicitud", mensagem: "Mensaje",
    enviar: "Enviar mensaje", enviando: "Enviando…", ok: "Mensaje enviado. Le responderemos pronto.", erro: "No fue posible enviarlo ahora. Escriba a contato@l2techs.com.",
    tipos: ["Proyecto nuevo", "Verificación de proyecto", "Apoyo a equipo de ingeniería", "Demostración de DataPulse", "Otro"],
  },
  footer: { tagline: "Ingeniería e Inteligencia", engenharia: "Ingeniería", plataforma: "Plataforma", contato: "Contacto", servicos: "Servicios", portfolio: "Portafolio", demo: "Agendar demostración", cidade: "Belo Horizonte, Brasil" },
};

export const dictionaries: Record<Locale, Dict> = { pt, en, es };
export const getDictionary = (l: Locale) => dictionaries[l];
