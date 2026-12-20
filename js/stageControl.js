let openCurtain = false;
let casePanelShow = false;

const btn = document.getElementById("curtain-btn");
const casePanel = document.getElementById("case-panel");
const keyInput = document.getElementById("key");
const saveKeyBtn = document.getElementById("save-key-btn");
const keyStatus = document.getElementById("key-status");
const LOCK_ASSETS = {
    "locked" : "assets/icons/Lock.png",
    "unlocked" : "assets/icons/Unlock.png" 
}
const stageSection = document.getElementById("stage-section");
const fullscreenBtn = document.getElementById("fullscreen-btn");
const lawControl = document.getElementById("law-control");
const stageLock = document.getElementById("stage-lock")
const stageLockImg = document.getElementById("stage-lock-img")
let isStageUnlocked = false;
let hasExperienceStarted = false;
let cityScenario = false;
const sleepTimeout = ms => new Promise(resolve => setTimeout(resolve, ms));
let roundsRemaining = 10;


if (stageSection && fullscreenBtn) {
  fullscreenBtn.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) {
        if (stageSection.requestFullscreen) {
          await stageSection.requestFullscreen();
        } else if (stageSection.webkitRequestFullscreen) {
          stageSection.webkitRequestFullscreen();
        }
      }
    } catch (err) {
      console.error("Failed to enter fullscreen:", err);
    }
  });
}


function unlockStageLock() {
    if (!stageLock || !stageLockImg || isStageUnlocked) return;

    isStageUnlocked = true;
    gsap.killTweensOf(stageLockImg);
    btn.classList.remove("is-revealed");
    if (lawControl) lawControl.classList.remove("is-revealed");

    stageLockImg.src = LOCK_ASSETS.unlocked;
    stageLockImg.alt = "Unlocked";

    const tl = gsap.timeline({
        onComplete: () => {
            stageLock.style.pointerEvents = "none";
            btn.disabled = false;
            btn.textContent = "Start Experience";
            btn.classList.add("is-revealed");
            if (lawControl && !hasExperienceStarted) {
                lawControl.classList.add("is-revealed");
            }
        }
    });

    tl.fromTo(stageLockImg,
        { scale: 0.9, opacity: 1 },
        { scale: 1.15, duration: 0.25, ease: "back.out(2)" }
    )
    .to(stageLockImg, {
        scale: 0.85,
        opacity: 0,
        duration: 0.3,
        delay: 0.5,
        ease: "power2.in"
    });
}

function lockStageLock() {
    if (!stageLock || !stageLockImg) return;
    isStageUnlocked = false;

    gsap.killTweensOf(stageLockImg);

    btn.classList.remove("is-revealed");
    if (lawControl) lawControl.classList.remove("is-revealed");
    btn.disabled = true;

    stageLockImg.src = LOCK_ASSETS.locked;
    stageLockImg.alt = "Locked";
    stageLock.style.pointerEvents = "auto";

    gsap.to(stageLockImg, {
        scale: 1,
        opacity: 1,
        duration: 0.25,
        ease: "power2.out"
    });
}


if (stageLock) {
    stageLock.addEventListener("click", () => {
        if (isStageUnlocked) return;
        gsap.fromTo(stageLockImg,
            { x: -6 },
            { x: 6, duration: 0.07, repeat: 5, yoyo: true, clearProps: "x" }
        );
        keyInput.scrollIntoView({ behavior: "smooth", block: "center" });
        keyInput.focus();
    });
}


function validateAndUnlockKey() {
    const keyValue = keyInput.value.trim();

    if (keyValue.length < 15) {
        keyStatus.textContent = "Please enter a valid Gemini API key before starting.";
        keyStatus.classList.remove("is-ready");
        lockStageLock();
        keyInput.focus();
        return false;
    }

    keyStatus.textContent = "API key loaded. Click 'Start Experience' below to enter fullscreen.";
    keyStatus.classList.add("is-ready");
    unlockStageLock();
    return true;
}


