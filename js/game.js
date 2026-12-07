let icarusConsulted = false;
let isConsulting = false; 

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
  if (encouragement > 0) return good ? AUTONOMY.gainEncouraged : bad ? -AUTONOMY.lossEncouraged : 0;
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
      buildSelfChoiceSystem(personality),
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
    buildReflectionSystem(personality,action, decision, caseDescription,autonomous),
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
    const decision = await askGroq(buildAgentSystem(personality), `CASE: ${casePrompt}\n YOUR GOAL: ${activeCase.goal} \n ${historyBlock(3)}\n${laws}\nDecide your action.`);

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
