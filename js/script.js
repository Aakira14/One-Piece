'use strict';

/* ── Data ───────────────────────────────────────────── */
const JP = [
    ['海賊王','麦わら','悪魔の実','ゴムゴム','仲間','冒険','自由','夢','戦え','海','王','覇気'],
    ['三刀流','剣士','鬼斬り','覇気','刀','武士','強さ','誓い','地獄','斬る','剣','魂'],
    ['航海士','天候棒','嵐','地図','海図','風','波','羅針盤','宝','海','星','嵐'],
    ['狙撃手','勇気','嘘','星','射撃','英雄','夢','戦士','弾','神','勇','炎'],
    ['料理人','蹴り','炎','愛','美食','黒足','誓い','炎脚','戦え','火','愛','夢'],
    ['医者','綿毛','変身','仲間','治療','夢','人間','雪','愛','桜','命','心'],
    ['考古学','歴史','花','悪魔','百本','謎','遺跡','知識','闇','光','真実','花'],
    ['船大工','鉄','超','改造','海賊船','夢','未来','鋼','炎','力','超','鉄'],
    ['音楽家','骸骨','魂','歌','剣','死','生','仲間','海','夢','骨','魂'],
    ['舵手','魚人','海','波','力','仲間','義理','海王類','誓い','嵐','海','流'],
];

// Devil fruit particle configs per character
const DF_CONFIG = [
    { color:'#D7262E', shape:'circle',  count:18 }, // Luffy  - rubber red
    { color:'#A5D6A7', shape:'slash',   count:12 }, // Zoro   - sword green
    { color:'#FFD180', shape:'spark',   count:20 }, // Nami   - lightning
    { color:'#D7CCC8', shape:'circle',  count:14 }, // Usopp  - smoke
    { color:'#FFF9C4', shape:'flame',   count:16 }, // Sanji  - fire
    { color:'#B3E5FC', shape:'circle',  count:22 }, // Chopper- pink
    { color:'#CE93D8', shape:'petal',   count:18 }, // Robin  - flower
    { color:'#80D8FF', shape:'spark',   count:16 }, // Franky - laser
    { color:'#E0E0E0', shape:'circle',  count:14 }, // Brook  - soul
    { color:'#4FC3F7', shape:'circle',  count:20 }, // Jinbe  - water
];

/* ── DOM ────────────────────────────────────────────── */
const splash      = document.getElementById('splash');
const splashBtn   = document.getElementById('splash-enter');
const container   = document.getElementById('scroll-container');
const sections    = [...document.querySelectorAll('.character-section')];
const progressEl  = document.getElementById('progress-bar');
const navDotsEl   = document.getElementById('nav-dots');
const audioBg     = document.getElementById('audio-bg');
const audioSplash = document.getElementById('audio-splash');
const audioBinks  = document.getElementById('audio-binks');
const btnMute     = document.getElementById('btn-mute');
const btnBinks    = document.getElementById('btn-binks');

let current  = 0;
let locked   = false;
let muted    = false;
let binksOn  = false;

/* ── Splash + local audio ────────────────────────────── */
audioSplash.volume = 0.5;
audioSplash.play().catch(() => {});

splashBtn.addEventListener('click', () => {
    splash.classList.add('hidden');
    audioSplash.pause();
    audioBg.volume = 0.35;
    audioBg.play().catch(() => {});
    sections[0].classList.add('active');
    updateUI();
});

btnMute.addEventListener('click', () => {
    muted = !muted;
    audioBg.muted = muted;
    audioBinks.muted = muted;
    btnMute.classList.toggle('active', !muted);
    btnMute.textContent = muted ? '🔇' : '♪';
});

btnBinks.addEventListener('click', () => {
    binksOn = !binksOn;
    btnBinks.classList.toggle('active', binksOn);
    if (binksOn) {
        audioBg.pause();
        audioBinks.volume = 0.4;
        audioBinks.play().catch(() => {});
    } else {
        audioBinks.pause();
        audioBg.play().catch(() => {});
    }
});

/* ── Nav Dots ───────────────────────────────────────── */
sections.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'nav-dot';
    d.setAttribute('aria-label', `Character ${i + 1}`);
    d.addEventListener('click', () => goTo(i));
    navDotsEl.appendChild(d);
});
const dots = () => [...navDotsEl.querySelectorAll('.nav-dot')];

/* ── JP Words ───────────────────────────────────────── */
sections.forEach((section, i) => {
    const bg = section.querySelector('.jp-bg');
    JP[i].forEach((word, j) => {
        const span = document.createElement('span');
        span.className = 'jp-word';
        span.textContent = word;
        span.style.cssText = `
            left:${4 + (j * 8.5) % 88}%;
            font-size:${1.5 + (j % 4) * 0.65}rem;
            animation-duration:${9 + (j * 1.9) % 12}s;
            animation-delay:${-(j * 1.5) % 10}s;
        `;
        bg.appendChild(span);
    });
});

