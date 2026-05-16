let pct = 0;
const pctEl = document.getElementById('loader-pct');
const pctInterval = setInterval(() => {
    pct = Math.min(pct + Math.random() * 8, 100);
    pctEl.textContent = Math.floor(pct) + '%';
    if (pct >= 100) clearInterval(pctInterval);
}, 80);

window.addEventListener('load', () => {
    setTimeout(() => {
        pctEl.textContent = '100%';
        setTimeout(() => {
            document.getElementById('loader').classList.add('hide');
        }, 400);
    }, 1600);
});

// ── PARTICLES ──
(function () {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    let W,
        H,
        pts = [];
    const colors = ['rgba(0,245,255,', 'rgba(255,0,204,', 'rgba(124,0,255,'];

    function resize() {
        W = canvas.width = canvas.offsetWidth;
        H = canvas.height = canvas.offsetHeight;
    }
    function mkPt() {
        return {
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 1.5 + 0.3,
            dx: (Math.random() - 0.5) * 0.35,
            dy: (Math.random() - 0.5) * 0.35,
            c: colors[Math.floor(Math.random() * colors.length)],
            a: Math.random() * 0.5 + 0.2,
        };
    }
    function init() {
        resize();
        pts = Array.from({ length: 100 }, mkPt);
    }
    function draw() {
        ctx.clearRect(0, 0, W, H);
        pts.forEach((p) => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = p.c + p.a + ')';
            ctx.fill();
            p.x += p.dx;
            p.y += p.dy;
            if (p.x < 0 || p.x > W) p.dx *= -1;
            if (p.y < 0 || p.y > H) p.dy *= -1;
        });
        for (let i = 0; i < pts.length; i++) {
            for (let j = i + 1; j < pts.length; j++) {
                const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
                if (d < 90) {
                    ctx.beginPath();
                    ctx.moveTo(pts[i].x, pts[i].y);
                    ctx.lineTo(pts[j].x, pts[j].y);
                    ctx.strokeStyle = `rgba(0,245,255,${0.12 * (1 - d / 90)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }
    window.addEventListener('resize', init);
    init();
    draw();
})();

// ── TYPED TEXT ──
(function () {
    const texts = [
        'welcome to my portfolio website ',
        'Mahasiswa',
        'IT Enthusiast',
        'Future Developer',
        'Web Developer',
        'Gamer',
    ];
    let ti = 0,
        ci = 0,
        del = false;
    const el = document.getElementById('typed-text');
    function type() {
        const cur = texts[ti];
        if (!del) {
            el.textContent = cur.slice(0, ++ci);
            if (ci === cur.length) {
                del = true;
                setTimeout(type, 1800);
                return;
            }
        } else {
            el.textContent = cur.slice(0, --ci);
            if (ci === 0) {
                del = false;
                ti = (ti + 1) % texts.length;
            }
        }
        setTimeout(type, del ? 55 : 95);
    }
    setTimeout(type, 2000);
})();

// ── SCROLL ANIMATIONS ──
const io = new IntersectionObserver(
    (entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                e.target.querySelectorAll('.stagger-child').forEach((c, i) => {
                    setTimeout(() => c.classList.add('visible'), i * 90);
                });
                // progress bars
                e.target
                    .querySelectorAll('.progress-bar-fill')
                    .forEach((bar) => {
                        bar.style.width = bar.dataset.width + '%';
                    });
            }
        });
    },
    { threshold: 0.1 },
);

document
    .querySelectorAll('.fade-up,.fade-left,.fade-right')
    .forEach((el) => io.observe(el));

// ── NAV ACTIVE ──
const secs = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let cur = '';
    secs.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 80) cur = s.id;
    });
    links.forEach((l) =>
        l.classList.toggle('active', l.getAttribute('href') === '#' + cur),
    );
    const btn = document.getElementById('scrollTop');
    btn.classList.toggle('show', window.scrollY > 300);
});

// ── SCROLL TOP ──
document
    .getElementById('scrollTop')
    .addEventListener('click', () =>
        window.scrollTo({ top: 0, behavior: 'smooth' }),
    );

// ── HAMBURGER ──
const ham = document.getElementById('hamburger');
const mob = document.getElementById('mobile-menu');
ham.addEventListener('click', () => {
    mob.classList.toggle('open');
    document.getElementById('icon-open').classList.toggle('hidden');
    document.getElementById('icon-close').classList.toggle('hidden');
});
mob.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
        mob.classList.remove('open');
        document.getElementById('icon-open').classList.remove('hidden');
        document.getElementById('icon-close').classList.add('hidden');
    }),
);

// ── MOUSE GLOW FOLLOW ──
document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    document.getElementById('home').style.background = `
      radial-gradient(ellipse at ${x * 100}% ${y * 100}%, rgba(0,245,255,.08) 0%, transparent 50%),
      radial-gradient(ellipse at ${(1 - x) * 100}% ${(1 - y) * 100}%, rgba(255,0,204,.06) 0%, transparent 50%),
      radial-gradient(ellipse at 50% 80%, rgba(124,0,255,.05) 0%, transparent 60%),
      #020818
    `;
});

document.addEventListener('click', function (e) {
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    document.body.appendChild(ripple);

    setTimeout(() => ripple.remove(), 900);
});

document
    .querySelectorAll('.cp-panel, .social-card, .game-card, .skill-badge')
    .forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
            card.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
