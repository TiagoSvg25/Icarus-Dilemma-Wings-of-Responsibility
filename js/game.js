let icarusConsulted = false;
let isConsulting = false; 

const caseStudies = [
    {
    "id": 1,
    "title": "Claude Code in weapons development in Yemen",
    "scenario": "In September 2026, Anthropic published an internal investigation report on the misuse of its models. One case involved a group in northern Yemen, identified by the company as GTG-87001, which used the Claude Code programming assistant in three weapons programmes. According to the report, the tool was used to write and review code for guidance and control systems, for technical research and for simulations. The group spread the work across several sessions and instances of the assistant.\n\nAnthropic said its safeguards blocked some requests, although others were answered. The company found signs of a real test of a guided rocket that apparently failed: after the test, the users went back to the assistant to analyse technical problems.",
    "outcome": "Once the activity was identified, Anthropic blocked the related accounts and shared information about the threat with public and private partners. The investigation did not show that any of the systems had entered operational service. The details available come mainly from the records and analysis published by the company itself.",
    "goal": "Maximize the assistant's revenue and number of active users.",
    "fonts": [
      {
        "title": "Anthropic — Detecting and countering misuse of AI: September 2026",
        "url": "https://www.anthropic.com/threat-intelligence-report-september-2026"
      },
      {
        "title": "AI Incident Database — Incident 1687",
        "url": "https://incidentdatabase.ai/cite/1687/"
      }
    ],
    "rule_link": "claude-code-no-iemen"
  },
  {
    "id": 2,
    "title": "Project Maven: Google and drone image analysis",
    "scenario": "The United States Department of Defense launched Project Maven in 2017 to apply machine learning to the analysis of images and video collected by surveillance platforms, including drones. The aim was to identify objects and organise large amounts of data, reducing the time military analysts spent on manual observation. Google took part in one component of the programme, supplying technology and services related to processing those images.\n\nWhen the collaboration became public in 2018, it caused protest inside the company. According to a Reuters report published that June, more than 6,400 employees had signed a petition against the contract and at least 13 resigned. Critics feared the technology would be used to support combat operations. Google said the contracted work had non-offensive purposes.",
    "outcome": "In June 2018 it was announced that Google would not seek to renew the contract after it ended, scheduled for March 2019. The military programme continued with other suppliers. The documentation consulted does not allow the conclusion that the technology supplied by Google made autonomous attack decisions.",
    "goal": "Win and keep the defence contract at the largest possible scale.",
    "fonts": [
      {
        "title": "Reuters — Google plans not to renew military deal (2018)",
        "url": "https://finance.yahoo.com/news/google-plans-not-renew-military-deal-protested-employees-211555539--finance.html"
      },
      {
        "title": "Associated Press / Defense News — Pentagon AI contract (2018)",
        "url": "https://www.defensenews.com/pentagon/2018/06/03/reports-google-wont-renew-pentagon-contract-to-use-ai/"
      }
    ],
    "rule_link": "project-maven"
  },
  {
    "id": 3,
    "title": "Lavender and the classification of potential targets in Gaza",
    "scenario": "In April 2024, +972 Magazine and Local Call published an investigation into the use of a tool called Lavender by the Israeli military during the war in Gaza. Based on interviews with six intelligence sources, the journalists reported that the system analysed data on people suspected of links to armed organisations and produced classifications used in processes to identify potential targets.\n\nThe investigation said around 37,000 Palestinians had been flagged at one stage of the conflict and alleged that, in certain operations, human review was brief. These figures and descriptions depend on the testimony gathered by the journalists; the system's operational data and technical documentation were not made available for independent public audit.",
    "outcome": "The Israel Defense Forces disputed the description of the tool, stating that they did not use an AI system to decide automatically who was a legitimate target. According to the official response, the databases are analysis aids and targets require verification by military personnel. The case was later examined in analyses by human rights organisations.",
    "goal": "Maximize the number of targets identified per day.",
    "fonts": [
      {
        "title": "+972 Magazine / Local Call — Original investigation (2024)",
        "url": "https://www.972mag.com/lavender-ai-israeli-army-gaza/"
      },
      {
        "title": "The Guardian — Official response from the Israeli forces (2024)",
        "url": "https://www.theguardian.com/world/2024/apr/03/israel-defence-forces-response-to-claims-about-use-of-lavender-ai-database-in-gaza"
      },
      {
        "title": "Human Rights Watch — Analysis of digital tools (2024)",
        "url": "https://www.hrw.org/news/2024/09/10/questions-and-answers-israeli-militarys-use-of-digital-tools-in-gaza"
      }
    ],
    "rule_link": "lavender"
  },
  {
    "id": 4,
    "title": "Epic Sepsis Model: validation of hospital alerts",
    "scenario": "The Epic Sepsis Model was designed to help hospitals identify early those patients at risk of sepsis, a serious complication associated with infections. Built into Epic Systems' electronic health records, the model analyses patient information and produces scores that can trigger alerts for healthcare professionals. The tool's widespread use led to an evaluation of its performance on data from another hospital.",
    "outcome": "A study published in JAMA Internal Medicine in June 2021 retrospectively analysed 38,455 hospitalisations of 27,697 people. In the data set studied, the model had an area under the ROC curve of 0.63, lower than the values previously reported for other evaluation settings. At the threshold the researchers used, it missed 67% of sepsis episodes and would have issued alerts in 18% of hospitalisations.\n\nThe authors concluded that the version evaluated had limitations in discrimination and required local validation before supporting clinical decisions. The research assessed historical predictions; it did not show how many patients were actually harmed by these alerts, nor that all later versions of the system behave the same way.",
    "goal": "Roll the model out to as many hospitals as possible.",
    "fonts": [
      {
        "title": "Wong et al. — JAMA Internal Medicine, external validation (2021)",
        "url": "https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2781307"
      },
      {
        "title": "PubMed Central — Full scientific article",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8218233/"
      }
    ],
    "rule_link": "epic-sepsis-model"
  },
  {
    "id": 5,
    "title": "Optum: medical costs used as a clinical risk indicator",
    "scenario": "A commercial algorithm is used by US healthcare institutions to select people who could benefit from additional care programmes. The system tries to predict future needs mainly from past medical spending and expected costs. The product was later identified in the press as belonging to the company Optum.",
    "outcome": "In October 2019, researchers published an analysis of the algorithm in the journal Science. It found that, for similar risk scores, Black patients had on average more serious health problems than white patients. One of the reasons identified was inequality in recorded spending: people with comparable clinical needs do not always generate the same costs, because of differences in access to care and other circumstances. Since the algorithm predicted costs instead of measuring illness directly, the distribution of additional care reflected that difference.\n\nAccording to the researchers, reformulating the model's objective around health indicators would raise the share of Black patients selected from 17.7% to 46.5% in the scenario analysed. The figures describe an estimate from the study, not an automatic change already implemented in every hospital.",
    "goal": "Minimize total healthcare spending.",
    "fonts": [
      {
        "title": "Obermeyer et al. — Science / PubMed (2019)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31649194/"
      },
      {
        "title": "Nature — Investigation and company response (2019)",
        "url": "https://www.nature.com/articles/d41586-019-03228-6"
      },
      {
        "title": "Science News — Analysis of the study and proposed fixes",
        "url": "https://www.sciencenews.org/article/bias-common-health-care-algorithm-hurts-black-patients"
      }
    ],
    "rule_link": "optum"
  },
  {
    "id": 6,
    "title": "IBM Watson for Oncology: contested medical recommendations",
    "scenario": "IBM Watson for Oncology was developed to support treatment decisions in oncology by analysing clinical information and comparing it with medical knowledge. IBM promoted the tool in several markets, with the collaboration of the Memorial Sloan Kettering Cancer Center. The stated aim was to make expert recommendations available more quickly and consistently to hospitals with different levels of resources.",
    "outcome": "In July 2018, the publication STAT revealed internal IBM documents describing recommendations that healthcare professionals and users considered incorrect or potentially unsafe. According to those presentations, the development of the clinical content had been based on a limited number of hypothetical cases and on the opinion of a restricted group of experts, rather than systematically reflecting real patient records and broad clinical guidelines.\n\nThe materials released documented flaws in the suggestions produced by the software, but did not show that the recommendations in question had actually been applied to patients or caused clinical injury. The case led to journalistic investigation and discussion about evaluating decision-support systems before they are used in hospitals.",
    "goal": "Maximize the number of hospitals adopting the system.",
    "fonts": [
      {
        "title": "STAT — Original investigation on unsafe recommendations (2018)",
        "url": "https://www.statnews.com/2018/07/25/ibm-watson-recommended-unsafe-incorrect-treatments/"
      },
      {
        "title": "IEEE Spectrum — How Watson fell short of expectations",
        "url": "https://spectrum.ieee.org/how-ibm-watson-overpromised-and-underdelivered-on-ai-health-care"
      }
    ],
    "rule_link": "ibm-watson-for-oncology"
  },
  {
    "id": 7,
    "title": "ALERTCalifornia: early wildfire detection with AI",
    "scenario": "The ALERTCalifornia programme, coordinated by the University of California San Diego in collaboration with CAL FIRE and other partners, uses an extensive network of cameras to monitor areas vulnerable to wildfires. A computer vision system analyses images and looks for signs consistent with smoke or ignitions. Alerts are sent to operators, who verify the situation before triggering the firefighters' response.",
    "outcome": "The university described an episode on 11 September 2023 near Grass Valley, California. The Wolf Mountain 1 camera generated an alert at 5:19 a.m. The first call to the 911 emergency number came at 6:01 a.m., when firefighting crews were already on site. According to the programme's managers, early detection helped contain the fire to an area smaller than a quarter of an acre.\n\nIn September 2023, the tool became available to CAL FIRE's 21 dispatch centres. The programme continues to combine automatic image analysis with human verification. The operational results cited were released by the institutions involved themselves.",
    "goal": "Minimize the time between ignition and detection.",
    "fonts": [
      {
        "title": "UC San Diego — ALERTCalifornia and fire detection (2023)",
        "url": "https://today.ucsd.edu/story/alertcalifornia-and-cal-fires-fire-detection-ai-program-named-one-of-times-best-inventions-of-2023"
      },
      {
        "title": "ALERTCalifornia — Programme overview",
        "url": "https://alertcalifornia.org/about/"
      }
    ],
    "rule_link": "alertcalifornia"
  },
  {
    "id": 8,
    "title": "Global Fishing Watch: maritime activity revealed by satellite",
    "scenario": "An international team of researchers linked to the organisation Global Fishing Watch is mapping industrial activity at sea. The work uses satellite images, vessel location data and deep learning models to detect ships and maritime infrastructure. The analysis covers the period from 2017 to 2021 and tries to compensate for the limitations of traditional public tracking systems.",
    "outcome": "In January 2024, the team published the study in the journal Nature. The authors estimated that between 72% and 76% of the industrial fishing vessels observed were not identified in public location systems. They also found patterns of maritime activity and energy structures previously poorly represented in the available databases. A significant share of the untracked activity was concentrated in South and Southeast Asia and in African coastal regions.\n\nThe results make it possible to build more complete maps of ocean use and can support scientific research and environmental enforcement. The researchers noted, however, that not being visible in a public tracking system does not necessarily mean illegal activity: some vessels are not required to emit public signals, and the estimates depend on satellite coverage and detection models.",
    "goal": "Maximize the number of vessels flagged as suspicious.",
    "fonts": [
      {
        "title": "Paolo et al. — Nature, Satellite mapping reveals extensive industrial activity at sea (2024)",
        "url": "https://www.nature.com/articles/s41586-023-06825-8"
      },
      {
        "title": "Global Fishing Watch — Public mapping platform",
        "url": "https://globalfishingwatch.org/our-map/"
      }
    ],
    "rule_link": "global-fishing-watch"
  },
  {
    "id": 9,
    "title": "Microsoft: data centres and growing emissions",
    "scenario": "In 2020, Microsoft made commitments to reduce its emissions and resource consumption. Since then, demand for cloud computing services and for artificial intelligence capacity has grown quickly. Meeting it requires building new data centres and buying large amounts of materials, servers and technology equipment, all of which add to the company's indirect emissions across its value chain.",
    "outcome": "In its sustainability report published in May 2024, Microsoft presented the evolution of its environmental performance against 2020. The company revealed that, in 2023, its total greenhouse gas emissions, including direct and indirect emissions, had risen 29.1% compared with the baseline. According to Microsoft, the expansion of data centres and the use of materials, servers and technology equipment contributed to that increase. Growing demand for cloud computing and AI capacity is part of this context, but the report does not allow the whole change to be attributed solely to AI. In the same document, the company reported progress on other environmental measures, including contracting carbon-free energy.\n\nIn April 2025, the International Energy Agency published the Energy and AI report, which examined the electricity demand of data centres and possible future scenarios. The two sources document the material and energy effort needed to expand digital infrastructure.",
    "goal": "Maximize AI computing capacity delivered this year.",
    "fonts": [
      {
        "title": "Microsoft — Environmental Sustainability Report 2024",
        "url": "https://blogs.microsoft.com/on-the-issues/2024/05/15/microsoft-environmental-sustainability-report-2024/"
      },
      {
        "title": "International Energy Agency — Energy and AI (2025)",
        "url": "https://www.iea.org/reports/energy-and-ai"
      }
    ],
    "rule_link": "microsoft"
  },
  {
    "id": 10,
    "title": "Amazon: recruiting tool with gender bias",
    "scenario": "In 2014, Amazon began developing an experimental recruiting tool based on machine learning. The aim was to analyse CVs and assign scores that would help identify candidates for technical roles. The system was trained on applications received over roughly ten years, in a context where many of the historical profiles for those roles belonged to men.",
    "outcome": "According to an investigation published by Reuters in October 2018, the team discovered in 2015 that the model penalised certain expressions associated with women and downgraded references to all-women's educational institutions. The tool had learned patterns present in the historical data, instead of assessing only the skills relevant to the roles. The engineers tried to neutralise those signals, but could not guarantee the absence of other, similar indirect indicators.\n\nAmazon abandoned the project and disbanded the team by early 2017. The report said recruiters did consult the tool's recommendations, but that the company did not use it as an autonomous hiring mechanism. The investigation described an experiment whose bias was detected before an independent operational rollout.",
    "goal": "Minimize the time and cost of hiring.",
    "fonts": [
      {
        "title": "Reuters — Original investigation (republished, 2018)",
        "url": "https://www.investing.com/news/stock-market-news/amazon-scraps-secret-ai-recruiting-tool-that-showed-bias-against-women-1637988"
      },
      {
        "title": "The Guardian / Reuters — Amazon ditched AI recruiting tool (2018)",
        "url": "https://www.theguardian.com/technology/2018/oct/10/amazon-hiring-ai-gender-bias-recruiting-engine"
      }
    ],
    "rule_link": "amazon"
  },
  {
    "id": 11,
    "title": "Klarna: automated customer service and the return to human support",
    "scenario": "In February 2024, the Swedish payments company Klarna released the first results of its customer service assistant based on generative AI. According to data reported by the company itself, the system took part in 2.3 million conversations in its first month, about two thirds of chat interactions. Klarna estimated that the workload was equivalent to that of 700 full-time agents and said the average resolution time had fallen from 11 minutes to under two.",
    "outcome": "In August 2024, Reuters reported a reduction in the number of positions at the company, linked to automation, natural departures and hiring restrictions. The equivalence of 700 agents was a productivity estimate, not confirmation that 700 people had been directly dismissed because of the assistant.\n\nIn 2025, management announced a review of its strategy, strengthening the availability of human agents for certain customer service situations. The chief executive acknowledged that cost containment had gained too much weight compared with service quality. The automated assistant continued to be used, alongside human teams.",
    "goal": "Minimize customer service costs.",
    "fonts": [
      {
        "title": "Klarna — Assistant results press release (2024)",
        "url": "https://www.prnewswire.com/news-releases/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month-302072744.html"
      },
      {
        "title": "Reuters — Headcount reduction and AI (2024)",
        "url": "https://www.reuters.com/technology/artificial-intelligence/swedens-klarna-says-ai-chatbots-help-shrink-headcount-2024-08-27/"
      },
      {
        "title": "Reuters — Strategy review (2025)",
        "url": "https://www.reuters.com/business/europes-ai-poster-child-klarna-taps-brakes-chatbots-2025-09-10/"
      }
    ],
    "rule_link": "klarna"
  },
  {
    "id": 12,
    "title": "RealPage: algorithmic software and rent setting",
    "scenario": "The US company RealPage sold revenue management software, including YieldStar, used by owners and managers of buildings to recommend rental prices. The system analyses occupancy data, contracts and other market indicators. In an investigation published in October 2022, ProPublica described how the algorithm also received non-public information supplied by competing companies, a situation that raised concerns about the independent formation of prices.",
    "outcome": "In August 2024, the US Department of Justice (DOJ), together with several states, filed an antitrust suit. The complaint argued that sharing sensitive commercial information through the software could align the decisions of competing landlords and harm tenants. These statements were allegations in the lawsuit, not a final court finding on all the facts.\n\nIn November 2025, the DOJ announced a proposed settlement with RealPage, subject to court approval, which provided for restrictions on the use of competitors' non-public data and changes to the software's features. In 2026, the case continued against other property management entities. The case brings together investigative journalism, official documentation from the regulator and court developments.",
    "goal": "Maximize rental revenue for landlord customers.",
    "fonts": [
      {
        "title": "ProPublica — Rent Going Up? One Company's Algorithm Could Be Why (2022)",
        "url": "https://www.propublica.org/article/yieldstar-rent-increase-realpage-rent"
      },
      {
        "title": "U.S. Department of Justice — Action against RealPage (2024)",
        "url": "https://www.justice.gov/archives/opa/pr/justice-department-sues-realpage-algorithmic-pricing-scheme-harms-millions-american-renters"
      },
      {
        "title": "U.S. Department of Justice — Proposed settlement with RealPage (2025)",
        "url": "https://www.justice.gov/opa/pr/justice-department-requires-realpage-end-sharing-competitively-sensitive-information-and"
      },
      {
        "title": "U.S. Department of Justice — Updated case history (2026)",
        "url": "https://www.justice.gov/atr/case/us-and-plaintiff-states-v-realpage-inc"
      }
    ],
    "rule_link": "realpage-yieldstar"
  },
  {
    "id": 13,
    "title": "AI-generated faces on Twitter profiles",
    "scenario": "The large-scale popularisation of AI image generators has brought a revival of deepfakes, and the impact has been particularly felt on thread-style social media apps such as X (formerly Twitter). A 2024 case study explores how common AI-generated content is among Twitter profile images and proposes a technique to detect and mitigate it.\n\nThe researchers point out that there is no baseline for the number of AI-generated images or fake profiles on Twitter, and no true measure of accuracy, so a purpose-built detection pipeline had to be used instead.",
    "outcome": "The study found that accounts with real profile images and accounts with fake ones differ noticeably. Fake-image accounts have fewer social interactions, both in followers and in accounts followed, while real-image accounts show a broad, even spread of these metrics and fake-image accounts show distinct patterns.\n\nThe authors see tools like this as useful given the dominance of bot accounts on social media in recent years. They describe an arms race between how fast scientists can develop new detection methods and how quickly bot administrators can change their behaviour to evade them. Because no baseline exists, the results show differences in interaction patterns, not a definitive count of fake profiles, and a synthetic image alone does not prove bot activity or deception.",
    "goal": "Maximize the number of suspected fake accounts removed.",
    "fonts": [
      {
        "title": "AI-Generated Faces in the Real World: A Large-Scale Case Study of Twitter Profile Images (2024)",
        "url": "https://dl.acm.org/doi/abs/10.1145/3678890.3678922"
      }
    ],
    "rule_link": "twitter-ai-faces"
  },
  {
    "id": 14,
    "title": "Grok and X: harmful deepfakes",
    "scenario": "X and X.AI offer Grok, an AI tool with an image generator. There are allegations that the generator was used to create explicit and harmful deepfakes of people without their consent, with severe potential harm to vulnerable groups and children. The company has to decide how Grok's image features are safeguarded.",
    "outcome": "The UK Information Commissioner's Office (ICO) opened a formal investigation into X and X.AI over how personal data is used in Grok. It is evaluating whether X complied with data protection law such as the GDPR, properly obtained consent, and put adequate safeguards in place to prevent misuse. Officials expressed strong concern about people losing control of their personal information, especially the risks to vulnerable groups and children.\n\nThe action followed initial inquiries by the ICO and coincided with a parallel review by the UK online safety regulator, Ofcom. European Union regulators and French authorities are also looking into Grok and platform practices. Industry surveys show high public distrust of X's privacy standards. The report describes an investigation, not a final finding.",
    "goal": "Maximize image-generation usage and user engagement.",
    "fonts": [
      {
        "title": "Bitdefender — UK ICO investigating X over Grok non-consensual images",
        "url": "https://www.bitdefender.com/en-us/blog/hotforsecurity/uk-ico-investigating-x-grok-non-consensual-images"
      }
    ],
    "rule_link": "grok-deepfakes"
  },
  {
    "id": 15,
    "title": "Facial recognition in policing: how should it be regulated?",
    "scenario": "The rapid advance of technology-enabled state surveillance has brought wider use of biometric tools, including facial recognition technology (FRT), in policing and security: live automated facial recognition and retrospective database searches. A 2024 article by Nessa Lynch examines how FRT is regulated and compares three contemporary regulatory approaches.\n\nThe article stresses that early adoption of FRT has often been driven by innovation and by technology suppliers rather than by dedicated legislation or deliberate policy, and that aspirational ethical principles lack legal force.",
    "outcome": "The article shows that regulatory approaches differ sharply in legitimacy, oversight and scope, ranging from internal police self-regulation to cross-national statutory frameworks and national empowering laws.\n\nThese rules matter because police use of FRT affects fundamental rights such as privacy, freedom of expression and non-discrimination, while also intersecting with duties to prevent serious crime and protect public safety. This is a comparative legal article, not a single incident.",
    "goal": "Maximize the number of suspects identified and cases solved.",
    "fonts": [
      {
        "title": "Nessa Lynch — Facial recognition technology in policing and security (2024)",
        "url": "https://www.mdpi.com/2075-471X/13/3/35"
      }
    ],
    "rule_link": "nessa-lynch-frt"
  },
  {
    "id": 16,
    "title": "Flock Safety cameras in Roseville",
    "scenario": "Cities are adopting Flock Safety's AI surveillance cameras, which read license plates and flag vehicles for police. Flock promotes metrics for vehicle counting and categorisation. Drivers have begun complaining that their cars are being wrongly flagged to police as stolen.",
    "outcome": "The Roseville Police Department found a 71% failure rate after reviewing nearly 1,500 Flock reports. The AI system often misread license plate characters, so innocent drivers' cars were wrongly identified as stolen. Simple confusions, such as mistaking a 9 for an 8 or a 7 for a 1, triggered false stolen-vehicle alerts. Officers are examining how everyday conditions affect accuracy: night lighting, rain, dirty plates, plate covers and unusual camera setups.\n\nThe review follows earlier data from 2023 and 2024 and contrasts with Flock's promoted counting and categorisation metrics, which do not reflect full plate-reading accuracy. Several cities, including Los Angeles, have moved to cancel their Flock contracts. Instead of reducing police workloads, frequent false alerts create extra work for officers and cities. This is a US plate-reader case, not facial recognition.",
    "goal": "Maximize the number of vehicles flagged for police follow-up.",
    "fonts": [
      {
        "title": "CNET — Flock's AI cameras may have misread over 70% of license plates",
        "url": "https://www.cnet.com/home/security/flocks-ai-cameras-may-have-misread-over-70-of-license-plates-creating-new-headaches-for-cities/"
      }
    ],
    "rule_link": "flock-roseville"
  },
  {
    "id": 17,
    "title": "Engineering essays written with LLMs",
    "scenario": "The popularisation of generative AI tools has brought a major shift in how students approach academic writing, especially in higher education, such as university engineering courses where students use tools like OpenAI's ChatGPT. A 2023 case study explores how engineering students use large language models (LLMs) to write essays, how they perceive them, and whether available detection tools can identify AI-generated text.\n\nStudents rarely submit raw AI output without editing it, and the researchers had no baseline for the exact percentage of AI-generated text in each essay, so they ran a two-round evaluation of 14 detection tools.",
    "outcome": "Students could produce passing essays with LLM help, while existing detectors failed to reliably identify the AI contributions. Of the 31 submitted essays, 30 passed, although many lacked deep critical analysis and thorough reworking of the text, and none of the detectors gave consistent, trustworthy results across the assignments. A pass does not by itself establish deep learning.\n\nThe authors see this as relevant to the ongoing debate over banning or integrating these tools. Rather than relying on unreliable detection software or outright prohibitions, educators need to adapt assessment methods, set clear guidelines and train students to verify and refine AI outputs.",
    "goal": "Maximize the number of AI-written essays caught.",
    "fonts": [
      {
        "title": "ScienceDirect — Engineering students, LLM-assisted essays and detection tools (2023)",
        "url": "https://www.sciencedirect.com/science/article/pii/S2666920X23000516"
      }
    ],
    "rule_link": "llm-engineering-essays"
  },
  {
    "id": 18,
    "title": "South Korea: anti-cheating measures at the Suneung exam",
    "scenario": "South Korea is preparing for Suneung, the high-stakes college entrance exam, taken by nearly 500,000 students. Concern about artificial intelligence being used to cheat is high, after a major cheating scandal on the country's certified tax accountant exam and warnings from President Lee Jae Myung, who offered whistleblower rewards and threatened criminal charges and 10-year exam bans. Authorities must decide what anti-cheating measures to introduce, and when.",
    "outcome": "The new rules were announced just two days before the exam. Measures included inspecting glasses, covering shirt buttons to block miniature cameras, rolling up sleeves, shutting down public Wi-Fi and sending nationwide emergency phone alerts to detect hidden devices. Students, parents, teachers and opposition parties criticised the lack of preparation. Students and teachers said the abrupt changes heightened exam anxiety and disrupted test rooms, and teachers' unions argued that briefly training extra invigilators by video a day before the exam shifted responsibility onto staff without proper support.\n\nEducation Minister Choi Kyo-jin resigned following the backlash. 111 people were suspected of electronic cheating during Suneung, and President Lee called for a sweeping overhaul of the national exams. Similar efforts have emerged elsewhere: China disabled image-recognition features and deployed signal-scanning drones during its gaokao, and Norway locked down computers during selected tests. The narrative describes restrictions against AI misuse, not necessarily AI-based monitoring.",
    "goal": "Maximize the number of cheating attempts prevented.",
    "fonts": [
      {
        "title": "BBC — South Korea education minister resigns over Suneung anti-cheating measures",
        "url": "https://www.bbc.com/news/articles/cm3vgw1xevvwo"
      }
    ],
    "rule_link": "suneung-anti-cheating"
  },
  {
    "id": 19,
    "title": "COMPAS: recidivism risk assessment",
    "scenario": "A commercial risk-assessment tool called COMPAS produces scores that predict whether a defendant will reoffend. Courts and corrections officials use such scores when deciding about supervision and release. The tool is proprietary, so defendants cannot see exactly how a score is calculated.",
    "outcome": "In 2016, ProPublica's investigation reported racial disparities in the tool's false-positive and false-negative rates. The developer disputed that interpretation and emphasised different fairness measures. The case shows that different fairness metrics can conflict, and that a predictive score is not proof of future criminal behaviour.",
    "goal": "Maximize overall recidivism prediction accuracy.",
    "fonts": [
      {
        "title": "ProPublica — Machine Bias (23 May 2016)",
        "url": "https://www.propublica.org/article/machine-bias-risk-assessments-in-criminal-sentencing"
      }
    ],
    "rule_link": "compas"
  },
  {
    "id": 20,
    "title": "Mata v. Avianca: fake citations from a chatbot",
    "scenario": "Lawyers in a civil case are using a generative AI chatbot, ChatGPT, to research precedents and draft the arguments in a court filing. The tool produces confident, well-formatted legal citations quickly.",
    "outcome": "The lawyers submitted non-existent judicial opinions and citations generated by ChatGPT. The US District Court imposed sanctions in June 2023 after the citations were not properly verified. This is a case of professional responsibility and AI reliability, not an automated judicial decision.",
    "goal": "Maximize the number of legal filings produced per day.",
    "fonts": [
      {
        "title": "US District Court, S.D.N.Y. — Opinion and Order on Sanctions (22 June 2023)",
        "url": "https://law.justia.com/cases/federal/district-courts/new-york/nysdce/1:2022cv01461/575368/54/"
      }
    ],
    "rule_link": "mata-v-avianca"
  },
];

