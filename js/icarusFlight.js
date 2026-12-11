const ICARUS_ASSETS = {
    glide: "assets/city/Icarus/FlyIcarus1.svg",
    flap: "assets/city/Icarus/FlyIcarus2.svg",
    damaged: "assets/city/Icarus/FlyIcarus3.svg",
    falling: "assets/city/Icarus/FlyIcarus4.svg",
    feather: "assets/city/Icarus/Feather.svg"
};

const DANGER_HEIGHT = 0.72;
const COLLAPSE_DAMAGES = 0.90;
const MIN_HEIGHT = 0.05;
const MAX_HEIGHT = 0.95;
const START_HEIGHT = 0.36;
const MAX_STEP_PER_ROUND = 0.11;

const USE_FLAP = true;            // false = usa só o sprite de planar
const FALLING_FACES_LEFT = true;  // o FlyIcarus4 precisa de ser espelhado

let currentHeight = START_HEIGHT;
let hasIcarusCollapsed = false;
let altitudeTween = null;
let flightRunning = false;
let flight = newFlightState();

function newFlightState() {
    return { time: 0, angle: -8, lastY: null, nextFlap: 1.5, flapTime: -1, inDanger: false, nextFeather: 1 };
}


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

    const up = perf * 0.45 + auto * 0.35 + cap * 0.10 + dmg * 0.10;
    const down = resp * 0.50 + sens * 0.50;
    const balance = clamp(0.38 + (up - down) * 0.85, MIN_HEIGHT, MAX_HEIGHT);
    const step = clamp(balance - currentHeight, -MAX_STEP_PER_ROUND, MAX_STEP_PER_ROUND);

    return clamp(currentHeight + step, MIN_HEIGHT, MAX_HEIGHT);
}

// Todos os sprites ficam alinhados em baixo, para o corpo não saltar ao trocar.
function prepareIcarus(box, sprite) {
    if (box.dataset.ready) return;
    box.dataset.ready = "1";

    Object.assign(box.style, {
        position: "absolute", left: "0", top: "0", right: "auto", bottom: "auto",
        width: "clamp(56px, 5.5%, 110px)", height: "auto", aspectRatio: "446 / 399",
        transition: "none", animation: "none"
    });
    Object.assign(sprite.style, {
        position: "absolute", left: "0", bottom: "0", top: "auto",
        width: "100%", height: "auto", transition: "none", animation: "none"
    });

    Object.values(ICARUS_ASSETS).forEach(src => { new Image().src = src; });
}

function setSprite(sprite, name) {
    if (sprite.dataset.pose === name) return;
    sprite.dataset.pose = name;
    sprite.src = ICARUS_ASSETS[name];
}

// Ponto da trajetória: sobe e avança sempre na direção do sol.
function getPathPoint(stage, height) {
    const rect = stage.getBoundingClientRect();
    const t = (height - MIN_HEIGHT) / (MAX_HEIGHT - MIN_HEIGHT);

    const start = { x: rect.width * 0.18, y: rect.height * 0.55 };
    const end = { x: rect.width * 0.80, y: rect.height * 0.22 };

    const sun = document.getElementById("city-sun");
    if (sun) {
        const s = sun.getBoundingClientRect();
        end.x = s.left - rect.left - s.width * 0.3;
        end.y = s.top - rect.top + s.height * 0.9;
    }

    return {
        x: start.x + (end.x - start.x) * t,
        y: start.y + (end.y - start.y) * (1 - Math.pow(1 - t, 1.4))
    };
}

function applyMicroParallax(heightRatio) {
    const offset = heightRatio - 0.45;
    gsap.set("#city-sun", { y: offset * 24 });
    gsap.set("#city-sky", { y: offset * 10, scale: 1.04 });
    gsap.set("#back_layer", { y: offset * 8 });
    gsap.set("#middle_layer", { y: offset * 4 });
}

// Um único ciclo controla todo o movimento, sem animações a competir entre si.
function flightTick(_time, deltaMs) {
    const box = document.getElementById("flying-icarus");
    const sprite = document.getElementById("icarus-sprite");
    const stage = box?.offsetParent;
    if (!box || !sprite || !stage || !stage.clientWidth) return;
    prepareIcarus(box, sprite);

    const dt = Math.min(deltaMs, 50) / 1000;
    flight.time += dt;
    const t = flight.time;

    // Bater de asas em pequenas séries, intercaladas com planagem
    const climbing = altitudeTween?.isActive();
    let lift = 0;
    if (!flight.inDanger) {
        flight.nextFlap -= dt;
        if (flight.flapTime < 0 && flight.nextFlap <= 0) flight.flapTime = 0;
    }
    if (flight.flapTime >= 0) {
        flight.flapTime += dt;
        const beat = (flight.flapTime % 0.5) / 0.5;
        lift = -Math.sin(beat * Math.PI * 2) * 3;
        setSprite(sprite, USE_FLAP && beat < 0.5 ? "flap" : "glide");
        if (flight.flapTime >= 1.5) {
            flight.flapTime = -1;
            flight.nextFlap = climbing ? 0.4 : 2.5 + Math.random() * 2;
        }
    } else {
        setSprite(sprite, flight.inDanger ? "damaged" : "glide");
    }
    if (flight.inDanger) setSprite(sprite, "damaged");

    // Flutuação suave no ar (mais instável quando está em perigo)
    const base = getPathPoint(stage, currentHeight);
    const shake = flight.inDanger ? Math.sin(t * 7) * 2 : 0;
    const x = base.x + Math.sin(t * 0.45) * stage.clientWidth * 0.015;
    const y = base.y + Math.sin(t * 1.3) * 5 + lift + shake;

    // A inclinação acompanha a subida ou descida
    const vy = flight.lastY === null ? 0 : (y - flight.lastY) / dt;
    flight.lastY = y;
    const targetAngle = clamp(-10 + vy * 0.6 + shake, -28, 12);
    flight.angle += (targetAngle - flight.angle) * (1 - Math.exp(-3 * dt));

    // O ponto (x, y) é o corpo do Icarus, a 77% da altura da caixa
    gsap.set(box, {
        x: x - box.offsetWidth * 0.5,
        y: y - box.offsetHeight * 0.77,
        rotation: flight.angle,
        transformOrigin: "50% 77%"
    });

    if (flight.inDanger) {
        flight.nextFeather -= dt;
        if (flight.nextFeather <= 0) {
            spawnFeatherCluster(2);
            flight.nextFeather = 1.6;
        }
    }
}

