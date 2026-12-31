
const snow = document.getElementById("snow");

// KAR YAĞIŞI
for (let i = 0; i < 70; i++) {
    const flake = document.createElement("div");

    flake.className = "snowflake";
    flake.textContent = "❄";

    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (8 + Math.random() * 12) + "px";
    flake.style.animationDuration = (5 + Math.random() * 10) + "s";
    flake.style.animationDelay = Math.random() * 10 + "s";

    snow.appendChild(flake);
}

// SAYFAYI KEŞFET
function startJourney() {
    document.getElementById("countdownSection")
        .scrollIntoView({ behavior: "smooth" });
}

// 2027 YILBAŞI GERİ SAYIMI
const newYear = new Date(2027, 0, 1, 0, 0, 0).getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = newYear - now;

    if (distance <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.getElementById("countdownMessage").textContent =
            "Mutlu yıllar! 2027 başladı. Yeni hikâyemiz şimdi başlıyor.";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// YILBAŞI DİLEKLERİ
const wishes = [
    "Yeni yılda hep mutlu olmanı, yüzünden gülümsemenin hiç eksik olmamasını diliyorum. Senin mutluluğun benim için çok değerli.",
    "Birlikte nice güzel anılar biriktirelim. Her yeni gün bize yeni bir mutluluk ve yeni bir hikâye getirsin.",
    "2027'de de birbirimize değer verelim, birbirimizi anlayalım ve her şeye rağmen güzel günleri birlikte yaşayalım. En güzel dileğim sensin."
];

function showWish(index) {
    const box = document.getElementById("wishBox");

    box.style.opacity = 0;
    box.style.transform = "translateY(10px)";

    setTimeout(() => {
        box.textContent = wishes[index];
        box.style.opacity = 1;
        box.style.transform = "translateY(0)";
    }, 300);
}

// HEDİYE KUTUSU
let giftOpened = false;

function openGift() {
    if (giftOpened) return;

    giftOpened = true;

    const gift = document.getElementById("gift");

    gift.classList.add("open");

    setTimeout(() => {
        gift.classList.add("hidden");

        document.getElementById("giftHint").textContent =
            "Kalbimden sana...";

        document.getElementById("giftMessage").classList.remove("hidden");
    }, 800);
}

// HAVAİ FİŞEK SİSTEMİ
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function firework(x, y) {
    const colors = ["#d8b66b", "#ff6f91", "#ffffff", "#a58aff"];

    for (let i = 0; i < 80; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 5;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 100,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life--;

        ctx.globalAlpha = Math.max(0, p.life / 100);
        ctx.fillStyle = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);
}

// YILBAŞI KUTLAMASI
let celebrationStarted = false;

function celebrate() {
    if (celebrationStarted) return;
    celebrationStarted = true;

    const text = document.getElementById("celebrationText");

    text.textContent =
        "2027'ye hoş geldik! Yeni yılın kutlu olsun sevgilim.";

    for (let i = 0; i < 12; i++) {
        setTimeout(() => {
            firework(
                Math.random() * canvas.width,
                Math.random() * canvas.height * 0.6
            );
        }, i * 350);
    }

    document.getElementById("final")
        .scrollIntoView({ behavior: "smooth" });

    createPhotoRush();
}

// FOTOĞRAFLARIN EKRANDAN GEÇİŞİ
function createPhotoRush() {
    const photoFile = "957869782_1213025784403024_1103275652548207628_n.jpg";

    // Her kutlamada rastgele 20-35 fotoğraf
    const photoCount = 20 + Math.floor(Math.random() * 16);

    for (let i = 0; i < photoCount; i++) {
        setTimeout(() => {
            const photo = document.createElement("img");

            photo.src = photoFile;
            photo.alt = "Birlikte güzel anılarımız";

            photo.style.position = "fixed";
            photo.style.width = (50 + Math.random() * 100) + "px";
            photo.style.height = "auto";
            photo.style.top = (5 + Math.random() * 85) + "vh";
            photo.style.zIndex = "9999";
            photo.style.pointerEvents = "none";
            photo.style.borderRadius = "12px";
            photo.style.border = "2px solid #d8b66b";
            photo.style.boxShadow = "0 0 20px #d8b66b80";

            // Rastgele sağdan veya soldan başlasın
            const fromLeft = Math.random() < 0.5;

            const startX = fromLeft
                ? -200
                : window.innerWidth + 200;

            const endX = fromLeft
                ? window.innerWidth + 200
                : -200;

            photo.style.left = startX + "px";

            document.body.appendChild(photo);

            const duration = 2500 + Math.random() * 2500;
            const rotation = (Math.random() - 0.5) * 50;

            photo.animate([
                {
                    transform: `translateX(0) rotate(${rotation}deg) scale(0.6)`,
                    opacity: 0
                },
                {
                    transform: `translateX(${(endX - startX) * 0.15}px) rotate(0deg) scale(1)`,
                    opacity: 1,
                    offset: 0.2
                },
                {
                    transform: `translateX(${endX - startX}px) rotate(${-rotation}deg) scale(0.8)`,
                    opacity: 0
                }
            ], {
                duration: duration,
                easing: "ease-in-out",
                fill: "forwards"
            });

            // Animasyon bitince fotoğraf silinsin
            setTimeout(() => {
                photo.remove();
            }, duration + 100);

            // Fotoğraf yüklenemezse bozuk görsel kalmasın
            photo.onerror = () => {
                photo.remove();
            };

        }, i * (100 + Math.random() * 180));
    }
}

// ANİMASYONLARI BAŞLAT
animateFireworks();
