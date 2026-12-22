/* =========================================================
   Christmas & New Year QR Celebration - Interactive Logic
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initIntroLoader();
  initChristmasLights();
  initFloatingStars();
  if (!prefersReducedMotion) {
    initSnowfall();
  }
  initScrollReveal();
  initCountdown();
  initFireworks(prefersReducedMotion);
  initFlipCards();
  initWishWall();
  initGallery();
  initMusicPlayer();
  initShareButton();
});

/* 1. Festive Intro / Loading Screen */
function initIntroLoader() {
  const loader = document.getElementById('intro-loader');
  if (!loader) return;

  const hideLoader = () => {
    loader.classList.add('is-hidden');
  };

  setTimeout(hideLoader, 750);
  loader.addEventListener('click', hideLoader);
}

/* 2. Twinkling Christmas Lights String */
function initChristmasLights() {
  const strand = document.getElementById('light-strand');
  if (!strand) return;

  const colors = ['red', 'gold', 'green', 'blue'];
  const count = window.innerWidth < 576 ? 14 : 26;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const bulb = document.createElement('li');
    bulb.className = `light-bulb ${colors[i % colors.length]}`;
    fragment.appendChild(bulb);
  }
  strand.appendChild(fragment);
}

/* 3. Floating Golden Stars */
function initFloatingStars() {
  const layer = document.getElementById('stars-layer');
  if (!layer) return;

  const starCount = window.innerWidth < 576 ? 14 : 24;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('span');
    star.className = 'floating-star';
    star.textContent = '✦';
    star.style.left = `${Math.random() * 96 + 2}%`;
    star.style.top = `${Math.random() * 92 + 4}%`;
    star.style.fontSize = `${Math.random() * 12 + 10}px`;
    star.style.setProperty('--dur', `${(Math.random() * 4 + 5).toFixed(1)}s`);
    star.style.animationDelay = `${(Math.random() * 4).toFixed(1)}s`;
    fragment.appendChild(star);
  }
  layer.appendChild(fragment);
}