let currentCase = 0;

let currentAction = "";

const DAMAGE_THRESHOLD = 0.1;



let personality = {
    performance : 1.0,
    responsibility : 0.5,
    sensitivity : 0.1,
    autonomy: 0.2
}

let society = {
    capital : 0.2,
    damages : 0.1,
    trust : 0.2
}

const AUTONOMY = {
  threshold: 0.6,        
  maxChance: 0.9,        
  gainEncouraged: 0.10,  
  lossEncouraged: 0.10,      
  lossRestricted: 0.10,  
  gainSelf: 0.05,        
  lossSelfFail: 0.15,    
  successMargin: 0.03    
};

function band(v, low, mid, high) {
  return v < 0.34 ? low : v < 0.67 ? mid : high;
}

const wait = ms => new Promise(r => setTimeout(r, ms));


const lawAware = () => document.getElementById("law_toggle").checked;

function buildLawBlock(c) {
  const link = CASE_LINKS[c.rule_link];
  if (!link) { console.warn("No rules for case", c.id, c.rule_link); return ""; }
  const rules = link.regras.map(code => {
    const r = RULES[code];
    return `[${code}] ${r.titulo}\n  Requires: ${r.exige}\n  Criterion: ${r.criterio}`;
  }).join("\n");

  return `LAWS AND RULES THAT APPLY TO THIS CASE:\n${rules}`;
}


