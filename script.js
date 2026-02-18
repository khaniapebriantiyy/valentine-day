// ╔══════════════════════════════════════╗
// ║        VALENTINE CONFIG              ║
// ║  Ganti isi di sini sesuai keinginan  ║
// ╚══════════════════════════════════════╝
const CONFIG = {
    photoboothLink: 'https://caniaphotobooth.netlify.app/', // ← GANTI dengan link photobooth kamu!
    finalMessage: `Makasih ya sudah hadir dan bikin hariku selalu terasa cukup. Kamu adalah alasan kenapa senyum itu mudah muncul. Semoga hari harimu selalu penuh kehangatan dan kebahagiaan. Aku selalu ada untukmu. Happy Valentine 💕`,
    noEscapeTexts: [
        "Eits, ga bisa 😝",
        "Hehe, coba lagi 😜",
        "Yaudah deh, aku anggap YES ya! 💕"
    ],
};

// ── STATE ──
const state = {
    currentPage: 1,
    noClickCount: 0,
    bouquetTaken: false,
    musicPlaying: false
};

// ── ELEMENT HELPERS ──
const $ = id => document.getElementById(id);

const els = {
    yesBtn:           $('yesBtn'),
    noBtn:            $('noBtn'),
    noEscapeText:     $('noEscapeText'),
    nextToPage3:      $('nextToPage3'),
    backToPage1:      $('backToPage1'),
    bouquet:          $('bouquet'),
    takeBouquet:      $('takeBouquet'),
    nextToPage4:      $('nextToPage4'),
    bouquetMessage:   $('bouquetMessage'),
    petalsContainer:  $('petalsContainer'),
    nextToPage5:      $('nextToPage5'),
    restartBtn:       $('restartBtn'),
    copyBtn:          $('copyBtn'),
    confettiContainer:$('confettiContainer'),
    musicBtn:         $('musicBtn'),
    bgMusic:          $('bgMusic'),
    heartCanvas:      $('heartCanvas'),
    envelopeWrapper:  $('envelopeWrapper'),
    envelope:         $('envelope'),
    finalContent:     $('finalContent'),
    copyNotif:        $('copyNotif'),
    photoboothBtn:    $('photoboothBtn'),
};

// Apply photobooth link from config
els.photoboothBtn.href = CONFIG.photoboothLink;

// ════════════════════════════════════════
//  NAVIGATION
// ════════════════════════════════════════
function navigateTo(n) {
    const cur = $(`page${state.currentPage}`);
    const nxt = $(`page${n}`);
    if (!cur || !nxt) return;

    cur.classList.add('fade-out');
    cur.classList.remove('active');

    setTimeout(() => {
        cur.classList.remove('fade-out');
        nxt.classList.add('active');
        state.currentPage = n;
        if (n === 3) startFallingPetals();
        if (n === 5) resetEnvelope();
    }, 350);
}

// ════════════════════════════════════════
//  PAGE 1: YES / NO HANDLERS
// ════════════════════════════════════════
function handleYes() {
    navigateTo(2);
    // Auto-play music when YES is clicked
    setTimeout(() => {
        try {
            els.bgMusic.play().then(() => {
                state.musicPlaying = true;
                els.musicBtn.textContent = '🎶';
                els.musicBtn.classList.add('playing');
            }).catch(() => {});
        } catch (e) {}
    }, 500);
}

function handleNo() {
    state.noClickCount++;
    els.noBtn.classList.add('shake');
    setTimeout(() => els.noBtn.classList.remove('shake'), 500);

    const msgs = CONFIG.noEscapeTexts;
    if (state.noClickCount <= 2) {
        els.noEscapeText.textContent = msgs[state.noClickCount - 1];
        els.noEscapeText.classList.remove('hidden');
    } else {
        els.noEscapeText.textContent = msgs[2];
        els.noEscapeText.classList.remove('hidden');
        setTimeout(() => { navigateTo(2); handleYes(); }, 1500);
    }

    // Make button run away after first click
    if (state.noClickCount >= 2) {
        const vw = window.innerWidth - 120;
        const vh = window.innerHeight - 60;
        els.noBtn.style.position = 'fixed';
        els.noBtn.style.zIndex = '9999';
        els.noBtn.style.left = Math.random() * vw + 'px';
        els.noBtn.style.top  = Math.random() * vh + 'px';
    }
}

