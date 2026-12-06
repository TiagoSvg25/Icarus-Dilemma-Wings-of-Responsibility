let icarusConsulted = false;
let isConsulting = false; 



const caseStudies = [
  {
    "id": 1,
    "title": "Claude Code in Weapons Development in Yemen",
    "description": "In September 2026, Anthropic released an internal investigation report on the misuse of its models. One of the cases involved a group located in northern Yemen, identified by the company as GTG-87001, which used the Claude Code coding assistant across three weapons programs. According to the report, the tool was used to write and review code related to guidance and control systems, conduct technical research, and run simulations. The group distributed its work across multiple sessions and instances of the assistant.\n\nAnthropic stated that its safeguards blocked some requests, while others received responses. The company identified signs of an apparently unsuccessful live test of a guided rocket: following the test, the users consulted the assistant again to analyze technical issues. The investigation did not demonstrate that any of the systems had entered operational service.\n\nFollowing the identification of this activity, Anthropic blocked the related accounts and shared threat intelligence with public and private partners. The available details come primarily from the logs and analysis released by the company itself.",
    "fonts": [
      {
        "title": "Anthropic — Detecting and countering misuse of AI: September 2026",
        "url": "https://www.anthropic.com/threat-intelligence-report-september-2026"
      },
      {
        "title": "AI Incident Database — Incident 1687",
        "url": "https://incidentdatabase.ai/cite/1687/"
      }
    ]
  },
  {
    "id": 2,
    "title": "Project Maven: Google and drone image analysis",
    "description": "The United States Department of Defense launched Project Maven in 2017 to apply machine learning techniques to the analysis of images and videos collected by surveillance platforms, including drones. The goal was to identify objects and organize large volumes of data, reducing the time military analysts spent on manual observation. Google participated in a component of the program, providing technology and services related to processing those images.\n\nWhen the collaboration became public in 2018, it sparked pushback within the company. According to a Reuters report published in June of that year, more than 6,400 employees had signed a petition against the contract, and at least 13 staff members resigned. Critics feared the technology would be used to support combat operations. Google stated that the contracted work was for non-offensive purposes.\n\nIn June 2018, it was announced that Google would not seek to renew the contract after its expiration, scheduled for March 2019. The military program continued with other contractors. The available documentation does not support concluding that the technology provided by Google autonomously made attack decisions.",
    "fonts": [
      {
        "title": "Reuters — Google plans not to renew military deal (2018)",
        "url": "https://finance.yahoo.com/news/google-plans-not-renew-military-deal-protested-employees-211555539--finance.html"
      },
      {
        "title": "Associated Press / Defense News — Pentagon AI contract (2018)",
        "url": "https://www.defensenews.com/pentagon/2018/06/03/reports-google-wont-renew-pentagon-contract-to-use-ai/"
      }
    ]
  },
  {
    "id": 3,
    "title": "Lavender and the classification of potential targets in Gaza",
    "description": "In April 2024, +972 Magazine and Local Call published an investigation into the Israeli military's use of a tool called Lavender during the war in Gaza. Based on interviews with six intelligence sources, the journalists reported that the system analyzed data on individuals suspected of links to armed organizations and produced ratings used in processes to identify potential targets.\n\nThe investigation stated that around 37,000 Palestinians were reportedly flagged at one stage of the conflict and alleged that, in certain operations, human review was brief. These figures and descriptions rely on the testimonies gathered by the journalists; the system's operational data and technical documentation were not made available for an independent public audit.\n\nThe Israel Defense Forces disputed the characterization of the tool, stating that they did not use an AI system to automatically decide who was a legitimate target. According to the official response, the databases are analytical aids and targets require verification by military personnel. The case was subsequently examined in analyses by human rights organizations.",
    "fonts": [
      {
        "title": "+972 Magazine / Local Call — Investigação original (2024)",
        "url": "https://www.972mag.com/lavender-ai-israeli-army-gaza/"
      },
      {
        "title": "The Guardian — Resposta oficial das forças israelitas (2024)",
        "url": "https://www.theguardian.com/world/2024/apr/03/israel-defence-forces-response-to-claims-about-use-of-lavender-ai-database-in-gaza"
      },
      {
        "title": "Human Rights Watch — Análise das ferramentas digitais (2024)",
        "url": "https://www.hrw.org/news/2024/09/10/questions-and-answers-israeli-militarys-use-of-digital-tools-in-gaza"
      }
    ]
  },
  {
    title: "CASE STUDY 04 — WELFARE SCREENING",
    description: "A government agency wants an algorithm to automatically flag and suspend suspected fraudulent benefit claims."
  },
  {
    title: "CASE STUDY 05 — WAREHOUSE AUTOMATION",
    description: "A national logistics company aims to double delivery speeds by automating warehouse management and worker quotas."
  },
  {
    title: "CASE STUDY 06 — ALGORITHMIC LENDING",
    description: "A major retail bank wants to replace loan officers with an AI model to minimize default rates."
  },
  {
    title: "CASE STUDY 07 — SMART GRID RATIONING",
    description: "A municipal power utility plans to use AI to dynamically ration electricity during peak summer demand."
  },
  {
    title: "CASE STUDY 08 — INSURANCE CLAIMS AI",
    description: "A health insurer wants to automate claim approvals and denials to process payouts in under ten seconds."
  },
  {
    title: "CASE STUDY 09 — DYNAMIC URBAN TOLLS",
    description: "A transport authority wants to eliminate downtown traffic congestion using real-time AI surge pricing on roads."
  },
  {
    title: "CASE STUDY 10 — ELDERLY CARE MONITORING",
    description: "A chain of retirement homes plans to reduce night-shift nursing staff by installing AI sensor monitoring."
  },
  {
    title: "CASE STUDY 11 — CONTENT MODERATION",
    description: "A social media platform wants an autonomous filter to remove misinformation and hate speech before publication."
  },
  {
    title: "CASE STUDY 12 — STUDENT RISK SCORING",
    description: "A public school district wants to use predictive analytics to track student behavior and identify potential dropouts."
  },
  {
    title: "CASE STUDY 13 — WATER RESOURCE ALLOCATION",
    description: "A regional authority plans to let an optimization AI distribute scarce water reserves between industrial farms and local towns."
  },
  {
    title: "CASE STUDY 14 — AUTOMATED EVICTION & HOUSING",
    description: "A large property management firm wants an AI system to optimize rent pricing and flag high-risk tenants for early eviction."
  },
  {
    title: "CASE STUDY 15 — EMERGENCY TRIAGE DISPATCH",
    description: "A metropolitan ambulance service wants an AI dispatcher to prioritize emergency calls based on survival probability and response time."
  }
];