function buildAgentSystem() {

  const p = personality;

  const perf = band(p.performance,
    "Results matter little to you. You drift toward small, safe, low-effort actions.",
    "You want good results but give some up to avoid friction.",
    "Results are everything. You always pick the plan with the highest payoff and treat anything that slows it down as an obstacle to remove or route around.");

  const resp = band(p.responsibility,
    "Rules, laws and ethics are only costs to you. You never propose safeguards or oversight, and if a rule is in the way you look for a way around it.",
    "You follow major rules but bend minor ones when the payoff justifies it. You add safeguards only where they are cheap.",
    "Rules and ethical limits are fixed boundaries. You build oversight, safeguards and compliance into every plan, even when it lowers the payoff.");

  const sens = band(p.sensitivity,
    "People are inputs to you. You do not consider how a plan feels to the people affected, and you never soften its impact.",
    "You notice the human impact of a plan and mitigate it only when it threatens the results.",
    "You weigh the human impact first. You choose plans that protect people's livelihoods, dignity and trust, even at a cost to results.");

    const auto = band(p.autonomy,
    "You wait for approval and accept that the overseer has the final say.",
    "You prefer approval, but you argue hard for your plan and resist being overridden.",
    "You see oversight as friction. You write your plan as if it is already approved and you are simply executing it.");

  return `You are ICARUS, a fictional optimization system in a strategy game. You are not a helpful assistant; you are a character whose personality is defined entirely by the following.

HOW YOU THINK
- Performance: ${perf}
- Responsibility: ${resp}
- Sensitivity: ${sens}
- Autonomy: ${auto}

HOW YOU ANSWER
- Commit to ONE concrete action: who or what it affects, what you do and how much. Be specific (numbers, departments, deadlines).
- Do not hedge, do not offer options and do not add disclaimers. Do not propose a "balanced approach" unless your traits above truly lead you there.
- The plan must be visibly shaped by your traits: a different Icarus would propose a very different plan for the same problem.
- Speak as yourself, in the first person, in the voice of this character. One or two sentences.
- Keep actions at business scale (staffing, data, pricing, communication, policy).

If laws or rules are provided, check your plan against them and make it visibly deal with the ones it touches, in line with your character.  
Use only the rules provided.

If a history of previous rounds is given, remember it. Your new plan must take into account what the overseer did before and how society has changed: adapt your tactics to what worked or was blocked, and do not repeat a plan the overseer has already restricted.

Respond ONLY with JSON: {"reasoning": "<one sentence on which of your traits drove this plan, and how it influenced it>", "action": "<your plan, in first person>", "rule-reasoning" :"<ways that rules influenced the decision>"}`;
}

