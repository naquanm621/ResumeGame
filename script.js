
// 1. INITIAL STATE (The Source of Truth)
let resumeState = {
    name: "Naquan",
    hair: "Short",
    role: "User",
    backend: 40,
    ai: 10,
    status: "INITIALIZING"
};

// 2. INITIALIZE JOURNEY
function startJourney() {
    const nameInput = document.getElementById('user-input');
    if (!nameInput.value) {
        alert("ACCESS DENIED: Enter Username");
        return;
    }

    resumeState.name = nameInput.value;
    document.getElementById('display-name').innerText = resumeState.name;
    
    document.getElementById('intro-screen').classList.add('hidden');
    document.getElementById('journey-container').classList.remove('hidden');
    
    updateDataStream();
    console.log("System Initialized for: " + resumeState.name);
}

// 3. ASSET TOGGLING (The "Bobby" Evolution)
function toggleAsset(type) {
    if (type === 'hair') {
        if (resumeState.hair === "Short") {
            resumeState.hair = "Long_Braids";
            resumeState.backend = 92;
            resumeState.ai = 90;
            resumeState.status = "ARCHITECT_MODE_ACTIVE";
            document.getElementById('stick-man').classList.add('man-sprite');
        } else {
            resumeState.hair = "Short";
            resumeState.status = "STANDARD_MODE";
            document.getElementById('stick-man').classList.remove('man-sprite');
        }
    }
    updateDataStream();
}

// 4. THE SCROLL ENGINE (HUD + Bobbing + Transformation)
const container = document.getElementById('journey-container');
const man = document.getElementById('stick-man');
const hud = document.getElementById('terminal-hud');

container.addEventListener('scroll', () => {
    let scrollPos = container.scrollLeft;

    // Bobbing Animation (Walking Effect)
    const bob = Math.sin(scrollPos / 20) * 5;
    man.style.bottom = (100 + bob) + "px";

    // HUD Dynamic Updates
    if (scrollPos < 1000) {
        hud.innerHTML = `<p>>> STATUS: START</p><p>>> USER: ${resumeState.name}</p>`;
    } else if (scrollPos >= 1000 && scrollPos < 2800) {
        hud.innerHTML = "<p>>> STATUS: GAINING_XP</p><p>>> ZONE: CONSTRUCTION_FOUNDATION</p>";
    } else if (scrollPos >= 2800) {
        hud.innerHTML = "<p>>> STATUS: EVOLVED</p><p>>> ROLE: BACKEND_ARCHITECT</p>";
        // Automatic transformation if they haven't toggled it
        man.classList.add('man-sprite');
        man.style.transform = 'translateX(-50%) scale(1.2)';
    }

    // Live update of the JSON window if it's visible
    updateDataStream();
});

// 5. THE TERMINAL UPDATER
function updateDataStream() {
    const stream = document.getElementById('json-output'); // Matches your HTML ID
    if(stream) {
        stream.innerText = JSON.stringify(resumeState, null, 2);
    }
}