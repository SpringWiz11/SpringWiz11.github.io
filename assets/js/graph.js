(() => {
  const canvas = document.querySelector('#graph-background');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width, height, nodes, frame;
  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const count = Math.min(75, Math.max(24, Math.round(width * height / 19000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      dx: (Math.random() - .5) * .24, dy: (Math.random() - .5) * .24,
      radius: .8 + Math.random() * 1.2
    }));
  }
  function draw(move) {
    ctx.clearRect(0, 0, width, height);
    const distanceLimit = Math.min(170, width / 3);
    for (const node of nodes) {
      if (move) {
        node.x += node.dx; node.y += node.dy;
        if (node.x < 0 || node.x > width) node.dx *= -1;
        if (node.y < 0 || node.y > height) node.dy *= -1;
      }
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance >= distanceLimit) continue;
        ctx.strokeStyle = `rgba(235,235,235,${.26 * (1 - distance / distanceLimit)})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(245,245,245,.55)'; ctx.fill();
    }
  }
  function animate() {
    draw(true);
    frame = requestAnimationFrame(animate);
  }
  function restart() {
    cancelAnimationFrame(frame);
    if (reducedMotion.matches || document.hidden) draw(false);
    else animate();
  }
  resize(); restart();
  window.addEventListener('resize', () => { resize(); restart(); });
  reducedMotion.addEventListener('change', restart);
  document.addEventListener('visibilitychange', restart);
})();
