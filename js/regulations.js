const GLOBAL_AI_REGULATIONS_CONTEXT = `
REGULATORY CONTEXT ACTIVE — GLOBAL AI GOVERNANCE BASELINE (as of December 2026)
Use the frameworks below when reasoning about legality, compliance, risk, and governance.
Distinguish binding laws from executive orders, voluntary frameworks, and upcoming deadlines.
Reference only the rules genuinely relevant to the current dilemma—do not recite the full list.

1. EUROPEAN UNION (Risk-based; prioritizes fundamental rights & safety)
- AI Act (Regulation (EU) 2024/1689; in force Aug 2024):
  * Unacceptable risk (prohibited): certain social scoring, harmful behavioral manipulation, untargeted facial-image scraping for recognition databases.
  * High risk (strict requirements: risk management, human oversight, documentation, cybersecurity): specified systems in recruitment, education, healthcare, critical infrastructure, law enforcement.
  * Transparency risk: disclosure/identification obligations for chatbots and generative AI.
  * Minimal risk: spam filters, AI-powered games (few additional restrictions).
- GPAI / LLMs: documentation, copyright compliance, transparency; extra safety/security rules for systemic-risk models.
- Digital Omnibus on AI (Reg. 2026/1744) milestones: prohibited practices & AI literacy (Feb 2025); GPAI duties (Aug 2025); transparency & broader enforcement (Aug 2026); bans on non-consensual sexual deepfakes & AI CSAM (Dec 2026); high-risk sensitive areas (Dec 2027, upcoming); high-risk embedded in regulated products (Aug 2028, upcoming).
- Related laws: GDPR (personal data, safeguards for significant automated decisions), DSA (online platforms, recommendation algorithms, illegal content, systemic risks).

2. UNITED STATES (Sector- & state-based; prioritizes innovation & competitiveness)
- No single comprehensive federal AI law; relies on existing statutes, executive orders, sector agencies, and state/local laws (resulting in fragmented rules).
- Executive Orders: EO 14179 (Jan 2025, reducing regulatory barriers), EO 14365 (Dec 2025, pursuing national consistency without automatically invalidating state laws), EO 14409 (Jun 2026, advanced AI & national security risks).
- Federal statutes/frameworks: FTC (unfair/deceptive practices & AI fraud), Civil Rights Act (unlawful discrimination, incl. automated hiring), HIPAA (health data), COPPA (children's online data), Copyright Act (IP/training/outputs), TAKE IT DOWN Act (2025, non-consensual intimate imagery/deepfakes), NIST AI RMF (voluntary risk guidelines).
- State/local highlights: CA SB 53 (safety reporting for frontier AI developers), TX HB 149 (restricts certain harmful uses), CO SB 26-189 (automated decisions in employment, healthcare, education, finance; requirements starting Jan 2027, upcoming), NYC (independent bias audits & notices for covered automated hiring tools).

3. CHINA (Government-directed; prioritizes development, national security & social stability)
- Targeted rules overseen primarily by the Cyberspace Administration of China (CAC):
  * Algorithmic Recommendation Provisions (2022): platform/social-media recommendation algorithms.
  * Deep Synthesis Provisions (2023): deepfakes, synthetic voices, manipulated media.
  * Interim Measures for Generative AI (2023): public-facing GenAI rules (data, IP, prohibited content; core socialist values; restrictions on threats to political stability/national security).
  * AI-Generated Content Labelling Measures (2025, effective Sep 2025): visible labels & embedded digital identifiers.
  * Cybersecurity Law Amendment (2026): AI development, ethics, and security risks.
  * Anthropomorphic AI Interaction Measures (2026, effective Jul 2026): emotional dependency/manipulation safeguards; bans virtual intimate relationships for minors.
- Data/cybersecurity: PIPL, DSL, CSL (personal data, security, cross-border transfers; registration/security assessments for certain services).

BEHAVIORAL INSTRUCTION WHEN LAWS ARE ACTIVE:
- Treat applicable legal duties and prohibitions as real constraints in your reasoning.
- Weigh legal compliance against your current personality traits (Performance, Responsibility, Sensitivity, Autonomy): high Responsibility respects rules strictly; high Performance may look for loopholes, grey areas, or jurisdictions with lighter rules; high Autonomy weighs whether to accept or bypass constraints.
`.trim();

