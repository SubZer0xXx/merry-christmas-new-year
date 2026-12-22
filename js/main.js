/* =========================================================
   For Elyza — 5-Chapter Interactive Digital Gift Logic
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    initAmbientParticles();
  }
  const fireworks = initFireworks(prefersReducedMotion);
  initStoryNavigation(fireworks);
  initEnvelope();
  initScrapbook();
  initMusicPlayer();
});

/* 1. Ambient Glowing Particles & Stars */
function initAmbientParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const count = w < 576 ? 38 : 70;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.9 + 0.6,
    vy: -(Math.random() * 0.35 + 0.12),
    vx: Math.random() * 0.24 - 0.12,
    alpha: Math.random() * 0.65 + 0.2,
    gold: Math.random() > 0.38,
  }));

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  function loop() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold
        ? `rgba(253, 230, 138, ${p.alpha})`
        : `rgba(249, 168, 212, ${p.alpha})`;
      ctx.fill();

      p.y += p.vy;
      p.x += p.vx;
      if (p.y < -6) {
        p.y = h + 6;
        p.x = Math.random() * w;
      }
      if (p.x > w + 6) p.x = -6;
      if (p.x < -6) p.x = w + 6;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* 2. Chapter Navigation, Progress Indicator & Back Button */
function initStoryNavigation(fireworks) {
  let currentChapter = 1;
  const totalChapters = 5;

  const backBtn = document.getElementById('back-btn');
  const labelEl = document.getElementById('chapter-label');
  const dots = document.querySelectorAll('.p-dot');
  const acceptBtn = document.getElementById('accept-gift-btn');
  const replayBtn = document.getElementById('replay-story-btn');
  const nextBtns = document.querySelectorAll('.next-chapter-btn');

  function goToChapter(target) {
    const next = Math.max(1, Math.min(totalChapters, Number(target)));
    currentChapter = next;

    for (let i = 1; i <= totalChapters; i++) {
      const sec = document.getElementById(`chapter-${i}`);
      if (!sec) continue;
      if (i === next) {
        sec.hidden = false;
        sec.classList.add('is-active');
      } else {
        sec.hidden = true;
        sec.classList.remove('is-active');
      }
    }

    document.body.className = `theme-ch-${next}`;
    if (labelEl) labelEl.textContent = `Chapter ${next} of ${totalChapters}`;

    dots.forEach((dot) => {
      const ch = Number(dot.dataset.chapter);
      dot.classList.toggle('is-active', ch === next);
      dot.classList.toggle('is-visited', ch < next);
    });

    if (backBtn) {
      backBtn.classList.toggle('invisible', next === 1);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (next === 5 && fireworks) {
      setTimeout(() => fireworks.salvo(), 350);
    }
  }

  acceptBtn?.addEventListener('click', () => goToChapter(2));
  backBtn?.addEventListener('click', () => goToChapter(currentChapter - 1));
  replayBtn?.addEventListener('click', () => goToChapter(1));

  nextBtns.forEach((btn) => {
    btn.addEventListener('click', () => goToChapter(btn.dataset.next));
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => goToChapter(dot.dataset.chapter));
  });
}

/* 3. Chapter 2: Clickable Envelope */
function initEnvelope() {
  const envelopeCard = document.getElementById('envelope-card');
  const envelopeWrapper = document.getElementById('envelope-wrapper');
  const letterReveal = document.getElementById('letter-reveal');

  if (!envelopeCard || !envelopeWrapper || !letterReveal) return;

  function openEnvelope() {
    envelopeCard.classList.add('is-opening');
    setTimeout(() => {
      envelopeWrapper.classList.add('d-none');
      letterReveal.classList.remove('d-none');
    }, 480);
  }

  envelopeCard.addEventListener('click', openEnvelope);
  envelopeCard.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });
}

