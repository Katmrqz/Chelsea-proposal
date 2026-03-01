// ======= QUICK CUSTOMIZE HERE =======
const CONFIG = {
  herName: "Chelsea Cabigting",
  yourName: "Katrina Marquez",
  musicSrc: "" // optional: "music.mp3"
};

// ======= ELEMENTS =======
const herNameEl = document.getElementById("herName");
const yourNameEl = document.getElementById("yourName");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeBtn");
const confettiBtn = document.getElementById("confettiBtn");
const modalTitle = document.getElementById("modalTitle");
const modalMsg = document.getElementById("modalMsg");

const musicBtn = document.getElementById("musicBtn");
const musicLabel = document.getElementById("musicLabel");
const bgMusic = document.getElementById("bgMusic");

// ======= INIT =======
herNameEl.textContent = CONFIG.herName;
yourNameEl.textContent = CONFIG.yourName;

// ======= GALLERY AUTO LOAD =======
(function loadGallery() {
  const tiles = document.querySelectorAll(".g");
  tiles.forEach((tile, idx) => {
    const n = idx + 1;
    const url = `images/${n}.jpg`;
    const img = new Image();
    img.onload = () => {
      tile.style.backgroundImage = `url('${url}')`;
      tile.style.backgroundSize = "cover";
      tile.style.backgroundPosition = "center";
    };
    img.src = url;
  });

  const main = document.getElementById("mainPhoto");
  const mainImg = new Image();
  mainImg.onload = () => {
    main.style.backgroundImage = `url('images/1.jpg')`;
    main.style.backgroundSize = "cover";
    main.style.backgroundPosition = "center";
  };
  mainImg.src = "images/1.jpg";
})();

// ======= MODAL =======
function openModal() {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// ======= CONFETTI (subtle) =======
function confettiBurst(count = 60) {
  for (let i = 0; i < count; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = `${Math.random() * window.innerWidth}px`;
    c.style.top = `${-20 - Math.random() * 40}px`;
    c.style.setProperty("--dx", `${(Math.random() - 0.5) * 220}px`);
    c.style.opacity = `${0.7 + Math.random() * 0.3}`;
    c.style.background = `hsl(${Math.random() * 360}, 90%, 70%)`;
    c.style.width = `${6 + Math.random() * 6}px`;
    c.style.height = `${10 + Math.random() * 14}px`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 2000);
  }
}

yesBtn.addEventListener("click", () => {
  modalTitle.textContent = "She said yes.";
  modalMsg.textContent = "Thank you for choosing me. I love you.";
  confettiBurst(70);
  openModal();
});

noBtn.addEventListener("click", () => {
  modalTitle.textContent = "Take your time.";
  modalMsg.textContent = "Whenever you’re ready — I’m here, and I’m choosing you.";
  openModal();
});

confettiBtn.addEventListener("click", () => confettiBurst(90));

window.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "y") confettiBurst(90);
});

// ======= MUSIC TOGGLE =======
(function initMusic(){
  if (CONFIG.musicSrc) bgMusic.src = CONFIG.musicSrc;

  let on = false;

  async function toggle() {
    on = !on;
    if (on) {
      try {
        await bgMusic.play();
        musicLabel.textContent = "Music: On";
      } catch {
        on = false;
        musicLabel.textContent = "Music: Off";
      }
    } else {
      bgMusic.pause();
      musicLabel.textContent = "Music: Off";
    }
  }

  musicBtn.addEventListener("click", toggle);
})();