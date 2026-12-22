/* =========================================================
   Romantic Christmas & New Year Love Letter - JS Logic
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initEnvelopeIntro();
  initFairyLights();
  initFloatingStars();
  if (!prefersReducedMotion) {
    initSnowfall();
  }
  initScrollReveal();
  initCountdown();
  initFireworks(prefersReducedMotion);
  initFlipCards();
  initGallery();
  initMusicPlayer();
  initSweetInteractions();
});

/* 1. Sealed Love Letter Intro */
function initEnvelopeIntro() {
  const loader = document.getElementById('intro-loader');
  const openBtn = document.getElementById('open-envelope-btn');
  const sealBtn = document.getElementById('unseal-btn');
  if (!loader) return;

  const openLetter = () => loader.classList.add('is-hidden');

  openBtn?.addEventListener('click', openLetter);
  sealBtn?.addEventListener('click', openLetter);
  sealBtn?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLetter();
    }
  });
}

/* 2. Warm Fairy Lights */
function initFairyLights() {
  const strand = document.getElementById('light-strand');
  if (!strand) return;

  const colors = ['warm', 'rose', 'pearl'];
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
    star.style.fontSize = `${Math.random() * 11 + 9}px`;
    star.style.setProperty('--dur', `${(Math.random() * 4 + 5).toFixed(1)}s`);
    star.style.animationDelay = `${(Math.random() * 4).toFixed(1)}s`;
    fragment.appendChild(star);
  }
  layer.appendChild(fragment);
}