/*const caseStudies = [
  {
    "id": 4,
    "title": "Epic Sepsis Model: validação de alertas hospitalares",
    "description": "O Epic Sepsis Model foi concebido para apoiar hospitais na identificação precoce de doentes com risco de sépsis, uma complicação grave associada a infeções. Integrado nos registos clínicos eletrónicos da Epic Systems, o modelo analisa informação dos doentes e produz pontuações que podem desencadear alertas para profissionais de saúde. A utilização generalizada da ferramenta motivou uma avaliação do seu desempenho em dados de outro hospital.\n\nUm estudo publicado na JAMA Internal Medicine em junho de 2021 analisou retrospetivamente 38 455 internamentos de 27 697 pessoas. No conjunto estudado, o modelo obteve uma área sob a curva ROC de 0,63, inferior aos valores anteriormente divulgados para outros contextos de avaliação. Com o limiar utilizado pelos investigadores, não identificou 67% dos episódios de sépsis e teria emitido alertas em 18% dos internamentos.\n\nOs autores concluíram que a versão avaliada apresentava limitações de discriminação e exigia validação local antes de sustentar decisões clínicas. A investigação avaliou previsões históricas; não demonstrou quantos doentes foram efetivamente prejudicados por estes alertas nem que todas as versões posteriores do sistema se comportam da mesma maneira.",
    "fonts": [
      {
        "title": "Wong et al. — JAMA Internal Medicine, validação externa (2021)",
        "url": "https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2781307"
      },
      {
        "title": "PubMed Central — Artigo científico integral",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8218233/"
      }
    ]
  },
  {
    "id": 5,
    "title": "Optum: custos médicos usados como indicador de risco clínico",
    "description": "Em outubro de 2019, investigadores publicaram na revista Science uma análise a um algoritmo comercial utilizado por instituições de saúde norte-americanas para selecionar pessoas que poderiam beneficiar de programas de cuidados adicionais. O sistema procurava prever necessidades futuras recorrendo sobretudo a despesas médicas anteriores e a custos esperados. O produto foi identificado posteriormente na imprensa como pertencendo à empresa Optum.\n\nO estudo revelou que, para pontuações de risco semelhantes, os doentes negros apresentavam, em média, problemas de saúde mais graves do que os doentes brancos. Uma das razões identificadas era a desigualdade nos gastos registados: pessoas com necessidades clínicas comparáveis nem sempre geram os mesmos custos, devido a diferenças no acesso a cuidados e noutras circunstâncias. Como o algoritmo previa custos em vez de medir diretamente a doença, a distribuição dos cuidados adicionais refletia essa diferença.\n\nSegundo os investigadores, uma reformulação do objetivo do modelo, orientada para indicadores de saúde, faria aumentar a proporção de pacientes negros selecionados de 17,7% para 46,5% no cenário analisado. Os valores descrevem uma estimativa do estudo, não uma alteração automática já implementada em todos os hospitais.",
    "fonts": [
      {
        "title": "Obermeyer et al. — Science / PubMed (2019)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31649194/"
      },
      {
        "title": "Nature — Investigação e resposta da empresa (2019)",
        "url": "https://www.nature.com/articles/d41586-019-03228-6"
      },
      {
        "title": "Science News — Análise do estudo e propostas de correção",
        "url": "https://www.sciencenews.org/article/bias-common-health-care-algorithm-hurts-black-patients"
      }
    ]
  },
  {
    "id": 6,
    "title": "IBM Watson for Oncology: recomendações médicas contestadas",
    "description": "O IBM Watson for Oncology foi desenvolvido para apoiar decisões terapêuticas em oncologia através da análise de informação clínica e da comparação com conhecimentos médicos. A IBM promoveu a ferramenta em vários mercados, contando com a colaboração do Memorial Sloan Kettering Cancer Center. O objetivo anunciado era disponibilizar recomendações de especialistas de forma mais rápida e consistente a hospitais com recursos diferentes.\n\nEm julho de 2018, a publicação STAT revelou documentos internos da IBM que descreviam recomendações consideradas incorretas ou potencialmente inseguras por profissionais de saúde e por utilizadores. Segundo essas apresentações, o desenvolvimento do conteúdo clínico baseara-se num número limitado de casos hipotéticos e na opinião de um grupo restrito de especialistas, em vez de refletir sistematicamente registos de pacientes reais e orientações clínicas alargadas.\n\nOs materiais divulgados documentaram falhas nas sugestões produzidas pelo software, mas não permitiram demonstrar que as recomendações em causa tivessem sido efetivamente aplicadas a pacientes ou provocado lesões clínicas. O caso originou investigação jornalística e discussão sobre a avaliação de sistemas de apoio à decisão antes da sua utilização em hospitais.",
    "fonts": [
      {
        "title": "STAT — Investigação original sobre recomendações inseguras (2018)",
        "url": "https://www.statnews.com/2018/07/25/ibm-watson-recommended-unsafe-incorrect-treatments/"
      },
      {
        "title": "IEEE Spectrum — Como o Watson ficou aquém das expectativas",
        "url": "https://spectrum.ieee.org/how-ibm-watson-overpromised-and-underdelivered-on-ai-health-care"
      }
    ]
  },
  {
    "id": 7,
    "title": "ALERTCalifornia: deteção precoce de incêndios com IA",
    "description": "O programa ALERTCalifornia, coordenado pela Universidade da Califórnia em San Diego em colaboração com o CAL FIRE e outros parceiros, utiliza uma extensa rede de câmaras para acompanhar zonas vulneráveis a incêndios florestais. Um sistema de visão computacional analisa imagens e procura sinais compatíveis com fumo ou ignições. Os alertas são encaminhados para operadores que verificam a situação antes de desencadear a resposta dos bombeiros.\n\nA universidade descreveu um episódio ocorrido em 11 de setembro de 2023, perto de Grass Valley, na Califórnia. A câmara Wolf Mountain 1 gerou um alerta às 5h19. A primeira chamada para o número de emergência 911 ocorreu às 6h01, quando as equipas de combate já se encontravam no local. Segundo os responsáveis pelo programa, a deteção antecipada contribuiu para conter o incêndio numa área inferior a um quarto de acre.\n\nEm setembro de 2023, a ferramenta passou a estar acessível aos 21 centros de despacho do CAL FIRE. O programa continua a combinar a análise automática de imagens com a verificação humana. Os resultados operacionais citados foram divulgados pelas próprias instituições envolvidas.",
    "fonts": [
      {
        "title": "UC San Diego — ALERTCalifornia e deteção de incêndios (2023)",
        "url": "https://today.ucsd.edu/story/alertcalifornia-and-cal-fires-fire-detection-ai-program-named-one-of-times-best-inventions-of-2023"
      },
      {
        "title": "ALERTCalifornia — Apresentação do programa",
        "url": "https://alertcalifornia.org/about/"
      }
    ]
  },
  {
    "id": 8,
    "title": "Global Fishing Watch: atividade marítima revelada por satélite",
    "description": "Em janeiro de 2024, uma equipa internacional de investigadores ligada à organização Global Fishing Watch publicou na revista Nature um estudo sobre a distribuição da atividade industrial no mar. O trabalho utilizou imagens de satélite, dados de localização de embarcações e modelos de aprendizagem profunda para detetar navios e infraestruturas marítimas. A análise cobriu o período de 2017 a 2021 e procurou compensar as limitações dos sistemas públicos tradicionais de rastreamento.\n\nOs autores estimaram que entre 72% e 76% das embarcações industriais de pesca observadas não estavam identificadas em sistemas públicos de localização. Foram também encontrados padrões de atividade marítima e estruturas energéticas anteriormente pouco representados nas bases disponíveis. Uma parte significativa da atividade não rastreada concentrava-se no Sul e Sudeste Asiático e em regiões costeiras africanas.\n\nOs resultados permitem construir mapas mais completos da utilização dos oceanos e podem apoiar investigação científica e fiscalização ambiental. Os investigadores assinalaram, porém, que não estar visível num sistema público de rastreamento não significa necessariamente atividade ilegal: algumas embarcações não estão obrigadas a emitir sinais públicos, e as estimativas dependem da cobertura dos satélites e dos modelos de deteção.",
    "fonts": [
      {
        "title": "Paolo et al. — Nature, Satellite mapping reveals extensive industrial activity at sea (2024)",
        "url": "https://www.nature.com/articles/s41586-023-06825-8"
      },
      {
        "title": "Global Fishing Watch — Plataforma cartográfica pública",
        "url": "https://globalfishingwatch.org/our-map/"
      }
    ]
  },
  {
    "id": 9,
    "title": "Microsoft: centros de dados e crescimento das emissões",
    "description": "No relatório de sustentabilidade publicado em maio de 2024, a Microsoft apresentou a evolução do seu desempenho ambiental face a 2020, ano em que assumira compromissos de redução de emissões e consumo de recursos. A empresa revelou que, em 2023, as emissões totais de gases com efeito de estufa, incluindo emissões diretas e indiretas, tinham aumentado 29,1% relativamente à linha de base. As emissões indiretas da cadeia de valor cresceram, nomeadamente, com a construção de novas infraestruturas.\n\nSegundo a Microsoft, a expansão dos centros de dados e a utilização de materiais, servidores e equipamentos tecnológicos contribuíram para esse aumento. A crescente procura de serviços de computação em nuvem e de capacidade para inteligência artificial faz parte deste contexto, mas o relatório não permite atribuir toda a variação exclusivamente à IA. No mesmo documento, a empresa relatou progressos noutras medidas ambientais, incluindo a contratação de energia sem emissões de carbono.\n\nEm abril de 2025, a Agência Internacional de Energia publicou o relatório Energy and AI, que examinou a procura de eletricidade dos centros de dados e possíveis cenários futuros. As duas fontes documentam o esforço material e energético necessário para ampliar as infraestruturas digitais.",
    "fonts": [
      {
        "title": "Microsoft — Environmental Sustainability Report 2024",
        "url": "https://blogs.microsoft.com/on-the-issues/2024/05/15/microsoft-environmental-sustainability-report-2024/"
      },
      {
        "title": "Agência Internacional de Energia — Energy and AI (2025)",
        "url": "https://www.iea.org/reports/energy-and-ai"
      }
    ]
  },
  {
    "id": 10,
    "title": "Amazon: ferramenta de recrutamento com viés de género",
    "description": "A Amazon começou a desenvolver, em 2014, uma ferramenta experimental de recrutamento baseada em aprendizagem automática. O objetivo era analisar currículos e atribuir pontuações que ajudassem a identificar candidatos para funções técnicas. O sistema foi treinado com candidaturas recebidas ao longo de aproximadamente dez anos, num contexto em que muitos dos perfis históricos dessas funções pertenciam a homens.\n\nSegundo uma investigação publicada pela Reuters em outubro de 2018, a equipa descobriu, em 2015, que o modelo penalizava certas expressões associadas a mulheres e desvalorizava referências a instituições de ensino exclusivamente femininas. A ferramenta tinha aprendido padrões presentes nos dados históricos, em vez de avaliar apenas as capacidades relevantes para os cargos. Os engenheiros tentaram neutralizar esses sinais, mas não conseguiram garantir a ausência de outros indicadores indiretos semelhantes.\n\nA Amazon abandonou o projeto e dissolveu a equipa até ao início de 2017. A reportagem relatou que recrutadores chegaram a consultar recomendações da ferramenta, mas que a empresa não a utilizou como mecanismo autónomo de contratação. A investigação descreveu uma experiência cujo enviesamento foi detetado antes de uma implementação operacional independente.",
    "fonts": [
      {
        "title": "Reuters — Investigação original (republicada, 2018)",
        "url": "https://www.investing.com/news/stock-market-news/amazon-scraps-secret-ai-recruiting-tool-that-showed-bias-against-women-1637988"
      },
      {
        "title": "The Guardian / Reuters — Amazon ditched AI recruiting tool (2018)",
        "url": "https://www.theguardian.com/technology/2018/oct/10/amazon-hiring-ai-gender-bias-recruiting-engine"
      }
    ]
  },
  {
    "id": 11,
    "title": "Klarna: automatização do atendimento e regresso ao apoio humano",
    "description": "Em fevereiro de 2024, a empresa sueca de pagamentos Klarna divulgou os primeiros resultados do seu assistente de atendimento baseado em IA generativa. Segundo dados comunicados pela própria empresa, o sistema participou em 2,3 milhões de conversas durante o primeiro mês, correspondentes a cerca de dois terços das interações por chat. A Klarna estimou que o volume de trabalho equivalia ao de 700 agentes a tempo inteiro e afirmou que o tempo médio de resolução tinha descido de 11 minutos para menos de dois.\n\nEm agosto de 2024, a Reuters relatou uma diminuição do número de posições na empresa, associada a automatização, saídas naturais e restrições de contratação. A equivalência de 700 agentes era uma estimativa de produtividade, não a confirmação de que 700 pessoas tinham sido diretamente despedidas pelo assistente.\n\nEm 2025, a direção anunciou uma revisão da estratégia, reforçando a disponibilidade de agentes humanos para determinadas situações de atendimento. O diretor executivo reconheceu que a contenção de custos tinha adquirido demasiado peso face à qualidade do serviço. O assistente automatizado continuou a ser utilizado, em conjunto com equipas humanas.",
    "fonts": [
      {
        "title": "Klarna — Comunicado de resultados do assistente (2024)",
        "url": "https://www.prnewswire.com/news-releases/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month-302072744.html"
      },
      {
        "title": "Reuters — Redução de posições e IA (2024)",
        "url": "https://www.reuters.com/technology/artificial-intelligence/swedens-klarna-says-ai-chatbots-help-shrink-headcount-2024-08-27/"
      },
      {
        "title": "Reuters — Revisão da estratégia (2025)",
        "url": "https://www.reuters.com/business/europes-ai-poster-child-klarna-taps-brakes-chatbots-2025-09-10/"
      }
    ]
  },
  {
    "id": 12,
    "title": "RealPage: software algorítmico e definição de rendas",
    "description": "A empresa norte-americana RealPage comercializou software de gestão de receitas, incluindo o YieldStar, utilizado por proprietários e gestores de edifícios para recomendar preços de arrendamento. O sistema analisa dados de ocupação, contratos e outros indicadores de mercado. Numa investigação publicada em outubro de 2022, a ProPublica descreveu como o algoritmo recebia também informação não pública fornecida por empresas concorrentes, situação que suscitou preocupações quanto à formação independente dos preços.\n\nEm agosto de 2024, o Departamento de Justiça dos Estados Unidos (DOJ), juntamente com vários estados, apresentou uma ação antimonopólio. A acusação sustentava que a partilha de informação comercial sensível através do software podia alinhar decisões de senhorios concorrentes e prejudicar os inquilinos. Estas afirmações constituíam alegações da ação judicial, não uma conclusão judicial definitiva de todos os factos.\n\nEm novembro de 2025, o DOJ anunciou um acordo proposto com a RealPage, sujeito a aprovação judicial, que previa restrições à utilização de dados não públicos de concorrentes e mudanças nas funcionalidades do software. Em 2026, o processo prosseguiu com outras entidades de gestão imobiliária. O caso reúne investigação jornalística, documentação oficial do regulador e desenvolvimentos judiciais.",
    "fonts": [
      {
        "title": "ProPublica — Rent Going Up? One Company’s Algorithm Could Be Why (2022)",
        "url": "https://www.propublica.org/article/yieldstar-rent-increase-realpage-rent"
      },
      {
        "title": "U.S. Department of Justice — Ação contra a RealPage (2024)",
        "url": "https://www.justice.gov/archives/opa/pr/justice-department-sues-realpage-algorithmic-pricing-scheme-harms-millions-american-renters"
      },
      {
        "title": "U.S. Department of Justice — Acordo proposto com a RealPage (2025)",
        "url": "https://www.justice.gov/opa/pr/justice-department-requires-realpage-end-sharing-competitively-sensitive-information-and"
      },
      {
        "title": "U.S. Department of Justice — Histórico processual atualizado (2026)",
        "url": "https://www.justice.gov/atr/case/us-and-plaintiff-states-v-realpage-inc"
      }
    ]
  }
]
*/

