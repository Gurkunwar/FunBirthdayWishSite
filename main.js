let confettiActive = false;
let balloonCount = 0;
let partyMode = false;

const catGifs = [
  "https://media.tenor.com/adLokhFRSiQAAAAm/kasper-dancing.webp",
  "https://media.tenor.com/g485TTq4thoAAAAm/cat-cat-dance.webp",
  "https://media.tenor.com/PfiuP87QTQUAAAAM/cat-orange-cat.gif",
  "https://media.tenor.com/ziky0pQTVYUAAAAM/little-cute.gif",
  "https://media.tenor.com/1MWH-5Zsek4AAAAM/tsissotuff-n1ghttcat.gif",
  "https://media.tenor.com/IvMj_IDQHzoAAAAM/kenjou-cat.gif",
  "https://media.tenor.com/13MO7LUAShwAAAAM/fadding-cat.gif",
  "https://media.tenor.com/1iAVFPYlbewAAAAM/loh-lohzinha.gif",
  "https://media.tenor.com/puUv7RE7AqMAAAAm/uiiaiuiiao-uia.webp",
  "https://media.tenor.com/sXmsX6nJbEoAAAAm/cat-kenneduck.webp",
];

function titleClick() {
  const title = document.querySelector(".birthday-title");
  title.style.animation = "rainbow 0.5s ease-in-out";
  createSparkles(5);

  setTimeout(() => {
    title.style.animation = "bounce 2s ease-in-out infinite";
  }, 500);
}

function blowCandles() {
  const flames = document.querySelectorAll(".flame");
  flames.forEach((flame, index) => {
    setTimeout(() => {
      flame.style.opacity = "0";
      flame.style.transform = "scale(0)";
    }, index * 200);
  });

  setTimeout(() => {
    createConfetti();
    showMessage("🎉 Make a Wish! 🎉");

    setTimeout(() => {
      flames.forEach((flame) => {
        flame.style.opacity = "1";
        flame.style.transform = "scale(1)";
      });
    }, 3000);
  }, 800);
}

function createConfetti() {
  if (confettiActive) return;
  confettiActive = true;

  const colors = [
    "#ff6b6b",
    "#4ecdc4",
    "#45b7d1",
    "#feca57",
    "#a55eea",
    "#26de81",
  ];

  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 2 + "s";
      document.body.appendChild(confetti);

      setTimeout(() => {
        confetti.remove();
      }, 3000);
    }, i * 50);
  }

  setTimeout(() => {
    confettiActive = false;
  }, 3000);
}

function releaseBalloons() {
  const colors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#feca57", "#a55eea"];

  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      const balloon = document.createElement("div");
      balloon.className = "balloon";
      balloon.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];
      balloon.style.left = Math.random() * 90 + "vw";
      balloon.style.bottom = "-100px";
      balloon.style.animationDuration = 3 + Math.random() * 2 + "s";
      document.body.appendChild(balloon);

      setTimeout(() => {
        balloon.style.transition = "bottom 4s ease-out";
        balloon.style.bottom = "100vh";
      }, 100);

      setTimeout(() => {
        balloon.remove();
      }, 4500);
    }, i * 300);
  }
}

function startParty() {
  partyMode = !partyMode;
  const button = document.querySelector(".music-btn");

  if (partyMode) {
    button.textContent = "🎵 Stop Party!";
    document.body.style.animation = "gradientShift 0.5s ease infinite";
    createConfetti();
    releaseBalloons();
    const title = document.querySelector(".birthday-title");
    title.style.animation = "rainbow 1s ease-in-out infinite";
  } else {
    button.textContent = "🎵 Party Mode!";
    document.body.style.animation = "gradientShift 8s ease infinite";
    const title = document.querySelector(".birthday-title");
    title.style.animation = "bounce 2s ease-in-out infinite";
  }
}

function showSurprise() {
  createSparkles(10);
  createConfetti();

  const gifCount = 4;
  const gifMaxSize = 200;

  for (let i = 0; i < gifCount; i++) {
    const randomGifUrl = catGifs[Math.floor(Math.random() * catGifs.length)];

    const gif = document.createElement("img");
    gif.src = randomGifUrl;
    gif.className = "surprise-gif";

    let top = Math.random() * (window.innerHeight - gifMaxSize);
    let left = Math.random() * (window.innerWidth - gifMaxSize);

    gif.style.top = `${top}px`;
    gif.style.left = `${left}px`;

    document.body.appendChild(gif);

    setTimeout(() => {
      gif.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      gif.style.opacity = "0";
      gif.style.transform = "scale(0.5)";
      setTimeout(() => gif.remove(), 500);
    }, 6000);
  }
}

function createSparkles(count) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const sparkle = document.createElement("div");
      sparkle.className = "sparkle";
      sparkle.textContent = "✨";
      sparkle.style.left = Math.random() * 100 + "vw";
      sparkle.style.top = Math.random() * 100 + "vh";
      sparkle.style.animationDelay = Math.random() * 1 + "s";
      document.body.appendChild(sparkle);

      setTimeout(() => {
        sparkle.remove();
      }, 2000);
    }, i * 100);
  }
}

function showMessage(text) {
  const messageBox = document.querySelector(".message-box");
  const originalText = messageBox.querySelector(".message-text").innerHTML;

  messageBox.querySelector(".message-text").innerHTML = text;

  setTimeout(() => {
    messageBox.querySelector(".message-text").innerHTML = originalText;
  }, 3000);
}

setTimeout(() => {
  createSparkles(3);
}, 1000);

document.querySelectorAll(".dancing-emoji").forEach((emoji) => {
  emoji.addEventListener("click", function () {
    this.style.animation = "dance 0.3s ease-in-out 3";
    createSparkles(2);
    setTimeout(() => {
      this.style.animation = "dance 1s ease-in-out infinite";
    }, 900);
  });
});