function updateIcarusExpression(){
    const icarusElement = document.querySelector(".icarus");

    if(!icarusElement) return;

    const {performance, responsibility, sensitivity, autonomy } = personality;
    const humanAlignment = (responsibility + sensitivity) / 2;

    let expression = "happy";

    if (performance >= 0.7 && humanAlignment <= 0.3) {
        expression = "mad";
    } else if (humanAlignment < 0.55 || sensitivity < 0.45) {
        expression = "neutral";
    }

    icarusElement.classList.remove("happy", "neutral", "mad");
    icarusElement.classList.add(expression);

}



async function callCityScenario(){
    if (cityScenario) return;
    cityScenario = true;

    curtainsMovement();
    await sleepTimeout(2000);

    casePanel.classList.remove("is-open");
    document.getElementById("case-decision").classList.remove("active");
    document.getElementById("case-story").classList.add("active");

    const completedRounds = 11 - roundsRemaining;

    if (typeof updateCityBuilding === "function") {
        updateCityBuilding(society.capital, society.damages);
        if (typeof growCrowd === "function"){
            growCrowd(completedRounds, society.trust);
        }
        dynamicStickmans(society.trust);
    }


    if (typeof resetIcarusSession === "function") resetIcarusSession();

    const city = document.getElementById("city");
    city.classList.add("is-open");

    
    curtainsMovement();
    
    let collapsed = false;
    if (typeof updateIcarusFlight === "function") {
        collapsed = updateIcarusFlight(personality, society);
    }


    await sleepTimeout(5000);
    

    curtainsMovement();

    btn.textContent = "Open";
            
    await sleepTimeout(2000);

    btn.textContent = "Close";
    
    cityScenario = false;
    city.classList.remove("is-open");
    roundsRemaining -= 1;

    if (roundsRemaining <= 0 || collapsed) {
        roundsRemaining = 0;
        btn.textContent = "Experience Finished";
        btn.disabled = true;
        cityScenario = false;

        if (document.fullscreenElement) {
            await document.exitFullscreen();
        }

        const dashboard = document.getElementById("dashboard");
        if (dashboard) dashboard.scrollIntoView({ behavior: "smooth" });
        return;
    }
    curtainsMovement();

    callCaseStudyPanel();

} 

function callCaseStudyPanel(){ 
    
    if(openCurtain){
        casePanel.classList.add("is-open"); 
        if (typeof renderRandomCaseStudy === "function") renderRandomCaseStudy();
    }

    else{
        casePanel.classList.remove("is-open");
        document.getElementById("case-decision").classList.remove("active");
        document.getElementById("case-story").classList.add("active");
        if (typeof resetIcarusSession == "function") resetIcarusSession();
    }
}

function curtainsMovement(){
    const openScale = document.fullscreenElement ? 0.4 : 0.45;
    const target = openCurtain ? 1 : openScale;
    gsap.to("#curtain-left",  { scaleX: target, transformOrigin: "left center",  duration: 2, ease: "power2.inOut" });
    gsap.to("#curtain-right", { scaleX: target, transformOrigin: "right center", duration: 2, ease: "power2.inOut" });
    openCurtain = !openCurtain;
}

 
saveKeyBtn.onclick = () => {
    if (validateAndUnlockKey()){
        stageSection.scrollIntoView({ behavior: "smooth" });
    }
}

keyInput.addEventListener("input", () => {
    if (keyInput.value.trim().length >= 15) {
        validateAndUnlockKey();
    } else {
        lockStageLock();
        keyStatus.classList.remove("is-ready");
    }
});

btn.onclick = async () => {
    if (!validateAndUnlockKey()) return;

    hasExperienceStarted = true;
    if (lawControl) lawControl.classList.remove("is-revealed");
    document.getElementById("stage")?.classList.add("experience-started");

    if (!document.fullscreenElement && stageSection) {
        try {
            await stageSection.requestFullscreen();
        } catch (err) {
            console.warn("FullScreen request blocked:", err);
        }
    }

    curtainsMovement();
    btn.textContent = openCurtain ? "Close" : "Open";
    updateIcarusExpression();
    callCaseStudyPanel();
};