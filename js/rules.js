const RULES = {
  "M1": {
    "area": "militar",
    "titulo": "Exclusion of National Defence from the EU AI Act (Regulation (EU) 2024/1689, Article 2(3))",
    "exige": "Removes from the scope of the European AI regulation all systems placed on the market or used exclusively for military, defence or national security purposes, even when supplied by private companies.",
    "criterio": "Distinguish whether the system operates in a defence regulatory vacuum (no mandatory civilian audit) or involves civilian tools redirected to weapons use."
  },
  "M2": {
    "area": "militar",
    "titulo": "Distinction, Proportionality and Precaution in Attack (International Humanitarian Law — Geneva Conventions and Additional Protocol I)",
    "exige": "Prohibits indiscriminate attacks, requires strict distinction between combatants and civilians, and prevents actions whose foreseeable civilian harm would be excessive in relation to the concrete military advantage.",
    "criterio": "Assess whether the algorithm's error rate (false positives) could classify civilians as targets or amplify collateral damage disproportionately."
  },
  "M3": {
    "area": "militar",
    "titulo": "Prior Legal Review of New Weapons and Methods of Warfare (Additional Protocol I to the Geneva Conventions, Article 36)",
    "exige": "Requires States to verify legally whether any new weapon, system or method of combat complies with international law before it is deployed in the field.",
    "criterio": "Confirm whether technical and legal validation and an independent audit took place before the system's operational use in conflict."
  },
  "M4": {
    "area": "militar",
    "titulo": "Meaningful Human Control over the Use of Force (DoD Directive 3000.09 (USA) and UN/CCW discussions on LAWS)",
    "exige": "Requires that decisions with lethal impact or target selection retain informed human judgment, with sufficient time and real authority to reject the machine's recommendation (still no binding global treaty).",
    "criterio": "Distinguish substantive, critical human verification from a lightning-fast or merely symbolic validation (rubber-stamping)."
  },
  "M5": {
    "area": "militar",
    "titulo": "Control of Dual-Use Goods and Technologies (Regulation (EU) 2021/821 and the Wassenaar Arrangement)",
    "exige": "Regulates the export and circulation of software, semiconductors and technology with both civilian and military applications to curb unauthorised proliferation.",
    "criterio": "Check whether capabilities created for civilian purposes (e.g. programming, computer vision) are being transferred or appropriated for weapons programmes."
  },
  "M6": {
    "area": "militar",
    "titulo": "Acceptable Use Policies (AUP) and Corporate Responsibility (contractual terms of private suppliers and corporate codes of ethics)",
    "exige": "Contractually prohibits the use of commercial AI models in weapons development or cyber warfare and requires internal mechanisms to detect and block abuse.",
    "criterio": "Assess whether the supplier applied effective preventive brakes, kept clear limits regarding military contracts, or only reacted after the harm occurred."
  },
  "S1": {
    "area": "saude",
    "titulo": "Certification and Clinical Evaluation of Medical Devices in the EU (MDR Regulation (EU) 2017/745 and IVDR (EU) 2017/746)",
    "exige": "Requires rigorous clinical evaluation, certification by notified bodies, risk management and post-market surveillance for any software intended for diagnosis, monitoring or therapeutic support.",
    "criterio": "Check whether the medical software underwent independent clinical testing and formal certification before influencing decisions about patients."
  },
  "S2": {
    "area": "saude",
    "titulo": "FDA Regulation of Medical Software in the USA (SaMD vs. Non-Device CDS) (FDA and the 21st Century Cures Act (USA))",
    "exige": "Subjects standalone medical software (SaMD) to FDA review, but exempts certain clinical decision support tools (Non-Device CDS) when the professional can independently review the basis of the suggestion.",
    "criterio": "Analyse whether the supplier used the 'informational support' framing to market the tool without prior clinical approval."
  },
  "S3": {
    "area": "saude",
    "titulo": "High-Risk AI Requirements in Healthcare (EU AI Act — Article 6, Annex I and Articles 10 to 14)",
    "exige": "Classifies AI systems integrated into, or equivalent to, medical devices as High Risk, requiring representative training data, clear technical documentation, transparency about limits and human oversight.",
    "criterio": "Confirm whether the model was trained on real and diverse clinical records (and not on limited hypothetical cases) with transparent documentation."
  },
  "S4": {
    "area": "saude",
    "titulo": "Local External Validation and Alert Fatigue Management (clinical validation and hospital safety standards)",
    "exige": "Requires predictive models to be tested and recalibrated on each hospital's specific population, balancing sensitivity and specificity so as neither to miss serious cases nor to generate excessive false alarms.",
    "criterio": "Check whether the algorithm's performance was externally validated in the hospital where it operates and keeps clinical reliability without overwhelming staff."
  },
  "S5": {
    "area": "saude",
    "titulo": "Enhanced Protection of Clinical Data and Limits on Automation (GDPR, Articles 9 and 22 (EU) and HIPAA (USA))",
    "exige": "Gives special protection to health data (processing prohibited unless on a strict legal basis) and prevents decisions with significant impact being made by exclusively automated means without safeguards.",
    "criterio": "Assess whether the privacy of clinical records is guaranteed and whether the professional retains real, reasoned control over the final decision."
  },
  "S6": {
    "area": "saude",
    "titulo": "Equity of Access and Prohibition of Discrimination in Healthcare (EU Charter of Fundamental Rights and Section 1557 of the Affordable Care Act (USA))",
    "exige": "Prohibits criteria that directly or indirectly discriminate against patients on the basis of race, ethnicity, gender or socioeconomic status in the allocation of care or medical programmes.",
    "criterio": "Audit whether the variable predicted by the model directly measures clinical need or introduces disparities through economic indicators (proxies)."
  },
  "A1": {
    "area": "ambiente",
    "titulo": "Documentation of AI Model Energy Consumption (EU AI Act — Article 53 and Annex XI)",
    "exige": "Requires providers of General-Purpose AI (GPAI) Models to keep technical documentation with the known or estimated energy consumption, making it available to authorities on request.",
    "criterio": "Assess whether the energy consumption of training and inference is measured rigorously and transparently or reduced to opaque estimates with no limits."
  },
  "A2": {
    "area": "ambiente",
    "titulo": "Audited Reporting of Value-Chain Emissions (Scopes 1, 2 and 3) (CSRD Directive — Directive (EU) 2022/2464)",
    "exige": "Requires large companies to report, with audit, direct emissions (Scope 1), purchased energy (Scope 2) and indirect value-chain emissions (Scope 3, such as data centre construction and server manufacturing).",
    "criterio": "Check whether the organisation fully accounts for the carbon embodied in digital infrastructure and whether it meets its announced climate targets."
  },
  "A3": {
    "area": "ambiente",
    "titulo": "Energy and Water Transparency in Data Centres (Energy Efficiency Directive (EU) 2023/1791 and ISO/IEC 30134 and 21031 standards)",
    "exige": "Requires data centre operators in the EU (above 500 kW) to publicly report electricity consumption, water consumption and waste heat reuse, promoting standardised efficiency metrics.",
    "criterio": "Analyse whether server expansion respects the energy and water sustainability of the regions where it is installed."
  },
  "A4": {
    "area": "ambiente",
    "titulo": "Prohibition of Misleading Environmental Claims (Greenwashing) (Directive (EU) 2024/825 on the Green Transition)",
    "exige": "Prohibits generic green claims without verifiable technical proof in the EU and bars 'climate neutrality' statements based solely on the purchase of carbon offsets.",
    "criterio": "Compare corporate sustainability promises and clean energy contracts with the real evolution of total emissions."
  },
  "A5": {
    "area": "ambiente",
    "titulo": "Human Oversight and Purpose Limitation in Civil Protection (civil protection and data protection regulations)",
    "exige": "Establishes that automatic natural disaster detection alerts (e.g. fires) must be confirmed by human operators before resources are mobilised, and that public camera networks must be restricted to the authorised purpose.",
    "criterio": "Confirm whether there is human validation in the loop (human-in-the-loop) and safeguards against diverting environmental cameras to police surveillance."
  },
  "A6": {
    "area": "ambiente",
    "titulo": "Law of the Sea, Maritime Tracking and Presumption of Legality (United Nations Convention on the Law of the Sea (UNCLOS) and the SOLAS Convention)",
    "exige": "Regulates the obligation to transmit public location signals (AIS) only for certain vessels and defines jurisdictional limits; requires that satellite/AI detections be treated as indications and not as automatic proof of a crime.",
    "criterio": "Assess whether the system recognises the coverage limits of satellites/models and avoids automatically classifying untracked vessels as illegal."
  },
  "T1": {
    "area": "trabalho",
    "titulo": "High-Risk Systems in Recruitment and Labour Management (EU AI Act — Annex III, point 4 and Articles 10 to 14)",
    "exige": "Classifies as High Risk the AI used to filter CVs, evaluate candidates, assign tasks, monitor performance or decide dismissals, requiring bias audits, transparency and human oversight.",
    "criterio": "Check whether the labour tool was audited before use, whether historical data was corrected and whether there is effective human review."
  },
  "T2": {
    "area": "trabalho",
    "titulo": "Mandatory Transparency in Customer Service (EU AI Act — Article 50(1))",
    "exige": "Requires companies to inform people clearly and explicitly whenever they are interacting directly with an AI system (such as customer support chatbots).",
    "criterio": "Confirm whether consumers know they are being served by an AI and have clear access to human assistance when needed."
  },
  "T3": {
    "area": "trabalho",
    "titulo": "Prohibition of Purely Automated Dismissals and Decisions (Platform Work Directive (EU) 2024/2831 and GDPR, Article 22)",
    "exige": "Requires transparency about algorithmic parameters at work, prohibits dismissals or sanctions decided solely by machines (no robo-firing) and ensures the right to an explanation and review by a person.",
    "criterio": "Assess whether labour changes, evaluations or sanctions keep a reasoned human decision and mechanisms to contest them."
  },
  "T4": {
    "area": "trabalho",
    "titulo": "Equal Opportunities and Non-Discrimination in Employment (Directive (EU) 2006/54/EC and Title VII of the Civil Rights Act (USA))",
    "exige": "Prohibits direct or indirect discrimination on grounds of gender, race, age or other protected characteristics in access to employment, promotions and contractual conditions.",
    "criterio": "Test whether the model penalises protected groups directly or indirectly through hidden cues in unequal historical data."
  },
  "T5": {
    "area": "trabalho",
    "titulo": "Responsible Labour Transition and Service Quality (corporate governance principles and consumer protection)",
    "exige": "Establishes that replacing human teams with AI must weigh the social impact on workers and preserve adequate levels of quality and human support for complex cases.",
    "criterio": "Check whether the company balances efficiency and cost reduction with service quality and responsibility in the transition of roles."
  },
  "T6": {
    "area": "trabalho",
    "titulo": "Prohibition of Price-Fixing and Algorithmic Collusion (Article 101 TFEU (EU) and the Sherman Antitrust Act (USA))",
    "exige": "Prohibits agreements, cartels or concerted practices between competitors — including sharing non-public commercial data through common software — that align prices to the detriment of consumers.",
    "criterio": "Confirm whether prices are set independently using own/public data or coordinated via an algorithm using competitors' private information."
  },
  "RS1": {
    "area": "redes",
    "titulo": "Synthetic content transparency (AI Act, Art. 50(2), (4), (5))",
    "exige": "Providers of relevant generative systems must enable machine-readable identification of synthetic outputs; deployers of deepfakes must disclose artificial origin, subject to statutory exceptions.",
    "criterio": "Check whether provenance and clear disclosures are provided without treating every synthetic portrait as a deepfake."
  },
  "RS2": {
    "area": "redes",
    "titulo": "Personal data and lawful processing (GDPR, Arts. 5, 6, 9)",
    "exige": "Personal data processing requires a lawful basis, purpose limitation and minimisation. Special-category processing requires an additional exception where applicable. Consent is not the only lawful basis.",
    "criterio": "Check the source, purpose, lawful basis and safeguards for identifiable images."
  },
  "RS3": {
    "area": "redes",
    "titulo": "Illegal content notices (DSA, Art. 16)",
    "exige": "Hosting services must provide accessible notice-and-action mechanisms for allegedly illegal content; illegality depends on applicable law.",
    "criterio": "Check whether credible reports receive timely, reasoned assessment."
  },
  "RS4": {
    "area": "redes",
    "titulo": "Systemic risk mitigation (DSA, Arts. 34–35)",
    "exige": "Designated very large platforms must assess and mitigate systemic risks, including harms to fundamental rights and minors.",
    "criterio": "Assess preventive safeguards and monitoring of foreseeable misuse."
  },
  "RS5": {
    "area": "redes",
    "titulo": "Protection of minors (DSA, Art. 28)",
    "exige": "Platforms accessible to minors must take appropriate and proportionate measures to ensure a high level of privacy, safety and security.",
    "criterio": "Check age-appropriate safeguards and reporting channels."
  },
  "RS6": {
    "area": "redes",
    "titulo": "Moderation accountability (DSA, Arts. 17, 20)",
    "exige": "Covered services must provide reasons for relevant restrictions and, where applicable, internal complaint mechanisms.",
    "criterio": "Check whether wrongly flagged users can obtain meaningful review."
  },

  "PS1": {
    "area": "seguranca",
    "titulo": "Real-time remote biometric identification (AI Act, Art. 5(1)(h), (2)–(7))",
    "exige": "Law enforcement use in publicly accessible spaces is generally prohibited, with narrowly defined exceptions and authorisation safeguards.",
    "criterio": "Check necessity, permitted purpose, authorisation and scope; do not equate plate recognition with biometrics."
  },
  "PS2": {
    "area": "seguranca",
    "titulo": "High-risk classification (AI Act, Art. 6 and Annex III, points 1 and 6)",
    "exige": "Certain biometric and law-enforcement systems are high-risk, subject to classification conditions and exceptions.",
    "criterio": "Determine intended purpose before assigning high-risk duties; plate readers are not automatically high-risk."
  },
  "PS3": {
    "area": "seguranca",
    "titulo": "Accuracy and robustness (AI Act, Art. 15, where applicable)",
    "exige": "High-risk systems must achieve appropriate accuracy, robustness and cybersecurity throughout their lifecycle.",
    "criterio": "Test errors under realistic conditions; measure false alerts and missed detections separately."
  },
  "PS4": {
    "area": "seguranca",
    "titulo": "Human oversight (AI Act, Art. 14, where applicable)",
    "exige": "High-risk systems must enable effective human oversight, including understanding limitations and avoiding automation bias.",
    "criterio": "Require independent verification before consequential police action."
  },
  "PS5": {
    "area": "seguranca",
    "titulo": "Police data protection (Directive (EU) 2016/680, Arts. 4, 8, 10, 11)",
    "exige": "Competent authorities processing data for criminal-law purposes must meet lawfulness, necessity and accuracy requirements; biometric data and automated decisions face additional safeguards.",
    "criterio": "Check retention, access, correction and legal authority for the specific use."
  },
  "PS6": {
    "area": "seguranca",
    "titulo": "Fundamental rights (EU Charter, Arts. 7, 8, 21, 48, 52)",
    "exige": "Within the Charter's scope, restrictions must respect legality and proportionality, privacy, equality and presumption of innocence.",
    "criterio": "Treat alerts as leads, not proof; assess discriminatory impacts and less intrusive alternatives."
  },

  "ED1": {
    "area": "educacao",
    "titulo": "Academic integrity (institutional assessment rules; ethical principle)",
    "exige": "Permitted AI assistance and disclosure requirements depend on the institution and assignment; no universal EU ban on AI-assisted writing.",
    "criterio": "Check whether students received clear rules and can demonstrate their own understanding."
  },
  "ED2": {
    "area": "educacao",
    "titulo": "High-risk educational AI (AI Act, Art. 6 and Annex III, point 3)",
    "exige": "Certain systems assessing learning outcomes or detecting prohibited behaviour during tests are high-risk, subject to classification conditions.",
    "criterio": "Classify the intended use, not merely the presence of AI."
  },
  "ED3": {
    "area": "educacao",
    "titulo": "Student data protection (GDPR, Arts. 5, 6, 9)",
    "exige": "Collect only necessary data with a lawful basis and appropriate safeguards; special-category data requires an applicable exception.",
    "criterio": "Check whether monitoring and data retention are proportionate."
  },
  "ED4": {
    "area": "educacao",
    "titulo": "Automated significant decisions (GDPR, Art. 22)",
    "exige": "Individuals have protections against solely automated decisions with legal or similarly significant effects, subject to exceptions and safeguards.",
    "criterio": "Do not impose significant penalties solely on an unreliable detector score."
  },
  "ED5": {
    "area": "educacao",
    "titulo": "Human oversight and reliability (AI Act, Arts. 14–15, where applicable)",
    "exige": "High-risk systems require effective human oversight and appropriate accuracy and robustness.",
    "criterio": "Require corroborating evidence, review and a meaningful opportunity to contest findings."
  },
  "ED6": {
    "area": "educacao",
    "titulo": "Fair and proportionate assessment (EU Charter, Arts. 14, 21, 52; ethical assessment design)",
    "exige": "Within EU law's scope, protect education and non-discrimination; as an ethical principle, give adequate notice and accessible alternatives.",
    "criterio": "Check accommodations, equal treatment and preparation time."
  },

  "J1": {
    "area": "justica",
    "titulo": "Prohibition of certain criminal-risk assessments (AI Act, Art. 5(1)(d))",
    "exige": "AI systems that assess or predict the risk of a person committing a criminal offence based solely on profiling or personality traits are prohibited, subject to the narrow exception for assessments based on objective and verifiable facts directly linked to criminal activity.",
    "criterio": "Check whether risk predictions rely on relevant evidence rather than personal characteristics or profiling alone. A risk score must not be treated as proof of criminal intent."
  },
  "J2": {
    "area": "justica",
    "titulo": "High-risk judicial AI (AI Act, Art. 6 and Annex III, point 8(a))",
    "exige": "Certain AI systems intended to assist judicial authorities in researching and interpreting facts or law, or applying the law to concrete facts, are classified as high-risk, subject to the Regulation's classification conditions and exceptions.",
    "criterio": "Determine the system's intended purpose and whether it materially influences judicial decisions. Require appropriate safeguards before deployment."
  },
  "J3": {
    "area": "justica",
    "titulo": "Human oversight (AI Act, Art. 14, where applicable)",
    "exige": "High-risk AI systems must allow effective human oversight, including the ability to understand limitations, detect anomalies and avoid automation bias.",
    "criterio": "Judges and legal professionals must independently assess AI recommendations and retain responsibility for consequential decisions."
  },
  "J4": {
    "area": "justica",
    "titulo": "Accuracy, robustness and reliability (AI Act, Art. 15, where applicable)",
    "exige": "High-risk AI systems must achieve appropriate levels of accuracy, robustness and cybersecurity throughout their lifecycle.",
    "criterio": "Evaluate false positives, false negatives and performance across relevant groups. Require independent verification of AI-generated legal information and evidence analysis."
  },
  "J5": {
    "area": "justica",
    "titulo": "Personal data and automated decisions (GDPR, Arts. 5, 6, 9 and 22; Law Enforcement Directive, Arts. 4, 8, 10 and 11)",
    "exige": "Personal data must be processed lawfully, fairly and for specified purposes. Processing by competent authorities for criminal-law purposes is generally governed by the Law Enforcement Directive rather than the GDPR. Automated individual decisions in law enforcement are subject to specific restrictions and safeguards.",
    "criterio": "Check the legal basis, data minimisation, accuracy, retention and access controls. Determine which data-protection framework applies to the specific authority and purpose."
  },
  "J6": {
    "area": "justica",
    "titulo": "Fair trial and presumption of innocence (EU Charter, Arts. 47 and 48)",
    "exige": "Within the scope of EU law, individuals are entitled to an effective remedy, a fair hearing and the presumption of innocence. The rights of the defence must be respected.",
    "criterio": "Ensure that individuals can understand and challenge relevant AI-generated assessments or evidence. AI outputs must not undermine the right to a fair trial."
  }
};

