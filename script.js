const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

navLinks.forEach(link => link.addEventListener('click', () => {
  hamburger.classList.remove('active');
  navMenu.classList.remove('active');
}));

function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === currentPage || (currentPage === '' && link.getAttribute('href') === 'index.html'))
      link.classList.add('active');
  });
}
setActiveNavLink();

// ── Navbar scroll shrink ──
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) navbar.classList.toggle('scrolled', window.pageYOffset > 50);
});

// ── Scroll reveal ──
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, entry.target.dataset.delay || 0);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.project-card, .skill-category, .info-item, .contact-item, .about-text p, .page-title, .section-title').forEach((el, i) => {
  el.classList.add('reveal');
  el.dataset.delay = (i % 4) * 100;
  revealObserver.observe(el);
});

// ── Typing effect on hero greeting ──
const greetingEl = document.querySelector('.hero-greeting');
if (greetingEl) {
  const text = greetingEl.textContent;
  greetingEl.textContent = '';
  greetingEl.style.borderRight = '2px solid var(--accent)';
  let idx = 0;
  const type = () => {
    if (idx < text.length) {
      greetingEl.textContent += text[idx++];
      setTimeout(type, 80);
    } else {
      setTimeout(() => greetingEl.style.borderRight = 'none', 600);
    }
  };
  setTimeout(type, 600);
}

// ── Animated skill bar numbers ──
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target.querySelector('.skill-progress');
      const span = entry.target.querySelector('span');
      if (bar) {
        const width = bar.style.width;
        const pct = parseInt(width);
        bar.style.width = '0';
        setTimeout(() => { bar.style.transition = 'width 1.2s cubic-bezier(0.4,0,0.2,1)'; bar.style.width = width; }, 100);
        if (span && pct) {
          let count = 0;
          const step = () => {
            if (count < pct) { count++; span.dataset.pct = count + '%'; requestAnimationFrame(step); }
          };
          step();
        }
      }
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-item').forEach(el => skillObserver.observe(el));

// ── Card tilt effect ──
document.querySelectorAll('.project-card, .skill-category').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    card.style.transform = `translateY(-8px) rotateX(${y}deg) rotateY(${x}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });
});

// ── Floating particles on hero ──
const hero = document.querySelector('.hero');
if (hero) {
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('span');
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      position:absolute;
      width:${size}px; height:${size}px;
      background:rgba(168,85,247,${Math.random() * 0.4 + 0.1});
      border-radius:50%;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      animation: floatParticle ${Math.random() * 8 + 6}s ease-in-out infinite;
      animation-delay:${Math.random() * 4}s;
      pointer-events:none;
      z-index:0;
    `;
    hero.appendChild(p);
  }
}

// ── Contact form ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    if (!name || !email || !subject || !message) return showNotification('Please fill in all fields', 'error');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showNotification('Please enter a valid email address', 'error');
    showNotification("Message sent successfully! I'll get back to you soon.", 'success');
    contactForm.reset();
  });
}

function showNotification(message, type) {
  const el = document.createElement('div');
  el.textContent = message;
  el.style.cssText = `position:fixed;top:20px;right:20px;padding:15px 20px;background:${type === 'success' ? '#7C3AED' : '#ef4444'};color:white;border-radius:12px;box-shadow:0 10px 30px rgba(124,58,237,0.4);z-index:10000;animation:slideIn 0.3s ease-out;font-size:0.9rem;max-width:300px`;
  document.body.appendChild(el);
  setTimeout(() => { el.style.animation = 'slideOut 0.3s ease-out forwards'; setTimeout(() => el.remove(), 300); }, 3000);
}

// ── Scroll to top ──
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.style.cssText = 'position:fixed;bottom:30px;right:30px;width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#7C3AED,#A855F7);color:white;border:none;cursor:pointer;display:none;align-items:center;justify-content:center;z-index:999;box-shadow:0 8px 25px rgba(124,58,237,0.5);transition:all 0.3s ease;font-size:1rem';
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
  scrollTopBtn.style.display = window.pageYOffset > 300 ? 'flex' : 'none';
});
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
scrollTopBtn.addEventListener('mouseenter', () => scrollTopBtn.style.transform = 'scale(1.15) translateY(-2px)');
scrollTopBtn.addEventListener('mouseleave', () => scrollTopBtn.style.transform = '');

// ── Ripple on buttons ──
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `position:absolute;width:${size}px;height:${size}px;background:rgba(255,255,255,0.35);border-radius:50%;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;pointer-events:none;animation:ripple 0.6s ease-out`;
    this.style.cssText += ';position:relative;overflow:hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// ── Inject keyframes ──
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn { from { transform:translateX(420px);opacity:0; } to { transform:translateX(0);opacity:1; } }
  @keyframes slideOut { from { transform:translateX(0);opacity:1; } to { transform:translateX(420px);opacity:0; } }
  @keyframes ripple { from { transform:scale(0);opacity:1; } to { transform:scale(1);opacity:0; } }
  @keyframes floatParticle {
    0%,100% { transform: translateY(0) translateX(0); opacity:0.6; }
    33% { transform: translateY(-30px) translateX(15px); opacity:1; }
    66% { transform: translateY(-15px) translateX(-10px); opacity:0.8; }
  }

  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .reveal.revealed {
    opacity: 1;
    transform: translateY(0);
  }

  .navbar.scrolled {
    background: rgba(11,15,25,0.97) !important;
    box-shadow: 0 4px 30px rgba(124,58,237,0.15);
    padding: 0;
  }
  .navbar.scrolled .nav-wrapper {
    padding: 0.7rem 0;
  }

  .project-card, .skill-category {
    transform-style: preserve-3d;
    will-change: transform;
  }
`;
document.head.appendChild(style);
