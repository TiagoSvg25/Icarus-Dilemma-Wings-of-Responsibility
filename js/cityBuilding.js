const frameWidth = 2250;
const frameHeight = 1484;
let unlockedCapitalLevel = 1;
let neutralTrust = 0.2;
const extraCitizenPositions = [38, 62, 31, 69, 24];
let lastSpawnRound = 0;

const progressBuildings = [
    {id: "crane_01", x: 1105, y: 990, w: 369.11, h: 447.37, src: "assets/city/progressBuildings/crane_01.png", level: 1, layer: "middle"},
    {id: "mbg_07", x: 129, y: 1050, w: 197.51, h: 389.18, src: "assets/city/progressBuildings/mbg_07.png", level: 1, layer: "middle"},
    {id: "crane_03", x: 2005, y: 1180, w: 245.24, h: 258.37, src: "assets/city/progressBuildings/crane_03.png", level: 1, layer: "front"},
    {id: "plamp_01", x: 1796, y: 1297, w: 46.77, h: 141.3, src: "assets/city/frontBuildings/lamp_01.png", level: 1, layer:"front", replace: "lamp_01"},
    {id: "ptree_01", x: 1862, y: 1284, w: 126.68, h: 169.5, src: "assets/city/frontBuildings/tree_01.png", level: 1, layer:"front", replace: "tree_01"},
    {id: "bg_10", x: 1860, y: 566, w: 172.59, h: 882.89, src: "assets/city/progressBuildings/bg_10.png", level: 2, layer: "back", replace: "bg_02"},
    {id: "crane_02", x: 236, y: 812, w: 346.45, h: 637.37, src: "assets/city/progressBuildings/crane_02.png", level: 2, layer: "back", replace: "bg_08"},
    {id: "fbg_05", x: 2102, y: 1292, w: 147.74, h: 150.1, src: "assets/city/progressBuildings/fbg_05.png", level: 2, layer: "front", replace: "crane_03"},
    {id: "bg_11", x: 287, y: 613, w: 184.45, h: 828.12, src: "assets/city/progressBuildings/bg_11.png", level: 3, layer: "back", replace: "crane_02"},
    {id: "mbg_08", x: 1219, y: 943, w: 209.96, h: 493.73, src: "assets/city/progressBuildings/mbg_08.png", level: 3, layer: "middle", replace: "crane_01"},
    {id: "bg_12", x: 2048, y: 684, w: 172.59, h: 756.71, src: "assets/city/progressBuildings/bg_12.png", level: 3, layer: "back", replace: "bg_05"},
    {id: "fbg_06", x: 892, y: 1240, w: 260.7, h: 202.98, src: "assets/city/progressBuildings/fbg_06.png", level: 3, layer: "front"},
    {id: "tree_03", x: 1998, y: 1319, w: 101.68, h: 136.5, src: "assets/city/progressBuildings/tree_03.png", level: 3, layer: "front"}
]

