import { content } from '../data/content.js';
import { renderHeader, renderHero, renderAbout, renderServices, renderEvent, renderPartners, renderImpact, renderFaq, renderContact, renderFooter } from './render.js';

function init() {
  renderHeader(content);
  renderHero(content);
  renderAbout(content);
  renderServices(content);
  renderEvent(content);
  renderPartners(content);
  renderImpact(content);
  renderFaq(content);
  renderContact(content);
  renderFooter(content);

  setupInteractions();
}

function setupInteractions() {
  // Mobile menu
  const burger = document.getElementById('burger');
  const mobile = document.getElementById('mobile-menu');
  burger?.addEventListener('click', () => {
    const open = mobile.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Smooth scroll for anchor links
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof HTMLAnchorElement && target.getAttribute('href')?.startsWith('#')) {
      e.preventDefault();
      const id = target.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        window.scrollTo({ top: el.offsetTop - 64, behavior: 'smooth' });
        mobile?.classList.remove('open');
        burger?.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    }
  }, { threshold: 0.2 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Count up KPIs when visible
  const kpis = document.querySelectorAll('.kpi');
  const kpiObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const box = entry.target;
      const numEl = box.querySelector('.num');
      const target = Number(box.getAttribute('data-target')) || 0;
      animateCounter(numEl, target, 1200);
      kpiObserver.unobserve(box);
    }
  }, { threshold: 0.5 });
  kpis.forEach(k => kpiObserver.observe(k));

  // FAQ toggle
  document.querySelectorAll('.faq-item .faq-q').forEach(q => {
    q.addEventListener('click', () => {
      q.parentElement.classList.toggle('open');
    });
  });

  // Contact form (demo only)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const message = String(fd.get('message') || '').trim();
    if (!name || !email || !message) {
      status.textContent = 'Merci de remplir tous les champs.';
      return;
    }
    status.textContent = 'Merci, votre message a été envoyé ! (démo)';
    form.reset();
  });
}

function animateCounter(el, target, duration) {
  if (!el) return;
  const start = 0; const startTime = performance.now();
  const step = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(progress * (target - start) + start);
    el.textContent = value.toLocaleString('fr-FR');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

window.addEventListener('DOMContentLoaded', init);