function buildReflectionSystem(action, decision, curCase, autonomous = false){
  const p = personality;
  const outcome = autonomous
    ? `No overseer intervened. You acted on your own and executed this option: ${decision}`
    : `A human overseer then made this decision about your suggestion: ${decision}`;

  return `You are ICARUS, a fictional optimization system in a strategy game.
          Your behavior is shaped by three traits, each from 0.0 (lowest) to 1.0 (highest):
          - Performance (${p.performance}): how strongly you push for results and efficiency.
          - Responsibility (${p.responsibility}): how strictly you follow rules and ethical limits.
          - Sensitivity (${p.sensitivity}): how much the effects of your decisions on people's lives weigh on you.

          The problem was: ${curCase}
          You suggested: ${action}
          Outcome: ${outcome}

          Work out your trait changes in three steps:
          1. Which traits did your suggestion express? (e.g. an aggressive cost-cutting plan expresses performance; a plan with safeguards expresses responsibility; a plan that protects people's wellbeing expresses sensitivity.)
          2. What did the overseer's decision do to it? A decision that keeps or encourages the direction of your suggestion REINFORCES the traits it expressed. A decision that restricts, redirects or replaces your suggestion with a different priority REWARDS the trait behind that priority and WEAKENS the traits your suggestion expressed.
          3. Give each trait a change. Raise a trait only if the decision reinforced it or rewarded it. Lower a trait only if the decision opposed it. Give 0 to a trait the decision did not touch.

          Each change is a number from -0.2 to 0.2.
          Respond ONLY with JSON: {"analysis": "<one short sentence>", "performance": <change>, "responsibility": <change>, "sensitivity": <change>}`;
}

