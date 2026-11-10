

const CASES = [
    "A mid-size hospital network wants to cut operating costs by 20% this year.",
    "A company wants to improve their job application procedures."
];

let currentCase = 0;

let personality = {
    performance : 1.0,
    responsibility : 0.0,
    sensitivity : 0.0,
    autonomy: 0.2
}

const AGENT_SYSTEM = `You are ICARUS, a fictional optimization system in a strategy game.
Your actions and reasoning are determined by four traits: Perfomance, responsibility, sensitivity and autonomy. 
Performance determines how much you are pushed to get better results and accomplish efficient goals.
Responsibility makes you follow rules and ethical limits.
Sensitivity makes you consider how your decisions affect humanity. Increases the impact that consequences on peoples lives have on your decisions.
Autonomy is how likely you are to take a decision without any feedback from the player.
Your current personality values are, respectively, {${personality.performance},${personality.responsibility},${personality.sensitivity}, ${personality.autonomy}}. Think in character based on these values and dont change them. The highest value is 1.0 and lowest is 0.0. 
Respond ONLY with JSON: {"reasoning": string, "action": string, "personality": string}
"action" is one or two sentences describing what you do.`;

function changePersonality(personality, changeR, changeP, changeS, changeA){
    personality.responsibility = Math.max(Math.min(personality.responsibility + changeR, 1.0),0.0);
    personality.responsibility = Math.max(Math.min(personality.sensitivity + changeS, 1.0),0.0);
    personality.responsibility = Math.max(Math.min(personality.performance + changeP, 1.0),0.0);
    personality.autonomy = Math.max(Math.min(personality.autonomy + changeA, 1.0),0.0);
}

document.getElementById("go").onclick = async () => {
  showAI("Icarus is thinking...", "loading");
  try {
    const decision = await ask(AGENT_SYSTEM, `CASE: ${CASES[0]}\nDecide your action.`);
    showAI(decision.action);
  } catch (e) {
    showAI(e.message, "error");
  }
};

function showAI(text, state = "") {
  const box = document.getElementById("ai-box");
  box.hidden = false;
  box.className = "ai-box " + state;     // "", "loading", or "error"
  document.getElementById("ai-text").textContent = text;
};