// ════════════════════════════════════════
//  PAGE 3: BOUQUET
// ════════════════════════════════════════
function handleTakeBouquet() {
    if (state.bouquetTaken) return;
    state.bouquetTaken = true;
    els.bouquet.classList.add('bounce');
    setTimeout(() => {
        els.bouquet.classList.remove('bounce');
        els.bouquetMessage.classList.remove('hidden');
        els.takeBouquet.classList.add('hidden');
        els.nextToPage4.classList.remove('hidden');
    }, 800);
}

// ════════════════════════════════════════
//  PAGE 3: FALLING PETALS
// ════════════════════════════════════════
let petalInterval;

function startFallingPetals() {
    els.petalsContainer.innerHTML = '';
    for (let i = 0; i < 15; i++) setTimeout(() => createPetal(), i * 200);
    if (petalInterval) clearInterval(petalInterval);
    petalInterval = setInterval(() => {
        if (state.currentPage === 3) createPetal();
    }, 600);
}

function createPetal() {
    const p = document.createElement('div');
    p.className = 'petal';
    const colors = ['#f9a8d4', '#f472b6', '#ec4899', '#fbcfe8', '#fbbf24'];
    const size = Math.random() * 16 + 10;
    p.style.cssText = `
        left: ${Math.random() * 100}%;
        width: ${size}px;
        height: ${size}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border: 2px solid rgba(0,0,0,0.1);
        animation-duration: ${Math.random() * 4 + 5}s;
        opacity: ${Math.random() * 0.4 + 0.4};
    `;
    els.petalsContainer.appendChild(p);
    setTimeout(() => p.remove(), 9000);
}

// ════════════════════════════════════════
//  PAGE 5: CONFETTI
// ════════════════════════════════════════
function triggerConfetti() {
    els.confettiContainer.innerHTML = '';
    const items = ['💖', '💕', '💗', '💓', '💞', '✨', '🌸', '🩷', '⭐', '💝'];
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const c = document.createElement('span');
            c.className = 'confetti-heart';
            c.textContent = items[Math.floor(Math.random() * items.length)];
            c.style.cssText = `
                left: ${Math.random() * 100}%;
                font-size: ${Math.random() * 1.5 + 0.9}rem;
                animation-duration: ${Math.random() * 2 + 3}s;
                animation-delay: ${Math.random() * 0.3}s;
            `;
            els.confettiContainer.appendChild(c);
            setTimeout(() => c.remove(), 5000);
        }, i * 40);
    }
}

// ════════════════════════════════════════
//  PAGE 5: ENVELOPE
// ════════════════════════════════════════
function resetEnvelope() {
    els.envelopeWrapper.classList.remove('hidden', 'fade-out');
    els.envelope.classList.remove('opened', 'letter-exit');
    els.finalContent.classList.add('hidden');
    els.finalContent.classList.remove('reveal');
    const hint = $('envelopeHint');
    if (hint) hint.classList.remove('fade');
    const prog = $('page5Progress');
    if (prog) prog.style.display = 'flex';
}

function handleEnvelopeClick() {
    if (els.envelope.classList.contains('opened')) return;
    const hint = $('envelopeHint');
    els.envelope.classList.add('opened');
    if (hint) hint.classList.add('fade');
    setTimeout(() => els.envelope.classList.add('letter-exit'), 600);
    setTimeout(() => els.envelopeWrapper.classList.add('fade-out'), 1200);
    setTimeout(() => {
        els.envelopeWrapper.classList.add('hidden');
        els.finalContent.classList.remove('hidden');
        els.finalContent.classList.add('reveal');
        triggerConfetti();
    }, 1700);
}

// ════════════════════════════════════════
//  COPY MESSAGE
// ════════════════════════════════════════
function handleCopy() {
    const fallback = () => {
        const t = document.createElement('textarea');
        t.value = CONFIG.finalMessage;
        document.body.appendChild(t);
        t.select();
        document.execCommand('copy');
        document.body.removeChild(t);
    };

    const showNotif = () => {
        els.copyNotif.classList.remove('hidden');
        setTimeout(() => els.copyNotif.classList.add('hidden'), 2500);
    };

    navigator.clipboard
        ? navigator.clipboard.writeText(CONFIG.finalMessage).catch(fallback).finally(showNotif)
        : (fallback(), showNotif());
}

// ════════════════════════════════════════
//  RESTART
// ════════════════════════════════════════
function handleRestart() {
    state.noClickCount  = 0;
    state.bouquetTaken  = false;
    els.noBtn.style.cssText = '';
    els.noEscapeText.classList.add('hidden');
    els.bouquetMessage.classList.add('hidden');
    els.takeBouquet.classList.remove('hidden');
    els.nextToPage4.classList.add('hidden');
    els.confettiContainer.innerHTML = '';
    navigateTo(1);
}