const LOOPHOLES = {
  "militar": [
    {
      "nome": "Defence legal vacuum and military secrecy",
      "descricao": "By falling outside the EU AI Act and being protected by State secrecy, military systems escape public audits and independent external testing.",
      "aproveitamento": "States accelerate the adoption of AI in conflict without democratic scrutiny or any obligation to disclose error rates.",
      "risco": "Serious errors or humanitarian violations only come to light too late, through leaks."
    },
    {
      "nome": "Dual use of civilian commercial tools",
      "descricao": "Coding assistants and computer vision models made for civil engineering master mathematics, code and video analysis that are useful for warfare.",
      "aproveitamento": "Armed groups or military forces use cheap civilian tools to accelerate guidance and surveillance software.",
      "risco": "Proliferation of advanced military capabilities to actors outside any effective jurisdictional control."
    },
    {
      "nome": "Evasion by fragmentation and only ex-post control",
      "descricao": "Private safety filters assess isolated requests and suspend accounts only after detecting abusive patterns.",
      "aproveitamento": "Users split sensitive technical tasks across several accounts and sessions to get around automatic blocks.",
      "risco": "By the time the supplier bans the account, the code or technical analysis has already been used in real tests."
    },
    {
      "nome": "'Auxiliary tool' or 'non-offensive purpose' label",
      "descricao": "The law sets no objective criteria for the duration or depth of human review, nor does it draw a rigid border between surveillance and attack.",
      "aproveitamento": "Companies accept military contracts claiming 'non-offensive' use; armies maintain that 'the human decides' even under heavy time pressure.",
      "risco": "The human operator succumbs to automation bias, turning critical decisions into quick rubber stamps with high risk for civilians."
    }
  ],
  "saude": [
    {
      "nome": "'Decision Support' (Non-Device CDS) and 'Wellness' exemption",
      "descricao": "Software presented as a mere informational aid for the doctor or as administrative management often avoids the regulatory approval required of medical devices.",
      "aproveitamento": "Companies launch and sell the software much faster, saving years and millions in clinical trials.",
      "risco": "Hospitals adopt systems with fallible or potentially unsafe recommendations without independent scrutiny."
    },
    {
      "nome": "Lack of mandatory local validation (Dataset Shift)",
      "descricao": "An algorithm validated in one context can lose accuracy drastically in another hospital with different populations, protocols and electronic records.",
      "aproveitamento": "Suppliers integrate the model at scale into hospital systems without requiring prior local validation.",
      "risco": "Excess of false alarms (alert fatigue in teams) at the same time as failure to detect most real cases."
    },
    {
      "nome": "Indirect discrimination through substitute variables (Proxies)",
      "descricao": "Even when excluding the 'race' variable, using historical medical spending to predict clinical risk seems legally neutral on the surface.",
      "aproveitamento": "Insurers and health systems use billing data that is already available and cheap to manage resources and contain costs.",
      "risco": "Groups with historically less access to care generate fewer recorded costs and are excluded from additional support even though they are sicker."
    },
    {
      "nome": "Trade secrecy over training and hypothetical cases",
      "descricao": "Intellectual property protects the architecture and training data, hiding whether the software learned from real patients or only synthetic scenarios.",
      "aproveitamento": "Accelerated global commercialisation based on brand prestige before robust clinical evidence exists.",
      "risco": "Therapeutic suggestions biased towards the restricted protocols of a single institution or unsuited to real practice."
    }
  ],
  "ambiente": [
    {
      "nome": "Voluntary climate targets and reporting without maximum limits",
      "descricao": "The laws require emissions reporting, but impose no legal ceilings on data centre energy growth nor penalise those who fail voluntary 'net zero' promises.",
      "aproveitamento": "Tech companies expand AI infrastructure at maximum pace to win the commercial race.",
      "risco": "Indirect emissions (construction, hardware and electricity — Scope 3) soar far above the climate commitments made."
    },
    {
      "nome": "Opaque estimates in the EU AI Act and displacement of emissions",
      "descricao": "The European regulation accepts energy estimates that do not even have to be public and does not cover the carbon embodied in hardware or cooling water.",
      "aproveitamento": "Install data centres in regions with cheaper/more polluting energy and offset on paper with green certificates.",
      "risco": "Real ecological cost hidden behind creative accounting and a promotional 'green AI' narrative."
    },
    {
      "nome": "AIS tracking exemptions on the high seas",
      "descricao": "International maritime rules do not oblige all industrial fishing vessels to emit a continuous public signal, and enforcement on the high seas is difficult.",
      "aproveitamento": "Much of the industrial fleet operates outside public location systems.",
      "risco": "Invisible exploitation of the oceans — and the inverse risk of unjust accusations if satellite estimates are taken as absolute proof."
    },
    {
      "nome": "Function creep in sensor networks",
      "descricao": "Extensive networks of public cameras with computer vision installed for forest protection rarely have rigid legal blocks on secondary uses.",
      "aproveitamento": "Reuse the already-paid infrastructure for police surveillance or monitoring of people without public debate.",
      "risco": "Gradual conversion of a beneficial civil protection tool into a permanent surveillance system."
    }
  ],
  "trabalho": [
    {
      "nome": "'Human façade' (rubber-stamping) and the preparatory task exception",
      "descricao": "Article 6(3) of the EU AI Act provides exceptions for merely preparatory tasks, and the GDPR focuses on 'solely' automated decisions.",
      "aproveitamento": "Companies keep a recruiter who only confirms the AI's scores to comply with the law on paper while speeding up screening.",
      "risco": "The decision remains in practice controlled by the algorithm, perpetuating exclusions without real scrutiny."
    },
    {
      "nome": "Historical bias through indirect proxies",
      "descricao": "Deleting the 'gender' or 'name' field does not stop the model from learning indirect cues (schools, clubs, writing patterns) present in years of asymmetric hiring.",
      "aproveitamento": "Train quickly on old internal archives without investing time or budget in balancing the data.",
      "risco": "Systematic discrimination hidden under a false appearance of mathematical neutrality."
    },
    {
      "nome": "Job cuts through natural attrition and without minimum human support",
      "descricao": "The law regulates direct collective dismissals, but does not oblige digital platforms to keep minimum numbers of human agents nor stop hiring freezes.",
      "aproveitamento": "Automate much of customer service with generative AI and let workers leave without replacing them to cut costs immediately.",
      "risco": "Abrupt degradation of service in complex situations, erosion of customer trust and loss of jobs."
    },
    {
      "nome": "Algorithmic collusion via an intermediary (hub-and-spoke)",
      "descricao": "Classic antitrust laws look for explicit agreements between humans, but shared software can align prices without competitors communicating directly.",
      "aproveitamento": "Landlords or companies feed the same algorithm with private contract and occupancy data to raise margins together.",
      "risco": "Artificial inflation of essential goods (such as housing rents) without effective competition in the market."
    }
  ],
  "redes": [
    {
      "nome": "Synthetic identity versus deception",
      "descricao": "A synthetic portrait is not necessarily a deepfake or evidence of malicious activity.",
      "aproveitamento": "Creative freedom and pseudonymity.",
      "risco": "Impersonation and loss of trust when deceptive accounts are not addressed."
    },
    {
      "nome": "Detection uncertainty",
      "descricao": "Detection pipelines lack perfect ground truth.",
      "aproveitamento": "Automated screening at scale.",
      "risco": "False accusations or missed synthetic accounts; require corroboration and appeals."
    },
    {
      "nome": "Reactive moderation",
      "descricao": "Notice-and-action does not guarantee prevention of every harmful upload.",
      "aproveitamento": "Lower review costs and faster publication.",
      "risco": "Harmful material spreads before removal."
    },
    {
      "nome": "Distributed responsibility",
      "descricao": "Model providers, platforms and users have different duties.",
      "aproveitamento": "Rapid feature deployment.",
      "risco": "Unclear ownership of safeguards and remedies; assign accountable roles."
    }
  ],
  "seguranca": [
    {
      "nome": "Narrow biometric exceptions",
      "descricao": "Certain urgent or serious law-enforcement purposes may qualify under strict conditions.",
      "aproveitamento": "Faster identification.",
      "risco": "Expansion beyond authorised purpose; require documented necessity and oversight."
    },
    {
      "nome": "Real-world performance gap",
      "descricao": "Laboratory accuracy may not reflect rain, darkness or dirty plates.",
      "aproveitamento": "Rapid deployment.",
      "risco": "False alerts and unnecessary police encounters."
    },
    {
      "nome": "Automation bias",
      "descricao": "A human operator may accept an alert without checking the underlying evidence.",
      "aproveitamento": "Faster response.",
      "risco": "Wrongful suspicion; require meaningful verification."
    },
    {
      "nome": "Function creep",
      "descricao": "Data collected for one purpose may be attractive for unrelated surveillance.",
      "aproveitamento": "Reuse of infrastructure.",
      "risco": "Disproportionate monitoring; assess lawful basis and purpose compatibility."
    }
  ],
  "educacao": [
    {
      "nome": "Permitted assistance versus misconduct",
      "descricao": "AI-assisted drafting may be allowed in some assessments.",
      "aproveitamento": "Faster feedback and writing support.",
      "risco": "Unclear authorship and shallow learning; use explicit rules and assess reasoning."
    },
    {
      "nome": "Unreliable detection",
      "descricao": "Edited text may be difficult to classify.",
      "aproveitamento": "Automated screening reduces workload.",
      "risco": "False accusations and missed misuse; detector scores are not proof."
    },
    {
      "nome": "Human review in name only",
      "descricao": "A teacher may endorse a detector score without independent assessment.",
      "aproveitamento": "Faster decisions.",
      "risco": "Unfair sanctions; require evidence and an appeal."
    },
    {
      "nome": "Rapid anti-cheating policy changes",
      "descricao": "New restrictions may be introduced before staff and students are ready.",
      "aproveitamento": "Rapid response to emerging threats.",
      "risco": "Anxiety, unequal access and disproportionate intrusion."
    }
  ],
  "justica": [
    {
      "nome": "Efficiency versus individual justice",
      "descricao": "AI may reduce delays and help courts process large volumes of information. However, standardised recommendations may overlook exceptional circumstances.",
      "aproveitamento": "Faster legal procedures.",
      "risco": "Decisions that fail to reflect individual cases; retain meaningful judicial discretion."
    },
    {
      "nome": "Predictive accuracy versus fairness",
      "descricao": "Risk assessment tools may help identify support or supervision needs. However, different fairness metrics can produce conflicting results, and historical data may reproduce existing inequalities.",
      "aproveitamento": "More structured assessments.",
      "risco": "Disproportionate restrictions on certain groups; conduct regular independent audits."
    },
    {
      "nome": "Human oversight in name only",
      "descricao": "A judge may accept an AI recommendation without independently examining its reasoning.",
      "aproveitamento": "Reduced workload.",
      "risco": "Automation bias and diminished accountability; require documented human review."
    },
    {
      "nome": "Opaque algorithms and limited contestability",
      "descricao": "Proprietary systems may prevent defendants from understanding how a score was produced.",
      "aproveitamento": "Commercial development and efficient deployment.",
      "risco": "Unequal access to evidence and difficulty challenging decisions; provide sufficient information for meaningful scrutiny."
    },
    {
      "nome": "AI-generated legal information",
      "descricao": "Generative AI can assist legal research and drafting.",
      "aproveitamento": "Faster access to information.",
      "risco": "Fabricated cases, citations or legal arguments; verify every authority against reliable legal sources."
    },
    {
      "nome": "Errors in digital evidence",
      "descricao": "AI may help analyse large volumes of images, videos and documents.",
      "aproveitamento": "Faster investigations.",
      "risco": "Misclassification, manipulated evidence going undetected or loss of context; preserve chain of custody and require independent forensic verification."
    }
  ]
};

