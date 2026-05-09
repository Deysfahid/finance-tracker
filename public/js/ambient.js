/* ambient.js - Falling coin background */
(() => {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let coins = [];

  const rand = (min, max) => min + Math.random() * (max - min);

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildCoins();
  };

  const buildCoins = () => {
    const count = Math.floor((width * height) / 15000);
    coins = Array.from({ length: count }, () => makeCoin(true));
  };

  const makeCoin = (randomY = false) => {
    const size = rand(6, 20);
    return {
      x: rand(width * 0.1, width * 0.9),
      y: randomY ? rand(-height, height) : rand(-height * 0.2, -40),
      z: rand(0.5, 1.6),
      vy: rand(0.6, 2.4),
      vx: rand(-0.15, 0.15),
      spin: rand(0.05, 0.2),
      tilt: rand(0, Math.PI * 2),
      size
    };
  };

  const drawCoin = (coin) => {
    const radius = coin.size * coin.z;
    const squash = Math.abs(Math.cos(coin.tilt));
    const ry = Math.max(2, radius * (0.2 + squash * 0.8));
    const rx = radius;

    const grad = ctx.createRadialGradient(
      coin.x - rx * 0.2,
      coin.y - ry * 0.3,
      1,
      coin.x,
      coin.y,
      rx
    );
    grad.addColorStop(0, 'rgba(255, 236, 170, 0.95)');
    grad.addColorStop(0.45, 'rgba(255, 204, 74, 0.9)');
    grad.addColorStop(1, 'rgba(166, 111, 18, 0.9)');

    ctx.save();
    ctx.translate(coin.x, coin.y);
    ctx.scale(1, ry / rx);
    ctx.beginPath();
    ctx.fillStyle = grad;
    ctx.shadowColor = 'rgba(255, 198, 64, 0.7)';
    ctx.shadowBlur = 12;
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255, 236, 170, 0.6)';
    ctx.lineWidth = 1;
    ctx.ellipse(coin.x, coin.y, rx * 0.7, ry * 0.7, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(120, 76, 10, 0.9)';
    ctx.font = `bold ${Math.max(10, rx * 0.9)}px "Share Tech Mono", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$', coin.x, coin.y + ry * 0.05);
  };

  const update = () => {
    ctx.fillStyle = 'rgba(3, 6, 12, 0.3)';
    ctx.fillRect(0, 0, width, height);

    for (const coin of coins) {
      coin.y += coin.vy * coin.z;
      coin.x += coin.vx * coin.z;
      coin.tilt += coin.spin;

      if (coin.y - coin.size > height + 40) {
        Object.assign(coin, makeCoin());
      }

      drawCoin(coin);
    }

    if (!prefersReduced.matches) requestAnimationFrame(update);
  };

  resize();
  window.addEventListener('resize', resize);
  if (prefersReduced.matches) {
    ctx.fillStyle = 'rgba(3, 6, 12, 1)';
    ctx.fillRect(0, 0, width, height);
    coins.forEach(drawCoin);
  } else {
    update();
  }
})();
