/* ==========================================
   PIRÂMIDE INDUSTRIAL - Main JavaScript
   ========================================== */

(function() {
  'use strict';

  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', function() {
      this.classList.toggle('active');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile menu when clicking a link
    mobileNav.querySelectorAll('a:not(.mobile-dropdown-toggle)').forEach(function(link) {
      link.addEventListener('click', function() {
        mobileMenuBtn.classList.remove('active');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Mobile Dropdown Toggle ---
  const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');
  mobileDropdownToggles.forEach(function(toggle) {
    toggle.addEventListener('click', function(e) {
      e.preventDefault();
      const submenu = this.nextElementSibling;
      if (submenu && submenu.classList.contains('mobile-submenu')) {
        this.classList.toggle('open');
        submenu.classList.toggle('open');
      }
    });
  });

  // --- Header Scroll Effect ---
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // --- Scroll Animations (Fade In) ---
  const fadeElements = document.querySelectorAll('.fade-in');

  function checkFadeIn() {
    fadeElements.forEach(function(el) {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;

      if (rect.top <= windowHeight - 80) {
        el.classList.add('visible');
      }
    });
  }

  // Initial check
  checkFadeIn();

  // Check on scroll
  window.addEventListener('scroll', checkFadeIn);

  // --- Contact Form WhatsApp Redirect ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const email = document.getElementById('email').value.trim();
      const servico = document.getElementById('servico').value;
      const mensagem = document.getElementById('mensagem').value.trim();

      if (!nome || !telefone || !servico) {
        alert('Por favor, preencha todos os campos obrigatórios (Nome, Telefone e Serviço).');
        return;
      }

      // Build WhatsApp message
      let texto = '*Orçamento - Pirâmide Industrial*\n\n';
      texto += '*Nome:* ' + nome + '\n';
      texto += '*Telefone:* ' + telefone + '\n';
      if (email) {
        texto += '*E-mail:* ' + email + '\n';
      }
      texto += '*Serviço de interesse:* ' + servico + '\n';
      if (mensagem) {
        texto += '\n*Mensagem:*\n' + mensagem;
      }
      texto += '\n\n_Enviado pelo site piramideindustrial.com.br_';

      const encodedText = encodeURIComponent(texto);
      const waUrl = 'https://wa.me/5549991141959?text=' + encodedText;

      window.open(waUrl, '_blank');
    });
  }

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- Current Page Active Link ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-desktop a, .mobile-nav a').forEach(function(link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // --- Phone Input Mask (simple) ---
  const phoneInput = document.getElementById('telefone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
      let value = e.target.value.replace(/\D/g, '');

      if (value.length > 11) {
        value = value.substring(0, 11);
      }

      if (value.length > 0) {
        if (value.length <= 2) {
          value = '(' + value;
        } else if (value.length <= 7) {
          value = '(' + value.substring(0, 2) + ') ' + value.substring(2);
        } else if (value.length <= 11) {
          value = '(' + value.substring(0, 2) + ') ' + value.substring(2, 7) + '-' + value.substring(7);
        }
      }

      e.target.value = value;
    });
  }

  // --- Testimonial Carousel (auto-rotate optional enhancement) ---
  // Simple fade effect for testimonials on mobile
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  if (testimonialCards.length > 0 && window.innerWidth < 768) {
    // Could add swipe functionality here if needed
  }

  // --- Back to top button (optional, appears after scrolling) ---
  // Create back to top button dynamically
  const backToTopBtn = document.createElement('button');
  backToTopBtn.innerHTML = '↑';
  backToTopBtn.className = 'back-to-top';
  backToTopBtn.style.cssText = 'position:fixed;bottom:100px;right:25px;width:45px;height:45px;background:var(--azul-marinho,#1B4C7A);color:#fff;border:none;border-radius:50%;cursor:pointer;font-size:1.2rem;z-index:998;opacity:0;visibility:hidden;transition:all 0.3s ease;box-shadow:0 2px 10px rgba(0,0,0,0.2);';
  document.body.appendChild(backToTopBtn);

  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
      backToTopBtn.style.opacity = '1';
      backToTopBtn.style.visibility = 'visible';
    } else {
      backToTopBtn.style.opacity = '0';
      backToTopBtn.style.visibility = 'hidden';
    }
  });

  // --- Lazy load images (native lazy loading fallback) ---
  if ('loading' in HTMLImageElement.prototype) {
    document.querySelectorAll('img[data-src]').forEach(function(img) {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  }

  console.log('Pirâmide Industrial - Site carregado com sucesso!');

})();