const ruinBuildings = [
    {id: "bank_ruin", x: 586, y: 1339, w: 205.39, h: 98.93, src: "assets/city/ruinBuildings/bank_ruin.png", level: 1, layer: "front", replace:"bank_01"},
    {id: "rfbg_01", x: 6, y: 1287, w: 147.74, h: 150.1, src: "assets/city/ruinBuildings/rfbg_01.png", level: 1, layer: "front", replace:"fbg_04"},
    {id: "rlamp_01", x: 1776, y: 1339, w: 169.61, h: 101.25, src: "assets/city/ruinBuildings/rlamp_01.png", level: 1, layer: "front", replace:"lamp_01"},
    {id: "rfbg_02", x: 933, y: 1227, w: 257.46, h: 210.96, src: "assets/city/ruinBuildings/rfbg_02.png", level: 1, layer: "front", replace:"fbg_06"},
    {id: "rmbg_02", x: 1671, y: 1056, w: 200.08, h: 384.96, src: "assets/city/ruinBuildings/rmbg_02.png", level: 1, layer: "middle", replace:"mbg_02"},
    {id: "rbg_01", x: 1655, y: 775, w: 151.88, h: 661.56, src: "assets/city/ruinBuildings/rbg_01.png", level: 1, layer: "back", replace:"bg_04"},
    {id: "rcrane1", x: 1326, y: 1047.92, w: 38.4, h: 401.54, src: "assets/city/ruinBuildings/rcrane1.png", level: 1, layer: "middle", replace:"crane_01"},
    {id: "rcrane2", x: 1202, y: 1089, w: 244.83, h: 69.36, src: "assets/city/ruinBuildings/rcrane2.png", level: 1, layer: "middle", replace:"crane_01"},
    {id: "rmbg_06", x: 918, y: 551, w: 299.5, h: 886.38, src: "assets/city/ruinBuildings/rmbg_06.png", level: 2, layer: "middle", replace:"mbg_06"},
    {id: "rmbg_05", x: 1989, y: 1159, w: 193, h: 278.31, src: "assets/city/ruinBuildings/rmbg_05.png", level: 2, layer: "middle", replace:"mbg_05"},
    {id: "rbg_09", x: 601, y: 650, w: 146.23, h: 790, src: "assets/city/ruinBuildings/rbg_09.png", level: 2, layer: "back", replace:"bg_09"},
    {id: "rgb_07", x: 2067, y: 897, w: 183, h: 542.77, src: "assets/city/ruinBuildings/rbg_07.png", level: 2, layer: "back", replace:"bg_07"},
    {id: "rfbg_05", x: 1235, y: 1264, w: 282.87, h: 174.78, src: "assets/city/ruinBuildings/rfbg_05.png", level: 2, layer: "front", replace:"fbg_02"},
    {id: "rbg_03", x: 16, y: 855, w: 435, h: 582, src: "assets/city/ruinBuildings/rbg_03.png", level: 3, layer: "back", replace:"bg_01"},
    {id: "rbg_04", x: 346, y: 995, w: 221.92, h: 453.78, src: "assets/city/ruinBuildings/rbg_04.png", level: 3, layer: "back", replace:"bg_08"},
    {id: "rmbg_08", x: 972, y: 1002, w: 529.74, h: 458.13, src: "assets/city/ruinBuildings/rmbg_08.png", level: 3, layer: "middle", replace:"rmbg_06"},
    {id: "rmbg_04", x: 254, y: 966, w: 346.85, h: 474.4, src: "assets/city/ruinBuildings/rmbg_04.png", level: 3, layer: "middle", replace:"mbg_04"},
    {id: "rmbg_10", x: 621.26, y: 869.75, w: 365.18, h: 565.03, src: "assets/city/ruinBuildings/rmbg_10.png", level: 3, layer: "middle", replace:"mbg_01"},
    {id: "rmbg_11", x: 1514, y: 1117, w: 536.44, h: 337.29, src: "assets/city/ruinBuildings/rmbg_11.png", level: 3, layer: "middle", replace:"mbg_03"},
    {id: "rmbg_12", x: 1686, y: 1160, w: 302.61, h: 282.49, src: "assets/city/ruinBuildings/rmbg_12.png", level: 3, layer: "middle", replace:"mbg_02"},
    {id: "rfbg_03", x: 154, y: 1300, w: 229, h: 137.44, src: "assets/city/ruinBuildings/rfbg_03.png", level: 3, layer: "front", replace:"fbg_03"},
    {id: "rfbg_04", x: 23, y: 1343, w: 116.98, h: 94.6, src: "assets/city/ruinBuildings/rfbg_04.png", level: 3, layer: "front", replace:"rfbg_01"},
    {id: "rfbg_06", x: 1309, y: 1352.5, w: 107, h: 84.5, src: "assets/city/ruinBuildings/rfbg_06.png", level: 3, layer: "front", replace:"rfbg_05"},
    {id: "rfbg_07", x: 1556, y: 1275, w: 171.5, h: 170.99, src: "assets/city/ruinBuildings/rfbg_07.png", level: 3, layer: "front", replace:"fbg_01"},
    {id: "rfbg_08", x: 972, y: 1306, w: 185.27, h: 131.68, src: "assets/city/ruinBuildings/rfbg_08.png", level: 3, layer: "front", replace:"rfbg_02"},
    {id: "rbg_10", x: 895, y: 994, w: 115, h: 454.78, src: "assets/city/ruinBuildings/rbg_10.png", level: 3, layer: "back", replace:"bg_07"},
    {id: "rbg_11", x: 1044, y: 914, w: 223.81, h: 522.72, src: "assets/city/ruinBuildings/rbg_11.png", level: 3, layer: "back", replace:"bg_03"},
    {id: "rbg_12", x: 1383, y: 964, w: 209.55, h: 473.18, src: "assets/city/ruinBuildings/rbg_12.png", level: 3, layer: "back", replace:"bg_06"},
    {id: "rbg_13", x: 568, y: 855, w: 222, h: 582, src: "assets/city/ruinBuildings/rbg_13.png", level: 3, layer: "back", replace:"rbg_09"},
    {id: "rbg_14", x: 1575, y: 932, w: 277.5, h: 508.09, src: "assets/city/ruinBuildings/rbg_14.png", level: 3, layer: "back", replace:"rbg_01"},
    {id: "rbg_15", x: 1839.65, y: 1025.04, w: 200, h: 415.8, src: "assets/city/ruinBuildings/rbg_15.png", level: 3, layer: "back", replace:"bg_02"}
]