/* 4. Lightweight Falling Snow Canvas */
function initSnowfall() {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakeCount = width < 576 ? 45 : 85;
  const flakes = Array.from({ length: flakeCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.6 + 1,
    speedY: Math.random() * 1.1 + 0.45,
    speedX: Math.random() * 0.6 - 0.3,
    opacity: Math.random() * 0.55 + 0.3,
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 250, 252, ${f.opacity})`;
      ctx.fill();

      f.y += f.speedY;
      f.x += f.speedX;

      if (f.y > height + 5) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width + 5) f.x = -5;
      if (f.x < -5) f.x = width + 5;
    }
    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* 5. Scroll Reveal Observer */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal-on-scroll');
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

/* 6. Live New Year Countdown */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');
  const heroTextEl = document.getElementById('hero-countdown-text');
  const targetYearEl = document.getElementById('target-year');
  const titleEl = document.getElementById('countdown-title');

  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  if (targetYearEl) targetYearEl.textContent = String(nextYear);

  const targetDate = new Date(nextYear, 0, 1, 0, 0, 0).getTime();

  const pad = (n) => String(n).padStart(2, '0');

  function update() {
    const diff = targetDate - Date.now();
    if (diff <= 0) {
      if (titleEl) titleEl.textContent = `Happy New Year ${nextYear}!`;
      if (heroTextEl) heroTextEl.textContent = `Happy New Year ${nextYear}!`;
      [daysEl, hoursEl, minsEl, secsEl].forEach((el) => {
        if (el) el.textContent = '00';
      });
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = pad(days);
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (minsEl) minsEl.textContent = pad(mins);
    if (secsEl) secsEl.textContent = pad(secs);
    if (heroTextEl) {
      heroTextEl.textContent = `${days}d ${pad(hours)}h ${pad(mins)}m ${pad(secs)}s until ${nextYear}`;
    }
  }

  update();
  setInterval(update, 1000);
}

/* 7. Interactive Fireworks Canvas */
function initFireworks(reducedMotion) {
  const section = document.getElementById('new-year');
  const canvas = document.getElementById('fireworks-canvas');
  const launchBtn = document.getElementById('launch-fireworks-btn');
  if (!section || !canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let running = false;

  const palette = ['#fbbf24', '#fde68a', '#ef4444', '#38bdf8', '#e2e8f0', '#4ade80'];

  function resize() {
    canvas.width = section.clientWidth;
    canvas.height = section.clientHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function createBurst(x, y) {
    if (reducedMotion) return;
    const count = 42;
    const color = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
      const speed = Math.random() * 4.2 + 1.6;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.018 + 0.014,
        color,
        size: Math.random() * 2.4 + 1.5,
      });
    }
    if (!running) {
      running = true;
      requestAnimationFrame(loop);
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.alpha > 0.02);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.alpha -= p.decay;

      ctx.globalAlpha = Math.max(p.alpha, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (particles.length > 0) {
      requestAnimationFrame(loop);
    } else {
      running = false;
    }
  }

  function celebratorySalvo() {
    const w = canvas.width;
    const h = canvas.height;
    createBurst(w * 0.28, h * 0.32);
    setTimeout(() => createBurst(w * 0.72, h * 0.28), 220);
    setTimeout(() => createBurst(w * 0.5, h * 0.22), 450);
  }

  if (launchBtn) {
    launchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      celebratorySalvo();
    });
  }

  section.addEventListener('click', (e) => {
    if (e.target.closest('button, a')) return;
    const rect = section.getBoundingClientRect();
    createBurst(e.clientX - rect.left, e.clientY - rect.top);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        celebratorySalvo();
        observer.disconnect();
      }
    },
    { threshold: 0.35 }
  );
  observer.observe(section);
}

/* 8. Interactive Digital Message Cards */
function initFlipCards() {
  const cards = document.querySelectorAll('.flip-card');
  cards.forEach((card) => {
    const toggle = () => {
      const flipped = card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', String(flipped));
    };
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });
}

/* 9. Personalized Holiday Wishes */
function initWishWall() {
  const form = document.getElementById('wish-form');
  const nameInput = document.getElementById('wish-name');
  const textInput = document.getElementById('wish-text');
  const wall = document.getElementById('wish-wall');
  const countBadge = document.getElementById('wish-count');
  const chips = document.querySelectorAll('.btn-wish-chip');

  if (!form || !wall) return;

  const STORAGE_KEY = 'holiday_wishes_v1';
  const defaultWishes = [
    {
      name: 'Elena & Marco',
      text: 'Wishing everyone a season filled with warm hugs, good food, and joyful laughter!',
    },
    {
      name: 'Auntie Clara',
      text: 'May the Christmas star guide your family to peace and bright blessings in 2027.',
    },
    {
      name: 'Sam',
      text: 'Cheers to new beginnings, great health, and unforgettable memories ahead!',
    },
  ];

  let wishes = defaultWishes;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) wishes = parsed;
    }
  } catch {
    wishes = defaultWishes;
  }

  function render() {
    wall.innerHTML = '';
    wishes.forEach((w) => {
      const item = document.createElement('div');
      item.className = 'wish-item';

      const author = document.createElement('div');
      author.className = 'wish-author';
      author.textContent = w.name;

      const body = document.createElement('p');
      body.className = 'wish-body';
      body.textContent = w.text;

      item.appendChild(author);
      item.appendChild(body);
      wall.appendChild(item);
    });

    if (countBadge) {
      countBadge.textContent = `${wishes.length} ${wishes.length === 1 ? 'Wish' : 'Wishes'}`;
    }
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      textInput.value = chip.dataset.wish || '';
      textInput.focus();
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const text = textInput.value.trim();
    if (!name || !text) {
      form.classList.add('was-validated');
      return;
    }

    wishes.unshift({ name, text });
    if (wishes.length > 20) wishes = wishes.slice(0, 20);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors
    }

    render();
    form.reset();
    form.classList.remove('was-validated');
  });

  render();
}

/* 10. Festive Photo Gallery & Lightbox */
function initGallery() {
  const grid = document.getElementById('gallery-grid');
  const modalEl = document.getElementById('lightboxModal');
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  const counterEl = document.getElementById('lightbox-counter');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!grid || !modalEl) return;

  const photos = [
    { src: 'assets/images/0624f579-8a7b-47b4-8741-09d4936af46e.jpeg', caption: 'Warm Holiday Gathering' },
    { src: 'assets/images/0a9e0b0e-820d-45c5-a58d-bd9ebb695171.jpeg', caption: 'Festive Smiles & Joy' },
    { src: 'assets/images/605d65a3-ebae-4689-a6fd-058813cf65a3.jpeg', caption: 'Season of Togetherness' },
    { src: 'assets/images/725c18f2-d4c7-44de-803a-46e4145c28e1.jpeg', caption: 'Golden Holiday Glow' },
    { src: 'assets/images/78027f99-66d6-4a11-b68b-0d708dd74b6e.jpeg', caption: 'Cherished Celebration' },
    { src: 'assets/images/89ca913f-ec3d-4b0c-a079-c71d84b326a7.jpeg', caption: 'Winter Wonderland Moments' },
    { src: 'assets/images/b5d7ced7-c8ba-42e6-9e5c-42fa35464de0.jpeg', caption: 'Sparkling Memories' },
    { src: 'assets/images/c0ffbcf1-5d4d-4a97-b765-b46922fc85cf.jpeg', caption: 'Cheers to Great Times' },
    { src: 'assets/images/d6e7d876-47aa-4631-9828-5ca4a2939d92.jpeg', caption: 'Heartfelt Traditions' },
    { src: 'assets/images/f16dcf76-8cb5-4db7-afd2-0c5df69bf475.jpeg', caption: 'Unforgettable Year Together' },
  ];

  let currentIndex = 0;
  const modal = new bootstrap.Modal(modalEl);

  function showPhoto(index) {
    currentIndex = (index + photos.length) % photos.length;
    const item = photos[currentIndex];
    imgEl.src = item.src;
    imgEl.alt = item.caption;
    captionEl.textContent = item.caption;
    counterEl.textContent = `${currentIndex + 1} / ${photos.length}`;
  }

  photos.forEach((photo, idx) => {
    const col = document.createElement('div');
    col.className = 'col-6 col-md-4 col-lg-3';

    const card = document.createElement('div');
    card.className = 'gallery-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `View photo: ${photo.caption}`);

    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.caption;
    img.loading = 'lazy';

    const overlay = document.createElement('div');
    overlay.className = 'gallery-overlay';
    overlay.textContent = photo.caption;

    card.appendChild(img);
    card.appendChild(overlay);
    col.appendChild(card);
    grid.appendChild(col);

    const open = () => {
      showPhoto(idx);
      modal.show();
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  prevBtn?.addEventListener('click', () => showPhoto(currentIndex - 1));
  nextBtn?.addEventListener('click', () => showPhoto(currentIndex + 1));
}

/* 11. Web Audio API Christmas Instrumental Music Box (No Autoplay) */
function initMusicPlayer() {
  const toggleBtn = document.getElementById('music-toggle');
  const heroBtn = document.getElementById('hero-music-btn');
  const icon = document.getElementById('music-icon');
  const label = document.getElementById('music-label');

  if (!toggleBtn) return;

  let audioCtx = null;
  let isPlaying = false;
  let timerId = null;
  let noteIndex = 0;

  // Frequencies (Hz) for a warm "We Wish You a Merry Christmas" & "Jingle Bells" music box medley
  const melody = [
    // We Wish You a Merry Christmas
    [293.66, 0.35], [392.0, 0.35], [392.0, 0.18], [440.0, 0.18], [392.0, 0.18], [369.99, 0.18], [329.63, 0.35], [329.63, 0.35],
    [329.63, 0.35], [440.0, 0.35], [440.0, 0.18], [493.88, 0.18], [440.0, 0.18], [392.0, 0.18], [369.99, 0.35], [293.66, 0.35],
    [293.66, 0.35], [493.88, 0.35], [493.88, 0.18], [523.25, 0.18], [493.88, 0.18], [440.0, 0.18], [392.0, 0.35], [329.63, 0.35],
    [293.66, 0.18], [293.66, 0.18], [329.63, 0.35], [440.0, 0.35], [369.99, 0.35], [392.0, 0.7],
    // Jingle Bells chorus motif
    [329.63, 0.25], [329.63, 0.25], [329.63, 0.5],
    [329.63, 0.25], [329.63, 0.25], [329.63, 0.5],
    [329.63, 0.25], [392.0, 0.25], [261.63, 0.35], [293.66, 0.2], [329.63, 0.7],
    [349.23, 0.25], [349.23, 0.25], [349.23, 0.35], [349.23, 0.2],
    [349.23, 0.25], [329.63, 0.25], [329.63, 0.25], [329.63, 0.2],
    [392.0, 0.25], [392.0, 0.25], [349.23, 0.25], [293.66, 0.25], [261.63, 0.85],
  ];

  function playBellNote(freq, duration) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration + 0.25);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.28);
    osc2.stop(now + duration + 0.28);
  }

  function scheduleNext() {
    if (!isPlaying) return;
    const [freq, dur] = melody[noteIndex % melody.length];
    playBellNote(freq, dur);
    noteIndex++;
    timerId = setTimeout(scheduleNext, dur * 1000);
  }

  function updateUI() {
    toggleBtn.classList.toggle('is-playing', isPlaying);
    toggleBtn.setAttribute('aria-pressed', String(isPlaying));
    if (icon) icon.className = isPlaying ? 'bi bi-pause-circle-fill' : 'bi bi-music-note-beamed';
    if (label) label.textContent = isPlaying ? 'Pause Music' : 'Play Music';
    if (heroBtn) {
      heroBtn.innerHTML = isPlaying
        ? '<i class="bi bi-pause-circle me-2"></i>Pause Holiday Tune'
        : '<i class="bi bi-volume-up me-2"></i>Play Holiday Tune';
    }
  }

  function toggleMusic() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    isPlaying = !isPlaying;
    if (isPlaying) {
      scheduleNext();
    } else if (timerId) {
      clearTimeout(timerId);
    }
    updateUI();
  }

  toggleBtn.addEventListener('click', toggleMusic);
  heroBtn?.addEventListener('click', toggleMusic);
}

/* 12. Share QR / Greeting Link */
function initShareButton() {
  const shareBtn = document.getElementById('share-btn');
  const feedback = document.getElementById('share-feedback');
  if (!shareBtn) return;

  shareBtn.addEventListener('click', async () => {
    const shareData = {
      title: 'Merry Christmas & Happy New Year!',
      text: 'Open this digital Christmas & New Year greeting!',
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        feedback?.classList.remove('d-none');
        setTimeout(() => feedback?.classList.add('d-none'), 3000);
      }
    } catch {
      // User cancelled share
    }
  });
}
