// Adapted from Rongsheng Wang’s homepage template — https://github.com/w-r-s/w-r-s.github.io
(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const links = [...document.querySelectorAll('.glass-nav a')];
  const indicator = document.querySelector('.glass-nav-indicator');
  const progress = document.querySelector('.reading-progress');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  for (const surface of document.querySelectorAll('.glass-nav,.theme-toggle,#tagFilter,.mountain-actions .mountain-cta,#backToTop')) {
    surface.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || reduced.matches) return;
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty('--shine-x', (event.clientX - rect.left) + 'px');
      surface.style.setProperty('--shine-y', (event.clientY - rect.top) + 'px');
    });
  }
  const chinese = root.lang === 'zh-CN';
  const languageSwitch = document.querySelector('.language-switch');
  languageSwitch.addEventListener('click', () => {
    const anchors = document.querySelectorAll('#about, #news, #awards, #research-heading, .manuscript-entry[id], #projects-heading, #experience, #education, .project-section[id]');
    const current = [...anchors].filter(section => section.getBoundingClientRect().top <= 150).pop();
    languageSwitch.hash = scrollY > 100 && current ? current.id : '';
  });
  function themeLabel() {
    const dark = root.dataset.theme === 'dark';
    const scheme = document.querySelector('meta[name="color-scheme"]');
    if (scheme) scheme.content = dark ? 'dark' : 'only light';
    toggle.setAttribute('aria-label', chinese ? (dark ? '切换到浅色模式' : '切换到深色模式') : (dark ? 'Switch to light theme' : 'Switch to dark theme'));
    toggle.setAttribute('aria-pressed', String(dark));
  }
  themeLabel();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('yunxi-theme',root.dataset.theme); } catch (_) {}
    themeLabel();
  });
  function select(link) {
    links.forEach(item => item === link ? item.setAttribute('aria-current',item.hash ? 'location' : 'page') : item.removeAttribute('aria-current'));
    indicator.style.width = link.offsetWidth + 'px';
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
  }
  let queued = false;
  function update() {
    queued = false;
    let active = links.find(link => link.getAttribute('aria-current') === 'page') ?? links[0];
    links.forEach(link => {
      if (link.pathname !== location.pathname || !link.hash) return;
      const target = document.getElementById(link.hash.slice(1));
      if (target && target.getBoundingClientRect().top <= 180) active = link;
    });
    select(active);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1,scrollY / max) : 0})`;
  }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  links.forEach(link => link.addEventListener('click', () => select(link)));
  document.fonts.ready.then(update);
  update();
  const top = document.getElementById('backToTop');
  const showTop = () => top.classList.toggle('visible', scrollY > 360);
  window.addEventListener('scroll', showTop, { passive: true });
  showTop();
  top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' }));

  const filter = document.querySelector('#tagFilter');
  if (filter) {
    const buttons = filter.querySelectorAll('[data-filter]');
    const projects = document.querySelectorAll('.project-row[data-kind]');
    filter.hidden = false;
    filter.addEventListener('click', event => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      for (const item of buttons) {
        item.classList.toggle('active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      }
      for (const project of projects) {
        project.hidden = button.dataset.filter !== 'all' && project.dataset.kind !== button.dataset.filter;
        if (!project.hidden && !reduced.matches) project.animate(
          [{opacity: .45, transform: 'translateY(6px)'}, {opacity: 1, transform: 'none'}],
          {duration: 250, easing: 'ease-out'}
        );
      }
    });
  }

  const copy = document.querySelector('#email-copy');
  if (copy) {
    const feedback = document.getElementById('copy-feedback');
    let timer;
    copy.addEventListener('click', async event => {
      if (!navigator.clipboard) return;
      event.preventDefault();
      try {
        await navigator.clipboard.writeText(copy.href.slice('mailto:'.length));
        feedback.textContent = chinese ? '邮箱已复制' : 'Email copied';
        clearTimeout(timer);
        timer = setTimeout(() => feedback.textContent = '', 2400);
      } catch { location.href = copy.href; }
    });
  }
  document.querySelector('#academic-content')?.addEventListener('pointermove', event => {
    if (reduced.matches || event.pointerType !== 'mouse') return;
    const row = event.target.closest('.experience-item,.paper-row');
    if (!row) return;
    const rect = row.getBoundingClientRect();
    const paper = row.classList.contains('paper-row');
    row.style.setProperty('--light', (event.clientX - rect.left + (paper ? 14 : 0)) + 'px');
    if (paper) row.style.setProperty('--light-y', (event.clientY - rect.top - 3) + 'px');
  });
})();

// The half turn reverses both ribbon edges after one circuit.
(() => {
  const home = document.querySelector('.glass-monogram');
  const canvas = home.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = 2 * Math.PI;
  let phase = 0, speed = 1, target = 1, frame = 0, last = 0;
  function draw() {
    const scale = canvas.width / 48;
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.clearRect(0,0,48,48);
    ctx.fillStyle = getComputedStyle(home).color;
    const tilt = .15 * Math.sin(phase);
    for (let i = 0; i < 56; i++) {
      const t = tau * i / 56 + phase;
      const x = Math.cos(t), z = Math.sin(t);
      const twist = t / 2 - phase + .4;
      const light = (1 + z) / 2;
      for (let j = -2; j <= 2; j++) {
        const width = j * 1.84;
        const radius = 17.6 + width * Math.cos(twist);
        const px = radius * x;
        const py = radius * z * (x * .91 + tilt) + width * Math.sin(twist);
        ctx.globalAlpha = .32 + light * .68;
        ctx.beginPath();
        ctx.arc(24 + px,24 + py - px * .13,.59 + .18 * light,0,tau);
        ctx.fill();
      }
    }
  }
  function tick(now) {
    frame = 0;
    if (!last || now - last >= 32) {
      speed += (target - speed) * .14;
      phase += Math.min(65, last ? now - last : 0) * .00053 * speed;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    last = 0;
    if (document.hidden || !canvas.offsetWidth) return;
    canvas.width = canvas.height = 48 * Math.max(2,Math.ceil(devicePixelRatio));
    draw();
    if (!reduced.matches) frame = requestAnimationFrame(tick);
  }
  home.addEventListener('pointerenter', () => target = 2.6);
  home.addEventListener('pointerleave', () => target = 1);
  reduced.addEventListener('change',refresh);
  document.addEventListener('visibilitychange',refresh);
  new ResizeObserver(refresh).observe(home);
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  refresh();
})();

// Keep the native cursor hotspot accurate. Only the decorative ring trails it.
(() => {
  const enabled = matchMedia('(any-hover:hover) and (any-pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)');
  const ring = document.createElement('div');
  ring.className = 'pointer-orbit';
  ring.setAttribute('aria-hidden', 'true');
  ring.hidden = true;
  document.body.append(ring);
  const hide = () => { ring.hidden = true; };
  const position = e => e.clientX + 'px ' + e.clientY + 'px';
  document.addEventListener('pointermove', e => {
    if (!enabled.matches || e.pointerType !== 'mouse' || e.buttons) return hide();
    const interactive = e.target.closest('a[href],button:enabled,summary,[role="button"]');
    if (!interactive && e.target.closest('p,blockquote,input,textarea,[contenteditable="true"],.publication-authors')) return hide();
    ring.style.translate = position(e);
    ring.classList.toggle('over-link', !!interactive);
    ring.hidden = false;
  }, {passive:true});
  document.addEventListener('pointerdown', e => {
    if (!enabled.matches || e.pointerType !== 'mouse' || e.button !== 0) return;
    const wave = document.createElement('div');
    wave.className = 'pointer-wave';
    wave.setAttribute('aria-hidden', 'true');
    wave.style.translate = position(e);
    document.body.append(wave);
    setTimeout(() => wave.remove(), 500);
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave', hide);
  document.addEventListener('pointercancel', hide);
  window.addEventListener('blur', hide);
  window.addEventListener('scroll', hide, {passive:true});
  enabled.addEventListener('change', () => {
    hide();
    document.querySelectorAll('.pointer-wave').forEach(wave => wave.remove());
  });
})();