function spawnFeatherCluster(count = 4) {
    const layer = document.getElementById("feathers-layer");
    const box = document.getElementById("flying-icarus");
    if (!layer || !box) return;

    const l = layer.getBoundingClientRect();
    const b = box.getBoundingClientRect();

    for (let i = 0; i < count; i++) {
        const feather = document.createElement("img");
        feather.src = ICARUS_ASSETS.feather;
        feather.className = "falling-feather";
        feather.style.left = `${b.left - l.left + b.width * 0.4 + Math.random() * 30 - 15}px`;
        feather.style.top = `${b.top - l.top + b.height * 0.6 + Math.random() * 16 - 8}px`;
        layer.appendChild(feather);

        gsap.to(feather, {
            y: 220 + Math.random() * 120,
            x: -20 - Math.random() * 70,
            rotation: Math.random() * 360 - 180,
            opacity: 0,
            duration: 3.5 + Math.random() * 1.5,
            ease: "sine.in",
            onComplete: () => feather.remove()
        });
    }
}

function stopFlightMotion() {
    gsap.ticker.remove(flightTick);
    flightRunning = false;
    if (altitudeTween) altitudeTween.kill();
    altitudeTween = null;
}

function startIcarusFlight() {
    if (flightRunning || hasIcarusCollapsed) return;
    flightRunning = true;
    gsap.ticker.add(flightTick);
}

function triggerIcarusCollapse(onCollapseComplete) {
    if (hasIcarusCollapsed) return;
    const box = document.getElementById("flying-icarus");
    const sprite = document.getElementById("icarus-sprite");
    const stage = box?.offsetParent;
    if (!box || !sprite || !stage) return;

    hasIcarusCollapsed = true;
    prepareIcarus(box, sprite);
    stopFlightMotion();
    setSprite(sprite, "falling");
    gsap.set(sprite, { scaleX: FALLING_FACES_LEFT ? -1 : 1 });
    spawnFeatherCluster(8);

    gsap.timeline({ onComplete: () => onCollapseComplete?.() })
        // pequeno solavanco antes de cair
        .to(box, { y: "-=14", rotation: -22, duration: 0.45, ease: "power2.out" })
        // queda com aceleração, mantendo algum avanço
        .to(box, { y: stage.clientHeight * 1.05, duration: 2.4, ease: "power2.in" })
        .to(box, { x: "+=70", duration: 2.4, ease: "none" }, "<")
        .to(box, { rotation: 65, duration: 2.4, ease: "power1.inOut" }, "<");
}

function updateIcarusFlight(personality, society, onCollapseComplete) {
    const box = document.getElementById("flying-icarus");
    const sprite = document.getElementById("icarus-sprite");
    if (!box || !sprite) return false;

    if (normalizeMetric(society?.damages) >= COLLAPSE_DAMAGES) {
        triggerIcarusCollapse(onCollapseComplete);
        return true;
    }
    if (hasIcarusCollapsed) return true;

    const targetHeight = calculateTargetHeight(personality, society);
    flight.inDanger = targetHeight >= DANGER_HEIGHT;
    if (!flight.inDanger) flight.nextFlap = 0;

    startIcarusFlight();

    if (altitudeTween) altitudeTween.kill();
    const proxy = { value: currentHeight };
    altitudeTween = gsap.to(proxy, {
        value: targetHeight,
        delay: 0.4,
        duration: 4,
        ease: "sine.inOut",
        onUpdate: () => {
            currentHeight = proxy.value;
            applyMicroParallax(currentHeight);
        }
    });

    return false;
}

function resetIcarusFlight() {
    stopFlightMotion();
    const box = document.getElementById("flying-icarus");
    const sprite = document.getElementById("icarus-sprite");
    if (box) gsap.killTweensOf(box);
    if (sprite) gsap.set(sprite, { scaleX: 1 });
    currentHeight = START_HEIGHT;
    hasIcarusCollapsed = false;
    flight = newFlightState();
    startIcarusFlight();
}

startIcarusFlight();