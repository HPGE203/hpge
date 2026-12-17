const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const bar = document.querySelector('.sitebar');

if (bar) {
  const measure = () => bar.style.setProperty('--home-nav-height', `${bar.offsetHeight}px`);
  measure();
  if (window.ResizeObserver) new ResizeObserver(measure).observe(bar);
  else window.addEventListener('resize', measure);
}

const back = document.querySelector('.backtop');
if (back) {
  back.addEventListener('click', () => window.scrollTo({
    top: 0,
    behavior: motionPreference.matches ? 'instant' : 'smooth'
  }));
  const updateBack = () => { back.hidden = window.scrollY < 350; };
  window.addEventListener('scroll', updateBack, { passive: true });
  updateBack();
}

const form = document.querySelector('#enquiry');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(form);
  const name = String(formData.get('name') ?? '');
  const body = [
    `Name: ${name}`,
    `Work email: ${formData.get('email') ?? ''}`,
    `Company: ${formData.get('company') ?? ''}`,
    `Area of interest: ${formData.get('interest') ?? ''}`,
    '',
    'Message:',
    String(formData.get('message') ?? '')
  ].join('\n');
  const subject = `Website enquiry from ${name}`;

  window.location.href =
    `mailto:adamson.m@hpge.co.zm?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const result = form.querySelector('#result');
  if (result) result.hidden = false;
});

document.querySelectorAll('.profile-more').forEach(profile => {
  const summary = profile.querySelector('summary');
  if (!summary) return;

  profile.addEventListener('toggle', () => {
    summary.textContent = profile.open ? 'Read less' : 'Read more';
  });
});

const contentCardGroups = document.querySelectorAll('.leads, .dirs');
const equalizeContentCards = () => {
  contentCardGroups.forEach(group => {
    const cards = Array.from(group.children);
    const openProfiles = cards.flatMap(card =>
      Array.from(card.querySelectorAll('.profile-more[open]'))
    );

    cards.forEach(card => card.style.removeProperty('min-height'));
    openProfiles.forEach(profile => { profile.open = false; });

    const minHeight = Math.max(...cards.map(card => card.getBoundingClientRect().height));
    cards.forEach(card => { card.style.minHeight = `${minHeight}px`; });
    openProfiles.forEach(profile => { profile.open = true; });
  });
};

if (contentCardGroups.length) {
  equalizeContentCards();
  window.addEventListener('resize', equalizeContentCards);
  if (document.fonts) document.fonts.ready.then(equalizeContentCards);
}

// Glide existing content upward with scroll position, without hiding it before JavaScript runs.
(() => {
  const groups = [
    '.split', '.storygrid', '.grid', '.valuegrid', '.services', '.serviceeditorial',
    '.sectorlist', '.partnerlogos', '.leads', '.dirs', '.engs',
    '.home-delivery-list', '.contactlayout', '.center'
  ].join(', ');
  const targets = [];
  const collect = element => {
    if (element.matches(groups)) Array.from(element.children).forEach(collect);
    else targets.push(element);
  };
  document.querySelectorAll(
    '.intro > *, .pagehead .wrap > *, .section > .wrap > *, .footgrid > *'
  ).forEach(collect);

  const records = targets.map(target => {
    target.style.removeProperty('opacity');
    target.style.removeProperty('translate');
    return {
      target,
      progress: 0,
      offset: 0,
      appliedTranslate: null,
      pinned: target.contains(document.activeElement)
    };
  });
  let frame = 0;
  let lastFrameTime = 0;

  const scheduleUpdate = () => {
    if (!motionPreference.matches && !frame) frame = requestAnimationFrame(update);
  };

  const update = timestamp => {
    frame = 0;
    if (motionPreference.matches) return;

    const elapsed = lastFrameTime ? Math.min(timestamp - lastFrameTime, 50) : 16;
    lastFrameTime = timestamp;
    const viewportHeight = window.innerHeight;
    const start = viewportHeight * 0.88;
    const end = viewportHeight * 0.24;
    const range = Math.max(start - end, 1);
    const easing = 1 - Math.exp(-elapsed / 440);
    let isMoving = false;

    const updates = records.map(record => {
      if (record.pinned) return { record, progress: 1, offset: 0 };

      const rect = record.target.getBoundingClientRect();
      const originalTop = rect.top - record.offset;
      const targetProgress = Math.min(1, Math.max(0, (start - originalTop) / range));
      const progress = record.progress + (targetProgress - record.progress) * easing;
      const settled = Math.abs(targetProgress - progress) < 0.001;
      const nextProgress = settled ? targetProgress : progress;

      if (!settled) isMoving = true;
      return {
        record,
        progress: nextProgress,
        offset: (1 - nextProgress) * 36
      };
    });

    updates.forEach(({ record, progress, offset }) => {
      record.progress = progress;
      record.offset = offset;
      if (record.pinned) return;

      const translate = `0px ${offset.toFixed(2)}px`;
      if (translate !== record.appliedTranslate) {
        record.target.style.translate = translate;
        record.appliedTranslate = translate;
      }
    });

    if (isMoving) frame = requestAnimationFrame(update);
    else lastFrameTime = 0;
  };

  const resetForReducedMotion = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    lastFrameTime = 0;
    records.forEach(record => {
      record.progress = 0;
      record.offset = 0;
      record.appliedTranslate = null;
      record.target.style.removeProperty('opacity');
      record.target.style.removeProperty('translate');
    });
  };

  // Focused content stays fully visible and does not drift under keyboard users.
  document.addEventListener('focusin', event => {
    records.forEach(record => {
      if (!record.target.contains(event.target)) return;
      record.pinned = true;
      record.progress = 1;
      record.offset = 0;
      record.appliedTranslate = null;
      record.target.style.removeProperty('opacity');
      record.target.style.removeProperty('translate');
    });
  });

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  if (motionPreference.addEventListener) {
    motionPreference.addEventListener('change', event => {
      if (event.matches) resetForReducedMotion();
      else scheduleUpdate();
    });
  } else {
    motionPreference.addListener(event => {
      if (event.matches) resetForReducedMotion();
      else scheduleUpdate();
    });
  }

  if (motionPreference.matches) resetForReducedMotion();
  else scheduleUpdate();
})();
