const ICARUS_ASSETS = {
    glide: "assets/city/Icarus/FlyIcarus1.svg",
    flap: "assets/city/Icarus/FlyIcarus2.svg",
    damaged: "assets/city/Icarus/FlyIcarus3.svg",
    falling: "assets/city/Icarus/FlyIcarus4.svg",
    feather: "assets/city/Icarus/Feather.svg"
};

const DANGER_HEIGHT = 0.72;
const COLLAPSE_DAMAGES = 0.90;

let currentHeight = 0.42;
let hasIcarusCollapsed = false;
let inPlaceTween = null;
let flapInterval = null;

function normalizeMetric(value) {
    if (typeof value !== "number" || Number.isNaN(value)) return 0;
    return value > 1 ? value / 100 : value;
}

function calculateTargetHeight(personality, society) {
    const perf = normalizeMetric(personality?.performance);
    const auto = normalizeMetric(personality?.autonomy);
    const resp = normalizeMetric(personality?.responsability ?? personality?.responsibility);
    const sens = normalizeMetric(personality?.sensitivity);
    const cap = normalizeMetric(society?.capital);
    const dmg = normalizeMetric(society?.damages);

    const upwardForce = (perf * 0.45) + (auto * 0.35) + (cap * 0.10) + (dmg * 0.10);
    const downwardForce = (resp * 0.50) + (sens * 0.50);

    const balance = 0.42 + (upwardForce - downwardForce) * 0.95;
    return Math.max(0.12, Math.min(0.88, balance));
}

function applyMicroParallax(heightRatio) {
    const offsetFromCenter = heightRatio - 0.45;

    gsap.set("#city-sun", { y: offsetFromCenter * 28 });
    gsap.set("#city-sky", { y: offsetFromCenter * 12, scale: 1.04 });
    gsap.set("#back_layer", { y: offsetFromCenter * 10 });
    gsap.set("#middle_layer", { y: offsetFromCenter * 5 });
}

function stopInPlaceMotion() {
    if (inPlaceTween) {
        inPlaceTween.kill();
        inPlaceTween = null;
    }
    if (flapInterval) {
        clearInterval(flapInterval);
        flapInterval = null;
    }
}

// Mantém o Icarus a mexer-se apenas na horizontal e a bater asas, sem mudar de altura
function startInPlaceMotion(inDanger) {
    const icarusBox = document.getElementById("flying-icarus");
    const icarusSprite = document.getElementById("icarus-sprite");
    if (!icarusBox || !icarusSprite || hasIcarusCollapsed) return;

    stopInPlaceMotion();

    inPlaceTween = gsap.to(icarusBox, {
        x: 12,
        rotation: -3,
        duration: 1.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1
    });

    if (!inDanger) {
        let isFlappingUp = false;
        flapInterval = setInterval(() => {
            if (hasIcarusCollapsed) return;
            isFlappingUp = !isFlappingUp;
            icarusSprite.src = isFlappingUp ? ICARUS_ASSETS.flap : ICARUS_ASSETS.glide;
        }, 650);
    }
}

function spawnFeatherCluster(count = 4) {
    const layer = document.getElementById("feathers-layer");
    const icarusBox = document.getElementById("flying-icarus");
    if (!layer || !icarusBox) return;

    const stageRect = layer.getBoundingClientRect();
    const icarusRect = icarusBox.getBoundingClientRect();

    const originX = icarusRect.left - stageRect.left + (icarusRect.width * 0.4);
    const originY = icarusRect.top - stageRect.top + (icarusRect.height * 0.5);

    for (let i = 0; i < count; i++) {
        const feather = document.createElement("img");
        feather.src = ICARUS_ASSETS.feather;
        feather.className = "falling-feather";

        const startX = originX + (Math.random() * 50 - 25);
        const startY = originY + (Math.random() * 25 - 12);
        feather.style.left = `${startX}px`;
        feather.style.top = `${startY}px`;

        layer.appendChild(feather);

        gsap.to(feather, {
            y: 220 + Math.random() * 120, 
            x: (Math.random() * 90) - 45,
            rotation: (Math.random() * 360) - 180,
            opacity: 0,
            duration: 3 + Math.random() * 1.5,
            ease: "sine.in",
            onComplete: () => feather.remove()
        });
    }
}

function triggerIcarusCollapse(onCollapseComplete) {
    if (hasIcarusCollapsed) return;
    hasIcarusCollapsed = true;

    const icarusBox = document.getElementById("flying-icarus");
    const icarusSprite = document.getElementById("icarus-sprite");
    if (!icarusBox || !icarusSprite) return;

    stopInPlaceMotion();
    gsap.set(icarusBox, { xPercent: -50, x: 0 });
    icarusSprite.src = ICARUS_ASSETS.falling;
    spawnFeatherCluster(6);

    gsap.to("#city-sun", { y: -45, duration: 2.2, ease: "power2.in" });
    gsap.to("#back_layer", { y: -18, duration: 2.2, ease: "power2.in" });

    gsap.to(icarusBox, {
        bottom: "-25%",
        rotation: 25,
        duration: 2.2,
        ease: "power2.in",
        onComplete: () => {
            if (typeof onCollapseComplete === "function") {
                onCollapseComplete();
            }
        }
    });
}

function updateIcarusFlight(personality, society, onCollapseComplete) {
    const icarusBox = document.getElementById("flying-icarus");
    const icarusSprite = document.getElementById("icarus-sprite");
    if (!icarusBox || !icarusSprite) return false;

    stopInPlaceMotion();
    gsap.set(icarusBox, { xPercent: -50, x: 0, rotation: 0 });

    const damages = normalizeMetric(society?.damages);

    if (damages >= COLLAPSE_DAMAGES) {
        triggerIcarusCollapse(onCollapseComplete);
        return true;
    }

    const targetHeight = calculateTargetHeight(personality, society);
    const inDanger = targetHeight >= DANGER_HEIGHT;

    if (inDanger) {
        icarusSprite.src = ICARUS_ASSETS.damaged;
        gsap.delayedCall(0.5, () => spawnFeatherCluster(3));
        gsap.delayedCall(1.2, () => spawnFeatherCluster(3));
    } else {
        icarusSprite.src = ICARUS_ASSETS.flap;
    }

    const heightProxy = { value: currentHeight };
    gsap.to(heightProxy, {
        value: targetHeight,
        duration: 1.8,
        ease: "power2.out",
        onUpdate: () => {
            currentHeight = heightProxy.value;
            icarusBox.style.bottom = `${Math.round(currentHeight * 78)}%`;
            applyMicroParallax(currentHeight);
        },
        onComplete: () => {
            if (!hasIcarusCollapsed) {
                if (!inDanger) icarusSprite.src = ICARUS_ASSETS.glide;
                startInPlaceMotion(inDanger);
            }
        }
    });

    return false;
}