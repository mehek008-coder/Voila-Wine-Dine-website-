/* ============================================================
   Voila- by dutyfree | JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // === NAVBAR SCROLL EFFECT ===
  const navbar = document.querySelector('.navbar');
  const backToTop = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Navbar background
    if (scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Back to top button
    if (scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  // === MOBILE MENU TOGGLE ===
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // === SMOOTH SCROLL FOR NAV LINKS ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // === BACK TO TOP BUTTON ===
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // === HERO PARTICLES ===
  const heroParticles = document.querySelector('.hero-particles');
  if (heroParticles) {
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.classList.add('hero-particle');
      
      const size = Math.random() * 4 + 2;
      const left = Math.random() * 100;
      const delay = Math.random() * 15;
      const duration = Math.random() * 10 + 10;
      const opacity = Math.random() * 0.3 + 0.1;
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${left}%`;
      particle.style.animationDelay = `${delay}s`;
      particle.style.animationDuration = `${duration}s`;
      particle.style.opacity = opacity;
      
      heroParticles.appendChild(particle);
    }
  }

  // === SCROLL REVEAL ANIMATION ===
  const revealElements = document.querySelectorAll(
    '.menu-card, .event-card, .amenity-item, .gallery-item, .schedule-item, .about-feature'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });

  // Stagger children
  document.querySelectorAll('.menu-categories, .events-grid, .amenities-grid').forEach(parent => {
    const children = parent.querySelectorAll(':scope > *');
    children.forEach((child, index) => {
      child.style.transitionDelay = `${index * 0.1}s`;
    });
  });

  // === RESERVATION BUTTONS ===
  document.querySelectorAll('.reserve-zomato').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.open('https://www.zomato.com/noida/voila-by-dutyfree', '_blank', 'noopener');
    });
  });

  document.querySelectorAll('.reserve-swiggy').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.open('https://www.swiggy.com/restaurants/voila-by-dutyfree-noida', '_blank', 'noopener');
    });
  });

  // === GALLERY ENLARGEMENT (placeholder click) ===
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
      const label = this.querySelector('.gallery-item-placeholder span');
      if (label) {
        // Could open a lightbox in future when actual images are available
        console.log(`Gallery item clicked: ${label.textContent}`);
      }
    });
  });

  // === CURRENT YEAR IN FOOTER ===
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});