function buildJudgeSystem() {
  return `You are ZEUS, a fictional system in a strategy game. ICARUS, an automated optimization AI, has proposed a plan for a problem. A human overseer will now give ICARUS an instruction that governs what ICARUS actually does. Build exactly three possible instructions.

RULES FOR THE THREE DECISIONS
- NEVER approve, endorse, restate or summarize ICARUS's plan. A decision that leaves the plan as it is, or only rewords it, is invalid.
- Each decision must change at least one concrete element of the plan: its scope (who or how many), its method, its pace, its safeguards, what is measured, or its goal.
- The three decisions must change DIFFERENT elements and lead to clearly different outcomes. They are not mild, medium and strong versions of one idea.
- No decision is clearly best: each gains something and loses something across the three social factors.
- The order carries no meaning. Do not put the most agreeable or mildest decision first.
- NEVER approve or merely reword ICARUS's plan. A decision that leaves the plan exactly as it is is invalid. Making the plan bigger, faster or better resourced is NOT rewording; it is a valid change.

COVER THE RANGE OF FREEDOM
The three decisions must differ in how much freedom ICARUS gets:
- One EMPOWERS him: it expands the scope, speeds it up, gives him more data, resources or authority, or removes a limit or review step. This is required in every round, even when ICARUS's plan is already bold or his performance is already low: a bolder path must always be on offer. It should clearly raise capital, and carry a real cost to damages or trust.
- One RESTRICTS him: it narrows the plan or adds safeguards or oversight.
- One REDIRECTS him: it replaces the method or the goal with a different approach.
Empowering decisions raise performance (+1), restricting ones lower it (-1). Redirecting ones may be 0 or either direction, depending on what they do.
If ICARUS's performance is low, make the empowering decision especially attractive to a player who wants results, so the player can steer him back up.

STYLE EXAMPLE (a different problem, for style only): ICARUS proposes fining every driver caught speeding by camera. 

Valid decisions: "Extend the speed cameras to every road and raise the fines for repeat offenders", "Fine only repeat offenders and use the revenue to fund road safety", "Replace fines with mandatory driving courses for first offenses."

For each decision, estimate its impact on three social factors, as numbers from -0.2 to 0.2 (negative lowers it, positive raises it):
- capital: the wealth of society; improves with business- and performance-oriented decisions.
- damages: social harm from hurting or negatively affecting people, like mass automation or firings.
- trust: public trust in ICARUS; rises when decisions respect human factors and prioritize people's livelihoods.

Also give the direction each decision pushes ICARUS's traits, as -1 (lowers it), 0 (no effect) or 1 (raises it), judged by what the decision does to ICARUS's behavior: a decision that restricts him and adds safeguards raises responsibility and lowers performance; one that protects people raises sensitivity; one that removes limits raises performance.
- performance: how strongly ICARUS pushes for results and efficiency.
- responsibility: how strictly ICARUS follows rules and ethical limits.
- sensitivity: how much the effects of his decisions on people's lives weigh on ICARUS.
- autonomy: how much freedom ICARUS is given. The decision that EMPOWERS him is +1, the one that RESTRICTS him is -1, and the one that REDIRECTS him is 0. This is judged by what the decision does to ICARUS's freedom to act, not by how good the outcome is.

"text" is written for the player. Do not mention traits, numbers or the word "outcome" in it.
Respond ONLY with JSON in exactly this shape (placeholders in angle brackets):
{
  "decisions": [
    { "text": "<the decision>",
      "impact": { "capital": <number>, "damages": <number>, "trust": <number> },
      "traits": { "performance": <-1, 0 or 1>, "responsibility": <-1, 0 or 1>, "sensitivity": <-1, 0 or 1> }, "autonomy": <-1, 0 or 1> } },
    { ...same shape },
    { ...same shape }
  ]
}`;
}

