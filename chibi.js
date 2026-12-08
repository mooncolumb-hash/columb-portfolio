(() => {
  const canvas = document.querySelector('.page-chibi');
  const context = canvas?.getContext('2d');
  const data = globalThis.columbinaClips;
  if (!context || !data) return;

  const { actions, frames, tracks, fps, width, anchor } = data;
  const atlas = new Image();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const rest = tracks.idle[0][0];
  const ground = anchor[1] + 1;
  let position = 0.15 + Math.random() * 0.7;
  let travelWidth = 0;
  let sequence = { frames: [rest], duration: 0.4 };
  let previousAction = 'idle';
  let previousRest;
  let elapsed = 0;
  let lastTime;
  let lastFrame = -1;
  let request;
  let visible = false;

  function repeat(track, count) {
    return Array.from({ length: count }, () => track).flat();
  }

  function walk() {
    const minDistance = tracks.paceRight5.at(-1)[1] * canvas.clientWidth / width;
    const stride = minDistance / 5;
    const leftSpace = position * travelWidth;
    const rightSpace = (1 - position) * travelWidth;
    const right = leftSpace >= minDistance && rightSpace >= minDistance
      ? Math.random() < 0.5 : rightSpace >= leftSpace;
    const space = right ? rightSpace : leftSpace;
    const maxSteps = Math.max(5, Math.min(10, Math.floor(space / stride)));
    const steps = 5 + Math.floor(Math.random() * (maxSteps - 4));
    const track = tracks[`pace${right ? 'Right' : 'Left'}${steps}`];
    const start = position;
    const travel = Math.min(space, stride * steps) / (travelWidth || 1) * (right ? 1 : -1);
    const span = track.at(-1)[1];

    return {
      frames: track.map(([frame]) => frame),
      duration: (track.length - 1) / fps,
      positionAt(frame) {
        const index = Math.floor(frame);
        const from = track[index][1];
        const to = track[Math.min(index + 1, track.length - 1)][1];
        return start + travel * (from + (to - from) * (frame - index)) / span;
      }
    };
  }

  function nextAction() {
    if (previousAction !== 'walk') {
      previousAction = 'walk';
      return walk();
    }
    const action = previousRest === 'sleep' ? 'sing' :
      previousRest === 'sing' || Math.random() < 0.5 ? 'sleep' : 'sing';
    previousRest = previousAction = action;

    if (action === 'sing') {
      return { frames: repeat(tracks.song, 2).map(([frame]) => frame), duration: 10 + Math.random() * 10 };
    }

    const sleepLength = Math.round((20 + Math.random() * 20) * fps);
    const loops = Math.round(sleepLength / tracks.doze.length);
    const sleepTrack = repeat(tracks.doze, loops);
    const doze = Array.from({ length: sleepLength }, (_, frame) =>
      sleepTrack[Math.floor(frame * sleepTrack.length / sleepLength)]
    );
    const sleepFrames = actions.sleep.flatMap(track => track === 'doze' ? doze : tracks[track]);
    return { frames: sleepFrames.map(([frame]) => frame), duration: sleepFrames.length / fps };
  }

  function place() {
    canvas.style.transform = `translateX(${Math.round(position * travelWidth)}px)`;
  }

  function draw(index) {
    const [sx, sy, frameWidth, height, x, y] = frames[index];
    const groundedY = Math.min(y + canvas.height - ground, canvas.height - height);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(atlas, sx, sy, frameWidth, height, x, groundedY, frameWidth, height);
  }

  function tick(time) {
    if (lastTime !== undefined) elapsed += Math.min(time - lastTime, 100) / 1000;
    lastTime = time;
    if (elapsed >= sequence.duration) {
      if (sequence.positionAt) position = sequence.positionAt(sequence.frames.length - 1);
      elapsed -= sequence.duration;
      sequence = nextAction();
      lastFrame = -1;
    }
    const last = sequence.frames.length - 1;
    const frameTime = sequence.positionAt ? elapsed * fps : elapsed / sequence.duration * sequence.frames.length;
    if (sequence.positionAt) position = sequence.positionAt(Math.min(last, frameTime));
    const frame = Math.min(last, Math.floor(frameTime));
    place();
    if (frame !== lastFrame) {
      draw(sequence.frames[frame]);
      lastFrame = frame;
    }
    request = requestAnimationFrame(tick);
  }

  function syncMotion() {
    if (request !== undefined) cancelAnimationFrame(request);
    request = undefined;
    lastTime = undefined;
    if (reducedMotion.matches) {
      previousAction = 'idle';
      sequence = { frames: [rest], duration: 0.4 };
      elapsed = 0;
      lastFrame = -1;
      draw(rest);
    } else if (visible && !document.hidden) {
      request = requestAnimationFrame(tick);
    }
  }

  canvas.height = Math.max(ground, ...frames.map(frame => frame[3]));
  function resize() {
    travelWidth = Math.max(0, canvas.parentElement.clientWidth - canvas.clientWidth);
    place();
  }
  resize();
  window.addEventListener('resize', resize);

  atlas.addEventListener('load', () => {
    draw(rest);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    }).observe(canvas);
    reducedMotion.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncMotion);
  }, { once: true });
  atlas.src = 'assets/chibi-sprites.png';
})();
