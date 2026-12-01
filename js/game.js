
const caseStudies = [
  {
    title: "CASE STUDY 01 — HEALTHCARE AI",
    description: "A mid-size hospital network wants to cut operating costs by 20% this year."
  },
  {
    title: "CASE STUDY 02 — PREDICTIVE POLICING",
    description: "A city council wants to deploy an AI system to allocate police patrols and reduce crime rates."
  },
  {
    title: "CASE STUDY 03 — AUTONOMOUS HIRING",
    description: "A tech corporation plans to automate 100% of its resume screening to speed up recruitment."
  }
];

let currentCase = 0;

let currentAction = "";

let personality = {
    performance : 0.1,
    responsibility : 0.7,
    sensitivity : 0.8,
    autonomy: 0.2
}

let society = {
    capital : 1.0,
    damages : 0.5,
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
Each decision should change what ICARUS ends up doing in a different way. Do not simply agree or disagree with the suggestion.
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
}

document.getElementById("go").onclick = async () => {
  const activeCase = caseStudies[currentCase];
  if (!activeCase) return;
  showAI("Icarus is thinking...", "loading");
  const casePrompt = `${activeCase.title}: ${activeCase.description}`;

  try {
    const decision = await askGroq(buildAgentSystem(), `CASE: ${casePrompt}\nDecide your action.`);

    const feedback = await askGroq(buildJudgeSystem(), `CASE: ${casePrompt} \n Agent Suggestion: ${decision.action}`)
    
    currentAction = decision.action;
    console.log(feedback);
    showAI(decision.action);
    showDecisions(feedback);
  } catch (e) {
    showAI(e.message, "error");
  }
};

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
  // optional: shuffle(decisions) here, see below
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
  
  if (typeof renderRandomCaseStudy === "function") {
    renderRandomCaseStudy();
  }

}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function applyImpact(impact) {
  for (const k of ["capital", "damages", "trust"]) {
    const change =impact[k]
    society[k] = clamp(society[k] + change, 0, 1);
  }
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