/* 4. Gentle Falling Snow */
function initSnowfall() {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakeCount = width < 576 ? 40 : 75;
  const flakes = Array.from({ length: flakeCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.3 + 0.9,
    speedY: Math.random() * 0.9 + 0.35,
    speedX: Math.random() * 0.5 - 0.25,
    opacity: Math.random() * 0.5 + 0.25,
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
      ctx.fillStyle = `rgba(255, 249, 245, ${f.opacity})`;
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

/* 5. Scroll Reveal */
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

  const nextYear = new Date().getFullYear() + 1;
  if (targetYearEl) targetYearEl.textContent = String(nextYear);
  const targetDate = new Date(nextYear, 0, 1, 0, 0, 0).getTime();
  const pad = (n) => String(n).padStart(2, '0');

  function update() {
    const diff = targetDate - Date.now();
    if (diff <= 0) {
      if (titleEl) titleEl.textContent = `Happy New Year ${nextYear}, My Love!`;
      if (heroTextEl) heroTextEl.textContent = `Happy New Year ${nextYear}, My Love!`;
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
      heroTextEl.textContent = `${days}d ${pad(hours)}h ${pad(mins)}m ${pad(secs)}s until our ${nextYear}`;
    }
  }

  update();
  setInterval(update, 1000);
}

/* 7. Romantic Fireworks Canvas */
function initFireworks(reducedMotion) {
  const section = document.getElementById('new-year');
  const canvas = document.getElementById('fireworks-canvas');
  const launchBtn = document.getElementById('launch-fireworks-btn');
  if (!section || !canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let running = false;

  const palette = ['#fde68a', '#fbbf24', '#fb7185', '#f43f5e', '#fff1f2', '#fcd34d'];

  function resize() {
    canvas.width = section.clientWidth;
    canvas.height = section.clientHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function createBurst(x, y) {
    if (reducedMotion) return;
    const count = 40;
    const color = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
      const speed = Math.random() * 4 + 1.5;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.018 + 0.014,
        color,
        size: Math.random() * 2.2 + 1.4,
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
      p.vy += 0.04;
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

  function salvo() {
    const w = canvas.width;
    const h = canvas.height;
    createBurst(w * 0.28, h * 0.3);
    setTimeout(() => createBurst(w * 0.72, h * 0.28), 240);
    setTimeout(() => createBurst(w * 0.5, h * 0.22), 480);
  }

  launchBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    salvo();
  });

  section.addEventListener('click', (e) => {
    if (e.target.closest('button, a')) return;
    const rect = section.getBoundingClientRect();
    createBurst(e.clientX - rect.left, e.clientY - rect.top);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        salvo();
        observer.disconnect();
      }
    },
    { threshold: 0.35 }
  );
  observer.observe(section);
}

/* 8. Little Love Notes (3D Flip) */
function initFlipCards() {
  document.querySelectorAll('.flip-card').forEach((card) => {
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

/* 9. Our Memories Photo Gallery & Lightbox */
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
    { src: 'assets/images/0624f579-8a7b-47b4-8741-09d4936af46e.jpeg', caption: 'My favorite smile in the world' },
    { src: 'assets/images/0a9e0b0e-820d-45c5-a58d-bd9ebb695171.jpeg', caption: 'Moments I never want to forget' },
    { src: 'assets/images/605d65a3-ebae-4689-a6fd-058813cf65a3.jpeg', caption: 'Pure happiness with you' },
    { src: 'assets/images/725c18f2-d4c7-44de-803a-46e4145c28e1.jpeg', caption: 'Every day feels warmer together' },
    { src: 'assets/images/78027f99-66d6-4a11-b68b-0d708dd74b6e.jpeg', caption: 'You & me, always' },
    { src: 'assets/images/89ca913f-ec3d-4b0c-a079-c71d84b326a7.jpeg', caption: 'Little adventures side by side' },
    { src: 'assets/images/b5d7ced7-c8ba-42e6-9e5c-42fa35464de0.jpeg', caption: 'My favorite place to be' },
    { src: 'assets/images/c0ffbcf1-5d4d-4a97-b765-b46922fc85cf.jpeg', caption: 'Cheers to us and our story' },
    { src: 'assets/images/d6e7d876-47aa-4631-9828-5ca4a2939d92.jpeg', caption: 'Still falling for you every day' },
    { src: 'assets/images/f16dcf76-8cb5-4db7-afd2-0c5df69bf475.jpeg', caption: 'Here’s to forever with you' },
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

/* 10. Soft Romantic Music Box (No Autoplay) */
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

  // Gentle, slow-tempo Silent Night & Auld Lang Syne romantic music-box melody
  const melody = [
    // Silent Night
    [392.0, 0.65], [440.0, 0.25], [392.0, 0.45], [329.63, 1.1],
    [392.0, 0.65], [440.0, 0.25], [392.0, 0.45], [329.63, 1.1],
    [587.33, 0.75], [587.33, 0.35], [493.88, 1.05],
    [523.25, 0.75], [523.25, 0.35], [392.0, 1.05],
    [440.0, 0.7], [440.0, 0.35], [523.25, 0.55], [493.88, 0.25], [440.0, 0.4],
    [392.0, 0.6], [440.0, 0.25], [392.0, 0.4], [329.63, 1.15],
  ];

  function playSoftNote(freq, duration) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration + 0.4);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.45);
  }

  function scheduleNext() {
    if (!isPlaying) return;
    const [freq, dur] = melody[noteIndex % melody.length];
    playSoftNote(freq, dur);
    noteIndex++;
    timerId = setTimeout(scheduleNext, dur * 1000);
  }

  function updateUI() {
    toggleBtn.classList.toggle('is-playing', isPlaying);
    toggleBtn.setAttribute('aria-pressed', String(isPlaying));
    if (icon) icon.className = isPlaying ? 'bi bi-pause-circle-fill' : 'bi bi-music-note-beamed';
    if (label) label.textContent = isPlaying ? 'Pause Song' : 'Play Our Song';
    if (heroBtn) {
      heroBtn.innerHTML = isPlaying
        ? '<i class="bi bi-pause-circle me-2"></i>Pause Our Song'
        : '<i class="bi bi-music-note-beamed me-2"></i>Play Our Song';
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

/* 11. Sweet Kiss Counter & Little Note Back */
function initSweetInteractions() {
  const loveBtn = document.getElementById('send-love-btn');
  const loveCountEl = document.getElementById('love-count');
  const replyForm = document.getElementById('reply-form');
  const replyInput = document.getElementById('reply-input');
  const replyDisplay = document.getElementById('saved-reply-display');

  let count = Number(localStorage.getItem('romantic_kisses_v1') || '0');
  if (loveCountEl) loveCountEl.textContent = String(count);

  loveBtn?.addEventListener('click', () => {
    count++;
    if (loveCountEl) loveCountEl.textContent = String(count);
    try {
      localStorage.setItem('romantic_kisses_v1', String(count));
    } catch {
      // Ignore storage errors
    }
  });

  const savedNote = localStorage.getItem('romantic_reply_v1');
  if (savedNote && replyDisplay) {
    replyDisplay.textContent = `"${savedNote}"`;
    replyDisplay.classList.remove('d-none');
  }

  replyForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = replyInput.value.trim();
    if (!val) return;
    try {
      localStorage.setItem('romantic_reply_v1', val);
    } catch {
      // Ignore storage errors
    }
    if (replyDisplay) {
      replyDisplay.textContent = `"${val}"`;
      replyDisplay.classList.remove('d-none');
    }
    replyInput.value = '';
  });
}
