const projectCases = {
  kadr: {
    title: 'Кадр',
    sections: [
      {
        heading: 'О проекте',
        lead: 'Кадр — это локальное веб-приложение, которое я сделал для своего знакомого.',
        paragraphs: [
          'Он планировал заняться клиппингом — делать короткие вертикальные ролики из длинных видео и записей стримов. Я собрал в одном месте весь рабочий процесс: от поиска интересного момента до монтажа и экспорта готового ролика.',
          'Приложение запускается на компьютере и открывается в браузере. Исходники, проекты и готовые ролики хранятся локально. В «Кадре» есть два режима работы.'
        ]
      },
      {
        heading: 'Ручной монтаж',
        paragraphs: ['Можно добавить видео с компьютера или по ссылке, разбить его на фрагменты, выставить границы вручную или воспользоваться подбором по расшифровке. В студии можно вырезать лишнее, отдельно кадрировать основное видео и веб-камеру, добавлять рекламные баннеры и дополнительные видеослои, настраивать цвет и редактировать субтитры. Результат можно посмотреть в предпросмотре, а несколько роликов — отправить в очередь на экспорт в MP4.']
      },
      {
        heading: 'Конвейер',
        paragraphs: ['Можно добавить канал Twitch или YouTube, выбрать доступную запись из списка или вставить прямую ссылку. Конвейер расшифровывает речь, предлагает интересные моменты и пытается определить, где в кадре находится веб-камера стримера. Найденные нарезки можно просмотреть, поправить границы и кадрирование, а затем отправить в студию или на рендер. Для пакетной обработки есть автоматический режим.']
      },
      {
        heading: 'Технологии',
        items: [
          ['Фронтенд', 'React, TypeScript, CSS, Vite.'],
          ['Локальный сервер', 'Node.js, Express, Zod. Данные проекта хранятся в JSON, медиа — в локальных папках.'],
          ['Обработка видео и звука', 'FFmpeg и FFprobe.'],
          ['Распознавание речи и анализ', 'Python, Whisper, Ollama (Qwen и Gemma), OpenCV.']
        ]
      }
    ],
    images: [
      { file: 'kadr-fragments.png', width: 1210, height: 892, alt: 'Таблица фрагментов с оценками и полями начала и конца', caption: 'Подбор фрагментов и правка границ.' },
      { file: 'kadr-studio.png', width: 1551, height: 845, alt: 'Вертикальный предпросмотр, шаблоны кадрирования и настройки цвета', caption: 'Студия монтажа и предпросмотр вертикального ролика.' },
      { file: 'kadr-export.png', width: 1557, height: 877, alt: 'Список готовых роликов с параметрами MP4 и кнопками скачивания', caption: 'Готовые ролики после пакетного экспорта в MP4.' },
      { file: 'kadr-local.png', width: 696, height: 847, alt: 'Миниатюры вертикальных роликов в папке на компьютере', caption: 'Экспортированные ролики в локальной папке.' }
    ]
  },
  'nordline-auto': {
    title: 'Nordline Auto',
    demoURL: 'https://broychart-demo.netlify.app/b/nordline-auto',
    sections: [
      {
        heading: 'О проекте',
        paragraphs: [
          'Nordline Auto — сайт и приложение для записи в автосервис. Объединяет сайт компании, форму записи и кабинет владельца. Клиент может посмотреть услуги и цены, выбрать удобное время и отправить заявку. Владелец получает её в кабинете и подтверждает детали визита.',
          'Это **PWA** — приложение открывается по обычной ссылке и работает в браузере. В поддерживаемых браузерах его можно установить на главный экран телефона или рабочий стол компьютера и запускать с отдельной иконки. На широком экране браузера мобильный интерфейс отображается в рамке iPhone с прокруткой внутри.'
        ]
      },
      {
        heading: 'Что может клиент',
        items: [
          'Посмотреть услуги, цены, фотографии, адрес и контакты компании.',
          'Позвонить или построить маршрут до студии.',
          'Оставить заявку без регистрации: выбрать услугу, дату и время, указать имя и телефон, при необходимости добавить комментарий и фото автомобиля.',
          'Следить за статусом в разделе «Мои записи» на том же устройстве, подтвердить приезд или отменить визит.',
          'По желанию включить push-напоминание о визите.'
        ],
        note: 'Если компания включила резервирование, заявка сразу занимает свободный бокс на время услуги с учётом буфера. Окончательное время и детали работ компания согласует с клиентом.'
      },
      {
        heading: 'Что может владелец',
        items: [
          'Войти в кабинет по одноразовой ссылке из письма.',
          'Обрабатывать заявки, менять их статус, просматривать контакты и прикреплённые фото.',
          'Смотреть расписание на день и на ближайшие семь дней, добавлять записи вручную, настраивать рабочие часы и исключения.',
          'Редактировать услуги, цены, контакты, название, логотип и главное фото сайта.',
          'Настраивать срок хранения закрытых заявок.'
        ]
      },
      {
        heading: 'Как один шаблон обслуживает несколько компаний',
        paragraphs: ['У каждой компании своя витрина по отдельной ссылке, например `/b/nordline-auto`. По этой ссылке приложение загружает оформление, каталог, контакты и расписание конкретного бизнеса. Владелец видит в кабинете только данные своей компании. Благодаря общей кодовой базе обновления можно выпускать сразу для всех витрин, а настройки каждой компании хранятся отдельно.']
      },
      {
        heading: 'Технологии',
        items: [
          ['Фронтенд', 'React, TypeScript, CSS, Vite.'],
          ['Бэкенд', 'Supabase Edge Functions и серверные функции PostgreSQL.'],
          ['Запросы и формы', 'TanStack Query, React Hook Form, Zod.'],
          ['Защита формы', 'Cloudflare Turnstile и серверная проверка заявок.'],
          ['PWA и уведомления', 'Web App Manifest, Service Worker, Workbox, vite-plugin-pwa, Web Push.']
        ]
      }
    ],
    images: [
      { file: 'nordline-home.png', width: 530, height: 906, alt: 'Главный экран с фотографией автомобиля, ценами и кнопкой подачи заявки', caption: 'Витрина автосервиса в рамке iPhone.' },
      { file: 'nordline-booking.png', width: 536, height: 907, alt: 'Кнопка выбора времени визита и список услуг с ценами', caption: 'Запись в автосервис и список услуг.' },
      { file: 'nordline-install.png', width: 527, height: 901, alt: 'Экран добавления приложения на главный экран с инструкциями для трёх платформ', caption: 'Установка PWA на телефон или компьютер.' },
      { file: 'nordline-phone.png', width: 900, height: 1200, alt: 'Главный экран Nordline Auto на фотографии телефона в руке' }
    ]
  },
  atomy: {
    title: 'Atomy',
    sections: [
      {
        heading: 'О проекте',
        paragraphs: ['Разрабатываю лендинг для дистрибьютора компании Atomy. Проект находится на финальной стадии разработки. Сайт помогает познакомиться с компанией и её продукцией, узнать, как устроено партнёрство, и перейти к регистрации.']
      },
      {
        heading: 'Технологии',
        items: [
          ['Фронтенд', 'Next.js, React, TypeScript, CSS.'],
          ['Локальный сервер', 'Node.js.'],
          ['Проверка кода', 'ESLint.']
        ]
      }
    ],
    images: [
      { file: 'atomy-hero.png', width: 1412, height: 1025, alt: 'Первый экран с коллажем продуктов и кнопками перехода к продукции и партнёрству', caption: 'Первый экран лендинга.' },
      { file: 'atomy-company.png', width: 1411, height: 1027, alt: 'Блок «Почему Atomy?» с фактами о компании и фотографией основателя', caption: 'Знакомство с компанией и её подходом.' },
      { file: 'atomy-categories.png', width: 1412, height: 1027, alt: 'Сетка категорий с фотографиями товаров и ссылками на подборки', caption: 'Категории продукции и переходы к подборкам.' },
      { file: 'atomy-products.png', width: 1411, height: 1027, alt: 'Переключатели категорий над карточками средств для ухода за кожей' }
    ]
  }
};

