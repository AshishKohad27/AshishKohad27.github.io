/* =============================================================
   PORTFOLIO JS — Clean, minimal interactions
   ============================================================= */

// Navbar scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40));

// Mobile menu
const toggle = document.getElementById('navToggle');
const menu = document.getElementById('navMenu');
toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    menu.classList.toggle('open');
    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
});
menu.querySelectorAll('.nav__link').forEach(l => l.addEventListener('click', () => {
    toggle.classList.remove('open');
    menu.classList.remove('open');
    document.body.style.overflow = '';
}));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute('href'));
        if (t) t.scrollIntoView({ behavior: 'smooth' });
    });
});

// Scroll reveal
const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('vis');
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

document.querySelectorAll('.anim').forEach(el => io.observe(el));

// Counter animation — reusable
function animateNums(container) {
    container.querySelectorAll('[data-count]').forEach(el => {
        const to = +el.dataset.count, dur = 1600, t0 = performance.now();
        !function tick(now) {
            const p = Math.min((now - t0) / dur, 1);
            el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(tick);
        }(t0);
    });
}

// Observe both hero proof and impact banner
document.querySelectorAll('.hero__proof, .impact-banner').forEach(el => {
    const cio = new IntersectionObserver(e => {
        if (e[0].isIntersecting) { animateNums(el); cio.disconnect(); }
    }, { threshold: 0.3 });
    cio.observe(el);
});

// Active nav link
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav__link:not(.nav__cta)');
window.addEventListener('scroll', () => {
    const y = scrollY + 200;
    sections.forEach(s => {
        if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
            const id = s.getAttribute('id');
            links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + id));
        }
    });
});
