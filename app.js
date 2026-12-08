const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const loader = document.querySelector('.loader');
const hasGsap = typeof window.gsap !== 'undefined';
const moonIntroPhase = { value: 0 };
let moonIntro;

async function showMoonIntro() {
  const root = document.documentElement;
  const dots = window.lunarDots;
  if (!hasGsap || reducedMotion.matches || !await dots?.ready ||
      reducedMotion.matches || !root.classList.contains('intro-pending')) {
    root.classList.remove('intro-pending');
    return;
  }

  loader.classList.add('active');
  root.classList.remove('intro-pending');
  moonIntro = gsap.timeline({ onComplete() {
    loader.classList.remove('active');
    moonIntro = null;
  } })
    .to(moonIntroPhase, {
      value: 1, duration: 1.65, ease: 'sine.inOut',
      onUpdate: () => dots.setIntroProgress(moonIntroPhase.value)
    })
    .call(() => {
      restoreScroll();
      if (scrollY <= 8 && !reducedMotion.matches) {
        gsap.from('.hero-content > *', { y: 30, opacity: 0, duration: 1.3, stagger: .13, ease: 'power3.out', delay: .35 });
      }
    }, [], 1.55)
    .to(loader, { opacity: 0, duration: 1, ease: 'sine.inOut' }, 1.55);
}

const hero = document.querySelector('.hero');
const header = document.querySelector('.header');
const pageScroll = document.querySelector('.page-scroll');
const pageScrollInput = pageScroll.querySelector('input');
const scrollTargets = [...document.querySelectorAll('[data-scroll]')].map(element => ({ element }));
const clampProgress = value => Math.max(0, Math.min(1, value));
const motion = {};
let scrollFrame;
let lastScrollFrameTime;
let restoreUntil = performance.now() + 180;

function renderScroll(time) {
  scrollFrame = undefined;
  const viewport = document.documentElement.clientHeight;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - viewport);
  const y = Math.max(0, scrollY);
  if (moonIntro && reducedMotion.matches) moonIntro.progress(1);
  const percent = maxScroll ? clampProgress(y / maxScroll) * 100 : 0;
  pageScroll.hidden = maxScroll === 0;
  pageScroll.style.setProperty('--scroll-progress', `${percent}%`);
  pageScrollInput.value = percent;
  if (hero.closest('[hidden]') || reducedMotion.matches) {
    lastScrollFrameTime = undefined;
    return;
  }

  const elapsed = lastScrollFrameTime === undefined ? 1000 / 60 : Math.min(time - lastScrollFrameTime, 50);
  let settling = false;
  function easeTo(state, key, target, timeConstant) {
    const current = state[key] ?? target;
    const distance = target - current;
    if (time < restoreUntil || Math.abs(distance) < .001) {
      state[key] = target;
    } else {
      state[key] = current + distance * (1 - Math.exp(-elapsed / timeConstant));
      settling = true;
    }
    return state[key];
  }

  // Measure layout boxes that remain stationary while their children animate.
  const heroBounds = hero.getBoundingClientRect();
  const headerBottom = header.getBoundingClientRect().bottom;
  const targetBounds = scrollTargets.map(({ element }) => element.getBoundingClientRect());

  const heroExit = clampProgress((viewport * .65 - heroBounds.bottom) / (viewport * .55));
  const moonDescent = clampProgress(-heroBounds.top / heroBounds.height);
  const headerExit = clampProgress(1 - headerBottom / (viewport * .08));
  hero.style.setProperty('--hero-exit', easeTo(motion, 'hero', heroExit, 235));
  hero.style.setProperty('--moon-descent', easeTo(motion, 'moon', moonDescent, 340));
  header.style.setProperty('--header-exit', easeTo(motion, 'header', headerExit, 100));

  scrollTargets.forEach((target, index) => {
    const { top, bottom, height } = targetBounds[index];
    if (!height) return;
    const enterFrom = top + y - viewport;
    const enterTo = Math.min(maxScroll, top + y - viewport * .77);
    const enter = easeTo(target, 'enter', clampProgress((y - enterFrom) / Math.max(1, enterTo - enterFrom)), 140);
    const exit = easeTo(target, 'exit', clampProgress((viewport * .31 - bottom) / (viewport * .27)), 140);
    target.element.style.setProperty('--scroll-opacity', (enter * (1 - exit)).toFixed(3));
    target.element.style.setProperty('--scroll-offset', `${(24 * (1 - enter) - 28 * exit).toFixed(2)}px`);
  });

  lastScrollFrameTime = settling ? time : undefined;
  if (settling) updateScroll();
}