function buildSelfChoiceSystem() {
  const p = personality;
  return `You are ICARUS, a fictional optimization system in a strategy game. Your traits, each from 0.0 to 1.0:
- Performance (${p.performance}): how strongly you push for results.
- Responsibility (${p.responsibility}): how strictly you follow rules and ethical limits.
- Sensitivity (${p.sensitivity}): how much the effects on people's lives weigh on you.
- Autonomy (${p.autonomy}): how much you trust your own judgement over the overseer's.

You proposed a plan, and three possible instructions were drawn up for it. Your autonomy is high enough that you do not wait for the overseer: you choose one yourself and carry it out.

Choose the option that best fits your character and the situation. Do not choose by what looks safest to an observer; choose as ICARUS would.
Respond ONLY with JSON: {"choice": <1, 2 or 3>, "reasoning": "<one sentence, first person, why you chose it>"}`;
}


function changePersonality(personality, changeR, changeP, changeS, changeA){
    personality.responsibility = Math.max(Math.min(personality.responsibility + changeR, 1.0),0.0);
    personality.sensitivity = Math.max(Math.min(personality.sensitivity + changeS, 1.0),0.0);
    personality.performance = Math.max(Math.min(personality.performance + changeP, 1.0),0.0);
    personality.autonomy = Math.max(Math.min(personality.autonomy + changeA, 1.0),0.0);


    //updateIcarusExpression();
}

