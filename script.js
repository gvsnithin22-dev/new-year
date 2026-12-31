// ==================================
// 1. CREATE MAGICAL STARS
// ==================================

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 120; i++) {
    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDelay = Math.random() * 3 + "s";

    starsContainer.appendChild(star);
}


// ==================================
// 2. NEW YEAR COUNTDOWN
// ==================================

const newYear = new Date(2027, 0, 1, 0, 0, 0).getTime();

function updateCountdown() {

    const now = Date.now();
    const difference = newYear - now;

    if (difference <= 0) {

        document.querySelector(".countdown-title").textContent =
            "🎉 HAPPY NEW YEAR 2027! 🎉";

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);


// ==================================
// 3. SURPRISE WISH REVEAL
// ==================================

const surpriseBtn = document.getElementById("surpriseBtn");

const wishSection = document.getElementById("wishSection");

surpriseBtn.addEventListener("click", function () {

    wishSection.classList.toggle("hidden");

    if (!wishSection.classList.contains("hidden")) {

        surpriseBtn.textContent = "✨ Hide Surprise ✨";

        wishSection.scrollIntoView({
            behavior: "smooth"
        });

        // Start a fireworks burst
        for (let i = 0; i < 5; i++) {
            setTimeout(createFirework, i * 350);
        }

    } else {

        surpriseBtn.textContent =
            "✨ Open Your New Year Surprise ✨";
    }
});


// ==================================
// 4. BACKGROUND MUSIC
// ==================================

const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

let musicPlaying = false;

musicBtn.addEventListener("click", async function () {

    if (!musicPlaying) {

        try {
            await music.play();

            musicPlaying = true;
            musicBtn.textContent = "♫ Pause Music";

        } catch (error) {

            musicBtn.textContent = "Music unavailable";
            console.log("Music could not play:", error);
        }

    } else {

        music.pause();

        musicPlaying = false;

        musicBtn.textContent = "♫ Play Music";
    }
});


// ==================================
// 5. FIREWORKS ANIMATION
// ==================================

const canvas = document.getElementById("fireworks");

const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    const ratio = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


function createFirework() {

    const x = Math.random() * window.innerWidth;

    const y = Math.random() * window.innerHeight * 0.65;

    const colors = [
        "#ffd166",
        "#ff66c4",
        "#8be9fd",
        "#ffffff",
        "#b98cff"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 65; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 4 + 1.5;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,

            color: color,

            size: Math.random() * 2.5 + 1

        });
    }
}


function animateFireworks() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach((particle, index) => {

        particle.x += particle.vx;

        particle.y += particle.vy;

        particle.vy += 0.025;

        particle.alpha -= 0.012;

        ctx.globalAlpha = Math.max(0, particle.alpha);

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);
}

animateFireworks();


// Automatically create fireworks

setInterval(function () {

    if (Math.random() > 0.25) {
        createFirework();
    }

}, 1200);