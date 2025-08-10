export function renderHeader({ orgName, nav, ctas }) {
  const el = document.getElementById('header');
  el.innerHTML = `
    <div class="navbar">
      <a class="brand" href="#hero" aria-label="${orgName}">
        <img src="./assets/logo.svg" alt="Logo ${orgName}">
        <span>${orgName}</span>
      </a>
      <nav class="nav" aria-label="Navigation principale">
        ${nav.map(i => `<a href="${i.href}">${i.label}</a>`).join('')}
        <a class="btn btn-primary nav-cta" href="${ctas.primary.href}">${ctas.primary.label}</a>
      </nav>
      <button class="burger" aria-label="Ouvrir le menu" id="burger" aria-expanded="false" aria-controls="mobile-menu">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
      </button>
    </div>
    <div id="mobile-menu" class="mobile-menu" role="dialog" aria-modal="true">
      ${nav.map(i => `<a href="${i.href}">${i.label}</a>`).join('')}
      <a class="btn btn-primary" href="${ctas.primary.href}">${ctas.primary.label}</a>
    </div>
  `;
}

export function renderHero({ tagline, hero }) {
  const el = document.getElementById('hero');
  el.innerHTML = `
    <div class="container">
      <div>
        <span class="hero-badge">${tagline}</span>
        <h1>${hero.title}</h1>
        <p>${hero.subtitle}</p>
        <div class="hero-cta">
          ${hero.ctas.map(c => `<a class="btn ${c.variant === 'primary' ? 'btn-primary' : 'btn-ghost'}" href="${c.href}">${c.label}</a>`).join('')}
        </div>
      </div>
      <div class="hero-visual reveal">
        <img src="${hero.image}" alt="${hero.imageAlt}">
      </div>
    </div>
  `;
}

export function renderAbout({ about, mission, whatWeDo }) {
  const el = document.getElementById('about');
  el.innerHTML = `
    <div class="container">
      <h2>À propos</h2>
      <p class="lead">${about}</p>
      <div class="grid grid-2 mt-4">
        <div class="card reveal"><h3>Notre mission</h3><p>${mission}</p></div>
        <div class="card reveal"><h3>Ce que nous faisons</h3>
          <ul class="hint">
            ${whatWeDo.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
}

export function renderServices({ services }) {
  const el = document.getElementById('services');
  el.innerHTML = `
    <div class="container">
      <h2>Nos services</h2>
      <p class="lead">Des solutions concrètes pour l'insertion et l'accompagnement RH des TPE/PME.</p>
      <div class="cards mt-3">
        ${services.map(s => `
          <div class="card reveal">
            <h3>${s.title}</h3>
            <p>${s.description}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

export function renderEvent({ event }) {
  const el = document.getElementById('event');
  el.innerHTML = `
    <div class="container">
      <h2>${event.title}</h2>
      <p class="lead">${event.subtitle}</p>
      <div class="grid grid-2 mt-3">
        <div class="card reveal">
          <h3>Détails</h3>
          <p><strong>Date:</strong> ${event.date}</p>
          <p><strong>Lieu:</strong> ${event.location}</p>
          <p class="mt-2">${event.description}</p>
          <div class="mt-3">
            ${event.ctas.map(c => `<a class="btn ${c.variant === 'primary' ? 'btn-primary' : 'btn-ghost'}" href="${c.href}" target="_blank" rel="noopener">${c.label}</a>`).join('')}
          </div>
        </div>
        <div class="card reveal">
          <h3>Pour qui ?</h3>
          <ul class="hint">
            ${event.audience.map(a => `<li>${a}</li>`).join('')}
          </ul>
          <h3 class="mt-3">Ce que vous gagnez</h3>
          <ul class="hint">
            ${event.benefits.map(b => `<li>${b}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
}

export function renderPartners({ partners }) {
  const el = document.getElementById('partners');
  el.innerHTML = `
    <div class="container">
      <h2>Partenaires</h2>
      <p class="lead">Un réseau d'entreprises, de formateurs et de partenaires engagés.</p>
      <div class="partners-logos mt-3">
        ${partners.map(p => `
          <a class="partner reveal" href="${p.url || '#'}" target="_blank" rel="noopener" aria-label="${p.name}">
            ${p.logo ? `<img src="${p.logo}" alt="${p.name}">` : `<span>${p.name}</span>`}
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

export function renderImpact({ stats }) {
  const el = document.getElementById('impact');
  el.innerHTML = `
    <div class="container">
      <h2>Notre impact</h2>
      <div class="kpis mt-3">
        ${stats.map(s => `
          <div class="kpi reveal" data-target="${s.value}">
            <div class="num">0</div>
            <div class="label">${s.label}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

export function renderFaq({ faq }) {
  const el = document.getElementById('faq');
  el.innerHTML = `
    <div class="container">
      <h2>FAQ</h2>
      <div class="grid mt-3">
        ${faq.map(q => `
          <div class="faq-item reveal">
            <div class="faq-q">${q.q}<span>+</span></div>
            <div class="faq-a">${q.a}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

export function renderContact({ contact, orgName }) {
  const el = document.getElementById('contact');
  el.innerHTML = `
    <div class="container">
      <h2>Contact</h2>
      <div class="contact-grid mt-3">
        <div class="contact-card reveal">
          <h3>${orgName}</h3>
          <p class="hint">Email: <a href="mailto:${contact.email}">${contact.email}</a></p>
          ${contact.phone ? `<p class="hint">Téléphone: <a href="tel:${contact.phone}">${contact.phone}</a></p>` : ''}
          <div class="mt-3">
            ${contact.socials.map(s => `<a class="btn btn-ghost" href="${s.href}" target="_blank" rel="noopener">${s.label}</a>`).join('')}
          </div>
        </div>
        <div class="contact-card reveal">
          <h3>Écrivez-nous</h3>
          <form class="form" id="contact-form" novalidate>
            <div class="row">
              <label>
                <span class="hint">Nom</span>
                <input name="name" required placeholder="Votre nom" />
              </label>
              <label>
                <span class="hint">Email</span>
                <input type="email" name="email" required placeholder="vous@example.com" />
              </label>
            </div>
            <label class="mt-3">
              <span class="hint">Message</span>
              <textarea name="message" required placeholder="Comment pouvons-nous aider ?"></textarea>
            </label>
            <div class="actions">
              <button type="reset" class="btn btn-ghost">Réinitialiser</button>
              <button type="submit" class="btn btn-primary">Envoyer</button>
            </div>
            <p class="hint mt-2" id="form-status" role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </div>
  `;
}

export function renderFooter({ orgName, nav }) {
  const year = new Date().getFullYear();
  const el = document.getElementById('footer');
  el.innerHTML = `
    <div class="footer-inner">
      <div class="brand"><img src="./assets/logo.svg" alt="Logo ${orgName}" /><strong>${orgName}</strong></div>
      <nav class="footer-nav" aria-label="Bas de page">
        ${nav.map(i => `<a href="${i.href}">${i.label}</a>`).join('')}
      </nav>
      <div class="hint">© ${year} ${orgName}. Tous droits réservés.</div>
    </div>
  `;
}