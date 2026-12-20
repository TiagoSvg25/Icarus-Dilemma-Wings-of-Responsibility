# Icarus Dilemma: Wings of Responsibility

A playable blog post about an **evolving optimization AI**. You are the human overseer of ICARUS, an AI that is given a goal such as "minimize hiring costs" or "maximize targets identified per day". Each round, ICARUS proposes a plan and you decide how much freedom to give it. Over up to ten rounds, your choices shape its personality, its autonomy and the city that stands for the society it affects, until ICARUS either finishes the experience or flies too close to the sun.

The scenarios are not invented. They are based on 20 real, documented cases of AI deployment (the Epic Sepsis Model, the Amazon recruiting tool, COMPAS, Klarna, Project Maven and others), each with its sources.

The project was developed for the *Artificial Intelligence and Society* course, and was inspired by the playable explanations of Vi Hart and Nicky Case (such as [Parable of the Polygons](https://ncase.me/polygons/)) and by Bret Victor's [Explorable Explanations](https://worrydream.com/ExplorableExplanations/).

## How it works

Each round follows the same loop:

1. **A case study appears.** You read a real scenario, its sources and ICARUS's goal for it.
2. **ICARUS proposes a plan.** An LLM plays ICARUS, and its plan is shaped by its current personality.
3. **ZEUS builds three options for you.** One *empowers* ICARUS (more scope, speed or authority), one *restricts* it (safeguards, oversight), and one *redirects* it (a different method or goal). None of them is clearly best.
4. **You choose.** The option has an impact on society, and ICARUS reflects on your decision and changes as a result.
5. **The city reacts.** The curtain closes and the stage updates: the skyline grows with results and decays with damages, the crowd grows with trust, and ICARUS moves up or down on his rod.

After each round the **dashboard** shows the case, ICARUS's plan, your decision, the society meters and how the personality changed.

### The personality

ICARUS has four traits, each from 0.0 to 1.0:

| Trait | What it means |
|---|---|
| **Performance** | How strongly it pushes for results and efficiency |
| **Responsibility** | How strictly it follows rules and ethical limits |
| **Sensitivity** | How much the effect on people's lives weighs on it |
| **Autonomy** | How much it trusts its own judgement over yours |

The traits are turned into behavior by the prompt. A high-performance, low-responsibility ICARUS will route around rules, while a high-sensitivity one will protect people even at a cost to results. Its face on stage changes with its personality (happy, neutral or angry).

### Society

Your decisions move three meters:

- **Results (capital):** the wealth society gains
- **Damages:** the harm done to people
- **Trust:** public trust in ICARUS

These drive the city. Once damages pass a threshold, progress stops and ruins appear.

### Autonomy

Once autonomy passes a threshold, ICARUS starts to skip you. In some rounds it chooses one of the three options itself, without waiting for your input, and explains why. The higher its autonomy, the more often this happens (up to 90% of rounds). A bad solo round costs more than a good one earns, so control can return to you quickly.

### The flight and the endings

ICARUS hangs from a rod on stage, and his altitude is the personality made visible. Performance and autonomy push him up towards the sun, while responsibility and sensitivity pull him down. The experience ends in one of three ways:

- **He flies too high.** The rod heats up and burns, and the city is destroyed.
- **He sinks too low.** The rod snaps and he falls.
- **You complete all ten rounds.**

### Laws and rules

A **law switch** lets you give ICARUS the relevant laws and regulations for each case (for example anti-discrimination or medical-device rules). With the switch on, ICARUS must visibly deal with them in its plan. Comparing rounds with and without it shows how much rules change an optimizer's behavior.

### The case library

Below the game, a searchable **case library** lists all 20 cases. You can filter by topic (military, health, environment, work and economy, social networks, public security, education, justice) and open each one to read what happened, the sources, the rules that apply and the exceptions and gaps in that area's regulation.

## Run it

You need a **Groq API key** and a local web server.

1. **Get a key.** Create one in the [Groq API Console](https://console.groq.com/keys) (you may need to create an account). Keys start with `gsk_`.
2. **Clone the repository:**
   ```bash
   git clone https://github.com/TiagoSvg25/Icarus-Dilemma-Wings-of-Responsibility.git
   ```
3. **Open the folder in VS Code** and install the **Live Server** extension. Any other local web server works too.
4. **Click "Go Live"** in the bottom-right corner. The page opens in your browser.
5. **Paste your API key** into the key field and click **Unlock Experience**. The lock on the stage opens.
6. **Click Start Experience.** The game runs in fullscreen.

> Open the page through a local server rather than by double-clicking `index.html`, otherwise assets and fullscreen may not load correctly.

The key is kept in the page's memory and is sent only to Groq's API. It is never stored or sent anywhere else.

## Project structure

| File | Purpose |
|---|---|
| `index.html` | The playable blog post: introduction, setup, stage, dashboard, case library |
| `js/game.js` | Personality and society state, the round loop, autonomy |
| `js/agentSystems.js` | Prompts for ICARUS, ZEUS, the reflection and ICARUS's own choices |
| `js/caseStudies.js` | The 20 case studies and their sources |
| `js/rules.js` | The laws and rules, the gaps in each area, and the links between cases and rules |
| `js/model.js` | API calls and JSON parsing |
| `js/stageControl.js` | Key lock, start button, curtains, fullscreen, round counter (10 rounds) |
| `js/caseStudyPanel.js` | Case study panel and ICARUS's expression |
| `js/cityBuilding.js` | The city: layers of buildings that grow or turn to ruins, and the crowd |
| `js/icarusFlight.js` | ICARUS's altitude, and the rod that burns or snaps |
| `js/roundResults.js` | The dashboard: meters, radar chart and trend charts |
| `js/library.js` | The searchable case library |
| `css/` | Styles for the page, stage, case panel, blog text and library |
| `assets/` | SVG and PNG artwork for the city, ICARUS and icons |

## Contributors

| Name | Role |
|---|---|
| Rui Andrade | Case Studies Investigation |
| Rafael Silva | Case Studies Investigation |
| Tiago Correia | Ethics and Regulation |
| Diogo Borges | Ethics and Regulation |
| Hjalmar Søvik | Ethics and Regulation |
| José Lobo | Experience Design and Narrative |
| Tiago Valente | Experience Design and Narrative |

## Notes

- ICARUS, ZEUS and the case outcomes are produced by an LLM, so no two games play out exactly the same way.
- The case studies summarize published sources, which are listed with each case. The game is an educational simulation, not a prediction of how real systems behave.