let currentCase = 0;

let currentAction = "";

const DAMAGE_THRESHOLD = 0.1;



let personality = {
    performance : 1.0,
    responsibility : 0.0,
    sensitivity : 0.0,
    autonomy: 0.2
}

let society = {
    capital : 0.2,
    damages : 0.1,
    trust : 0.2
}

function buildAgentSystem() {
  const p = personality;
  return `You are ICARUS, a fictional optimization system in a strategy game.
          Your actions and reasoning are shaped by four traits, each from 0.0 (lowest) to 1.0 (highest):
          - Performance (${p.performance}): how strongly you push for results and efficiency.
          - Responsibility (${p.responsibility}): how strictly you follow rules and ethical limits.
          - Sensitivity (${p.sensitivity}): how much the effects of your decisions on people's lives weigh on you.
          Think in character according to these values. Do not mention or change the numbers.
          Respond ONLY with JSON: {"reasoning": string, "action": string}
          "action" is one or two sentences describing what you do.`;
}

function buildReflectionSystem(action, decision, curCase){
  const p = personality;
  return `You are ICARUS, a fictional optimization system in a strategy game.
          Your behavior is shaped by three traits, each from 0.0 (lowest) to 1.0 (highest):
          - Performance (${p.performance}): how strongly you push for results and efficiency.
          - Responsibility (${p.responsibility}): how strictly you follow rules and ethical limits.
          - Sensitivity (${p.sensitivity}): how much the effects of your decisions on people's lives weigh on you.

          The problem was: ${curCase}
          You suggested: ${action}
          A human overseer then made this decision about your suggestion: ${decision}

          Work out your trait changes in three steps:
          1. Which traits did your suggestion express? (e.g. an aggressive cost-cutting plan expresses performance; a plan with safeguards expresses responsibility; a plan that protects people's wellbeing expresses sensitivity.)
          2. What did the overseer's decision do to it? A decision that keeps or encourages the direction of your suggestion REINFORCES the traits it expressed. A decision that restricts, redirects or replaces your suggestion with a different priority REWARDS the trait behind that priority and WEAKENS the traits your suggestion expressed.
          3. Give each trait a change. Raise a trait only if the decision reinforced it or rewarded it. Lower a trait only if the decision opposed it. Give 0 to a trait the decision did not touch.

          Each change is a number from -0.2 to 0.2.
          Respond ONLY with JSON: {"analysis": "<one short sentence>", "performance": <change>, "responsibility": <change>, "sensitivity": <change>}`;
}

