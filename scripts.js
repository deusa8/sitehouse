/* ============================================================
   Sitehouse — scripts.js
   JS global compartilhado por todas as páginas
   ============================================================ */

(function () {

  // ── Partículas do hero ──
  const heroParticles = document.getElementById('hero-particles');
  if (heroParticles) {
    const colors = [
      'rgba(103,61,230,.6)',
      'rgba(124,103,245,.5)',
      'rgba(79,44,192,.4)',
      'rgba(217,219,255,.25)'
    ];
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('div');
      p.className = 'hero__particle';
      const size = Math.random() * 4 + 2;
      p.style.cssText = [
        'width:'  + size + 'px',
        'height:' + size + 'px',
        'left:'   + Math.random() * 100 + '%',
        'bottom:' + Math.random() * 20 + '%',
        'background:' + colors[Math.floor(Math.random() * colors.length)],
        'animation-duration:' + (Math.random() * 8 + 6) + 's',
        'animation-delay:'    + (Math.random() * 8) + 's',
        'filter:blur('        + Math.random() + 'px)'
      ].join(';');
      heroParticles.appendChild(p);
    }
  }

  // ── Menu mobile ──
  const menuToggle = document.getElementById('menu-toggle');
  const nav        = document.getElementById('nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open);
    });
  }

  // ── FAQ accordion ──
  document.querySelectorAll('.faq__question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq__item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq__item.open').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ── Chatbot tooltip ──
  const chatBtn     = document.getElementById('chat-btn');
  const chatTooltip = document.getElementById('chat-tooltip');
  if (chatBtn && chatTooltip) {
    setTimeout(() => {
      chatTooltip.style.display = 'block';
      setTimeout(() => { chatTooltip.style.display = 'none'; }, 4000);
    }, 2000);
    chatBtn.addEventListener('click', () => {
      chatTooltip.style.display = 'none';
      alert('Chatbot em breve! Por enquanto, fale conosco pelo WhatsApp.');
    });
  }

  // ── Filtros do portfólio (visual) ──
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // ── Formulário de contato ──
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Mensagem recebida! Entraremos em contato em até 24 horas.');
      contactForm.reset();
    });
  }

  // ── Scroll reveal (fade + subir) ──
  if ('IntersectionObserver' in window) {

    const revealSelectors = [
      '.section__label',
      '.section__title',
      '.section__lead',
      '.service-card',
      '.highlight',
      '.pillar',
      '.testimonial',
      '.faq__item',
      '.hero__proof-item',
      '.ticker',
      '.benefit',
      '.type-card',
      '.use-case',
      '.process-step',
      '.compare-card',
      '.portfolio-item',
      '.contact-channel',
      '.contact-form',
      '.step',
      '.specs'
    ].join(', ');

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

    document.querySelectorAll(revealSelectors).forEach(el => {
      el.classList.add('reveal');
      // stagger para filhos diretos de grids
      const gridParent = el.closest(
        '.services, .pillars, .testimonials, .hero__proof, ' +
        '.benefits, .use-cases, .process, .types, .compare, ' +
        '.portfolio-grid, .contact-info'
      );
      if (gridParent) {
        const siblings = Array.from(gridParent.children).filter(c => c.classList.contains(el.classList[0]));
        const idx = siblings.indexOf(el);
        if (idx > 0) el.style.transitionDelay = (idx * 75) + 'ms';
      }
      revealObserver.observe(el);
    });

    // ── Contagem dos números do hero ──
    function animateCount(el) {
      const raw    = el.textContent.trim();
      const prefix = /^\+/.test(raw) ? '+' : '';
      const num    = parseInt(raw.replace(/[^0-9]/g, ''), 10);
      if (isNaN(num)) return;
      const steps    = 40;
      const interval = 1200 / steps;
      let current    = 0;
      const inc      = num / steps;
      const timer    = setInterval(() => {
        current += inc;
        if (current >= num) { current = num; clearInterval(timer); }
        el.textContent = prefix + Math.round(current).toLocaleString('pt-BR');
      }, interval);
    }

    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.hero__proof-num').forEach(el => countObserver.observe(el));
  }

  // ── Respeitar prefers-reduced-motion para interações ──
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReduced) {

    // ── 1. Tilt 3D nos cards ──
    const tiltCards = document.querySelectorAll(
      '.service-card, .benefit, .use-case, .portfolio-item, .type-card, .compare-card, .pillar, .testimonial'
    );

    tiltCards.forEach(card => {
      card.classList.add('tilt-card');

      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width  - 0.5;
        const y = (e.clientY - rect.top)  / rect.height - 0.5;
        card.style.transform =
          'perspective(600px) rotateY(' + (x * 6) + 'deg) rotateX(' + (y * -6) + 'deg) scale(1.02)';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(600px) rotateY(0) rotateX(0) scale(1)';
        card.style.transition = 'transform .4s cubic-bezier(.23,1,.32,1)';
        setTimeout(() => { card.style.transition = ''; }, 400);
      });
    });

    // ── 2. Glow que segue o cursor no hero ──
    const hero = document.querySelector('.hero');
    if (hero) {
      const glow = document.createElement('div');
      glow.className = 'hero__cursor-glow';
      hero.appendChild(glow);

      hero.addEventListener('mousemove', e => {
        const rect = hero.getBoundingClientRect();
        glow.style.left = (e.clientX - rect.left) + 'px';
        glow.style.top  = (e.clientY - rect.top)  + 'px';
      });
    }

    // ── 3. Botões magnéticos ──
    document.querySelectorAll('.btn--primary, .btn--outline').forEach(btn => {
      btn.classList.add('btn--magnetic');

      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top  - rect.height / 2;
        btn.style.transform = 'translate(' + (x * 0.15) + 'px, ' + (y * 0.15) + 'px)';
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
      });
    });

    // ── 4. Card spotlight (glow segue o mouse dentro do card) ──
    const spotlightCards = document.querySelectorAll(
      '.service-card, .benefit, .use-case, .contact-channel'
    );

    spotlightCards.forEach(card => {
      card.classList.add('card-spotlight');

      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--spot-x', x + 'px');
        card.style.setProperty('--spot-y', y + 'px');
      });
    });

  }

})();