const backBuildings = [
    {id: "bg_01", x: 91.19, y: 898.84, w: 177.67, h: 563.89, src: "assets/city/backBuildings/bg_01.png"},
    {id: "bg_02", x: 1852.43, y: 999.42, w: 177.66, h: 440.36, src: "assets/city/backBuildings/bg_02.png"},
    {id: "bg_03", x: 1133.97, y: 744.58, w: 151.88, h: 704.18, src: "assets/city/backBuildings/bg_03.png"},
    {id: "bg_04", x: 1630.17, y: 774.83, w: 151.88, h: 662.12, src: "assets/city/backBuildings/bg_04.png"},
    {id: "bg_05", x: 2049.31, y: 763.36, w: 153.01, h: 685.4, src: "assets/city/backBuildings/bg_05.png"},
    {id: "bg_06", x: 1297.5, y: 833.68, w: 232.23, h: 603.28, src: "assets/city/backBuildings/bg_06.png"},
    {id: "bg_07", x: 896.3, y: 707.17, w: 115.15, h: 729.78, src: "assets/city/backBuildings/bg_07.png"},
    {id: "bg_08", x: 273.75, y: 955.2, w: 213.74, h: 481.76, src: "assets/city/backBuildings/bg_08.png"},
    {id: "bg_09", x: 571.43, y: 554.07, w: 172.59, h: 882.89, src: "assets/city/backBuildings/bg_09.png"}
]

const middleBuildings = [
    {id: "mbg_01", x: 719.36, y: 862.6, w: 197.61, h: 576.51, src: "assets/city/middleBuildings/mbg_01.png"},
    {id: "mbg_02", x: 1671.14, y: 1055.77, w: 200.08, h: 384.96, src: "assets/city/middleBuildings/mbg_02.png"},
    {id: "mbg_03", x: 1482.96, y: 932.59, w: 137.24, h: 505.2, src: "assets/city/middleBuildings/mbg_03.png"},
    {id: "mbg_04", x: 410.08, y: 682.4, w: 172.59, h: 756.71, src: "assets/city/middleBuildings/mbg_04.png"},
    {id: "mbg_05", x: 2020.12, y: 1159.34, w: 179.92, h: 280.44, src: "assets/city/middleBuildings/mbg_05.png"},
    {id: "mbg_06", x: 912.44, y: 551.41, w: 299.49, h: 886.38, src: "assets/city/middleBuildings/mbg_06.png"}
]

const frontBuildings = [
    {id: "tree_01", x: 1921.32, y: 1284.18, w: 126.68, h: 169.5, src: "assets/city/frontBuildings/tree_01.png"},
    {id: "tree_02", x: 395.39, y: 1285.01, w: 126.68, h: 169.5, src: "assets/city/frontBuildings/tree_02.png"},
    {id: "lamp_01", x: 1841.19, y: 1295.32, w: 46.77, h: 141.3, src: "assets/city/frontBuildings/lamp_01.png"},
    {id: "lamp_02", x: 839.74, y: 1277.7, w: 31.18, h: 160.42, src: "assets/city/frontBuildings/lamp_02.png"},
    {id: "fbg_01", x: 1521.76, y: 1233.98, w: 260.7, h: 202.98, src: "assets/city/frontBuildings/fbg_01.png"},
    {id: "fbg_02", x: 1192.17, y: 1203.72, w: 289.07, h: 233.23, src: "assets/city/frontBuildings/fbg_02.png"},
    {id: "fbg_03", x: 200.87, y: 1161.83, w: 179.92, h: 280.44, src: "assets/city/frontBuildings/fbg_03.png"},
    {id: "fbg_04", x: 17.58, y: 1286.87, w: 147.74, h: 150.1, src: "assets/city/frontBuildings/fbg_04.png"},
    {id: "bank_01", x: 619.65, y: 1344.03, w: 182.38, h: 92.93, src: "assets/city/frontBuildings/bank_01.png"}
]