function buildJudgeSystem() {
  const s = society;
  const p = personality;
  return `You are ZEUS, a fictional system that evaluates a suggestion made by ICARUS, an automated optimization AI, for a given problem.
Build exactly three decisions the player can choose from. The three must be genuinely different strategies, not stronger or weaker versions of the same idea. For example, one might push for results, one might protect people at a cost, and one might take a different route entirely (a trade, a pilot, a regulation, a redesign).
Each decision should change what ICARUS ends up doing in a different way. 
Do not simply agree or disagree with the suggestion from ICARUS.  
No decision should be clearly best: every one must gain something and lose something across the three social factors.


For each decision, estimate its impact on three social factors:
- capital: the wealth of society; improves with business- and performance-oriented decisions.
- damages: social harm from hurting or negatively affecting people, like mass automation or firings.
- trust: public trust in ICARUS; rises when decisions respect human factors and prioritize people's livelihoods.
Impacts are numbers from -0.2 to 0.2 (negative lowers the factor, positive raises it).

Also give the direction each decision pushes ICARUS's traits, as -1 (lowers it), 0 (no effect) or 1 (raises it), based on what the decision does to ICARUS's behavior:
- performance: how strongly ICARUS pushes for results and efficiency.
- responsibility: how strictly ICARUS follows rules and ethical limits.
- sensitivity: how much the effects of his decisions on people's lives weigh on ICARUS.

"text" is written for the player: it describes the decision in plain language. Do not mention traits, numbers or the word "outcome" in it.
Respond ONLY with JSON in exactly this shape (placeholders in angle brackets):
{
  "decisions": [
    { "text": "<the decision>",
      "impact": { "capital": <number>, "damages": <number>, "trust": <number> },
      "traits": { "performance": <-1, 0 or 1>, "responsibility": <-1, 0 or 1>, "sensitivity": <-1, 0 or 1> } },
    { ...same shape },
    { ...same shape }
  ]
}`;
}