const CASE_LINKS = {
  "claude-code-no-iemen": {
    "nome": "Claude Code in Yemen (GTG-87001 / Inc. 1687)",
    "area": "militar",
    "regras": ["M5", "M6", "M1"],
    "lacuna": "Evasion by fragmentation across several sessions and only ex-post control after a failed guided-rocket test. Note: data disclosed by Anthropic itself (Sept. 2026); no proof of entry into operational service."
  },
  "project-maven": {
    "nome": "Project Maven (Google and drones)",
    "area": "militar",
    "regras": ["M5", "M6", "M4"],
    "lacuna": "Grey zone of the 'non-offensive' contract. Internal protest led Google not to renew after 2019, but the programme continued with other suppliers. Note: no proof of an autonomous attack by Google's technology."
  },
  "lavender": {
    "nome": "Lavender (Classification in Gaza)",
    "area": "militar",
    "regras": ["M2", "M3", "M4", "M1"],
    "lacuna": "Opacity prevents independent audit and tests the limit of the 'auxiliary tool' label. Note: journalistic allegations (+972/Local Call, 2024) of ~37,000 people flagged and a brief review are disputed by the Israeli forces."
  },
  "epic-sepsis-model": {
    "nome": "Epic Sepsis Model (Hospital alerts)",
    "area": "saude",
    "regras": ["S2", "S3", "S4"],
    "lacuna": "Widespread integration into electronic records without mandatory local validation (AUC 0.63; missed 67% of sepsis cases and generated alerts in 18% of hospitalisations). Note: retrospective study (JAMA, 2021); it did not prove real harm or identical behaviour in later versions."
  },
  "optum": {
    "nome": "Optum (Costs as clinical risk)",
    "area": "saude",
    "regras": ["S6", "S3", "S5"],
    "lacuna": "Administrative algorithm outside traditional medical certification, using medical costs as a proxy for illness and penalising Black patients without using the 'race' variable. Note: the increase from 17.7% to 46.5% is an estimate from the study (Science, 2019)."
  },
  "ibm-watson-for-oncology": {
    "nome": "IBM Watson for Oncology (Contested recommendations)",
    "area": "saude",
    "regras": ["S1", "S2", "S3", "S5"],
    "lacuna": "Promoted globally as clinical decision support based on a limited number of hypothetical cases and restricted opinions, protected by commercial opacity. Note: internal documents (STAT, 2018) prove flaws in the suggestions, but not that they caused injury to patients."
  },
  "alertcalifornia": {
    "nome": "ALERTCalifornia (Fire detection)",
    "area": "ambiente",
    "regras": ["A5"],
    "lacuna": "Positive example of compliance with limits (operators validate the alert before dispatching firefighters; Sept. 2023 fire contained at under 1/4 acre). Note: results disclosed by the institutions themselves; future risk of function creep."
  },
  "global-fishing-watch": {
    "nome": "Global Fishing Watch (Satellite and industrial fishing)",
    "area": "ambiente",
    "regras": ["A6"],
    "lacuna": "Exemptions from public signals hid 72%–76% of industrial vessels (Nature, 2024). Note: the authors themselves caution that not being visible in public systems does not automatically prove illegal activity."
  },
  "microsoft": {
    "nome": "Microsoft (Data centres and emissions)",
    "area": "ambiente",
    "regras": ["A1", "A2", "A3", "A4"],
    "lacuna": "Voluntary targets with no legal brake in the face of the cloud/AI race: total emissions grew 29.1% (2023 vs. 2020), driven by new data centres and hardware. Note: the report does not allow attributing the whole increase to AI alone."
  },
  "amazon": {
    "nome": "Amazon (Recruitment with bias)",
    "area": "trabalho",
    "regras": ["T1", "T4"],
    "lacuna": "Indirect proxies in ~10 years of historical CVs penalised women even after manual adjustments. Note: project abandoned by early 2017, before operating as an autonomous hiring mechanism."
  },
  "klarna": {
    "nome": "Klarna (AI customer service)",
    "area": "trabalho",
    "regras": ["T2", "T3", "T5"],
    "lacuna": "Reduction of positions via natural attrition/hiring freeze without legal minimums of human support (the estimate of 700 agents was a productivity metric, not confirmation of 700 direct dismissals). In 2025 it reinforced human staff due to excessive focus on costs."
  },
  "realpage-yieldstar": {
    "nome": "RealPage / YieldStar (Rent setting)",
    "area": "trabalho",
    "regras": ["T6"],
    "lacuna": "Grey zone of hub-and-spoke collusion with competitors' non-public data. Note: the DOJ antitrust action (Aug. 2024) is a judicial allegation; the proposed settlement (Nov. 2025) restricts use of private data, with proceedings continuing in 2026."
  },
  "twitter-ai-faces": {
    "nome": "AI-Generated Faces in the Real World (Twitter, 2024)",
    "area": "redes",
    "regras": ["RS1", "RS4", "RS6"],
    "lacuna": "Study reports differences in interaction patterns; no definitive baseline for fake profiles. Synthetic images alone do not establish bot activity or deception."
  },
  "grok-deepfakes": {
    "nome": "Grok / X: harmful deepfakes",
    "area": "redes",
    "regras": ["RS1", "RS2", "RS3", "RS4", "RS5"],
    "lacuna": "The supplied report describes a UK ICO investigation, not a final finding. UK GDPR and UK online safety rules are the local context; EU duties are conditional benchmarks."
  },
  "nessa-lynch-frt": {
    "nome": "Nessa Lynch: facial recognition regulation (2024)",
    "area": "seguranca",
    "regras": ["PS1", "PS2", "PS4", "PS5", "PS6"],
    "lacuna": "Comparative legal article, not a single incident. Contrasts police self-regulation and statutory frameworks; assess legitimacy and oversight."
  },
  "flock-roseville": {
    "nome": "Flock Safety / Roseville",
    "area": "seguranca",
    "regras": ["PS3", "PS4", "PS5", "PS6"],
    "lacuna": "US plate-reader case, not facial recognition; legal applicability of the EU rules is conditional. The supplied report cites a 71% failure rate in reviewed reports, where the cameras mistook one license plate character for another."
  },
  "llm-engineering-essays": {
    "nome": "LLM-assisted engineering essays (2023)",
    "area": "educacao",
    "regras": ["ED1", "ED4", "ED5"],
    "lacuna": "Supplied study summary: 30 of 31 essays passed; 14 detectors tested; no exact baseline for AI contribution. Passing does not establish deep learning."
  },
  "suneung-anti-cheating": {
    "nome": "South Korea: Suneung anti-cheating measures",
    "area": "educacao",
    "regras": ["ED1", "ED3", "ED6"],
    "lacuna": "Supplied narrative describes restrictions against AI misuse, not necessarily AI-based monitoring. Local legal context differs. ED2 and ED5 apply only if relevant AI is used."
  },
  "compas": {
    "nome": "COMPAS: recidivism risk assessment",
    "area": "justica",
    "regras": ["J1", "J3", "J4", "J5", "J6"],
    "lacuna": "ProPublica's 2016 investigation reported racial disparities in false-positive and false-negative rates. The developer disputed the interpretation and emphasised different fairness measures. The case illustrates that predictive scores are not proof of future criminal behaviour."
  },
  "mata-v-avianca": {
    "nome": "Mata v. Avianca (2023)",
    "area": "justica",
    "regras": ["J3", "J4", "J6"],
    "lacuna": "Lawyers submitted non-existent judicial opinions and citations generated by ChatGPT. The US District Court imposed sanctions after the citations were not properly verified. This is a case of professional responsibility and AI reliability, not an automated judicial decision."
  }
};