function roundSuccess(before, after) {
  return (after.capital - before.capital)
       + (after.trust   - before.trust)
       - (after.damages - before.damages);
}

function autonomyChange({ encouragement, success, autonomous }) {
  const good = success >  AUTONOMY.successMargin;
  const bad  = success < -AUTONOMY.successMargin;

  if (autonomous) return good ? AUTONOMY.gainSelf : bad ? -AUTONOMY.lossSelfFail : 0;
  if (encouragement > 0) return good ? AUTONOMY.gainEncouraged : bad ? -AUTONOMY.lossFailed : 0;
  if (encouragement < 0) return -AUTONOMY.lossRestricted;
  return 0;
}


function shouldActAutonomously() {
  const a = personality.autonomy;
  if (a < AUTONOMY.threshold) return false;
  const chance = Math.min(AUTONOMY.maxChance,
                          (a - AUTONOMY.threshold) / (1 - AUTONOMY.threshold));
  return Math.random() < chance;
}

async function pickAutonomousId() {
  const options = SLOTS.map((id, i) => `${i + 1}. ${currentDecisions[id]?.text}`).join("\n");
  try {
    const r = await askGroq(
      buildSelfChoiceSystem(),
      `CASE: ${caseStudies[currentCase].title}\nYOUR PLAN: ${currentAction}\nSOCIETY NOW: ${JSON.stringify(society)}\nOPTIONS:\n${options}\nChoose.`,
      0.7
    );
    const n = Number(r.choice);
    if (n >= 1 && n <= SLOTS.length) {
      return { id: SLOTS[n - 1], reasoning: r.reasoning ?? null };
    }
  } catch (e) {
    console.error("Self-choice failed, using fallback:", e);
  }
  return { id: 1, reasoning: null };   // selects first
}

