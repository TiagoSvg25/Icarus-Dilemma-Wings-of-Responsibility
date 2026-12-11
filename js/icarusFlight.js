const ICARUS_SPRITE_SRC = "assets/city/Icarus/FlyIcarus1.svg";

const LOW_WARNING_HEIGHT = 0.25;
const LOW_SNAP_HEIGHT = 0.14;      

const HIGH_WARNING_HEIGHT = 0.68;    
const HIGH_BURN_HEIGHT = 0.86;       
const COLLAPSE_DAMAGES = 0.90;

const SKY_MIN_BOTTOM = 44;
const SKY_MAX_BOTTOM = 76;
const MAX_STEP_PER_ROUND = 0.055;   

let currentHeight = 0.48;
let hasIcarusCollapsed = false;
let slideTween = null;
let altitudeTween = null;
let strainTween = null;
let slidingRight = true;

function normalizeMetric(value) {
    if (typeof value !== "number" || Number.isNaN(value)) return 0;
    return value > 1 ? value / 100 : value;
}

function heightToBottomPercent(heightRatio) {
    return SKY_MIN_BOTTOM + heightRatio * (SKY_MAX_BOTTOM - SKY_MIN_BOTTOM);
}

function calculateTargetHeight(personality, society) {
    const perf = normalizeMetric(personality?.performance);
    const auto = normalizeMetric(personality?.autonomy);
    const resp = normalizeMetric(personality?.responsability ?? personality?.responsibility);
    const sens = normalizeMetric(personality?.sensitivity);
    const cap = normalizeMetric(society?.capital);
    const dmg = normalizeMetric(society?.damages);

    const upwardForce = (perf * 0.48) + (auto * 0.34) + (cap * 0.08) + (dmg * 0.10);
    const downwardForce = (resp * 0.50) + (sens * 0.50);

    // Ganho mais suave para distribuir a evolução pelas 10 rondas
    const rawBalance = 0.48 + (upwardForce - downwardForce) * 0.72;
    const clampedBalance = Math.max(0.05, Math.min(0.96, rawBalance));

    const delta = clampedBalance - currentHeight;
    const limitedDelta = Math.max(-MAX_STEP_PER_ROUND, Math.min(MAX_STEP_PER_ROUND, delta));

    return Math.max(0.05, Math.min(0.96, currentHeight + limitedDelta));
}

function applyMicroParallax(heightRatio) {
    const offsetFromCenter = heightRatio - 0.48;

    gsap.set("#city-sun", { y: offsetFromCenter * 22 });
    gsap.set("#city-sky", { y: offsetFromCenter * 8, scale: 1.04 });
    gsap.set("#back_layer", { y: offsetFromCenter * 6 });
    gsap.set("#middle_layer", { y: offsetFromCenter * 3 });
}

function stopPuppetMotion() {
    if (slideTween) {
        slideTween.kill();
        slideTween = null;
    }
    if (altitudeTween) {
        altitudeTween.kill();
        altitudeTween = null;
    }
    if (strainTween) {
        strainTween.kill();
        strainTween = null;
    }
}

// Orienta o boneco no pino da haste sempre na direção do Sol
function aimIcarusAtSun(icarusBox, icarusSprite) {
    const sun = document.getElementById("city-sun");
    if (!sun || !icarusBox || !icarusSprite) return;

    const icarusRect = icarusBox.getBoundingClientRect();
    const sunRect = sun.getBoundingClientRect();

    const sunX = sunRect.left + sunRect.width * 0.76;
    const sunY = sunRect.top + sunRect.height * 0.22;

    const icarusX = icarusRect.left + icarusRect.width * 0.5;
    const icarusY = icarusRect.top + icarusRect.height * 0.5;

    const angleDeg = Math.atan2(sunY - icarusY, sunX - icarusX) * (180 / Math.PI);
    const clampedAngle = Math.max(-30, Math.min(8, angleDeg));

    gsap.set(icarusSprite, {
        scaleX: 1,
        rotation: clampedAngle,
        transformOrigin: "50% 50%"
    });
}

// Deslize horizontal simples de teatro de marionetas
function startPuppetTrack() {
    const icarusBox = document.getElementById("flying-icarus");
    const icarusSprite = document.getElementById("icarus-sprite");
    if (!icarusBox || !icarusSprite || hasIcarusCollapsed) return;

    if (slideTween) slideTween.kill();

    const glideTrack = () => {
        if (hasIcarusCollapsed) return;
        const targetLeft = slidingRight ? "52%" : "28%";

        slideTween = gsap.to(icarusBox, {
            left: targetLeft,
            duration: 12,
            ease: "sine.inOut",
            onUpdate: () => aimIcarusAtSun(icarusBox, icarusSprite),
            onComplete: () => {
                slidingRight = !slidingRight;
                glideTrack();
            }
        });
    };

    glideTrack();
}

