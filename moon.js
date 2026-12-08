(() => {
  const heroCanvas = document.querySelector('.hero-moon-dots');
  const introCanvas = document.querySelector('.loader-moon-dots');
  const source = document.querySelector('#moon-texture');
  const heroContext = heroCanvas.getContext('2d');
  const introContext = introCanvas.getContext('2d');
  const textureCanvas = document.createElement('canvas');
  const texture = textureCanvas.getContext('2d', { willReadFrequently: true });
  if (!heroContext || !introContext || !texture) return;

  const size = 640;
  const center = size / 2;
  const radius = 232;
  const shadowColor = [109, 94, 136];
  const highlightColor = [252, 241, 239];
  const narrowScreen = matchMedia('(max-width: 800px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: 0, y: 0, active: false };
  let heroDots = [];
  let introDots = [];
  let introProgress = 0;
  let frame = null;
  let lastTime = null;

  function lunarColor(tone) {
    const channels = shadowColor.map((value, index) => Math.round(value + (highlightColor[index] - value) * tone));
    return `rgb(${channels.join(' ')})`;
  }

  function makeDots(columns) {
    textureCanvas.width = columns;
    textureCanvas.height = columns;
    // Sample the lunar disc inside the opaque border of the source image.
    const crop = Math.min(source.naturalWidth, source.naturalHeight) * 0.84;
    texture.drawImage(source, (source.naturalWidth - crop) / 2, (source.naturalHeight - crop) / 2,
      crop, crop, 0, 0, columns, columns);
    const { data } = texture.getImageData(0, 0, columns, columns);
    const gap = radius * 2 / columns;
    const dots = [];

    for (let row = 0; row < columns; row++) {
      for (let column = 0; column < columns; column++) {
        const x = center - radius + (column + 0.5) * gap;
        const y = center - radius + (row + 0.5) * gap;
        const dx = x - center;
        const dy = y - center;
        if (dx * dx + dy * dy > radius * radius) continue;

        const offset = (row * columns + column) * 4;
        const luminance = (data[offset] * 0.2126 + data[offset + 1] * 0.7152 + data[offset + 2] * 0.0722) / 255;
        const tone = Math.max(0, Math.min(1, (luminance - 0.12) / 0.72));
        dots.push({
          x, y, offsetX: 0, offsetY: 0,
          width: gap * (0.50 + 0.32 * tone),
          color: lunarColor(tone),
          arrival: (column / columns) * 0.52 + ((row * 13 + column * 7) % 17) / 100
        });
      }
    }

    return dots;
  }

  function drawDot(context, dot, x, y) {
    context.fillStyle = dot.color;
    context.fillRect(x - dot.width / 2, y - dot.width / 2, dot.width, dot.width);
  }

  function drawHero(time) {
    frame = null;
    const elapsed = lastTime === null ? 16.7 : Math.min(time - lastTime, 50);
    const easing = 1 - Math.exp(-elapsed / 86);
    const influence = 126;
    let moving = false;
    heroContext.clearRect(0, 0, size, size);

    for (const dot of heroDots) {
      const dx = dot.x - pointer.x;
      const dy = dot.y - pointer.y;
      const distance = pointer.active ? Math.hypot(dx, dy) : influence;
      const strength = distance < influence ? 76 * (1 - distance / influence) ** 1.5 : 0;
      const targetX = distance > 0 ? dx / distance * strength : strength;
      const targetY = distance > 0 ? dy / distance * strength : 0;
      dot.offsetX += (targetX - dot.offsetX) * easing;
      dot.offsetY += (targetY - dot.offsetY) * easing;

      if (Math.abs(dot.offsetX - targetX) + Math.abs(dot.offsetY - targetY) > 0.16) {
        moving = true;
      } else {
        dot.offsetX = targetX;
        dot.offsetY = targetY;
      }

      drawDot(heroContext, dot, dot.x + dot.offsetX, dot.y + dot.offsetY);
    }

    lastTime = moving ? time : null;
    if (moving) requestHeroFrame();
  }

  function requestHeroFrame() {
    if (frame === null) frame = requestAnimationFrame(drawHero);
  }

  function clearPointer() {
    if (!pointer.active) return;
    pointer.active = false;
    requestHeroFrame();
  }

  function drawIntro() {
    introContext.clearRect(0, 0, size, size);
    for (const dot of introDots) {
      const progress = Math.min(1, (introProgress - dot.arrival) / 0.3);
      if (progress <= 0) continue;
      const unsettled = (1 - progress) ** 2;
      introContext.globalAlpha = progress;
      drawDot(introContext, dot, dot.x + (dot.x - center) * unsettled * 0.29,
        dot.y + (dot.y - center) * unsettled * 0.29);
    }
    introContext.globalAlpha = 1;
  }

  function refreshHero() {
    pointer.active = false;
    heroDots = makeDots(narrowScreen.matches ? 50 : 86);
    requestHeroFrame();
  }

  function initialize() {
    if (!source.naturalWidth) return false;
    try {
      refreshHero();
      introDots = makeDots(27);
    } catch {
      // The halo is still available when pixel sampling fails.
      return false;
    }

    for (const canvas of [heroCanvas, introCanvas]) {
      canvas.width = size;
      canvas.height = size;
    }
    cancelAnimationFrame(frame);
    drawHero(performance.now());
    drawIntro();
    for (const canvas of [heroCanvas, introCanvas]) {
      canvas.parentElement.classList.add('moon-dots-ready');
    }

    heroCanvas.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch' || reducedMotion.matches) return;
      pointer.x = event.offsetX / heroCanvas.clientWidth * size;
      pointer.y = event.offsetY / heroCanvas.clientHeight * size;
      pointer.active = true;
      requestHeroFrame();
    });
    heroCanvas.addEventListener('pointerleave', clearPointer);
    window.addEventListener('scroll', clearPointer, { passive: true });
    narrowScreen.addEventListener('change', refreshHero);
    reducedMotion.addEventListener('change', refreshHero);
    return true;
  }

  window.lunarDots = {
    ready: source.decode().then(initialize, () => false),
    setIntroProgress(value) {
      introProgress = value;
      drawIntro();
    }
  };
})();
