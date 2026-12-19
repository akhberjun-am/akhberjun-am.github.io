const scenes = new WeakSet();

const colors = ["#ffe9c7", "#f2bf8b", "#f2a1b1", "#fff1dc"];
const constellations = [
  [[0.08, 0.31], [0.13, 0.25], [0.18, 0.34], [0.16, 0.43]],
  [[0.79, 0.18], [0.84, 0.24], [0.91, 0.20], [0.94, 0.28]],
  [[0.83, 0.75], [0.88, 0.69], [0.93, 0.77], [0.96, 0.73]],
];

function star() {
  return {
    x: Math.random(),
    y: Math.random(),
    radius: 0.25 + Math.random() * 1.05,
    phase: Math.random() * Math.PI * 2,
    depth: 0.35 + Math.random() * 0.65,
    color: colors[Math.floor(Math.random() * colors.length)],
  };
}

export function setupMagicSky() {
  for (const canvas of document.querySelectorAll(".magic-sky")) {
    if (scenes.has(canvas)) continue;
    scenes.add(canvas);
    const context = canvas.getContext?.("2d");
    if (context) runScene(canvas, context);
  }
}

function runScene(canvas, context) {
  const host = canvas.parentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const motionOff = () => reducedMotion.matches || document.documentElement.dataset.motion === "off";
  const stars = [];
  const pointer = { x: 0, y: 0 };
  const drift = { x: 0, y: 0 };
  let bursts = [];
  let width = 0;
  let height = 0;
  let ratio = 0;
  let onScreen = false;
  let frameId = 0;
  let lastDraw = -Infinity;

  function synchronise() {
    const shouldRun = onScreen && !document.hidden && !motionOff() && width > 0 && height > 0;
    if (shouldRun && !frameId) {
      frameId = window.requestAnimationFrame(animate);
    } else if (!shouldRun && frameId) {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    }
  }

  function sizeScene() {
    const bounds = canvas.getBoundingClientRect();
    const nextWidth = Math.round(bounds.width);
    const nextHeight = Math.round(bounds.height);
    if (!nextWidth || !nextHeight) {
      width = height = 0;
      synchronise();
      return;
    }
    const nextRatio = Math.max(1, Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2_100_000 / (nextWidth * nextHeight))));
    if (nextWidth === width && nextHeight === height && nextRatio === ratio) return;

    width = nextWidth;
    height = nextHeight;
    ratio = nextRatio;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (!("IntersectionObserver" in window)) checkViewport();

    const count = Math.max(16, Math.min(74, Math.round(width * height / 9000)));
    if (stars.length > count) stars.length = count;
    while (stars.length < count) stars.push(star());
    if (onScreen || motionOff()) render(motionOff() ? 0 : performance.now());
    synchronise();
  }

  function drawConstellations(time) {
    context.strokeStyle = "#eab88e";
    context.lineWidth = 0.65;
    for (const [index, points] of constellations.entries()) {
      const twinkle = 0.11 + 0.055 * Math.sin(time * 0.0006 + index * 1.7);
      context.globalAlpha = twinkle;
      context.beginPath();
      for (const [pointIndex, [x, y]] of points.entries()) {
        const px = x * width + drift.x * 0.45;
        const py = y * height + drift.y * 0.45;
        if (pointIndex === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.stroke();
      context.globalAlpha = twinkle + 0.2;
      context.fillStyle = "#ffdbad";
      for (const [x, y] of points) {
        context.beginPath();
        context.arc(x * width + drift.x * 0.45, y * height + drift.y * 0.45, 1.12, 0, 2 * Math.PI);
        context.fill();
      }
    }
  }

  function drawStars(time) {
    const rise = motionOff() ? 0 : 4;
    for (const point of stars) {
      const x = point.x * width + drift.x * point.depth;
      const y = point.y * height + Math.sin(time * 0.0002 + point.phase) * rise + drift.y * point.depth;
      const glow = 0.32 + 0.25 * Math.sin(time * 0.00125 + point.phase);
      context.fillStyle = point.color;
      context.globalAlpha = glow;
      context.beginPath();
      context.arc(x, y, point.radius, 0, 2 * Math.PI);
      context.fill();

      if (point.radius > 1.14) {
        context.strokeStyle = point.color;
        context.lineWidth = 0.55;
        context.globalAlpha = glow * 0.7;
        context.beginPath();
        context.moveTo(x - 2.8, y);
        context.lineTo(x + 2.8, y);
        context.moveTo(x, y - 3.4);
        context.lineTo(x, y + 3.4);
        context.stroke();
      }
    }
  }

  function drawBursts(time) {
    if (!bursts.length) return;
    bursts = bursts.filter(({ start, duration }) => time - start < duration);
    for (const effect of bursts) {
      const age = Math.max(0, (time - effect.start) / effect.duration);
      const distance = 1 - Math.pow(1 - age, 2);
      if (effect.reveal) {
        context.strokeStyle = "#f8c595";
        context.lineWidth = 0.75;
        context.globalAlpha = (1 - age) * 0.32;
        context.beginPath();
        context.arc(effect.x, effect.y, 8 + distance * 106, 0, 2 * Math.PI);
        context.stroke();
      }
      for (const spark of effect.sparks) {
        const x = effect.x + spark.velocityX * distance;
        const y = effect.y + spark.velocityY * distance + 17 * age * age;
        context.globalAlpha = (1 - age) * (0.45 + spark.depth * 0.45);
        context.fillStyle = spark.color;
        context.beginPath();
        context.arc(x, y, spark.radius * (1 - age * 0.5), 0, 2 * Math.PI);
        context.fill();
      }
    }
  }

  function render(time) {
    context.clearRect(0, 0, width, height);
    drawConstellations(time);
    drawStars(time);
    drawBursts(time);
    context.globalAlpha = 1;
  }

  function animate(time) {
    frameId = 0;
    if (time - lastDraw >= 1000 / 30) {
      drift.x += (pointer.x - drift.x) * 0.13;
      drift.y += (pointer.y - drift.y) * 0.13;
      render(time);
      lastDraw = time;
    }
    synchronise();
  }

  function checkViewport() {
    const bounds = canvas.getBoundingClientRect();
    onScreen = bounds.bottom > 0 && bounds.top < window.innerHeight;
    synchronise();
  }

  function trackPointer(event) {
    if (!finePointer.matches || motionOff() || event.pointerType !== "mouse") return;
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 15;
    pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 12;
  }

  function resetPointer() {
    pointer.x = pointer.y = 0;
  }

  function motionChanged() {
    bursts = [];
    resetPointer();
    drift.x = drift.y = 0;
    if (width && height) render(motionOff() ? 0 : performance.now());
    synchronise();
  }

  function launch(event) {
    if (!onScreen || document.hidden || motionOff() || !width || !height) return;
    const bounds = canvas.getBoundingClientRect();
    const target = event.detail?.target;
    const position = target?.getBoundingClientRect?.();
    let x = width * 0.5;
    let y = height * 0.57;
    if (position?.width && position.height) {
      x = position.left + position.width / 2 - bounds.left;
      y = position.top + position.height / 2 - bounds.top;
      if (x < 0 || x > width || y < 0 || y > height) return;
    }

    const reveal = event.type === "reading:reveal";
    const sparks = Array.from({ length: reveal ? 31 : 14 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 16 + Math.random() * (reveal ? 122 : 58);
      return {
        velocityX: Math.cos(angle) * speed,
        velocityY: Math.sin(angle) * speed,
        depth: Math.random(),
        radius: 0.35 + Math.random() * 1.3,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    });
    bursts = bursts.slice(-2);
    bursts.push({ x, y, start: performance.now(), duration: reveal ? 860 : 420, sparks, reveal });
  }

  sizeScene();

  if ("IntersectionObserver" in window) {
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (!onScreen) bursts = [];
      synchronise();
    });
    visibility.observe(canvas);
  } else {
    window.addEventListener("scroll", checkViewport, { passive: true });
  }

  if ("ResizeObserver" in window) {
    const resize = new ResizeObserver(sizeScene);
    resize.observe(canvas);
  }
  window.addEventListener("resize", sizeScene, { passive: true });
  host?.addEventListener("pointermove", trackPointer, { passive: true });
  host?.addEventListener("pointerleave", resetPointer, { passive: true });
  document.addEventListener("visibilitychange", synchronise);
  document.addEventListener("effects:change", motionChanged);
  reducedMotion.addEventListener?.("change", motionChanged);
  document.addEventListener("reading:reveal", launch);
  document.addEventListener("reading:shuffle", launch);
}