/* ── Devil Fruit FX ─────────────────────────────────── */
sections.forEach((section, i) => {
    const fx  = section.querySelector('.devil-fruit-fx');
    const cfg = DF_CONFIG[i];
    for (let j = 0; j < cfg.count; j++) {
        const p = document.createElement('div');
        p.className = 'df-particle';
        const size = 3 + Math.random() * 8;
        p.style.cssText = `
            left:${10 + Math.random() * 80}%;
            bottom:${Math.random() * 40}%;
            width:${size}px; height:${size}px;
            background:${cfg.color};
            box-shadow:0 0 ${size * 2}px ${cfg.color};
            opacity:0;
            animation-duration:${4 + Math.random() * 6}s;
            animation-delay:${Math.random() * 6}s;
        `;
        fx.appendChild(p);
    }
});

/* ── Particle Canvas ────────────────────────────────── */
const canvas = document.getElementById('particle-canvas');
const ctx    = canvas.getContext('2d');
let W, H, particles = [];

function resizeCanvas() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }

function getColor() {
    return getComputedStyle(sections[current]).getPropertyValue('--s').trim() || '#F4C430';
}

function initParticles() {
    particles = Array.from({ length: 60 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.6 + 0.3,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(Math.random() * 0.45 + 0.1),
        alpha: Math.random() * 0.45 + 0.1,
        life: Math.random(),
    }));
}

function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    const col = getColor();
    particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.life += 0.003;
        if (p.life > 1) { p.life = 0; p.x = Math.random() * W; p.y = H + 10; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.globalAlpha = Math.sin(p.life * Math.PI) * p.alpha;
        ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(drawParticles);
}

resizeCanvas(); initParticles(); drawParticles();
window.addEventListener('resize', resizeCanvas);

/* ── Parallax ───────────────────────────────────────── */
document.addEventListener('mousemove', e => {
    const img = sections[current]?.querySelector('[data-parallax]');
    if (!img) return;
    const dx = (e.clientX / W - 0.5) * 18;
    const dy = (e.clientY / H - 0.5) * 10;
    img.style.transform = `translateY(0) scale(1) translate(${dx}px,${dy}px)`;
});

/* ── Ripple on image click ──────────────────────────── */
document.addEventListener('click', e => {
    const img = e.target.closest('.character-image');
    if (!img) return;
    const rect = img.getBoundingClientRect();
    const r = document.createElement('div');
    r.className = 'ripple';
    const size = 60;
    r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size/2}px;top:${e.clientY - rect.top - size/2}px;`;
    img.parentElement.appendChild(r);
    r.addEventListener('animationend', () => r.remove());
});

/* ── Core Transition ────────────────────────────────── */
function goTo(index) {
    if (locked || index === current || index < 0 || index >= sections.length) return;
    locked = true;

    sections[current].classList.remove('active');
    sections[current].classList.add('leaving');
    setTimeout(() => sections[current].classList.remove('leaving'), 450);

    current = index;
    sections[current].classList.add('active');
    sections[current].scrollIntoView({ behavior: 'smooth' });
    updateUI();

    setTimeout(() => { locked = false; }, 750);
}

function updateUI() {
    dots().forEach((d, i) => d.classList.toggle('active', i === current));
    progressEl.style.width = `${(current / (sections.length - 1)) * 100}%`;
}

/* ── Next Buttons ───────────────────────────────────── */
sections.forEach((section, i) => {
    section.querySelector('.next-button').addEventListener('click', () => {
        goTo(i === sections.length - 1 ? 0 : i + 1);
    });
});

/* ── Scroll Sync ────────────────────────────────────── */
container.addEventListener('scroll', () => {
    const idx = Math.round(container.scrollTop / window.innerHeight);
    if (idx !== current && !locked) {
        sections[current].classList.remove('active');
        current = idx;
        sections[current].classList.add('active');
        updateUI();
    }
}, { passive: true });

/* ── Keyboard ───────────────────────────────────────── */
document.addEventListener('keydown', e => {
    if (splash && !splash.classList.contains('hidden')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault(); goTo(current < sections.length - 1 ? current + 1 : 0);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault(); goTo(current > 0 ? current - 1 : sections.length - 1);
    }
});

/* ── Swipe ──────────────────────────────────────────── */
let touchY = 0;
container.addEventListener('touchstart', e => { touchY = e.touches[0].clientY; }, { passive: true });
container.addEventListener('touchend', e => {
    const diff = touchY - e.changedTouches[0].clientY;
    if (Math.abs(diff) > 50) goTo(diff > 0
        ? (current < sections.length - 1 ? current + 1 : 0)
        : (current > 0 ? current - 1 : sections.length - 1));
}, { passive: true });