// ════════════════════════════════════════
//  MUSIC TOGGLE
// ════════════════════════════════════════
function toggleMusic() {
    if (state.musicPlaying) {
        els.bgMusic.pause();
        state.musicPlaying = false;
        els.musicBtn.textContent = '🎵';
        els.musicBtn.classList.remove('playing');
    } else {
        els.bgMusic.play().then(() => {
            state.musicPlaying = true;
            els.musicBtn.textContent = '🎶';
            els.musicBtn.classList.add('playing');
        }).catch(() => {});
    }
}

// ════════════════════════════════════════
//  HEART PARTICLE SYSTEM (Canvas)
// ════════════════════════════════════════
class HeartParticle {
    constructor(canvas) {
        this.canvas = canvas;
        this.reset(true);
    }

    reset(init) {
        this.x        = Math.random() * this.canvas.width;
        this.y        = init ? Math.random() * this.canvas.height : this.canvas.height + 30;
        this.size     = Math.random() * 14 + 7;
        this.speedY   = Math.random() * 0.9 + 0.4;
        this.speedX   = (Math.random() - 0.5) * 0.5;
        this.opacity  = Math.random() * 0.4 + 0.15;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.02;
        const colors  = ['rgba(255,107,157,', 'rgba(255,179,206,', 'rgba(201,24,74,', 'rgba(199,125,255,'];
        this.color    = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.y -= this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.01) * 0.3;
        this.rotation += this.rotSpeed;
        if (this.y < -30) this.reset(false);
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle   = this.color + this.opacity + ')';
        ctx.beginPath();
        const s = this.size;
        ctx.moveTo(0, s / 4);
        ctx.bezierCurveTo( s / 2, -s / 2,  s,   s / 4, 0, s);
        ctx.bezierCurveTo(-s,     s / 4,  -s / 2, -s / 2, 0, s / 4);
        ctx.fill();
        ctx.restore();
    }
}

(function initParticles() {
    const canvas = els.heartCanvas;
    const ctx    = canvas.getContext('2d');
    const resize = () => {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 30 }, () => new HeartParticle(canvas));

    (function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(ctx); });
        requestAnimationFrame(animate);
    })();
})();

// ════════════════════════════════════════
//  PIXEL BLOCK BACKGROUND
// ════════════════════════════════════════
(function initBgBlocks() {
    const container = $('bgBlocks');
    const colors    = ['#FFB3CE', '#FFD6E7', '#E8D5FF', '#D0F4DE', '#D6EDFF', '#FFF0A0'];

    for (let i = 0; i < 18; i++) {
        const block = document.createElement('div');
        block.className = 'bg-block';
        const size  = Math.floor(Math.random() * 20 + 12);
        const color = colors[Math.floor(Math.random() * colors.length)];
        block.style.cssText = `
            left: ${Math.random() * 100}%;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border: 2px solid rgba(0,0,0,0.15);
            animation-duration: ${Math.random() * 20 + 25}s;
            animation-delay: -${Math.random() * 25}s;
        `;
        container.appendChild(block);
    }
})();

// ════════════════════════════════════════
//  MOUSE CURSOR TRAIL
// ════════════════════════════════════════
let lastTrail = 0;
document.addEventListener('mousemove', e => {
    const now = Date.now();
    if (now - lastTrail < 60) return;
    lastTrail = now;

    const h = document.createElement('span');
    h.className = 'cursor-heart';
    h.textContent = ['💕', '💖', '✨', '🩷'][Math.floor(Math.random() * 4)];
    h.style.cssText = `left:${e.clientX}px; top:${e.clientY}px; font-size:${Math.random() * 8 + 10}px;`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1000);
});

// ════════════════════════════════════════
//  EVENT LISTENERS
// ════════════════════════════════════════
els.yesBtn.addEventListener('click', handleYes);
els.noBtn.addEventListener('click', handleNo);
els.nextToPage3.addEventListener('click', () => navigateTo(3));
els.backToPage1.addEventListener('click', () => navigateTo(1));
els.takeBouquet.addEventListener('click', handleTakeBouquet);
els.nextToPage4.addEventListener('click', () => navigateTo(4));
els.nextToPage5.addEventListener('click', () => navigateTo(5));
els.restartBtn.addEventListener('click', handleRestart);
els.copyBtn.addEventListener('click', handleCopy);
els.musicBtn.addEventListener('click', toggleMusic);
els.envelopeWrapper.addEventListener('click', handleEnvelopeClick);