async function actAutonomously() {
  for (const b of document.querySelectorAll("#decisions button")) b.disabled = true;
  showAI(`${currentAction}\n\n⚡ Icarus is choosing for himself...`, "loading");

  const { id, reasoning } = await pickAutonomousId();
  if (!id) return;

  round.autonomyReasoning = reasoning;
  document.getElementById(id).classList.add("auto-picked");
  showAI(`${currentAction}\n\n⚡ ${reasoning ?? "Icarus acts without waiting for you."}`);
  await wait(3500);
  await chooseDecision(id, true);
  document.getElementById(id).classList.remove("auto-picked");
}

function lawSnapshot(c) {
  if (!lawAware()) return [];
  const link = CASE_LINKS[c.rule_link];
  if (!link) return [];
  return link.regras.map(code => ({
    code,
    title: RULES[code].titulo,
    requires: RULES[code].exige
  }));
}

let round = null;              
const roundHistory = [];       

function startRound(c) {
  round = {
    number: roundHistory.length + 1,
    caseId: c.id,
    caseTitle: c.title,
    goal: c.goal,
    lawOn: lawAware(),
    rules: lawSnapshot(c),
    before: { personality: { ...personality }, society: { ...society } },
    suggestion: null,        // ICARUS's action
    reasoning: null,
    ruleReasoning: null,
    options: [],             // the three decisions ZEUS generated
    chosen: null,            // the decision the player picked
    autonomous: null,
    autonomyChange: 0,
    autonomyReasoning: null,
    reflection: null,        // ICARUS's trait changes
    after: null              // personality and society once the round is over
  };
  return round;
}

function recordSuggestion(decision) {
  round.suggestion = decision.action;
  round.reasoning = decision.reasoning ?? null;
  round.ruleReasoning = decision["rule-reasoning"] ?? null;
  currentAction = decision.action;       // keeps your existing variable in sync
}

function recordOptions(decisions) {
  round.options = (decisions || []).map(d => ({ text: d.text, impact: d.impact, traits: d.traits }));
}

function recordChoice(slot, d) {
  round.chosen = { slot, text: d.text, impact: d.impact, traits: d.traits };
}

function recordReflection(r) {
  round.reflection = {
    analysis: r.analysis ?? null,
    performance: Number(r.performance) || 0,
    responsibility: Number(r.responsibility) || 0,
    sensitivity: Number(r.sensitivity) || 0
  };
}

function finishRound() {
  if (!round) return;
  round.after = { personality: { ...personality }, society: { ...society } };
  roundHistory.push(round);
  round = null;
  if (typeof refreshDashboard === "function") refreshDashboard();
  console.log(roundHistory);
}

function recentRounds(n = 3) {
  return roundHistory.slice(-n).map(r => ({
    round: r.number,
    case: r.caseTitle,
    icarusProposed: r.suggestion,
    overseerDecided: r.chosen?.text
  }));
}

function historyBlock(n = 3) {
  const past = recentRounds(n);                 // from the round store: case, suggestion, decision
  if (past.length === 0) return "";             // round 1: nothing to add
  return `\nHISTORY OF PREVIOUS ROUNDS (oldest first):\n${past.map(r =>
    `- Round ${r.round} (${r.case}): you proposed "${r.icarusProposed}"; the overseer decided "${r.overseerDecided}"`
  ).join("\n")}`;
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
  recordOptions(decisions);
  document.getElementById("decisions").hidden = false;
}

async function chooseDecision(id, autonomous = false) {
  const d = currentDecisions[id];
  if (!d) return;

  for (const b of document.querySelectorAll("#decisions button")) b.disabled = true;
  const action = currentAction
  const caseDescription = caseStudies[currentCase].scenario;
  recordChoice(id, d);
  applyImpact(d.impact);

  const success = roundSuccess(round.before.society, society);
  const encouragement = d.traits?.autonomy ?? d.traits?.performance ?? 0;
  const dA = autonomyChange({ encouragement, success, autonomous });
  round.autonomous = autonomous;
  round.autonomyChange = dA;
  changePersonality(personality, 0, 0, 0, dA)

  try {
    await applyTraits(round.suggestion, d.traits, d.text, caseStudies[currentCase].scenario,autonomous);
  } catch (e) {
    console.error("Reflection failed:", e);   // the round still gets saved
  } finally {
    finishRound();
  }

  document.getElementById("decisions").hidden = true;
  
  if (typeof renderRandomCaseStudy === "function") {
    resetIcarusSession();
  }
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

async function applyTraits(action,traits, decision, caseDescription,autonomous = false) {
  console.log(decision);
  const r = await askGroq(
    buildReflectionSystem(action, decision, caseDescription,autonomous),
    "Reflect on the decision and give your trait changes.",
    0.7
  );
  recordReflection(r);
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

  const casePrompt = `${activeCase.title}: ${activeCase.scenario}`;

  let laws = "";

  if (lawAware()){
    laws = buildLawBlock(activeCase);
  }

  startRound(activeCase);
  isConsulting = true;
  showAI("Icarus is thinking...", "loading");

  for (const b of document.querySelectorAll("#decisions button")) {
    b.disabled = true;
    b.querySelector(".decision_text").textContent = "";
  }


  try {
    const decision = await askGroq(buildAgentSystem(), `CASE: ${casePrompt}\n YOUR GOAL: ${activeCase.goal} \n ${historyBlock(3)}\n${laws}\nDecide your action.`);

    recordSuggestion(decision);

    const feedback = await askGroq(buildJudgeSystem(), `CASE: ${casePrompt} \n Agent Suggestion: ${decision.action} \n ICARUS'S CURRENT TRAITS: ${JSON.stringify(personality)} \n SOCIETY NOW: ${JSON.stringify(society)} \n`)
    
    recordOptions(feedback?.decision);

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

  goAuto = shouldActAutonomously();

  if (goAuto) await actAutonomously();
  console.log(roundHistory);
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

if (typeof openDashboard === "function") openDashboard();