const stickmanCharacteristics = [
    {"position": 45, "tolerance": 0, "color": "", "face": "neutral"},
    {"position": 50, "tolerance": 0, "color": "", "face": "neutral"}, 
    {"position": 55, "tolerance": 0, "color": "", "face": "neutral"},
]



const buildingElements = {}
const crowdElement = document.getElementById("crowd")
const citizenTemplate = document.getElementById("citizen-template")
const buildingOffsetY = 8;


function buildingLayer(buildingList, containerId){
    const layerContainer = document.getElementById(containerId)

    buildingList.forEach(building => {
        const buildingImg = document.createElement("img")
        buildingImg.className = "building";
        buildingImg.src = building.src;
        buildingImg.alt = "";
        buildingImg.style.left   = (building.x / frameWidth  * 100) + "%";
        buildingImg.style.top    = ((building.y + buildingOffsetY) / frameHeight * 100) + "%";
        buildingImg.style.width  = (building.w / frameWidth  * 100) + "%";
        buildingImg.style.height = (building.h / frameHeight * 100) + "%";
        layerContainer.appendChild(buildingImg);
        buildingElements[building.id] = buildingImg;
    });
}

function showBuildings(id, visibility){
    buildingElements[id].classList.toggle("hidden", !visibility)
}




function initDynamicBuildings(builidngList){
    builidngList.forEach(building => {
        buildingLayer([building], building.layer + "_layer");
        showBuildings(building.id, false);
    })
}

function getProgressionLevel(capital){
    let level = 0;
    if (capital <= 0.4) level = 1;
    
    else if (capital <= 0.7) level = 2;

    else if (capital > 0.7) level = 3;


   return level;
}


function getDamagesLevel(damages){
    if (damages <= 0.15) return 0;

    if (damages <= 0.4) return 1;

    else if (damages <= 0.7) return 2;

    return 3;
}


const replaceMap = {};
[...progressBuildings, ...ruinBuildings].forEach(b => {
    if (b.replace) replaceMap[b.id] = b.replace;
});
const ruinLevels = {};
ruinBuildings.forEach(r => { ruinLevels[r.id] = r.level; });

const progressIds = new Set(progressBuildings.map(b => b.id));

function getRootLot(id) {
    let current = id;
    while (replaceMap[current]) {
        current = replaceMap[current];
    }
    return current;
}

function hasUnbuiltProgressAncestor(id, activeProgress) {
    let current = replaceMap[id];
    while (current) {
        if (progressIds.has(current) && !activeProgress.has(current)) {
            return true;
        }
        current = replaceMap[current];
    }
    return false;
}

