
// ==========================================
// ANANDANA'S BIRTHDAY WEBSITE
// Main JavaScript
// ==========================================

// SCREEN ELEMENTS
const homeScreen = document.getElementById("homeScreen");
const giftScreen = document.getElementById("giftScreen");
const noScreen = document.getElementById("noScreen");
const yesScreen = document.getElementById("yesScreen");
const penguinScreen = document.getElementById("penguinScreen");
const revealScreen = document.getElementById("revealScreen");
const cakeScreen = document.getElementById("cakeScreen");
const memoryScreen = document.getElementById("memoryScreen");
const memoryButton = document.getElementById("memoryButton");

// NEW GIFT SCREEN ELEMENTS
const giftLetterScreen = document.getElementById("giftLetterScreen");
const openGiftButton = document.getElementById("openGiftButton");
const giftBoxButton = document.getElementById("giftBoxButton");
const letterPaper = document.getElementById("letterPaper");
const giftHint = document.getElementById("giftHint");
const birthdayLetterText = document.getElementById("birthdayLetterText");
const giftBackButton = document.getElementById("giftBackButton");

// ALL SCREENS
const allScreens = [
    homeScreen,
    giftScreen,
    noScreen,
    yesScreen,
    penguinScreen,
    revealScreen,
    cakeScreen,
    memoryScreen,
    giftLetterScreen
];

