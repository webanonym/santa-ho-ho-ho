alert("I did my best! hoho🎄");
const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");
    let pieces = [];
    let animationFrame = null;

    function resizeCanvas() {
      const ratio = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function createConfetti(count = 130) {
      const colors = ["#b9dfbd", "#ffc7dd", "#c9b4ef", "#ffe58a", "#f46f61", "#ffffff"];
      pieces.push(...Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * window.innerHeight * .35,
        size: 5 + Math.random() * 9,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: 2 + Math.random() * 5,
        sway: (Math.random() - .5) * 3,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - .5) * .18,
        shape: Math.random() > .25 ? "rect" : "circle"
      })));
    }

    function createAnimalRain(emoji, count = 24) {
      pieces.push(...Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: -30 - Math.random() * window.innerHeight * .4,
        size: 24 + Math.random() * 20,
        speed: 2 + Math.random() * 3,
        sway: (Math.random() - .5) * 2,
        rotation: (Math.random() - .5) * .4,
        spin: (Math.random() - .5) * .025,
        emoji
      })));
    }

    function startRain() {
      if (!animationFrame && pieces.length) {
        animationFrame = requestAnimationFrame(drawConfetti);
      }
    }

    function drawConfetti() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const piece of pieces) {
        if (piece.y > window.innerHeight + 30) continue;
        piece.y += piece.speed;
        piece.x += piece.sway + Math.sin(piece.y * .02) * .6;
        piece.rotation += piece.spin;

        ctx.save();
        ctx.translate(piece.x, piece.y);
        ctx.rotate(piece.rotation);
        if (piece.emoji) {
          ctx.font = `${piece.size}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(piece.emoji, 0, 0);
          ctx.restore();
          continue;
        }

        ctx.fillStyle = piece.color;
        ctx.strokeStyle = "#25302a";
        ctx.lineWidth = 1;
        if (piece.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, piece.size * .45, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillRect(-piece.size / 2, -piece.size / 3, piece.size, piece.size * .65);
          ctx.strokeRect(-piece.size / 2, -piece.size / 3, piece.size, piece.size * .65);
        }
        ctx.restore();
      }

      pieces = pieces.filter(piece => piece.y <= window.innerHeight + 30);
      if (pieces.length) {
        animationFrame = requestAnimationFrame(drawConfetti);
      } else {
        animationFrame = null;
      }
    }

    function celebrate() {
      createConfetti(90);
      createAnimalRain("🐶", 5);
      createAnimalRain("🐱", 5);
      startRain();
    }

    function shower(emoji) {
      createAnimalRain(emoji, 32);
      startRain();
    }

    function updateCountdown() {
      const now = new Date();
      let year = now.getFullYear() + 1;
      let newYear = new Date(year, 0, 1, 0, 0, 0);

      if (now >= newYear) {
        year = now.getFullYear();
        newYear = new Date(year + 1, 0, 1, 0, 0, 0);
      }

      document.getElementById("year").textContent = newYear.getFullYear();
      const diff = Math.max(0, newYear - now);
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff / 3600000) % 24);
      const minutes = Math.floor((diff / 60000) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      document.getElementById("days").textContent = String(days).padStart(2, "0");
      document.getElementById("hours").textContent = String(hours).padStart(2, "0");
      document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
      document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
    }

    document.getElementById("celebrate").addEventListener("click", celebrate);
    document.getElementById("puppy").addEventListener("click", () => shower("🐶"));
    document.getElementById("kitty").addEventListener("click", () => shower("🐱"));
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    updateCountdown();
    setInterval(updateCountdown, 1000);
    window.setTimeout(celebrate, 300);
