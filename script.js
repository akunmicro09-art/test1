const gift = document.getElementById("gift");
const content = document.getElementById("content");
const music = document.getElementById("music");

const letterBox = document.getElementById("letterBox");
const letterContent = document.getElementById("letterContent");

const albumIcon = document.getElementById("albumIcon");
const album = document.getElementById("album");
const closeAlbum = document.getElementById("closeAlbum");

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
const tapText = document.querySelector(".tap-text");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let opened = false;
let letterOpened = false;
let confettiPlayed = false;

function checkOrientation() {
  if (window.innerHeight > window.innerWidth) {
    document.getElementById("rotateWarning").style.display = "flex";
  } else {
    document.getElementById("rotateWarning").style.display = "none";
  }
}

window.addEventListener("load", checkOrientation);
window.addEventListener("resize", checkOrientation);
window.addEventListener("orientationchange", checkOrientation);

gift.addEventListener("click", () => {
  if (!opened) {
    gift.style.display = "none";
    content.classList.remove("hidden");
    music.play();
    opened = true;
  }
});

letterBox.addEventListener("click", () => {
  letterOpened = !letterOpened;

  if (letterOpened) {
    letterContent.classList.add("open");
    letterContent.classList.remove("hidden");

    if (!confettiPlayed) {
      startConfetti();
      confettiPlayed = true;
    }
  } else {
    letterContent.classList.remove("open");
  }
});

letterBox.addEventListener("click", () => {
  tapText.textContent = letterOpened ? "Tutup surat 💌" : "Buka surat 💌";
});

albumIcon.addEventListener("click", () => {
  album.classList.remove("hidden");
});

closeAlbum.addEventListener("click", () => {
  album.classList.add("hidden");
});

function createConfetti() {
  confetti = [];
  for (let i = 0; i < 120; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 10 + 5,
      color: [Math.floor(Math.random() * colors.length)]
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confetti.forEach(c => {
    ctx.beginPath();
    ctx.fillStyle = c.color;
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
  });
  updateConfetti();
}

function updateConfetti() {
  confetti.forEach(c => {
    c.y += c.d * 0.5;
    if (c.y > canvas.height) c.y = -10;
  });
}

function startConfetti() {
  createConfetti();
  const interval = setInterval(drawConfetti, 20);
  setTimeout(() => {
    clearInterval(interval);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 4000);
}