// Cenário 1: Haste estica demasiado para baixo -> parte-se e a ponta inferior cai com o Ícaro
function triggerRodSnapCollapse(onCollapseComplete) {
    if (hasIcarusCollapsed) return;
    hasIcarusCollapsed = true;

    const icarusBox = document.getElementById("flying-icarus");
    const icarusSprite = document.getElementById("icarus-sprite");
    if (!icarusBox || !icarusSprite) return;

    stopPuppetMotion();

    const tl = gsap.timeline({
        onComplete: () => {
            if (typeof onCollapseComplete === "function") {
                onCollapseComplete();
            }
        }
    });

    // Treme sob tensão antes de partir
    tl.to(icarusBox, {
        x: -4,
        duration: 0.06,
        repeat: 7,
        yoyo: true,
        clearProps: "x"
    })
    // A parte superior fica pendurada no topo do palco a baloiçar ligeiramente
    .to("#rod-upper", {
        rotation: -9,
        transformOrigin: "12px 0px",
        duration: 0.6,
        ease: "power2.out"
    }, "snap")
    // A ponta partida inclina-se e cai presa às costas do Ícaro
    .to("#rod-lower", {
        rotation: 36,
        transformOrigin: "12px 596px",
        duration: 0.45,
        ease: "power2.in"
    }, "snap")
    .to(icarusSprite, {
        rotation: 55,
        duration: 0.45,
        ease: "power2.in"
    }, "snap")
    // Queda por trás dos edifícios
    .to(icarusBox, {
        bottom: "-35%",
        duration: 1.5,
        ease: "power2.in"
    }, "-=0.1");
}

// Cenário 2: Haste muito alta junto ao Sol -> fica em brasa, destrói a cidade e cede
function triggerRodBurnCollapse(onCollapseComplete) {
    if (hasIcarusCollapsed) return;
    hasIcarusCollapsed = true;

    const icarusBox = document.getElementById("flying-icarus");
    const icarusSprite = document.getElementById("icarus-sprite");
    if (!icarusBox || !icarusSprite) return;

    stopPuppetMotion();
    icarusBox.classList.remove("is-heating");
    icarusBox.classList.add("is-burning");

    // Destrói todos os edifícios da cidade
    if (typeof updateCityBuilding === "function") {
        updateCityBuilding(0, 1.0);
    }

    const tl = gsap.timeline({
        onComplete: () => {
            if (typeof onCollapseComplete === "function") {
                onCollapseComplete();
            }
        }
    });

    tl.to(icarusBox, {
        x: 5,
        duration: 0.07,
        repeat: 10,
        yoyo: true,
        clearProps: "x"
    })
    .to("#rod-upper", {
        rotation: 7,
        transformOrigin: "12px 0px",
        duration: 0.6,
        ease: "power2.out"
    }, "burnFall")
    .to("#rod-lower", {
        rotation: -34,
        transformOrigin: "12px 596px",
        duration: 0.5,
        ease: "power2.in"
    }, "burnFall")
    .to(icarusSprite, {
        rotation: 65,
        duration: 0.5,
        ease: "power2.in"
    }, "burnFall")
    .to(icarusBox, {
        bottom: "-35%",
        duration: 1.6,
        ease: "power2.in"
    }, "-=0.15");
}

function updateIcarusFlight(personality, society, onCollapseComplete) {
    const icarusBox = document.getElementById("flying-icarus");
    const icarusSprite = document.getElementById("icarus-sprite");
    if (!icarusBox || !icarusSprite) return false;

    icarusSprite.src = ICARUS_SPRITE_SRC;

    const damages = normalizeMetric(society?.damages);
    const targetHeight = calculateTargetHeight(personality, society);

    const willBurn = targetHeight >= HIGH_BURN_HEIGHT || damages >= COLLAPSE_DAMAGES;
    const willSnap = targetHeight <= LOW_SNAP_HEIGHT;

    // Atualiza o estado visual da haste (normal vs aquecida)
    if (targetHeight >= HIGH_WARNING_HEIGHT || willBurn) {
        icarusBox.classList.add("is-heating");
    } else {
        icarusBox.classList.remove("is-heating", "is-burning");
    }

    if (!slideTween && !hasIcarusCollapsed) {
        icarusBox.style.bottom = `${heightToBottomPercent(currentHeight).toFixed(1)}%`;
        aimIcarusAtSun(icarusBox, icarusSprite);
        startPuppetTrack();
    }

    // Tremor leve de aviso quando está quase a partir em baixo
    if (strainTween) {
        strainTween.kill();
        strainTween = null;
    }
    if (targetHeight <= LOW_WARNING_HEIGHT && !willSnap) {
        strainTween = gsap.to(icarusBox, {
            x: 2,
            duration: 0.12,
            repeat: -1,
            yoyo: true
        });
    }

    if (altitudeTween) altitudeTween.kill();

    const heightProxy = { value: currentHeight };
    altitudeTween = gsap.to(heightProxy, {
        value: targetHeight,
        delay: 0.55,
        duration: 3.2,
        ease: "sine.inOut",
        onUpdate: () => {
            currentHeight = heightProxy.value;
            icarusBox.style.bottom = `${heightToBottomPercent(currentHeight).toFixed(1)}%`;
            aimIcarusAtSun(icarusBox, icarusSprite);
            applyMicroParallax(currentHeight);
        },
        onComplete: () => {
            if (willBurn) {
                triggerRodBurnCollapse(onCollapseComplete);
            } else if (willSnap) {
                triggerRodSnapCollapse(onCollapseComplete);
            }
        }
    });

    return willBurn || willSnap;
}