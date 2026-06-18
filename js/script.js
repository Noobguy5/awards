document.addEventListener("DOMContentLoaded", () => {
    initAtmosphere();
    setupEventListeners();
});

// Audio API Context Fallback Synthesizer
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playFallbackSound(type) {
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (type === 'drumroll') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(75, audioCtx.currentTime);
            osc.frequency.linearRampToValueAtTime(135, audioCtx.currentTime + 2.2);
            gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
            gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 2.2);
            osc.start(); osc.stop(audioCtx.currentTime + 2.2);
        } else if (type === 'fanfare') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(349.23, audioCtx.currentTime); // F4
            osc.frequency.setValueAtTime(440.00, audioCtx.currentTime + 0.15); // A4
            osc.frequency.setValueAtTime(523.25, audioCtx.currentTime + 0.3); // C5
            osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.45); // E5
            gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 1.2);
            osc.start(); osc.stop(audioCtx.currentTime + 1.2);
        }
    } catch (e) { console.warn("Audio Context blocked or unsupported."); }
}

// 1. Ambient Floating Particles System
function initAtmosphere() {
    const container = document.getElementById("particles");
    const count = window.innerWidth < 768 ? 25 : 55;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement("div");
        particle.classList.add("gold-particle");
        const size = Math.random() * 3 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.animationDelay = `${Math.random() * 12}s`;
        particle.style.animationDuration = `${Math.random() * 6 + 8}s`;
        container.appendChild(particle);
    }
}

// 2. Linear Scene Presentation Director
let activeSceneIndex = 0;
const scenes = document.querySelectorAll(".scene");

function navigateToScene(index) {
    if (index >= scenes.length) return;
    const currentScene = scenes[activeSceneIndex];
    const nextScene = scenes[index];

    currentScene.classList.add("exit");
    setTimeout(() => {
        currentScene.classList.remove("active", "exit");
        nextScene.classList.remove("locked");
        nextScene.classList.add("active");
        activeSceneIndex = index;
    }, 1000);
}

// 3. Application Event Mapping
function setupEventListeners() {
    // Welcome Call to Action
    document.getElementById("startBtn").addEventListener("click", () => {
        document.getElementById("audioIntro").play().catch(() => {});
        navigateToScene(1);
    });

    // Standard Award Progression Buttons
    document.querySelectorAll(".next-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            navigateToScene(activeSceneIndex + 1);
        });
    });

    // Final Climax Activation
    document.getElementById("ultimateBtn").addEventListener("click", () => {
        triggerFlash();
        document.getElementById("audioApplause").play().catch(() => playFallbackSound('fanfare'));
        navigateToScene(10);
        triggerMassConfetti();
    });

    // Session Reset
    document.getElementById("replayBtn").addEventListener("click", () => {
        window.location.reload();
    });
}

// 4. Staged Winner Reveals (Envelope -> Card -> Navigation Display)
function revealWinner(awardNum) {
    const currentScene = document.querySelector(`[data-award="${awardNum}"]`);
    const envelope = currentScene.querySelector(".envelope");
    const envelopeWrapper = currentScene.querySelector(".envelope-wrapper");
    const revealContainer = currentScene.querySelector(".winner-reveal");
    const nextBtn = currentScene.querySelector(".next-btn");

    if (envelope.classList.contains("open")) return;

    // A. Start Audio Experience
    document.getElementById("audioDrum").play().catch(() => playFallbackSound('drumroll'));
    envelope.classList.add("open");

    // B. Let Letter Slide Completely clear of envelope body
    setTimeout(() => {
        triggerFlash();
        envelopeWrapper.style.display = "none";
        revealContainer.classList.add("show");
        
        document.getElementById("audioFanfare").play().catch(() => playFallbackSound('fanfare'));

        // C. Gracefully reveal navigation controls safely below frame
        setTimeout(() => {
            nextBtn.style.display = "block";
            setTimeout(() => nextBtn.style.opacity = "1", 50);
        }, 800);

    }, 1800);
}

// 5. Special Effects Engine
function triggerFlash() {
    const flash = document.getElementById("flashOverlay");
    flash.classList.add("flash-active");
    setTimeout(() => flash.classList.remove("flash-active"), 500);
}

function triggerMassConfetti() {
    const body = document.body;
    for (let i = 0; i < 120; i++) {
        const piece = document.createElement("div");
        piece.classList.add("gold-particle");
        piece.style.width = `${Math.random() * 8 + 4}px`;
        piece.style.height = `${Math.random() * 8 + 4}px`;
        piece.style.left = `${Math.random() * 100}vw`;
        piece.style.top = `${Math.random() * -20}px`;
        piece.style.animation = `floatParticle ${Math.random() * 3 + 4}s reverse infinite linear`;
        piece.style.opacity = Math.random();
        body.appendChild(piece);
        setTimeout(() => piece.remove(), 6000);
    }
}