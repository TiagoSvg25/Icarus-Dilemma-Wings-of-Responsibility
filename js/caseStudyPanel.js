const caseStory = document.getElementById("case-story");
const caseDecision = document.getElementById("case-decision");
const decisionBtn = document.getElementById("decision-btn");
const icarusSvg = document.querySelector('.icarus');
const backBtn = document.getElementById('back-btn');


let lastIndex = -1;

function renderRandomCaseStudy() {
  if (typeof caseStudies === "undefined" || caseStudies.length === 0) return;

  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * caseStudies.length);
  } while (randomIndex === lastIndex && caseStudies.length > 1);

  lastIndex = randomIndex;
  currentCase = lastIndex;

  const selectedCase = caseStudies[randomIndex];

  document.getElementById("case-title").textContent = selectedCase.title;
  document.getElementById("case-study").textContent = selectedCase.scenario;

  const sourcesContainer = document.getElementById("case-sources");

  if (sourcesContainer) {
      sourcesContainer.innerHTML = "";

      if (Array.isArray(selectedCase.fonts) && selectedCase.fonts.length > 0) {
          const label = document.createElement("span");
          label.className = "sources-label";
          label.textContent = "Sources:";
          sourcesContainer.appendChild(label);

          const list = document.createElement("div");
          list.className = "sources-list";

          selectedCase.fonts.forEach((source) => {
              const link = document.createElement("a");
              link.href = source.url;
              link.textContent = source.title;
              link.target = "_blank";
              link.rel = "noopener noreferrer";
              link.className = "source-link";
              list.appendChild(link);
          });

          sourcesContainer.appendChild(list);
          sourcesContainer.hidden = false;
      } else {
          sourcesContainer.hidden = true;
      }
  }

}


function getBacktoCaseStudy(){
    caseDecision.classList.remove("active");
    caseStory.classList.add("active");
}


decisionBtn.addEventListener("click", async () => {
    caseStory.classList.remove("active");
    caseDecision.classList.add("active");
    
    if (typeof consultIcarus == "function"){
      consultIcarus();
    }
});


function setIcarusMood(mood) {
  icarusSvg.classList.remove('happy', 'neutral', 'mad');
  icarusSvg.classList.add(mood);
}

setIcarusMood('happy');


backBtn.addEventListener("click", async () => {
    getBacktoCaseStudy()
})