// SCREEN NAVIGATION
function showScreen(screenToShow) {
    allScreens.forEach(screen => {
        if (screen) {
            screen.hidden = screen !== screenToShow;
        }
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ==========================================
// NAVIGATION
// ==========================================

document.getElementById("startButton").addEventListener("click", () => {
    showScreen(giftScreen);
});

document.getElementById("noButton").addEventListener("click", () => {
    showScreen(noScreen);
});

document.getElementById("retryButton").addEventListener("click", () => {
    showScreen(giftScreen);
});

document.getElementById("yesButton").addEventListener("click", () => {
    showScreen(yesScreen);
});

document.getElementById("surpriseButton").addEventListener("click", () => {
    showScreen(penguinScreen);
});

// ==========================================
// THREE PENGUIN SURPRISES
// ==========================================

const surprises = {
    letter: {
        emoji: "💌",
        eyebrow: "GOOFY has leaved this letter for you",
        title: "JUST FOR<br><span>YOU</span>",
        message: `Dear MOTU,

First of all, HAPPY BIRTHDAY! ❤️

I honestly don't know how to put everything into words, but I hope you know how special you are to me.

You have this little way of making ordinary days feel better. Even the smallest conversations, random laughs and silly moments become memories I genuinely treasure.

I hope you never stop being the person you are. Keep being your crazy, adorable self. Keep chasing your dreams, laughing loudly and making beautiful memories.

And whenever life gets a little difficult, remember that you deserve happiness, kindness and all the beautiful things this world has to offer.

Thank you for being YOU.

Happy Birthday once again, Anandana. Here's to many more memories, laughs and silly adventures!

With lots of love,
YOUR GOOFY ♡`
    },

    reminder: {
        emoji: "🌷",
        eyebrow: "something I want you to remember",
        title: "YOU ARE<br><span>AMAZING!</span>",
        message: `Hey Anandana!

A few little reminders:

♡ You are more special than you realise.

♡ Your smile can make an ordinary day brighter.

♡ You don't have to be perfect to be wonderful.

♡ Your dreams matter, and I hope you chase every single one of them.

♡ Never change the beautiful little things that make you YOU.

And most importantly...

PLEASE NEVER FORGET TO SMILE!

The world is a little more beautiful with you in it. ♡`
    },

    hug: {
        emoji: "🐧🫂",
        eyebrow: "a special delivery for you",
        title: "BIGGEST<br><span>HUG EVER!</span>",
        message: `WARNING: EXTREMELY CUTE PENGUIN HUG INCOMING!

🐧💗

Imagine this tiny penguin waddling towards you with its little arms wide open...

And then...

THE BIGGEST BIRTHDAY HUG!

May your day be full of happiness, warm moments, unexpected surprises and endless laughter.

Sending you a thousand virtual hugs!

HAPPY BIRTHDAY, ANANDANA! ♡

— GOOFY`
    }
};

// OPEN A PENGUIN SURPRISE
document.querySelectorAll(".penguin-card").forEach(card => {
    card.addEventListener("click", () => {
        const surprise = surprises[card.dataset.surprise];

        if (!surprise) return;

        document.getElementById("revealEmoji").textContent = surprise.emoji;
        document.getElementById("revealEyebrow").textContent = surprise.eyebrow;
        document.getElementById("revealTitle").innerHTML = surprise.title;
        document.getElementById("revealMessage").textContent = surprise.message;

        const emoji = document.getElementById("revealEmoji");
        emoji.classList.remove("hugging");

        if (card.dataset.surprise === "hug") {
            emoji.classList.add("hugging");
        }

        showScreen(revealScreen);
    });
});

// BACK TO PENGUINS
document.getElementById("backButton").addEventListener("click", () => {
    showScreen(penguinScreen);
});

// ==========================================
// CAKE SCREEN ELEMENTS
// ==========================================

const micButton = document.getElementById("micButton");
const micButtonText = document.getElementById("micButtonText");
const micStatus = document.getElementById("micStatus");
const manualBlowButton = document.getElementById("manualBlowButton");
const cakeAgainButton = document.getElementById("cakeAgainButton");

let audioContext = null;
let microphoneStream = null;
let animationFrame = null;
let isBlown = false;
let loudSoundStart = null;

// NEW: GIFT BUTTON TIMER
let giftPromptTimer = null;

// ==========================================
// STOP MICROPHONE
// ==========================================

function stopMicrophone() {
    if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
    }

    if (microphoneStream) {
        microphoneStream.getTracks().forEach(track => track.stop());
        microphoneStream = null;
    }

    if (audioContext) {
        const oldAudioContext = audioContext;
        audioContext = null;

        if (oldAudioContext.state !== "closed") {
            oldAudioContext.close().catch(error => {
                console.log("Audio context cleanup:", error);
            });
        }
    }

    loudSoundStart = null;
}

// ==========================================
// RESET CAKE AND GIFT
// ==========================================

function resetCake() {

    // Hide existing buttons
    memoryButton.hidden = true;
    openGiftButton.hidden = true;

    // Cancel pending gift button timer
    if (giftPromptTimer !== null) {
        clearTimeout(giftPromptTimer);
        giftPromptTimer = null;
    }

    // Reset gift box
    giftBoxButton.classList.remove("opened");
    giftBoxButton.disabled = false;
    giftBoxButton.setAttribute("aria-expanded", "false");

    // Hide letter
    letterPaper.hidden = true;

    giftHint.textContent =
        "I saved something special for you. Tap to open it!";

    stopMicrophone();

    isBlown = false;

    // Restore candle flames
    ["flame1", "flame2", "flame3"].forEach(id => {
        document.getElementById(id).classList.remove("blown-out");
    });

    // Hide birthday celebration
    document.getElementById("birthdayBackdrop").hidden = true;
    document.getElementById("balloonContainer").innerHTML = "";

    // Restore microphone controls
    micButton.hidden = false;
    micButton.disabled = false;
    micButtonText.textContent = "ENABLE MICROPHONE 🎤";

    manualBlowButton.hidden = false;
    cakeAgainButton.hidden = true;

    micStatus.textContent =
        "Allow microphone access, then blow gently towards it.";
}

// ==========================================
// OPEN CAKE PAGE
// ==========================================

document.getElementById("cakeButton").addEventListener("click", () => {
    resetCake();
    showScreen(cakeScreen);
});

// ==========================================
// BLOW CANDLES
// ==========================================

function blowCandles() {
    if (isBlown) return;

    isBlown = true;
    stopMicrophone();

    // Blow out candles one by one
    ["flame1", "flame2", "flame3"].forEach((id, index) => {
        setTimeout(() => {
            document.getElementById(id).classList.add("blown-out");
        }, index * 180);
    });

    micStatus.textContent = "WISH GRANTED! HAPPY BIRTHDAY ANANDANA! 🎉";

    micButton.hidden = true;
    manualBlowButton.hidden = true;

    cakeAgainButton.hidden = false;
    memoryButton.hidden = false;

    // SHOW BIRTHDAY BACKDROP
    document.getElementById("birthdayBackdrop").hidden = false;

    // LAUNCH BALLOONS
    setTimeout(createBalloons, 500);

    // NEW: SHOW GIFT BUTTON AFTER CELEBRATION
    if (giftPromptTimer !== null) {
        clearTimeout(giftPromptTimer);
    }

    giftPromptTimer = setTimeout(() => {
        if (isBlown && !cakeScreen.hidden) {
            openGiftButton.hidden = false;
        }

        giftPromptTimer = null;
    }, 2500);
}

// ==========================================
// CREATE FLYING BALLOONS
// ==========================================

function createBalloons() {
    const container = document.getElementById("balloonContainer");
    container.innerHTML = "";

    const balloonColors = [
        "#e87988",
        "#f3c65d",
        "#88a78b",
        "#9d91c5",
        "#efad78",
        "#85b9c7",
        "#e9a8c2"
    ];

    for (let i = 0; i < 18; i++) {
        const balloon = document.createElement("div");
        balloon.className = "balloon";

        balloon.style.left = `${Math.random() * 94}%`;

        balloon.style.backgroundColor =
            balloonColors[i % balloonColors.length];

        balloon.style.setProperty(
            "--duration",
            `${5 + Math.random() * 4}s`
        );

        balloon.style.setProperty(
            "--delay",
            `${Math.random() * 2}s`
        );

        container.appendChild(balloon);
    }
}

// ==========================================
// MICROPHONE - IPHONE SAFARI + ANDROID CHROME
// ==========================================

async function startMicrophone() {
    if (isBlown || microphoneStream) return;

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia ||
        !AudioContextClass
    ) {
        micStatus.textContent =
            "Microphone unavailable. Please use the manual button instead.";
        return;
    }

    try {
        micButton.disabled = true;
        micButtonText.textContent = "STARTING MICROPHONE...";
        micStatus.textContent = "Please allow microphone access.";

        audioContext = new AudioContextClass();

        const resumePromise = audioContext.resume();

        microphoneStream = await navigator.mediaDevices.getUserMedia({
            audio: {
                echoCancellation: false,
                noiseSuppression: false,
                autoGainControl: false
            },
            video: false
        });

        await resumePromise;

        if (audioContext.state !== "running") {
            await audioContext.resume();
        }

        const source =
            audioContext.createMediaStreamSource(microphoneStream);

        const analyser = audioContext.createAnalyser();

        analyser.fftSize = 2048;
        source.connect(analyser);

        const samples = new Uint8Array(analyser.fftSize);

        loudSoundStart = null;

        micButtonText.textContent = "MICROPHONE IS ON 🎤";
        micButton.disabled = false;

        micStatus.textContent =
            "Now blow gently towards your microphone!";

        function detectBlow() {
            if (
                isBlown ||
                !audioContext ||
                audioContext.state !== "running"
            ) {
                return;
            }

            analyser.getByteTimeDomainData(samples);

            let sum = 0;

            for (let i = 0; i < samples.length; i++) {
                const normalized = (samples[i] - 128) / 128;
                sum += normalized * normalized;
            }

            const volume = Math.sqrt(sum / samples.length);

            if (volume > 0.065) {
                if (loudSoundStart === null) {
                    loudSoundStart = Date.now();
                }

                if (Date.now() - loudSoundStart > 550) {
                    blowCandles();
                    return;
                }
            } else {
                loudSoundStart = null;
            }

            animationFrame = requestAnimationFrame(detectBlow);
        }

        detectBlow();

    } catch (error) {
        console.error("Microphone error:", error);

        if (microphoneStream) {
            microphoneStream.getTracks().forEach(track => track.stop());
            microphoneStream = null;
        }

        if (audioContext) {
            const oldAudioContext = audioContext;
            audioContext = null;

            if (oldAudioContext.state !== "closed") {
                await oldAudioContext.close().catch(() => {});
            }
        }

        loudSoundStart = null;

        micButton.disabled = false;
        micButtonText.textContent = "TRY MICROPHONE AGAIN 🎤";

        micStatus.textContent =
            "Microphone access unavailable. Allow permission or use the manual button.";
    }
}

// MICROPHONE BUTTON
micButton.addEventListener("click", startMicrophone);

// MANUAL CANDLE-BLOWING BUTTON
manualBlowButton.addEventListener("click", blowCandles);

// CELEBRATE AGAIN
cakeAgainButton.addEventListener("click", resetCake);

// CLEAN UP MICROPHONE WHEN PAGE CLOSES
window.addEventListener("pagehide", stopMicrophone);

// ==========================================
// MEMORY PATHWAY
// ==========================================

memoryButton.addEventListener("click", () => {
    showScreen(memoryScreen);
});

document.getElementById("memoryBackButton").addEventListener("click", () => {
    showScreen(cakeScreen);
});

// ==========================================
// NEW: FINAL GIFT AND LETTER
// ==========================================

// OPEN GIFT SCREEN
openGiftButton.addEventListener("click", () => {
    if (!isBlown) return;

    showScreen(giftLetterScreen);
});

// OPEN GIFT BOX
giftBoxButton.addEventListener("click", () => {
    if (giftBoxButton.disabled) return;

    giftBoxButton.disabled = true;
    giftBoxButton.classList.add("opened");
    giftBoxButton.setAttribute("aria-expanded", "true");

    giftHint.textContent =
        "A little piece of my heart, just for you...";

    setTimeout(() => {
        letterPaper.hidden = false;
        giftHint.textContent = "I hope this makes you smile ♡";
    }, 750);
});

// THE BIRTHDAY LETTER
birthdayLetterText.textContent = `Happy Birthday to my favorite human in the entire universe 🪐❤️

Honestly, mere paas words kam pad jayenge to describe how much you mean to me, but I’ll try my best 📖💌.

Jab se tum meri life mein aaye ho, everything just feels so much more cinematic and "right" 🎞️✨.

Tum sirf mere boyfriend nahi ho, tum meri wo "safe place" ho jahan main sukoon se apni saari baatein share kar sakti hoon ☕🏡.

I still cherish every small memory we’ve built 🕯️🕰️—from our random deep talks to those silly fights where we ended up laughing anyway 🌊🤍.

Tumhara wo mujhe tease karna 🤏😜 aur phir utne hi pyaar se manana, it’s these little things that make me fall for you every single day over again 🎀🎀.

I know main kabhi kabhi bohot ziddi ho jati hoon 🎀🙈, but thank you for being my constant and for always staying patient with me ⚓🧸.

Aaj tumhara din hai and I want the universe to bring you all the magic you deserve 🌌🌙.

Main chahti hoon ki tum hamesha aise hi haste raho, kyunki tumhari smile hi meri favorite view hai 📸🎞️.

May this year be a beautiful chapter filled with growth, peace, and endless love 🌿🕊️.

You deserve the world and so much more 🌍💫.

Cheers to the one who handles my drama with so much grace 🥂🧸.

Happy Birthday, baby 🎂🌊

I love you more than words can ever truly capture 🌹🖤... ab jaldi se milo, birthday celebrations are waiting! 🥂🎀✨🧺`;

// BACK TO CAKE CELEBRATION
giftBackButton.addEventListener("click", () => {
    showScreen(cakeScreen);
});