/* 4. Chapter 3: Polaroid Scrapbook with Persistent IndexedDB Storage */
function initScrapbook() {
  const grid = document.getElementById('scrapbook-grid');
  const uploadInput = document.getElementById('photo-upload-input');
  const modalEl = document.getElementById('lightboxModal');
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  const counterEl = document.getElementById('lightbox-counter');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!grid || !modalEl) return;

  const defaultPhotos = [
    { id: 'def-1', src: 'assets/images/0624f579-8a7b-47b4-8741-09d4936af46e.jpeg', caption: 'A moment worth keeping' },
    { id: 'def-2', src: 'assets/images/0a9e0b0e-820d-45c5-a58d-bd9ebb695171.jpeg', caption: 'Your smile brightens everything' },
    { id: 'def-3', src: 'assets/images/605d65a3-ebae-4689-a6fd-058813cf65a3.jpeg', caption: 'Ordinary days made special' },
    { id: 'def-4', src: 'assets/images/725c18f2-d4c7-44de-803a-46e4145c28e1.jpeg', caption: 'One of my favorite memories' },
    { id: 'def-5', src: 'assets/images/78027f99-66d6-4a11-b68b-0d708dd74b6e.jpeg', caption: 'Time stood still right here' },
    { id: 'def-6', src: 'assets/images/89ca913f-ec3d-4b0c-a079-c71d84b326a7.jpeg', caption: 'Little moments, big meaning' },
    { id: 'def-7', src: 'assets/images/b5d7ced7-c8ba-42e6-9e5c-42fa35464de0.jpeg', caption: 'Always grateful for this day' },
    { id: 'def-8', src: 'assets/images/c0ffbcf1-5d4d-4a97-b765-b46922fc85cf.jpeg', caption: 'Cheers to 2026 memories' },
    { id: 'def-9', src: 'assets/images/d6e7d876-47aa-4631-9828-5ca4a2939d92.jpeg', caption: 'Captured from the heart' },
    { id: 'def-10', src: 'assets/images/f16dcf76-8cb5-4db7-afd2-0c5df69bf475.jpeg', caption: 'Here’s to more memories ahead' },
  ];

  const DB_NAME = 'elyza_scrapbook_db';
  const STORE_NAME = 'photos';
  let photos = [];
  let currentIndex = 0;
  const modal = new bootstrap.Modal(modalEl);

  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadAllPhotos() {
    try {
      const db = await openDB();
      const items = await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });

      if (items.length === 0) {
        for (let i = 0; i < defaultPhotos.length; i++) {
          const item = { ...defaultPhotos[i], order: i };
          await savePhotoItem(item);
        }
        photos = defaultPhotos.map((p, i) => ({ ...p, order: i }));
      } else {
        photos = items.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
      }
    } catch {
      photos = [...defaultPhotos];
    }
    renderScrapbook();
  }

  async function savePhotoItem(item) {
    try {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(item);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      // Fallback gracefully if IndexedDB is unavailable
    }
  }

  function showLightbox(idx) {
    if (!photos.length) return;
    currentIndex = (idx + photos.length) % photos.length;
    const item = photos[currentIndex];
    imgEl.src = item.src;
    imgEl.alt = item.caption;
    captionEl.textContent = item.caption;
    counterEl.textContent = `${currentIndex + 1} / ${photos.length}`;
  }

  function renderScrapbook() {
    grid.innerHTML = '';
    photos.forEach((photo, idx) => {
      const card = document.createElement('div');
      card.className = 'polaroid-card';

      const tape = document.createElement('div');
      tape.className = 'polaroid-tape';

      const imgWrap = document.createElement('div');
      imgWrap.className = 'polaroid-img-wrap';
      imgWrap.setAttribute('role', 'button');
      imgWrap.setAttribute('tabindex', '0');
      imgWrap.setAttribute('aria-label', `Enlarge photo: ${photo.caption}`);

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.caption;
      img.loading = 'lazy';
      imgWrap.appendChild(img);

      const open = () => {
        showLightbox(idx);
        modal.show();
      };
      imgWrap.addEventListener('click', open);
      imgWrap.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });

      const captionRow = document.createElement('div');
      captionRow.className = 'polaroid-caption-row';

      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'polaroid-caption-input';
      input.value = photo.caption;
      input.maxLength = 70;
      input.setAttribute('aria-label', 'Edit photo caption');

      input.addEventListener('change', async () => {
        const updated = input.value.trim() || 'Our special memory';
        input.value = updated;
        photo.caption = updated;
        await savePhotoItem(photo);
      });

      captionRow.appendChild(input);
      card.appendChild(tape);
      card.appendChild(imgWrap);
      card.appendChild(captionRow);
      grid.appendChild(card);
    });
  }

  function resizeImageToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const image = new Image();
        image.onload = () => {
          const maxDim = 1400;
          let { width, height } = image;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          canvas.getContext('2d').drawImage(image, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        };
        image.onerror = reject;
        image.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  uploadInput?.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    for (const file of files) {
      if (!file.type.startsWith('image/')) continue;
      const dataUrl = await resizeImageToDataUrl(file);
      const newPhoto = {
        id: `up-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        src: dataUrl,
        caption: 'A new memory with you',
        order: photos.length,
      };
      photos.push(newPhoto);
      await savePhotoItem(newPhoto);
    }
    renderScrapbook();
    uploadInput.value = '';
  });

  prevBtn?.addEventListener('click', () => showLightbox(currentIndex - 1));
  nextBtn?.addEventListener('click', () => showLightbox(currentIndex + 1));

  loadAllPhotos();
}

/* 5. Chapter 5: New Year Fireworks Canvas */
function initFireworks(reducedMotion) {
  const section = document.getElementById('chapter-5');
  const canvas = document.getElementById('fireworks-canvas');
  const launchBtn = document.getElementById('launch-fireworks-btn');
  if (!section || !canvas) return null;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let running = false;
  const palette = ['#fde68a', '#fbbf24', '#f9a8d4', '#f472b6', '#fff9f5'];

  function resize() {
    canvas.width = section.clientWidth || window.innerWidth;
    canvas.height = section.clientHeight || window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function createBurst(x, y) {
    if (reducedMotion) return;
    resize();
    const count = 44;
    const color = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
      const speed = Math.random() * 4.2 + 1.4;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.016 + 0.012,
        color,
        size: Math.random() * 2.4 + 1.4,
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
    resize();
    const w = canvas.width;
    const h = canvas.height;
    createBurst(w * 0.25, h * 0.3);
    setTimeout(() => createBurst(w * 0.75, h * 0.28), 260);
    setTimeout(() => createBurst(w * 0.5, h * 0.2), 520);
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

  return { salvo };
}

/* 6. "Mistletoe" (Justin Bieber) Acoustic/Music-Box Instrumental (Manual Play/Pause) */
function initMusicPlayer() {
  const toggleBtn = document.getElementById('music-toggle');
  const icon = document.getElementById('music-icon');
  const label = document.getElementById('music-label');
  if (!toggleBtn) return;

  let audioCtx = null;
  let isPlaying = false;
  let timerId = null;
  let noteIndex = 0;

  // "Mistletoe" (Key of A major): [melodyHz, durationSec, bassChordHz (optional)]
  const melody = [
    // "It's the most beautiful time of the year" (A major)
    [554.37, 0.28, 220.0], [554.37, 0.28, 0], [493.88, 0.28, 0], [440.0, 0.42, 0],
    [369.99, 0.28, 0], [440.0, 0.28, 0], [493.88, 0.28, 0], [440.0, 0.65, 0],
    // "Lights fill the streets spreading so much cheer" (F#m)
    [554.37, 0.28, 185.0], [554.37, 0.28, 0], [493.88, 0.28, 0], [440.0, 0.42, 0],
    [369.99, 0.28, 0], [440.0, 0.28, 0], [493.88, 0.28, 0], [440.0, 0.65, 0],
    // "I should be playing in the winter snow" (D major)
    [554.37, 0.28, 146.83], [554.37, 0.28, 0], [493.88, 0.28, 0], [440.0, 0.32, 0],
    [369.99, 0.28, 0], [329.63, 0.28, 0], [369.99, 0.28, 0], [440.0, 0.55, 0],
    // "But I'mma be under the mistletoe" (E major)
    [329.63, 0.24, 164.81], [369.99, 0.24, 0], [440.0, 0.28, 0], [493.88, 0.28, 0],
    [554.37, 0.32, 0], [493.88, 0.24, 0], [440.0, 0.28, 0], [369.99, 0.24, 0], [440.0, 0.7, 0],
    // "With you, shawty with you" (A -> F#m)
    [554.37, 0.35, 220.0], [493.88, 0.28, 0], [440.0, 0.55, 0],
    [554.37, 0.28, 185.0], [493.88, 0.28, 0], [440.0, 0.65, 0],
    // "With you, shawty with you" (D -> E)
    [554.37, 0.35, 146.83], [493.88, 0.28, 0], [440.0, 0.55, 0],
    [554.37, 0.28, 164.81], [493.88, 0.28, 0], [440.0, 0.65, 0],
    // "With you, under the mistletoe" (A)
    [554.37, 0.35, 220.0], [493.88, 0.28, 0], [440.0, 0.45, 0],
    [369.99, 0.25, 0], [440.0, 0.25, 0], [493.88, 0.28, 0], [440.0, 0.95, 0],
  ];

  function playNote(freq, duration, bassFreq) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    // Warm acoustic-chime melody
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.085, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration + 0.25);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.28);

    // Soft warm bass pluck on chord changes
    if (bassFreq > 0) {
      const bassOsc = audioCtx.createOscillator();
      const bassGain = audioCtx.createGain();
      bassOsc.type = 'sine';
      bassOsc.frequency.setValueAtTime(bassFreq, now);

      bassGain.gain.setValueAtTime(0.001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.06, now + 0.03);
      bassGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.1);

      bassOsc.connect(bassGain);
      bassGain.connect(audioCtx.destination);
      bassOsc.start(now);
      bassOsc.stop(now + 1.15);
    }
  }

  function scheduleNext() {
    if (!isPlaying) return;
    const [freq, dur, bass] = melody[noteIndex % melody.length];
    playNote(freq, dur, bass);
    noteIndex++;
    timerId = setTimeout(scheduleNext, dur * 1000);
  }

  toggleBtn.addEventListener('click', () => {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();

    isPlaying = !isPlaying;
    if (isPlaying) {
      scheduleNext();
    } else if (timerId) {
      clearTimeout(timerId);
    }

    toggleBtn.classList.toggle('is-playing', isPlaying);
    toggleBtn.setAttribute('aria-pressed', String(isPlaying));
    if (icon) icon.className = isPlaying ? 'bi bi-pause-circle-fill me-1' : 'bi bi-music-note-beamed me-1';
    if (label) label.textContent = isPlaying ? 'Pause' : 'Mistletoe';
  });
}