function initializeProjectCases({ reducedMotion, getCanvasViewport, fitCanvas, snapshotStars, drawStarTail, onRouteChange, onWarpChange }) {
  const root = document.documentElement;
  const home = document.querySelector('#portfolio-home');
  const homeContent = home.querySelector('main');
  const projectCase = document.querySelector('#project-case');
  const caseLayout = projectCase.querySelector('.case-layout');
  const overview = projectCase.querySelector('.case-overview');
  const intro = overview.querySelector('.case-intro');
  const summary = intro.querySelector('.case-summary');
  const demo = intro.querySelector('.case-demo');
  const title = projectCase.querySelector('h1');
  const gallery = projectCase.querySelector('.case-gallery');
  const figureTemplate = document.querySelector('#case-figure');
  const overlay = document.querySelector('#project-warp');
  const warpContext = overlay.getContext('2d');
  const projectLinks = [...home.querySelectorAll('a[data-project]')];
  const originalTitle = document.title;
  const homeURL = `${location.pathname}#projects`;
  const collapseAt = 650;
  const switchAt = 720;
  const revealAt = 800;
  const curtainDuration = 110;
  const arrivalDuration = 620;
  const finishAt = revealAt + arrivalDuration;
  const warpAcceleration = 4;
  const warpDistance = Math.expm1(warpAcceleration);
  let activeProject;
  let warpFrame;
  let galleryFrame;

  function getProject() {
    const key = new URLSearchParams(location.search).get('project');
    if (key === 'selene') return 'kadr';
    if (key === 'orbit') return 'nordline-auto';
    if (key === 'bloom') return 'atomy';
    return Object.hasOwn(projectCases, key) ? key : null;
  }

  function createCaseSection({ heading, lead, paragraphs = [], items, note }) {
    const section = document.createElement('section');
    const label = document.createElement('h2');
    label.textContent = heading;
    section.append(label);
    paragraphs.forEach((text, index) => {
      const paragraph = document.createElement('p');
      if (index === 0 && lead) {
        const emphasis = document.createElement('strong');
        emphasis.textContent = lead;
        paragraph.append(emphasis, ' ');
      }
      for (const part of text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)) {
        if (part.startsWith('**') || part.startsWith('`')) {
          const bold = part.startsWith('**');
          const inline = document.createElement(bold ? 'strong' : 'code');
          inline.textContent = bold ? part.slice(2, -2) : part.slice(1, -1);
          paragraph.append(inline);
        } else {
          paragraph.append(part);
        }
      }
      section.append(paragraph);
    });
    if (items) {
      const list = document.createElement('ul');
      for (const entry of items) {
        const item = document.createElement('li');
        if (typeof entry === 'string') {
          item.textContent = entry;
        } else {
          const [label, text] = entry;
          const emphasis = document.createElement('strong');
          emphasis.textContent = `${label}:`;
          item.append(emphasis, ` ${text}`);
        }
        list.append(item);
      }
      section.append(list);
    }
    if (note) {
      const paragraph = document.createElement('p');
      paragraph.textContent = note;
      section.append(paragraph);
    }
    return section;
  }

  function updateCaseScroll() {
    galleryFrame = undefined;
    if (!activeProject || reducedMotion.matches) return;
    const height = root.clientHeight;
    const shots = [...gallery.children].map(figure => ({ figure, bounds: figure.getBoundingClientRect() }));
    if (!shots.length) return;
    const pinTop = Math.min(0, height * .74 - intro.offsetTop - intro.offsetHeight);
    const clamp = value => Math.max(0, Math.min(1, value));
    const cover = clamp((height * .94 - shots[0].bounds.top) / (height * .76));

    overview.style.setProperty('--case-pin-top', `${pinTop}px`);
    intro.style.setProperty('--case-cover', cover * cover * (3 - 2 * cover));

    for (const { figure, bounds } of shots) {
      const zoom = clamp((height - bounds.top) / (height * .58));
      const position = (bounds.top + bounds.height / 2 - height / 2) / ((height + bounds.height) / 2);
      figure.style.setProperty('--case-shot-zoom', zoom);
      figure.style.setProperty('--case-image-shift', `${Math.max(-1, Math.min(1, position)) * 5}%`);
    }
  }

  function scheduleGallery() {
    if (activeProject && galleryFrame === undefined) galleryFrame = requestAnimationFrame(updateCaseScroll);
  }

  function renderRoute(key) {
    activeProject = key;
    root.removeAttribute('data-case-entry');
    root.classList.toggle('project-case-active', Boolean(key));
    projectCase.hidden = !key;
    home.hidden = Boolean(key);
    onRouteChange();
    if (!key) {
      document.title = originalTitle;
      return;
    }

    const project = projectCases[key];
    document.title = `${project.title} — Columb`;
    title.textContent = project.title;
    const type = projectCase.querySelector('.case-type');
    type.textContent = project.type ?? '';
    type.hidden = !project.type;
    demo.hidden = !project.demoURL;
    if (project.demoURL) demo.href = project.demoURL;
    else demo.removeAttribute('href');
    const sections = project.sections ?? [
      { heading: 'О проекте', paragraphs: [project.description] },
      { heading: 'Подход', paragraphs: [project.approach] }
    ];
    summary.replaceChildren(...sections.map(createCaseSection));
    intro.style.removeProperty('--case-cover');
    overview.style.removeProperty('--case-pin-top');
    gallery.replaceChildren(...project.images.map(({ alt, caption, file, width, height }, index) => {
      const figure = figureTemplate.content.firstElementChild.cloneNode(true);
      const image = figure.querySelector('img');
      image.src = `assets/cases/${file ?? `${key}.png`}`;
      image.alt = alt;
      if (file) {
        figure.classList.add('case-shot-full');
        figure.style.setProperty('--shot-width', `${width}px`);
        image.width = width;
        image.height = height;
      } else {
        figure.dataset.panel = index === 0 ? 'first' : 'second';
      }
      const legend = figure.querySelector('figcaption');
      if (caption) legend.textContent = caption;
      else legend.remove();
      return figure;
    }));
    window.scrollTo({ top: 0, behavior: 'instant' });
    title.focus({ preventScroll: true });
    scheduleGallery();
  }

  function clearWarp() {
    cancelAnimationFrame(warpFrame);
    warpFrame = undefined;
    root.classList.remove('project-warping', 'project-warp-returning');
    overlay.hidden = true;
    home.style.removeProperty('--warp-home-opacity');
    homeContent.style.removeProperty('--warp-origin');
    homeContent.style.removeProperty('--warp-home-scale');
    caseLayout.style.removeProperty('--warp-origin');
    projectCase.style.removeProperty('--warp-arrival');
    home.inert = false;
    projectCase.inert = false;
    onWarpChange();
  }

  function convergence(time) {
    return Math.expm1(warpAcceleration * (time / collapseAt)) / warpDistance;
  }

  function extendStarfield(field, width, height) {
    const count = Math.min(290, Math.round(100 + width * height / 5500));
    for (let index = 0; index < count; index++) {
      const angle = Math.random() * Math.PI * 2;
      const dx = Math.cos(angle);
      const dy = Math.sin(angle);
      const edge = 1 / Math.max(Math.abs(dx) / (width / 2), Math.abs(dy) / (height / 2));
      const entryTime = 90 + Math.random() ** .72 * 510;
      const distance = edge / (1 - convergence(entryTime));
      const depth = Math.random();
      field.push({
        x: width / 2 + dx * distance,
        y: height / 2 + dy * distance,
        radius: .38 + depth ** 2 * 1.2,
        opacity: .25 + depth * .45,
        entryTime
      });
    }
  }

  function drawWarp(field, width, height, time, reach, returning) {
    const trailDuration = reach ** .8 * 145;
    const tailTime = returning ? Math.min(collapseAt, time + trailDuration) : Math.max(0, time - trailDuration);
    const previous = convergence(tailTime);
    warpContext.clearRect(0, 0, width, height);
    warpContext.fillStyle = `rgba(0,0,0,${.86 * reach ** .72})`;
    warpContext.fillRect(0, 0, width, height);
    warpContext.fillStyle = '#ece4f4';

    for (const star of field) {
      const entryFade = star.entryTime === undefined ? 1 : Math.min(1, (time - star.entryTime) / 45);
      if (entryFade <= 0) continue;
      const dx = width / 2 - star.x;
      const dy = height / 2 - star.y;
      const x = star.x + dx * reach;
      const y = star.y + dy * reach;
      if (x < -10 || x > width + 10 || y < -10 || y > height + 10) continue;
      const tailX = star.x + dx * previous;
      const tailY = star.y + dy * previous;
      const radius = star.radius * (1 + reach * .38);
      const brightness = Math.min(1, star.opacity * (1 + reach * 1.5)) * entryFade;
      if (Math.abs(x - tailX) + Math.abs(y - tailY) > 2) {
        const trail = warpContext.createLinearGradient(tailX, tailY, x, y);
        trail.addColorStop(0, 'rgba(204,182,239,0)');
        trail.addColorStop(.63, `rgba(201,176,242,${brightness * .26})`);
        trail.addColorStop(1, `rgba(231,218,251,${brightness})`);
        warpContext.strokeStyle = trail;
        warpContext.lineWidth = Math.max(.6, radius * 1.25);
        warpContext.beginPath();
        warpContext.moveTo(tailX, tailY);
        warpContext.lineTo(x, y);
        warpContext.stroke();
      }
      warpContext.globalAlpha = brightness;
      warpContext.beginPath();
      warpContext.arc(x, y, radius, 0, Math.PI * 2);
      warpContext.fill();
      warpContext.globalAlpha = 1;
      if (star.trailing && reach < .08) drawStarTail(warpContext, x, y, brightness * (1 - reach / .08));
    }
  }

  function playWarp(changeRoute, returning = false) {
    if (!warpContext || reducedMotion.matches) {
      changeRoute();
      return;
    }

    root.classList.add('project-warping');
    root.classList.toggle('project-warp-returning', returning);
    home.inert = !returning;
    projectCase.inert = returning;
    onWarpChange();
    overlay.hidden = false;
    let viewport;
    let field;
    const distantStars = [];
    let black = false;
    let switched = false;
    let start;

    function syncViewport() {
      const next = getCanvasViewport();
      if (viewport && next.left === viewport.left && next.top === viewport.top &&
          next.width === viewport.width && next.height === viewport.height) return;

      if (viewport) {
        for (const star of distantStars) {
          star.x *= next.width / viewport.width;
          star.y *= next.height / viewport.height;
        }
      } else {
        extendStarfield(distantStars, next.width, next.height);
      }

      viewport = next;
      fitCanvas(overlay, warpContext, viewport);
      field = [...snapshotStars(viewport), ...distantStars];
      black = false;
    }

    function setOrigin(element) {
      const bounds = element.getBoundingClientRect();
      const x = viewport.left + viewport.width / 2 - bounds.left;
      const y = viewport.top + viewport.height / 2 - bounds.top;
      element.style.setProperty('--warp-origin', `${x}px ${y}px`);
    }

    function drawFrame(time) {
      const { width, height } = viewport;
      if (time < collapseAt) {
        const reach = convergence(time);
        overlay.style.opacity = '1';
        homeContent.style.setProperty('--warp-home-scale', String(1 + .85 * reach));
        home.style.setProperty('--warp-home-opacity', String(1 - reach));
        drawWarp(field, width, height, time, reach, returning);
        return;
      }

      if (!black) {
        warpContext.fillStyle = '#000';
        warpContext.fillRect(0, 0, width, height);
        black = true;
      }

      const arrivalTime = Math.max(0, time - revealAt);
      const remaining = Math.max(0, 1 - arrivalTime / arrivalDuration);
      // The case approaches quickly and settles gradually. Returning plays the same curve backward.
      const arrival = 1 - (.45 * remaining ** 7 + .55 * remaining ** 2);
      projectCase.style.setProperty('--warp-arrival', String(arrival));
      overlay.style.opacity = String(Math.max(0, 1 - arrivalTime / curtainDuration) ** 3);
    }

    function tick(now) {
      start ??= now;
      const elapsed = Math.min(finishAt, now - start);
      if (reducedMotion.matches) {
        clearWarp();
        if (!switched) changeRoute();
        return;
      }
      const time = returning ? finishAt - elapsed : elapsed;
      syncViewport();
      if (!switched && (returning ? time <= switchAt : time >= switchAt)) {
        changeRoute();
        if (returning) setOrigin(homeContent);
        switched = true;
      }
      drawFrame(time);
      if (elapsed >= finishAt) clearWarp();
      else warpFrame = requestAnimationFrame(tick);
    }

    syncViewport();
    setOrigin(returning ? caseLayout : homeContent);
    drawFrame(returning ? finishAt : 0);
    warpFrame = requestAnimationFrame(tick);
  }

  function openProject(link) {
    const key = link.dataset.project;
    const state = { ...history.state, portfolioReturn: { top: scrollY, key } };
    playWarp(() => {
      history.scrollRestoration = 'manual';
      history.replaceState(state, '');
      history.pushState({ portfolioCase: true }, '', link.href);
      renderRoute(key);
    });
  }

  function returnToPortfolio() {
    const returnState = history.state?.portfolioReturn;
    const key = returnState?.key ?? activeProject;
    playWarp(() => {
      renderRoute(null);
      if (returnState) window.scrollTo({ top: returnState.top, behavior: 'instant' });
      else home.querySelector('#projects').scrollIntoView({ behavior: 'instant' });
      projectLinks.find(link => link.dataset.project === key)?.focus({ preventScroll: true });
    }, true);
  }

  for (const link of projectLinks) {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (warpFrame === undefined) openProject(link);
    });
  }

  projectCase.querySelectorAll('.case-back').forEach(back => {
    back.href = homeURL;
    back.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (warpFrame !== undefined) clearWarp();
      if (history.state?.portfolioCase) history.back();
      else {
        history.scrollRestoration = 'manual';
        history.pushState(null, '', homeURL);
        returnToPortfolio();
      }
    });
  });

  window.addEventListener('popstate', () => {
    if (warpFrame !== undefined) clearWarp();
    const next = getProject();
    if (next === activeProject) return;
    if (next) renderRoute(next);
    else returnToPortfolio();
  });

  window.addEventListener('scroll', scheduleGallery, { passive: true });
  window.addEventListener('resize', scheduleGallery);
  document.fonts?.ready.then(scheduleGallery);
  reducedMotion.addEventListener('change', scheduleGallery);
  activeProject = getProject();
  if (activeProject) renderRoute(activeProject);
}
