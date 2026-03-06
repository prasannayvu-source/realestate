/**
 * ============================================
 * HOME.JS — Home Page JavaScript
 * Suvarna Bhoomi Developers
 * ============================================
 *
 * Handles:
 * - Hero entrance animation triggers
 * - Counter animation via Intersection Observer
 * - Hero parallax scroll effect
 * - Testimonial card stagger animations
 */

document.addEventListener('DOMContentLoaded', () => {

  // ── Hero Entrance Animation ───────────────
  const hero = document.getElementById('hero');

  if (hero) {
    // Counter animation when hero comes into view
    let counterTriggered = false;
    if ('IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !counterTriggered) {
            counterTriggered = true;
            if (typeof window.animateCounters === 'function') {
              window.animateCounters();
            }
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      counterObserver.observe(hero);
    } else {
      if (typeof window.animateCounters === 'function') {
        window.animateCounters();
      }
    }
  }

  // ── Hero Parallax on Scroll ───────────────
  const heroImg = hero ? hero.querySelector('img') : null;
  if (heroImg) {
    let parallaxTicking = false;

    window.addEventListener('scroll', () => {
      if (!parallaxTicking) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          if (scrolled < window.innerHeight) {
            heroImg.style.transform = `scale(1.05) translateY(${scrolled * 0.12}px)`;
          }
          parallaxTicking = false;
        });
        parallaxTicking = true;
      }
    }, { passive: true });
  }

  // ── Testimonial Cards Stagger ─────────────
  const testimonials = document.querySelectorAll('.testimonial-card');
  testimonials.forEach((card, i) => {
    card.style.transitionDelay = `${i * 150}ms`;
  });

});
