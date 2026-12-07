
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