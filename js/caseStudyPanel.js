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
  currentCase = randomIndex;

  const selectedCase = caseStudies[randomIndex];

  document.getElementById("case-title").textContent = selectedCase.title;
  document.getElementById("case-study").textContent = selectedCase.description;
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
