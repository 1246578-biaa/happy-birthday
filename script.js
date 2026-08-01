// ===============================
// Konfigurasi Slide Gambar & Pesan Pop-up
// ===============================
const slides = [
    {
        image: "sekian.jpg", // Foto ke-1
        text: "SEKIAN DARI ADIK ANDA YANG PALING KIYOWOO ❤️"
    },
    {
        image: "hadiah.jpg", // Foto ke-2 
        text: "INI KADONYA"
    },
    {
        image: "kaya.jpg", // Foto ke-3 
        text: " CANDA HADIAH MENYUSUL HIHI"
    }
];

let currentSlide = 0;

// ===============================
// Konfigurasi Pesan Melayang
// ===============================
const messages = [
    "Semoga panjang umur ❤️",
    "Semoga sehat selalu 🌸",
    "Semoga semua impianmu cepat tercapai 💖",
    "Semoga bahagia setiap hari 🥰",
    "Semoga sukses selalu ✨",
    "Jangan lupa tersenyum 😊",
    "Tetap menjadi orang baik 🤍",
    "Semoga rezekimu lancar 🌷",
    "Selamat menikmati hari spesialmu 🎉",
    "Thank you for being the best sister ever, and for all the things you have done for me",
    "loppp yuuu"
];

// Mengambil Elemen HTML
const stars = document.getElementById("stars");
const hearts = document.getElementById("hearts");
const floatingMessages = document.getElementById("floatingMessages");
const button = document.getElementById("openBtn");

const welcomeScreen = document.getElementById("welcomeScreen");
const startBtn = document.getElementById("startBtn");

const popupModal = document.getElementById("popupModal");
const closeBtn = document.getElementById("closeBtn");

const carouselImg = document.getElementById("carouselImg");
const carouselText = document.getElementById("carouselText");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dots = document.querySelectorAll(".dot");

// ===============================
// 1. Layar Pembuka Hitam
// ===============================
startBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("hidden");
});

// ===============================
// 2. Logika Pop-up & Carousel Slide
// ===============================
function updateSlide(index) {
    carouselImg.src = slides[index].image;
    carouselText.textContent = slides[index].text;

    dots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function openModal() {
    currentSlide = 0;
    updateSlide(currentSlide);
    popupModal.style.display = "flex";
}

nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide(currentSlide);
});

prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlide(currentSlide);
});

// Tutup pop-up saat tombol (X) diklik
closeBtn.addEventListener("click", () => {
    popupModal.style.display = "none";
});

// Tutup pop-up saat mengklik luar area kotak
window.addEventListener("click", (event) => {
    if (event.target === popupModal) {
        popupModal.style.display = "none";
    }
});

// ===============================
// 3. Membuat Bintang
// ===============================
function createStars() {
    for (let i = 0; i < 120; i++) {
        const star = document.createElement("div");
        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 3 + "s";
        star.style.opacity = Math.random();
        stars.appendChild(star);
    }
}
createStars();

// ===============================
// 4. Love Terbang
// ===============================
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = ["❤", "💖", "💕", "💗", "💝"][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "0px";
    heart.style.fontSize = (18 + Math.random() * 20) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";
    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}
setInterval(createHeart, 350);

// ===============================
// 5. Pesan Melayang
// ===============================
function createMessage() {
    const text = document.createElement("div");
    text.className = "message";
    text.innerHTML = messages[Math.floor(Math.random() * messages.length)];
    text.style.left = Math.random() * (window.innerWidth - 250) + "px";
    text.style.bottom = "0px";
    text.style.fontSize = (18 + Math.random() * 18) + "px";
    text.style.animationDuration = (6 + Math.random() * 5) + "s";
    floatingMessages.appendChild(text);

    setTimeout(() => {
        text.remove();
    }, 11000);
}

// ===============================
// 6. Tombol Buka Pesan & Timer 15 Detik
// ===============================
button.addEventListener("click", function () {
    button.style.display = "none";

    // Jalankan efek meledak/confetti
    confetti();

    // Munculkan pesan melayang beruntun
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createMessage();
        }, i * 200);
    }
    setInterval(createMessage, 500);

    // Otomatis memunculkan Pop-Up setelah 15 detik
    setTimeout(() => {
        openModal();
    }, 15000);
});

// ===============================
// 7. Kelopak Bunga Jatuh
// ===============================
function createPetal() {
    const petal = document.createElement("div");
    petal.innerHTML = "🌸";
    petal.style.position = "absolute";
    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.top = "-50px";
    petal.style.fontSize = (15 + Math.random() * 15) + "px";
    petal.style.opacity = Math.random();
    petal.style.pointerEvents = "none";
    petal.style.animation = `petalFall ${5 + Math.random() * 5}s linear forwards`;
    document.body.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 10000);
}
setInterval(createPetal, 800);

// Style Animasi Kelopak Jatuh
const style = document.createElement("style");
style.innerHTML = `
@keyframes petalFall{
    0%{ transform: translateY(-50px) rotate(0deg); opacity:1; }
    100%{ transform: translateY(110vh) translateX(${Math.random()*200-100}px) rotate(720deg); opacity:0; }
}
`;
document.head.appendChild(style);

// ===============================
// 8. Efek Glow Title
// ===============================
setInterval(() => {
    const title = document.querySelector(".hero h1");
    if (title) {
        title.style.transform = "scale(1.03)";
        setTimeout(() => {
            title.style.transform = "scale(1)";
        }, 700);
    }
}, 1500);

// ===============================
// 9. Efek Confetti (Meledak)
// ===============================
function confetti() {
    const colors = ["#ff5ca8", "#ffd93d", "#6effb2", "#ffffff", "#87cefa"];

    for (let i = 0; i < 70; i++) {
        const dot = document.createElement("div");
        dot.style.position = "absolute";
        dot.style.width = "8px";
        dot.style.height = "8px";
        dot.style.borderRadius = "50%";
        dot.style.left = "50%";
        dot.style.top = "35%";
        dot.style.background = colors[Math.floor(Math.random() * colors.length)];
        dot.style.pointerEvents = "none";
        dot.style.transition = "2s";
        document.body.appendChild(dot);

        setTimeout(() => {
            dot.style.transform = `translate(${Math.random()*800-400}px,${Math.random()*600-300}px)`;
            dot.style.opacity = 0;
        }, 20);

        setTimeout(() => {
            dot.remove();
        }, 2200);
    }
}