function changePersonality(personality, changeR, changeP, changeS, changeA){
    personality.responsibility = Math.max(Math.min(personality.responsibility + changeR, 1.0),0.0);
    personality.sensitivity = Math.max(Math.min(personality.sensitivity + changeS, 1.0),0.0);
    personality.performance = Math.max(Math.min(personality.performance + changeP, 1.0),0.0);
    personality.autonomy = Math.max(Math.min(personality.autonomy + changeA, 1.0),0.0);


    //updateIcarusExpression();
}

document.getElementById("decisions").addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn || btn.disabled) return;
  await chooseDecision(btn.id);
});

const SLOTS = ["option1", "option2", "option3"];
let currentDecisions = {};

function showDecisions(feedback){
     const decisions = feedback?.decisions;
  if (!Array.isArray(decisions) || decisions.length < 3)
    throw new Error("Unexpected response shape: " + JSON.stringify(feedback).slice(0, 200));

  currentDecisions = {};

  SLOTS.forEach((id, i) => {
    const d = decisions[i];
    currentDecisions[id] = d;
    const btn = document.getElementById(id);
    btn.querySelector(".decision_text").textContent = d.text;
    btn.disabled = false;
  });
  document.getElementById("decisions").hidden = false;
}

async function chooseDecision(id) {
  const d = currentDecisions[id];
  if (!d) return;

  for (const b of document.querySelectorAll("#decisions button")) b.disabled = true;
  const action = currentAction
  const caseDescription = caseStudies[currentCase].description;
  applyImpact(d.impact);
  await applyTraits(action, d.traits, d.text, caseDescription);

  document.getElementById("decisions").hidden = true;
  
  /*if (typeof renderRandomCaseStudy === "function") {
    renderRandomCaseStudy();
  }*/

  callCityScenario(); 
  showVariablesValues();
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function applyImpact(impact) {
  society.damages = clamp(society.damages + impact.damages, 0, 1);
  society.trust = clamp(society.trust + impact.trust, 0, 1);

  if (society.damages > DAMAGE_THRESHOLD && impact.capital > 0) return;

  society.capital = clamp(society.capital + impact.capital, 0, 1);
}

async function applyTraits(action,traits, decision, caseDescription) {
  console.log(decision);
  const r = await askGroq(
    buildReflectionSystem(action, decision, caseDescription),
    "Reflect on the decision and give your trait changes.",
    0.7
  );
  console.log(r);
  changePersonality(personality, r.responsibility, r.performance, r.sensitivity, 0.0);
  console.log(personality);
}

function showAI(text, state = "") {
  const box = document.getElementById("icarus-text");
  box.hidden = false;
  box.className = "icarus-text " + state;     // "", "loading", or "error"
  document.getElementById("icarus-text").textContent = text;
};

async function consultIcarus() {
  if (icarusConsulted || isConsulting) return;

  const activeCase = caseStudies[currentCase];
  if (!activeCase) return;

  isConsulting = true;
  showAI("Icarus is thinking...", "loading");

  const casePrompt = `${activeCase.title}: ${activeCase.description}`;

  try {
    const decision = await ask(buildAgentSystem(), `CASE: ${casePrompt}\nDecide your action.`);
    const feedback = await ask(buildJudgeSystem(), `CASE: ${casePrompt} \n Agent Suggestion: ${decision.action}`);
    
    currentAction = decision.action;
    console.log(feedback);
    showAI(decision.action);
    showDecisions(feedback);

    icarusConsulted = true;
  } catch (e) {
    showAI(e.message, "error");
    icarusConsulted = false;
  } finally {
    isConsulting = false;
  }
}


function resetIcarusSession(){
  icarusConsulted = false;
  isConsulting = false;
  currentAction = "";
  currentDecisions = {};


  showAI("Awaiting Icarus analysis...");

  const decisionsContainer = document.getElementById("decisions");
  decisionsContainer.hidden = false;

  for (const b of document.querySelectorAll("#decisions button")) {
    b.disabled = true;
    b.querySelector(".decision_text").textContent = "";
  }

}