function updateCityBuilding(capital, damages){
    const damageLevel = getDamagesLevel(damages);
    const rawCapitalLevel = getProgressionLevel(capital);


    if (damageLevel < 2){
        unlockedCapitalLevel = rawCapitalLevel;
    } else {
        unlockedCapitalLevel = Math.min(unlockedCapitalLevel, rawCapitalLevel);
    }

    const effectiveCapitalLevel = damageLevel === 3 ? Math.max(1, unlockedCapitalLevel - 1) : unlockedCapitalLevel;

    
    [...backBuildings,...middleBuildings,...frontBuildings].forEach( element => showBuildings(element.id, true));

    progressBuildings.forEach(element => {showBuildings(element.id,false)});
    ruinBuildings.forEach(element => {showBuildings(element.id, false)});

    const activeProgress = new Set();
    const activeRuins = new Set();

    for (let level = 1; level <= effectiveCapitalLevel; level++){
        progressBuildings.filter(b => b.level == level).forEach(
            element => {
                if (element.replace && buildingElements[element.replace]){
                    showBuildings(element.replace, false);
                    activeProgress.delete(element.replace);
                }
                showBuildings(element.id,true);
                activeProgress.add(element.id);
            }
        )
    }
    
    for (let level = 1; level <= damageLevel; level++) {
        ruinBuildings.filter(b => b.level === level).forEach(building => {
            const rootLot = getRootLot(building.id);

            if (hasUnbuiltProgressAncestor(building.id, activeProgress)) {
                return;
            }

            if (building.replace && buildingElements[building.replace]) {
                showBuildings(building.replace, false);
            }

            activeProgress.forEach(progId => {
                if (getRootLot(progId) === rootLot) {
                    showBuildings(progId, false);
                    activeProgress.delete(progId);
                }
            });

            activeRuins.forEach(ruinId => {
                if (getRootLot(ruinId) === rootLot && ruinLevels[ruinId] < building.level) {
                    showBuildings(ruinId, false);
                    activeRuins.delete(ruinId);
                }
            });

            showBuildings(building.id, true);
            activeRuins.add(building.id);
        });
    }
}


function changeFaceReaction(stickman, localTrust){
    let face = "neutral";
    if (localTrust < 0.17) face = "sad";
    else if (localTrust > 0.25) face = "happy";

    stickman.face = face;
    if (stickman.element) {
        stickman.element.classList.remove("happy", "neutral", "sad");
        stickman.element.classList.add(face);
    }
}

function getHeadColor(localTrust){
    const t = Math.max(0, Math.min(1, localTrust));

    if (t < 0.17){
        const ratio = (0.17 - t) / 0.17;
        const hue = 28 - ratio * 28;
        const sat = 90 + ratio * 6;
        const light = 50 - ratio * 8;
        return `hsl(${hue.toFixed(0)}, ${sat.toFixed(0)}%, ${light.toFixed(0)}%)`;
    }

    if (t <= 0.23){
        return "hsl(215, 25%, 90%)";
    }

    const ratio = Math.min(1, (t - 0.23) / 0.37);
    const hue = 85 + ratio * 70;
    const sat = 78 + ratio * 10;
    const light = 50 - ratio * 10;
    return `hsl(${hue.toFixed(0)}, ${sat.toFixed(0)}%, ${light.toFixed(0)}%)`;
}

function changeStickmansColor(stickman,localTrust){
    const color = getHeadColor(localTrust);
    stickman.color = color;
    if (stickman.element){
        stickman.element.style.color = color;
    }
}


function dynamicStickmans(trust){
    stickmanCharacteristics.forEach(stickman => {
        const adjustedTrust = trust + stickman.tolerance;
        changeStickmansColor(stickman, adjustedTrust);
        changeFaceReaction(stickman, adjustedTrust);
    });
}

function defineTolerance(){
    return (Math.random() * 0.12) - 0.06;
}


function renderStickman(stickman) {
    if (stickman.tolerance === 0) {
        stickman.tolerance = defineTolerance();
    }
    const citizen = citizenTemplate.content.firstElementChild.cloneNode(true);
    citizen.style.left = stickman.position + "%";
    citizen.style.bottom = "2%";
    crowdElement.appendChild(citizen);
    stickman.element = citizen;
}

function drawStickmans(stickmanCharacteristics) {
    stickmanCharacteristics.forEach(stickman => renderStickman(stickman));
    dynamicStickmans(neutralTrust);
}

function growCrowd(completedRounds, currentTrust) {
    if (completedRounds === lastSpawnRound) return;
    if (completedRounds % 2 !== 0) return;
    if (extraCitizenPositions.length === 0) return;

    lastSpawnRound = completedRounds;

    const newStickman = {
        position: extraCitizenPositions.shift(),
        tolerance: 0,
        color: "",
        face: "neutral"
    };

    stickmanCharacteristics.push(newStickman);
    renderStickman(newStickman);
    dynamicStickmans(currentTrust);
}


buildingLayer(backBuildings, "back_layer");
buildingLayer(middleBuildings, "middle_layer");
buildingLayer(frontBuildings, "front_layer");
drawStickmans(stickmanCharacteristics);
initDynamicBuildings(progressBuildings);
initDynamicBuildings(ruinBuildings);