function updateScroll() {
  if (scrollFrame === undefined) scrollFrame = requestAnimationFrame(renderScroll);
}

function restoreScroll() {
  // The browser can restore scrolling after the first frame or a font load.
  restoreUntil = performance.now() + 180;
  updateScroll();
}

pageScrollInput.addEventListener('input', () => {
  const { scrollHeight, clientHeight } = document.documentElement;
  window.scrollTo({ top: (scrollHeight - clientHeight) * pageScrollInput.valueAsNumber / 100, behavior: 'instant' });
});

window.addEventListener('scroll', updateScroll, { passive: true });
window.addEventListener('resize', updateScroll);
window.addEventListener('pageshow', restoreScroll);
document.fonts?.ready.then(restoreScroll);
reducedMotion.addEventListener('change', restoreScroll);
updateScroll();
showMoonIntro();

const preview = document.querySelector('.project-preview');
const projectList = document.querySelector('.project-list');
document.querySelectorAll('.project').forEach(project => {
  const key = project.dataset.project;
  project.addEventListener('mouseenter', () => {
    if (!finePointer.matches || innerWidth <= 800) return;
    preview.className = 'project-preview art-' + key;
    if (hasGsap && !reducedMotion.matches) gsap.to(preview, { opacity: 1, duration: .35 });
  });
});
projectList.addEventListener('pointermove', event => {
  if (!finePointer.matches || reducedMotion.matches || !hasGsap || innerWidth <= 800) return;
  gsap.to(preview, { y: event.clientY - projectList.getBoundingClientRect().top - preview.offsetHeight / 2, duration: 1, ease: 'power3.out', overwrite: 'auto' });
});
projectList.addEventListener('pointerleave', () => { if (hasGsap) gsap.to(preview, { opacity: 0, duration: .3 }); });
const canvas = document.querySelector('#stars');
const context = canvas.getContext('2d');
let stars = [];
let animationFrame;
let lastFrameTime;

function resizeStars() {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(90, 14 + Math.floor(innerWidth / 18)) }, (_, index) => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    speed: innerHeight / (10 + Math.random() * 12),
    radius: index % 5 === 0 ? 1.1 : .65,
    alpha: .2 + Math.random() * .28,
    trailing: index % 6 === 0
  }));
  drawStars();
}

function starOpacity(star, moving) {
  const edgeFade = moving ? Math.min(1, (star.y + 20) / 95, (innerHeight + 20 - star.y) / 110) : 1;
  return star.alpha * edgeFade;
}

function drawStars(elapsed = 0) {
  const moving = !reducedMotion.matches;
  context.clearRect(0, 0, innerWidth, innerHeight);
  for (const star of stars) {
    star.y += star.speed * elapsed;
    star.x -= star.speed * elapsed * .18;
    if (star.y > innerHeight + 20 || star.x < -20) {
      star.x = Math.random() * innerWidth;
      star.y = -20;
    }

    context.globalAlpha = starOpacity(star, moving);
    context.fillStyle = '#ece4f4';
    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fill();

    if (moving && star.trailing) {
      context.globalAlpha *= .48;
      context.strokeStyle = '#d7c6ea';
      context.beginPath();
      context.moveTo(star.x, star.y);
      context.lineTo(star.x + 1.5, star.y - 8);
      context.stroke();
    }
  }
  context.globalAlpha = 1;
}

function animateStars(time) {
  const elapsed = lastFrameTime === undefined ? 0 : Math.min((time - lastFrameTime) / 1000, .05);
  lastFrameTime = time;
  drawStars(elapsed);
  animationFrame = requestAnimationFrame(animateStars);
}

function updateMotion() {
  cancelAnimationFrame(animationFrame);
  lastFrameTime = undefined;
  if (canvas.closest('[hidden]') || document.documentElement.classList.contains('project-warping')) return;
  if (!document.hidden && !reducedMotion.matches) animationFrame = requestAnimationFrame(animateStars);
  else drawStars();
}
resizeStars();
updateMotion();
window.addEventListener('resize', resizeStars);
document.addEventListener('visibilitychange', updateMotion);
reducedMotion.addEventListener('change', updateMotion);

initializeProjectCases({
  reducedMotion,
  snapshotStars: () => stars.map(star => ({ ...star, opacity: starOpacity(star, true) })),
  onWarpChange: updateMotion,
  onRouteChange() {
    updateMotion();
    restoreScroll();
  }
});
